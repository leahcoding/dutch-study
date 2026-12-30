(() => {
const speakingCards = [
  { topic: "度假", question: "Hoe vaak gaat u op vakantie? Waar gaat u naartoe?", questionZh: "您多久度假一次？去哪里？", answer: "Ik ga één keer per jaar op vakantie. Ik ga naar China. Ik ga met mijn familie. Wij eten daar samen. Ik zie daar mijn vrienden. Ik vind dat leuk.", answerZh: "我每年度假一次。我去中国。我和家人一起去。我们在那里一起吃饭。我在那里见朋友。我觉得这很开心。" },
  { topic: "语言", question: "Wat is uw moedertaal? Welke talen spreekt u?", questionZh: "您的母语是什么？会说哪些语言？", answer: "Mijn moedertaal is Chinees. Ik spreek ook Engels. Ik spreek een beetje Nederlands. Ik leer elke dag Nederlands. Ik praat graag met mensen. Dat helpt mij.", answerZh: "我的母语是中文。我也会说英语。我会说一点荷兰语。我每天学荷兰语。我喜欢和人聊天。这对我有帮助。" },
  { topic: "家庭", question: "Kunt u iets over uw familie vertellen?", questionZh: "您能说说自己的家庭吗？", answer: "Mijn familie is klein. Ik heb een zus. Wij bellen vaak. Wij praten graag. Soms eten wij samen. Ik vind dat leuk.", answerZh: "我的家庭不大。我有一个姐妹。我们经常打电话。我们喜欢聊天。有时我们一起吃饭。我觉得这很开心。" },
  { topic: "早晨", question: "Hoe laat begint uw dag? Wat doet u eerst?", questionZh: "您几点开始一天？先做什么？", answer: "Mijn dag begint om acht uur. Ik drink eerst water. Daarna eet ik brood. Ik ga naar mijn werk. Ik ga met de fiets. Dat vind ik fijn.", answerZh: "我的一天八点开始。我先喝水。然后我吃面包。我去上班。我骑自行车去。我觉得这样很好。" },
  { topic: "住处与邻居", question: "Waar woont u? Heeft u contact met uw buren?", questionZh: "您住在哪里？和邻居有来往吗？", answer: "Ik woon in Nederland. Mijn straat is rustig. Ik praat vaak met mijn buren. Soms eten wij samen bij mij thuis. Ik vind dat leuk. Ik praat graag met mensen. Ik deel graag lekker eten met anderen.", answerZh: "我住在荷兰。我住的街道很安静。我经常和邻居聊天。有时我们在我家一起吃饭。我觉得这很开心。我喜欢和人聊天。我喜欢和别人分享好吃的食物。" },
  { topic: "健康", question: "Wat doet u om gezond te blijven?", questionZh: "您做什么来保持健康？", answer: "Ik doe drie keer per week yoga. Ik sport graag. Dat is goed voor mijn lichaam. Ik eet vaak fruit. Ik drink veel water. Ik vind dat fijn.", answerZh: "我每周做三次瑜伽。我喜欢运动。这对我的身体有好处。我经常吃水果。我喝很多水。我觉得这样很好。" },
  { topic: "图片：走路", question: "Wat doet de vrouw? Waarom is zij niet in de auto?", questionZh: "这位女士在做什么？为什么不坐车？", answer: "Zij loopt op straat. Zij zit niet in de auto. Haar auto is kapot. Zij moet nu lopen.", answerZh: "她在街上走。她没有坐在车里。她的车坏了。她现在必须步行。" },
  { topic: "图片：上班", question: "Hoe gaat Henk naar zijn werk? Hoe lang duurt dat?", questionZh: "亨克怎么去上班？要多久？", answer: "Hij gaat met de fiets naar zijn werk. Dat duurt tien minuten. Zijn werk is dichtbij. Hij fietst elke dag. Dat vindt hij fijn.", answerZh: "他骑自行车去上班。要十分钟。他的工作地点很近。他每天骑车。他觉得这样很好。" },
  { topic: "选择：音乐", question: "Gaat u liever naar een concert of ergens anders naartoe? Waarom?", questionZh: "您更想去音乐会，还是去别的地方？为什么？", answer: "Ik ga liever naar een concert. Ik vind muziek leuk. Ik luister graag naar muziek. Ik ga met mijn vrienden. Wij luisteren samen. Ik vind dat leuk.", answerZh: "我更想去音乐会。我喜欢音乐。我喜欢听音乐。我和朋友一起去。我们一起听。我觉得这很开心。" },
  { topic: "选择：吃饭", question: "Gaat u liever naar een snackbar of een restaurant? Hoe vaak?", questionZh: "您更喜欢去快餐店还是餐馆？多久去一次？", answer: "Ik ga liever naar een restaurant. Ik ga één keer per maand. Ik ga met mijn vrienden. Wij eten daar samen. Het eten is lekker. Ik vind dat leuk.", answerZh: "我更喜欢去餐馆。我每月去一次。我和朋友一起去。我们在那里一起吃饭。食物很好吃。我觉得这很开心。" },
  { topic: "图片：修车", question: "Wat doet David op deze plaatjes?", questionZh: "大卫在这些图片里做什么？", answer: "Eerst kijkt hij naar de banden. Daarna kijkt hij naar de olie. Hij maakt de auto schoon. Daarna is de auto schoon.", answerZh: "他先查看轮胎。然后他查看机油。他清洁汽车。之后汽车干净了。" },
  { topic: "图片：飞机", question: "Wat doet Karina op deze plaatjes?", questionZh: "卡丽娜在这些图片里做什么？", answer: "Zij werkt in een vliegtuig. Zij kijkt naar de kaartjes. Zij helpt de mensen. Zij geeft informatie. Zij geeft ook eten en drinken. Zij is vriendelijk.", answerZh: "她在飞机上工作。她查看票。她帮助乘客。她提供信息。她也提供食物和饮料。她很友好。" }
];

const pictureImages = {
  "图片：走路": { image: "./images/speaking/walking.jpg", imageAlt: "女士在街边步行，旁边有一辆故障汽车" },
  "图片：上班": { image: "./images/speaking/commute.jpg", imageAlt: "一名男子骑自行车去上班" },
  "图片：修车": { image: "./images/speaking/car-service.jpg", imageAlt: "一名男子正在检查汽车轮胎" },
  "图片：飞机": { image: "./images/speaking/flight-attendant.jpg", imageAlt: "空乘人员在飞机上为乘客提供餐食" }
};

const pdfSets = [
  { id: "adappel-pdf-1", cards: [
    ["度假", "Hoe vaak gaat u op reis? Naar welk land gaat u graag?", "您多久旅行一次？喜欢去哪个国家？", "Ik ga één keer per jaar op reis. Ik ga graag naar China.", "我每年旅行一次。我喜欢去中国。"],
    ["语言", "Wat is uw moedertaal? Welke talen spreekt u?", "您的母语是什么？会说哪些语言？", "Mijn moedertaal is Chinees. Ik spreek ook Engels en een beetje Nederlands.", "我的母语是中文。我也会说英语和一点荷兰语。"],
    ["家庭", "Wie zijn er in uw familie? Ziet u uw familie vaak?", "您的家里有哪些人？您常见家人吗？", "Mijn familie is klein. Ik heb een zus. Wij bellen vaak.", "我的家庭不大。我有一个姐妹。我们经常打电话。"],
    ["早晨", "Hoe laat begint uw dag? Wat doet u als eerste?", "您几点开始一天？第一件事做什么？", "Mijn dag begint om acht uur. Ik drink eerst water.", "我的一天八点开始。我先喝水。"],
    ["住处与邻居", "Waar woont u? Praat u vaak met uw buren?", "您住在哪里？常和邻居聊天吗？", "Ik woon in Nederland. Ik praat vaak met mijn buren. Soms eten wij samen.", "我住在荷兰。我常和邻居聊天。有时我们一起吃饭。"],
    ["健康", "Wat doet u voor uw gezondheid? Hoe vaak sport u?", "您做什么来保持健康？多久运动一次？", "Ik doe drie keer per week yoga. Dat is goed voor mijn lichaam.", "我每周做三次瑜伽。这对我的身体有好处。"],
    ["购物", "Hoe gaat u naar de winkel? Wat koopt u daar?", "您怎么去商店？在那里买什么？", "Ik ga met de fiets naar de winkel. Ik koop fruit en brood.", "我骑自行车去商店。我买水果和面包。"],
    ["开车", "Rijdt u graag auto? Waarom wel of niet?", "您喜欢开车吗？为什么喜欢或不喜欢？", "Ik rijd niet graag auto. Ik ga liever met de fiets.", "我不太喜欢开车。我更喜欢骑自行车。"],
    ["音乐", "Luistert u vaak naar muziek? Naar welke muziek luistert u graag?", "您常听音乐吗？喜欢听什么音乐？", "Ik luister graag naar muziek. Ik luister vaak naar popmuziek.", "我喜欢听音乐。我常听流行音乐。"],
    ["周末", "Wat doet u graag in het weekend? Waarom vindt u dat leuk?", "您周末喜欢做什么？为什么喜欢？", "Ik doe graag yoga. Dat is goed voor mijn lichaam.", "我喜欢做瑜伽。这对我的身体有好处。"],
    ["朋友", "Komen vrienden soms bij u thuis? Wat doen jullie samen?", "朋友有时来您家吗？你们一起做什么？", "Soms komen vrienden bij mij thuis. Wij eten samen.", "有时朋友来我家。我们一起吃饭。"],
    ["季节", "Welk seizoen vindt u fijn? Wat vindt u daar leuk aan?", "您喜欢哪个季节？喜欢它什么？", "Ik vind de zomer fijn. Het is dan warm en zonnig.", "我喜欢夏天。那时天气温暖又晴朗。"]
  ]},
  { id: "adappel-pdf-2", cards: [
    ["家居", "Hoe is uw huis ingericht? Waarom? Welke kleuren vindt u mooi?", "您的家是什么样的？您喜欢什么颜色？", "Mijn huis is eenvoudig. Ik houd van lichte kleuren.", "我的家很简单。我喜欢浅色。"],
    ["城市", "In welke stad woont u graag? Wat vindt u daar fijn?", "您喜欢住在哪座城市？喜欢那里什么？", "Ik woon graag in Amsterdam. Daar zijn winkels en parken.", "我喜欢住在阿姆斯特丹。那里有商店和公园。"],
    ["心情", "Wanneer bent u soms boos? Wat doet u dan?", "您有时会在什么时候生气？那时会做什么？", "Ik ben soms boos in het verkeer. Dan blijf ik rustig.", "我有时会因交通而生气。那时我会保持冷静。"],
    ["早餐", "Wat eet en drinkt u in de ochtend?", "您早上吃什么、喝什么？", "Ik eet brood met ei. Ik drink thee.", "我吃鸡蛋面包。我喝茶。"],
    ["家乡", "Wat is de hoofdstad van uw land? Wat ziet u daar?", "您国家的首都是哪里？在那里能看到什么？", "De hoofdstad van China is Beijing. Daar zijn veel winkels.", "中国的首都是北京。那里有很多商店。"],
    ["假期", "Waar wilt u een vakantiehuis hebben? Waarom daar?", "您想在哪里有一间度假屋？为什么？", "Ik wil een huis aan zee. Ik houd van de zee.", "我想在海边有一间房子。我喜欢大海。"],
    ["宠物", "Hebt u een huisdier? Waarom wel of niet?", "您有宠物吗？为什么有或没有？", "Ik heb geen huisdier. Ik heb weinig tijd.", "我没有宠物。我没有太多时间。"],
    ["旅行", "Naar welk land gaat u graag op vakantie? Waarom?", "您喜欢去哪个国家度假？为什么？", "Ik ga graag naar Italië. Het eten is lekker.", "我喜欢去意大利。那里的食物很好吃。"],
    ["出行", "Welke stad vindt u mooi? Hoe gaat u daarheen?", "您觉得哪座城市漂亮？怎么去那里？", "Ik vind Amsterdam mooi. Ik ga met de trein.", "我觉得阿姆斯特丹很漂亮。我坐火车去。"],
    ["生日", "Hoe viert u uw verjaardag? Met wie bent u dan?", "您怎么过生日？和谁一起过？", "Ik vier mijn verjaardag met familie. Wij eten samen.", "我和家人一起过生日。我们一起吃饭。"],
    ["手机", "Hoe vaak gebruikt u uw telefoon? Waarvoor gebruikt u die?", "您多久用一次手机？用手机做什么？", "Ik gebruik mijn telefoon elke dag. Ik bel mijn familie.", "我每天都用手机。我给家人打电话。"],
    ["天气", "Wat vindt u van regen in Nederland? Hoe is het weer in China?", "您觉得荷兰下雨怎么样？中国的天气如何？", "Ik vind regen niet fijn. In China is het vaak warm.", "我不喜欢下雨。中国常常很暖和。"]
  ]},
  { id: "adappel-pdf-3", cards: [
    ["礼物", "Welk cadeau vindt u leuk? Wat krijgt u graag?", "您喜欢什么礼物？喜欢收到什么？", "Ik krijg graag bloemen. Bloemen zijn mooi.", "我喜欢收到花。花很漂亮。"],
    ["住处", "In welke stad woont u? Hoe lang woont u daar al?", "您住在哪座城市？在那里住多久了？", "Ik woon in Amsterdam. Ik woon daar al drie jaar.", "我住在阿姆斯特丹。我在那里住了三年。"],
    ["爱好", "Wat doet u graag in uw vrije tijd? Hoe vaak doet u dat?", "您空闲时喜欢做什么？多久做一次？", "Ik luister graag naar muziek. Ik doe yoga drie keer per week.", "我喜欢听音乐。我每周做三次瑜伽。"],
    ["荷兰语", "Vindt u Nederlands makkelijk? Hoe vaak leert u Nederlands?", "您觉得荷兰语容易吗？您多久学一次荷兰语？", "Nederlands is soms moeilijk. Ik leer elke dag Nederlands.", "荷兰语有时很难。我每天学荷兰语。"],
    ["学校", "Wat leren kinderen op een basisschool? Wat vindt u daarvan?", "孩子在小学学什么？您觉得怎么样？", "Kinderen leren lezen en schrijven. Dat vind ik belangrijk.", "孩子们学习阅读和写字。我觉得这很重要。"],
    ["工作", "Wat voor werk doet u? Hoe lang doet u dat al?", "您做什么工作？做了多久？", "Ik ben schoonmaker. Ik doe dit werk al drie jaar.", "我是一名清洁工。我做这份工作三年了。"],
    ["开销", "Waar geeft u vaak geld aan uit? Waar koopt u dat?", "您经常在哪些东西上花钱？在哪里购买？", "Ik geef geld uit aan eten. Ik koop eten in de supermarkt.", "我把钱花在食物上。我在超市买食物。"],
    ["休闲", "Waar bent u graag: in de stad, in het bos of aan zee? Waarom?", "您喜欢去哪里：城市、森林还是海边？为什么？", "Ik ben graag in de stad. Daar zijn veel winkels.", "我喜欢待在城市里。那里有很多商店。"],
    ["国家", "In welk land woont u graag? Wat vindt u daar fijn?", "您喜欢住在哪个国家？喜欢那里什么？", "Ik woon graag in Nederland. Mijn vrienden zijn hier.", "我喜欢住在荷兰。我的朋友在这里。"],
    ["二手购物", "Koopt u soms gebruikte spullen? Wat koopt u?", "您有时买二手物品吗？买什么？", "Ja, soms koop ik boeken. Ze zijn niet duur.", "是的，我有时买书。它们不贵。"],
    ["做饭", "Wat kookt u graag? Waar eet u dat?", "您喜欢做什么饭？在哪里吃？", "Ik kook graag rijst met groente. Ik eet dat thuis.", "我喜欢做蔬菜米饭。我在家吃。"],
    ["运动", "Welke sport doet u graag? Hoe vaak sport u?", "您喜欢做什么运动？多久运动一次？", "Ik doe yoga. Ik sport drie keer per week.", "我做瑜伽。我每周运动三次。"]
  ]},
  { id: "adappel-pdf-4", cards: [
    ["交通", "Reist u vaak met de bus? Waarom wel of niet?", "您常坐公交车吗？为什么坐或不坐？", "Ik neem soms de bus. Dat is handig.", "我有时坐公交车。这样很方便。"],
    ["电视", "Welk programma kijkt u graag? Wat kijkt u liever niet?", "您喜欢看什么节目？不太喜欢看什么？", "Ik kijk graag naar films. Ik kijk niet graag naar voetbal.", "我喜欢看电影。我不太喜欢看足球。"],
    ["水果", "Welk fruit eet u graag? Hoe vaak eet u fruit?", "您喜欢吃什么水果？多久吃一次水果？", "Ik eet graag appels. Ik eet elke dag fruit.", "我喜欢吃苹果。我每天吃水果。"],
    ["天气", "Wat vindt u van het weer in Nederland? Hoe is het in China?", "您觉得荷兰的天气如何？中国的天气怎么样？", "Het weer in Nederland is vaak nat. In China is het vaak warm.", "荷兰常常下雨。中国常常很暖和。"],
    ["手机", "Hoe vaak belt u met uw telefoon? Met wie praat u?", "您多久用手机打一次电话？和谁聊天？", "Ik bel vaak met mijn moeder. Wij praten samen.", "我经常给妈妈打电话。我们一起聊天。"],
    ["工作", "Waarom bent u soms te laat? Wat doet u dan?", "您有时为什么迟到？那时会怎么做？", "Ik ben soms laat door de trein. Ik bel mijn collega.", "我有时因为火车而迟到。我给同事打电话。"],
    ["阅读", "Wat leest u graag? Wanneer leest u?", "您喜欢读什么？什么时候读？", "Ik lees graag een boek. Ik lees in de avond.", "我喜欢读书。我晚上读书。"],
    ["礼物", "Wat krijgt u graag als cadeau? Waarom vindt u dat leuk?", "您喜欢收到什么礼物？为什么喜欢？", "Ik krijg graag bloemen. Ik vind ze mooi.", "我喜欢收到花。我觉得花很漂亮。"],
    ["做饭", "Wat maakt u graag klaar? Waar kookt u dat?", "您喜欢做什么饭？在哪里做？", "Ik maak graag soep. Ik kook de soep in een pan.", "我喜欢做汤。我在锅里煮汤。"],
    ["学习", "Wat wilt u graag leren? Waar leert u dat?", "您想学什么？在哪里学？", "Ik wil beter Nederlands spreken. Ik leer dat op school.", "我想把荷兰语说得更好。我在学校学。"],
    ["好天气", "Wat doet u graag als het zonnig is? Waar doet u dat?", "天气晴朗时您喜欢做什么？在哪里做？", "Ik fiets graag in het park. Daar is het rustig.", "我喜欢在公园骑车。那里很安静。"],
    ["工作经历", "Wat voor werk doet u nu? Wat voor werk deed u vroeger?", "您现在做什么工作？以前做什么工作？", "Ik werk nu in een winkel. Vroeger werkte ik in een hotel.", "我现在在商店工作。以前我在酒店工作。"]
  ]},
  { id: "adappel-pdf-5", cards: [
    ["吃饭", "Hoe laat eet u meestal? Wat vindt u van eten om zes uur?", "您通常几点吃饭？您觉得六点吃饭怎么样？", "Ik eet meestal om zeven uur. Dat is een goede tijd.", "我通常七点吃饭。这个时间很好。"],
    ["音乐", "Naar welke muziek luistert u graag? Hoe vaak luistert u?", "您喜欢听什么音乐？多久听一次？", "Ik luister graag naar muziek. Ik luister elke dag.", "我喜欢听音乐。我每天都听。"],
    ["动物", "Welk dier vindt u niet leuk? Waarom niet?", "您不喜欢什么动物？为什么不喜欢？", "Ik vind slangen niet leuk. Ik ben bang voor slangen.", "我不喜欢蛇。我怕蛇。"],
    ["驾照", "Hebt u een rijbewijs? Wat vindt u daarvan?", "您有驾照吗？您觉得怎么样？", "Ik heb geen rijbewijs. Ik ga meestal met de fiets.", "我没有驾照。我通常骑自行车出门。"],
    ["明天", "Wat doet u morgen? Hoe laat begint dat?", "您明天做什么？几点开始？", "Morgen ga ik naar mijn werk. Ik begin om negen uur.", "我明天去上班。我九点开始。"],
    ["旅行", "Welke mooie plaats kent u? Waarom was u daar?", "您知道哪个漂亮的地方？您为什么去那里？", "Ik vind Beijing erg mooi. Ik was daar met mijn familie.", "我觉得北京很漂亮。我和家人去过那里。"],
    ["合作", "Werkt u liever alleen of met mensen? Waarom?", "您更喜欢独自工作还是和别人一起？为什么？", "Ik werk graag met mensen. Samen werken is fijn.", "我喜欢和别人一起工作。一起工作很好。"],
    ["海边", "Wat vindt u fijn aan het strand? Wat vindt u minder fijn?", "您喜欢海边什么？不太喜欢什么？", "Ik houd van de zee. Ik houd niet van veel wind.", "我喜欢大海。我不喜欢大风。"],
    ["天气", "Wat vindt u van het weer in Nederland? Hoe is het in China?", "您觉得荷兰的天气如何？中国的天气怎么样？", "Het regent vaak in Nederland. In China is het vaak warmer.", "荷兰常常下雨。中国常常更暖和。"],
    ["散步", "Wandelt u graag? Wanneer wandelt u?", "您喜欢散步吗？什么时候散步？", "Ik wandel graag in de avond. Dan is het rustig.", "我喜欢晚上散步。那时很安静。"],
    ["新闻", "Kijkt u vaak naar het nieuws? Wat vindt u daarvan?", "您常看新闻吗？您觉得新闻怎么样？", "Ik kijk soms naar het nieuws. Ik vind het interessant.", "我有时看新闻。我觉得新闻很有意思。"],
    ["健康饮食", "Welk eten vindt u gezond? Wat eet u liever niet?", "您觉得什么食物健康？您不太想吃什么？", "Groente en fruit zijn gezond. Ik eet weinig snoep.", "蔬菜和水果很健康。我很少吃糖果。"]
  ]},
  { id: "adappel-pdf-6", cards: [
    ["住处", "Waar woont u? Wat vindt u fijn aan die plek?", "您住在哪里？您喜欢那个地方什么？", "Ik woon in een rustige straat. Dat vind ik fijn.", "我住在一条安静的街上。我喜欢这样。"],
    ["吃饭", "Met wie eet u vaak? Waar eet u het liefst?", "您常和谁一起吃饭？最喜欢在哪里吃？", "Ik eet vaak met mijn familie. Ik eet het liefst thuis.", "我常和家人一起吃饭。我最喜欢在家吃。"],
    ["荷兰语", "Waar leert u Nederlands? Hoe lang volgt u les?", "您在哪里学荷兰语？上课多久了？", "Ik leer Nederlands op school. Ik volg vier maanden les.", "我在学校学荷兰语。我上了四个月的课。"],
    ["购物", "Wat koopt u graag? Waar koopt u dat?", "您喜欢买什么？在哪里购买？", "Ik koop graag boeken. Ik koop ze in een winkel.", "我喜欢买书。我在商店买书。"],
    ["国家", "Wat vindt u beter in China dan in Nederland? Waarom?", "您觉得中国有什么比荷兰好？为什么？", "Het eten is beter in China. Ik vind het erg lekker.", "中国的食物更好吃。我很喜欢。"],
    ["旅行", "Welke stad wilt u graag zien? Wat wilt u daar doen?", "您想去看哪座城市？想在那里做什么？", "Ik wil graag Parijs zien. Ik wil de Eiffeltoren zien.", "我想去巴黎看看。我想看埃菲尔铁塔。"],
    ["学校", "Wat leerde u op school? Wat vond u leuk?", "您在学校学过什么？喜欢学什么？", "Ik leerde lezen op school. Ik vond tekenen leuk.", "我在学校学会了阅读。我喜欢画画。"],
    ["工作时间", "Wanneer werkt u het liefst? Waarom?", "您最喜欢什么时候工作？为什么？", "Ik werk het liefst in de ochtend. Dan ben ik fit.", "我最喜欢早上工作。那时我精神好。"],
    ["报纸", "Leest u vaak de krant? Wat vindt u ervan?", "您常读报纸吗？您觉得报纸怎么样？", "Ik lees de krant niet vaak. Ik vind het soms saai.", "我不常读报纸。我有时觉得报纸很无聊。"],
    ["技能", "Wat kunt u goed? Van wie leerde u dat?", "您擅长什么？跟谁学的？", "Ik kan goed koken. Ik leerde dat van mijn moeder.", "我很会做饭。我跟妈妈学的。"],
    ["做饭", "Wat kookt u graag? Wat hebt u daarvoor nodig?", "您喜欢做什么饭？需要什么？", "Ik maak graag rijst met kip. Ik heb rijst en kip nodig.", "我喜欢做鸡肉饭。我需要米饭和鸡肉。"],
    ["童年", "Waar speelde u als kind? Met wie speelde u?", "您小时候在哪里玩？和谁玩？", "Ik speelde buiten met vrienden. Wij speelden op straat.", "我小时候和朋友在外面玩。我们在街上玩。"]
  ]},
  { id: "adappel-pdf-7", cards: [
    ["星期", "Welke dag vindt u fijn? Wat doet u dan graag?", "您喜欢一周中的哪一天？那天喜欢做什么？", "Ik vind zaterdag fijn. Ik rust dan thuis.", "我喜欢星期六。我那天在家休息。"],
    ["家庭", "Met wie woont u? Hoe lang woont u daar al?", "您和谁一起住？在那里住多久了？", "Ik woon samen met mijn partner. Wij wonen hier al twee jaar.", "我和伴侣住在一起。我们在这里住了两年。"],
    ["爱好", "Wat doet u graag in uw vrije tijd? Hoe vaak doet u dat?", "您空闲时喜欢做什么？多久做一次？", "Ik doe yoga. Ik doe dat drie keer per week.", "我做瑜伽。我每周做三次。"],
    ["电视", "Welk tv-programma vindt u leuk? Waar gaat het over?", "您喜欢什么电视节目？节目讲什么？", "Ik kijk graag naar muziekprogramma's. Het gaat over muziek.", "我喜欢看音乐节目。节目是关于音乐的。"],
    ["邻居", "Hoe zijn uw buren? Hoe lang kent u hen?", "您的邻居怎么样？认识他们多久了？", "Mijn buren zijn vriendelijk. Ik ken hen al een jaar.", "我的邻居很友好。我认识他们一年了。"],
    ["学校", "Waar ging u vroeger naar school? Hoe was uw school?", "您以前在哪里上学？学校怎么样？", "Ik ging naar school in China. Mijn school was klein.", "我以前在中国上学。我的学校很小。"],
    ["运动", "Welke sport kijkt u graag? Waarom?", "您喜欢看什么运动？为什么？", "Ik kijk graag naar voetbal. Dat is spannend.", "我喜欢看足球。这很刺激。"],
    ["海边", "Hoe vaak gaat u naar zee? Wat doet u daar?", "您多久去一次海边？在那里做什么？", "Ik ga soms naar zee. Ik loop graag op het strand.", "我有时去海边。我喜欢在沙滩上走路。"],
    ["旅行", "Naar welk land wilt u graag reizen? Waarom?", "您想去哪个国家旅行？为什么？", "Ik wil graag naar Indonesië. Mijn zus woont daar.", "我想去印度尼西亚。我姐姐住在那里。"],
    ["住处", "Wat voor huis hebt u nu? Wat voor huis had u vroeger?", "您现在住什么样的房子？以前住什么样的房子？", "Ik woon nu in een appartement. Vroeger woonde ik in een huis.", "我现在住在公寓里。以前我住在一栋房子里。"],
    ["时间", "Wat vindt u van haast? Wanneer hebt u zelf haast?", "您觉得匆忙怎么样？您什么时候会赶时间？", "Ik vind haast niet fijn. Ik heb soms haast in de ochtend.", "我不喜欢匆忙。我有时早上会赶时间。"],
    ["生病与工作", "Wat doet u als u ziek bent? Wie belt u?", "您生病时会做什么？给谁打电话？", "Ik blijf thuis als ik ziek ben. Ik bel mijn baas.", "我生病时会待在家里。我给老板打电话。"]
  ]}
];

const adappel2025VideoIds = [
  "_tkoK4nhpVU", "Oe2mXQSvrIc", "LpmHcxO1GIE", "_JVTi1vheeg",
  "cqzgh_uaT0w", "uK6B2WPV5ac", "cPwEoHUGwnE", "b0zrI7QOGcc", "FM7AOEA-Ddw"
];

// Short study versions of the questions heard in Ad Appel's 2025-format videos.
// Each row is: topic, Dutch prompt, Chinese prompt, short model answer, translation,
// optional local picture, optional image description.
const adappel2025Sets = [
  { cards: [
    ["度假", "Hoe vaak gaat u op vakantie? Naar welk land gaat u graag?", "您多久度假一次？喜欢去哪个国家？", "Ik ga één keer per jaar op vakantie. Ik ga graag naar China.", "我每年去度假一次。我喜欢去中国。"],
    ["语言", "Wat is uw moedertaal? Welke talen spreekt u?", "您的母语是什么？会说哪些语言？", "Mijn moedertaal is Chinees. Ik spreek ook Engels en een beetje Nederlands.", "我的母语是中文。我也会说英语和一点荷兰语。"],
    ["家庭", "Kunt u iets over uw familie vertellen?", "您能说说自己的家庭吗？", "Ik heb een zus. Wij bellen vaak.", "我有一个姐妹。我们经常打电话。"],
    ["早晨", "Hoe laat staat u op? Wat doet u eerst?", "您几点起床？先做什么？", "Ik sta om acht uur op. Ik drink eerst koffie.", "我八点起床。我先喝咖啡。"],
    ["住处与邻居", "Waar woont u? Heeft u contact met uw buren?", "您住在哪里？和邻居有来往吗？", "Ik woon in Nederland. Ik praat soms met mijn buren.", "我住在荷兰。我有时和邻居聊天。"],
    ["健康", "Wat doet u om gezond te blijven?", "您做什么来保持健康？", "Ik doe drie keer per week yoga. Dat is goed voor mijn lichaam.", "我每周做三次瑜伽。这对我的身体有好处。"],
    ["图片：汽车坏了", "Wat doet de vrouw? Waarom loopt zij?", "这位女士在做什么？她为什么步行？", "Zij loopt op straat. Haar auto is kapot.", "她在街上走。她的车坏了。", "./images/speaking/walking.jpg", "女士在街边步行，旁边有一辆故障汽车"],
    ["图片：上班", "Hoe gaat Henk naar zijn werk? Hoe lang duurt de reis?", "亨克怎么去上班？路上要多久？", "Hij gaat met de fiets. De reis duurt tien minuten.", "他骑自行车去。路上要十分钟。", "./images/speaking/commute.jpg", "一名男子骑自行车去上班"],
    ["选择：音乐会", "Waar gaat u liever naartoe? Waarom?", "您更想去哪里？为什么？", "Ik ga liever naar een concert. Ik houd van muziek.", "我更想去音乐会。我喜欢音乐。"],
    ["选择：外出吃饭", "Eet u liever in een snackbar of restaurant? Hoe vaak?", "您更喜欢去快餐店还是餐馆？多久去一次？", "Ik ga liever naar een snackbar. Ik ga elke week.", "我更喜欢去快餐店。我每周去一次。"],
    ["图片：修车", "Wat doet David in de garage?", "大卫在车库里做什么？", "Hij controleert de banden en de olie. Hij maakt de auto schoon.", "他检查轮胎和机油。他清洁汽车。", "./images/speaking/car-service.jpg", "一名男子正在检查汽车轮胎"],
    ["图片：飞机", "Wat doet Karina in het vliegtuig?", "卡丽娜在飞机上做什么？", "Zij controleert de kaartjes. Zij geeft informatie en eten.", "她检查票。她提供信息和食物。", "./images/speaking/flight-attendant.jpg", "空乘人员在飞机上为乘客提供餐食"]
  ]},
  { cards: [
    ["房子", "Hoe ziet uw huis eruit?", "您的家是什么装修风格？为什么？", "Mijn huis is modern. Ik houd van lichte kleuren.", "我的家是现代风格。我喜欢浅色。"],
    ["理想的城市", "Wat is uw ideale stad? Waarom?", "您理想中的城市是哪里？为什么？", "Mijn ideale stad is Amsterdam. Ik vind het daar mooi.", "我理想中的城市是阿姆斯特丹。我觉得那里很美。"],
    ["生气", "Wanneer bent u soms boos?", "您有时会在什么时候生气？", "Ik ben soms boos in de file. Dat vind ik niet fijn.", "堵车时我有时会生气。我不喜欢这样。"],
    ["早餐", "Wat eet en drinkt u bij het ontbijt?", "您早餐吃什么、喝什么？", "Ik eet brood en fruit. Ik drink koffie.", "我吃面包和水果。我喝咖啡。"],
    ["首都", "Wat weet u over de hoofdstad van uw land?", "您了解自己国家的首都什么？", "De hoofdstad van China is Beijing. Het is een grote stad.", "中国的首都是北京。它是一座大城市。"],
    ["度假房子", "Waar wilt u een vakantiehuis? Waarom?", "您想把度假房子买在哪里？为什么？", "Ik wil een huisje aan zee. Dat lijkt mij fijn.", "我想要一间海边小屋。我觉得那样很好。"],
    ["图片：看电影", "Wat doet Diego? Waar is hij?", "迭戈在做什么？他在哪里？", "Hij kijkt naar een film. Hij is in de bioscoop.", "他在看电影。他在电影院。"],
    ["图片：音乐会", "Waar is het concert? Hoe koopt Laila haar kaartje?", "音乐会在哪里？莱拉怎么买票？", "Het concert is in een theater. Zij koopt haar kaartje online.", "音乐会在剧院里。她在网上买票。"],
    ["去车站", "Hoe gaat u naar het station? Hoe vaak?", "您怎么去车站？多久去一次？", "Ik ga met de fiets naar het station. Ik ga elke week.", "我骑自行车去车站。我每周去一次。"],
    ["去西班牙", "Hoe reist u graag naar Spanje? Wat doet u daar?", "您喜欢怎么去西班牙？在那里做什么？", "Ik ga met de trein naar Spanje. Ik eet daar lekker.", "我坐火车去西班牙。我在那里吃好吃的。"],
    ["图片：用电脑工作", "Wat doet hij op zijn laptop?", "他用笔记本电脑做什么？", "Hij doet boodschappen en schrijft e-mails. Hij praat met collega's.", "他买东西、写邮件。他和同事交谈。"],
    ["图片：上课", "Wat gebruikt Melissa bij haar cursus?", "梅丽莎上课时用什么？", "Zij gebruikt een laptop en een koptelefoon. Zij schrijft in haar boek.", "她用笔记本电脑和耳机。她在书上写字。"]
  ]},
  { cards: [
    ["礼物", "Welk cadeau krijgt u graag?", "您喜欢收到什么礼物？", "Ik krijg graag bloemen. Dat vind ik leuk.", "我喜欢收到鲜花。我觉得很开心。"],
    ["住在哪座城市", "In welke stad woont u? Sinds wanneer?", "您住在哪座城市？住了多久？", "Ik woon in Rotterdam. Ik woon daar al twee jaar.", "我住在鹿特丹。我在那里住了两年。"],
    ["空闲时间", "Wat doet u graag in uw vrije tijd?", "您空闲时喜欢做什么？", "Ik kijk graag naar films. Ik wandel ook graag.", "我喜欢看电影。我也喜欢散步。"],
    ["学荷兰语", "Vindt u Nederlands moeilijk? Hoelang leert u het?", "您觉得荷兰语难吗？学了多久？", "Nederlands is soms moeilijk. Ik leer het al een jaar.", "荷兰语有时很难。我已经学了一年。"],
    ["小学", "Wat weet u over de Nederlandse basisschool?", "您了解荷兰的小学什么？", "Kinderen gaan van vier tot twaalf jaar naar de basisschool. Jongens en meisjes zitten samen in de klas.", "孩子们从四岁到十二岁上小学。男孩和女孩在同一个班。"],
    ["工作", "Wat is uw beroep? Hoelang werkt u al?", "您的职业是什么？工作多久了？", "Ik werk als schoonmaker. Ik werk al drie jaar.", "我做清洁工作。我已经工作三年了。"],
    ["图片：电脑故障", "Wat is het probleem met de computer? Wat kan Paula doen?", "电脑出了什么问题？宝拉可以做什么？", "Er ligt koffie op het toetsenbord. Zij moet een nieuw toetsenbord kopen.", "键盘上有咖啡。她得买一个新键盘。"],
    ["图片：邮件", "Wat doet Vincent met zijn e-mails? Wat doet u?", "文森特怎么处理邮件？您怎么做？", "Hij verwijdert oude e-mails. Ik verwijder oude e-mails ook.", "他删除旧邮件。我也删除旧邮件。"],
    ["假期", "Wat doet u graag in de vakantie? Wanneer gaat u?", "您假期喜欢做什么？什么时候去？", "Ik slaap graag in de vakantie. Ik ga het liefst in de zomer.", "我假期喜欢睡觉。我最喜欢夏天去度假。"],
    ["度假交通", "Hoe gaat u graag op vakantie? Hoe vaak vliegt u?", "您喜欢怎么去度假？多久坐一次飞机？", "Ik ga liever met de trein. Ik vlieg nooit.", "我更喜欢坐火车。我从不坐飞机。"],
    ["图片：餐馆", "Wat doet Tamara in het restaurant? Met wie is zij daar?", "塔玛拉在餐馆做什么？她和谁在那里？", "Zij eet en drinkt wijn. Zij is met haar broer.", "她吃饭、喝葡萄酒。她和哥哥在一起。"],
    ["图片：街头表演", "Wat ziet hij in de stad?", "他在城里看到了什么？", "Hij ziet iemand die muziek maakt. Hij ziet een danser en een schilder.", "他看到有人演奏音乐。他看到一位舞者和一位画家。"]
  ]},
  { cards: [
    ["坐公交车", "Reist u vaak met de bus? Waarom?", "您经常坐公交车吗？为什么？", "Ik reis vaak met de bus. Dat is makkelijk.", "我经常坐公交车。这样很方便。"],
    ["电视节目", "Welk tv-programma vindt u leuk? Wat vindt u niet leuk?", "您喜欢什么电视节目？不喜欢什么？", "Ik kijk graag naar films. Ik houd niet van voetbal op tv.", "我喜欢看电影。我不喜欢看电视足球。"],
    ["水果", "Welk fruit eet u graag? Hoe vaak?", "您喜欢吃什么水果？多久吃一次？", "Ik eet graag appels. Ik eet elke dag fruit.", "我喜欢吃苹果。我每天吃水果。"],
    ["天气", "Wat vindt u van de regen in Nederland? Hoe is het weer in uw land?", "您怎么看荷兰的雨？您自己的国家天气怎么样？", "Ik vind regen niet fijn. In China is het vaak zonnig.", "我不喜欢下雨。在中国经常是晴天。"],
    ["手机", "Hoe vaak gebruikt u uw telefoon? Waarvoor?", "您多久用一次手机？用来做什么？", "Ik gebruik mijn telefoon elke dag. Ik bel mijn moeder.", "我每天都用手机。我给妈妈打电话。"],
    ["迟到", "Waarom bent u soms te laat? Wat doet u dan?", "您有时为什么迟到？那时会做什么？", "Ik ben soms te laat door de file. Dan bel ik mijn baas.", "我有时因为堵车迟到。那时我给老板打电话。"],
    ["图片：圣尼古拉斯节", "Wat doen veel mensen op 5 december? Wat doet u?", "很多人在12月5日做什么？您做什么？", "Mensen geven elkaar cadeaus. Ik vier het niet.", "人们互相送礼物。我不过这个节日。"],
    ["图片：国王节", "Wat dragen mensen op Koningsdag? Wat draagt u?", "人们在国王节穿什么？您穿什么？", "Veel mensen dragen oranje. Ik draag ook oranje.", "很多人穿橙色衣服。我也穿橙色衣服。"],
    ["城市还是村庄", "Woont u liever in een stad of dorp? Waarom?", "您更喜欢住在城市还是村庄？为什么？", "Ik woon liever in de stad. Daar zijn winkels en restaurants.", "我更喜欢住在城市。那里有商店和餐馆。"],
    ["住房", "Woont u liever in een flat of een huis? Waarom?", "您更喜欢住在公寓还是房子里？为什么？", "Ik woon liever in een flat. Ik wil geen tuin.", "我更喜欢住在公寓里。我不想要花园。"],
    ["图片：城市游玩", "Wat doet Candy in de stad?", "坎迪在城市里做什么？", "Zij gaat winkelen. Zij drinkt koffie op een terras.", "她去购物。她在露台上喝咖啡。"],
    ["图片：荷兰度假", "Wat doen Theo en Thea tijdens hun vakantie?", "西奥和西娅度假时做什么？", "Zij fietsen en wandelen. Zij zitten bij het water.", "他们骑车和散步。他们坐在水边。"]
  ]},
  { cards: [
    ["晚饭时间", "Hoe laat eet u meestal? Wat vindt u van zes uur?", "您通常几点吃饭？您觉得六点怎么样？", "Ik eet meestal om zes uur. Dat is een goede tijd.", "我通常六点吃饭。这是个合适的时间。"],
    ["音乐", "Naar welke muziek luistert u graag? Hoe vaak?", "您喜欢听什么音乐？多久听一次？", "Ik luister graag naar popmuziek. Ik luister elke dag.", "我喜欢听流行音乐。我每天都听。"],
    ["动物", "Welk dier vindt u niet leuk? Waarom?", "您不喜欢什么动物？为什么？", "Ik vind katten niet leuk. Ik vind ze vies.", "我不喜欢猫。我觉得它们很脏。"],
    ["驾照", "Hebt u een rijbewijs? Hoe vindt u dat?", "您有驾照吗？您觉得怎么样？", "Ik heb een rijbewijs. Ik vind dat fijn.", "我有驾照。我觉得这很好。"],
    ["明天", "Wat doet u morgen? Hoe laat?", "您明天做什么？几点？", "Morgen ga ik om negen uur naar school.", "明天我九点去学校。"],
    ["去过的城市", "Welke mooie plaats hebt u bezocht? Waarom was u daar?", "您去过哪个美丽的地方？您当时为什么去那里？", "Amsterdam is een mooie stad. Ik ging daar naar een museum.", "阿姆斯特丹很美。我以前在那里去过一家博物馆。"],
    ["理想的房子", "Van welk huis droomt Marleen? Is het duur?", "玛琳梦想什么样的房子？它贵吗？", "Zij droomt van een villa. Een villa is duur.", "她梦想有一栋别墅。别墅很贵。"],
    ["房间", "Hoeveel kamers heeft Vanessa's huis? En uw huis?", "凡妮莎的房子有几间？您的房子呢？", "Haar huis heeft zes kamers. Mijn huis heeft vijf kamers.", "她的房子有六间房。我的房子有五间。"],
    ["适合的职业", "Welk beroep past bij u? Waarom?", "哪种职业适合您？为什么？", "Leraar past bij mij. Ik vind school leuk.", "老师适合我。我喜欢学校。"],
    ["工作选择", "Welk werk past bij u? Kunt u daar veel verdienen?", "哪种工作适合您？能赚很多钱吗？", "Ik werk liever in de zorg. Daar verdien ik niet veel.", "我更喜欢做护理工作。那份工作收入不高。"],
    ["图片：午餐", "Wat doet Thomas tijdens de lunch?", "托马斯午餐时做什么？", "Hij eet een broodje. Hij drinkt koffie en kijkt naar zijn computer.", "他吃一个三明治。他喝咖啡并看电脑。"],
    ["图片：购物", "Wat koopt Maria in de winkel?", "玛丽亚在商店里买什么？", "Zij koopt fruit en groente. Zij koopt ook koekjes.", "她买水果和蔬菜。她还买饼干。"]
  ]},
  { cards: [
    ["居住地", "Waar woont u? Wat vindt u daarvan?", "您住在哪里？您觉得那里怎么样？", "Ik woon in Nederland. Ik vind het hier mooi.", "我住在荷兰。我觉得这里很美。"],
    ["一起吃饭", "Met wie eet u meestal? Waar eet u graag?", "您通常和谁一起吃饭？喜欢在哪里吃？", "Ik eet met mijn partner. Ik eet het liefst thuis.", "我和伴侣一起吃饭。我最喜欢在家吃。"],
    ["荷兰语课", "Waar hebt u Nederlandse les? Hoelang al?", "您在哪里上荷兰语课？上了多久？", "Ik heb les bij Ad Appel. Ik leer daar al vier maanden.", "我在 Ad Appel 上课。我在那里学了四个月。"],
    ["最近买的东西", "Wat hebt u kort geleden gekocht?", "您最近买了什么？", "Ik heb een paraplu gekocht. Dat was gisteren.", "我买了一把雨伞。那是昨天。"],
    ["自己的国家", "Wat vindt u beter in uw land dan in Nederland? Waarom?", "您觉得自己的国家哪方面比荷兰好？为什么？", "In China is het warmer. Ik houd van de zon.", "中国更暖和。我喜欢阳光。"],
    ["想去的城市", "Welke stad wilt u graag zien? Wat doet u daar?", "您想去哪个城市？在那里做什么？", "Ik wil graag naar Parijs. Ik wil daar de Eiffeltoren zien.", "我想去巴黎。我想在那里看埃菲尔铁塔。"],
    ["图片：游泳", "Welke sport doet zij? Hoe vaak?", "她做什么运动？多久做一次？", "Zij zwemt. Zij zwemt één keer per week.", "她游泳。她每周游一次。"],
    ["图片：跑步", "Welke sport doet de vrouw? Sport zij alleen?", "这位女士做什么运动？她一个人运动吗？", "Zij loopt hard. Zij sport liever alleen.", "她跑步。她更喜欢一个人运动。"],
    ["图片：画作", "Welk schilderij vindt u mooi? Waar ziet u schilderijen?", "您喜欢哪幅画？您在哪里看画？", "Ik vind de bloemen mooi. Ik bekijk schilderijen in een museum.", "我觉得花朵那幅很美。我在博物馆看画。"],
    ["食物", "Welk eten vindt u minder lekker? Wanneer eten mensen appeltaart?", "您不太喜欢什么食物？人们什么时候吃苹果派？", "Ik vind drop niet zo lekker. Mensen eten appeltaart op een feestje.", "我不太喜欢甘草糖。人们在聚会时吃苹果派。"],
    ["图片：建筑工", "Wat doet de bouwvakker op de plaatjes?", "建筑工人在图片里做什么？", "Hij draagt stenen. Hij maakt een muur en een dak.", "他搬砖。他砌墙和屋顶。"],
    ["图片：打扫", "Wat maakt de vrouw schoon?", "这位女士在打扫什么？", "Zij maakt de vloer en de wc schoon. Zij maakt ook de ramen schoon.", "她打扫地板和厕所。她还擦窗户。"]
  ]},
  { cards: [
    ["买东西", "Hoe gaat u naar de supermarkt? Hoe doet u boodschappen?", "您怎么去超市？怎么买东西？", "Ik ga met de fiets. Dat is makkelijk.", "我骑自行车去。这样很方便。"],
    ["开车", "Houdt u van autorijden? Waarom wel of niet?", "您喜欢开车吗？为什么喜欢或不喜欢？", "Ik houd niet van autorijden. Er is vaak file.", "我不喜欢开车。路上经常堵车。"],
    ["收音机", "Hoe vaak luistert u naar de radio? Wat hoort u graag?", "您多久听一次收音机？喜欢听什么？", "Ik luister elke dag naar de radio. Ik hoor graag muziek.", "我每天听收音机。我喜欢听音乐。"],
    ["周末", "Wat doet u graag in het weekend? Waarom?", "您周末喜欢做什么？为什么？", "Ik wandel graag in het weekend. Dat vind ik leuk.", "我周末喜欢散步。我觉得很开心。"],
    ["朋友来访", "Komen vrienden bij u op bezoek? Wat doet u samen?", "朋友会来拜访您吗？你们一起做什么？", "Mijn vrienden komen soms bij mij. Wij eten samen.", "我的朋友有时来我家。我们一起吃饭。"],
    ["季节", "Welk seizoen vindt u het fijnst? Waarom?", "您最喜欢哪个季节？为什么？", "Ik vind de zomer fijn. Het is dan warm.", "我喜欢夏天。那时天气暖和。"],
    ["图片：旅行", "Wat heeft Kees bij zich? Waar gaat hij misschien heen?", "基斯带着什么？他可能要去哪里？", "Hij heeft een rugzak. Misschien gaat hij naar Bali.", "他带着一个背包。他可能要去巴厘岛。"],
    ["图片：旅行", "Wat doen Wesley en Hannah? Waar zijn zij?", "韦斯利和汉娜在做什么？他们在哪里？", "Zij maken een foto. Zij zijn in Londen.", "他们在拍照。他们在伦敦。"],
    ["喜欢的运动", "Welke sport doet u het liefst? Hoe vaak?", "您最喜欢做什么运动？多久做一次？", "Ik vind fietsen het leukst. Ik fiets elke dag.", "我最喜欢骑自行车。我每天骑车。"],
    ["不太喜欢的运动", "Welke sport vindt u minder leuk? Is die sport goed voor kinderen?", "您不太喜欢什么运动？这项运动对孩子好吗？", "Ik vind voetbal niet zo leuk. Sport is goed voor kinderen.", "我不太喜欢足球。运动对孩子有好处。"],
    ["图片：阿姆斯特丹", "Wat ziet Carl in Amsterdam?", "卡尔在阿姆斯特丹看到了什么？", "Hij ziet fietsen, boten en oude huizen.", "他看到了自行车、船和老房子。"],
    ["图片：库肯霍夫", "Wat ziet Dina in de Keukenhof?", "迪娜在库肯霍夫看到了什么？", "Zij ziet bloemen, een molen en klompen.", "她看到了花、风车和木鞋。"]
  ]},
  { cards: [
    ["宠物", "Hebt u huisdieren? Waarom wel of niet?", "您养宠物吗？为什么养或不养？", "Ik heb geen huisdieren. Ik vind dat niet nodig.", "我没有宠物。我觉得没必要。"],
    ["度假", "Waar gaat u graag op vakantie? Waarom?", "您喜欢去哪里度假？为什么？", "Ik ga graag naar Italië. Het is warm en het eten is lekker.", "我喜欢去意大利度假。那里很暖和，食物也很好吃。"],
    ["漂亮的城市", "Welke stad vindt u mooi? Hoe gaat u daarheen?", "您觉得哪座城市漂亮？您怎么去那里？", "Parijs is een mooie stad. Ik ga er met de trein naartoe.", "巴黎是一座美丽的城市。我坐火车去那里。"],
    ["生日", "Wat doet u op uw verjaardag?", "您生日时做什么？", "Ik vier mijn verjaardag met familie. Wij eten en dansen samen.", "我和家人一起过生日。我们一起吃饭、跳舞。"],
    ["手机", "Hoe vaak gebruikt u uw telefoon? Waarvoor?", "您多久用一次手机？用来做什么？", "Ik gebruik mijn telefoon elke dag. Ik bel mijn familie.", "我每天都用手机。我给家人打电话。"],
    ["天气", "Wat vindt u van de regen in Nederland? Regent het vaak in uw land?", "您怎么看荷兰的雨？您的国家经常下雨吗？", "Ik vind regen niet erg. In mijn stad regent het soms.", "我不介意下雨。我的城市有时下雨。"],
    ["图片：餐馆", "Wat eet Leah? Hoeveel kost de maaltijd?", "莉娅吃什么？这顿饭多少钱？", "Zij eet pasta met kaas. Haar maaltijd kost tien euro.", "她吃芝士意面。这顿饭十欧元。"],
    ["图片：市场", "Met wie is Karin op de markt? Wat koopt zij?", "卡琳和谁在市场？她买什么？", "Zij is met haar dochter. Zij koopt fruit.", "她和女儿在一起。她买水果。"],
    ["电脑", "Gebruikt u liever een laptop of een grote computer? Waarom?", "您更喜欢用笔记本电脑还是台式电脑？为什么？", "Ik gebruik liever een laptop. Die is makkelijk.", "我更喜欢用笔记本电脑。它很方便。"],
    ["社交媒体", "Wat doet u op Facebook? Wat vindt u ervan?", "您在 Facebook 上做什么？您觉得怎么样？", "Ik kijk soms op Facebook. Ik vind dat leuk.", "我有时看 Facebook。我觉得挺有趣。"],
    ["图片：健身房", "Wat doet Eduardo in de sportschool?", "爱德华多在健身房做什么？", "Hij loopt en fietst. Daarna neemt hij een douche.", "他走路和骑车。之后他洗澡。"],
    ["图片：足球比赛", "Naar welke wedstrijd kijkt Ingrid? Wat doet zij?", "英格丽德在看什么比赛？她做什么？", "Zij kijkt thuis naar voetbal. Zij drinkt bier en draagt oranje kleren.", "她在家看足球。她喝啤酒，穿橙色衣服。"]
  ]},
  { cards: [
    ["花钱", "Waar geeft u het meeste geld aan uit?", "您花钱最多的地方是什么？", "Ik geef het meeste geld uit aan boodschappen. Ik koop eten in de supermarkt.", "我在日常购物上花钱最多。我在超市买食物。"],
    ["城市与自然", "Houdt u meer van het strand, de natuur of de stad? Waarom?", "您更喜欢海边、大自然还是城市？为什么？", "Ik houd het meest van de stad. Daar zijn veel winkels.", "我最喜欢城市。那里有很多商店。"],
    ["想住的国家", "In welk land wilt u graag wonen? Waarom?", "您想住在哪个国家？为什么？", "Ik wil graag in Indonesië wonen. Daar is lekker eten.", "我想住在印度尼西亚。那里有好吃的食物。"],
    ["二手物品", "Koopt u soms tweedehands spullen? Wat koopt u?", "您有时会买二手物品吗？买什么？", "Ik koop soms tweedehands meubels. Dat is goedkoper.", "我有时买二手家具。这样更便宜。"],
    ["做饭", "Kookt u graag? Wat maakt u?", "您喜欢做饭吗？您做什么？", "Ik kook graag. Ik maak vaak spaghetti.", "我喜欢做饭。我经常做意大利面。"],
    ["运动", "Wat vindt u van mensen die elke dag sporten? Sport u zelf?", "您怎么看每天运动的人？您自己运动吗？", "Ik vind dagelijks sporten goed. Ik zwem drie keer per week.", "我觉得每天运动很好。我每周游泳三次。"],
    ["图片：职业", "Wat is Mario's beroep? Wat heeft hij in zijn hand?", "马里奥的职业是什么？他手里拿着什么？", "Hij is slager. Hij heeft een mes in zijn hand.", "他是屠夫。他手里拿着一把刀。"],
    ["图片：卖衣服", "Wat verkoopt Thomas? Waar werkt hij?", "托马斯卖什么？他在哪里工作？", "Hij verkoopt kleren. Ik denk dat hij in de stad werkt.", "他卖衣服。我觉得他在城里工作。"],
    ["买日用品", "Koopt u boodschappen in de winkel of online? Welke winkel?", "您在商店还是网上买日用品？在哪家商店？", "Ik bestel boodschappen online. Ik gebruik Albert Heijn.", "我在网上订日用品。我用 Albert Heijn。"],
    ["饮料", "Wat drinkt u liever? Hoe vaak drinkt u dat?", "您更喜欢喝什么？多久喝一次？", "Ik drink liever koffie. Ik drink elke dag koffie.", "我更喜欢喝咖啡。我每天都喝。"],
    ["图片：警察工作", "Wat doet Adriaan als politieagent?", "阿德里安作为警察做什么？", "Hij controleert de snelheid van auto's. Hij geeft een boete en werkt op kantoor.", "他检查汽车的速度。他开罚单，也在办公室工作。"],
    ["图片：堵车", "Wat doet Tess in de file?", "苔丝堵车时做什么？", "Zij drinkt thee. Zij kijkt in de spiegel en op haar telefoon.", "她喝茶。她照镜子，也看手机。"]
  ]}
];

const cards = [
  ...speakingCards.map(card => ({ ...card, ...pictureImages[card.topic], deckId: "personal", deckName: "我的口语卡" })),
  ...pdfSets.flatMap((set, setIndex) => set.cards.map(([topic, question, questionZh, answer, answerZh]) => ({
    deckId: set.id,
    deckName: `Ad Appel PDF ${setIndex + 1}`,
    topic,
    question,
    questionZh,
    answer,
    answerZh
  })))
].map((card, index) => ({ ...card, audioId: index + 1 }));

const adappel2025QuestionTimes = [
  [38,75,115,157,196,233,276,327,367,408,448,495],
  [34,78,123,164,205,262,310,350,400,449,489,537],
  [34,76,119,152,191,236,275,317,364,408,446,493],
  [37,67,102,135,174,205,250,297,344,386,423,470],
  [37,79,111,147,184,216,258,303,349,385,434,483],
  [37,79,113,149,182,221,261,307,347,394,440,490],
  [34,68,106,147,189,226,267,313,355,400,440,485],
  [37,78,133,173,215,254,301,351,395,434,476,521],
  [36,79,129,166,198,242,288,329,375,427,463,510]
];
const originalCardCount = cards.length;
cards.push(...adappel2025Sets.flatMap((set, setIndex) => set.cards.map(([topic, question, questionZh, answer, answerZh, image, imageAlt], questionIndex) => ({
  deckId: "adappel-2025-" + (setIndex + 1),
  deckName: "Ad Appel 2025 · 练习 " + (setIndex + 1),
  topic, question, questionZh, answer, answerZh,
  ...(image ? { image, imageAlt } : {}),
  sourceUrl: "https://www.youtube.com/watch?v=" + adappel2025VideoIds[setIndex] + "&t=" + adappel2025QuestionTimes[setIndex][questionIndex] + "s",
  sourceEmbedUrl: "https://www.youtube-nocookie.com/embed/" + adappel2025VideoIds[setIndex] + "?start=" + adappel2025QuestionTimes[setIndex][questionIndex] + "&rel=0",
  sourceTitle: "原视频 · 练习 " + (setIndex + 1) + " 第 " + (questionIndex + 1) + " 题"
}))).map((card, index) => ({ ...card, audioId: originalCardCount + index + 1 })));

const duoData = typeof module !== "undefined" && module.exports ? require("./duo.js") : window.DuoSpeaking;
const duoCardOffset = cards.length;
cards.push(...duoData.cards.map((card, index) => ({ ...card, audioId: duoCardOffset + index + 1 })));

const topicGroups = {
  "居住与环境": ["住处与邻居","家居","城市","家乡","住处","国家","邻居","房子","理想的城市","首都","住在哪座城市","城市还是村庄","住房","理想的房子","房间","居住地","自己的国家","城市与自然","想住的国家","搬家","天气","季节","好天气"],
  "学习与语言": ["语言","荷兰语","学校","学习","学荷兰语","小学","图片：上课","荷兰语课","学习地点","学校建筑","教室物品","学生学习","上课方式","网课","毕业","绘画课","完成学业"],
  "工作与职业": ["图片：修车","图片：飞机","工作","工作经历","工作时间","合作","图片：用电脑工作","适合的职业","工作选择","图片：建筑工","图片：职业","图片：卖衣服","图片：警察工作","工作休息","商店工作","理发师工作","重要任务","兽医","理发师任务","自己开店","对小组讲话","换工作","技能"],
  "购物与消费": ["购物","开销","二手购物","图片：购物","最近买的东西","买东西","图片：市场","花钱","二手物品","买日用品","买菜时间","包和箱子","包裹损坏"],
  "饮食与做饭": ["选择：吃饭","早餐","做饭","水果","吃饭","健康饮食","图片：餐馆","晚饭时间","图片：午餐","一起吃饭","食物","饮料","学校午餐","食物选择","学校食物","汤","选择：外出吃饭"],
  "交通与出行": ["图片：走路","图片：上班","开车","出行","交通","驾照","图片：汽车坏了","去车站","坐公交车","迟到","图片：堵车","上班迟到","骑车摔倒","交通工具","去上班","出门"],
  "旅行与度假": ["度假","假期","旅行","海边","度假房子","去西班牙","度假交通","图片：城市游玩","图片：荷兰度假","去过的城市","想去的城市","图片：旅行","图片：阿姆斯特丹","图片：库肯霍夫","漂亮的城市","骑车度假"],
  "爱好与休闲": ["选择：音乐","音乐","周末","爱好","休闲","电视","阅读","新闻","报纸","选择：音乐会","图片：看电影","图片：音乐会","空闲时间","图片：街头表演","电视节目","图片：画作","收音机","电脑","社交媒体","演奏音乐","玩游戏","看电脑","图片：电脑故障","图片：邮件","手机"],
  "健康与运动": ["健康","运动","散步","生病与工作","图片：游泳","图片：跑步","喜欢的运动","不太喜欢的运动","图片：健身房","图片：足球比赛","刷牙","洗手","看牙医"],
  "日常生活与社交": ["家庭","早晨","朋友","心情","宠物","生日","礼物","动物","明天","童年","星期","时间","生气","图片：圣尼古拉斯节","图片：国王节","图片：打扫","朋友来访","一起做家务","晚上出门","朋友聚会"]
};
const topicCategories = new Map();
for (const [category, topics] of Object.entries(topicGroups)) {
  for (const topic of topics) {
    if (topicCategories.has(topic)) throw new Error("Duplicate topic category: " + topic);
    topicCategories.set(topic, category);
  }
}
for (const card of cards) {
  card.category = topicCategories.get(card.topic);
  if (!card.category) throw new Error("Missing topic category: " + card.topic);
}

const sources = {
  pdfs: [
    "https://www.adappel.nl/_files/ugd/be6a50_0ec7efd4ced0414dadee6d37fc315648.pdf",
    "https://www.adappel.nl/_files/ugd/be6a50_5328d29a8e304efa872a50b1137576f3.pdf",
    "https://www.adappel.nl/_files/ugd/be6a50_9ca388d735d64458a5f52596f107b3d0.pdf",
    "https://www.adappel.nl/_files/ugd/be6a50_b349aecae367449a94f920fd97d7febf.pdf",
    "https://www.adappel.nl/_files/ugd/be6a50_790197e458aa460793c457ab0a8f8f41.pdf",
    "https://www.adappel.nl/_files/ugd/be6a50_ef35012ec0b947de9f432c0e7e8fc6c7.pdf",
    "https://www.adappel.nl/_files/ugd/be6a50_2a69a06c6b38415cba25e1801f02537a.pdf"
  ].map((url, index) => ({ title: `Ad Appel PDF 练习 ${index + 1}（2020）`, url })),
  videos: [
    "_tkoK4nhpVU", "Oe2mXQSvrIc", "LpmHcxO1GIE", "_JVTi1vheeg", "cqzgh_uaT0w", "uK6B2WPV5ac", "cPwEoHUGwnE", "b0zrI7QOGcc", "FM7AOEA-Ddw"
  ].map((id, index) => ({ title: `Ad Appel 新版视频练习 ${index + 1}`, url: `https://www.youtube.com/watch?v=${id}` })),
  playlists: [
    { title: "A2 口语视频播放列表", url: "https://www.youtube.com/playlist?list=PLXhM-IdBEVjj-MEBk3vX5WAi5WC6fjnrf" },
    { title: "Ad Appel YouTube 全部播放列表", url: "https://www.youtube.com/@AdAppeltaaltrainingen/playlists" }
  ],
  duoSpeaking: [
    { title: "DUO 官方 A2 口语练习 1（在线）", url: "https://oefenexamensduo.optimumassessment.com/spa/assessment-login/#/DZ66" },
    { title: "DUO 官方 A2 口语练习 2（在线）", url: "https://oefenexamensduo.optimumassessment.com/spa/assessment-login/#/N94P" },
    { title: "DUO 官方 A2 口语练习 3（在线）", url: "https://oefenexamensduo.optimumassessment.com/spa/assessment-login/#/TKWW" }
  ]
};

const DutchSpeaking = { cards, sources, categories: Object.keys(topicGroups) };
if (typeof module !== "undefined" && module.exports) module.exports = DutchSpeaking;
if (typeof window !== "undefined") window.DutchSpeaking = DutchSpeaking;
})();
