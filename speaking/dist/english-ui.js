(function (root) {
const text = {
 '荷兰语 A2 口语练习':'Dutch A2 Speaking Practice',
 '荷兰语 A2 口语':'Dutch A2 Speaking',
 '语言':'Language',
 '先听问题，试着回答，再看示范。':'Listen to the question, try answering, then check the example.',
 '口语自选题库':'Choose your questions',
 '练一套 DUO':'Practise a DUO exam',
 'DUO 套题':'DUO exam',
 '官方练习 1 · 16 题':'Official practice 1 · 16 questions',
 '官方练习 2 · 16 题':'Official practice 2 · 16 questions',
 '官方练习 3 · 16 题':'Official practice 3 · 16 questions',
 '按原顺序练完 16 题。每题可以先听、自己回答，再展开示范。':'Work through all 16 questions in their original order. Listen, try answering, then reveal the example.',
 '从头练这一套':'Restart this exam',
 '题库和筛选':'Question sets and filters',
 'DUO 2024 官方练习：48 题 · Ad Appel 2025 视频练习：108 题。网络题库：27 题。共 183 题，按题库和主题选择。':'DUO 2024 official practice: 48 questions · Ad Appel 2025 video practice: 108 questions · Supplementary practice: 27 questions. Choose from 183 questions by set and topic.',
 '练习题库':'Question set',
 '口语主题':'Topic',
 '学习状态':'Learning status',
 '全部题目':'All questions',
 '还要再学':'To review',
 '全部题库':'All question sets',
 '全部主题':'All topics',
 '题目进度':'Question progress',
 '画面说明':'Scene description',
 '先听题目，再自己试着回答':'Listen first, then try answering on your own',
 '🔊 播放荷兰语问题':'🔊 Play the Dutch question',
 '练习示意图 · 非考试原图':'Practice illustration · not an original exam picture',
 '查看这道题的原视频 / 图片':'View the original video / pictures',
 '荷兰语原题':'Original Dutch question',
 '荷兰语练习题':'Dutch practice question',
 '简短答案':'Short example answer',
 '🔊 听答案':'🔊 Listen to the answer',
 '生病与受伤 · 我 / 他速查':'Illness and injury · I / he reference',
 '同类表达 · 换词练习':'Related expressions · try different words',
 '想顺便多学一点，可以挑几句练习。':'Choose a few expressions to practise if you would like to learn more.',
 '点一下看问题和答案':'Show the question and answer',
 '隐藏问题和答案':'Hide the question and answer',
 '不会 · 加入再学':'Not yet · add to review',
 '不会 · 已加入再学':'Not yet · added to review',
 '会了 · 移出再学':'Got it · remove from review',
 '← 上一题':'← Previous',
 '下一题 →':'Next →',
 '点击喇叭听荷兰语；不需要录音。':'Use the speaker buttons to hear Dutch. No recording is needed.',
 '打开 DUO 和 Ad Appel 练习':'Open DUO and Ad Appel practice',
 '当前练习：DUO 2024 官方题、Ad Appel 2025 视频题和网络整理练习。提问保留提供的文字和完整要求，视频题按原视频转写；网络题库的三图题按画面描述补写提问，配练习示意图；答案为简短示例，可换成您的情况。Ad Appel 看图题补有 AI 练习示意图，与原视频画面可能不同；卡片内仍可展开原视频核对。':'This collection includes DUO 2024 official practice, Ad Appel 2025 video questions and supplementary exercises. Supplied questions retain their wording and full instructions; video questions are transcribed from the original videos. Supplementary three-picture questions were written from the supplied scene descriptions and include practice illustrations. Answers are short examples: adapt them to your own situation. Ad Appel picture questions include AI practice illustrations that may differ from the original video; you can open the original video on each card to compare.',
 'DUO 2024 官方 A2 口语练习（48 张卡片）':'DUO 2024 official A2 speaking practice (48 cards)',
 '3 套 × 16 题已加入题库，附官方原图、原视频和简短示范答案。题目与图片：© Ministerie van Sociale Zaken en Werkgelegenheid，2024，教育用途。以下为官网入口。':'All 3 exams of 16 questions are included, with original official pictures, videos and short example answers. Questions and pictures: © Ministerie van Sociale Zaken en Werkgelegenheid, 2024, for educational use. Official links are below.',
 'Ad Appel 2025 视频练习（108 张卡片）':'Ad Appel 2025 video practice (108 cards)',
 '口语练习方式':'Speaking practice mode',
 '口语闪卡':'Speaking flashcards',
 '正在练习的题目':'Current practice question',
 'Ad Appel 本题原视频':'Original Ad Appel video for this question',
 'DUO 官方本题原视频':'Original DUO video for this question',
 '还没有需要再学的题。遇到不会的题，点“不会”就会收进这里。':'There are no questions to review yet. Use “Not yet” to add a question here.',
 '当前筛选下没有待复习的题，可以切换题库、主题，或将学习状态改为“全部题目”。':'No review questions match these filters. Change the question set or topic, or select “All questions”.',
 '这题在再学池里，学会后点“会了”移出。':'This question is in your review list. Select “Got it” when you have learned it.',
 '不会的题可以先收起来，之后集中复习。':'Save difficult questions to review them together later.',
 '已加入再学池。':'Added to your review list. ',
 '已移出再学池。':'Removed from your review list. ',
 '浏览器无法保存，关闭网页后标记可能丢失。':'Your browser could not save this. Marks may be lost when you close the page.',
 '已筛选还要再学的题。':'Showing questions to review.',
 '已显示当前题库和主题的全部题目。':'Showing all questions in this set and topic.',
 '🔊 听这组对照':'🔊 Listen to these examples',
 '🔊 听这组':'🔊 Listen to this group',
 '听健康表达：':'Listen to health expressions: ',
 '听同类表达：':'Listen to related expressions: ',
 '场景':'Situation', '我':'I', '他':'He',
 '拓展音频加载失败，请刷新后重试。':'The expression audio could not load. Refresh and try again.',
 '正在听同类表达：':'Playing related expressions: ',
 '无法播放音频，请再点一次。':'The audio could not play. Please select the button again.',
 '音频加载失败，请刷新后重试。':'The audio could not load. Refresh and try again.',
 '正在播放 Fenna 女声…':'Playing Dutch audio, voiced by Fenna…',
 '旅行与度假':'Travel and holidays', '学习与语言':'Learning and languages',
 '日常生活与社交':'Daily life and socialising', '居住与环境':'Home and surroundings',
 '健康与运动':'Health and exercise', '交通与出行':'Transport and journeys',
 '爱好与休闲':'Hobbies and leisure', '饮食与做饭':'Food and cooking',
 '工作与职业':'Work and careers', '购物与消费':'Shopping and spending',
 '视频问答':'Video questions', '单图描述':'Describe one picture',
 '双图选择':'Choose between two pictures', '三图描述':'Describe three pictures',
 '听题问答':'Listen and answer', '单图题':'Picture question', '三图叙述':'Describe three pictures',
 '网络题库':'Supplementary practice',
 '网络整理练习：提问采用您提供的文字。':'Supplementary practice: the question uses the supplied wording.',
 '场景模拟题：提问根据您提供的画面描述编写。':'Scenario practice: the question was written from the supplied scene description.',
 'AI 练习示意图 · 按题意绘制，与原视频画面可能不同':'AI practice illustration · based on the question; may differ from the original video',
 'DUO 官方练习原图 · 教育用途':'Original DUO practice picture · educational use',
 '练习示意图 · 根据您提供的画面描述绘制':'Practice illustration · based on the supplied scene description',
 'AI 练习图':'AI practice picture', '图片':'Picture'
};
function translate(value, topics = []) {
 if (!value) return value || '';
 if (!/\p{Script=Han}/u.test(value)) return value;
 const labels = { ...Object.fromEntries(topics), ...text };
 if (Object.hasOwn(labels, value)) return labels[value];
 const patterns = [
  [/^原视频 · 练习 (\d+) 第 (\d+) 题$/, (_, a, b) => `Original video · Exercise ${a}, question ${b}`],
  [/^DUO 官方练习 (\d+) · 第 (\d+) 题$/, (_, a, b) => `DUO official practice ${a} · Question ${b}`],
  [/^网络整理练习 · 第 (\d+) 部分$/, (_, a) => `Supplementary practice · Part ${a}`],
  [/^Ad Appel 新版视频练习 (\d+)$/, (_, a) => `Ad Appel video practice ${a}`],
  [/^DUO 官方 A2 口语练习 (\d+)（在线）$/, (_, a) => `DUO official A2 speaking practice ${a} (online)`]
 ];
 for (const [pattern, replacement] of patterns) if (pattern.test(value)) return value.replace(pattern, replacement);
 // Composite labels contain a known phrase plus a count or a translated title.
 let result = value.replace(/DUO 2024 官方/g, 'DUO 2024 official').replace(/· 练习 (\d+)/g, '· Practice $1');
 for (const key of Object.keys(labels).sort((a, b) => b.length - a.length)) result = result.split(key).join(labels[key]);
 return result.replace(/(\d+)\s*题/g, (_, count) => `${count} ${Number(count) === 1 ? 'question' : 'questions'}`);
}
const data = { text, translate };
if (typeof module !== 'undefined' && module.exports) module.exports = data;
if (root) root.DutchEnglishUI = data;
})(typeof window !== 'undefined' ? window : null);
