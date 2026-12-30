const test = require('node:test');
const assert = require('node:assert/strict');
const coach = require('../dist/coach.js');
const cards = require('../dist/speaking.js').cards.filter(card => /^(duo-official-|adappel-2025-)/.test(card.deckId) || card.deckId === 'network');

test('daily plan covers all active cards in ten study days without needing hidden decks', () => {
  const state = coach.hydrate(null);
  for (let day = 0; day < 10; day++) {
    const date = coach.shiftDate('2026-11-03', day);
    const queue = coach.buildQueue(cards, state, date);
    assert.ok(queue.length <= 30);
    assert.equal(new Set(queue).size, queue.length);
    for (const id of queue) {
      assert.ok(cards.some(card => card.audioId === id));
      coach.record(state, id, 'good', date);
    }
  }
  assert.equal(coach.summary(cards, state, '2026-11-12').covered, cards.length);
});

test('looking at an answer cannot be recorded as an independent answer', () => {
  const state = coach.hydrate(null);
  const actual = coach.record(state, 205, 'good', '2026-11-03', true);
  assert.equal(actual, 'help');
  assert.equal(state.cards[205].due, '2026-11-04');
  assert.equal(coach.summary(cards, state, '2026-11-03').independent, 0);
  assert.equal(coach.summary(cards, state, '2026-11-03').stable, 0);
});

test('repeats on the same day do not inflate different-day independent recall or unique practice', () => {
  const state = coach.hydrate(null);
  coach.record(state, 205, 'good', '2026-11-03');
  coach.record(state, 205, 'good', '2026-11-03');
  const s = coach.summary(cards, state, '2026-11-03');
  assert.equal(s.practiced, 1);
  assert.equal(s.independent, 1);
  assert.equal(s.attempts, 2);
  assert.equal(s.stable, 0);
  coach.record(state, 205, 'good', '2026-11-04');
  assert.equal(state.cards[205].due, '2026-11-07');
  assert.equal(coach.summary(cards, state, '2026-11-04').stable, 1);
});

test('a later difficult attempt removes current independent status and becomes due again', () => {
  const state = coach.hydrate(null);
  coach.record(state, 205, 'good', '2026-11-03');
  coach.record(state, 205, 'again', '2026-11-03');
  assert.equal(state.cards[205].due, '2026-11-03');
  assert.equal(coach.summary(cards, state, '2026-11-03').independent, 0);
  const next = coach.buildQueue(cards, state, '2026-11-04');
  assert.equal(next[0], 205);
});

test('refresh resumes the same session, and a second visit respects the daily new-card quota', () => {
  const state = coach.hydrate(null);
  const date = '2026-11-03';
  const ids = coach.buildQueue(cards, state, date);
  for (const id of ids.slice(0, 3)) coach.record(state, id, 'help', date);
  state.session = { date, ids, index: 3, mock: false };
  const restored = coach.hydrate(JSON.parse(JSON.stringify(state)));
  assert.equal(restored.session.ids[restored.session.index], ids[3]);
  const second = coach.buildQueue(cards, restored, date);
  assert.equal(second.filter(id => !restored.cards[id]).length, 17);
});

test('Amsterdam date rolls over independently of UTC, and a missed day never loses coverage', () => {
  assert.equal(coach.today(new Date('2026-11-03T23:30:00Z')), '2026-11-04');
  const state = coach.hydrate(null);
  coach.record(state, 205, 'help', '2026-11-03');
  assert.equal(coach.summary(cards, state, '2026-11-08').covered, 1);
  assert.ok(coach.buildQueue(cards, state, '2026-11-08').includes(205));
});
