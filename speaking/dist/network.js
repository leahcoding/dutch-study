(function(root){
const data={
  "cards": [
    {
      "key": "afval",
      "part": 1,
      "topic": "倒垃圾",
      "category": "日常生活与社交",
      "question": "Ik breng het afval op maandagavond weg. Wanneer brengt u afval weg? Vertel ook hoe u dat doet.",
      "questionZh": "我周一晚上倒垃圾。您什么时候倒垃圾？也请说说您是怎么做的。",
      "answer": "Ik gooi het afval op dinsdag weg. Ik doe de zak in de container.",
      "answerZh": "我周二倒垃圾。我把袋子放进垃圾箱。",
      "sceneDescription": "男人站在公寓楼道里，手里拎着一个扎紧的垃圾袋。",
      "expansionIds": [
        "netHousework"
      ],
      "questionOrigin": "user-text",
      "deckId": "network",
      "deckName": "网络题库",
      "questionType": "听题问答",
      "sourceTitle": "网络整理练习 · 第 1 部分",
      "sourceNote": "网络整理练习：提问采用您提供的文字。",
      "imageNote": "练习示意图 · 根据您提供的画面描述绘制",
      "images": []
    },
    {
      "key": "apotheek",
      "part": 1,
      "topic": "去药店",
      "category": "健康与运动",
      "question": "Ik haal mijn medicijnen bij de apotheek. Gaat u weleens naar de apotheek? Vertel ook wanneer.",
      "questionZh": "我在药店拿药。您有时去药店吗？也请说说什么时候去。",
      "answer": "Ja, ik ga soms naar de apotheek. Ik ga daarheen als ik ziek ben.",
      "answerZh": "是的，我有时去药店。我生病的时候去那里。",
      "sceneDescription": "女士站在药店柜台前，手里拿着一个小纸袋。",
      "expansionIds": [
        "netHealth",
        "pain"
      ],
      "questionOrigin": "user-text",
      "deckId": "network",
      "deckName": "网络题库",
      "questionType": "听题问答",
      "sourceTitle": "网络整理练习 · 第 1 部分",
      "sourceNote": "网络整理练习：提问采用您提供的文字。",
      "imageNote": "练习示意图 · 根据您提供的画面描述绘制",
      "images": []
    },
    {
      "key": "brood",
      "part": 1,
      "topic": "买面包",
      "category": "购物与消费",
      "question": "Ik koop op zaterdag brood bij de bakker. Waar koopt u meestal brood? Vertel ook waarom.",
      "questionZh": "我周六在面包店买面包。您通常在哪里买面包？也请说说原因。",
      "answer": "Ik koop brood in de supermarkt. Het is goedkoop. De winkel is dichtbij.",
      "answerZh": "我在超市买面包。它很便宜。商店离得近。",
      "sceneDescription": "女士站在一家小面包店里，身后架子上摆满面包。",
      "expansionIds": [
        "shopping",
        "shops"
      ],
      "questionOrigin": "user-text",
      "deckId": "network",
      "deckName": "网络题库",
      "questionType": "听题问答",
      "sourceTitle": "网络整理练习 · 第 1 部分",
      "sourceNote": "网络整理练习：提问采用您提供的文字。",
      "imageNote": "练习示意图 · 根据您提供的画面描述绘制",
      "images": []
    },
    {
      "key": "oefenen",
      "part": 1,
      "topic": "一起练荷兰语",
      "category": "学习与语言",
      "question": "Ik oefen Nederlands met een klasgenoot. Met wie oefent u Nederlands? Vertel ook wat u samen doet.",
      "questionZh": "我和同学一起练荷兰语。您和谁练习荷兰语？也请说说你们一起做什么。",
      "answer": "Ik oefen met mijn vriend. Wij praten Nederlands. Wij kijken samen tv.",
      "answerZh": "我和朋友练习。我们说荷兰语。我们一起看电视。",
      "sceneDescription": "男人在语言学校走廊里拿着一个笔记本。",
      "expansionIds": [
        "classroom",
        "companions"
      ],
      "questionOrigin": "user-text",
      "deckId": "network",
      "deckName": "网络题库",
      "questionType": "听题问答",
      "sourceTitle": "网络整理练习 · 第 1 部分",
      "sourceNote": "网络整理练习：提问采用您提供的文字。",
      "imageNote": "练习示意图 · 根据您提供的画面描述绘制",
      "images": []
    },
    {
      "key": "zelfscan",
      "part": 2,
      "topic": "自助结账",
      "category": "购物与消费",
      "question": "Wat doet de man? Vertel ook wat u van zelfscannen vindt.",
      "questionZh": "男人在做什么？也请说说您觉得自助结账怎么样。",
      "answer": "Hij scant zijn boodschappen. Ik vind dat handig. Ik vind dat snel.",
      "answerZh": "他扫描买的商品。我觉得这很方便。我觉得这很快。",
      "sceneDescription": "男人在超市自助收银机前扫描蔬菜和牛奶。",
      "expansionIds": [
        "netMoney"
      ],
      "questionOrigin": "user-text",
      "deckId": "network",
      "deckName": "网络题库",
      "questionType": "单图题",
      "sourceTitle": "网络整理练习 · 第 2 部分",
      "sourceNote": "网络整理练习：提问采用您提供的文字。",
      "imageNote": "练习示意图 · 根据您提供的画面描述绘制",
      "images": [
        "./images/network/selfscan.svg"
      ]
    },
    {
      "key": "huisarts",
      "part": 2,
      "topic": "医生候诊室",
      "category": "健康与运动",
      "question": "Wat ziet u? Vertel ook waarom Nora daar is.",
      "questionZh": "您看到了什么？也请说说为什么 Nora 在那里。",
      "answer": "Ik zie een vrouw in de wachtkamer. Zij wacht op de dokter. Zij is ziek.",
      "answerZh": "我看见候诊室里有一位女士。她在等医生。她生病了。",
      "sceneDescription": "安静的候诊室，有椅子、前台，Nora 拿着预约卡坐着等。",
      "expansionIds": [
        "netWaiting",
        "netHealth"
      ],
      "questionOrigin": "user-text",
      "deckId": "network",
      "deckName": "网络题库",
      "questionType": "单图题",
      "sourceTitle": "网络整理练习 · 第 2 部分",
      "sourceNote": "网络整理练习：提问采用您提供的文字。",
      "imageNote": "练习示意图 · 根据您提供的画面描述绘制",
      "images": [
        "./images/network/waiting-room.svg"
      ]
    },
    {
      "key": "tablet-koken",
      "part": 2,
      "topic": "看平板做饭",
      "category": "饮食与做饭",
      "question": "Wat doet Lisa? Vertel ook wat u graag kookt.",
      "questionZh": "Lisa 在做什么？也请说说您喜欢做什么菜。",
      "answer": "Lisa kijkt op haar tablet. Zij kookt. Ik kook graag rijst.",
      "answerZh": "Lisa 在看平板。她在做饭。我喜欢煮米饭。",
      "sceneDescription": "Lisa 看着平板上的食谱，流理台上有蔬菜和平底锅。",
      "expansionIds": [
        "cooking",
        "devices"
      ],
      "questionOrigin": "user-text",
      "deckId": "network",
      "deckName": "网络题库",
      "questionType": "单图题",
      "sourceTitle": "网络整理练习 · 第 2 部分",
      "sourceNote": "网络整理练习：提问采用您提供的文字。",
      "imageNote": "练习示意图 · 根据您提供的画面描述绘制",
      "images": [
        "./images/network/tablet-kitchen.svg"
      ]
    },
    {
      "key": "park-afval",
      "part": 2,
      "topic": "公园清理垃圾",
      "category": "日常生活与社交",
      "question": "Dit is Rami. Vertel wat over Rami. Noem drie dingen.",
      "questionZh": "这是 Rami。说说 Rami 的情况，说出三件事。",
      "answer": "Rami werkt in het park. Hij draagt een oranje vest. Hij gooit afval weg.",
      "answerZh": "Rami 在公园工作。他穿着橙色背心。他在扔垃圾。",
      "sceneDescription": "Rami 穿橙色反光背心，拿着夹子和垃圾袋在公园清理垃圾。",
      "expansionIds": [
        "netHousework",
        "cleaning"
      ],
      "questionOrigin": "user-text",
      "deckId": "network",
      "deckName": "网络题库",
      "questionType": "单图题",
      "sourceTitle": "网络整理练习 · 第 2 部分",
      "sourceNote": "网络整理练习：提问采用您提供的文字。",
      "imageNote": "练习示意图 · 根据您提供的画面描述绘制",
      "images": [
        "./images/network/park-cleanup.svg"
      ]
    },
    {
      "key": "regen-tram",
      "part": 2,
      "topic": "冒雨等电车",
      "category": "交通与出行",
      "question": "Vertel wat er op het plaatje gebeurt. Vertel ook waarom hij/zij een paraplu heeft.",
      "questionZh": "说说图上发生了什么。也请说说他／她为什么打伞。",
      "answer": "Hij wacht op de tram. Hij heeft een paraplu. Het regent.",
      "answerZh": "他在等电车。他撑着伞。天在下雨。",
      "sceneDescription": "一个人在电车站打着雨伞等车，天在下雨。",
      "expansionIds": [
        "netWaiting",
        "weather"
      ],
      "questionOrigin": "user-text",
      "deckId": "network",
      "deckName": "网络题库",
      "questionType": "单图题",
      "sourceTitle": "网络整理练习 · 第 2 部分",
      "sourceNote": "网络整理练习：提问采用您提供的文字。",
      "imageNote": "练习示意图 · 根据您提供的画面描述绘制",
      "images": [
        "./images/network/rain-tram.svg"
      ]
    },
    {
      "key": "verjaardag",
      "part": 2,
      "topic": "生日聚会图片",
      "category": "日常生活与社交",
      "question": "Vertel wat er op het plaatje gebeurt. Vertel ook hoe de mensen zich voelen.",
      "questionZh": "说说图上发生了什么。也请说说人们心情如何。",
      "answer": "De mensen vieren een verjaardag. Zij eten taart. Zij zijn blij.",
      "answerZh": "人们在庆祝生日。他们吃蛋糕。他们很高兴。",
      "sceneDescription": "几个人在房间里拿着饮料、吃蛋糕庆祝，满脸笑容。",
      "expansionIds": [
        "celebrations",
        "feelings"
      ],
      "questionOrigin": "user-text",
      "deckId": "network",
      "deckName": "网络题库",
      "questionType": "单图题",
      "sourceTitle": "网络整理练习 · 第 2 部分",
      "sourceNote": "网络整理练习：提问采用您提供的文字。",
      "imageNote": "练习示意图 · 根据您提供的画面描述绘制",
      "images": [
        "./images/network/birthday-party.svg"
      ]
    },
    {
      "key": "markt-drie",
      "part": 2,
      "topic": "集市买菜图片",
      "category": "购物与消费",
      "question": "Vertel wat u op het plaatje ziet. Noem drie dingen.",
      "questionZh": "说说您在图上看到了什么，说出三件事。",
      "answer": "Ik zie mensen op de markt. Zij kopen groente en fruit. Zij betalen.",
      "answerZh": "我看见集市上有人。他们买蔬菜水果。他们付款。",
      "sceneDescription": "露天集市摊位前摆着水果蔬菜，顾客在挑东西付款。",
      "expansionIds": [
        "shopping",
        "netMoney"
      ],
      "questionOrigin": "user-text",
      "deckId": "network",
      "deckName": "网络题库",
      "questionType": "单图题",
      "sourceTitle": "网络整理练习 · 第 2 部分",
      "sourceNote": "网络整理练习：提问采用您提供的文字。",
      "imageNote": "练习示意图 · 根据您提供的画面描述绘制",
      "images": [
        "./images/network/market.svg"
      ]
    },
    {
      "key": "klas-drie",
      "part": 2,
      "topic": "教室上课图片",
      "category": "学习与语言",
      "question": "Vertel wat u op het plaatje ziet. Noem drie dingen.",
      "questionZh": "说说您在图上看到了什么，说出三件事。",
      "answer": "De docent staat bij het bord. De studenten luisteren. Zij schrijven.",
      "answerZh": "老师站在白板旁。学生们在听。他们在写字。",
      "sceneDescription": "老师站在白板前，几个成年学生在桌子前拿笔写字听课。",
      "expansionIds": [
        "classroom",
        "schoolItems"
      ],
      "questionOrigin": "user-text",
      "deckId": "network",
      "deckName": "网络题库",
      "questionType": "单图题",
      "sourceTitle": "网络整理练习 · 第 2 部分",
      "sourceNote": "网络整理练习：提问采用您提供的文字。",
      "imageNote": "练习示意图 · 根据您提供的画面描述绘制",
      "images": [
        "./images/network/classroom.svg"
      ]
    },
    {
      "key": "verhuizen",
      "part": 2,
      "topic": "搬重箱子",
      "category": "居住与环境",
      "question": "Wat doen de mannen? Vertel ook of u weleens bent verhuisd.",
      "questionZh": "这些男人在做什么？也请说说您是否搬过家。",
      "answer": "De mannen dragen dozen. Zij gaan verhuizen. Ik ben ook verhuisd.",
      "answerZh": "这些男人在搬箱子。他们要搬家。我也搬过家。",
      "sceneDescription": "两个男人把沉重的纸箱搬进货车或新房子里。",
      "expansionIds": [
        "netMoving",
        "bags"
      ],
      "questionOrigin": "user-text",
      "deckId": "network",
      "deckName": "网络题库",
      "questionType": "单图题",
      "sourceTitle": "网络整理练习 · 第 2 部分",
      "sourceNote": "网络整理练习：提问采用您提供的文字。",
      "imageNote": "练习示意图 · 根据您提供的画面描述绘制",
      "images": [
        "./images/network/moving.svg"
      ]
    },
    {
      "key": "lekke-band",
      "part": 2,
      "topic": "自行车漏气",
      "category": "交通与出行",
      "question": "Wat is het probleem? Wat kan zij nu het beste doen?",
      "questionZh": "出了什么问题？她现在最好怎么做？",
      "answer": "Haar fietsband is lek. Zij kan de fietsenmaker bellen.",
      "answerZh": "她的自行车胎漏气了。她可以给修车师傅打电话。",
      "sceneDescription": "女士站在路边看着没气的自行车后轮，手里拿着手机。",
      "expansionIds": [
        "problems",
        "help"
      ],
      "questionOrigin": "user-text",
      "deckId": "network",
      "deckName": "网络题库",
      "questionType": "单图题",
      "sourceTitle": "网络整理练习 · 第 2 部分",
      "sourceNote": "网络整理练习：提问采用您提供的文字。",
      "imageNote": "练习示意图 · 根据您提供的画面描述绘制",
      "images": [
        "./images/network/flat-bike.svg"
      ]
    },
    {
      "key": "studieplek",
      "part": 3,
      "topic": "学习地点二选一",
      "category": "学习与语言",
      "question": "U zoekt een plek om te studeren. Waar studeert u liever? Vertel ook waarom.",
      "questionZh": "您在找地方学习。您更喜欢在哪里学习？也请说说原因。",
      "answer": "Ik leer liever in de bibliotheek. Het is daar rustig.",
      "answerZh": "我更喜欢在图书馆学习。那里很安静。",
      "sceneDescription": "图 1：嘈杂的咖啡馆，人们边聊天边用笔记本电脑。图 2：安静的图书馆，桌上有书和电脑。",
      "expansionIds": [
        "studyPlaces",
        "reasons"
      ],
      "questionOrigin": "user-text",
      "deckId": "network",
      "deckName": "网络题库",
      "questionType": "双图选择",
      "sourceTitle": "网络整理练习 · 第 3 部分",
      "sourceNote": "网络整理练习：提问采用您提供的文字。",
      "imageNote": "练习示意图 · 根据您提供的画面描述绘制",
      "images": [
        "./images/network/cafe-study.svg",
        "./images/network/library-study.svg"
      ]
    },
    {
      "key": "winterjas",
      "part": 3,
      "topic": "冬装二选一",
      "category": "购物与消费",
      "question": "U koopt een jas voor de winter. Welke jas koopt u liever? Vertel ook wanneer u die draagt.",
      "questionZh": "您买一件冬天的外套。您更喜欢买哪件？也请说说您什么时候穿它。",
      "answer": "Ik koop liever de warme jas. Ik draag die in de winter. Het is dan koud.",
      "answerZh": "我更喜欢买保暖外套。我冬天穿它。那时天气冷。",
      "sceneDescription": "图 1：衣架上挂着长款保暖厚大衣。图 2：带兜帽的轻薄防雨外套。",
      "expansionIds": [
        "clothes",
        "weather"
      ],
      "questionOrigin": "user-text",
      "deckId": "network",
      "deckName": "网络题库",
      "questionType": "双图选择",
      "sourceTitle": "网络整理练习 · 第 3 部分",
      "sourceNote": "网络整理练习：提问采用您提供的文字。",
      "imageNote": "练习示意图 · 根据您提供的画面描述绘制",
      "images": [
        "./images/network/winter-coat.svg",
        "./images/network/rain-coat.svg"
      ]
    },
    {
      "key": "familie-eten",
      "part": 3,
      "topic": "家庭聚餐二选一",
      "category": "饮食与做饭",
      "question": "U gaat met familie eten. Waar eet u liever? Vertel ook waarom.",
      "questionZh": "您和家人一起吃饭。您更喜欢在哪里吃？也请说说原因。",
      "answer": "Ik eet liever thuis. Het is gezellig. Het is goedkoop.",
      "answerZh": "我更喜欢在家吃。这样很温馨。这样很便宜。",
      "sceneDescription": "图 1：煎饼餐厅里摆满盘子和饮料。图 2：家里餐桌上有汤、米饭和沙拉。",
      "expansionIds": [
        "food",
        "companions"
      ],
      "questionOrigin": "user-text",
      "deckId": "network",
      "deckName": "网络题库",
      "questionType": "双图选择",
      "sourceTitle": "网络整理练习 · 第 3 部分",
      "sourceNote": "网络整理练习：提问采用您提供的文字。",
      "imageNote": "练习示意图 · 根据您提供的画面描述绘制",
      "images": [
        "./images/network/pancake-restaurant.svg",
        "./images/network/home-dinner.svg"
      ]
    },
    {
      "key": "sport-bos",
      "part": 3,
      "topic": "运动方式二选一",
      "category": "健康与运动",
      "question": "Wat doet u liever? Vertel ook waarom.",
      "questionZh": "您更喜欢做什么？也请说说原因。",
      "answer": "Ik wandel liever in het bos. Ik vind de natuur mooi.",
      "answerZh": "我更喜欢在森林散步。我觉得大自然很美。",
      "sceneDescription": "图 1：一个人在绿树成荫的森林小路上散步。图 2：一个人在室内泳池游泳。",
      "expansionIds": [
        "sports",
        "reasons"
      ],
      "questionOrigin": "user-text",
      "deckId": "network",
      "deckName": "网络题库",
      "questionType": "双图选择",
      "sourceTitle": "网络整理练习 · 第 3 部分",
      "sourceNote": "网络整理练习：提问采用您提供的文字。",
      "imageNote": "练习示意图 · 根据您提供的画面描述绘制",
      "images": [
        "./images/network/forest-walk.svg",
        "./images/network/indoor-swim.svg"
      ]
    },
    {
      "key": "nagerecht",
      "part": 3,
      "topic": "甜点二选一",
      "category": "饮食与做饭",
      "question": "Welk nagerecht eet u liever? Vertel ook waarom.",
      "questionZh": "您更喜欢吃哪种甜点？也请说说原因。",
      "answer": "Ik eet liever fruit. Dat is gezond.",
      "answerZh": "我更喜欢吃水果。这很健康。",
      "sceneDescription": "图 1：一碗新鲜水果。图 2：巧克力蛋糕和冰淇淋。",
      "expansionIds": [
        "fruit",
        "healthy"
      ],
      "questionOrigin": "user-text",
      "deckId": "network",
      "deckName": "网络题库",
      "questionType": "双图选择",
      "sourceTitle": "网络整理练习 · 第 3 部分",
      "sourceNote": "网络整理练习：提问采用您提供的文字。",
      "imageNote": "练习示意图 · 根据您提供的画面描述绘制",
      "images": [
        "./images/network/fruit-bowl.svg",
        "./images/network/cake-icecream.svg"
      ]
    },
    {
      "key": "betalen",
      "part": 3,
      "topic": "支付方式二选一",
      "category": "购物与消费",
      "question": "Hoe betaalt u liever in de winkel? Vertel ook waarom.",
      "questionZh": "您在商店里更喜欢怎么付款？也请说说原因。",
      "answer": "Ik betaal liever met mijn pinpas. Dat is makkelijk.",
      "answerZh": "我更喜欢用银行卡付款。这很方便。",
      "sceneDescription": "图 1：在刷卡机上刷卡。图 2：用纸币和硬币付现金。",
      "expansionIds": [
        "netMoney"
      ],
      "questionOrigin": "user-text",
      "deckId": "network",
      "deckName": "网络题库",
      "questionType": "双图选择",
      "sourceTitle": "网络整理练习 · 第 3 部分",
      "sourceNote": "网络整理练习：提问采用您提供的文字。",
      "imageNote": "练习示意图 · 根据您提供的画面描述绘制",
      "images": [
        "./images/network/card-payment.svg",
        "./images/network/cash-payment.svg"
      ]
    },
    {
      "key": "trein-stappen",
      "part": 4,
      "topic": "坐火车三步",
      "category": "交通与出行",
      "question": "Jamal gaat met de trein. Kijk naar de plaatjes. Vertel wat Jamal doet. Gebruik alle plaatjes.",
      "questionZh": "Jamal 坐火车出行。请看图片，说说 Jamal 做什么。每张图都要提到。",
      "answer": "Jamal koopt een kaartje. Hij wacht op de trein. Hij zit in de trein.",
      "answerZh": "Jamal 买一张票。他等火车。他坐在火车里。",
      "sceneDescription": "图 1：在自动售票机买票。图 2：拎着小包在站台等车。图 3：坐在火车靠窗座位上。",
      "expansionIds": [
        "netWaiting",
        "transport"
      ],
      "questionOrigin": "scenario-prompt",
      "deckId": "network",
      "deckName": "网络题库",
      "questionType": "三图叙述",
      "sourceTitle": "网络整理练习 · 第 4 部分",
      "sourceNote": "场景模拟题：提问根据您提供的画面描述编写。",
      "imageNote": "练习示意图 · 根据您提供的画面描述绘制",
      "images": [
        "./images/network/train-ticket.svg",
        "./images/network/train-wait.svg",
        "./images/network/train-seat.svg"
      ]
    },
    {
      "key": "was-stappen",
      "part": 4,
      "topic": "洗衣服三步",
      "category": "日常生活与社交",
      "question": "Anika wast haar kleding. Kijk naar de plaatjes. Vertel wat Anika doet. Gebruik alle plaatjes.",
      "questionZh": "Anika 洗衣服。请看图片，说说 Anika 做什么。每张图都要提到。",
      "answer": "Anika sorteert haar kleren. Zij doet kleren en zeep in de wasmachine. Zij hangt de kleren op.",
      "answerZh": "Anika 把衣服分类。她把衣服和洗衣液放进洗衣机。她把衣服挂起来。",
      "sceneDescription": "图 1：把浅色和深色脏衣服分类。图 2：把洗衣液倒进洗衣机。图 3：把干净衣服挂在晾衣架上。",
      "expansionIds": [
        "netHousework"
      ],
      "questionOrigin": "scenario-prompt",
      "deckId": "network",
      "deckName": "网络题库",
      "questionType": "三图叙述",
      "sourceTitle": "网络整理练习 · 第 4 部分",
      "sourceNote": "场景模拟题：提问根据您提供的画面描述编写。",
      "imageNote": "练习示意图 · 根据您提供的画面描述绘制",
      "images": [
        "./images/network/laundry-sort.svg",
        "./images/network/laundry-wash.svg",
        "./images/network/laundry-hang.svg"
      ]
    },
    {
      "key": "werk-stappen",
      "part": 4,
      "topic": "找工作三步",
      "category": "工作与职业",
      "question": "Pedro zoekt werk. Kijk naar de plaatjes. Vertel wat Pedro doet. Gebruik alle plaatjes.",
      "questionZh": "Pedro 找工作。请看图片，说说 Pedro 做什么。每张图都要提到。",
      "answer": "Pedro zoekt werk op zijn laptop. Hij schrijft zijn cv. Hij praat met de man. Hij geeft de man een hand.",
      "answerZh": "Pedro 用笔记本电脑找工作。他写简历。他和那位男士交谈。他和那位男士握手。",
      "sceneDescription": "图 1：用笔记本电脑看招聘信息。图 2：在书桌前写简历。图 3：面试时和面试官握手。",
      "expansionIds": [
        "netWork"
      ],
      "questionOrigin": "scenario-prompt",
      "deckId": "network",
      "deckName": "网络题库",
      "questionType": "三图叙述",
      "sourceTitle": "网络整理练习 · 第 4 部分",
      "sourceNote": "场景模拟题：提问根据您提供的画面描述编写。",
      "imageNote": "练习示意图 · 根据您提供的画面描述绘制",
      "images": [
        "./images/network/job-search.svg",
        "./images/network/job-cv.svg",
        "./images/network/job-interview.svg"
      ]
    },
    {
      "key": "markt-stappen",
      "part": 4,
      "topic": "买菜做饭三步",
      "category": "饮食与做饭",
      "question": "Hassan gaat naar de markt. Kijk naar de plaatjes. Vertel wat Hassan doet. Gebruik alle plaatjes.",
      "questionZh": "Hassan 去集市。请看图片，说说 Hassan 做什么。每张图都要提到。",
      "answer": "Hassan schrijft een lijstje. Hij koopt groente op de markt. Hij kookt.",
      "answerZh": "Hassan 写一张清单。他在集市买蔬菜。他做饭。",
      "sceneDescription": "图 1：在家写购物清单。图 2：在集市摊位买蔬菜。图 3：在厨房用蔬菜做晚饭。",
      "expansionIds": [
        "shopping",
        "cooking"
      ],
      "questionOrigin": "scenario-prompt",
      "deckId": "network",
      "deckName": "网络题库",
      "questionType": "三图叙述",
      "sourceTitle": "网络整理练习 · 第 4 部分",
      "sourceNote": "场景模拟题：提问根据您提供的画面描述编写。",
      "imageNote": "练习示意图 · 根据您提供的画面描述绘制",
      "images": [
        "./images/network/shopping-list.svg",
        "./images/network/market-vegetables.svg",
        "./images/network/cooking-dinner.svg"
      ]
    },
    {
      "key": "kamer-stappen",
      "part": 4,
      "topic": "整理房间三步",
      "category": "日常生活与社交",
      "question": "Sam ruimt zijn kamer op. Kijk naar de plaatjes. Vertel wat Sam doet. Gebruik alle plaatjes.",
      "questionZh": "Sam 整理房间。请看图片，说说 Sam 做什么。每张图都要提到。",
      "answer": "De kamer is vies. Sam maakt zijn kamer schoon. Hij maakt de vloer schoon. Hij drinkt thee op de bank.",
      "answerZh": "房间很脏。Sam 收拾东西。他打扫地板。他坐在沙发上喝茶。",
      "sceneDescription": "图 1：房间地板上乱七八糟，都是衣服和书。图 2：Sam 把东西放进柜子并用吸尘器吸地。图 3：房间干净整洁，Sam 坐在沙发上休息喝茶。",
      "expansionIds": [
        "netHousework",
        "cleaning"
      ],
      "questionOrigin": "scenario-prompt",
      "deckId": "network",
      "deckName": "网络题库",
      "questionType": "三图叙述",
      "sourceTitle": "网络整理练习 · 第 4 部分",
      "sourceNote": "场景模拟题：提问根据您提供的画面描述编写。",
      "imageNote": "练习示意图 · 根据您提供的画面描述绘制",
      "images": [
        "./images/network/room-mess.svg",
        "./images/network/room-tidy.svg",
        "./images/network/room-rest.svg"
      ]
    },
    {
      "key": "boek-stappen",
      "part": 4,
      "topic": "图书馆借书三步",
      "category": "学习与语言",
      "question": "Nina leent een boek. Kijk naar de plaatjes. Vertel wat Nina doet. Gebruik alle plaatjes.",
      "questionZh": "Nina 借书。请看图片，说说 Nina 做什么。每张图都要提到。",
      "answer": "Nina kiest een boek. Zij leent het boek. Zij leest thuis op de bank.",
      "answerZh": "Nina 选一本书。她借这本书。她在家坐在沙发上看书。",
      "sceneDescription": "图 1：在图书馆书架前挑书。图 2：在机器或柜台借书登记。图 3：坐在家里沙发上看书。",
      "expansionIds": [
        "netLibrary",
        "classroom"
      ],
      "questionOrigin": "scenario-prompt",
      "deckId": "network",
      "deckName": "网络题库",
      "questionType": "三图叙述",
      "sourceTitle": "网络整理练习 · 第 4 部分",
      "sourceNote": "场景模拟题：提问根据您提供的画面描述编写。",
      "imageNote": "练习示意图 · 根据您提供的画面描述绘制",
      "images": [
        "./images/network/book-choose.svg",
        "./images/network/book-borrow.svg",
        "./images/network/book-read.svg"
      ]
    },
    {
      "key": "pakket-stappen",
      "part": 4,
      "topic": "寄包裹三步",
      "category": "日常生活与社交",
      "question": "Yara stuurt een pakketje. Kijk naar de plaatjes. Vertel wat Yara doet. Gebruik alle plaatjes.",
      "questionZh": "Yara 寄包裹。请看图片，说说 Yara 做什么。每张图都要提到。",
      "answer": "Yara doet spullen in een doos. Zij plakt het adres op de doos. Zij brengt de doos naar de winkel. Zij krijgt een bon. Zij gaat naar huis.",
      "answerZh": "Yara 把东西放进箱子。她把地址贴在箱子上。她把箱子拿到商店。她拿到一张收据。她回家。",
      "sceneDescription": "图 1：把东西装进纸箱并贴上地址标签。图 2：把纸箱拿到快递点交给店员。图 3：拿到收据走出店门。",
      "expansionIds": [
        "bags",
        "netMoney"
      ],
      "questionOrigin": "scenario-prompt",
      "deckId": "network",
      "deckName": "网络题库",
      "questionType": "三图叙述",
      "sourceTitle": "网络整理练习 · 第 4 部分",
      "sourceNote": "场景模拟题：提问根据您提供的画面描述编写。",
      "imageNote": "练习示意图 · 根据您提供的画面描述绘制",
      "images": [
        "./images/network/parcel-pack.svg",
        "./images/network/parcel-send.svg",
        "./images/network/parcel-receipt.svg"
      ]
    }
  ],
  "expansionGroups": {
    "netMoney": {
      "title": "结账和付款",
      "items": [
        [
          "Hij scant de boodschappen.",
          "他扫描商品。"
        ],
        [
          "Ik pin.",
          "我刷卡。"
        ],
        [
          "Ik betaal met mijn pinpas.",
          "我用银行卡付款。"
        ],
        [
          "Ik betaal contant.",
          "我付现金。"
        ],
        [
          "Ik krijg een bon.",
          "我拿到一张收据。"
        ]
      ]
    },
    "netHousework": {
      "title": "家务和垃圾",
      "items": [
        [
          "Hij maakt zijn kamer schoon.",
          "他打扫房间。"
        ],
        [
          "Ik gooi de vuilniszak weg.",
          "我扔垃圾袋。"
        ],
        [
          "Zij doet de was in de wasmachine.",
          "她把衣服放进洗衣机。"
        ],
        [
          "Zij hangt de kleren op.",
          "她把衣服挂起来。"
        ]
      ]
    },
    "netWaiting": {
      "title": "等车和买票",
      "note": "等某人或某样东西，用 wachten op。",
      "items": [
        [
          "Zij wacht op de bus.",
          "她等公交车。"
        ],
        [
          "Zij wacht op de trein.",
          "她等火车。"
        ],
        [
          "Zij wacht op de dokter.",
          "她等医生。"
        ],
        [
          "Hij koopt een kaartje bij de automaat.",
          "他在售票机买一张票。"
        ]
      ]
    },
    "netMoving": {
      "title": "搬家和箱子",
      "items": [
        [
          "Zij verhuizen.",
          "他们搬家。"
        ],
        [
          "Hij draagt een doos.",
          "他搬一个箱子。"
        ],
        [
          "Hij tilt een doos op.",
          "他把一个箱子抬起来。"
        ],
        [
          "Ik ben verhuisd.",
          "我搬过家。"
        ]
      ]
    },
    "netWork": {
      "title": "找工作和面试",
      "items": [
        [
          "Hij zoekt werk.",
          "他找工作。"
        ],
        [
          "Hij schrijft zijn cv.",
          "他写简历。"
        ],
        [
          "Hij heeft een gesprek.",
          "他参加一次谈话／面试。"
        ],
        [
          "Hij geeft de man een hand.",
          "他和那位男士握手。"
        ]
      ]
    },
    "netLibrary": {
      "title": "选书和借书",
      "items": [
        [
          "Zij kiest een boek.",
          "她选一本书。"
        ],
        [
          "Zij leent een boek.",
          "她借一本书。"
        ],
        [
          "Zij leest een boek.",
          "她看一本书。"
        ],
        [
          "Zij brengt het boek terug.",
          "她还书。"
        ]
      ]
    },
    "netHealth": {
      "title": "拿药和看病",
      "items": [
        [
          "Ik haal medicijnen bij de apotheek.",
          "我去药店拿药。"
        ],
        [
          "Ik ga naar de huisarts.",
          "我去看家庭医生。"
        ],
        [
          "Ik ben ziek.",
          "我生病了。"
        ],
        [
          "Ik neem mijn medicijnen.",
          "我服药。"
        ]
      ]
    }
  }
};
if(typeof module!=="undefined"&&module.exports)module.exports=data;
if(root)root.NetworkSpeaking=data;
})(typeof window!=="undefined"?window:null);
