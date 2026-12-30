const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const path = require('node:path');
const speaking = require('../dist/speaking.js');

function loadApp(saved = null, search = '?mode=speaking&deck=adappel-2025-1', stored = new Map()) {
  if (saved) stored.set('a2-writing-cards', JSON.stringify(saved));
  const elements = new Map();
  const audio = [];
  let created = 0;
  const element = id => {
    if (!elements.has(id)) elements.set(id, {
      id, hidden: false, textContent: '', value: '', disabled: false,
      children: [], handlers: {}, parentElement: {}, scrollIntoView() {}, classList: { toggle() {} },
      append(...children) { this.children.push(...children); },
      replaceChildren(...children) { this.children = children; },
      setAttribute(name, value) { this[name] = value; },
      removeAttribute(name) { delete this[name]; },
      addEventListener(name, callback) { this.handlers[name] = callback; },
      click() { this.handlers.click?.(); }
    });
    return elements.get(id);
  };
  const htmlIds = new Set([...fs.readFileSync(path.join(__dirname, '../dist/index.html'), 'utf8').matchAll(/id="([^"]+)"/g)].map(match=>match[1]));
  const context = vm.createContext({
    document: { documentElement: {}, getElementById: id => htmlIds.has(id) ? element(id) : null, createElement: () => element("generated-" + created++), addEventListener() {} },
    window: { DutchSpeaking: speaking, DutchExpansions: require('../dist/expansions.js'), DutchHealth: require('../dist/health-expressions.js'), DutchEnglishCards: require('../dist/english-cards.js'), DutchEnglishExpressions: require('../dist/english-expressions.js'), DutchEnglishUI: require('../dist/english-ui.js') },
    Audio: class {
      constructor(src) { this.src = src; this.played = false; this.paused = false; audio.push(this); }
      play() { this.played = true; return Promise.resolve(); }
      pause() { this.paused = true; }
    },
    localStorage: { getItem: key => stored.get(key) || null, setItem: (key, value) => stored.set(key, value) },
    URLSearchParams,
    location: { search }
  });
  vm.runInContext(fs.readFileSync(path.join(__dirname, '../dist/app.js'), 'utf8'), context);
  return { element, audio, stored, context };
}

test('speaking card starts audio-only, then reveals question and answer together', () => {
  const { element } = loadApp();
  assert.equal(element('speaking-text-panel').hidden, true);
  assert.equal(element('speaking-answer-panel').hidden, true);

  element('reveal-answer').click();
  assert.equal(element('speaking-text-panel').hidden, false);
  assert.equal(element('speaking-answer-panel').hidden, false);
  assert.match(element('speaking-question').textContent, /^Ik ga drie keer per jaar op vakantie\./);
  assert.match(element('speaking-answer').textContent, /China/);

  element('speaking-next').click();
  assert.equal(element('speaking-text-panel').hidden, true);
  assert.equal(element('speaking-answer-panel').hidden, true);
});

test('question and answer play the matching Fenna files and stop when the card changes', () => {
  const { element, audio } = loadApp();
  assert.equal(element('speaking-deck').value, 'adappel-2025-1');
  element('speak-question').click();
  assert.equal(audio[0].src, './audio/speaking/97-question.mp3?v=original-20261107');
  assert.equal(audio[0].played, true);

  element('reveal-answer').click();
  element('speak-answer').click();
  assert.equal(audio[0].paused, true);
  assert.equal(audio[1].src, './audio/speaking/97-answer.mp3');
  assert.equal(audio[1].played, true);

  element('speaking-next').click();
  assert.equal(audio[1].paused, true);
  element('speak-question').click();
  assert.equal(audio[2].src, './audio/speaking/98-question.mp3?v=original-20261107');
});

test('speaking cards can be filtered by Ad Appel deck and topic', () => {
  const { element } = loadApp();
  assert.ok(element('speaking-deck').children.some(option => option.value === 'adappel-2025-1'));

  element('speaking-deck').value = 'adappel-2025-1';
  element('speaking-deck').handlers.change();
  assert.equal(element('speaking-count').textContent, '1 / 12');
  assert.ok(element('speaking-topic').children.some(option => option.value === '旅行与度假'));

  element('speaking-topic').value = '旅行与度假';
  element('speaking-topic').handlers.change();
  assert.equal(element('speaking-count').textContent, '1 / 1');
  assert.match(element('speaking-question').textContent, /op vakantie/i);
});

test('2025 video cards are selectable, reveal real card content, and play their own audio', () => {
  const { element, audio } = loadApp();
  element('speaking-deck').value = 'adappel-2025-9';
  element('speaking-deck').handlers.change();
  assert.equal(element('speaking-count').textContent, '1 / 12');
  element('reveal-answer').click();
  assert.match(element('speaking-question').textContent, /geld/);
  assert.match(element('speaking-answer').textContent, /boodschappen/);
  assert.equal(element('speaking-source').href, 'https://www.youtube.com/watch?v=FM7AOEA-Ddw&t=36s');
  assert.equal(element('speaking-source').hidden, false);
  element('speak-question').click();
  assert.equal(audio[0].src, './audio/speaking/193-question.mp3?v=original-20261107');
  assert.ok(!element('speaking-video').src);
  element('speaking-video-panel').open = true;
  element('speaking-video-panel').handlers.toggle();
  assert.equal(element('speaking-video').src, 'https://www.youtube-nocookie.com/embed/FM7AOEA-Ddw?start=36&rel=0');
  element('speaking-next').click();
  assert.ok(!element('speaking-video').src);
});

test('hidden decks cannot be selected through the menu, old links, or saved state', () => {
  for (const [saved, search] of [
    [null, '?mode=speaking&deck=personal'],
    [null, '?mode=speaking&deck=adappel-pdf-1'],
    [{ speakingDeckId: 'personal', speakingIndex: 8 }, '?mode=speaking'],
    [{ speakingDeckId: 'adappel-pdf-7', speakingIndex: 9 }, '?mode=speaking']
  ]) {
    const { element } = loadApp(saved, search);
    assert.equal(element('speaking-deck').children.length, 14);
    assert.ok(element('speaking-deck').children.every(option =>
      option.value === 'all' || option.value === 'network' || /^(duo-official-|adappel-2025-)/.test(option.value)));
    assert.equal(element('speaking-deck').value, 'duo-official-1');
    assert.equal(element('speaking-count').textContent, '1 / 16');
    element('reveal-answer').click();
    assert.match(element('speaking-question').textContent, /huiswerk/);
  }
});

test('shows the three official DUO practice exams as safe external links', () => {
  const { element } = loadApp();
  const links = element('duo-speaking-links').children;
  assert.equal(links.length, 3);
  assert.deepEqual(links.map(link => link.href), [
    'https://oefenexamensduo.optimumassessment.com/spa/assessment-login/#/DZ66',
    'https://oefenexamensduo.optimumassessment.com/spa/assessment-login/#/N94P',
    'https://oefenexamensduo.optimumassessment.com/spa/assessment-login/#/TKWW'
  ]);
  assert.ok(links.every(link => link.target === '_blank' && link.rel === 'noopener noreferrer'));
});

test('DUO card shows all three original pictures before revealing its question and answer', () => {
  const { element } = loadApp();
  element('speaking-deck').value = 'duo-official-1';
  element('speaking-deck').handlers.change();
  assert.equal(element('speaking-count').textContent, '1 / 16');
  element('speaking-topic').value = '学习与语言';
  element('speaking-topic').handlers.change();
  element('speaking-next').click();
  element('speaking-next').click();
  assert.equal(element('speaking-images').children.length, 3);
  assert.equal(element('speaking-images').children[0].src, './images/duo/1-13-1.jpg');
  assert.equal(element('speaking-image-panel').hidden, false);
  assert.equal(element('speaking-image').hidden, true);
  assert.equal(element('speaking-text-panel').hidden, true);
  assert.match(element('speaking-image-note').textContent, /官方练习原图/);
  element('reveal-answer').click();
  assert.match(element('speaking-question').textContent, /leslokaal/);
  assert.match(element('speaking-answer').textContent, /bord/);
});

test('DUO video card plays its original video and matching Fenna audio independently', () => {
  const { element, audio } = loadApp();
  element('speaking-deck').value = 'duo-official-1';
  element('speaking-deck').handlers.change();
  element('speaking-video-panel').open = true;
  element('speaking-video-panel').handlers.toggle();
  assert.equal(element('speaking-source-video').src, './video/duo/1-01.mp4');
  assert.equal(element('speaking-source-video').hidden, false);
  assert.equal(element('speaking-video').hidden, true);
  element('speak-question').click();
  assert.equal(audio[0].src, './audio/speaking/205-question.mp3');
  assert.ok(!element('speaking-source-video').src);
});

test('all decks share only ten topic categories, with matching counts', () => {
  const { element } = loadApp();
  element('speaking-deck').value = 'all';
  element('speaking-deck').handlers.change();
  assert.equal(element('speaking-count').textContent, '1 / 183');
  assert.equal(element('speaking-topic').children.length, 11);
  element('speaking-topic').value = '爱好与休闲';
  element('speaking-topic').handlers.change();
  assert.equal(element('speaking-count').textContent, '1 / 20');
  assert.ok(element('speaking-topic').children.some(option => option.textContent === '爱好与休闲 · 20题'));
});

test('saved detailed topic migrates to its broad category and stays on a valid card', () => {
  const { element } = loadApp({ speakingDeckId:'all', speakingTopicName:'图片：跑步', speakingIndex:240 }, '?mode=speaking');
  assert.equal(element('speaking-topic').value, '健康与运动');
  assert.equal(element('speaking-count').textContent, '1 / 12');
});

test('related expressions stay hidden before reveal and reset between cards', () => {
  const { element, audio } = loadApp(null, '?mode=speaking&deck=adappel-2025-2');
  element('speaking-topic').value = '交通与出行';
  element('speaking-topic').handlers.change();
  const panel = element('speaking-expansions');
  assert.equal(panel.hidden, true);
  assert.equal(element('speaking-expansion-groups').children.length, 0);
  element('reveal-answer').click();
  assert.equal(panel.hidden, false);
  assert.equal(panel.open, false);
  const originalAnswer = element('speaking-answer').textContent;
  const transport = element('speaking-expansion-groups').children[0];
  const expressions = transport.children.at(-1).children.map(row => row.children[0].textContent);
  for (const mode of ['auto', 'trein', 'vliegtuig', 'metro', 'taxi', 'bus', 'fiets']) {
    assert.ok(expressions.some(sentence => sentence.includes(mode)));
  }
  assert.ok(expressions.includes('Ik ga te voet.'));
  panel.open = true;
  transport.children[0].children[1].click();
  assert.equal(audio[0].src, './audio/expansions/transport.mp3');
  assert.equal(audio[0].played, true);
  assert.equal(element('speaking-answer').textContent, originalAnswer);
  element('reveal-answer').click();
  assert.equal(audio[0].paused, true);
  assert.equal(panel.hidden, true);
  assert.equal(panel.open, false);
  element('speaking-topic').value = 'all';
  element('speaking-topic').handlers.change();
  assert.equal(panel.hidden, true);
});


test('unknown cards persist across refresh, deduplicate, and leave the pool when learned', () => {
  const first = loadApp();
  first.element('review-again').click();
  first.element('review-again').click();
  assert.equal(first.element('status-review-option').textContent, '还要再学 · 1 题');
  first.element('speaking-next').click();
  first.element('review-again').click();
  assert.equal(first.element('status-review-option').textContent, '还要再学 · 2 题');
  const app = loadApp(null, '?mode=speaking', first.stored);
  const { element, audio } = app;
  assert.equal(element('status-review-option').textContent, '还要再学 · 2 题');
  element('speaking-status').value = 'review';
  element('speaking-status').handlers.change();
  assert.equal(element('speaking-deck').value, 'adappel-2025-1');
  assert.equal(element('speaking-count').textContent, '1 / 2');
  element('speak-question').click();
  assert.match(audio[0].src, /97-question/);
  element('review-known').click();
  assert.equal(audio[0].paused, true);
  assert.equal(element('speaking-count').textContent, '1 / 1');
  element('speak-question').click();
  assert.match(audio[1].src, /98-question/);
  element('review-known').click();
  assert.equal(element('speaking-card-content').hidden, true);
  assert.equal(element('review-empty').hidden, false);
  assert.equal(element('status-review-option').textContent, '还要再学 · 0 题');
  assert.doesNotThrow(() => element('speak-question').click());
  assert.equal(audio.length, 2);
  element('speaking-status').value = 'all';
  element('speaking-status').handlers.change();
  assert.equal(element('speaking-card-content').hidden, false);
  assert.equal(element('speaking-count').textContent, '1 / 12');
  assert.equal(JSON.parse(app.stored.get('a2-writing-cards')).reviewIds.length, 0);
});

test('review pool supports topics and guided navigation can always reach an unmarked card', () => {
  const { element, context } = loadApp({ reviewIds: [97, 128, 97, -1, 1, '98'] });
  element('speaking-deck').value = 'all';
  element('speaking-deck').handlers.change();
  assert.equal(element('status-review-option').textContent, '还要再学 · 2 题');
  element('speaking-status').value = 'review';
  element('speaking-status').handlers.change();
  assert.equal(element('speaking-topic').children.length, 11);
  element('speaking-topic').value = '爱好与休闲';
  element('speaking-topic').handlers.change();
  assert.equal(element('speaking-count').textContent, '1 / 1');
  assert.match(element('speaking-question').textContent, /e-mails/);
  context.window.DutchPractice.showCard(205);
  assert.match(element('speaking-question').textContent, /huiswerk/);
  assert.equal(element('speaking-status').value, 'all');
  assert.equal(element('status-review-option').textContent, '还要再学 · 2 题');
});

test('only self-selected oral cards and complete DUO practice are published', () => {
  const html = fs.readFileSync(path.join(__dirname, '../dist/index.html'), 'utf8');
  assert.match(html, /口语自选题库/);
  assert.match(html, /练一套 DUO/);
  assert.doesNotMatch(html, /writing-study|mode-writing|cat-home|大太太|奴婢|coach-guidance|coach\.js|companion\.js/);
  const app = loadApp({mode:'writing'}, '?mode=writing');
  assert.equal(app.element('practice-library')['aria-current'], 'page');
  assert.equal(app.element('library-options').hidden, false);
  assert.equal(app.element('duo-options').hidden, true);
});

test('DUO mode resets all filters, keeps every original question in order, and resumes on refresh', () => {
  const app = loadApp({reviewIds:[97], reviewOnly:true, speakingDeckId:'adappel-2025-1', speakingTopicName:'旅行与度假'}, '');
  const {element, context, stored} = app;
  element('practice-duo').click();
  assert.equal(element('library-options').hidden, true);
  assert.equal(element('duo-options').hidden, false);
  assert.equal(element('speaking-status').value, 'all');
  for (const n of [1,2,3]) {
    element('duo-exam').value = 'duo-official-' + n;
    element('duo-exam').handlers.change();
    const expected = speaking.cards.filter(c=>c.deckId === 'duo-official-' + n);
    for (let i=0;i<16;i++) {
      assert.equal(context.window.DutchPractice.current().audioId, expected[i].audioId);
      assert.equal(element('speaking-count').textContent, `${i+1} / 16`);
      if(i<15) element('speaking-next').click();
    }
    assert.equal(element('speaking-next').disabled, true);
  }
  const restored = loadApp(null, '', stored);
  assert.equal(restored.element('practice-duo')['aria-current'], 'page');
  assert.equal(restored.element('speaking-count').textContent, '16 / 16');
  restored.element('duo-restart').click();
  assert.equal(restored.element('speaking-count').textContent, '1 / 16');
  restored.element('practice-library').click();
  assert.equal(restored.element('speaking-deck').value, 'adappel-2025-1');
  assert.equal(restored.element('speaking-topic').value, '旅行与度假');
  assert.equal(restored.element('speaking-status').value, 'review');
  assert.equal(restored.element('speaking-count').textContent, '1 / 1');
});

test('learning status combines with the selected deck and topic, including an empty result', () => {
  const {element, stored} = loadApp({reviewIds:[97,98,128]});
  element('speaking-topic').value = '学习与语言';
  element('speaking-topic').handlers.change();
  element('speaking-status').value = 'review';
  element('speaking-status').handlers.change();
  assert.equal(element('speaking-deck').value, 'adappel-2025-1');
  assert.equal(element('speaking-topic').value, '学习与语言');
  assert.equal(element('speaking-count').textContent, '1 / 1');
  assert.match(element('speaking-question').textContent, /moedertaal/);
  element('review-known').click();
  assert.equal(element('review-empty').hidden, false);
  assert.equal(element('speaking-deck').value, 'adappel-2025-1');
  assert.equal(element('speaking-topic').value, '学习与语言');
  assert.equal(element('speaking-status').value, 'review');
  const restored = loadApp(null, '?mode=speaking', stored);
  assert.equal(restored.element('speaking-topic').value, '学习与语言');
  assert.equal(restored.element('speaking-status').value, 'review');
  assert.equal(restored.element('review-empty').hidden, false);
  element('speaking-status').value = 'all';
  element('speaking-status').handlers.change();
  assert.equal(element('speaking-count').textContent, '1 / 1');
  assert.equal(element('speaking-topic').value, '学习与语言');
  assert.equal(element('status-review-option').textContent, '还要再学 · 0 题');
});

test('network deck is selectable, classified under existing topics, and shares the review filter',()=>{
 const {element,audio}=loadApp(null,'?mode=speaking&deck=network');
 assert.equal(element('speaking-deck').value,'network');assert.equal(element('speaking-count').textContent,'1 / 27');
 element('speaking-topic').value='健康与运动';element('speaking-topic').handlers.change();
 assert.equal(element('speaking-count').textContent,'1 / 3');assert.match(element('speaking-question').textContent,/apotheek/);
 element('review-again').click();element('speaking-status').value='review';element('speaking-status').handlers.change();
 assert.equal(element('speaking-deck').value,'network');assert.equal(element('speaking-topic').value,'健康与运动');assert.equal(element('speaking-count').textContent,'1 / 1');
 element('speak-question').click();assert.equal(audio[0].src,'./audio/speaking/254-question.mp3');
 element('reveal-answer').click();element('speak-answer').click();assert.equal(audio[1].src,'./audio/speaking/254-answer.mp3');
});


test('health reference pairs first and third person after reveal and uses its female audio',()=>{
 const {element,audio}=loadApp(null,'?mode=speaking&deck=network');
 element('speaking-topic').value='健康与运动';element('speaking-topic').handlers.change();
 assert.equal(element('health-reference').hidden,true);
 element('reveal-answer').click();
 assert.equal(element('health-reference').hidden,false);
 assert.equal(element('health-reference').open,false);
 const groups=element('health-reference-groups').children;
 assert.equal(groups.length,4);
 const firstRow=groups[0].children[3].children[1].children[0];
 assert.equal(firstRow.children[1].children[0].textContent,'Ik voel me niet lekker.');
 assert.equal(firstRow.children[2].children[0].textContent,'Hij voelt zich niet lekker.');
 groups[0].children[1].click();
 assert.equal(audio[0].src,'./audio/health/unwell.mp3');
 assert.equal(audio[0].played,true);
 element('health-reference').open=true;
 element('speaking-next').click();
 assert.equal(audio[0].paused,true);
 assert.equal(element('health-reference').hidden,true);
 assert.equal(element('health-reference').open,false);
});

test('non-health questions keep their usual answer without the medical reference',()=>{
 const {element}=loadApp();element('reveal-answer').click();
 assert.equal(element('health-reference').hidden,true);
 assert.equal(element('health-reference-groups').children.length,0);
});

test('English links translate questions and filters while keeping Dutch audio and review marks', () => {
  const { element, audio, context, stored } = loadApp(null, '?lang=en&deck=adappel-2025-1');
  assert.equal(context.document.title, 'Dutch A2 Speaking Practice');
  assert.equal(context.document.documentElement.lang, 'en');
  element('reveal-answer').click();
  assert.match(element('speaking-question-zh').textContent, /three times a year/);
  assert.match(element('speaking-answer-zh').textContent, /once a year/);
  assert.equal(element('speaking-answer-zh').lang, 'en');
  for (const id of ['speaking-deck', 'speaking-topic']) for (const option of element(id).children) assert.doesNotMatch(option.textContent, /\p{Script=Han}/u);
  element('review-again').click();
  element('speak-question').click();
  assert.match(audio[0].src, /97-question\.mp3/);
  const question = element('speaking-question').textContent;
  element('ui-language').value = 'zh';
  element('ui-language').handlers.change();
  assert.equal(context.document.documentElement.lang, 'zh-CN');
  assert.equal(element('speaking-question').textContent, question);
  assert.match(element('speaking-answer-zh').textContent, /中国/);
  assert.equal(element('speaking-answer-panel').hidden, false);
  assert.match(element('review-again').textContent, /已加入再学/);
  assert.equal(audio[0].paused, true);
  element('ui-language').value = 'en';
  element('ui-language').handlers.change();
  assert.equal(stored.get('dutch-speaking-language'), 'en');
  const reloaded = loadApp(null, '', stored);
  assert.equal(reloaded.context.document.documentElement.lang, 'en');
  assert.match(reloaded.element('review-again').textContent, /added to review/);
});

test('English covers every published card including supplementary scenes and health tables', () => {
  const { context, element } = loadApp(null, '?lang=en');
  const practice = context.window.DutchPractice;
  const inspect = node => {
    if (node.textContent) assert.doesNotMatch(node.textContent, /\p{Script=Han}/u);
    for (const child of node.children || []) inspect(child);
  };
  for (const card of practice.cards) {
    practice.showCard(card.audioId);
    practice.revealAnswer();
    assert.equal(element('speaking-question').textContent, card.question);
    assert.equal(element('speaking-answer').textContent, card.answer);
    for (const id of ['speaking-badge','speaking-source','speaking-source-note','speaking-scene-text','speaking-question-zh','speaking-answer-zh','speaking-image-note','speaking-expansion-groups','health-reference-groups','health-pronoun-note']) inspect(element(id));
  }
});

test('an explicit Chinese link overrides a saved English preference without changing progress', () => {
  const stored = new Map([['dutch-speaking-language','en']]);
  const { context } = loadApp(null, '?lang=zh&deck=network', stored);
  assert.equal(context.document.documentElement.lang, 'zh-CN');
  assert.equal(context.window.DutchPractice.current().audioId, 253);
  const invalid = loadApp(null, '?lang=invalid');
  assert.equal(invalid.context.document.documentElement.lang, 'zh-CN');
});
