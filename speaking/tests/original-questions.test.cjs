const test = require('node:test');
const assert = require('node:assert/strict');
const {cards} = require('../dist/speaking.js');
const source = require('../sources/original-prompts.json');

test('all Ad Appel cards retain the independently recovered source questions and full translations', () => {
  let checked = 0;
  for (const deckId of new Set(cards.map(card => card.deckId))) {
    if (deckId.startsWith('duo-official-') || deckId === 'network') continue;
    const deck = cards.filter(card => card.deckId === deckId);
    const reference = deckId === 'personal' ? source.videos[0] :
      deckId.startsWith('adappel-pdf-') ? source.pdfs[Number(deckId.split('-').pop()) - 1] :
      source.videos[Number(deckId.split('-').pop()) - 1];
    assert.equal(deck.length, reference.questions.length);
    deck.forEach((card, index) => {
      assert.equal(card.question, reference.questions[index].question, deckId + ' question ' + (index + 1));
      assert.equal(card.questionZh, reference.questions[index].questionZh, deckId + ' translation ' + (index + 1));
      assert.equal(card.questionAudioVersion, 'original-20261107');
      checked++;
    });
  }
  assert.equal(checked, 204);
});

test('restored prompts retain examiner context, original verb forms, and picture instructions', () => {
  const deck = id => cards.filter(card => card.deckId === id);
  assert.match(deck('adappel-2025-1')[4].question, /^Ik woon in een rijtjeshuis in Heemstede\./);
  assert.match(deck('adappel-2025-2')[7].question, /hoe heeft ze haar kaartje gekocht/);
  assert.match(deck('adappel-2025-2')[11].question, /Gebruik alle plaatjes\./);
  assert.match(deck('adappel-2025-9')[6].question, /rechterhand/);
});
