const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const speaking = require('../dist/speaking.js');
const english = require('../dist/english-cards.js');
const expressions = require('../dist/english-expressions.js');
const expansions = require('../dist/expansions.js');
const health = require('../dist/health-expressions.js');
const ui = require('../dist/english-ui.js');
const han = /\p{Script=Han}/u;

test('all 183 published questions have English topics, full questions and example answers', () => {
  const active = speaking.cards.filter(card => /^(duo-official-|adappel-2025-)/.test(card.deckId) || card.deckId === 'network');
  assert.equal(active.length, 183);
  assert.equal(Object.keys(english).length, active.length);
  for (const card of active) {
    const translated = english[card.audioId];
    for (const field of ['topic', 'question', 'answer']) {
      assert.ok(translated?.[field]?.length > 2, `${card.audioId}: ${field}`);
      assert.doesNotMatch(translated[field], han);
    }
    if (/Gebruik alle plaatjes|alle plaatjes/.test(card.question)) assert.match(translated.question, /all the pictures|every picture/i, String(card.audioId));
    if (card.sceneDescription) assert.ok(expressions.scenes[card.audioId]);
  }
});

test('all related expressions and health reference rows have English explanations', () => {
  for (const [id, group] of Object.entries(expansions.groups)) {
    const translated = expressions.groups[id];
    assert.ok(translated?.title, id);
    assert.equal(translated.items.length, group.items.length, id);
    if (group.note) assert.ok(translated.note, id);
    assert.doesNotMatch(JSON.stringify(translated), han, id);
  }
  for (const group of health.groups) {
    const translated = expressions.health.groups[group.id];
    assert.equal(translated.rows.length, group.rows.length);
    assert.ok(translated.note);
    for (const row of translated.rows) assert.ok(row.length === 3 && row.every(Boolean));
    assert.doesNotMatch(JSON.stringify(translated), han);
  }
});

test('static interface labels and official source links are translated', () => {
  const html = fs.readFileSync(path.join(__dirname, '../dist/index.html'), 'utf8');
  for (const [, value] of html.matchAll(/data-i18n(?:-aria-label|-title)?="([^"]*)"/g)) {
    assert.ok(Object.hasOwn(ui.text, value), value);
    assert.doesNotMatch(ui.translate(value), han, value);
  }
  for (const item of [...speaking.sources.videos, ...speaking.sources.duoSpeaking]) assert.doesNotMatch(ui.translate(item.title), han);
});
