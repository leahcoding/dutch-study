(() => {
const speakingCards = [
  {"topic":"度假","question":"Ik ga drie keer per jaar op vakantie. Hoe vaak gaat u op vakantie? En waar gaat u dan naartoe?","questionZh":"我一年去度假三次。您多久去度假一次，去哪里？","answer":"Ik ga één keer per jaar op vakantie. Ik ga naar China. Ik ga met mijn familie. Wij eten daar samen. Ik zie daar mijn vrienden. Ik vind dat leuk.","answerZh":"我每年度假一次。我去中国。我和家人一起去。我们在那里一起吃饭。我在那里见朋友。我觉得这很开心。"},
  {"topic":"语言","question":"Ik spreek vier talen en mijn moedertaal is Nederlands. Wat is uw moedertaal en welke talen spreekt u?","questionZh":"我会说四种语言，母语是荷兰语。您的母语是什么，会说哪些语言？","answer":"Mijn moedertaal is Chinees. Ik spreek ook Engels. Ik spreek een beetje Nederlands. Ik leer elke dag Nederlands. Ik praat graag met mensen. Dat helpt mij.","answerZh":"我的母语是中文。我也会说英语。我会说一点荷兰语。我每天学荷兰语。我喜欢和人聊天。这对我有帮助。"},
  {"topic":"家庭","question":"Ik heb twee zussen en veel neven en nichten. Wat kunt u vertellen over uw familie?","questionZh":"我有两个姐妹，还有很多堂表兄弟姐妹。您能介绍一下自己的家人吗？","answer":"Mijn familie is klein. Ik heb een zus. Wij bellen vaak. Wij praten graag. Wij eten soms samen. Ik vind dat leuk.","answerZh":"我的家庭不大。我有一个姐妹。我们经常打电话。我们喜欢聊天。有时我们一起吃饭。我觉得这很开心。"},
  {"topic":"早晨","question":"Mijn dag begint altijd om zes uur in de ochtend. Hoe laat begint uw dag en wat doet u dan het eerst?","questionZh":"我的一天总是早上六点开始。您的一天几点开始，首先做什么？","answer":"Mijn dag begint om acht uur. Ik drink eerst water. Ik eet daarna brood. Ik ga naar mijn werk. Ik ga met de fiets. Ik vind dat fijn.","answerZh":"我的一天八点开始。我先喝水。然后我吃面包。我去上班。我骑自行车去。我觉得这样很好。"},
  {"topic":"住处与邻居","question":"Ik woon in een rijtjeshuis in Heemstede. Waar woont u? En wat voor contact heeft u met uw buren?","questionZh":"我住在海姆斯泰德的一栋联排房屋里。您住在哪里？和邻居有什么来往？","answer":"Ik woon in Nederland. Mijn straat is rustig. Ik praat vaak met mijn buren. Wij eten soms samen bij mij thuis. Ik vind dat leuk. Ik praat graag met mensen. Ik deel graag lekker eten met anderen.","answerZh":"我住在荷兰。我住的街道很安静。我经常和邻居聊天。有时我们在我家一起吃饭。我觉得这很开心。我喜欢和人聊天。我喜欢和别人分享好吃的食物。"},
  {"topic":"健康","question":"Ik doe allerlei dingen om gezond te blijven. Wat doet u allemaal om gezond te blijven?","questionZh":"我做各种事情来保持健康。您做些什么来保持健康？","answer":"Ik doe drie keer per week yoga. Ik sport graag. Dat is goed voor mijn lichaam. Ik eet vaak fruit. Ik drink veel water. Ik vind dat fijn.","answerZh":"我每周做三次瑜伽。我喜欢运动。这对我的身体有好处。我经常吃水果。我喝很多水。我觉得这样很好。"},
  {"topic":"图片：走路","question":"Kijk naar het plaatje. Kirsten zit niet in haar auto. Wat doet zij? En waarom zit zij volgens u niet in de auto?","questionZh":"请看图片。克尔斯滕没有坐在自己的车里。她在做什么？您觉得她为什么不坐在车里？","answer":"Zij loopt op straat. Zij zit niet in de auto. Haar auto is kapot. Zij moet nu lopen.","answerZh":"她在街上走。她没有坐在车里。她的车坏了。她现在必须步行。"},
  {"topic":"图片：上班","question":"Kijk naar het plaatje. Henk gaat naar zijn werk. Hoe reist hij? En hoe lang moet hij volgens u reizen naar zijn werk?","questionZh":"请看图片。亨克去上班。他怎么去？您觉得他去上班需要多久？","answer":"Hij gaat met de fiets naar zijn werk. Dat duurt tien minuten. Zijn werk is dichtbij. Hij fietst elke dag. Hij vindt dat fijn.","answerZh":"他骑自行车去上班。要十分钟。他的工作地点很近。他每天骑车。他觉得这样很好。"},
  {"topic":"选择：音乐","question":"Kijk naar de plaatjes. Waar gaat u liever naartoe? Vertel ook waarom u dat het liefste doet.","questionZh":"请看这些图片。您更喜欢去哪里？也请说说为什么最喜欢这样做。","answer":"Ik ga liever naar een concert. Ik vind muziek leuk. Ik luister graag naar muziek. Ik ga met mijn vrienden. Wij luisteren samen. Ik vind dat leuk.","answerZh":"我更想去音乐会。我喜欢音乐。我喜欢听音乐。我和朋友一起去。我们一起听。我觉得这很开心。"},
  {"topic":"选择：吃饭","question":"Kijk naar de plaatjes. Waar gaat u liever uit eten, in een snackbar of in een restaurant? Hoe vaak gaat u daar naartoe?","questionZh":"请看这些图片。您更喜欢去快餐店还是餐馆吃饭？您多久去一次？","answer":"Ik ga liever naar een restaurant. Ik ga één keer per maand. Ik ga met mijn vrienden. Wij eten daar samen. Het eten is lekker. Ik vind dat leuk.","answerZh":"我更喜欢去餐馆。我每月去一次。我和朋友一起去。我们在那里一起吃饭。食物很好吃。我觉得这很开心。"},
  {"topic":"图片：修车","question":"David werkt in een garage. Kijk naar de plaatjes. Welke dingen moet hij doen? Gebruik alle plaatjes.","questionZh":"大卫在车库工作。请看这些图片。他需要做哪些事情？请使用所有图片。","answer":"Hij kijkt eerst naar de banden. Hij kijkt daarna naar de olie. Hij maakt de auto schoon. De auto is daarna schoon.","answerZh":"他先查看轮胎。然后他查看机油。他清洁汽车。之后汽车干净了。"},
  {"topic":"图片：飞机","question":"Karina werkt in een vliegtuig. Kijk naar de plaatjes. Wat moet zij doen? Gebruik alle plaatjes.","questionZh":"卡丽娜在飞机上工作。请看这些图片。她需要做什么？请使用所有图片。","answer":"Zij werkt in een vliegtuig. Zij kijkt naar de kaartjes. Zij helpt de mensen. Zij geeft informatie. Zij geeft ook eten en drinken. Zij is vriendelijk.","answerZh":"她在飞机上工作。她查看票。她帮助乘客。她提供信息。她也提供食物和饮料。她很友好。"}
];

const pictureImages = {
  "图片：走路": { image: "./images/speaking/walking.jpg", imageAlt: "女士在街边步行，旁边有一辆故障汽车" },
  "图片：上班": { image: "./images/speaking/commute.jpg", imageAlt: "一名男子骑自行车去上班" },
  "图片：修车": { image: "./images/speaking/car-service.jpg", imageAlt: "一名男子正在检查汽车轮胎" },
  "图片：飞机": { image: "./images/speaking/flight-attendant.jpg", imageAlt: "空乘人员在飞机上为乘客提供餐食" }
};

const pdfSets = [
  {id: "adappel-pdf-1", cards: [
    ["度假","Ik ga drie keer per jaar op vakantie. Hoe vaak gaat u op vakantie en waar gaat u dan naar toe?","我一年去度假三次。您多久去度假一次，去哪里？","Ik ga één keer per jaar op reis. Ik ga graag naar China.","我每年旅行一次。我喜欢去中国。"],
    ["语言","Ik spreek 4 talen en mijn moedertaal is Nederlands. Welke talen spreekt u en wat is uw moedertaal?","我会说四种语言，母语是荷兰语。您会说哪些语言，母语是什么？","Mijn moedertaal is Chinees. Ik spreek ook Engels en een beetje Nederlands.","我的母语是中文。我也会说英语和一点荷兰语。"],
    ["家庭","Ik heb twee zussen en veel neven en nichten. Wat kunt u vertellen over uw familie?","我有两个姐妹，还有很多堂表兄弟姐妹。您能介绍一下自己的家人吗？","Mijn familie is klein. Ik heb een zus. Wij bellen vaak.","我的家庭不大。我有一个姐妹。我们经常打电话。"],
    ["早晨","Mijn dag begint altijd om 6 uur in de ochtend. Hoe laat begint uw dag en wat doet u dan het eerst?","我的一天总是早上六点开始。您的一天几点开始，首先做什么？","Mijn dag begint om acht uur. Ik drink eerst water.","我的一天八点开始。我先喝水。"],
    ["住处与邻居","Ik woon in een rijtjeshuis in Heemstede. Waar woont u en hoe is uw contact met de buren?","我住在海姆斯泰德的一栋联排房屋里。您住在哪里，和邻居的关系怎么样？","Ik woon in Nederland. Ik praat vaak met mijn buren. Wij eten soms samen.","我住在荷兰。我常和邻居聊天。有时我们一起吃饭。"],
    ["健康","Ik doe allerlei dingen om gezond te blijven. Wat doet u allemaal om gezond te blijven?","我做各种事情来保持健康。您做些什么来保持健康？","Ik doe drie keer per week yoga. Dat is goed voor mijn lichaam.","我每周做三次瑜伽。这对我的身体有好处。"],
    ["购物","Ik doe mijn boodschappen bijna altijd op de fiets. Hoe doet u uw boodschappen?","我几乎总是骑自行车买日用品。您怎么买日用品？","Ik ga met de fiets naar de winkel. Ik koop fruit en brood.","我骑自行车去商店。我买水果和面包。"],
    ["开车","Ik houd van autorijden. Houdt u ook van autorijden? Vertel ook waarom u wel of niet van autorijden houdt.","我喜欢开车。您也喜欢开车吗？也请说明为什么喜欢或不喜欢。","Ik rijd niet graag auto. Ik ga liever met de fiets.","我不太喜欢开车。我更喜欢骑自行车。"],
    ["音乐","Ik luister elke dag naar het nieuws op de radio. Hoe vaak luistert u naar de radio? En naar wat voor soort programma’s luistert u het liefst?","我每天听收音机里的新闻。您多久听一次收音机？最喜欢听什么类型的节目？","Ik luister graag naar muziek. Ik luister vaak naar popmuziek.","我喜欢听音乐。我常听流行音乐。"],
    ["周末","Ik ga graag naar een feestje in het weekend. Wat doet u het liefst in het weekend? En vertel ook waarom u dat leuk vindt.","我周末喜欢去参加聚会。您周末最喜欢做什么？也请说说为什么喜欢。","Ik doe graag yoga. Dat is goed voor mijn lichaam.","我喜欢做瑜伽。这对我的身体有好处。"],
    ["朋友","Ik ontvang graag vrienden op bezoek. Ontvangt u wel eens vrienden bij u thuis op bezoek? En wat doet u dan met uw vrienden?","我喜欢招待朋友来访。您有时会接待朋友来家里做客吗？您和朋友们会一起做什么？","Vrienden komen soms bij mij thuis. Wij eten samen.","有时朋友来我家。我们一起吃饭。"],
    ["季节","Ik vind de winter een heerlijk seizoen. Welk seizoen vindt u het prettigst? En vertel ook waarom.","我觉得冬天是个很棒的季节。您最喜欢哪个季节？也请说明原因。","Ik vind de zomer fijn. Het is dan warm en zonnig.","我喜欢夏天。那时天气温暖又晴朗。"]
  ]},
  {id: "adappel-pdf-2", cards: [
    ["家居","Ik heb mijn huis modern ingericht. Hoe heeft u uw huis ingericht? Vertel ook waarom u dat zo heeft gedaan.","我把家布置成了现代风格。您的家是什么风格？也请说说为什么这样布置。","Mijn huis is eenvoudig. Ik houd van lichte kleuren.","我的家很简单。我喜欢浅色。"],
    ["城市","Ik wil later in Singapore gaan wonen, dat is mijn ideale stad. Wat is uw ideale plaats? En vertel ook waarom.","我以后想住在新加坡，那是我理想中的城市。您理想中的地方是哪里？也请说明原因。","Ik woon graag in Amsterdam. De stad heeft winkels en parken.","我喜欢住在阿姆斯特丹。那里有商店和公园。"],
    ["心情","Ik ben wel eens boos. Bent u ook wel eens boos? In welke situaties bent u boos?","我有时会生气。您也有时会生气吗？在什么情况下会生气？","Ik ben soms boos in het verkeer. Ik blijf dan rustig.","我有时会因交通而生气。那时我会保持冷静。"],
    ["早餐","Ik eet elke dag muesli en fruit bij mijn ontbijt. En ik drink ook thee. Wat neemt u bij uw ontbijt?","我每天早餐吃麦片和水果，也喝茶。您早餐吃喝什么？","Ik eet brood met ei. Ik drink thee.","我吃鸡蛋面包。我喝茶。"],
    ["家乡","Amsterdam is de hoofdstad van Nederland. In Amsterdam zijn grachten en veel oude huizen. Er zijn ook veel musea in Amsterdam. Wat kunt u vertellen over de hoofdstad van uw eigen land?","阿姆斯特丹是荷兰的首都。那里有运河和许多老房子，也有很多博物馆。您能介绍一下自己国家的首都吗？","De hoofdstad van China is Beijing. De stad heeft veel winkels.","中国的首都是北京。那里有很多商店。"],
    ["假期","Sommige mensen hebben een vakantiehuis. Waar zou u een vakantiehuis willen hebben? En vertel ook waarom juist daar.","有些人拥有度假屋。您想在哪里有一间度假屋？也请说说为什么选那里。","Ik wil een huis aan zee. Ik houd van de zee.","我想在海边有一间房子。我喜欢大海。"],
    ["宠物","Veel Nederlanders hebben 1 of meer huisdieren. Hebt u ook huisdieren? Vertel ook waarom u wel of geen huisdieren heeft.","很多荷兰人养一只或多只宠物。您也养宠物吗？也请说明为什么养或不养。","Ik heb geen huisdier. Ik heb weinig tijd.","我没有宠物。我没有太多时间。"],
    ["旅行","Als ik op vakantie ga, slaap ik het liefst in een luxe 5-sterren hotel ergens in een warm land aan de zee. Waarheen gaat u het liefst op vakantie? En vertel ook waarom u dat leuk vindt.","我度假时最喜欢住在温暖国家海边的豪华五星级酒店。您最喜欢去哪里度假？也请说说为什么喜欢。","Ik ga graag naar Italië. Het eten is lekker.","我喜欢去意大利。那里的食物很好吃。"],
    ["出行","Gaat u wel eens op reis naar een mooie stad? Welke stad vindt u het mooist en hoe gaat u naar die stad?","您有时会去美丽的城市旅行吗？您觉得哪座城市最美，怎么去那里？","Ik vind Amsterdam mooi. Ik ga met de trein.","我觉得阿姆斯特丹很漂亮。我坐火车去。"],
    ["生日","Ik vier mijn verjaardag het liefst met vrienden en familie. Wat doet u op uw verjaardag?","我最喜欢和朋友、家人一起庆祝生日。您过生日时做什么？","Ik vier mijn verjaardag met familie. Wij eten samen.","我和家人一起过生日。我们一起吃饭。"],
    ["手机","Ik gebruik mijn telefoon heel vaak. Waarvoor gebruikt u uw telefoon?","我经常使用手机。您用手机做什么？","Ik gebruik mijn telefoon elke dag. Ik bel mijn familie.","我每天都用手机。我给家人打电话。"],
    ["天气","In Nederland regent het heel vaak. Wat vindt u daarvan? En hoe vaak regent het in het land waar u geboren bent?","荷兰经常下雨。您对此有什么看法？您出生的国家多久下雨一次？","Ik vind regen niet fijn. Het is vaak warm in China.","我不喜欢下雨。中国常常很暖和。"]
  ]},
  {id: "adappel-pdf-3", cards: [
    ["礼物","Ik vind het leuk om een cadeautje te krijgen. Vindt u het leuk om cadeautjes te krijgen? Vertel ook wat u het leukst vindt om te krijgen.","我喜欢收到礼物。您喜欢收到礼物吗？也请说说最喜欢收到什么。","Ik krijg graag bloemen. Bloemen zijn mooi.","我喜欢收到花。花很漂亮。"],
    ["住处","Ik woon in Rotterdam. In welke stad woont u nu? En sinds wanneer woont u daar?","我住在鹿特丹。您现在住在哪座城市？从什么时候开始住在那里？","Ik woon in Amsterdam. Ik woon daar al drie jaar.","我住在阿姆斯特丹。我在那里住了三年。"],
    ["爱好","Mijn hobby is boeken lezen. Wat doet u het liefst in uw vrije tijd?","我的爱好是读书。您空闲时最喜欢做什么？","Ik luister graag naar muziek. Ik doe yoga drie keer per week.","我喜欢听音乐。我每周做三次瑜伽。"],
    ["荷兰语","Ik vind Chinees een heel moeilijke taal. Vindt u Nederlands een moeilijke taal? En hoe lang leert u al Nederlands?","我觉得中文非常难。您觉得荷兰语难吗？已经学了多久？","Nederlands is soms moeilijk. Ik leer elke dag Nederlands.","荷兰语有时很难。我每天学荷兰语。"],
    ["学校","Mijn kinderen gaan naar de basisschool. Wat weet u van de Nederlandse basisschool?","我的孩子们上小学。您了解荷兰的小学什么？","Kinderen leren lezen en schrijven. Ik vind dat belangrijk.","孩子们学习阅读和写字。我觉得这很重要。"],
    ["工作","Ik ben leraar Nederlands. Wat is uw beroep en hoe lang bent u dat al?","我是一名荷兰语老师。您的职业是什么？做这个职业已经多久了？","Ik ben schoonmaker. Ik doe dit werk al drie jaar.","我是一名清洁工。我做这份工作三年了。"],
    ["开销","Ik houd van mooie kleren en ik geef veel geld uit aan kleding. Waar geeft u het meeste geld aan uit?","我喜欢漂亮的衣服，也在衣服上花很多钱。您花钱最多的是哪方面？","Ik geef geld uit aan eten. Ik koop eten in de supermarkt.","我把钱花在食物上。我在超市买食物。"],
    ["休闲","Ik houd van het strand. Andere mensen houden van bergen of bossen. Weer andere mensen houden van het leven in de grote stad. Wat vindt u het leukst? En vertel ook waarom!","我喜欢海滩。有些人喜欢山或森林，还有些人喜欢大城市的生活。您最喜欢什么？也请说明原因。","Ik ben graag in de stad. De stad heeft veel winkels.","我喜欢待在城市里。那里有很多商店。"],
    ["国家","In welk land zou u het liefst willen wonen? En vertel ook waarom.","您最想住在哪个国家？也请说明原因。","Ik woon graag in Nederland. Mijn vrienden zijn hier.","我喜欢住在荷兰。我的朋友在这里。"],
    ["二手购物","Ik koop wel eens tweedehands spullen. Doet u dat ook wel eens? En wat koopt u dan?","我有时买二手物品。您有时也买吗？会买什么？","Ja, ik koop soms boeken. Ze zijn niet duur.","是的，我有时买书。它们不贵。"],
    ["做饭","Ik kook graag. Ik vind het leuk om speciale gerechten te maken. Kookt u ook graag? En wat maakt u dan voor eten?","我喜欢做饭，喜欢做特别的菜。您也喜欢做饭吗？会做什么食物？","Ik kook graag rijst met groente. Ik eet dat thuis.","我喜欢做蔬菜米饭。我在家吃。"],
    ["运动","Ik ga elke ochtend 5 kilometer rennen. Wat vindt u van mensen die elke dag sporten? En doet u zelf ook aan sport?","我每天早上跑五公里。您怎么看每天运动的人？您自己也运动吗？","Ik doe yoga. Ik sport drie keer per week.","我做瑜伽。我每周运动三次。"]
  ]},
  {id: "adappel-pdf-4", cards: [
    ["交通","Reist u vaak met de bus? Vertel ook waarom.","您经常乘公交车吗？也请说明原因。","Ik neem soms de bus. Dat is handig.","我有时坐公交车。这样很方便。"],
    ["电视","Wat vindt u een leuk programma op tv? Vertel ook welk programma u niet leuk vindt.","您喜欢什么电视节目？也请说说不喜欢哪个节目。","Ik kijk graag naar films. Ik kijk niet graag naar voetbal.","我喜欢看电影。我不太喜欢看足球。"],
    ["水果","Wat voor fruit eet u graag? Vertel ook hoe vaak u fruit eet.","您喜欢吃什么水果？也请说说多久吃一次水果。","Ik eet graag appels. Ik eet elke dag fruit.","我喜欢吃苹果。我每天吃水果。"],
    ["天气","In Nederland regent het vaak. Wat vindt u daarvan? Vertel ook hoe het weer is in uw eigen land.","荷兰经常下雨。您对此怎么看？也请介绍自己国家的天气。","Het weer in Nederland is vaak nat. Het is vaak warm in China.","荷兰常常下雨。中国常常很暖和。"],
    ["手机","Hoe vaak gebruikt u uw telefoon? Vertel ook waarvoor u uw telefoon gebruikt.","您多久使用一次手机？也请说说用手机做什么。","Ik bel vaak met mijn moeder. Wij praten samen.","我经常给妈妈打电话。我们一起聊天。"],
    ["工作","Ik was vandaag te laat op mijn werk. Waarom bent u wel eens te laat? Zeg ook wat u dan doet.","我今天上班迟到了。您有时为什么迟到？也请说说那时会做什么。","Ik ben soms laat door de trein. Ik bel mijn collega.","我有时因为火车而迟到。我给同事打电话。"],
    ["阅读","Wat leest u graag? Zeg ook hoe vaak u leest.","您喜欢读什么？也请说说多久读一次。","Ik lees graag een boek. Ik lees in de avond.","我喜欢读书。我晚上读书。"],
    ["礼物","Ik krijg het liefst bloemen als ik jarig ben. Wat krijgt u het liefst cadeau? Vertel ook waarom.","我过生日时最喜欢收到花。您最喜欢收到什么礼物？也请说明原因。","Ik krijg graag bloemen. Ik vind ze mooi.","我喜欢收到花。我觉得花很漂亮。"],
    ["做饭","Wat voor eten maakt u het liefst? Vertel ook hoe u dat maakt.","您最喜欢做什么食物？也请说说怎么做。","Ik maak graag soep. Ik kook de soep in een pan.","我喜欢做汤。我在锅里煮汤。"],
    ["学习","Ik wil graag leren schilderen. Wat wilt u graag leren? Zeg ook waar u dat kunt leren.","我想学习画画。您想学什么？也请说说在哪里可以学。","Ik wil beter Nederlands spreken. Ik leer dat op school.","我想把荷兰语说得更好。我在学校学。"],
    ["好天气","Wat doet u het liefst als het mooi weer is? Zeg ook waar u dat doet.","天气好时您最喜欢做什么？也请说说在哪里做。","Ik fiets graag in het park. Het is daar rustig.","我喜欢在公园骑车。那里很安静。"],
    ["工作经历","Wat voor werk doet u nu? Vertel ook wat voor werk u vroeger deed.","您现在做什么工作？也请说说以前做什么工作。","Ik werk nu in een winkel. Ik werkte vroeger in een hotel.","我现在在商店工作。以前我在酒店工作。"]
  ]},
  {id: "adappel-pdf-5", cards: [
    ["吃饭","Veel Nederlanders eten om zes uur ‘s avonds. Wat vindt u daarvan? Zeg ook hoe laat u zelf meestal eet.","很多荷兰人晚上六点吃饭。您对此怎么看？也请说说您自己通常几点吃饭。","Ik eet meestal om zeven uur. Dat is een goede tijd.","我通常七点吃饭。这个时间很好。"],
    ["音乐","Naar welke muziek luistert u graag? Zeg ook hoe vaak u daarnaar luistert.","您喜欢听什么音乐？也请说说多久听一次。","Ik luister graag naar muziek. Ik luister elke dag.","我喜欢听音乐。我每天都听。"],
    ["动物","Ik houd niet van katten. Welk dier vindt u niet leuk? Vertel ook waarom.","我不喜欢猫。您不喜欢什么动物？也请说明原因。","Ik vind slangen niet leuk. Ik ben bang voor slangen.","我不喜欢蛇。我怕蛇。"],
    ["驾照","Ik heb geen rijbewijs. Hebt u een rijbewijs? Vertel ook hoe u dat vindt.","我没有驾照。您有驾照吗？也请说说您对此的感受。","Ik heb geen rijbewijs. Ik ga meestal met de fiets.","我没有驾照。我通常骑自行车出门。"],
    ["明天","Wat gaat u morgen doen? Vertel ook hoe laat u dat gaat doen.","您明天要做什么？也请说说几点做。","Ik ga morgen naar mijn werk. Ik begin om negen uur.","我明天去上班。我九点开始。"],
    ["旅行","Wat is de mooiste plaats waar u geweest bent? Vertel ook waarom u daar was.","您去过的最美的地方是哪里？也请说说当时为什么去那里。","Ik vind Beijing erg mooi. Ik was daar met mijn familie.","我觉得北京很漂亮。我和家人去过那里。"],
    ["合作","Ik werk graag samen met anderen. Hoe werkt u het liefst? Vertel ook waarom.","我喜欢和别人一起工作。您最喜欢怎么工作？也请说明原因。","Ik werk graag met mensen. Samen werken is fijn.","我喜欢和别人一起工作。一起工作很好。"],
    ["海边","Ik ga graag naar het strand. Wat vindt u leuk aan het strand? Vertel ook wat u niet leuk vindt aan het strand.","我喜欢去海滩。您喜欢海滩的什么？也请说说不喜欢海滩的什么。","Ik houd van de zee. Ik houd niet van veel wind.","我喜欢大海。我不喜欢大风。"],
    ["天气","Wat vindt u van het weer in Nederland? Vertel ook hoe het weer is in uw eigen land.","您觉得荷兰的天气怎么样？也请介绍自己国家的天气。","Het regent vaak in Nederland. Het is vaak warmer in China.","荷兰常常下雨。中国常常更暖和。"],
    ["散步","Ik wandel vaak naar mijn werk. Wat vindt u van wandelen? Vertel ook waarom.","我经常步行去上班。您觉得散步怎么样？也请说明原因。","Ik wandel graag in de avond. Het is dan rustig.","我喜欢晚上散步。那时很安静。"],
    ["新闻","Wat was er deze week in het nieuws? Zeg ook wat u daarvan vindt.","这周新闻里发生了什么？也请说说您的看法。","Ik kijk soms naar het nieuws. Ik vind het interessant.","我有时看新闻。我觉得新闻很有意思。"],
    ["健康饮食","Ik vind het belangrijk om gezond te eten. Wat vindt u gezond? Vertel ook wat u niet gezond vindt.","我觉得健康饮食很重要。您觉得什么健康？也请说说什么不健康。","Groente en fruit zijn gezond. Ik eet weinig snoep.","蔬菜和水果很健康。我很少吃糖果。"]
  ]},
  {id: "adappel-pdf-6", cards: [
    ["住处","Ik woon in het centrum van een grote stad. Waar woont u? Vertel ook hoe u dat vindt.","我住在一个大城市的市中心。您住在哪里？也请说说您觉得那里怎么样。","Ik woon in een rustige straat. Ik vind dat fijn.","我住在一条安静的街上。我喜欢这样。"],
    ["吃饭","Met wie eet u meestal samen? Zeg ook waar u het liefst eet.","您通常和谁一起吃饭？也请说说最喜欢在哪里吃。","Ik eet vaak met mijn familie. Ik eet het liefst thuis.","我常和家人一起吃饭。我最喜欢在家吃。"],
    ["荷兰语","Waar hebt u Nederlandse les? Zeg ook hoe lang u al les hebt.","您在哪里上荷兰语课？也请说说已经上了多久。","Ik leer Nederlands op school. Ik volg vier maanden les.","我在学校学荷兰语。我上了四个月的课。"],
    ["购物","Ik heb een nieuwe trui gekocht. Wat hebt u kort geleden gekocht? Vertel ook waar u dat hebt gekocht.","我买了一件新毛衣。您最近买了什么？也请说说在哪里买的。","Ik koop graag boeken. Ik koop ze in een winkel.","我喜欢买书。我在商店买书。"],
    ["国家","Wat vindt u beter in uw eigen land dan in Nederland? Vertel ook waarom.","您觉得自己国家的什么比荷兰更好？也请说明原因。","Het eten is beter in China. Ik vind het erg lekker.","中国的食物更好吃。我很喜欢。"],
    ["旅行","Welke stad zou u graag willen zien? Zeg ook wat u daar wilt doen.","您想去看看哪座城市？也请说说想在那里做什么。","Ik wil graag Parijs zien. Ik wil de Eiffeltoren zien.","我想去巴黎看看。我想看埃菲尔铁塔。"],
    ["学校","Ik heb op school leren lezen. Wat hebt u op school geleerd? Zeg ook wat u het leukst vond om te leren.","我在学校学会了阅读。您在学校学过什么？也请说说最喜欢学什么。","Ik leerde lezen op school. Ik vond tekenen leuk.","我在学校学会了阅读。我喜欢画画。"],
    ["工作时间","Ik moet soms ’s nachts werken. Wanneer werkt u het liefst? Vertel ook waarom.","我有时必须上夜班。您最喜欢什么时候工作？也请说明原因。","Ik werk het liefst in de ochtend. Ik ben dan fit.","我最喜欢早上工作。那时我精神好。"],
    ["报纸","Hoe vaak leest u de krant? Vertel ook wat u van de krant vindt.","您多久看一次报纸？也请说说您对报纸的看法。","Ik lees de krant niet vaak. Ik vind het soms saai.","我不常读报纸。我有时觉得报纸很无聊。"],
    ["技能","Wat kunt u goed? Vertel ook van wie u dat geleerd hebt.","您擅长什么？也请说说是跟谁学的。","Ik kan goed koken. Ik leerde dat van mijn moeder.","我很会做饭。我跟妈妈学的。"],
    ["做饭","Wat voor eten maakt u het liefst? Vertel ook wat u daarvoor nodig hebt.","您最喜欢做什么食物？也请说说做它需要什么。","Ik maak graag rijst met kip. Ik heb rijst en kip nodig.","我喜欢做鸡肉饭。我需要米饭和鸡肉。"],
    ["童年","Waarmee speelde u vroeger het liefst? Vertel ook waar.","您小时候最喜欢玩什么或和谁玩？也请说说在哪里玩。","Ik speelde buiten met vrienden. Wij speelden op straat.","我小时候和朋友在外面玩。我们在街上玩。"]
  ]},
  {id: "adappel-pdf-7", cards: [
    ["星期","Wat vindt u de leukste dag van de week? Vertel ook waarom.","您觉得一周中哪天最好？也请说明原因。","Ik vind zaterdag fijn. Ik rust dan thuis.","我喜欢星期六。我那天在家休息。"],
    ["家庭","Met wie woont u in uw huis? Vertel ook hoe lang u daar al woont.","您和谁一起住？也请说说已经在那里住了多久。","Ik woon samen met mijn partner. Wij wonen hier al twee jaar.","我和伴侣住在一起。我们在这里住了两年。"],
    ["爱好","Wat doet u het liefst in uw vrije tijd? Vertel ook hoe vaak u dat doet.","您空闲时最喜欢做什么？也请说说多久做一次。","Ik doe yoga. Ik doe dat drie keer per week.","我做瑜伽。我每周做三次。"],
    ["电视","Wat vindt u een leuk programma op tv? Vertel ook waar dat over gaat.","您喜欢什么电视节目？也请说说节目讲什么。","Ik kijk graag naar muziekprogramma's. Het gaat over muziek.","我喜欢看音乐节目。节目是关于音乐的。"],
    ["邻居","Wat vindt u van uw buren? Vertel ook hoe lang u ze al kent.","您觉得自己的邻居怎么样？也请说说已经认识他们多久了。","Mijn buren zijn vriendelijk. Ik ken hen al een jaar.","我的邻居很友好。我认识他们一年了。"],
    ["学校","Waar ging u vroeger naar school? Vertel ook iets over die school.","您以前在哪里上学？也请介绍一下那所学校。","Ik ging naar school in China. Mijn school was klein.","我以前在中国上学。我的学校很小。"],
    ["运动","Welke sport vindt u leuk om naar te kijken? Vertel ook waarom.","您喜欢看什么运动？也请说明原因。","Ik kijk graag naar voetbal. Dat is spannend.","我喜欢看足球。这很刺激。"],
    ["海边","Nederland ligt aan zee. Hoe vaak gaat u naar zee? Vertel ook wat u daar dan doet.","荷兰靠海。您多久去一次海边？也请说说在那里做什么。","Ik ga soms naar zee. Ik loop graag op het strand.","我有时去海边。我喜欢在沙滩上走路。"],
    ["旅行","Naar welk land wilt u graag een keer gaan? Vertel ook waarom.","您想找机会去哪个国家？也请说明原因。","Ik wil graag naar Indonesië. Mijn zus woont daar.","我想去印度尼西亚。我姐姐住在那里。"],
    ["住处","Wat voor huis hebt u nu? Vertel ook wat voor huis u vroeger had.","您现在住什么样的房子？也请说说以前住什么样的房子。","Ik woon nu in een appartement. Ik woonde vroeger in een huis.","我现在住在公寓里。以前我住在一栋房子里。"],
    ["时间","Nederlanders hebben vaak haast. Wat vindt u daarvan? Vertel ook wanneer u haast hebt.","荷兰人经常很匆忙。您对此怎么看？也请说说自己什么时候会赶时间。","Ik vind haast niet fijn. Ik heb soms haast in de ochtend.","我不喜欢匆忙。我有时早上会赶时间。"],
    ["生病与工作","U moet werken, maar u bent ziek. Wat doet u dan? Vertel ook waarom.","您需要上班，但生病了。您会怎么做？也请说明原因。","Ik blijf thuis als ik ziek ben. Ik bel mijn baas.","我生病时会待在家里。我给老板打电话。"]
  ]}
];

const adappel2025VideoIds = [
  "_tkoK4nhpVU", "Oe2mXQSvrIc", "LpmHcxO1GIE", "_JVTi1vheeg",
  "cqzgh_uaT0w", "uK6B2WPV5ac", "cPwEoHUGwnE", "b0zrI7QOGcc", "FM7AOEA-Ddw"
];

// Original question wording from Ad Appel's 2025-format videos; answers remain short study examples.
// Each row is: topic, Dutch prompt, Chinese prompt, short model answer, translation,
// optional local picture, optional image description.
const adappel2025Sets = [
  {cards: [
    ["度假","Ik ga drie keer per jaar op vakantie. Hoe vaak gaat u op vakantie? En waar gaat u dan naartoe?","我一年去度假三次。您多久去度假一次，去哪里？","Ik ga één keer per jaar op vakantie. Ik ga graag naar China.","我每年去度假一次。我喜欢去中国。"],
    ["语言","Ik spreek vier talen en mijn moedertaal is Nederlands. Wat is uw moedertaal en welke talen spreekt u?","我会说四种语言，母语是荷兰语。您的母语是什么，会说哪些语言？","Mijn moedertaal is Chinees. Ik spreek ook Engels en een beetje Nederlands.","我的母语是中文。我也会说英语和一点荷兰语。"],
    ["家庭","Ik heb twee zussen en veel neven en nichten. Wat kunt u vertellen over uw familie?","我有两个姐妹，还有很多堂表兄弟姐妹。您能介绍一下自己的家人吗？","Ik heb een zus. Wij bellen vaak.","我有一个姐妹。我们经常打电话。"],
    ["早晨","Mijn dag begint altijd om zes uur in de ochtend. Hoe laat begint uw dag en wat doet u dan het eerst?","我的一天总是早上六点开始。您的一天几点开始，首先做什么？","Ik sta om acht uur op. Ik drink eerst koffie.","我八点起床。我先喝咖啡。"],
    ["住处与邻居","Ik woon in een rijtjeshuis in Heemstede. Waar woont u? En wat voor contact heeft u met uw buren?","我住在海姆斯泰德的一栋联排房屋里。您住在哪里？和邻居有什么来往？","Ik woon in Nederland. Ik praat soms met mijn buren.","我住在荷兰。我有时和邻居聊天。"],
    ["健康","Ik doe allerlei dingen om gezond te blijven. Wat doet u allemaal om gezond te blijven?","我做各种事情来保持健康。您做些什么来保持健康？","Ik doe drie keer per week yoga. Dat is goed voor mijn lichaam.","我每周做三次瑜伽。这对我的身体有好处。"],
    ["图片：汽车坏了","Kijk naar het plaatje. Kirsten zit niet in haar auto. Wat doet zij? En waarom zit zij volgens u niet in de auto?","请看图片。克尔斯滕没有坐在自己的车里。她在做什么？您觉得她为什么不坐在车里？","Zij loopt op straat. Haar auto is kapot.","她在街上走。她的车坏了。","./images/speaking/walking.jpg","女士在街边步行，旁边有一辆故障汽车"],
    ["图片：上班","Kijk naar het plaatje. Henk gaat naar zijn werk. Hoe reist hij? En hoe lang moet hij volgens u reizen naar zijn werk?","请看图片。亨克去上班。他怎么去？您觉得他去上班需要多久？","Hij gaat met de fiets. De reis duurt tien minuten.","他骑自行车去。路上要十分钟。","./images/speaking/commute.jpg","一名男子骑自行车去上班"],
    ["选择：音乐会","Kijk naar de plaatjes. Waar gaat u liever naartoe? Vertel ook waarom u dat het liefste doet.","请看这些图片。您更喜欢去哪里？也请说说为什么最喜欢这样做。","Ik ga liever naar een concert. Ik houd van muziek.","我更想去音乐会。我喜欢音乐。"],
    ["选择：外出吃饭","Kijk naar de plaatjes. Waar gaat u liever uit eten, in een snackbar of in een restaurant? Hoe vaak gaat u daar naartoe?","请看这些图片。您更喜欢去快餐店还是餐馆吃饭？您多久去一次？","Ik ga liever naar een snackbar. Ik ga elke week.","我更喜欢去快餐店。我每周去一次。"],
    ["图片：修车","David werkt in een garage. Kijk naar de plaatjes. Welke dingen moet hij doen? Gebruik alle plaatjes.","大卫在车库工作。请看这些图片。他需要做哪些事情？请使用所有图片。","Hij controleert de banden en de olie. Hij maakt de auto schoon.","他检查轮胎和机油。他清洁汽车。","./images/speaking/car-service.jpg","一名男子正在检查汽车轮胎"],
    ["图片：飞机","Karina werkt in een vliegtuig. Kijk naar de plaatjes. Wat moet zij doen? Gebruik alle plaatjes.","卡丽娜在飞机上工作。请看这些图片。她需要做什么？请使用所有图片。","Zij controleert de kaartjes. Zij geeft informatie en eten.","她检查票。她提供信息和食物。","./images/speaking/flight-attendant.jpg","空乘人员在飞机上为乘客提供餐食"]
  ]},
  {cards: [
    ["房子","Ik heb mijn huis modern ingericht. Hoe heeft u uw huis ingericht? Vertel ook waarom u dat zo heeft gedaan.","我把家布置成了现代风格。您的家是什么风格？也请说说为什么这样布置。","Mijn huis is modern. Ik houd van lichte kleuren.","我的家是现代风格。我喜欢浅色。"],
    ["理想的城市","Ik wil later in Singapore gaan wonen. Dat is mijn ideale stad. Wat is uw ideale plaats? En vertel ook waarom.","我以后想住在新加坡，那是我理想中的城市。您理想中的地方是哪里？也请说明原因。","Mijn ideale stad is Amsterdam. Ik vind het daar mooi.","我理想中的城市是阿姆斯特丹。我觉得那里很美。"],
    ["生气","Ik ben weleens boos. Bent u ook weleens boos? In welke situaties bent u boos?","我有时会生气。您也有时会生气吗？在什么情况下会生气？","Ik ben soms boos in de file. Ik vind dat niet fijn.","堵车时我有时会生气。我不喜欢这样。"],
    ["早餐","Ik eet elke dag muesli en fruit bij mijn ontbijt en ik drink ook thee. Wat neemt u bij uw ontbijt?","我每天早餐吃麦片和水果，也喝茶。您早餐吃喝什么？","Ik eet brood en fruit. Ik drink koffie.","我吃面包和水果。我喝咖啡。"],
    ["首都","Amsterdam is de hoofdstad van Nederland. In Amsterdam zijn grachten en veel oude huizen. Er zijn ook veel musea in Amsterdam. Wat kunt u vertellen over de hoofdstad van uw eigen land?","阿姆斯特丹是荷兰的首都。那里有运河和许多老房子，也有很多博物馆。您能介绍一下自己国家的首都吗？","De hoofdstad van China is Beijing. Het is een grote stad.","中国的首都是北京。它是一座大城市。"],
    ["度假房子","Sommige mensen hebben een vakantiehuis. Waar zou u een vakantiehuis willen hebben? En vertel ook waarom juist daar.","有些人拥有度假屋。您想在哪里有一间度假屋？也请说说为什么选那里。","Ik wil een huisje aan zee. Dat lijkt mij fijn.","我想要一间海边小屋。我觉得那样很好。"],
    ["图片：看电影","Kijk naar het plaatje. Diego houdt van uitgaan. Wat doet hij? En waar is hij volgens u?","请看图片。迭戈喜欢外出玩。他在做什么？您觉得他在哪里？","Hij kijkt naar een film. Hij is in de bioscoop.","他在看电影。他在电影院。"],
    ["图片：音乐会","Kijk naar het plaatje. Layla gaat naar een concert. Waar is het concert, volgens u? En hoe heeft ze haar kaartje gekocht?","请看图片。莱拉去参加音乐会。您觉得音乐会在哪里？她是怎么买到票的？","Het concert is in een theater. Zij koopt haar kaartje online.","音乐会在剧院里。她在网上买票。"],
    ["去车站","Kijk naar het plaatje. U gaat van uw huis naar het station. Met welk vervoermiddel gaat u het liefst? En hoe vaak gaat u naar het station?","请看图片。您从家里去车站。您最喜欢使用什么交通工具？您多久去一次车站？","Ik ga met de fiets naar het station. Ik ga elke week.","我骑自行车去车站。我每周去一次。"],
    ["去西班牙","Kijk naar het plaatje. U gaat naar Spanje. Hoe reist u het liefst? Vertel ook wat u gaat doen in Spanje.","请看图片。您要去西班牙。您最喜欢怎么去？也请说说您到西班牙后要做什么。","Ik ga met de trein naar Spanje. Ik eet daar lekker.","我坐火车去西班牙。我在那里吃好吃的。"],
    ["图片：用电脑工作","Juan is de hele dag bezig op zijn laptop. Kijk naar de plaatjes. Waarvoor gebruikt hij zijn computer? Gebruik alle plaatjes.","胡安整天都在用笔记本电脑。请看这些图片。他用电脑做什么？请使用所有图片。","Hij doet boodschappen en schrijft e-mails. Hij praat met collega's.","他买东西、写邮件。他和同事交谈。"],
    ["图片：上课","Melissa volgt een cursus. Kijk naar de plaatjes. Welke dingen gebruikt zij bij haar cursus? Gebruik alle plaatjes.","梅丽莎在上一个课程。请看这些图片。她上课时使用什么东西？请使用所有图片。","Zij gebruikt een laptop en een koptelefoon. Zij schrijft in haar boek.","她用笔记本电脑和耳机。她在书上写字。"]
  ]},
  {cards: [
    ["礼物","Ik vind het leuk om een cadeautje te krijgen. Vindt u het leuk om cadeautjes te krijgen? Vertel ook wat u het leukst vindt om te krijgen.","我喜欢收到礼物。您喜欢收到礼物吗？也请说说最喜欢收到什么。","Ik krijg graag bloemen. Ik vind dat leuk.","我喜欢收到鲜花。我觉得很开心。"],
    ["住在哪座城市","Ik woon in Rotterdam. In welke stad woont u nu en sinds wanneer woont u daar?","我住在鹿特丹。您现在住在哪座城市？从什么时候开始住在那里？","Ik woon in Rotterdam. Ik woon daar al twee jaar.","我住在鹿特丹。我在那里住了两年。"],
    ["空闲时间","Mijn hobby is boeken lezen. Wat doet u het liefst in uw vrije tijd?","我的爱好是读书。您空闲时最喜欢做什么？","Ik kijk graag naar films. Ik wandel ook graag.","我喜欢看电影。我也喜欢散步。"],
    ["学荷兰语","Ik vind Chinees een heel moeilijke taal. Vindt u Nederlands een moeilijke taal? En hoelang leert u al Nederlands?","我觉得中文非常难。您觉得荷兰语难吗？已经学了多久？","Nederlands is soms moeilijk. Ik leer het al een jaar.","荷兰语有时很难。我已经学了一年。"],
    ["小学","Mijn kinderen gaan naar de basisschool. Wat weet u van de Nederlandse basisschool?","我的孩子们上小学。您了解荷兰的小学什么？","Kinderen gaan van vier tot twaalf jaar naar de basisschool. Jongens en meisjes zitten samen in de klas.","孩子们从四岁到十二岁上小学。男孩和女孩在同一个班。"],
    ["工作","Ik ben leraar Nederlands. Wat is uw beroep en hoe lang bent u dat al?","我是一名荷兰语老师。您的职业是什么？做这个职业已经多久了？","Ik werk als schoonmaker. Ik werk al drie jaar.","我做清洁工作。我已经工作三年了。"],
    ["图片：电脑故障","Kijk naar het plaatje. Paula heeft een computer. Wat is het probleem? Wat kan zij het beste doen?","请看图片。宝拉有一台电脑。出了什么问题？她最好做什么？","De koffie ligt op het toetsenbord. Zij moet een nieuw toetsenbord kopen.","键盘上有咖啡。她得买一个新键盘。"],
    ["图片：邮件","Kijk naar het plaatje. Vincent krijgt veel e-mails. Wat gaat hij volgens u doen met deze e-mails? Wat doet u zelf met uw e-mails?","请看图片。文森特收到了很多邮件。您觉得他会怎么处理这些邮件？您自己怎么处理邮件？","Hij gooit oude e-mails weg. Ik gooi ook oude e-mails weg.","他删除旧邮件。我也删除旧邮件。"],
    ["假期","Kijk naar de plaatjes. Wat doet u liever in de vakantie? Vertel ook wanneer u op vakantie gaat.","请看这些图片。您假期更喜欢做什么？也请说说您什么时候去度假。","Ik slaap graag in de vakantie. Ik ga het liefst in de zomer.","我假期喜欢睡觉。我最喜欢夏天去度假。"],
    ["度假交通","Kijk naar de plaatjes. Hoe gaat u het liefst op vakantie? Vertel ook hoe vaak u met het vliegtuig reist.","请看这些图片。您最喜欢怎么去度假？也请说说您多久坐一次飞机。","Ik ga liever met de trein. Ik vlieg nooit.","我更喜欢坐火车。我从不坐飞机。"],
    ["图片：餐馆","Tamara gaat naar een restaurant. Kijk naar de plaatjes. Wat doet zij in het restaurant? En met wie is zij daar? Gebruik alle plaatjes.","塔玛拉去餐馆。请看这些图片。她在餐馆做什么？她和谁在那里？请使用所有图片。","Zij eet en drinkt wijn. Zij is met haar broer.","她吃饭、喝葡萄酒。她和哥哥在一起。"],
    ["图片：街头表演","Vladimir loopt door de stad en hij ziet drie artiesten. Kijk naar de plaatjes. Wat ziet hij als hij door de stad loopt? Gebruik alle plaatjes.","弗拉基米尔走在城里，看到三位街头艺人。请看这些图片。他在城里走时看到了什么？请使用所有图片。","Hij ziet iemand die muziek maakt. Hij ziet een danser en een schilder.","他看到有人演奏音乐。他看到一位舞者和一位画家。"]
  ]},
  {cards: [
    ["坐公交车","Reist u vaak met de bus? Vertel ook waarom.","您经常乘公交车吗？也请说明原因。","Ik reis vaak met de bus. Dat is makkelijk.","我经常坐公交车。这样很方便。"],
    ["电视节目","Wat vindt u een leuk programma op tv? Vertel ook welk programma u niet leuk vindt.","您喜欢什么电视节目？也请说说不喜欢哪个节目。","Ik kijk graag naar films. Ik houd niet van voetbal op tv.","我喜欢看电影。我不喜欢看电视足球。"],
    ["水果","Welk fruit eet u graag? Vertel ook hoe vaak u fruit eet.","您喜欢吃什么水果？也请说说多久吃一次水果。","Ik eet graag appels. Ik eet elke dag fruit.","我喜欢吃苹果。我每天吃水果。"],
    ["天气","In Nederland regent het vaak. Wat vindt u daarvan? Vertel ook hoe het weer is in uw eigen land.","荷兰经常下雨。您对此怎么看？也请介绍自己国家的天气。","Ik vind regen niet fijn. Het is vaak zonnig in China.","我不喜欢下雨。在中国经常是晴天。"],
    ["手机","Hoe vaak gebruikt u uw telefoon? Vertel ook waarvoor u uw telefoon gebruikt.","您多久使用一次手机？也请说说用手机做什么。","Ik gebruik mijn telefoon elke dag. Ik bel mijn moeder.","我每天都用手机。我给妈妈打电话。"],
    ["迟到","Ik was vandaag te laat op mijn werk. Waarom bent u weleens te laat? Zeg ook wat u dan doet!","我今天上班迟到了。您有时为什么迟到？也请说说那时会做什么。","Ik ben soms te laat door de file. Ik bel dan mijn baas.","我有时因为堵车迟到。那时我给老板打电话。"],
    ["图片：圣尼古拉斯节","Kijk naar het plaatje. Het is vandaag 5 december. Wat doen veel Nederlanders op deze dag? En wat doet u op 5 december?","请看图片。今天是12月5日。很多荷兰人在这一天做什么？您在12月5日做什么？","Mensen geven elkaar cadeaus. Ik vier het niet.","人们互相送礼物。我不过这个节日。"],
    ["图片：国王节","Kijk naar het plaatje. Het is vandaag 27 april, Koningsdag. Wat doen veel Nederlanders op deze dag? En wat doet u op Koningsdag?","请看图片。今天是4月27日，国王节。很多荷兰人在这一天做什么？您在国王节做什么？","Veel mensen dragen oranje. Ik draag ook oranje. Ik koop spullen. Ik verkoop spullen. Mensen kopen spullen. Mensen verkopen spullen.","很多人穿橙色衣服。我也穿橙色衣服。我买东西。我卖东西。人们买东西。人们卖东西。"],
    ["城市还是村庄","Kijk naar de plaatjes. Waar woont u liever, in een stad of in een dorp? Vertel ook waarom.","请看这些图片。您更喜欢住在城市还是村庄？也请说明原因。","Ik woon liever in de stad. De stad heeft winkels en restaurants.","我更喜欢住在城市。那里有商店和餐馆。"],
    ["住房","Kijk naar de plaatjes. In welk huis woont u liever? Vertel ook waarom.","请看这些图片。您更喜欢住在哪种房子里？也请说明原因。","Ik woon liever in een flat. Ik wil geen tuin.","我更喜欢住在公寓里。我不想要花园。"],
    ["图片：城市游玩","Candy gaat graag op vakantie. Kijk naar de plaatjes. Vertel wat zij doet. Gebruik alle plaatjes.","坎迪喜欢去度假。请看这些图片。说说她做什么。请使用所有图片。","Zij gaat winkelen. Zij drinkt koffie op een terras.","她去购物。她在露台上喝咖啡。"],
    ["图片：荷兰度假","Theo en Thea zijn op vakantie in Nederland. Kijk naar de plaatjes. Wat doen zij tijdens de vakantie? Gebruik alle plaatjes.","西奥和西娅在荷兰度假。请看这些图片。他们度假时做什么？请使用所有图片。","Zij fietsen en wandelen. Zij zitten bij het water.","他们骑车和散步。他们坐在水边。"]
  ]},
  {cards: [
    ["晚饭时间","Veel Nederlanders eten om zes uur 's avonds. Wat vindt u daarvan? Zeg ook hoe laat u zelf meestal eet.","很多荷兰人晚上六点吃饭。您对此怎么看？也请说说您自己通常几点吃饭。","Ik eet meestal om zes uur. Dat is een goede tijd.","我通常六点吃饭。这是个合适的时间。"],
    ["音乐","Naar welke muziek luistert u graag? Vertel ook hoe vaak u daarnaar luistert.","您喜欢听什么音乐？也请说说多久听一次。","Ik luister graag naar popmuziek. Ik luister elke dag.","我喜欢听流行音乐。我每天都听。"],
    ["动物","Ik houd niet van katten. Welk dier vindt u niet leuk? En vertel ook waarom.","我不喜欢猫。您不喜欢什么动物？也请说明原因。","Ik vind katten niet leuk. Ik vind ze vies.","我不喜欢猫。我觉得它们很脏。"],
    ["驾照","Ik heb geen rijbewijs. Hebt u een rijbewijs? Vertel ook hoe u dat vindt.","我没有驾照。您有驾照吗？也请说说您对此的感受。","Ik heb een rijbewijs. Ik vind dat fijn.","我有驾照。我觉得这很好。"],
    ["明天","Wat gaat u morgen doen? Vertel ook hoe laat u dat gaat doen.","您明天要做什么？也请说说几点做。","Ik ga morgen om negen uur naar school.","明天我九点去学校。"],
    ["去过的城市","Wat is de mooiste plaats waar u geweest bent? Vertel ook waarom u daar was.","您去过的最美的地方是哪里？也请说说当时为什么去那里。","Amsterdam is een mooie stad. Ik ging daar naar een museum.","阿姆斯特丹很美。我以前在那里去过一家博物馆。"],
    ["理想的房子","Kijk naar het plaatje. Marleen droomt over een nieuw huis. Over wat voor soort huis droomt zij, volgens u? En is zo'n huis duur of goedkoop?","请看图片。玛琳梦想有一间新房子。您觉得她梦想什么样的房子？这样的房子贵还是便宜？","Zij droomt van een villa. Een villa is duur.","她梦想有一栋别墅。别墅很贵。"],
    ["房间","Kijk naar het plaatje. Vanessa heeft een huis gevonden. Hoeveel kamers heeft haar huis? En hoeveel kamers heeft uw huis?","请看图片。凡妮莎找到了一间房子。她的房子有几间房？您的房子有几间？","Haar huis heeft zes kamers. Mijn huis heeft vijf kamers.","她的房子有六间房。我的房子有五间。"],
    ["适合的职业","Kijk naar de plaatjes. Welk beroep past beter bij u? Vertel ook waarom.","请看这些图片。哪种职业更适合您？也请说明原因。","Leraar past bij mij. Ik vind school leuk.","老师适合我。我喜欢学校。"],
    ["工作选择","Kijk naar de plaatjes. U ziet hier twee mensen. De een doet administratief werk, de ander werkt in de zorg. Welk beroep past beter bij u? Vertel ook of u veel of weinig geld kunt verdienen met dit beroep.","请看这些图片。这里有两个人，一个做行政工作，另一个做护理工作。哪种职业更适合您？也请说说这个职业能赚很多钱还是不多。","Ik werk liever in de zorg. Ik verdien daar niet veel.","我更喜欢做护理工作。那份工作收入不高。"],
    ["图片：午餐","Thomas heeft lunchtijd. Kijk naar de plaatjes. Vertel wat hij doet tijdens de lunch. Gebruik alle plaatjes.","托马斯到了午餐时间。请看这些图片。说说他午餐时做什么。请使用所有图片。","Hij eet een broodje. Hij drinkt koffie en kijkt naar zijn computer.","他吃一个三明治。他喝咖啡并看电脑。"],
    ["图片：购物","Maria is met haar dochter in de winkel. Kijk naar de plaatjes. Vertel wat Maria koopt. Gebruik alle plaatjes.","玛丽亚和女儿在商店里。请看这些图片。说说她买什么。请使用所有图片。","Zij koopt fruit en groente. Zij koopt ook koekjes.","她买水果和蔬菜。她还买饼干。"]
  ]},
  {cards: [
    ["居住地","Ik woon in het centrum van een grote stad. Waar woont u? Vertel ook hoe u dat vindt.","我住在一个大城市的市中心。您住在哪里？也请说说您觉得那里怎么样。","Ik woon in Nederland. Ik vind het hier mooi.","我住在荷兰。我觉得这里很美。"],
    ["一起吃饭","Met wie eet u meestal samen? Zeg ook waar u het liefst eet.","您通常和谁一起吃饭？也请说说最喜欢在哪里吃。","Ik eet met mijn partner. Ik eet het liefst thuis.","我和伴侣一起吃饭。我最喜欢在家吃。"],
    ["荷兰语课","Waar hebt u Nederlandse les? Zeg ook hoelang u al les hebt.","您在哪里上荷兰语课？也请说说已经上了多久。","Ik heb les bij Ad Appel. Ik leer daar al vier maanden.","我在 Ad Appel 上课。我在那里学了四个月。"],
    ["最近买的东西","Ik heb een nieuwe trui gekocht. Wat hebt u kort geleden gekocht?","我买了一件新毛衣。您最近买了什么？","Ik heb een paraplu gekocht. Dat was gisteren.","我买了一把雨伞。那是昨天。"],
    ["自己的国家","Wat vindt u beter in uw eigen land dan in Nederland? Vertel ook waarom.","您觉得自己国家的什么比荷兰更好？也请说明原因。","Het is warmer in China. Ik houd van de zon.","中国更暖和。我喜欢阳光。"],
    ["想去的城市","Welke stad zou u graag willen zien? Zeg ook wat u daar wilt doen!","您想去看看哪座城市？也请说说想在那里做什么。","Ik wil graag naar Parijs. Ik wil daar de Eiffeltoren zien.","我想去巴黎。我想在那里看埃菲尔铁塔。"],
    ["图片：游泳","Kijk naar het plaatje. Fiep houdt van sport. Welke sport doet zij hier? En hoe vaak doet zij dat volgens u?","请看图片。菲普喜欢运动。她在这里做什么运动？您觉得她多久做一次？","Zij zwemt. Zij zwemt één keer per week.","她游泳。她每周游一次。"],
    ["图片：跑步","Kijk naar het plaatje. Dafne is een sportieve vrouw. Van welke sport houdt zij? Doet zij haar sport liever alleen of samen met anderen?","请看图片。达芙妮是一位爱运动的女士。她喜欢什么运动？她更喜欢独自运动还是和别人一起？","Zij loopt hard. Zij sport liever alleen.","她跑步。她更喜欢一个人运动。"],
    ["图片：画作","Kijk naar de plaatjes. Welk schilderij vindt u mooier? Waar kunt u schilderijen bekijken?","请看这些图片。您觉得哪幅画更美？您可以在哪里看画？","Ik vind de bloemen mooi. Ik bekijk schilderijen in een museum.","我觉得花朵那幅很美。我在博物馆看画。"],
    ["食物","Kijk naar de plaatjes. U ziet twee dingen die Nederlanders eten, drop en appeltaart. Wat vindt u minder lekker? En wanneer eten Nederlanders volgens u appeltaart?","请看这些图片。这里有两种荷兰人吃的东西，甘草糖和苹果派。您觉得哪种不太好吃？您觉得荷兰人什么时候吃苹果派？","Ik vind drop niet zo lekker. Mensen eten appeltaart op een feestje.","我不太喜欢甘草糖。人们在聚会时吃苹果派。"],
    ["图片：建筑工","U ziet hier een bouwvakker. Hij bouwt een huis. Kijk naar de plaatjes. Vertel wat een bouwvakker moet doen tijdens zijn werk. Gebruik alle plaatjes.","这里是一位建筑工人。他在建房子。请看这些图片。说说建筑工人工作时需要做什么。请使用所有图片。","Hij draagt stenen. Hij maakt een muur en een dak.","他搬砖。他砌墙和屋顶。"],
    ["图片：打扫","Priscilla maakt haar huis schoon. Kijk naar de plaatjes. Vertel wat zij doet. Gebruik alle plaatjes.","普里西拉在打扫家里。请看这些图片。说说她做什么。请使用所有图片。","Zij maakt de vloer en de wc schoon. Zij maakt ook de ramen schoon.","她打扫地板和厕所。她还擦窗户。"]
  ]},
  {cards: [
    ["买东西","Ik doe mijn boodschappen bijna altijd met de fiets. Hoe doet u uw boodschappen?","我几乎总是骑自行车买日用品。您怎么买日用品？","Ik ga met de fiets. Dat is makkelijk.","我骑自行车去。这样很方便。"],
    ["开车","Ik houd van autorijden. Houdt u ook van autorijden? Vertel ook waarom u wel of niet van autorijden houdt.","我喜欢开车。您也喜欢开车吗？也请说明为什么喜欢或不喜欢。","Ik houd niet van autorijden. Er is vaak file.","我不喜欢开车。路上经常堵车。"],
    ["收音机","Ik luister elke dag naar het nieuws op de radio. Hoe vaak luistert u naar de radio? En wat hoort u het liefst op de radio?","我每天听收音机里的新闻。您多久听一次收音机？最喜欢在收音机上听什么？","Ik luister elke dag naar de radio. Ik hoor graag muziek.","我每天听收音机。我喜欢听音乐。"],
    ["周末","Ik ga graag naar een feestje in het weekend. Wat doet u het liefst in het weekend? En vertel ook waarom u dat leuk vindt.","我周末喜欢去参加聚会。您周末最喜欢做什么？也请说说为什么喜欢。","Ik wandel graag in het weekend. Ik vind dat leuk.","我周末喜欢散步。我觉得很开心。"],
    ["朋友来访","Ik ontvang graag vrienden op bezoek. Ontvangt u graag vrienden? En wat doet u dan met uw vrienden?","我喜欢招待朋友来访。您喜欢接待朋友吗？您和朋友们会一起做什么？","Mijn vrienden komen soms bij mij. Wij eten samen.","我的朋友有时来我家。我们一起吃饭。"],
    ["季节","Ik vind de winter een heerlijk seizoen. Welk seizoen vindt u het prettigst? En vertel ook waarom.","我觉得冬天是个很棒的季节。您最喜欢哪个季节？也请说明原因。","Ik vind de zomer fijn. Het is dan warm.","我喜欢夏天。那时天气暖和。"],
    ["图片：旅行","Kijk naar het plaatje. Kees gaat op vakantie. Wat heeft hij bij zich? En waar gaat hij volgens u naar toe?","请看图片。基斯要去度假。他带着什么？您觉得他要去哪里？","Hij heeft een rugzak. Hij gaat misschien naar Bali.","他带着一个背包。他可能要去巴厘岛。"],
    ["图片：旅行","Kijk naar het plaatje. Wesley en Hannah zijn op reis. Wat doen zij? En waar zijn zij volgens u?","请看图片。韦斯利和汉娜在旅行。他们在做什么？您觉得他们在哪里？","Zij maken een foto. Zij zijn in Londen.","他们在拍照。他们在伦敦。"],
    ["喜欢的运动","Kijk naar de plaatjes. Welke sport vindt u het leukst om zelf te doen? Hoe vaak doet u deze sport?","请看这些图片。您最喜欢自己做什么运动？您多久做一次这项运动？","Ik vind fietsen het leukst. Ik fiets elke dag.","我最喜欢骑自行车。我每天骑车。"],
    ["不太喜欢的运动","Kijk naar de plaatjes. Welke sport vindt u minder leuk? Is deze sport volgens u goed of slecht voor kinderen?","请看这些图片。您不太喜欢什么运动？您觉得这项运动对孩子好还是不好？","Ik vind voetbal niet zo leuk. Sport is goed voor kinderen.","我不太喜欢足球。运动对孩子有好处。"],
    ["图片：阿姆斯特丹","Karel gaat een dagje naar Amsterdam. Kijk naar de plaatjes. Wat ziet hij in de stad? Gebruik alle plaatjes.","卡雷尔去阿姆斯特丹玩一天。请看这些图片。他在城里看到了什么？请使用所有图片。","Hij ziet fietsen, boten en oude huizen.","他看到了自行车、船和老房子。"],
    ["图片：库肯霍夫","Dina gaat naar de Keukenhof. Kijk naar de plaatjes. Wat ziet zij daar? Gebruik alle plaatjes.","迪娜去库肯霍夫。请看这些图片。她在那里看到了什么？请使用所有图片。","Zij ziet bloemen, een molen en klompen.","她看到了花、风车和木鞋。"]
  ]},
  {cards: [
    ["宠物","Veel Nederlanders hebben één of meer huisdieren. Heeft u ook huisdieren? Vertel ook waarom u wel of geen huisdieren heeft.","很多荷兰人养一只或多只宠物。您也养宠物吗？也请说明为什么养或不养。","Ik heb geen huisdieren. Ik vind dat niet nodig.","我没有宠物。我觉得没必要。"],
    ["度假","Als ik op vakantie ga, slaap ik het liefst in een luxe 5-sterrenhotel ergens in een warm land aan de zee. Waarheen gaat u het liefst op vakantie? En vertel ook waarom u dat leuk vindt.","我度假时最喜欢住在温暖国家海边的豪华五星级酒店。您最喜欢去哪里度假？也请说说为什么喜欢。","Ik ga graag naar Italië. Het is warm en het eten is lekker.","我喜欢去意大利度假。那里很暖和，食物也很好吃。"],
    ["漂亮的城市","Gaat u weleens op reis naar een mooie stad? Welke stad vindt u het mooist? En hoe gaat u naar die stad?","您有时会去美丽的城市旅行吗？您觉得哪座城市最美，怎么去那里？","Parijs is een mooie stad. Ik ga er met de trein naartoe.","巴黎是一座美丽的城市。我坐火车去那里。"],
    ["生日","Ik vier mijn verjaardag het liefst met vrienden en familie. Wat doet u op uw verjaardag?","我最喜欢和朋友、家人一起庆祝生日。您过生日时做什么？","Ik vier mijn verjaardag met familie. Wij eten en dansen samen.","我和家人一起过生日。我们一起吃饭、跳舞。"],
    ["手机","Ik gebruik mijn telefoon heel vaak. Waarvoor gebruikt u uw telefoon?","我经常使用手机。您用手机做什么？","Ik gebruik mijn telefoon elke dag. Ik bel mijn familie.","我每天都用手机。我给家人打电话。"],
    ["天气","In Nederland regent het heel vaak. Wat vindt u daarvan? En hoe vaak regent het in het land waar u geboren bent?","荷兰经常下雨。您对此有什么看法？您出生的国家多久下雨一次？","Ik vind regen niet erg. Het regent soms in mijn stad.","我不介意下雨。我的城市有时下雨。"],
    ["图片：餐馆","Kijk naar het plaatje. Lea eet in een restaurant. Wat eet zij, volgens u? Vertel ook hoe duur haar maaltijd volgens u is.","请看图片。莉娅在餐馆吃饭。您觉得她吃什么？也请说说您觉得这顿饭多少钱。","Zij eet pasta met kaas. Haar maaltijd kost tien euro.","她吃芝士意面。这顿饭十欧元。"],
    ["图片：市场","Kijk naar het plaatje. Karin is op de markt. Met wie is zij op de markt? Vertel ook wat zij volgens u gaat kopen.","请看图片。卡琳在市场里。她和谁一起去市场？也请说说您觉得她准备买什么。","Zij is met haar dochter. Zij koopt fruit.","她和女儿在一起。她买水果。"],
    ["电脑","Kijk naar de plaatjes. Gebruikt u liever een laptop of een grote computer? Vertel ook waarom.","请看这些图片。您更喜欢用笔记本电脑还是台式电脑？也请说明原因。","Ik gebruik liever een laptop. Die is makkelijk.","我更喜欢用笔记本电脑。它很方便。"],
    ["社交媒体","Kijk naar de plaatjes. Wat doet u op sociale media, zoals Facebook of Instagram? En wat vindt u van Facebook?","请看这些图片。您在 Facebook 或 Instagram 等社交媒体上做什么？您觉得 Facebook 怎么样？","Ik kijk soms op Facebook. Ik vind dat leuk.","我有时看 Facebook。我觉得挺有趣。"],
    ["图片：健身房","Eduardo is in de sportschool. Kijk naar de plaatjes. Wat doet hij in de sportschool? Gebruik alle plaatjes.","爱德华多在健身房。请看这些图片。他在健身房做什么？请使用所有图片。","Hij loopt en fietst. Hij neemt daarna een douche.","他走路和骑车。之后他洗澡。"],
    ["图片：足球比赛","Ingrid kijkt naar een sportwedstrijd. Kijk naar de plaatjes. Naar welke sport kijkt zij en waar kijkt zij naar de wedstrijd? Zeg ook wat zij doet bij de wedstrijd. Gebruik alle plaatjes.","英格丽德在看体育比赛。请看这些图片。她看什么运动，在哪里看比赛？也请说说她看比赛时做什么。请使用所有图片。","Zij kijkt thuis naar voetbal. Zij drinkt bier en draagt oranje kleren.","她在家看足球。她喝啤酒，穿橙色衣服。"]
  ]},
  {cards: [
    ["花钱","Ik hou van mooie kleren en ik geef veel geld uit aan kleding. Waar geeft u het meeste geld aan uit?","我喜欢漂亮的衣服，也在衣服上花很多钱。您花钱最多的是哪方面？","Ik geef het meeste geld uit aan boodschappen. Ik koop eten in de supermarkt.","我在日常购物上花钱最多。我在超市买食物。"],
    ["城市与自然","Ik hou van het strand. Andere mensen houden van bergen of bossen. Weer andere mensen houden van het leven in de grote stad. Wat vindt u het leukst? En vertel ook waarom.","我喜欢海滩。有些人喜欢山或森林，还有些人喜欢大城市的生活。您最喜欢什么？也请说明原因。","Ik houd het meest van de stad. De stad heeft veel winkels.","我最喜欢城市。那里有很多商店。"],
    ["想住的国家","In welk land zou u het liefst willen wonen? En vertel ook waarom.","您最想住在哪个国家？也请说明原因。","Ik wil graag in Indonesië wonen. Het eten is daar lekker.","我想住在印度尼西亚。那里有好吃的食物。"],
    ["二手物品","Ik koop wel eens tweedehands spullen. Doet u dat ook wel eens? En wat koopt u dan?","我有时买二手物品。您有时也买吗？会买什么？","Ik koop soms tweedehands meubels. Dat is goedkoper.","我有时买二手家具。这样更便宜。"],
    ["做饭","Ik kook graag. Ik vind het leuk om speciale gerechten te maken. Kookt u ook graag? En wat maakt u dan voor eten?","我喜欢做饭，喜欢做特别的菜。您也喜欢做饭吗？会做什么食物？","Ik kook graag. Ik maak vaak spaghetti.","我喜欢做饭。我经常做意大利面。"],
    ["运动","Ik ga elke ochtend 5 kilometer rennen. Wat vindt u van mensen die elke dag sporten? En doet u zelf ook aan sport?","我每天早上跑五公里。您怎么看每天运动的人？您自己也运动吗？","Ik vind dagelijks sporten goed. Ik zwem drie keer per week.","我觉得每天运动很好。我每周游泳三次。"],
    ["图片：职业","Kijk naar het plaatje. Dit is Mario. Wat is zijn beroep? Wat heeft hij in zijn rechterhand?","请看图片。这是马里奥。他的职业是什么？他右手里拿着什么？","Hij is slager. Hij heeft een mes in zijn hand.","他是屠夫。他手里拿着一把刀。"],
    ["图片：卖衣服","Kijk naar het plaatje. Thomas is verkoper. Wat verkoopt hij? Werkt hij in een grote stad of in een klein dorpje... wat denkt u?","请看图片。托马斯是售货员。他卖什么？您觉得他在大城市还是小村庄里工作？","Hij verkoopt kleren. Ik denk dat hij in de stad werkt.","他卖衣服。我觉得他在城里工作。"],
    ["买日用品","Kijk naar de plaatjes. Hoe doet u de boodschappen, in de gewone supermarkt of online? Vertel ook in welke winkel of op welke website u de boodschappen doet.","请看这些图片。您在普通超市还是网上买日用品？也请说说在哪家商店或哪个网站购买。","Ik bestel boodschappen online. Ik gebruik Albert Heijn.","我在网上订日用品。我用 Albert Heijn。"],
    ["饮料","Kijk naar de plaatjes. U ziet hier twee drankjes. Wat kiest u om te drinken? En hoe vaak drinkt u dat?","请看这些图片。这里有两种饮料。您选择喝哪种？您多久喝一次？","Ik drink liever koffie. Ik drink elke dag koffie.","我更喜欢喝咖啡。我每天都喝。"],
    ["图片：警察工作","Adriaan is politieagent. Kijk naar de plaatjes. Vertel wat hij moet doen. Gebruik alle plaatjes.","阿德里安是一名警察。请看这些图片。说说他必须做什么。请使用所有图片。","Hij controleert de snelheid van auto's. Hij geeft een boete en werkt op kantoor.","他检查汽车的速度。他开罚单，也在办公室工作。"],
    ["图片：堵车","Tess staat in de file. Kijk naar de plaatjes. Vertel wat zij doet. Gebruik alle plaatjes.","苔丝堵车了。请看这些图片。说说她做什么。请使用所有图片。","Zij drinkt thee. Zij kijkt in de spiegel en op haar telefoon.","她喝茶。她照镜子，也看手机。"]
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

const networkData = typeof module !== "undefined" && module.exports ? require("./network.js") : window.NetworkSpeaking;
const networkOffset = cards.length;
cards.push(...networkData.cards.map((card, index) => ({ ...card, audioId: networkOffset + index + 1 })));

const aiPictures = typeof module !== "undefined" && module.exports ? require("./ai-pictures.js") : window.DutchAIPictures;
for (const card of cards) {
  if (aiPictures?.[card.audioId]) Object.assign(card, aiPictures[card.audioId]);
}

const topicGroups = {
  "居住与环境": ["住处与邻居","家居","城市","家乡","住处","国家","邻居","房子","理想的城市","首都","住在哪座城市","城市还是村庄","住房","理想的房子","房间","居住地","自己的国家","城市与自然","想住的国家","搬家","天气","季节","好天气"],
  "学习与语言": ["语言","荷兰语","学校","学习","学荷兰语","小学","图片：上课","荷兰语课","学习地点","学校建筑","教室物品","学生学习","上课方式","网课","毕业","绘画课","完成学业"],
  "工作与职业": ["图片：修车","图片：飞机","工作","工作经历","工作时间","合作","图片：用电脑工作","适合的职业","工作选择","图片：建筑工","图片：职业","图片：卖衣服","图片：警察工作","工作休息","商店工作","理发师工作","重要任务","兽医","理发师任务","自己开店","对小组讲话","换工作","技能"],
  "购物与消费": ["购物","开销","二手购物","图片：购物","最近买的东西","买东西","图片：市场","花钱","二手物品","买日用品","买菜时间","包和箱子","包裹损坏"],
  "饮食与做饭": ["选择：吃饭","早餐","做饭","水果","吃饭","健康饮食","图片：餐馆","晚饭时间","图片：午餐","一起吃饭","食物","饮料","学校午餐","食物选择","学校食物","汤","选择：外出吃饭"],
  "交通与出行": ["图片：走路","图片：上班","开车","出行","交通","驾照","图片：汽车坏了","去车站","坐公交车","迟到","图片：堵车","上班迟到","骑车摔倒","交通工具","去上班"],
  "旅行与度假": ["度假","假期","旅行","海边","度假房子","去西班牙","度假交通","图片：城市游玩","图片：荷兰度假","去过的城市","想去的城市","图片：旅行","图片：阿姆斯特丹","图片：库肯霍夫","漂亮的城市","骑车度假"],
  "爱好与休闲": ["选择：音乐","音乐","周末","爱好","休闲","电视","阅读","新闻","报纸","选择：音乐会","图片：看电影","图片：音乐会","空闲时间","图片：街头表演","电视节目","图片：画作","收音机","电脑","社交媒体","演奏音乐","玩游戏","看电脑","图片：电脑故障","图片：邮件","手机"],
  "健康与运动": ["健康","运动","散步","生病与工作","图片：游泳","图片：跑步","喜欢的运动","不太喜欢的运动","图片：健身房","图片：足球比赛","看牙医"],
  "日常生活与社交": ["家庭","早晨","朋友","心情","宠物","生日","礼物","动物","明天","童年","星期","时间","生气","图片：圣尼古拉斯节","图片：国王节","图片：打扫","朋友来访","一起做家务","晚上出门","朋友聚会","出门","刷牙","洗手"]
};
const topicCategories = new Map();
for (const [category, topics] of Object.entries(topicGroups)) {
  for (const topic of topics) {
    if (topicCategories.has(topic)) throw new Error("Duplicate topic category: " + topic);
    topicCategories.set(topic, category);
  }
}
for (const card of cards) {
  if (card.deckId !== "network" && !card.deckId.startsWith("duo-official-")) card.questionAudioVersion = "original-20261107";
  if (card.topic === "图片：邮件") card.answerAudioVersion = "weggooien-20261108";
  if ([3,4,5,8,11,17,23,26,27,29,36,41,44,46,52,59,60,65,69,70,73,80,94,111,121,127,136,138,141,149,154,161,172,175,186,191,194,195,223,230,245].includes(card.audioId)) card.answerAudioVersion = "subject-first-20261108";
  if (card.topic === "图片：国王节") card.answerAudioVersion = "koningsdag-20261111";
  if (card.audioId === 228) card.answerAudioVersion = "gewond-20261116";
  if (card.audioId === 234) card.answerAudioVersion = "parkeren-20261114";
  if ([211,219,277].includes(card.audioId)) card.answerAudioVersion = "simple-actions-20261114";
  card.category = card.category || topicCategories.get(card.topic);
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
