const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');

function speaking() {
  try { return require('../dist/speaking.js'); }
  catch (error) {
    if (error.code === 'MODULE_NOT_FOUND') return null;
    throw error;
  }
}

test('keeps the original twelve cards and adds all seven twelve-card Ad Appel practice decks', () => {
  const cards = speaking()?.cards;
  assert.equal(cards?.filter(card => card.deckId !== "network").length, 252);
  for (const card of cards) {
    assert.ok(card.topic && card.question && card.questionZh && card.answer && card.answerZh);
  }
  assert.match(cards[0].question, /vakantie/i);
  assert.match(cards[0].answer, /China/);
  const practice = cards.filter(card => card.deckId?.startsWith('adappel-pdf-'));
  assert.equal(practice.length, 84);
  for (let set = 1; set <= 7; set++) {
    assert.equal(practice.filter(card => card.deckId === `adappel-pdf-${set}`).length, 12);
  }
});

test('includes twelve usable cards for each of the nine 2025 video exercises', () => {
  const cards = speaking().cards;
  const videoCards = cards.filter(card => card.deckId.startsWith('adappel-2025-'));
  assert.equal(videoCards.length, 108);
  assert.equal(new Set(cards.map(card => card.audioId)).size, cards.length);
  for (let exercise = 1; exercise <= 9; exercise++) {
    const deck = videoCards.filter(card => card.deckId === 'adappel-2025-' + exercise);
    assert.equal(deck.length, 12);
    assert.ok(deck.every(card => card.question && card.questionZh && card.answer && card.answerZh));
    assert.ok(deck.every(card => /^https:\/\/www.youtube.com\/watch\?v=/.test(card.sourceUrl)));
  }
  assert.equal(cards[96].audioId, 97);
  assert.equal(cards[203].audioId, 204);
});

test('publishes official links for all seven PDF decks and nine current-format videos', () => {
  const sources = speaking()?.sources;
  assert.equal(sources?.pdfs?.length, 7);
  assert.equal(sources?.videos?.length, 9);
  assert.equal(sources?.playlists?.length, 2);
  assert.ok(sources.pdfs.every(item => /^https:\/\//.test(item.url)));
  assert.ok(sources.videos.every(item => /^https:\/\//.test(item.url)));
  assert.ok(sources.playlists.every(item => /^https:\/\//.test(item.url)));
});

test('includes all three official DUO A2 speaking practice exams', () => {
  const practices = speaking()?.sources?.duoSpeaking;
  assert.deepEqual(practices?.map(item => item.url), [
    'https://oefenexamensduo.optimumassessment.com/spa/assessment-login/#/DZ66',
    'https://oefenexamensduo.optimumassessment.com/spa/assessment-login/#/N94P',
    'https://oefenexamensduo.optimumassessment.com/spa/assessment-login/#/TKWW'
  ]);
});

test('includes all 48 DUO cards with their complete local original picture and video assets', () => {
  const path = require('node:path');
  const cards = speaking().cards.filter(card => card.deckId.startsWith('duo-official-'));
  assert.equal(cards.length, 48);
  for (let exam = 1; exam <= 3; exam++) {
    const deck = cards.filter(card => card.deckId === 'duo-official-' + exam);
    assert.equal(deck.length, 16);
    assert.deepEqual(deck.map(card => card.questionNumber), Array.from({length:16}, (_,i) => i + 1));
    for (const card of deck) {
      const n = card.questionNumber;
      assert.equal(card.images.length, n <= 4 ? 0 : n <= 8 ? 1 : n <= 12 ? 2 : 3);
      assert.ok(card.questionZh && card.answer && card.answerZh);
      const files = [...card.images, ...(card.sourceVideo ? [card.sourceVideo] : [])];
      for (const file of files) {
        assert.ok(fs.statSync(path.join(__dirname, '../dist', file.slice(2))).size > 1000, file);
      }
      assert.equal(!!card.sourceVideo, n <= 4);
    }
  }
});

test('provides a matching local illustration for each personal picture question', () => {
  const cards = speaking().cards.filter(card => card.deckId === 'personal');
  const expected = [
    ['图片：走路', './images/speaking/walking.jpg'],
    ['图片：上班', './images/speaking/commute.jpg'],
    ['图片：修车', './images/speaking/car-service.jpg'],
    ['图片：飞机', './images/speaking/flight-attendant.jpg']
  ];

  assert.equal(cards.filter(card => card.image).length, 4);
  for (const [topic, image] of expected) {
    const card = cards.find(item => item.topic === topic);
    assert.equal(card?.image, image, `${topic} should use its own illustration`);
    assert.ok(card.imageAlt, `${topic} should have descriptive alternative text`);
    assert.ok(fs.existsSync(require('node:path').join(__dirname, '../dist', image.slice(2))), `${image} should be included in the site`);
  }
});

test('practice answers stay short and Chinese translations cover each Dutch sentence', () => {
  for (const card of speaking().cards.filter(item => item.deckId?.startsWith('adappel-pdf-'))) {
    const dutch = card.answer.split(/\.\s*/).filter(Boolean);
    const chinese = card.answerZh.split('。').filter(Boolean);
    assert.ok(dutch.length >= 2 && dutch.length <= 4, `${card.topic} should stay concise`);
    assert.equal(chinese.length, dutch.length, `${card.topic} translation is incomplete`);
    for (const sentence of dutch) {
      assert.ok(sentence.trim().split(/\s+/).length <= 10, `${card.topic} has a long sentence: ${sentence}`);
    }
  }
});

test('speaking script does not reserve a global speakingCards declaration', () => {
  const source = fs.readFileSync(require.resolve('../dist/speaking.js'), 'utf8');
  const context = vm.createContext({ window: {} });
  vm.runInContext(fs.readFileSync(require.resolve('../dist/duo.js'), 'utf8'), context);
  vm.runInContext(fs.readFileSync(require.resolve('../dist/network.js'), 'utf8'), context);
  vm.runInContext(source, context);
  assert.doesNotThrow(() => vm.runInContext('const speakingCards = [];', context));
});
