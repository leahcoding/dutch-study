(() => {
  const $ = id => document.getElementById(id);
  const learning = window.DutchCoach;
  const adventure = window.DutchAdventure;
  const practice = window.DutchPractice;
  const cards = practice.cards;
  const storageKey = 'dutch-laifu-magic-coach-v1';
  let state;
  let storageAvailable = true;
  try { state = learning.hydrate(JSON.parse(localStorage.getItem(storageKey) || 'null')); }
  catch { state = learning.hydrate(null); }
  let date = learning.today();
  let active = false;
  let helped = false;
  let hintLevel = 0;
  let ratingBusy = false;
  const validIds = new Set(cards.map(card => card.audioId));
  if (state.session) {
    if (state.session.date !== date || state.session.ids.some(id => !validIds.has(id))) state.session = null;
  }

  function save() {
    try { localStorage.setItem(storageKey, JSON.stringify(state)); }
    catch {
      storageAvailable = false;
      $('coach-storage').textContent = '当前浏览器无法保存记录；关页后进度可能丢失。您仍然可以继续练。';
    }
  }
  function syncDate() {
    const next = learning.today();
    if (next !== date) {
      date = next;
      state.session = null;
      active = false;
      practice.stop();
      $('practice-panel').hidden = true;
      $('coach-break').hidden = true;
      $('coach-start').hidden = false;
      $('cat-moods').hidden = false;
      save();
    }
  }
  function say(title, message) {
    $('cat-title').textContent = title;
    $('cat-message').textContent = message;
    $('coach-local-message').textContent = `${title} ${message}`;
  }
  function home() {
    const s = learning.summary(cards, state, date);
    $('coach-today').textContent = String(s.practiced);
    $('coach-independent').textContent = String(s.independent);
    $('coach-covered').textContent = `${s.covered} / ${cards.length}`;
    $('cat-eyebrow').textContent = `第 ${s.studyDay} 次冲刺 · 17 号口语考试`;
    $('coach-progress-note').textContent = `目前 ${s.stable} 道题在至少两个不同日期自评能独立说出。它是复习记录，不代表考试分数。`;
    const fresh = Math.min(cards.length - s.covered, Math.max(0, 20 - s.fresh));
    $('coach-plan').textContent = s.covered === cards.length
      ? `题库都接触过了。今天照顾薄弱题，也可以完整练一套。`
      : `今天建议再接触 ${fresh} 道新题，穿插到期复习。先从三题开始，早晚分着练。`;
    const session = state.session;
    $('coach-start').textContent = session && session.date === date && session.index < session.ids.length
      ? `接着陪我练 · 第 ${session.index + 1} 题 →` : '陪我练 3 题 →';
    $('coach-start').hidden = active || !$('coach-break').hidden;
    $('cat-moods').hidden = active || !$('coach-break').hidden;
    if (storageAvailable) $('coach-storage').textContent = '魔法版的进度保存在当前浏览器，与原网页分开记录。';
    window.DutchMap?.render();
  }
  function currentSessionCard() {
    return cards.find(card => card.audioId === state.session?.ids[state.session.index]);
  }
  function showCurrent(play = false) {
    const card = currentSessionCard();
    if (!card) { finishRound(true); return; }
    active = true;
    helped = false;
    hintLevel = 0;
    ratingBusy = false;
    practice.speakingMode();
    practice.showCard(card.audioId);
    $('practice-panel').hidden = false;
    $('practice-panel').classList.toggle('is-guided', true);
    $('coach-pause').hidden = false;
    $('coach-local-message').hidden = false;
    $('coach-break').hidden = true;
    const place = adventure.findPlace(state.session.placeId);
    $('practice-panel').setAttribute('data-place', place?.id || '');
    $('adventure-map').hidden = !!place;
    $('scene-welcome').hidden = !place;
    $('coach-map-back').hidden = !place;
    $('fish-feedback').hidden = true;
    if (place) {
      $('scene-icon').textContent = place.icon;
      $('scene-name').textContent = `${place.icon} ${place.name} · 来福陪您`;
      $('scene-greeting').textContent = `大太太，${place.hello}`;
    }
    $('library-options').open = false;
    $('coach-guidance').hidden = false;
    $('coach-round-label').hidden = false;
    const completedIds = new Set(state.session.ids.slice(0, state.session.index));
    const uniqueCount = new Set(state.session.ids).size;
    $('coach-round-label').textContent = place
      ? completedIds.has(card.audioId)
        ? `${place.name} · 复习中（已练 ${completedIds.size} / ${uniqueCount} 题）`
        : `${place.name} · 第 ${completedIds.size + 1} / ${uniqueCount} 题`
      : state.session.mock
      ? `整套练习 · ${state.session.index + 1} / ${state.session.ids.length}`
      : `这一小轮 · ${state.session.index % 3 + 1} / ${Math.min(3, state.session.ids.length - Math.floor(state.session.index / 3) * 3)}`;
    $('coach-rating').hidden = true;
    $('coach-hint-text').hidden = true;
    $('coach-retry').hidden = true;
    $('rate-good').disabled = false;
    $('rate-good').textContent = '能独立说出来';
    $('coach-step').textContent = '① 听一遍问题，再试着开口。说短句就行。';
    $('coach-hint').textContent = '扶我一把';
    $('reveal-answer').hidden = true;
    $('speaking-previous').parentElement.hidden = true;
    say(place ? `大太太，咱们到${place.name}啦。` : '喵，就眼前这一道。', place ? '先听问题，再说一句。奴婢在旁边，有需要就点“扶我一把”。' : '先听，再试着说。卡住就叫来福，咱们一起拆。');
    home();
    if (play) practice.playQuestion();
    $('practice-panel').scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
  function start(mock = false) {
    syncDate();
    if (mock) {
      const decks = ['duo-official-1', 'duo-official-2', 'duo-official-3'];
      const attempts = deck => cards.filter(card => card.deckId === deck).reduce((sum, card) => sum + (state.cards[card.audioId]?.attempts || 0), 0);
      decks.sort((a, b) => attempts(a) - attempts(b));
      state.session = { date, ids: cards.filter(card => card.deckId === decks[0]).map(card => card.audioId), index: 0, mock: true };
    } else if (!state.session || state.session.date !== date || state.session.index >= state.session.ids.length) {
      const ids = learning.buildQueue(cards, state, date);
      if (!ids.length) {
        say('今天的这一轮已经收好啦。', '您可以练一套 DUO，也可以自由选题。来福陪您继续。');
        home();
        return;
      }
      state.session = { date, ids, index: 0, mock: false };
    }
    save();
    showCurrent(true);
  }
  function onHelp() {
    if (!active) return;
    helped = true;
    $('rate-good').disabled = true;
    $('rate-good').textContent = '遮住提示后，再独立试一次';
    $('coach-retry').hidden = false;
    $('coach-rating').hidden = false;
    $('coach-step').textContent = '② 借一点提示也算练习。跟着说，再遮住试试。';
  }
  function hint() {
    if (!active) return;
    onHelp();
    const card = currentSessionCard();
    hintLevel++;
    if (hintLevel === 1) {
      practice.revealQuestion();
      $('coach-hint-text').textContent = '先看看问题在问什么。按题目要求，每个要点说一个短句。';
      $('coach-hint').textContent = '给我一个开头';
      say('先弄明白它在问什么。', '问题和中文已经放出来了。先抓住要回答的几个小点。');
    } else if (hintLevel === 2) {
      const opening = card.answer.trim().split(/\s+/).slice(0, 3).join(' ');
      $('coach-hint-text').textContent = `${opening} …`;
      $('coach-hint').textContent = '一起听完整示范';
      say('奴婢递个开头。', '沿着这个开头接一句。用您会说的词就好。');
    } else {
      practice.revealAnswer();
      practice.playAnswer();
      $('coach-hint-text').textContent = '先跟着示范说一遍。准备好了，点“遮住提示，我再试一次”。';
      $('coach-hint').textContent = '再听一次示范';
      say('这一遍，奴婢陪着您说。', '听完整答案，跟一句。等会儿把提示盖住，再试自己的那一句。');
    }
    $('coach-hint-text').hidden = false;
  }
  function finishRound(done = false) {
    active = false;
    practice.stop();
    $('practice-panel').hidden = true;
    $('coach-break').hidden = false;
    const s = learning.summary(cards, state, date);
    const place = adventure.findPlace(state.session?.placeId);
    $('coach-break-title').textContent = place && done ? `${place.name}的题都练过一遍啦。🐾` : state.session?.mock && done ? '一整套，练完了。🐾' : '这一小轮，收好啦。🐾';
    $('coach-break-message').textContent = `今天已经练过 ${s.practiced} 道不同的题，其中 ${s.independent} 道自评能独立说出。需要提示的题也记下了，后面接着陪您练。`;
    $('coach-map-break').hidden = !place || done;
    $('coach-continue').textContent = place ? (done ? '回到地图逛逛' : '继续这里的冒险') : (done ? '继续安排下一小轮' : '再陪我练 3 题');
    say('刚才那些开口，都算数。', '现在可以喝口水、歇一下。想继续，奴婢再递三题。');
    home();
    save();
  }
  function rate(rating) {
    if (!active || ratingBusy) return;
    if ($('coach-rating').hidden) return;
    syncDate();
    if (!active) { home(); return; }
    ratingBusy = true;
    const session = state.session;
    const id = session.ids[session.index];
    const actual = learning.record(state, id, rating, date, helped);
    const isAdventure = !!adventure.findPlace(session.placeId);
    const fishEarned = isAdventure && adventure.award(state, id, date);
    if (actual === 'again' && !session.mock && session.ids.length < 64 && !session.ids.slice(session.index + 1).includes(id)) {
      session.ids.splice(Math.min(session.index + 3, session.ids.length), 0, id);
    }
    session.index++;
    save();
    const done = session.index >= session.ids.length;
    if (done || (!isAdventure && !session.mock && session.index % 3 === 0)) {
      finishRound(done);
      if (isAdventure) $('coach-break-message').textContent += fishEarned ? ' 🐟 刚才那题的小鱼干收好啦！' : ' 🐟 这题今天的小鱼干已经领过啦。';
    }
    else {
      showCurrent(isAdventure);
      if (isAdventure) {
        $('fish-feedback').textContent = fishEarned ? '🐟 +1 小鱼干！您刚才的尝试，来福收好啦。' : '🐟 这道咒语今天的小鱼干已经领过啦，再练一次也很棒。';
        $('fish-feedback').hidden = false;
      }
      if (actual === 'good') say('这题，您自己说出来了。', '奴婢记下了。隔天咱们再看看能不能自己答出来，现在来下一题。');
      else if (actual === 'help') say('借着提示，也往前走了一步。', '这题明天再见。眼前先换一道，慢慢把能说的句子攒起来。');
      else say('这题先交给奴婢记着。', '待会儿再回来试。先换一道，不必在一题上耗光力气。');
    }
  }
  function rest() {
    active = false;
    practice.stop();
    $('practice-panel').hidden = true;
    $('coach-break').hidden = true;
    $('adventure-map').hidden = false;
    home();
    say('歇一会儿，位置给您留着。', '再点同一个地点，奴婢就从这里接着陪您。');
    $('adventure-map').scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
  function manual() {
    active = false;
    practice.stop();
    $('coach-guidance').hidden = true;
    $('coach-round-label').hidden = true;
    $('coach-pause').hidden = true;
    $('coach-map-back').hidden = true;
    $('scene-welcome').hidden = true;
    $('fish-feedback').hidden = true;
    $('coach-local-message').hidden = true;
    $('practice-panel').classList.toggle('is-guided', false);
    $('reveal-answer').hidden = false;
    $('speaking-previous').parentElement.hidden = false;
    home();
  }
  $('coach-start').addEventListener('click', () => start());
  function backToMap() {
    rest();
    $('adventure-map').scrollIntoView({ behavior: 'smooth', block: 'start' });
    say('大太太，咱们回到魔法地图啦。', '想去哪儿冒险都行，来福陪着您。');
  }
  function enterPlace(placeId) {
    syncDate();
    const place = adventure.findPlace(placeId);
    if (!place) return;
    const old = state.session;
    if (!(old && old.date === date && old.placeId === placeId && old.index < old.ids.length)) {
      const ids = adventure.queue(cards, state, placeId, date);
      if (!ids.length) { say('这个地方暂时没有题。', '咱们先逛逛别处吧。'); return; }
      state.session = { date, ids, index: 0, mock: false, placeId };
    }
    save();
    showCurrent(true);
  }
  $('coach-continue').addEventListener('click', () => {
    if (state.session?.placeId && state.session.index >= state.session.ids.length) backToMap();
    else start();
  });
  $('coach-rest').addEventListener('click', rest);
  $('coach-pause').addEventListener('click', rest);
  $('coach-map-back').addEventListener('click', backToMap);
  $('coach-map-break').addEventListener('click', backToMap);
  $('coach-mock').addEventListener('click', () => start(true));
  $('coach-library').addEventListener('click', () => {
    manual();
    $('practice-panel').hidden = false;
    $('coach-break').hidden = true;
    $('library-options').open = true;
    $('practice-panel').scrollIntoView({ behavior: 'smooth', block: 'start' });
    say('这回您挑，来福陪着。', '自由翻卡时不记自评进度；想让来福挑题，点上面的陪练按钮。');
  });
  $('coach-said').addEventListener('click', () => {
    if (!active) return;
    $('coach-rating').hidden = false;
    $('coach-step').textContent = '③ 刚才回答了题目里的每个要点吗？自己判断，再选下面一项。';
    say('愿意开口，就已经启动了。', '按刚才的真实表现选。需要提示很正常，来福会据此安排复习。');
  });
  $('coach-hint').addEventListener('click', hint);
  $('coach-retry').addEventListener('click', () => {
    if (!active) return;
    helped = false;
    hintLevel = 0;
    practice.hideText();
    $('coach-hint-text').hidden = true;
    $('coach-rating').hidden = true;
    $('coach-retry').hidden = true;
    $('rate-good').disabled = false;
    $('rate-good').textContent = '能独立说出来';
    $('coach-hint').textContent = '扶我一把';
    $('coach-step').textContent = '再听问题，把提示盖住，用自己的话答一次。';
    say('提示盖好啦，轮到您了。', '刚才那句已经练过。试试现在能不能自己说出来。');
    practice.playQuestion();
  });
  for (const rating of ['good', 'help', 'again']) $('rate-' + rating).addEventListener('click', () => rate(rating));
  $('mood-low').addEventListener('click', () => {
    say('没力气，奴婢陪着您。', '第一步只听一道题。点下面，奴婢帮您放出来，再决定下一步。');
    $('coach-start').textContent = '好，先陪我听一道 →';
  });
  $('mood-anxious').addEventListener('click', () => {
    say('先松一松肩，奴婢在这儿。', '眼前只管一句短句。说不出来就用提示，咱们把这一小步走完。');
    $('coach-start').textContent = '先试一句就好 →';
  });
  $('mood-ready').addEventListener('click', () => start());
  window.DutchCompanion = { onHelp, onManualNavigation: manual, isActive: () => active, enterPlace, getState: () => state };
  document.addEventListener('visibilitychange', () => { syncDate(); home(); });
  if (state.days[date]?.attempts) {
    say('回来啦，大太太。', '今天开过的口，奴婢都记着。点一下，接着刚才那一步走。');
  } else if (Object.keys(state.days).length) {
    say('大太太来啦，今天从这里接着。', '到期复习和新题已经排好。先说一句，慢慢找回感觉。');
  }
  home();
})();
