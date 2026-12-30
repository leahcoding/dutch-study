const $ = id => document.getElementById(id);
const saved = (() => {
  try { return JSON.parse(localStorage.getItem("a2-writing-cards") || "{}"); }
  catch { return {}; }
})();
// Keep older decks in the source so they can be restored after the exam.
const speakingCards = window.DutchSpeaking.cards.filter(item =>
  item.deckId.startsWith("duo-official-") || item.deckId.startsWith("adappel-2025-") || item.deckId === "network"
);
const speakingDeck = $("speaking-deck");
const speakingTopic = $("speaking-topic");
const speakingSources = window.DutchSpeaking.sources;
const requestedSpeakingDeck = new URLSearchParams(location.search).get("deck");
let speakingDeckId = requestedSpeakingDeck || saved.speakingDeckId || "duo-official-1";
let speakingTopicName = requestedSpeakingDeck ? "all" : saved.speakingTopicName || "all";
let speakingIndex = !requestedSpeakingDeck && Number.isInteger(saved.speakingIndex) && saved.speakingIndex >= 0 && saved.speakingIndex < speakingCards.length ? saved.speakingIndex : 0;
const validReviewIds = new Set(speakingCards.map(item => item.audioId));
const initialReviewIds = (() => {
  if (Array.isArray(saved.reviewIds)) return saved.reviewIds;
  try {
    const coach = JSON.parse(localStorage.getItem("dutch-cat-coach-v1") || "null");
    return Object.entries(coach?.cards || {}).filter(([, item]) => ["again", "help"].includes(item?.rating)).map(([id]) => Number(id));
  } catch { return []; }
})();
const reviewIds = new Set(initialReviewIds.filter(id => validReviewIds.has(id)));
let reviewOnly = saved.reviewOnly === true && !requestedSpeakingDeck;
let answerVisible = false;
let questionVisible = false;
const duoDecks = ["duo-official-1", "duo-official-2", "duo-official-3"];
let practiceView = !requestedSpeakingDeck && saved.practiceView === "duo" ? "duo" : "library";
let duoDeckId = duoDecks.includes(saved.duoDeckId) ? saved.duoDeckId : "duo-official-1";
let librarySelection = saved.librarySelection || null;
if (practiceView === "duo") {
  speakingDeckId = duoDeckId;
  speakingTopicName = "all";
  reviewOnly = false;
}
let currentAudio = null;

function persist() {
  try { localStorage.setItem("a2-writing-cards", JSON.stringify({ speakingIndex, speakingDeckId, speakingTopicName, reviewIds: [...reviewIds], reviewOnly, practiceView, duoDeckId, librarySelection })); return true; }
  catch { return false; }
}

const deckNames = new Map(speakingCards.map(item => [item.deckId, item.deckName.replace("DUO 官方", "DUO 2024 官方")]));
const deckRank = id => id.startsWith("duo-official-") ? 0 : id.startsWith("adappel-2025-") ? 1 : 2;
const orderedDeckNames = [...deckNames].sort(([a], [b]) => deckRank(a) - deckRank(b));
[{ id: "all", name: "全部题库" }, ...orderedDeckNames.map(([id, name]) => ({ id, name }))].forEach(deck => {
  const option = document.createElement("option");
  option.value = deck.id;
  option.textContent = deck.name + " · " + (deck.id === "all" ? speakingCards.length : speakingCards.filter(item => item.deckId === deck.id).length) + "题";
  speakingDeck.append(option);
});
if (!["all", ...deckNames.keys()].includes(speakingDeckId)) {
  speakingDeckId = "duo-official-1";
  speakingTopicName = "all";
  speakingIndex = 0;
}
speakingDeck.value = speakingDeckId;

function cardsInDeck() {
  return speakingDeckId === "all" ? speakingCards : speakingCards.filter(item => item.deckId === speakingDeckId);
}

function fillTopicOptions() {
  const previous = speakingCards.find(item => item.topic === speakingTopicName)?.category || speakingTopicName;
  speakingTopic.replaceChildren();
  const allOption = document.createElement("option");
  allOption.value = "all";
  allOption.textContent = "全部主题";
  speakingTopic.append(allOption);
  const deckCards = cardsInDeck();
  const countedCards = deckCards.filter(item => !reviewOnly || reviewIds.has(item.audioId));
  window.DutchSpeaking.categories.filter(topic => deckCards.some(item => item.category === topic)).forEach(topic => {
    const option = document.createElement("option");
    option.value = topic;
    option.textContent = topic + " · " + countedCards.filter(item => item.category === topic).length + "题";
    speakingTopic.append(option);
  });
  speakingTopicName = [...speakingTopic.children].some(option => option.value === previous) ? previous : "all";
  speakingTopic.value = speakingTopicName;
}

function visibleSpeakingCards() {
  return cardsInDeck().filter(item => (!reviewOnly || reviewIds.has(item.audioId)) && (speakingTopicName === "all" || item.category === speakingTopicName));
}

function addSourceLinks(target, items) {
  items.forEach(item => {
    const link = document.createElement("a");
    link.href = item.url;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    link.textContent = item.title;
    target.append(link);
  });
}

fillTopicOptions();
addSourceLinks($("speaking-video-links"), speakingSources.videos);
addSourceLinks($("duo-speaking-links"), speakingSources.duoSpeaking);

function renderSpeaking() {
  const visible = visibleSpeakingCards();
  if (speakingIndex >= visible.length) speakingIndex = 0;
  const item = visible[speakingIndex];
  renderReviewControls(item);
  $("speaking-card-content").hidden = !item;
  $("review-empty").hidden = !!item;
  $("review-empty").textContent = reviewIds.size === 0
    ? "还没有需要再学的题。遇到不会的题，点“不会”就会收进这里。"
    : "当前筛选下没有待复习的题，可以切换题库、主题，或将学习状态改为“全部题目”。";
  if (!item) {
    stopSpeech();
    stopSourceVideo();
    $("speaking-video-panel").open = false;
    $("speaking-count").textContent = "0 / 0";
    return;
  }
  speakingDeck.value = speakingDeckId;
  speakingTopic.value = speakingTopicName;
  $("speaking-source-note").textContent = item.sourceNote || "";
  $("speaking-source-note").hidden = !item.sourceNote;
  $("speaking-scene").hidden = !item.sceneDescription;
  $("speaking-scene").open = false;
  $("speaking-scene-text").textContent = item.sceneDescription || "";
  $("speaking-badge").textContent = item.questionType ? item.questionType + " · " + item.topic : item.topic;
  const sourceLink = $("speaking-source");
  sourceLink.hidden = !item.sourceUrl;
  sourceLink.textContent = item.sourceTitle || "";
  if (item.sourceUrl) sourceLink.href = item.sourceUrl;
  else sourceLink.removeAttribute("href");
  $("speaking-video-panel").open = false;
  $("speaking-video-panel").hidden = !(item.sourceEmbedUrl || item.sourceVideo);
  stopSourceVideo();
  $("speaking-question-label").textContent = item.questionOrigin === "scenario-prompt" ? "荷兰语练习题" : "荷兰语原题";
  $("speaking-question").textContent = item.question;
  $("speaking-question-zh").textContent = item.questionZh;
  $("speaking-answer").textContent = item.answer;
  $("speaking-answer-zh").textContent = item.answerZh;
  renderExpansions(item);
  renderHealthReference(item);
  const picture = $("speaking-image");
  const picturePanel = $("speaking-image-panel");
  const gallery = $("speaking-images");
  gallery.replaceChildren();
  gallery.classList.toggle("ai-picture-gallery", !!item.aiGenerated);
  $("speaking-image-note").textContent = item.imageNote || "练习示意图 · 非考试原图";
  if (item.images?.length) {
    picture.removeAttribute("src");
    picture.alt = "";
    picture.hidden = true;
    item.images.forEach((src, index) => {
      const image = document.createElement("img");
      image.src = src;
      image.alt = item.aiGenerated ? item.imageAlt + " · AI 练习图 " + (index + 1) : item.sourceTitle + " · " + item.topic + " · 图片 " + (index + 1);
      image.loading = "lazy";
      gallery.append(image);
    });
    picturePanel.hidden = false;
  } else if (item.image) {
    picture.src = item.image;
    picture.alt = item.imageAlt;
    picture.hidden = false;
    picturePanel.hidden = false;
  } else {
    picture.removeAttribute("src");
    picture.alt = "";
    picturePanel.hidden = true;
  }
  $("speaking-text-panel").hidden = !(answerVisible || questionVisible);
  $("speaking-answer-panel").hidden = !answerVisible;
  $("reveal-answer").textContent = answerVisible ? "隐藏问题和答案" : "点一下看问题和答案";
  $("reveal-answer").setAttribute("aria-expanded", String(answerVisible));
  $("speaking-count").textContent = (speakingIndex + 1) + " / " + visible.length;
  $("speaking-progress").max = visible.length;
  $("speaking-progress").value = speakingIndex + 1;
  $("speaking-previous").disabled = speakingIndex === 0;
  $("speaking-next").disabled = speakingIndex === visible.length - 1;
}

function renderReviewControls(item) {
  const scopedCards = cardsInDeck().filter(card => speakingTopicName === "all" || card.category === speakingTopicName);
  $("speaking-status").value = reviewOnly ? "review" : "all";
  $("status-all-option").textContent = "全部题目 · " + scopedCards.length + " 题";
  $("status-review-option").textContent = "还要再学 · " + scopedCards.filter(card => reviewIds.has(card.audioId)).length + " 题";
  const needed = !!item && reviewIds.has(item.audioId);
  $("review-again").textContent = needed ? "不会 · 已加入再学" : "不会 · 加入再学";
  $("review-again").setAttribute("aria-pressed", String(needed));
  $("review-known").disabled = !needed;
  $("review-card-status").textContent = needed ? "这题在再学池里，学会后点“会了”移出。" : "不会的题可以先收起来，之后集中复习。";
}

function markForReview(id, needed) {
  if (!validReviewIds.has(id)) return;
  const current = visibleSpeakingCards()[speakingIndex];
  if (needed) reviewIds.add(id);
  else reviewIds.delete(id);
  const stored = persist();
  if (reviewOnly && !needed) {
    answerVisible = false;
    questionVisible = false;
    stopSpeech();
    fillTopicOptions();
    speakingIndex = Math.min(speakingIndex, Math.max(0, visibleSpeakingCards().length - 1));
    renderSpeaking();
    persist();
  } else {
    renderReviewControls(current);
  }
  $("review-message").textContent = (needed ? "已加入再学池。" : "已移出再学池。") + (stored ? "" : "浏览器无法保存，关闭网页后标记可能丢失。");
}

$("speaking-status").addEventListener("change", () => {
  reviewOnly = $("speaking-status").value === "review";
  speakingIndex = 0;
  answerVisible = false;
  questionVisible = false;
  stopSpeech();
  fillTopicOptions();
  renderSpeaking();
  persist();
  $("review-message").textContent = reviewOnly ? "已筛选还要再学的题。" : "已显示当前题库和主题的全部题目。";
});

$("review-again").addEventListener("click", () => {
  const item = visibleSpeakingCards()[speakingIndex];
  if (item) markForReview(item.audioId, true);
});
$("review-known").addEventListener("click", () => {
  const item = visibleSpeakingCards()[speakingIndex];
  if (item) markForReview(item.audioId, false);
});

function renderHealthReference(item) {
  const panel = $("health-reference");
  const body = $("health-reference-groups");
  panel.open = false;
  body.replaceChildren();
  panel.hidden = !answerVisible || item.category !== "健康与运动" || !window.DutchHealth;
  if (panel.hidden) return;
  $("health-pronoun-note").textContent = window.DutchHealth.pronounNote;
  window.DutchHealth.groups.forEach((group, index) => {
    const section = document.createElement("details");
    section.className = "health-group";
    section.open = index === 0;
    const heading = document.createElement("summary");
    heading.textContent = group.title;
    const listen = document.createElement("button");
    listen.type = "button";
    listen.className = "audio-button";
    listen.textContent = "🔊 听这组对照";
    listen.setAttribute("aria-label", "听健康表达：" + group.title);
    listen.addEventListener("click", () => playExpansion(group));
    const note = document.createElement("p");
    note.className = "health-note";
    note.textContent = group.note;
    const table = document.createElement("table");
    table.className = "health-table";
    const head = document.createElement("thead");
    const titles = document.createElement("tr");
    ["场景", "我", "他"].forEach(label => {
      const cell = document.createElement("th");
      cell.setAttribute("scope", "col");
      cell.textContent = label;
      titles.append(cell);
    });
    head.append(titles);
    const rows = document.createElement("tbody");
    group.rows.forEach(([scene, first, firstZh, third, thirdZh]) => {
      const row = document.createElement("tr");
      const label = document.createElement("th");
      label.setAttribute("scope", "row");
      label.textContent = scene;
      row.append(label);
      [[first, firstZh, "我"], [third, thirdZh, "他"]].forEach(([nl, zh, person]) => {
        const cell = document.createElement("td");
        cell.setAttribute("data-person", person);
        const dutch = document.createElement("span");
        dutch.lang = "nl";
        dutch.className = "health-dutch";
        dutch.textContent = nl;
        const chinese = document.createElement("span");
        chinese.className = "health-chinese";
        chinese.textContent = zh;
        cell.append(dutch, chinese);
        row.append(cell);
      });
      rows.append(row);
    });
    table.append(head, rows);
    section.append(heading, listen, note, table);
    body.append(section);
  });
}

function renderExpansions(item) {
  const panel = $("speaking-expansions");
  const body = $("speaking-expansion-groups");
  panel.open = false;
  body.replaceChildren();
  const groups = answerVisible ? window.DutchExpansions?.forCard(item) || [] : [];
  panel.hidden = groups.length === 0;
  groups.forEach(group => {
    const section = document.createElement("section");
    section.className = "expansion-group";
    const header = document.createElement("div");
    header.className = "expansion-heading";
    const title = document.createElement("h3");
    title.textContent = group.title;
    const listen = document.createElement("button");
    listen.type = "button";
    listen.className = "audio-button";
    listen.textContent = "🔊 听这组";
    listen.setAttribute("aria-label", "听同类表达：" + group.title);
    listen.addEventListener("click", () => playExpansion(group));
    header.append(title, listen);
    section.append(header);
    if (group.note) {
      const note = document.createElement("p");
      note.className = "expansion-note";
      note.textContent = group.note;
      section.append(note);
    }
    const list = document.createElement("ul");
    list.className = "expansion-list";
    group.items.forEach(([nl, zh]) => {
      const row = document.createElement("li");
      const dutch = document.createElement("span");
      dutch.className = "expansion-dutch";
      dutch.lang = "nl";
      dutch.textContent = nl;
      const chinese = document.createElement("span");
      chinese.className = "expansion-chinese";
      chinese.textContent = zh;
      row.append(dutch, chinese);
      list.append(row);
    });
    section.append(list);
    body.append(section);
  });
}

function playExpansion(group) {
  if (!answerVisible) return;
  stopSpeech();
  $("speaking-video-panel").open = false;
  stopSourceVideo();
  const audio = new Audio(group.audio + (group.audioVersion ? "?v=" + encodeURIComponent(group.audioVersion) : ""));
  currentAudio = audio;
  audio.onended = () => { if (currentAudio === audio) stopSpeech(); };
  audio.onerror = () => {
    if (currentAudio === audio) $("speech-status").textContent = "拓展音频加载失败，请刷新后重试。";
  };
  $("speech-status").textContent = "正在听同类表达：" + group.title;
  const playback = audio.play();
  if (playback?.catch) playback.catch(() => {
    if (currentAudio === audio) $("speech-status").textContent = "无法播放音频，请再点一次。";
  });
}

function stopSpeech() {
  if (currentAudio) {
    currentAudio.pause();
    currentAudio.currentTime = 0;
    currentAudio = null;
  }
  $("speech-status").textContent = "点击喇叭听荷兰语；不需要录音。";
}

function stopSourceVideo() {
  $("speaking-video").removeAttribute("src");
  $("speaking-video").hidden = true;
  const video = $("speaking-source-video");
  video.pause?.();
  video.removeAttribute("src");
  video.hidden = true;
}

$("speaking-video-panel").addEventListener("toggle", () => {
  const item = visibleSpeakingCards()[speakingIndex];
  if ($("speaking-video-panel").open && item?.sourceVideo) {
    stopSpeech();
    $("speaking-source-video").src = item.sourceVideo;
    $("speaking-source-video").hidden = false;
  } else if ($("speaking-video-panel").open && item?.sourceEmbedUrl) {
    stopSpeech();
    $("speaking-video").src = item.sourceEmbedUrl;
    $("speaking-video").hidden = false;
  } else {
    stopSourceVideo();
  }
});

function renderPracticeView() {
  $("practice-library").setAttribute("aria-current", practiceView === "library" ? "page" : "false");
  $("practice-duo").setAttribute("aria-current", practiceView === "duo" ? "page" : "false");
  $("library-options").hidden = practiceView !== "library";
  $("duo-options").hidden = practiceView !== "duo";
  $("duo-exam").value = duoDeckId;
}

function resetPracticeCard() {
  answerVisible = false;
  questionVisible = false;
  stopSpeech();
  stopSourceVideo();
  fillTopicOptions();
  renderPracticeView();
  persist();
  renderSpeaking();
}

function selectLibrary() {
  if (practiceView === "duo" && librarySelection) {
    ({ speakingDeckId, speakingTopicName, speakingIndex, reviewOnly } = librarySelection);
  }
  practiceView = "library";
  $("library-options").open = true;
  resetPracticeCard();
}

function selectDuo() {
  if (practiceView === "library") {
    librarySelection = { speakingDeckId, speakingTopicName, speakingIndex, reviewOnly };
    speakingIndex = 0;
  }
  practiceView = "duo";
  speakingDeckId = duoDeckId;
  speakingTopicName = "all";
  reviewOnly = false;
  resetPracticeCard();
}

$("practice-library").addEventListener("click", selectLibrary);
$("practice-duo").addEventListener("click", selectDuo);
$("duo-exam").addEventListener("change", () => {
  duoDeckId = $("duo-exam").value;
  if (!duoDecks.includes(duoDeckId)) duoDeckId = "duo-official-1";
  speakingIndex = 0;
  selectDuo();
});
$("duo-restart").addEventListener("click", () => {
  speakingIndex = 0;
  resetPracticeCard();
});

function changeSpeaking(step) {
  const nextIndex = speakingIndex + step;
  if (nextIndex < 0 || nextIndex >= visibleSpeakingCards().length) return;
  speakingIndex = nextIndex;
  answerVisible = false;
  questionVisible = false;
  stopSpeech();
  persist();
  renderSpeaking();
}

$("speaking-previous").addEventListener("click", () => changeSpeaking(-1));
$("speaking-next").addEventListener("click", () => changeSpeaking(1));
speakingDeck.addEventListener("change", () => {
  speakingDeckId = speakingDeck.value;
  speakingTopicName = "all";
  fillTopicOptions();
  speakingIndex = 0;
  answerVisible = false;
  questionVisible = false;
  stopSpeech();
  persist();
  renderSpeaking();
});
speakingTopic.addEventListener("change", () => {
  speakingTopicName = speakingTopic.value;
  speakingIndex = 0;
  answerVisible = false;
  questionVisible = false;
  stopSpeech();
  persist();
  renderSpeaking();
});
$("reveal-answer").addEventListener("click", () => {
  answerVisible = !answerVisible;
  if (!answerVisible) stopSpeech();
  renderSpeaking();
});

function playSpeech(kind) {
  stopSpeech();
  $("speaking-video-panel").open = false;
  stopSourceVideo();
  const item = visibleSpeakingCards()[speakingIndex];
  if (!item) return;
  const number = String(item.audioId).padStart(2, "0");
  const audioVersion = kind === "question" ? item.questionAudioVersion : item.answerAudioVersion;
  const version = audioVersion ? "?v=" + encodeURIComponent(audioVersion) : "";
  const audio = new Audio(`./audio/speaking/${number}-${kind}.mp3` + version);
  currentAudio = audio;
  audio.onended = () => { if (currentAudio === audio) stopSpeech(); };
  audio.onerror = () => {
    if (currentAudio === audio) $("speech-status").textContent = "音频加载失败，请刷新后重试。";
  };
  $("speech-status").textContent = "正在播放 Fenna 女声…";
  const playback = audio.play();
  if (playback?.catch) playback.catch(() => {
    if (currentAudio === audio) $("speech-status").textContent = "无法播放音频，请再点一次。";
  });
}

$("speak-question").addEventListener("click", () => playSpeech("question"));
$("speak-answer").addEventListener("click", () => playSpeech("answer"));
document.addEventListener("keydown", event => {
  if (["SELECT", "INPUT", "TEXTAREA", "BUTTON", "SUMMARY"].includes(event.target.tagName)) return;
  if (event.key === "ArrowLeft") $("speaking-previous").click();
  if (event.key === "ArrowRight") $("speaking-next").click();
});
renderSpeaking();
renderPracticeView();
persist();

window.DutchPractice = {
  cards: speakingCards,
  current: () => visibleSpeakingCards()[speakingIndex],
  markForReview,
  showCard(id) {
    const index = speakingCards.findIndex(item => item.audioId === id);
    if (index < 0) return false;
    reviewOnly = false;
    $("review-message").textContent = "";
    speakingDeckId = "all";
    speakingTopicName = "all";
    speakingIndex = index;
    answerVisible = false;
    questionVisible = false;
    stopSpeech();
    fillTopicOptions();
    persist();
    renderSpeaking();
    return true;
  },
  revealQuestion() { questionVisible = true; renderSpeaking(); },
  revealAnswer() { questionVisible = true; answerVisible = true; renderSpeaking(); },
  hideText() { questionVisible = false; answerVisible = false; renderSpeaking(); },
  playQuestion: () => playSpeech("question"),
  playAnswer: () => playSpeech("answer"),
  stop: () => { stopSpeech(); stopSourceVideo(); },
  speakingMode: selectLibrary
};
