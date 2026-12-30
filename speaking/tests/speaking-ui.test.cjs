const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const path = require('node:path');
const speaking = require('../dist/speaking.js');

function loadApp(saved = null, search = '?mode=speaking&deck=adappel-2025-1') {
  const elements = new Map();
  const audio = [];
  const element = id => {
    if (!elements.has(id)) elements.set(id, {
      id, hidden: false, textContent: '', value: '', disabled: false,
      children: [], handlers: {}, classList: { toggle() {} },
      append(child) { this.children.push(child); },
      replaceChildren(...children) { this.children = children; },
      setAttribute(name, value) { this[name] = value; },
      removeAttribute(name) { delete this[name]; },
      addEventListener(name, callback) { this.handlers[name] = callback; },
      click() { this.handlers.click?.(); }
    });
    return elements.get(id);
  };
  const context = vm.createContext({
    document: { getElementById: element, createElement: () => ({}) , addEventListener() {} },
    window: { DutchSpeaking: speaking },
    Audio: class {
      constructor(src) { this.src = src; this.played = false; this.paused = false; audio.push(this); }
      play() { this.played = true; return Promise.resolve(); }
      pause() { this.paused = true; }
    },
    localStorage: { getItem: () => saved ? JSON.stringify(saved) : null, setItem() {} },
    URLSearchParams,
    location: { search }
  });
  vm.runInContext(fs.readFileSync(path.join(__dirname, '../dist/app.js'), 'utf8'), context);
  return { element, audio };
}

test('speaking card starts audio-only, then reveals question and answer together', () => {
  const { element } = loadApp();
  assert.equal(element('speaking-text-panel').hidden, true);
  assert.equal(element('speaking-answer-panel').hidden, true);

  element('reveal-answer').click();
  assert.equal(element('speaking-text-panel').hidden, false);
  assert.equal(element('speaking-answer-panel').hidden, false);
  assert.match(element('speaking-question').textContent, /op vakantie/);
  assert.match(element('speaking-answer').textContent, /China/);

  element('speaking-next').click();
  assert.equal(element('speaking-text-panel').hidden, true);
  assert.equal(element('speaking-answer-panel').hidden, true);
});

test('question and answer play the matching Fenna files and stop when the card changes', () => {
  const { element, audio } = loadApp();
  assert.equal(element('speaking-deck').value, 'adappel-2025-1');
  element('speak-question').click();
  assert.equal(audio[0].src, './audio/speaking/97-question.mp3');
  assert.equal(audio[0].played, true);

  element('reveal-answer').click();
  element('speak-answer').click();
  assert.equal(audio[0].paused, true);
  assert.equal(audio[1].src, './audio/speaking/97-answer.mp3');
  assert.equal(audio[1].played, true);

  element('speaking-next').click();
  assert.equal(audio[1].paused, true);
  element('speak-question').click();
  assert.equal(audio[2].src, './audio/speaking/98-question.mp3');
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
  assert.equal(audio[0].src, './audio/speaking/193-question.mp3');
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
    assert.equal(element('speaking-deck').children.length, 13);
    assert.ok(element('speaking-deck').children.every(option =>
      option.value === 'all' || /^(duo-official-|adappel-2025-)/.test(option.value)));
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
  assert.equal(element('speaking-count').textContent, '1 / 156');
  assert.equal(element('speaking-topic').children.length, 11);
  element('speaking-topic').value = '爱好与休闲';
  element('speaking-topic').handlers.change();
  assert.equal(element('speaking-count').textContent, '1 / 20');
  assert.ok(element('speaking-topic').children.some(option => option.textContent === '爱好与休闲 · 20题'));
});

test('saved detailed topic migrates to its broad category and stays on a valid card', () => {
  const { element } = loadApp({ speakingDeckId:'all', speakingTopicName:'图片：跑步', speakingIndex:240 }, '?mode=speaking');
  assert.equal(element('speaking-topic').value, '健康与运动');
  assert.equal(element('speaking-count').textContent, '1 / 11');
});
