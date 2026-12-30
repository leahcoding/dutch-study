const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const speaking = require('../dist/speaking.js');
const adventure = require('../dist/adventure.js');
const coach = require('../dist/coach.js');

function startApp() {
  const elements = new Map();
  const store = new Map();
  const el = id => {
    if (!elements.has(id)) elements.set(id, {
      id, hidden: false, textContent: '', value: '', disabled: false,
      children: [], handlers: {}, classList: { toggle() {} }, parentElement: { hidden: false },
      append(child) { this.children.push(child); },
      replaceChildren(...children) { this.children = children; },
      setAttribute(name, value) { this[name] = value; },
      removeAttribute(name) { delete this[name]; },
      addEventListener(name, callback) { this.handlers[name] = callback; },
      click() { if (!this.disabled) this.handlers.click?.(); },
      scrollIntoView() {}, pause() {}
    });
    return elements.get(id);
  };
  for (const id of ['coach-break','practice-panel','coach-rating','fish-feedback']) el(id).hidden = true;
  const window = { DutchSpeaking: speaking, DutchCoach: coach, DutchAdventure: adventure };
  const context = vm.createContext({
    window,
    document: { getElementById: el, createElement: () => ({}), addEventListener() {} },
    localStorage: { getItem: key => store.get(key) || null, setItem: (key, value) => store.set(key, value) },
    Audio: class { play() { return Promise.resolve(); } pause() {} },
    URLSearchParams, location: { search: '?mode=speaking' }
  });
  for (const name of ['app.js', 'companion.js']) vm.runInContext(fs.readFileSync(path.join(__dirname, '../dist', name), 'utf8'), context);
  const answer = rating => { el('coach-said').click(); el('rate-' + rating).click(); };
  return { el, window, answer };
}

test('a landmark shows the full number of questions and keeps going after three', () => {
  const { el, window, answer } = startApp();
  window.DutchCompanion.enterPlace('park');
  assert.equal(el('coach-round-label').textContent, '魔药温室 · 第 1 / 11 题');
  answer('good'); answer('help'); answer('good');
  assert.equal(el('practice-panel').hidden, false, 'the fourth question must be visible');
  assert.equal(el('coach-break').hidden, true, 'the game must not interrupt after three questions');
  assert.equal(el('coach-round-label').textContent, '魔药温室 · 第 4 / 11 题');
  for (let i = 3; i < 11; i++) answer('good');
  assert.equal(el('practice-panel').hidden, true);
  assert.equal(el('coach-break').hidden, false, 'the scene ends only after all questions');
  assert.equal(el('coach-continue').textContent, '回到地图逛逛');
});

test('repeated questions are labelled as review and do not inflate the topic total', () => {
  const { el, window, answer } = startApp();
  window.DutchCompanion.enterPlace('park');
  answer('again'); answer('good'); answer('good');
  assert.equal(el('coach-round-label').textContent, '魔药温室 · 复习中（已练 3 / 11 题）');
  answer('good');
  assert.equal(el('coach-round-label').textContent, '魔药温室 · 第 4 / 11 题');
});

test('Laifu asks the current question and offers hints without revealing the answer first', () => {
  const { el, window, answer } = startApp();
  window.DutchCompanion.enterPlace('park');
  const first = window.DutchPractice.current();
  assert.equal(el('laifu-question').textContent, first.question);
  assert.equal(el('speaking-answer-panel').hidden, true);
  el('coach-hint').click();
  assert.equal(el('speaking-question-zh').textContent, first.questionZh);
  assert.equal(el('speaking-answer-panel').hidden, true);
  answer('help');
  assert.equal(el('laifu-question').textContent, window.DutchPractice.current().question);
  assert.notEqual(window.DutchPractice.current().audioId, first.audioId);
});
