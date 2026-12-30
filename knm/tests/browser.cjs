const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const {chromium}=require(process.env.PLAYWRIGHT_MODULE||'playwright');
(async()=>{
 const root=path.resolve(__dirname,'..'),data=JSON.parse(fs.readFileSync(path.join(root,'src/data/content.json'),'utf8'));
 const all=[];for(const name of fs.readdirSync(path.join(root,'src/locales')).filter(n=>n.endsWith('.jsonl')))for(const line of fs.readFileSync(path.join(root,'src/locales',name),'utf8').trim().split('\n'))all.push(JSON.parse(line));
 const map=Object.fromEntries(all.map(r=>[r.kind+':'+r.id,r]));
 const url='file://'+path.join(root,'index.html'),browser=await chromium.launch();
 const p=await browser.newPage({viewport:{width:390,height:844}}),errors=[];p.on('pageerror',e=>errors.push(e.message));await p.route(/^https?:/,r=>r.abort());
 let viewed=0;
 for(const lang of ['en','tr']){
  await p.goto(url+`?lang=${lang}#lesson?topic=health`);
  assert.equal(await p.locator('html').getAttribute('lang'),lang);assert.equal(await p.locator('#language').inputValue(),lang);
  assert.equal(await p.locator('.demo-tabs').evaluate(el=>getComputedStyle(el).display),'flex');assert(await p.locator('.demo-head h1').evaluate(el=>{const c=getComputedStyle(el).color.match(/\d+/g).map(Number);return c[0]>200&&c[1]>180&&c[2]>150;}));
  assert.equal(await p.locator('[data-topic]').count(),8);assert.match(await p.locator('#study-summary').innerText(),/523/);
  assert.equal(await p.locator('.brand img').count(),0);assert.match(await p.title(),/^KNM/);
  for(const topic of data.topics){
   await p.locator('#topic').selectOption(topic.id);await p.locator('#lesson-tab').click();
   const lessons=data.lessons.filter(l=>l.topic===topic.id);
   assert.equal(await p.locator('[data-lesson]').count(),lessons.length);
   for(const lesson of lessons){
    const el=p.locator(`[data-lesson="${lesson.id}"]`),t=map['lesson:'+lesson.id][lang];
    assert.equal(await el.locator('summary b').innerText(),t.title);
    const keys=await el.locator('.lesson-nl mark').evaluateAll(ms=>[...new Set(ms.map(m=>m.dataset.term))].sort()),translated=await el.locator('.lesson-translation mark').evaluateAll(ms=>[...new Set(ms.map(m=>m.dataset.term))].sort());
    assert.deepEqual(keys,lesson.keys.map(k=>k.toLowerCase()).sort(),lesson.id);assert.deepEqual(translated,keys,lesson.id+' translation');viewed++;
   }
   await p.locator('#expand-lessons').click();assert.equal(await p.locator('[data-lesson][open]').count(),lessons.length);await p.locator('#collapse-lessons').click();assert.equal(await p.locator('[data-lesson][open]').count(),0);
   assert.equal(await p.locator('.knowledge-point').count(),data.notes.filter(n=>n.topic===topic.id).length);
   await p.locator('#practice-tab').click();
   for(const s of data.sets.filter(s=>s.questions.some(q=>q.topic===topic.id))){
    await p.locator('#practice-set').selectOption(s.id);const qs=s.questions.filter(q=>q.topic===topic.id);assert.equal(await p.locator('#question-jump option').count(),qs.length);
    for(const i of [...new Set([0,qs.length-1])]){await p.locator('#question-jump').selectOption(String(i));const q=qs[i],t=map['question:'+q.id][lang];assert.equal(await p.locator('#question-nl').innerText(),q.nl);assert.equal(await p.locator('#question-translation').innerText(),t.question);assert.equal(await p.locator('.demo-option').count(),q.options.length);if(q.options.length)assert.equal(await p.locator('.demo-option').first().evaluate(el=>getComputedStyle(el).borderTopStyle),'solid');assert(!await p.locator('#demo-answer').isVisible());assert.match(await p.locator('#source-link a').getAttribute('href'),new RegExp(`v=${s.id.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')}&t=${Math.floor(q.start)}s`));}
    const colors=await p.locator('.demo-option').evaluateAll(es=>es.map(e=>getComputedStyle(e).backgroundColor));await p.locator('#toggle-answer').click();assert.equal(await p.locator('#answer-translation').innerText(),map['question:'+qs.at(-1).id][lang].answer);assert.deepEqual(await p.locator('.demo-option').evaluateAll(es=>es.map(e=>getComputedStyle(e).backgroundColor)),colors);await p.locator('#toggle-translation').click();assert(!await p.locator('#question-translation').isVisible());await p.locator('#toggle-translation').click();
   }
   for(const width of [320,390]){await p.setViewportSize({width,height:844});assert(!await p.evaluate(()=>document.documentElement.scrollWidth>innerWidth),lang+' '+topic.id+' overflow '+width);}
  }
  assert(!await p.locator('body').innerText().then(s=>/[\u3400-\u9fff]/.test(s)));
 }
 assert.equal(viewed,210);
 await p.goto(url+'?lang=en#practice?set=nVRw3r_vZ3M&q=40');assert.equal(await p.locator('#topic').inputValue(),'government');assert.match(await p.locator('#question-position').innerText(),/40/);
 await p.locator('#toggle-answer').click();await p.locator('#language').selectOption('tr');assert(!await p.locator('#demo-answer').isVisible());assert.match(await p.locator('#question-position').innerText(),/40/);assert.match(p.url(),/lang=tr/);await p.reload();assert.equal(await p.locator('#language').inputValue(),'tr');assert.match(await p.locator('#question-position').innerText(),/40/);
 await p.goto(url+'?lang=en#practice?set=lUgacup8Nbk&q=27');assert.match(await p.locator('#question-type').innerText(),/Matching/);await p.locator('#toggle-answer').click();assert.match(await p.locator('#answer-nl').innerText(),/1\s*→\s*B/);
 await p.goto(url+'?lang=tr#practice?set=Sa8BI9aPv3U&q=15');assert.equal(await p.locator('.demo-option').count(),0);assert.match(await p.locator('#question-type').innerText(),/Serbest/);
 await p.goto(url+'?lang=tr#practice?set=_GfdjVndFeM&q=6');assert(await p.locator('#visual-note').isVisible());assert.equal(await p.locator('iframe').count(),0);await p.locator('#source-player summary').click();assert.match(await p.locator('iframe').getAttribute('src'),/embed\/_GfdjVndFeM\?start=112/);await p.locator('#next-question').click();assert.equal(await p.locator('iframe').count(),0);
 await p.goto(url+'?lang=tr#lesson?topic=health');await p.locator('[data-lesson="health-2"]').evaluate(el=>el.open=true);await p.locator('[data-lesson="health-2"]').screenshot({path:'/tmp/knm-intl/turkish-health.png'});await p.setViewportSize({width:1280,height:900});await p.screenshot({path:'/tmp/knm-intl/desktop.png'});assert(!await p.evaluate(()=>document.documentElement.scrollWidth>innerWidth));assert.deepEqual(errors,[]);await browser.close();console.log('PASS: EN/TR interfaces,210 rendered lesson inventories, all topics/source views, translations/options/answers, no answer highlight, hidden answers, language persistence, original-number links, open/matching/visual types, source frames,320/390/1280px.');
})().catch(e=>{console.error(e);process.exit(1)});
