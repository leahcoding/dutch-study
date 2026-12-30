const test = require('node:test');
const assert = require('node:assert/strict');
const adventure = require('../dist/adventure.js');
const coach = require('../dist/coach.js');
const cards = require('../dist/speaking.js').cards.filter(card => /^(duo-official-|adappel-2025-)/.test(card.deckId));

test('every current exam card belongs to exactly one playable landmark', () => {
  assert.equal(cards.length, 156);
  assert.equal(adventure.places.length, 10);
  for (const card of cards) assert.equal(adventure.places.filter(place => place.category === card.category).length, 1, card.topic);
  const state = coach.hydrate(null);
  for (const place of adventure.places) {
    const queue = adventure.queue(cards, state, place.id, '2026-11-04');
    assert.ok(queue.length > 0, place.name);
    assert.deepEqual(new Set(queue), new Set(cards.filter(card => card.category === place.category).map(card => card.audioId)), place.name + ' must include every card');
    assert.ok(queue.every(id => cards.find(card => card.audioId === id).category === place.category));
    assert.ok(queue[0] && cards.find(card => card.audioId === queue[0]).deckId.startsWith('duo-official-'));
  }
});

test('each landmark still includes every topic card after some have been practiced', () => {
  const state = coach.hydrate(null);
  const date = '2026-11-04';
  for (const card of cards.filter((_, index) => index % 3 === 0)) coach.record(state, card.audioId, 'good', date);
  const all = adventure.places.flatMap(place => adventure.queue(cards, state, place.id, date));
  assert.equal(all.length, 156);
  assert.deepEqual(new Set(all), new Set(cards.map(card => card.audioId)));
});

test('the castle and library lead to the same learning category without duplicating cards', () => {
  const school = adventure.findPlace('school');
  assert.equal(school.category, '学习与语言');
  assert.equal(school.aliases.length, 1);
  assert.equal(school.aliases[0].label, '霍格沃茨城堡');
  assert.equal(adventure.places.filter(place => place.category === school.category).length, 1);
});

test('a fish rewards an attempt once per card and local day, including practice with help', () => {
  const state = coach.hydrate(null);
  coach.record(state, 205, 'again', '2026-11-04');
  assert.equal(adventure.award(state, 205, '2026-11-04'), true);
  coach.record(state, 205, 'help', '2026-11-04');
  assert.equal(adventure.award(state, 205, '2026-11-04'), false);
  assert.equal(adventure.award(state, 205, '2026-11-05'), true);
  assert.equal(state.fishAwards.length, 2);
  assert.equal(coach.summary(cards, state, '2026-11-04').independent, 0);
});

test('previous progress migrates safely and a paused location and fish survive reload', () => {
  const state = coach.hydrate({cards:{205:{attempts:1, rating:'help', due:'2026-11-05', lastDate:'2026-11-04', goodDates:[]}}, days:{}, session:null});
  assert.equal(state.cards[205].attempts, 1);
  assert.deepEqual(state.fishAwards, []);
  adventure.award(state, 205, '2026-11-04');
  state.session = {date:'2026-11-04', ids:[205,206], index:1, mock:false, placeId:'school'};
  const restored = coach.hydrate(JSON.parse(JSON.stringify(state)));
  assert.deepEqual(restored.fishAwards, ['2026-11-04|205']);
  assert.equal(restored.session.placeId, 'school');
  assert.equal(restored.session.ids[restored.session.index], 206);
});

test('a landmark brings due difficult cards back before new cards', () => {
  const state = coach.hydrate(null);
  const place = adventure.findPlace('school');
  const school = cards.filter(card => card.category === place.category);
  const target = school[school.length - 1].audioId;
  coach.record(state, target, 'again', '2026-11-04');
  assert.equal(adventure.queue(cards, state, place.id, '2026-11-04')[0], target);
  assert.deepEqual(adventure.queue(cards, state, 'unknown', '2026-11-04'), []);
});
