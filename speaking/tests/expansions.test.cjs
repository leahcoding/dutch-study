const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const {cards} = require('../dist/speaking.js');
const expansions = require('../dist/expansions.js');

test('every active oral question has specific, short, translated related expressions', () => {
  const active = cards.filter(card => /^(adappel-2025-|duo-official-)/.test(card.deckId) || card.deckId === 'network');
  assert.equal(active.length, 183);
  for (const card of active) {
    assert.ok(card.expansionIds || expansions.hasSpecificTopic(card.topic), card.topic);
    const groups = expansions.forCard(card);
    assert.ok(groups.length >= 1 && groups.length <= 3);
    for (const group of groups) {
      for (const [nl, zh] of group.items) {
        assert.ok(nl.split(/\s+/).length <= 8, nl);
        assert.match(zh, /[\u4e00-\u9fff]/);
      }
      assert.ok(fs.statSync(path.join(__dirname, '../dist', group.audio)).size > 1000);
    }
  }
});

test('each female-voice expansion audio contains all requested words', () => {
  const crypto = require('node:crypto');
  const checked = require('../sources/expansion-audio-validation.json');
  const words = text => text.toLocaleLowerCase('nl').match(/[\p{L}\p{N}]+/gu);
  assert.deepEqual(Object.keys(checked).sort(), Object.keys(expansions.groups).sort());
  for (const [id, group] of Object.entries(expansions.groups)) {
    const expected = group.items.map(item => item[0]).join(' ');
    assert.equal(checked[id].voice, 'nl-NL-FennaNeural');
    assert.equal(checked[id].text, expected);
    assert.deepEqual(words(checked[id].spoken), words(expected));
    const data = fs.readFileSync(path.join(__dirname, '../dist/audio/expansions', id + '.mp3'));
    assert.equal(crypto.createHash('sha256').update(data).digest('hex'), checked[id].sha256);
  }
});
