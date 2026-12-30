(() => {
  'use strict';
  const payload = JSON.parse(document.querySelector('#study-data').textContent);
  const D = payload.content;
  const $ = s => document.querySelector(s);
  const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const read = (key, fallback) => { try { return JSON.parse(localStorage.getItem(key)) ?? fallback; } catch { return fallback; } };
  const save = (key, value) => { try { localStorage.setItem(key, JSON.stringify(value)); } catch {} };
  const LANG_KEY = 'knm-intl-language';
  const POSITION_KEY = 'knm-intl-positions-v1';
  let lang = new URLSearchParams(location.search).get('lang') || read(LANG_KEY, 'en');
  if (!['en','tr'].includes(lang)) lang = 'en';
  let U = payload.ui[lang], T = payload.locales[lang];
  let topicId = 'health', sourceId = '', index = 0, activeTab = 'lesson';
  let showAnswer = false, showTranslation = true;
  const storedPositions = read(POSITION_KEY, {});
  const positions = storedPositions && typeof storedPositions === 'object' && !Array.isArray(storedPositions) ? storedPositions : {};
  const totalQuestions = D.sets.reduce((n, s) => n + s.questions.length, 0);
  const fmt = (key, values = {}) => U[key].replace(/\{(\w+)\}/g, (_, k) => String(values[k] ?? ''));
  const topic = id => D.topics.find(t => t.id === id);
  const source = id => D.sets.find(s => s.id === id);
  const views = id => D.sets.filter(s => s.questions.some(q => q.topic === id));
  const currentQuestions = () => source(sourceId).questions.filter(q => q.topic === topicId);
  const currentQuestion = () => currentQuestions()[index];
  const posKey = () => `${sourceId}:${topicId}`;
  const pages = p => p[0] === p[1] ? String(p[0]) : `${p[0]}–${p[1]}`;
  const https = url => { try { const u = new URL(url); return u.protocol === 'https:' ? u.href : '#'; } catch { return '#'; } };
  function rich(text, dutch = false) {
    let out = '', last = 0;
    for (const m of String(text).matchAll(/\[\[([^|\]]+)(?:\|([^\]]+))?\]\]/g)) {
      out += esc(text.slice(last, m.index));
      const body = dutch ? esc(m[1]) : `${esc(m[2] || m[1])} (<span lang="nl">${esc(m[1])}</span>)`;
      out += `<mark class="lesson-key" data-term="${esc(m[1].toLowerCase())}">${body}</mark>`;
      last = m.index + m[0].length;
    }
    return out + esc(String(text).slice(last));
  }
  function updateUrl() {
    const u = new URL(location.href);
    u.searchParams.set('lang', lang);
    u.hash = activeTab === 'lesson' ? `lesson?topic=${topicId}` : `practice?topic=${topicId}&set=${sourceId}&q=${currentQuestion().n}`;
    try { history.replaceState(null, '', u); } catch {}
  }
  function remember() { positions[posKey()] = currentQuestion().n; save(POSITION_KEY, positions); }
  function restorePosition(number) {
    const qs = currentQuestions();
    const n = Number(number ?? positions[posKey()] ?? qs[0].n);
    const found = qs.findIndex(q => q.n >= n);
    index = found < 0 ? qs.length - 1 : found;
    showAnswer = false;
  }
  function chooseTopic(id) {
    topicId = topic(id) ? id : 'health';
    if (!source(sourceId)?.questions.some(q => q.topic === topicId)) sourceId = views(topicId)[0].id;
    restorePosition();
  }
  function chooseSource(id, number) {
    sourceId = views(topicId).find(s => s.id === id)?.id || views(topicId)[0].id;
    restorePosition(number);
  }
  function followRoute() {
    const [name, query] = location.hash.slice(1).split('?');
    const p = new URLSearchParams(query || '');
    activeTab = name === 'practice' ? 'practice' : 'lesson';
    const requested = source(p.get('set'));
    const n = Number(p.get('q') || requested?.questions[0]?.n || 1);
    const q = requested && (requested.questions.find(x => x.n >= n) || requested.questions.at(-1));
    chooseTopic(p.get('topic') || q?.topic || 'health');
    if (requested) chooseSource(requested.id, n);
    render();
  }
  function renderShell() {
    document.documentElement.lang = lang;
    document.title = `${U.brand} · English / Türkçe`;
    $('#language').value = lang;
    $('#language').setAttribute('aria-label', U.language);
    const labels = {'#brand-kicker':'brandKicker','#brand':'brand','#language-label':'language','#tagline':'tagline','#intro':'intro','#topic-label':'topic','#lesson-tab':'lessons','#practice-tab':'practice','#lesson-hint':'lessonHint','#expand-lessons':'expand','#collapse-lessons':'collapse','#set-label':'sourceSet','#practice-set-note':'setHint','#jump-label':'jump','#word-bank-label':'wordBank','#visual-note':'visual','#cover-text':'answerCovered','#answer-label':'referenceAnswer','#previous-question':'previous','#next-question':'next','#player-label':'player','#coverage-hint':'sourceHint','#footer-text':'footer','#progress-text':'progress','#official-practice':'officialPractice','#objectives':'objectives','#scope-text':'scope','#quick-hint':'quickHint'};
    for (const [selector, key] of Object.entries(labels)) $(selector).textContent = U[key];
    $('#topic-heading').textContent = U.topics[topicId];
    $('#topic-heading-nl').textContent = topic(topicId).nl;
    $('#study-summary').textContent = fmt('summary', {questions:totalQuestions, lessons:D.lessons.length});
    $('#scope-date').textContent = fmt('checked', {date:D.scopeChecked});
    $('#topic').innerHTML = D.topics.map(t => `<option value="${t.id}">${esc(U.topics[t.id])} · ${esc(t.nl)}</option>`).join('');
    $('#topic').value = topicId;
    $('#topic-shortcuts').innerHTML = D.topics.map(t => `<button type="button" data-topic="${t.id}" aria-current="${t.id === topicId}">${esc(U.topics[t.id])}<small>${D.sets.flatMap(s=>s.questions).filter(q=>q.topic===t.id).length}</small></button>`).join('');
    $('#topic-shortcuts').setAttribute('aria-label', U.topic);
    $('#lesson-tab').setAttribute('aria-selected', String(activeTab === 'lesson'));
    $('#practice-tab').setAttribute('aria-selected', String(activeTab === 'practice'));
    $('#lesson-panel').hidden = activeTab !== 'lesson';
    $('#practice-panel').hidden = activeTab !== 'practice';
  }
  function referenceLinks(ids) {
    return ids.filter(id => D.references[id]).map(id => {
      const url = https(D.references[id]);
      if (url === '#') return '';
      return `<a href="${esc(url)}" target="_blank" rel="noopener noreferrer">${esc(U.references)} · ${esc(new URL(url).hostname)}</a>`;
    }).join('');
  }
  function lessonCard(l, first) {
    const text = T.lesson[l.id];
    return `<details class="${l.source === 'welkom' ? 'book-unit' : 'pdf-lesson'}" data-lesson="${l.id}" ${first?'open':''}><summary><span><b>${esc(text.title)}</b><small>${esc(U.printedPages)} ${pages(l.pages)}</small></span></summary><div class="pdf-lesson-content"><p class="pdf-lang-label">${esc(U.dutch)}</p><p class="lesson-nl pdf-nl" lang="nl">${rich(l.nl,true)}</p><p class="pdf-lang-label">${esc(U.translation)}</p><p class="lesson-translation pdf-translation" lang="${lang}">${rich(text.translation)}</p><p class="pdf-focus"><b>${esc(U.focus)}</b>${rich(text.focus)}</p><div class="pdf-references">${referenceLinks(l.references)}</div><p class="pdf-page-note">${l.source === 'welkom' ? esc(U.bookEdition) : esc(U.taalEdition)} · ${esc(U.printedPages)} ${pages(l.pages)} · ${esc(U.pdfPages)} ${pages(l.pdfPages)}</p></div></details>`;
  }
  function renderLessons(openIds) {
    for (const [id, sourceId, title] of [['#welcome-lessons','welkom','welcomeBook'],['#taal-lessons','taalcompleet','taalBook']]) {
      const ls = D.lessons.filter(l => l.topic === topicId && l.source === sourceId);
      $(id).innerHTML = `<div class="pdf-section-head"><span class="tag">${esc(U[title])}</span><h2>${sourceId==='welkom'?'Welkom in Nederland':'TaalCompleet KNM'}</h2><p>${ls.length} · ${esc(U.topics[topicId])}</p></div>` + ls.map((l,i) => lessonCard(l,i===0)).join('');
    }
    if (openIds) document.querySelectorAll('[data-lesson]').forEach(el => {el.open = openIds.has(el.dataset.lesson);});
    const paths = [
      ['Bij gewone [[gezondheidsklachten]] belt u meestal eerst de [[huisarts]].', 'ordinary'],
      ['Voor een [[afspraak]] bij een [[specialist]] is meestal een [[verwijsbrief]] nodig. Een [[recept]] is voor [[medicijnen]]. Een [[etiket]] is het label op een verpakking.', 'referral'],
      ['Uw [[huisarts]] is dicht. Hebt u dringend hulp nodig? Kan het niet wachten tot de praktijk weer open is? Bel dan de [[huisartsenpost]]. Bel [[112]] bij [[levensgevaar]].', 'urgent']
    ];
    $('#health-paths').innerHTML = topicId === 'health' ? `<details class="video-quick"><summary>${esc(U.healthPaths)}</summary>${paths.map(([nl,k])=>`<p lang="nl">${rich(nl,true)}</p><p lang="${lang}">${rich(U[k])}</p>`).join('')}</details>` : '';
    const notes = D.notes.filter(n => n.topic === topicId);
    $('#quick-title').textContent = `${U.quickNotes} · ${notes.length}`;
    $('#quick-list').innerHTML = notes.map(n => {
      const t = T.note[n.id], loc = n.sources?.[0];
      return `<article class="knowledge-point" data-note="${n.id}"><p lang="nl"><mark class="lesson-key" data-term="${esc(n.nl.toLowerCase())}">${esc(n.nl)}</mark></p><p lang="${lang}"><mark class="lesson-key" data-term="${esc(n.nl.toLowerCase())}">${esc(t.meaning)} (<span lang="nl">${esc(n.nl)}</span>)</mark></p><p class="note-explanation" lang="${lang}">${esc(t.explanation)}</p>${loc?`<a class="lesson-video" href="https://www.youtube.com/watch?v=${esc(loc.video)}&amp;t=${Math.floor(loc.time)}s" target="_blank" rel="noopener noreferrer">${esc(U.originalVideo)}</a>`:''}</article>`;
    }).join('');
    $('#lesson-sources').innerHTML = `<h3>${esc(U.sources)}</h3><p>${esc(U.sourceHint)}</p>` + D.videos.filter(v => v.topics.includes(topicId) && !source(v.id)).map(v => `<a class="lesson-video" href="${esc(https(v.url))}" target="_blank" rel="noopener noreferrer" lang="nl">${esc(v.title)}</a>`).join('');
    renderExtras();
  }
  function renderExtras() {
    let html = '';
    if (topicId === 'history') {
      const provinces=[['Groningen','north'],['Friesland','north'],['Drenthe','northeast'],['Overijssel','east'],['Flevoland','middle'],['Gelderland','east'],['Utrecht','middle'],['Noord-Holland','northwest'],['Zuid-Holland','west'],['Zeeland','southwest'],['Noord-Brabant','south'],['Limburg','southeast']];
      html = `<details class="pdf-extra"><summary>${esc(U.extras)}</summary><div class="table-scroll"><table><thead><tr><th>${esc(U.province)}</th><th>${esc(U.location)}</th></tr></thead><tbody>${provinces.map(([name,place])=>`<tr><td lang="nl">${name}</td><td>${esc(U[place])}</td></tr>`).join('')}</tbody></table></div><img class="pdf-province-map" src="assets/provinces.png" alt="Nederland: twaalf provincies"></details>`;
    } else if (topicId === 'school') {
      html = `<details class="pdf-extra"><summary>${esc(U.schoolPath)}</summary><div class="table-scroll"><table><thead><tr><th>${esc(U.secondary)}</th><th>${esc(U.years)}</th><th>${esc(U.nextStudy)}</th></tr></thead><tbody><tr><td>vmbo</td><td>4</td><td>mbo</td></tr><tr><td>havo</td><td>5</td><td>hbo</td></tr><tr><td>vwo</td><td>6</td><td>wo / universiteit</td></tr></tbody></table></div><p>${esc(U.routeNote)}</p></details>`;
    } else if (topicId === 'government') {
      const rows = [['parlement','parliament'],['regering','government'],['kabinet','cabinet'],['gemeenteraad','council'],['college van B&W','executive']];
      html = `<details class="pdf-extra"><summary>${esc(U.govTable)}</summary><div class="table-scroll"><table><thead><tr><th>${esc(U.term)}</th><th>${esc(U.meaning)}</th></tr></thead><tbody>${rows.map(([nl,k])=>`<tr><td lang="nl">${esc(nl)}</td><td>${esc(U[k])}</td></tr>`).join('')}</tbody></table></div></details>`;
    }
    $('#topic-extra').innerHTML = html;
  }
  function resetVideo() { $('#source-player').open = false; $('#source-frame').replaceChildren(); }
  function renderQuestion() {
    const qs = currentQuestions(), q = qs[index], t = T.question[q.id], s = source(sourceId);
    showAnswer = false;
    $('#practice-set').innerHTML = views(topicId).map(s=>`<option value="${s.id}">${esc(U.sets[s.id])} · ${s.questions.filter(q=>q.topic===topicId).length}</option>`).join('');
    $('#practice-set').value = sourceId;
    $('#question-jump').innerHTML = qs.map((q,i)=>`<option value="${i}">${esc(fmt('originalQuestion',{number:q.n}))}</option>`).join('');
    $('#question-jump').value = index;
    $('#question-position').textContent = fmt('position',{position:index+1,total:qs.length,number:q.n});
    $('#bottom-position').textContent = `${index+1} / ${qs.length}`;
    $('#question-nl').textContent = q.nl;
    $('#question-translation').textContent = t.question;
    $('#question-translation').lang = lang;
    $('#question-type').textContent = !q.options.length ? U.open : q.type === 'matching' ? U.matching : q.type === 'multiple' ? U.multiple : U.choice;
    $('#question-options').innerHTML = q.options.map((o,i) => {
      const strip = str => q.type === 'matching' ? str.replace(/^[A-Z][:：]\s*/, '') : str;
      return `<div class="demo-option"><span class="demo-option-letter">${String.fromCharCode(65+i)}</span><div><p lang="nl">${esc(strip(o))}</p><p class="demo-translation" lang="${lang}">${esc(strip(t.options[i]))}</p></div></div>`;
    }).join('');
    $('#word-bank').hidden = !s.wordBank.length;
    $('#word-bank p').textContent = s.wordBank.join(' · ');
    $('#visual-note').hidden = !q.visual;
    $('#answer-nl').textContent = q.answer;
    $('#answer-translation').textContent = t.answer;
    $('#answer-translation').lang = lang;
    $('#answer-note').textContent = t.note;
    $('#answer-note').lang = lang;
    $('#previous-question').disabled = index === 0;
    $('#next-question').disabled = index === qs.length-1;
    const first = Math.max(0, Math.min(index-2,qs.length-5));
    $('.demo-steps').innerHTML = qs.slice(first,first+5).map((q,i)=>`<button type="button" data-question="${first+i}" aria-label="${esc(fmt('originalQuestion',{number:q.n}))}" aria-current="${first+i===index}">${q.n}</button>`).join('');
    const sec = Math.floor(q.start || 0), stamp = `${Math.floor(sec/60)}:${String(sec%60).padStart(2,'0')}`;
    $('#source-link').innerHTML = `MarianNt2 · ${esc(U.sets[sourceId])} · ${esc(fmt('originalQuestion',{number:q.n}))}<br><a href="https://www.youtube.com/watch?v=${esc(sourceId)}&amp;t=${sec}s" target="_blank" rel="noopener noreferrer">${esc(U.watchFrame)} · ${stamp}</a>`;
    resetVideo(); remember(); updateAnswer(); updateTranslation();
  }
  function updateAnswer() {
    $('#demo-answer').hidden = !showAnswer;
    $('#answer-cover').hidden = showAnswer;
    $('#toggle-answer').textContent = showAnswer ? U.hideAnswer : U.showAnswer;
    $('#toggle-answer').setAttribute('aria-expanded',String(showAnswer));
  }
  function updateTranslation() {
    document.querySelectorAll('#practice-panel .demo-translation').forEach(el=>{el.hidden=!showTranslation;});
    $('#answer-note').hidden = !showTranslation || !$('#answer-note').textContent;
    $('#toggle-translation').textContent = showTranslation ? U.hideTranslation : U.showTranslation;
    $('#toggle-translation').setAttribute('aria-pressed',String(showTranslation));
  }
  function renderSources() {
    $('#coverage-summary').textContent = fmt('sourceCount',{videos:D.videos.length,sets:D.sets.length,questions:totalQuestions});
    $('#source-catalog').innerHTML = D.videos.map(v=>{
      const s=source(v.id), names=[...new Set(s?s.questions.map(q=>q.topic):v.topics)].map(id=>U.topics[id]).filter(Boolean);
      return `<article class="source-row"><div><b lang="nl">${esc(v.title)}</b><p>${esc(U.sourceTopics)}: ${esc(names.join(' · '))}</p>${s?`<p>${esc(fmt('sourceCards',{count:s.questions.length}))}</p>`:''}</div>${s?`<button class="small-quiet" type="button" data-source-set="${v.id}">${esc(U.practiseSource)}</button>`:''}<a href="${esc(https(v.url))}" target="_blank" rel="noopener noreferrer">${esc(U.originalVideo)}</a></article>`;
    }).join('');
  }
  function render(openIds) { renderShell(); renderLessons(openIds); renderQuestion(); renderSources(); updateUrl(); }
  function changeQuestion(i) { index = Math.max(0,Math.min(currentQuestions().length-1,i));renderQuestion();updateUrl();$('#question-nl').scrollIntoView({block:'nearest'}); }
  $('#language').addEventListener('change',e=>{
    const openIds=new Set([...document.querySelectorAll('[data-lesson][open]')].map(el=>el.dataset.lesson));
    lang=e.target.value;U=payload.ui[lang];T=payload.locales[lang];save(LANG_KEY,lang);render(openIds);
  });
  $('#topic').addEventListener('change',e=>{chooseTopic(e.target.value);render();});
  $('#topic-shortcuts').addEventListener('click',e=>{const b=e.target.closest('[data-topic]');if(b){chooseTopic(b.dataset.topic);render();}});
  $('#lesson-tab').addEventListener('click',()=>{activeTab='lesson';renderShell();updateUrl();});
  $('#practice-tab').addEventListener('click',()=>{activeTab='practice';showAnswer=false;renderShell();updateAnswer();updateUrl();});
  $('#practice-set').addEventListener('change',e=>{chooseSource(e.target.value);renderQuestion();updateUrl();});
  $('#question-jump').addEventListener('change',e=>changeQuestion(Number(e.target.value)));
  $('.demo-steps').addEventListener('click',e=>{const b=e.target.closest('[data-question]');if(b)changeQuestion(Number(b.dataset.question));});
  $('#previous-question').addEventListener('click',()=>changeQuestion(index-1));
  $('#next-question').addEventListener('click',()=>changeQuestion(index+1));
  $('#toggle-answer').addEventListener('click',()=>{showAnswer=!showAnswer;updateAnswer();});
  $('#toggle-translation').addEventListener('click',()=>{showTranslation=!showTranslation;updateTranslation();});
  $('#expand-lessons').addEventListener('click',()=>document.querySelectorAll('[data-lesson]').forEach(el=>{el.open=true;}));
  $('#collapse-lessons').addEventListener('click',()=>document.querySelectorAll('[data-lesson]').forEach(el=>{el.open=false;}));
  $('#source-player').addEventListener('toggle',()=>{
    if ($('#source-player').open && !$('#source-frame').firstChild) {
      const q=currentQuestion(),frame=document.createElement('iframe');frame.src=`https://www.youtube-nocookie.com/embed/${sourceId}?start=${Math.floor(q.start||0)}`;frame.title=U.videoTitle;frame.allow='fullscreen; encrypted-media';frame.allowFullscreen=true;frame.referrerPolicy='strict-origin-when-cross-origin';$('#source-frame').append(frame);
    } else if (!$('#source-player').open) $('#source-frame').replaceChildren();
  });
  $('#source-catalog').addEventListener('click',e=>{
    const b=e.target.closest('[data-source-set]');if(!b)return;const s=source(b.dataset.sourceSet);topicId=s.questions[0].topic;sourceId=s.id;restorePosition(s.questions[0].n);activeTab='practice';render();$('#practice-panel').scrollIntoView({block:'start'});
  });
  $('.brand').addEventListener('click',e=>{e.preventDefault();chooseTopic('health');activeTab='lesson';render();});
  document.addEventListener('keydown',e=>{
    if(activeTab!=='practice'||e.target.closest('button,a,input,select,textarea'))return;
    if(e.key==='ArrowRight'){e.preventDefault();changeQuestion(index+1);}if(e.key==='ArrowLeft'){e.preventDefault();changeQuestion(index-1);}
  });
  window.addEventListener('hashchange',followRoute);
  followRoute();
})();
