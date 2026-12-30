const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const cards = require('../dist/speaking.js').cards;
const prompts = require('../sources/ai-picture-prompts.json');

test('every active Ad Appel picture prompt has local pictures, with full multi-picture coverage', () => {
  const pictureCards = cards.filter(c => c.deckId.startsWith('adappel-2025-') && /plaatj/.test(c.question));
  assert.equal(pictureCards.length, 54);
  for (const card of pictureCards) {
    const local = card.images?.length ? card.images : [card.image];
    assert.ok(local.every(Boolean), card.topic);
    for (const file of local) assert.ok(fs.statSync(path.join(__dirname, '../dist', file)).size > 1000, file);
  }
  assert.equal(prompts.length, 52);
  for (const p of prompts) {
    const card = cards.find(c => c.audioId === p.id);
    assert.equal(card.aiGenerated, true);
    assert.match(card.imageNote, /AI.*非|AI.*原视频/);
    assert.equal(card.images?.length || 1, p.panels);
    if (p.panels > 1) {
      const hashes = card.images.map(file => require('node:crypto').createHash('sha256').update(fs.readFileSync(path.join(__dirname, '../dist', file))).digest('hex'));
      assert.equal(new Set(hashes).size, p.panels, 'Repeated scene crop: ' + p.id);
    }
  }
  for (const c of cards.filter(c=>c.deckId.startsWith('duo-official-'))) {
    assert.equal(c.aiGenerated, undefined);
    assert.ok((c.images || []).every(file => file.startsWith('./images/duo/')));
  }
});
