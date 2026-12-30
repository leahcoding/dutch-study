const groups = [
  { name: "连接词", cards: [
    ["en", "和"], ["maar", "但是"], ["of", "或者"],
    ["want", "因为", "后面是正常语序", "Ik blijf thuis, want het regent."],
    ["omdat", "因为", "从句的动词放句尾", "Ik blijf thuis omdat het regent."],
    ["dus", "所以"], ["daarom", "因此"], ["bovendien", "此外"],
    ["eerst", "首先"], ["daarna", "然后"], ["ten slotte", "最后"],
    ["als", "如果"], ["hoewel", "虽然"], ["bijvoorbeeld", "例如"]
  ] },
  { name: "书信 / 邮件", cards: [
    ["Beste…", "亲爱的…"], ["Geachte…", "尊敬的…"],
    ["Ik schrijf je omdat…", "我写信是因为…"], ["Kunt u… ?", "您能……吗？"],
    ["Alvast bedankt", "先谢谢"], ["Graag", "希望；乐意"],
    ["de afspraak", "约定；预约"], ["de uitnodiging", "邀请"],
    ["Met vriendelijke groet", "此致"], ["Groetjes", "问候（非正式）"]
  ] },
  { name: "表达观点", cards: [
    ["Ik vind…", "我觉得…"], ["Volgens mij…", "依我看…"],
    ["Ik denk dat…", "我认为…"], ["Eigenlijk", "其实"],
    ["leuk", "有趣"], ["handig", "方便"], ["moeilijk", "难"], ["jammer", "可惜"]
  ] },
  { name: "时间 / 频率", cards: [
    ["vandaag", "今天"], ["gisteren", "昨天"], ["morgen", "明天"],
    ["vorige week", "上周"], ["volgende week", "下周"],
    ["altijd", "总是"], ["meestal", "通常"], ["vaak", "经常"],
    ["soms", "有时"], ["nooit", "从不"]
  ] },
  { name: "常用动词", cards: [
    ["wonen", "住"], ["werken", "工作"], ["studeren", "学习"],
    ["afspreken", "约定"], ["bellen", "打电话"], ["kopen", "买"],
    ["reizen", "旅行"], ["helpen", "帮助"], ["vertellen", "讲述"],
    ["willen", "想"], ["kunnen", "能"], ["moeten", "必须"]
  ] },
  { name: "生活话题名词", cards: [
    ["het huis", "房子"], ["de buurt", "社区"], ["het werk", "工作"],
    ["de collega", "同事"], ["het weekend", "周末"], ["de vakantie", "假期"],
    ["de trein", "火车"], ["de fiets", "自行车"], ["de winkel", "商店"],
    ["het eten", "食物"], ["de huisarts", "家庭医生"], ["het weer", "天气"]
  ] },
  { name: "最近练的句子", cards: [
    ["Ik wil mensen leren kennen.", "我想认识一些人。"],
    ["Ik wil yoga doen, want het is gezond.", "我想做瑜伽，因为这很健康。"],
    ["Ik wil muziek maken.", "我想创作音乐。"],
    ["Ik luister graag naar muziek.", "我喜欢听音乐。"],
    ["Ik wil naar muziek luisteren.", "我想听音乐。"],
    ["Ik vind muziek leuk.", "我喜欢音乐。"],
    ["Ik ga graag naar muziekfestivals.", "我喜欢去音乐节。"],
    ["Ik sport graag.", "我喜欢运动。"],
    ["Ik sport drie keer per week.", "我每周运动三次。"],
    ["Sporten is goed voor mijn lichaam.", "运动对我的身体有好处。"],
    ["Ik wil ook nieuwe mensen leren kennen.", "我也想认识新朋友。"],
    ["Ik doe drie keer per week yoga.", "我每周做三次瑜伽。"]
  ] },
  { name: "换班", cards: [
    ["Ik wil zondag vrij.", "我想周日休息。"],
    ["Mijn zus komt uit Indonesië naar Nederland.", "我姐姐从印尼来荷兰。"],
    ["Mijn zus komt zondag uit China.", "我姐姐周日从中国来。"],
    ["U bent normaal op zondag vrij.", "您通常周日休息。"],
    ["Kunt u zondag voor mij werken?", "您周日能替我上班吗？"],
    ["Ik kan volgende week elke dag voor u werken.", "我下周哪天都能替您上班。"],
    ["Laat het me weten.", "请告诉我。"]
  ] },
  { name: "衣服", cards: [
    ["Ik draag het liefst mijn zwarte jas.", "我最喜欢穿我的黑色外套。"],
    ["Ik draag hem vaak naar mijn werk.", "我经常穿它去上班。"],
    ["De jas is mooi en van goede kwaliteit.", "这件外套漂亮，而且质量好。"]
  ] },
  { name: "借书", cards: [
    ["Kunt u mij het boek Natuurkunde 1 lenen?", "您能把《Natuurkunde 1》借给我吗？"],
    ["Ik heb het nodig voor mijn opleiding Techniek.", "我的技术课程需要这本书。"],
    ["Ik geef het volgende week terug.", "我下周归还。"]
  ] },
  { name: "失窃报案", cards: [
    ["Gisteravond was er een inbraak in mijn huis.", "昨晚我家遭了贼。"],
    ["Mijn computer is gestolen.", "我的电脑被偷了。"],
    ["De computer was in mijn slaapkamer.", "电脑原来在我的卧室。"],
    ["Mijn horloge is ook weg.", "我的手表也不见了。"],
    ["Het horloge was in de woonkamer.", "手表原来在客厅。"],
    ["Een raam is kapot.", "一扇窗户坏了。"],
    ["Ik denk dat de dieven door het raam kwamen.", "我想小偷是从窗户进来的。"]
  ] },
  { name: "向上司请假", cards: [
    ["Ik wil volgende week dinsdag vrij.", "我想下周二请假。"],
    ["Mijn zus komt uit Duitsland op bezoek.", "我姐姐从德国来探望我。"],
    ["Is dat mogelijk?", "这样可以吗？"]
  ] }
];

const $ = id => document.getElementById(id);
const category = $("category");
const card = $("card");
const previous = $("previous");
const next = $("next");
const saved = (() => {
  try { return JSON.parse(localStorage.getItem("a2-writing-cards") || "{}"); }
  catch { return {}; }
})();
let groupIndex = Number.isInteger(saved.groupIndex) && saved.groupIndex >= 0 && saved.groupIndex < groups.length ? saved.groupIndex : 0;
let cardIndex = Number.isInteger(saved.cardIndex) && saved.cardIndex >= 0 && saved.cardIndex < groups[groupIndex].cards.length ? saved.cardIndex : 0;
let flipped = false;
// Keep older decks in the source so they can be restored after the exam.
const speakingCards = window.DutchSpeaking.cards.filter(item =>
  item.deckId.startsWith("duo-official-") || item.deckId.startsWith("adappel-2025-")
);
const speakingDeck = $("speaking-deck");
const speakingTopic = $("speaking-topic");
const speakingSources = window.DutchSpeaking.sources;
const requestedSpeakingDeck = new URLSearchParams(location.search).get("deck");
let speakingDeckId = requestedSpeakingDeck || saved.speakingDeckId || "duo-official-1";
let speakingTopicName = requestedSpeakingDeck ? "all" : saved.speakingTopicName || "all";
let speakingIndex = !requestedSpeakingDeck && Number.isInteger(saved.speakingIndex) && saved.speakingIndex >= 0 && saved.speakingIndex < speakingCards.length ? saved.speakingIndex : 0;
let answerVisible = false;
let questionVisible = false;
let mode = saved.mode === "writing" ? "writing" : "speaking";
let currentAudio = null;

groups.forEach((group, index) => {
  const option = document.createElement("option");
  option.value = String(index);
  option.textContent = group.name + " · " + group.cards.length;
  category.append(option);
});
category.value = String(groupIndex);

function persist() {
  try { localStorage.setItem("a2-writing-cards", JSON.stringify({ groupIndex, cardIndex, speakingIndex, speakingDeckId, speakingTopicName, mode })); }
  catch { /* Browsers with disabled storage can still use the cards. */ }
}

function render() {
  const group = groups[groupIndex];
  const [term, meaning, note, example] = group.cards[cardIndex];
  $("card-category").textContent = group.name;
  $("face-label").textContent = flipped ? "中文释义" : "荷兰语";
  $("card-term").textContent = flipped ? meaning : term;
  $("card-note").textContent = flipped && note ? note : "";
  $("card-note").hidden = !flipped || !note;
  $("card-example").textContent = flipped && example ? example : "";
  $("card-example").hidden = !flipped || !example;
  $("card-hint").textContent = flipped ? "点一下看荷兰语" : "点一下看中文";
  $("count").textContent = (cardIndex + 1) + " / " + group.cards.length;
  $("progress").max = group.cards.length;
  $("progress").value = cardIndex + 1;
  card.classList.toggle("is-flipped", flipped);
  card.setAttribute("aria-pressed", String(flipped));
  card.setAttribute("aria-label", flipped ? "显示荷兰语" : "显示中文释义");
  previous.disabled = cardIndex === 0;
  next.disabled = cardIndex === group.cards.length - 1;
}

card.addEventListener("click", () => { flipped = !flipped; render(); });
previous.addEventListener("click", () => { if (cardIndex > 0) { cardIndex--; flipped = false; persist(); render(); } });
next.addEventListener("click", () => { if (cardIndex < groups[groupIndex].cards.length - 1) { cardIndex++; flipped = false; persist(); render(); } });
category.addEventListener("change", () => { groupIndex = Number(category.value); cardIndex = 0; flipped = false; persist(); render(); });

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
  window.DutchSpeaking.categories.filter(topic => deckCards.some(item => item.category === topic)).forEach(topic => {
    const option = document.createElement("option");
    option.value = topic;
    option.textContent = topic + " · " + deckCards.filter(item => item.category === topic).length + "题";
    speakingTopic.append(option);
  });
  speakingTopicName = [...speakingTopic.children].some(option => option.value === previous) ? previous : "all";
  speakingTopic.value = speakingTopicName;
}

function visibleSpeakingCards() {
  return cardsInDeck().filter(item => speakingTopicName === "all" || item.category === speakingTopicName);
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
  if (!item) return;
  speakingDeck.value = speakingDeckId;
  speakingTopic.value = speakingTopicName;
  $("speaking-badge").textContent = item.questionType ? item.questionType + " · " + item.topic : item.topic;
  const sourceLink = $("speaking-source");
  sourceLink.hidden = !item.sourceUrl;
  sourceLink.textContent = item.sourceTitle || "";
  if (item.sourceUrl) sourceLink.href = item.sourceUrl;
  else sourceLink.removeAttribute("href");
  $("speaking-video-panel").open = false;
  $("speaking-video-panel").hidden = !(item.sourceEmbedUrl || item.sourceVideo);
  stopSourceVideo();
  $("speaking-question").textContent = item.question;
  $("laifu-question").textContent = item.question;
  $("speaking-question-zh").textContent = item.questionZh;
  $("speaking-answer").textContent = item.answer;
  $("speaking-answer-zh").textContent = item.answerZh;
  const picture = $("speaking-image");
  const picturePanel = $("speaking-image-panel");
  const gallery = $("speaking-images");
  gallery.replaceChildren();
  $("speaking-image-note").textContent = item.imageNote || "练习示意图 · 非考试原图";
  if (item.images?.length) {
    picture.removeAttribute("src");
    picture.alt = "";
    picture.hidden = true;
    item.images.forEach((src, index) => {
      const image = document.createElement("img");
      image.src = src;
      image.alt = item.sourceTitle + " · " + item.topic + " · 图片 " + (index + 1);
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

function setMode(nextMode) {
  mode = nextMode;
  stopSpeech();
  $("speaking-video-panel").open = false;
  stopSourceVideo();
  $("speaking-study").hidden = mode !== "speaking";
  $("writing-study").hidden = mode !== "writing";
  $("mode-speaking").setAttribute("aria-current", mode === "speaking" ? "page" : "false");
  $("mode-writing").setAttribute("aria-current", mode === "writing" ? "page" : "false");
  persist();
}

function changeSpeaking(step) {
  const nextIndex = speakingIndex + step;
  if (nextIndex < 0 || nextIndex >= visibleSpeakingCards().length) return;
  speakingIndex = nextIndex;
  answerVisible = false;
  questionVisible = false;
  window.DutchCompanion?.onManualNavigation?.();
  stopSpeech();
  persist();
  renderSpeaking();
}

$("mode-speaking").addEventListener("click", () => setMode("speaking"));
$("mode-writing").addEventListener("click", () => setMode("writing"));
$("speaking-previous").addEventListener("click", () => changeSpeaking(-1));
$("speaking-next").addEventListener("click", () => changeSpeaking(1));
speakingDeck.addEventListener("change", () => {
  window.DutchCompanion?.onManualNavigation?.();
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
  window.DutchCompanion?.onManualNavigation?.();
  speakingTopicName = speakingTopic.value;
  speakingIndex = 0;
  answerVisible = false;
  questionVisible = false;
  stopSpeech();
  persist();
  renderSpeaking();
});
$("reveal-answer").addEventListener("click", () => {
  window.DutchCompanion?.onHelp?.();
  answerVisible = !answerVisible;
  if (!answerVisible) stopSpeech();
  renderSpeaking();
});

function playSpeech(kind) {
  if (kind === "answer") window.DutchCompanion?.onHelp?.();
  stopSpeech();
  $("speaking-video-panel").open = false;
  stopSourceVideo();
  const number = String(visibleSpeakingCards()[speakingIndex].audioId).padStart(2, "0");
  const audio = new Audio(`./audio/speaking/${number}-${kind}.mp3`);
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
  if (event.target.tagName === "SELECT") return;
  if (window.DutchCompanion?.isActive?.()) return;
  if (mode === "speaking") {
    if (event.key === "ArrowLeft") $("speaking-previous").click();
    if (event.key === "ArrowRight") $("speaking-next").click();
  } else {
    if (event.key === "ArrowLeft") previous.click();
    if (event.key === "ArrowRight") next.click();
  }
});
render();
renderSpeaking();
setMode("speaking");

window.DutchPractice = {
  cards: speakingCards,
  current: () => visibleSpeakingCards()[speakingIndex],
  showCard(id) {
    const index = speakingCards.findIndex(item => item.audioId === id);
    if (index < 0) return false;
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
  speakingMode: () => setMode("speaking")
};
