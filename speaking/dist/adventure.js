(function (root) {
  // Each location corresponds to one existing broad topic, not invented exam questions.
  const places = [
    { id: 'park', name: '魔药温室', icon: '🌿', x: 18, y: 16, category: '健康与运动', host: '温室的同学', hello: '欢迎来到魔药温室，我们聊聊健康和运动吧。' },
    { id: 'market', name: '对角巷商店', icon: '🛍️', x: 84, y: 17, category: '购物与消费', host: '魔法商店店主', hello: '欢迎来到对角巷，一起来聊聊买东西吧。' },
    { id: 'home', name: '魔法宿舍', icon: '🕯️', x: 17, y: 34, category: '居住与环境', host: '宿舍室友', hello: '欢迎回宿舍！我们来聊聊家和住的地方。' },
    { id: 'school', name: '魔法图书馆', icon: '📚', x: 83, y: 34, aliases: [{ x: 50, y: 10, label: '霍格沃茨城堡' }], category: '学习与语言', host: '图书馆管理员', hello: '轻声一点，书本们正等着和您聊学习和语言。' },
    { id: 'theatre', name: '魔法礼堂', icon: '🎵', x: 50, y: 37, category: '爱好与休闲', host: '礼堂里的同学', hello: '欢迎来礼堂！我们聊聊喜欢做的事情。' },
    { id: 'station', name: '九又四分之三站', icon: '🚂', x: 17, y: 57, category: '交通与出行', host: '车站旅伴', hello: '列车快要开了，咱们聊聊怎么去目的地。' },
    { id: 'square', name: '猫头鹰广场', icon: '🦉', x: 50, y: 59, category: '日常生活与社交', host: '送信的朋友', hello: '猫头鹰带来一封信，我们聊聊日常生活吧。' },
    { id: 'office', name: '魔法部', icon: '🪄', x: 83, y: 57, category: '工作与职业', host: '魔法部同事', hello: '欢迎来魔法部，今天一起来聊聊工作。' },
    { id: 'cafe', name: '三把扫帚', icon: '🍺', x: 18, y: 80, category: '饮食与做饭', host: '酒馆店主', hello: '进来坐坐吧，我们聊聊吃的和喝的。' },
    { id: 'harbor', name: '黑湖小码头', icon: '⛵', x: 80, y: 87, category: '旅行与度假', host: '黑湖旅伴', hello: '小船快出发啦！我们来聊聊旅行和假期。' }
  ];
  function findPlace(id) { return places.find(place => place.id === id); }
  function queue(cards, state, placeId, date) {
    const place = findPlace(placeId);
    if (!place) return [];
    const group = cards.filter(card => card.category === place.category);
    const priority = card => {
      const record = state.cards[card.audioId];
      if (record && record.due <= date) return 0;
      if (!record) return 1;
      return 2;
    };
    return group.sort((a, b) => priority(a) - priority(b) || Number(!a.deckId.startsWith('duo-official-')) - Number(!b.deckId.startsWith('duo-official-'))).map(card => card.audioId);
  }
  function award(state, cardId, date) {
    const key = `${date}|${cardId}`;
    if (state.fishAwards.includes(key)) return false;
    state.fishAwards.push(key);
    return true;
  }
  const api = { places, findPlace, queue, award };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  if (root) root.DutchAdventure = api;
})(typeof window !== 'undefined' ? window : null);
