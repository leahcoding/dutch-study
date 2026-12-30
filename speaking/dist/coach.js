/* Learning records are self-reports, never automatic speech assessment. */
(function (root) {
  const datePattern = /^\d{4}-\d{2}-\d{2}$/;
  function today(now = new Date()) {
    return new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Amsterdam', year: 'numeric', month: '2-digit', day: '2-digit' }).format(now);
  }
  function shiftDate(date, days) {
    const value = new Date(date + 'T12:00:00Z');
    value.setUTCDate(value.getUTCDate() + days);
    return value.toISOString().slice(0, 10);
  }
  function hydrate(value) {
    const state = { version: 1, cards: {}, days: {}, session: null, fishAwards: [] };
    if (!value || typeof value !== 'object') return state;
    for (const [id, item] of Object.entries(value.cards || {})) {
      if (!/^\d+$/.test(id) || !item || !datePattern.test(item.due) || !datePattern.test(item.lastDate)) continue;
      state.cards[id] = {
        attempts: Math.max(0, Number(item.attempts) || 0),
        goodDates: [...new Set((Array.isArray(item.goodDates) ? item.goodDates : []).filter(d => datePattern.test(d)))],
        rating: ['again', 'help', 'good'].includes(item.rating) ? item.rating : 'again',
        due: item.due, lastDate: item.lastDate
      };
    }
    for (const [date, item] of Object.entries(value.days || {})) {
      if (!datePattern.test(date) || !item) continue;
      const ids = key => [...new Set((Array.isArray(item[key]) ? item[key] : []).filter(id => Number.isInteger(id) && id > 0))];
      state.days[date] = { ids: ids('ids'), good: ids('good'), fresh: ids('fresh'), attempts: Math.max(0, Number(item.attempts) || 0) };
    }
    state.fishAwards = [...new Set((Array.isArray(value.fishAwards) ? value.fishAwards : []).filter(key => /^\d{4}-\d{2}-\d{2}\|\d+$/.test(key)))];
    const session = value.session;
    if (session && datePattern.test(session.date) && Array.isArray(session.ids)) {
      const ids = session.ids.filter(id => Number.isInteger(id) && id > 0).slice(0, 64);
      const index = Number.isInteger(session.index) ? Math.max(0, Math.min(session.index, ids.length)) : 0;
      state.session = { date: session.date, ids, index, mock: !!session.mock, placeId: typeof session.placeId === 'string' ? session.placeId : null };
    }
    return state;
  }
  function mixed(cards) {
    const groups = new Map();
    for (const card of cards) {
      const key = card.category || card.topic;
      if (!groups.has(key)) groups.set(key, []);
      groups.get(key).push(card);
    }
    const result = [];
    while ([...groups.values()].some(group => group.length)) {
      for (const group of groups.values()) if (group.length) result.push(group.shift());
    }
    return result;
  }
  function buildQueue(cards, state, date) {
    const freshToday = state.days[date]?.fresh.length || 0;
    const due = cards.filter(card => {
      const record = state.cards[card.audioId];
      return record && record.due <= date && record.lastDate !== date;
    }).sort((a, b) => {
      const left = state.cards[a.audioId], right = state.cards[b.audioId];
      return left.due.localeCompare(right.due) || (left.rating === 'again' ? -1 : 1) - (right.rating === 'again' ? -1 : 1);
    }).slice(0, 10);
    const ordered = [...cards].sort((a, b) => Number(!a.deckId.startsWith('duo-official-')) - Number(!b.deckId.startsWith('duo-official-')));
    const fresh = mixed(ordered.filter(card => !state.cards[card.audioId])).slice(0, Math.max(0, 20 - freshToday));
    const queue = [];
    while (due.length || fresh.length) {
      if (due.length) queue.push(due.shift());
      if (fresh.length) queue.push(fresh.shift());
      if (fresh.length) queue.push(fresh.shift());
    }
    // If today's new cards are done, a later visit can still retry difficult cards.
    if (!queue.length) queue.push(...cards.filter(card => state.cards[card.audioId]?.due <= date).slice(0, 10));
    return queue.map(card => card.audioId);
  }
  function record(state, id, rating, date, helped = false) {
    if (!['again', 'help', 'good'].includes(rating)) throw new Error('Unknown practice rating');
    if (helped && rating === 'good') rating = 'help';
    const previous = state.cards[id];
    const day = state.days[date] ||= { ids: [], good: [], fresh: [], attempts: 0 };
    if (!day.ids.includes(id)) day.ids.push(id);
    if (!previous && !day.fresh.includes(id)) day.fresh.push(id);
    if (rating === 'good' && !day.good.includes(id)) day.good.push(id);
    if (rating !== 'good') day.good = day.good.filter(item => item !== id);
    day.attempts++;
    const goodDates = [...(previous?.goodDates || [])];
    if (rating === 'good' && !goodDates.includes(date)) goodDates.push(date);
    const gap = rating === 'again' ? 0 : rating === 'help' ? 1 : goodDates.length >= 3 ? 6 : goodDates.length >= 2 ? 3 : 1;
    state.cards[id] = { attempts: (previous?.attempts || 0) + 1, rating, goodDates, lastDate: date, due: shiftDate(date, gap) };
    return rating;
  }
  function summary(cards, state, date) {
    const day = state.days[date] || { ids: [], good: [], fresh: [], attempts: 0 };
    return {
      practiced: day.ids.length, independent: day.good.length, attempts: day.attempts, fresh: day.fresh.length,
      covered: cards.filter(card => state.cards[card.audioId]).length,
      stable: cards.filter(card => state.cards[card.audioId]?.goodDates.length >= 2 && state.cards[card.audioId].rating === 'good').length,
      due: cards.filter(card => state.cards[card.audioId]?.due <= date).length,
      studyDay: Math.min(10, Object.keys(state.days).filter(d => d <= date && state.days[d].attempts > 0).length + (day.attempts ? 0 : 1))
    };
  }
  const api = { today, shiftDate, hydrate, buildQueue, record, summary };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  if (root) root.DutchCoach = api;
})(typeof window !== 'undefined' ? window : null);
