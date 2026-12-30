(() => {
// DUO/SZW official public A2 speaking practice exams, retrieved 25 October 2026.
// Original questions and pictures are retained for educational use.
// Video question text is transcribed from the corresponding official clip.
// Model answers and Chinese translations are study aids, not official answers.
const sets = [
  [
    ["学习地点", "Ik maak graag huiswerk op mijn slaapkamer. Waar maakt u graag huiswerk? Vertel ook waarom.", "我喜欢在卧室做作业。您喜欢在哪里做作业？也请说说原因。", "Ik maak graag huiswerk thuis. Het is daar rustig.", "我喜欢在家做作业。那里很安静。"],
    ["工作休息", "Ik neem elke dag twee keer pauze op mijn werk. Hoe vaak neemt u pauze? Vertel ook wat u dan doet.", "我工作时每天休息两次。您多久休息一次？也请说说休息时做什么。", "Ik neem twee keer per dag pauze. Ik drink dan koffie.", "我每天休息两次。我休息时喝咖啡。"],
    ["买菜时间", "Ik doe meestal op vrijdag de boodschappen. Wat vindt u een fijne dag om boodschappen te doen? Vertel ook waarom u dat vindt.", "我通常在星期五买日用品。您觉得哪天适合买东西？也请说说原因。", "Ik doe graag boodschappen op zaterdag. Ik heb dan tijd.", "我喜欢星期六买日用品。我那时有时间。"],
    ["邻居", "Ik praat elke dag met mijn buren. Hoe vaak praat u met uw buren? Vertel ook wat u van uw buren vindt.", "我每天都和邻居聊天。您多久和邻居聊一次？也请说说您觉得邻居怎么样。", "Ik praat soms met mijn buren. Mijn buren zijn aardig.", "我有时和邻居聊天。我的邻居很友好。"],
    ["学校午餐", "Sem luncht op school. Vertel wat Sem kan eten. Vertel ook wat u van dit eten vindt. Gebruik het plaatje.", "塞姆在学校吃午饭。说说他可以吃什么，以及您觉得这些食物怎么样。请使用图片。", "Hij kan salade eten. Ik vind dat gezond.", "他可以吃沙拉。我觉得这很健康。"],
    ["上班迟到", "Kijk naar het plaatje. Jafar komt te laat op zijn werk. Waarom komt hij te laat? Vertel ook wat hij nu moet doen.", "请看图片。贾法尔上班迟到了。他为什么迟到？也请说说他现在该做什么。", "Hij staat in de file. Hij moet zijn baas bellen.", "他堵车了。他得给老板打电话。"],
    ["刷牙", "Kijk naar het plaatje. Wat doet de vrouw? Vertel ook hoe vaak ze dat doet.", "请看图片。这位女士在做什么？也请说说她多久做一次。", "Zij maakt haar tanden schoon. Zij doet dat twee keer per dag.", "她在刷牙。她每天刷两次。"],
    ["一起做家务", "Dit zijn Megan en Koen. Vertel wat over Megan en Koen. Noem drie dingen. Gebruik het plaatje.", "这是梅根和库恩。说说他们的情况，提到三件事。请使用图片。", "Megan staat op een trap. Zij hangt gordijnen op. Koen helpt haar.", "梅根站在梯子上。她在挂窗帘。库恩帮助她。"],
    ["学校建筑", "U volgt een opleiding. In welk gebouw hebt u liever les? Vertel ook waarom. Kies een van de plaatjes.", "您正在接受培训。您更喜欢在哪栋楼上课？也请说说原因。选择一幅图片。", "Ik heb liever les in het nieuwe gebouw. Het is mooi.", "我更喜欢在新楼里上课。它很漂亮。"],
    ["商店工作", "U zoekt werk in een winkel. In welke winkel werkt u liever? Vertel ook waarom. Kies een van de plaatjes.", "您在找商店里的工作。您更喜欢在哪家店工作？也请说说原因。选择一幅图片。", "Ik werk liever in de winkel met brillen. Ik vind brillen mooi.", "我更喜欢在卖眼镜的店里工作。我觉得眼镜很漂亮。"],
    ["饮料", "Kijk naar de plaatjes. Wat drinkt u liever? Vertel ook wanneer u dit graag drinkt.", "请看图片。您更喜欢喝什么？也请说说您喜欢在什么时候喝。", "Ik drink liever melk. Ik drink melk bij het ontbijt.", "我更喜欢喝牛奶。我早餐时喝牛奶。"],
    ["骑车度假", "U gaat op vakantie met de fiets. Waar fietst u liever? Vertel ook waarom. Kies een van de plaatjes.", "您骑自行车去度假。您更喜欢在哪里骑车？也请说说原因。选择一幅图片。", "Ik fiets liever in de stad. Ik vind de huizen mooi.", "我更喜欢在城里骑车。我觉得这些房子很漂亮。"],
    ["教室物品", "Deze spullen hangen in een leslokaal. Vertel wat voor spullen dat zijn. Vertel ook wat cursisten met de spullen kunnen doen. Gebruik alle plaatjes.", "这些物品挂在教室里。说说它们是什么，以及学生可以用它们做什么。请使用所有图片。", "U kunt op het bord schrijven. U kunt op de kaart landen zien. U kunt op de klok de tijd zien.", "您可以在白板上写字。您可以在地图上看国家。您可以在钟上看时间。"],
    ["理发师工作", "Ricardo werkt als kapper. Kijk naar de plaatjes. Vertel wat Ricardo doet. Vertel iets over alle plaatjes.", "里卡多是一名理发师。请看图片，说说他做什么。每幅图片都要提到。", "Hij wast het haar. Hij knipt het haar. Hij maakt de vloer schoon.", "他洗头发。他剪头发。他打扫地板。"],
    ["洗手", "Ayla gaat haar handen schoonmaken. Kijk naar de plaatjes. Vertel wat Ayla doet. Vertel iets over alle plaatjes.", "艾拉准备洗手。请看图片，说说她做什么。每幅图片都要提到。", "Zij gebruikt zeep. Zij wast haar handen. Zij droogt haar handen af.", "她用洗手液。她洗手。她把手擦干。"],
    ["包和箱子", "Lucie heeft deze spullen gekocht. Vertel welke spullen dat zijn. Vertel ook wat Lucie erin kan doen. Gebruik alle plaatjes.", "露西买了这些东西。说说它们是什么，以及她可以在里面放什么。请使用所有图片。", "Zij kan een laptop in de tas doen. Zij kan geld in het tasje doen. Zij kan kleren in de koffer doen.", "她可以把笔记本电脑放进包里。她可以把钱放进小包里。她可以把衣服放进箱子里。"]
  ],
  [
    ["学习地点", "Ik vind het fijn om in de bibliotheek te leren. Wat vindt u een fijne plek om te leren? Vertel ook iets over die plek.", "我觉得在图书馆学习很好。您觉得哪里适合学习？也请介绍一下那个地方。", "Ik leer graag thuis. Het is daar rustig.", "我喜欢在家学习。那里很安静。"],
    ["重要任务", "Ik werk bij een bakker, dus brood bakken is een belangrijke taak voor mij. Wat is een belangrijke taak van u? Vertel ook wat u van die taak vindt.", "我在面包店工作，所以烤面包是我的一项重要任务。您的一项重要任务是什么？也请说说您对这项任务的看法。", "Mijn taak is koken. Ik vind koken leuk.", "我的任务是做饭。我觉得做饭很有趣。"],
    ["空闲时间", "Ik schilder graag in mijn vrije tijd. Wat doet u graag in uw vrije tijd? Vertel ook waarom u dat graag doet.", "我空闲时喜欢画画。您空闲时喜欢做什么？也请说说您为什么喜欢。", "Ik luister graag naar muziek. Ik vind dat leuk.", "我喜欢听音乐。我觉得这很有趣。"],
    ["季节", "Ik vind de herfst een fijn seizoen. Wat vindt u een fijn seizoen? Vertel ook waarom u dat een fijn seizoen vindt.", "我喜欢秋天这个季节。您喜欢哪个季节？也请说说原因。", "Ik vind de zomer fijn. Het is dan warm.", "我喜欢夏天。那时很暖和。"],
    ["学生学习", "Dit zijn studenten. Vertel wat de studenten doen. Vertel ook waar zij zijn. Gebruik het plaatje.", "这些是学生。说说他们在做什么、在哪里。请使用图片。", "Zij lezen boeken. Zij zijn buiten.", "他们在读书。他们在户外。"],
    ["兽医", "Dit is Marcel. Vertel waar Marcel is. Vertel ook wat zijn beroep is. Gebruik het plaatje.", "这是马塞尔。说说他在哪里，以及他的职业是什么。请使用图片。", "Hij is in een kliniek. Hij is dierenarts.", "他在诊所。他是兽医。"],
    ["包裹损坏", "Marvin heeft een pakketje ontvangen. Vertel wat er is gebeurd. Vertel ook wat Marvin nu kan doen. Gebruik het plaatje.", "马文收到了一个包裹。说说发生了什么，以及他现在可以做什么。请使用图片。", "Het kopje is kapot. Hij kan de winkel bellen.", "杯子坏了。他可以给商店打电话。"],
    ["骑车摔倒", "Dit zijn Santos en zijn opa. Vertel wat over Santos en zijn opa. Noem drie dingen. Gebruik het plaatje.", "这是桑托斯和他的爷爷。说说他们的情况，提到三件事。请使用图片。", "Santos is gevallen. Hij is gewond. Zijn knie doet pijn. Zijn opa helpt hem.", "桑托斯摔倒了。他受伤了。他的膝盖疼。爷爷帮助他。"],
    ["上课方式", "U doet een opleiding in de techniek. Welke soort les vindt u fijner? Vertel ook waarom. Kies een van de plaatjes.", "您正在接受技术培训。您更喜欢哪种课？也请说说原因。选择一幅图片。", "Ik heb liever les in de garage. Ik werk graag met auto's.", "我更喜欢在车库里上课。我喜欢和汽车打交道。"],
    ["理发师任务", "U hebt een baan als kapper. Wat doet u liever? Vertel ook waarom. Kies een van de plaatjes.", "您是一名理发师。您更喜欢做什么？也请说说原因。选择一幅图片。", "Ik was liever het haar. Ik vind dat makkelijk.", "我更喜欢洗头发。我觉得这很容易。"],
    ["食物选择", "Kijk naar de plaatjes. Wat eet u liever? Vertel ook waarom.", "请看图片。您更喜欢吃什么？也请说说原因。", "Ik eet liever salade. Dat is gezond.", "我更喜欢吃沙拉。这很健康。"],
    ["交通工具", "Kijk naar de plaatjes. Hoe reist u vaker? Vertel ook waar u dan naartoe gaat.", "请看图片。您更常用哪种方式出行？也请说说您会去哪里。", "Ik reis vaker met de trein. Ik ga naar mijn werk.", "我更常坐火车。我去上班。"],
    ["学校食物", "Dirk eet dit op school. Vertel wat Dirk eet. Vertel ook wanneer u dit weleens eet. Gebruik alle plaatjes.", "迪尔克在学校吃这些食物。说说他吃什么，以及您有时在什么时候吃这些。请使用所有图片。", "Hij eet brood, koekjes en een banaan. Ik eet dit soms op school.", "他吃面包、饼干和一根香蕉。我有时在学校吃这些。"],
    ["去上班", "Wendy gaat naar haar werk. Vertel wat Wendy doet. Gebruik alle plaatjes.", "温迪去上班。说说她做什么。请使用所有图片。", "Zij fietst naar haar werk. Zij parkeert haar fiets. Zij loopt naar binnen.", "她骑自行车去上班。她停好自行车。她走进去。"],
    ["晚上出门", "Nina, Rachel en Jing gaan een avondje uit. Kijk naar de plaatjes. Vertel wat Nina, Rachel en Jing doen. Vertel iets over alle plaatjes.", "妮娜、蕾切尔和静晚上出门玩。请看图片，说说她们做什么。每幅图片都要提到。", "Zij eten samen. Zij drinken samen. Zij dansen.", "她们一起吃饭。她们一起喝东西。她们跳舞。"],
    ["出门", "Lotte gaat naar buiten. Kijk naar de plaatjes. Vertel wat Lotte doet. Vertel iets over alle plaatjes.", "洛特准备出门。请看图片，说说她做什么。每幅图片都要提到。", "Zij doet haar schoenen aan. Zij opent de deur. Zij werkt buiten op haar laptop.", "她穿上鞋。她打开门。她在户外用笔记本电脑工作。"]
  ],
  [
    ["网课", "Op sommige scholen krijgen de leerlingen online les. Wat vindt u fijn aan online lessen? Vertel ook wat u lastig vindt aan online lessen.", "一些学校的学生上网课。您觉得网课有什么好处？也请说说您觉得网课有什么难处。", "Ik kan thuis leren. Ik vind praten online moeilijk.", "我可以在家学习。我觉得在网上交谈很难。"],
    ["自己开店", "Sinds een jaar heb ik mijn eigen kledingwinkel. Wat vindt u daarvan? Vertel ook waarom u dat vindt.", "我开自己的服装店已经一年了。您觉得怎么样？也请说说原因。", "Ik vind dat leuk. Ik houd van kleren.", "我觉得这很有趣。我喜欢衣服。"],
    ["买日用品", "Ik koop mijn boodschappen in de supermarkt. Waar koopt u uw boodschappen? Vertel ook wat u dan koopt.", "我在超市买日用品。您在哪里购买日用品？也请说说您会买什么。", "Ik koop boodschappen bij Albert Heijn. Ik koop brood en fruit.", "我在 Albert Heijn 买日用品。我买面包和水果。"],
    ["演奏音乐", "Ik maak vaak muziek op mijn gitaar. Maakt u weleens muziek? Vertel ook waarom.", "我经常弹吉他。您有时会演奏音乐吗？也请说说原因。", "Ik maak geen muziek. Ik luister liever naar muziek.", "我不演奏音乐。我更喜欢听音乐。"],
    ["毕业", "Dit is Karin. Vertel wat over Karin. Noem drie dingen. Gebruik het plaatje.", "这是卡琳。说说她的情况，提到三件事。请使用图片。", "Karin heeft een diploma. Zij is klaar met school. Zij is blij.", "卡琳拿到了毕业证书。她毕业了。她很高兴。"],
    ["搬家", "Deze man is aan het verhuizen. Vertel wat er gebeurt. Vertel ook waarom dat gebeurt. Gebruik het plaatje.", "这位男士正在搬家。说说发生了什么，以及为什么会这样。请使用图片。", "De dozen vallen. De man draagt te veel dozen.", "箱子掉下来了。这位男士搬的箱子太多了。"],
    ["玩游戏", "Dit is Kira. Vertel wat over Kira. Noem drie dingen. Gebruik het plaatje.", "这是基拉。说说她的情况，提到三件事。请使用图片。", "Kira speelt dokter. Zij zit op de grond. Zij heeft een beer.", "基拉在玩扮演医生的游戏。她坐在地上。她有一只玩具熊。"],
    ["看电脑", "Dit is Amber. Vertel wat over Amber. Noem drie dingen. Gebruik het plaatje.", "这是安伯。说说她的情况，提到三件事。请使用图片。", "Amber kijkt naar haar laptop. Zij is verbaasd. Zij zit thuis.", "安伯看着笔记本电脑。她很惊讶。她坐在家里。"],
    ["对小组讲话", "U moet iets aan een groep vertellen. Hoe doet u dat liever? Vertel ook waarom. Kies een van de plaatjes.", "您需要向一个小组讲些事情。您更喜欢用哪种方式？也请说说原因。选择一幅图片。", "Ik praat liever met een kleine groep. Ik vind dat makkelijk.", "我更喜欢和一个小组交谈。我觉得这样很容易。"],
    ["换工作", "U wilt een andere baan. Welke baan lijkt u leuker? Vertel ook waarom. Kies een van de plaatjes.", "您想换工作。您觉得哪份工作更有趣？也请说说原因。选择一幅图片。", "Ik werk liever in een bar. Ik praat graag met mensen.", "我更喜欢在酒吧工作。我喜欢和人聊天。"],
    ["汤", "U eet graag soep. Welke soep vindt u lekkerder? Vertel ook waarom. Kies een van de plaatjes.", "您喜欢喝汤。您觉得哪种汤更好喝？也请说说原因。选择一幅图片。", "Ik eet liever tomatensoep. Ik vind tomaten lekker.", "我更喜欢喝番茄汤。我觉得番茄很好吃。"],
    ["住房", "Kijk naar de plaatjes. Waar woont u liever? Vertel ook waarom.", "请看图片。您更喜欢住在哪里？也请说说原因。", "Ik woon liever in een flat. Ik wil geen tuin.", "我更喜欢住在公寓里。我不想要花园。"],
    ["绘画课", "Jim volgt een cursus. Vertel wat Jim doet. Gebruik alle plaatjes.", "吉姆在上一个课程。说说他做什么。请使用所有图片。", "Jim schildert. Hij kijkt naar zijn schilderij. Hij pakt zijn schilderij.", "吉姆在画画。他看着自己的画。他拿起自己的画。"],
    ["完成学业", "Ismaël is bijna klaar met zijn opleiding. Kijk naar de plaatjes. Vertel wat Ismaël doet. Vertel iets over alle plaatjes.", "伊斯梅尔快完成学业了。请看图片，说说他做什么。每幅图片都要提到。", "Hij maakt een examen. Hij krijgt een diploma. Hij viert feest.", "他参加考试。他拿到毕业证书。他庆祝。"],
    ["朋友聚会", "Mohamed is bij zijn vrienden. Kijk naar de plaatjes. Vertel wat Mohamed en zijn vrienden doen. Vertel iets over alle plaatjes.", "穆罕默德在朋友家。请看图片，说说他和朋友们做什么。每幅图片都要提到。", "Zij koken samen. Zij eten samen. Zij spelen een spel.", "他们一起做饭。他们一起吃饭。他们玩游戏。"],
    ["看牙医", "Nikos heeft kiespijn. Kijk naar de plaatjes. Vertel wat Nikos doet. Vertel iets over alle plaatjes.", "尼科斯牙疼。请看图片，说说他做什么。每幅图片都要提到。", "Hij belt de tandarts. Hij wacht. De tandarts helpt hem.", "他给牙医打电话。他等待。牙医为他治疗。"]
  ]
];
const codes = ["DZ66", "N94P", "TKWW"];
const cards = sets.flatMap((rows, examIndex) => rows.map(([topic, question, questionZh, answer, answerZh], questionIndex) => {
  const exam = examIndex + 1;
  const number = questionIndex + 1;
  const prefix = exam + "-" + String(number).padStart(2, "0");
  const imageCount = number >= 13 ? 3 : number >= 9 ? 2 : number >= 5 ? 1 : 0;
  return {
    deckId: "duo-official-" + exam,
    deckName: "DUO 官方 · 练习 " + exam,
    topic, question, questionZh, answer, answerZh,
    questionNumber: number,
    questionType: number <= 4 ? "视频问答" : number <= 8 ? "单图描述" : number <= 12 ? "双图选择" : "三图描述",
    images: Array.from({length:imageCount}, (_,i) => "./images/duo/" + prefix + "-" + (i + 1) + ".jpg"),
    imageNote: "DUO 官方练习原图 · 教育用途",
    ...(number <= 4 ? {sourceVideo:"./video/duo/" + prefix + ".mp4"} : {}),
    sourceUrl: "https://oefenexamensduo.optimumassessment.com/spa/assessment-login/#/" + codes[examIndex],
    sourceTitle: "DUO 官方练习 " + exam + " · 第 " + number + " 题"
  };
}));
const DuoSpeaking = {cards};
if (typeof module !== "undefined" && module.exports) module.exports = DuoSpeaking;
if (typeof window !== "undefined") window.DuoSpeaking = DuoSpeaking;
})();
