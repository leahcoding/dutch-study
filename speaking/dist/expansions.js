(() => {
const groups = {
  transport: {title:"交通方式",note:"met de auto 可表示开车或乘别人的车；步行用 te voet。",items:[
    ["Ik ga met de auto.","我坐汽车去。"],["Ik ga met de trein.","我坐火车去。"],["Ik ga met het vliegtuig.","我坐飞机去。"],["Ik ga met de metro.","我坐地铁去。"],["Ik ga met de taxi.","我坐出租车去。"],["Ik ga met de bus.","我坐公交车去。"],["Ik ga met de fiets.","我骑自行车去。"],["Ik ga te voet.","我步行去。"],["Ik rijd auto.","我自己开车。"]
  ]},
  destinations: {title:"去哪里",note:"回家说 naar huis。",items:[
    ["Ik ga naar school.","我去学校。"],["Ik ga naar mijn werk.","我去上班。"],["Ik ga naar de winkel.","我去商店。"],["Ik ga naar het station.","我去车站。"],["Ik ga naar het park.","我去公园。"],["Ik ga naar huis.","我回家。"]
  ]},
  travel: {title:"旅行目的地",items:[
    ["Ik ga naar China.","我去中国。"],["Ik ga naar Spanje.","我去西班牙。"],["Ik ga naar Italië.","我去意大利。"],["Ik ga naar Frankrijk.","我去法国。"],["Ik ga naar Indonesië.","我去印度尼西亚。"],["Ik ga naar Nederland.","我去荷兰。"]
  ]},
  companions: {title:"和谁一起",items:[
    ["Ik ga met mijn partner.","我和伴侣一起去。"],["Ik ga met mijn familie.","我和家人一起去。"],["Ik ga met mijn vrienden.","我和朋友一起去。"],["Ik ga met mijn moeder.","我和妈妈一起去。"],["Ik ga met mijn zus.","我和姐妹一起去。"]
  ]},
  frequency: {title:"多久一次",note:"één keer 是一次；twee keer 是两次。",items:[
    ["Ik doe dat elke dag.","我每天做。"],["Ik doe dat elke week.","我每周做。"],["Ik doe dat elke maand.","我每月做。"],["Ik doe dat één keer per week.","我每周做一次。"],["Ik doe dat twee keer per week.","我每周做两次。"],["Ik doe dat drie keer per week.","我每周做三次。"]
  ]},
  duration: {title:"已经做了多久",items:[
    ["Ik doe dit al een week.","我已经做了一周。"],["Ik doe dit al een maand.","我已经做了一个月。"],["Ik doe dit al drie maanden.","我已经做了三个月。"],["Ik doe dit al een jaar.","我已经做了一年。"],["Ik doe dit al twee jaar.","我已经做了两年。"]
  ]},
  dayparts: {title:"一天中的时间",items:[
    ["Ik werk in de ochtend.","我上午工作。"],["Ik werk in de middag.","我下午工作。"],["Ik werk in de avond.","我晚上工作。"],["Ik werk overdag.","我白天工作。"],["Ik werk 's nachts.","我夜里工作。"]
  ]},
  weekdays: {title:"星期几",note:"星期前用 op。",items:[
    ["Ik werk op maandag.","我星期一工作。"],["Ik werk op dinsdag.","我星期二工作。"],["Ik werk op woensdag.","我星期三工作。"],["Ik werk op donderdag.","我星期四工作。"],["Ik werk op vrijdag.","我星期五工作。"],["Ik werk op zaterdag.","我星期六工作。"],["Ik werk op zondag.","我星期日工作。"]
  ]},
  studyPlaces: {title:"在哪里学习",items:[
    ["Ik leer thuis.","我在家学习。"],["Ik leer op school.","我在学校学习。"],["Ik leer in de bibliotheek.","我在图书馆学习。"],["Ik leer in mijn kamer.","我在自己的房间学习。"],["Ik leer in het park.","我在公园学习。"]
  ]},
  learning: {title:"学什么",items:[
    ["Ik leer Nederlands.","我学荷兰语。"],["Ik leer Engels.","我学英语。"],["Ik leer lezen.","我学阅读。"],["Ik leer schrijven.","我学写作。"],["Ik leer koken.","我学做饭。"],["Ik leer tekenen.","我学画画。"]
  ]},
  languages: {title:"会说哪些语言",items:[
    ["Ik spreek Chinees.","我说中文。"],["Ik spreek Engels.","我说英语。"],["Ik spreek Nederlands.","我说荷兰语。"],["Ik spreek Frans.","我说法语。"],["Ik spreek Duits.","我说德语。"]
  ]},
  schoolItems: {title:"学习用品",items:[
    ["Ik gebruik een boek.","我用一本书。"],["Ik gebruik een pen.","我用一支笔。"],["Ik gebruik een potlood.","我用一支铅笔。"],["Ik gebruik een schrift.","我用一本练习本。"],["Ik gebruik een laptop.","我用笔记本电脑。"],["Ik gebruik een koptelefoon.","我用耳机。"]
  ]},
  classroom: {title:"学习时做什么",items:[
    ["Ik lees een boek.","我读一本书。"],["Ik schrijf een zin.","我写一个句子。"],["Ik luister naar de docent.","我听老师讲课。"],["Ik praat Nederlands.","我说荷兰语。"],["Ik maak huiswerk.","我做作业。"]
  ]},
  hobbies: {title:"喜欢做什么",items:[
    ["Ik lees graag.","我喜欢读书。"],["Ik kook graag.","我喜欢做饭。"],["Ik fiets graag.","我喜欢骑自行车。"],["Ik zwem graag.","我喜欢游泳。"],["Ik luister graag naar muziek.","我喜欢听音乐。"],["Ik kijk graag naar films.","我喜欢看电影。"]
  ]},
  listening: {title:"听什么",note:"luisteren 后面常用 naar。",items:[
    ["Ik luister naar muziek.","我听音乐。"],["Ik luister naar popmuziek.","我听流行音乐。"],["Ik luister naar klassieke muziek.","我听古典音乐。"],["Ik luister naar de radio.","我听收音机。"],["Ik luister naar het nieuws.","我听新闻。"]
  ]},
  opinions: {title:"表达看法",items:[
    ["Ik vind dat leuk.","我觉得这很有趣。"],["Ik vind dat fijn.","我觉得这很好。"],["Ik vind dat makkelijk.","我觉得这很容易。"],["Ik vind dat moeilijk.","我觉得这很难。"],["Ik vind dat saai.","我觉得这很无聊。"]
  ]},
  reasons: {title:"简单的理由",note:"选择和当前问题有关的一句。",items:[
    ["Het is rustig.","这里很安静。"],["Het is dichtbij.","这里很近。"],["Het is goedkoop.","这很便宜。"],["Dat is gezond.","这很健康。"],["Ik heb dan tijd.","我那时有时间。"],["Ik praat graag met mensen.","我喜欢和人聊天。"]
  ]},
  feelings: {title:"心情和状态",items:[
    ["Ik ben blij.","我很高兴。"],["Ik ben boos.","我很生气。"],["Ik ben moe.","我很累。"],["Ik ben ziek.","我生病了。"],["Ik ben bang.","我很害怕。"]
  ]},
  weather: {title:"天气",items:[
    ["Het is warm.","天气暖和。"],["Het is koud.","天气冷。"],["Het is zonnig.","天气晴朗。"],["Het is bewolkt.","天气多云。"],["Het regent.","下雨了。"],["Het waait.","刮风了。"]
  ]},
  seasons: {title:"四季",items:[
    ["Ik houd van de lente.","我喜欢春天。"],["Ik houd van de zomer.","我喜欢夏天。"],["Ik houd van de herfst.","我喜欢秋天。"],["Ik houd van de winter.","我喜欢冬天。"]
  ]},
  homes: {title:"住在哪里",items:[
    ["Ik woon in een huis.","我住在一栋房子里。"],["Ik woon in een flat.","我住在公寓楼里。"],["Ik woon in een appartement.","我住在一套公寓里。"],["Ik woon in een stad.","我住在城市里。"],["Ik woon in een dorp.","我住在村庄里。"]
  ]},
  rooms: {title:"家里的地方",items:[
    ["Dit is de keuken.","这是厨房。"],["Dit is de woonkamer.","这是客厅。"],["Dit is de slaapkamer.","这是卧室。"],["Dit is de badkamer.","这是浴室。"],["Dit is de wc.","这是厕所。"],["Dit is de tuin.","这是花园。"]
  ]},
  furniture: {title:"家具",items:[
    ["Ik heb een bed.","我有一张床。"],["Ik heb een tafel.","我有一张桌子。"],["Ik heb een stoel.","我有一把椅子。"],["Ik heb een bank.","我有一张沙发。"],["Ik heb een kast.","我有一个柜子。"]
  ]},
  colors: {title:"颜色",items:[
    ["Ik houd van wit.","我喜欢白色。"],["Ik houd van blauw.","我喜欢蓝色。"],["Ik houd van groen.","我喜欢绿色。"],["Ik houd van zwart.","我喜欢黑色。"],["Ik houd van rood.","我喜欢红色。"]
  ]},
  cityPlaces: {title:"城市里有什么",items:[
    ["Er is een winkel.","有一家商店。"],["Er is een park.","有一个公园。"],["Er is een school.","有一所学校。"],["Er is een station.","有一个车站。"],["Er is een museum.","有一家博物馆。"],["Er is een bioscoop.","有一家电影院。"]
  ]},
  family: {title:"家人",items:[
    ["Dit is mijn moeder.","这是我妈妈。"],["Dit is mijn vader.","这是我爸爸。"],["Dit is mijn broer.","这是我的兄弟。"],["Dit is mijn zus.","这是我的姐妹。"],["Dit is mijn partner.","这是我的伴侣。"],["Dit is mijn kind.","这是我的孩子。"]
  ]},
  social: {title:"一起做什么",items:[
    ["Wij eten samen.","我们一起吃饭。"],["Wij drinken koffie.","我们喝咖啡。"],["Wij praten samen.","我们一起聊天。"],["Wij koken samen.","我们一起做饭。"],["Wij wandelen samen.","我们一起散步。"],["Wij spelen een spel.","我们玩一个游戏。"]
  ]},
  pets: {title:"宠物",items:[
    ["Ik heb een kat.","我养了一只猫。"],["Ik heb een hond.","我养了一只狗。"],["Ik heb een vis.","我养了一条鱼。"],["Ik heb een vogel.","我养了一只鸟。"],["Ik heb een konijn.","我养了一只兔子。"]
  ]},
  animalLikes: {title:"不喜欢的动物",items:[
    ["Ik houd niet van katten.","我不喜欢猫。"],["Ik houd niet van honden.","我不喜欢狗。"],["Ik houd niet van muizen.","我不喜欢老鼠。"],["Ik houd niet van spinnen.","我不喜欢蜘蛛。"]
  ]},
  food: {title:"吃什么",items:[
    ["Ik eet brood.","我吃面包。"],["Ik eet rijst.","我吃米饭。"],["Ik eet pasta.","我吃意面。"],["Ik eet salade.","我吃沙拉。"],["Ik eet soep.","我喝汤。"],["Ik eet groente.","我吃蔬菜。"]
  ]},
  fruit: {title:"水果",items:[
    ["Ik eet een appel.","我吃一个苹果。"],["Ik eet een banaan.","我吃一根香蕉。"],["Ik eet een peer.","我吃一个梨。"],["Ik eet een sinaasappel.","我吃一个橙子。"],["Ik eet druiven.","我吃葡萄。"],["Ik eet aardbeien.","我吃草莓。"]
  ]},
  drinks: {title:"喝什么",items:[
    ["Ik drink water.","我喝水。"],["Ik drink thee.","我喝茶。"],["Ik drink koffie.","我喝咖啡。"],["Ik drink melk.","我喝牛奶。"],["Ik drink sap.","我喝果汁。"],["Ik drink bier.","我喝啤酒。"]
  ]},
  mealtimes: {title:"几点吃饭",items:[
    ["Ik eet om acht uur.","我八点吃饭。"],["Ik eet om twaalf uur.","我十二点吃饭。"],["Ik eet om zes uur.","我六点吃饭。"],["Ik eet om zeven uur.","我七点吃饭。"]
  ]},
  cooking: {title:"做什么饭",items:[
    ["Ik kook rijst.","我煮米饭。"],["Ik kook soep.","我煮汤。"],["Ik kook pasta.","我煮意面。"],["Ik kook groente.","我煮蔬菜。"],["Ik kook aardappelen.","我煮土豆。"]
  ]},
  jobs: {title:"职业",note:"说职业时，这些句子不用 een。",items:[
    ["Ik ben leraar.","我是老师。"],["Ik ben verkoper.","我是售货员。"],["Ik ben kapper.","我是理发师。"],["Ik ben schoonmaker.","我是清洁工。"],["Ik ben kok.","我是厨师。"],["Ik ben dierenarts.","我是兽医。"]
  ]},
  workPlaces: {title:"在哪里工作",items:[
    ["Ik werk in een winkel.","我在商店工作。"],["Ik werk op school.","我在学校工作。"],["Ik werk in een restaurant.","我在餐馆工作。"],["Ik werk in een ziekenhuis.","我在医院工作。"],["Ik werk op kantoor.","我在办公室工作。"],["Ik werk thuis.","我在家工作。"]
  ]},
  shopping: {title:"买什么",items:[
    ["Ik koop brood.","我买面包。"],["Ik koop fruit.","我买水果。"],["Ik koop kleren.","我买衣服。"],["Ik koop boeken.","我买书。"],["Ik koop schoenen.","我买鞋。"],["Ik koop bloemen.","我买花。"]
  ]},
  shops: {title:"在哪里买",items:[
    ["Ik koop dit in de supermarkt.","我在超市买这个。"],["Ik koop dit in de winkel.","我在商店买这个。"],["Ik koop dit op de markt.","我在市场买这个。"],["Ik koop dit online.","我在网上买这个。"],["Ik koop dit bij Albert Heijn.","我在 Albert Heijn 买这个。"]
  ]},
  money: {title:"价格",items:[
    ["Het kost vijf euro.","它五欧元。"],["Het kost tien euro.","它十欧元。"],["Het kost twintig euro.","它二十欧元。"],["Het is duur.","它很贵。"],["Het is goedkoop.","它很便宜。"]
  ]},
  devices: {title:"电子设备",items:[
    ["Ik gebruik een telefoon.","我用手机。"],["Ik gebruik een laptop.","我用笔记本电脑。"],["Ik gebruik een computer.","我用电脑。"],["Ik gebruik een tablet.","我用平板电脑。"],["Ik gebruik een koptelefoon.","我用耳机。"]
  ]},
  digital: {title:"用手机或电脑做什么",items:[
    ["Ik lees mijn e-mails.","我看邮件。"],["Ik schrijf een e-mail.","我写一封邮件。"],["Ik bel mijn familie.","我给家人打电话。"],["Ik kijk een film.","我看一部电影。"],["Ik koop iets online.","我在网上买东西。"]
  ]},
  sports: {title:"做什么运动",items:[
    ["Ik fiets.","我骑自行车。"],["Ik zwem.","我游泳。"],["Ik loop hard.","我跑步。"],["Ik doe yoga.","我做瑜伽。"],["Ik speel voetbal.","我踢足球。"],["Ik wandel.","我散步。"]
  ]},
  pain: {title:"哪里疼",items:[
    ["Mijn hoofd doet pijn.","我头疼。"],["Mijn hand doet pijn.","我手疼。"],["Mijn knie doet pijn.","我膝盖疼。"],["Mijn rug doet pijn.","我背疼。"],["Mijn buik doet pijn.","我肚子疼。"],["Mijn kies doet pijn.","我牙疼。"]
  ]},
  healthy: {title:"保持健康",items:[
    ["Ik drink water.","我喝水。"],["Ik eet fruit.","我吃水果。"],["Ik sport.","我运动。"],["Ik slaap goed.","我睡得好。"],["Ik wandel.","我散步。"]
  ]},
  cleaning: {title:"打扫什么",note:"schoonmaken 可以这样用：Ik maak ... schoon。",items:[
    ["Ik maak de vloer schoon.","我打扫地板。"],["Ik maak de wc schoon.","我打扫厕所。"],["Ik maak de ramen schoon.","我擦窗户。"],["Ik maak de keuken schoon.","我打扫厨房。"],["Ik maak de tafel schoon.","我擦桌子。"]
  ]},
  washing: {title:"清洁身体",items:[
    ["Ik was mijn handen.","我洗手。"],["Ik was mijn haar.","我洗头发。"],["Ik was mijn gezicht.","我洗脸。"],["Ik maak mijn tanden schoon.","我刷牙。"],["Ik droog mijn handen af.","我擦干双手。"]
  ]},
  clothes: {title:"穿什么",items:[
    ["Ik draag een jas.","我穿外套。"],["Ik draag een trui.","我穿毛衣。"],["Ik draag een broek.","我穿裤子。"],["Ik draag een shirt.","我穿上衣。"],["Ik draag schoenen.","我穿鞋。"],["Ik draag een jurk.","我穿连衣裙。"]
  ]},
  bags: {title:"包和容器",items:[
    ["Dit is de tas.","这是包。"],["Dit is de koffer.","这是行李箱。"],["Dit is de rugzak.","这是背包。"],["Dit is het tasje.","这是小包。"],["Dit is de doos.","这是箱子。"]
  ]},
  documents: {title:"证件和票",items:[
    ["Ik heb een diploma.","我有毕业证书。"],["Ik heb een rijbewijs.","我有驾照。"],["Ik heb een paspoort.","我有护照。"],["Ik heb een kaartje.","我有一张票。"],["Ik heb een ticket.","我有一张票。"]
  ]},
  celebrations: {title:"庆祝什么",items:[
    ["Ik vier mijn verjaardag.","我庆祝生日。"],["Ik vier Koningsdag.","我过国王节。"],["Ik vier Kerstmis.","我过圣诞节。"],["Ik vier Sinterklaas.","我过圣尼古拉斯节。"]
  ]},
  gifts: {title:"喜欢收到什么",items:[
    ["Ik krijg graag bloemen.","我喜欢收到花。"],["Ik krijg graag boeken.","我喜欢收到书。"],["Ik krijg graag chocolade.","我喜欢收到巧克力。"],["Ik krijg graag een kaart.","我喜欢收到贺卡。"],["Ik krijg graag een cadeau.","我喜欢收到礼物。"]
  ]},
  arts: {title:"艺术和表演",items:[
    ["Ik teken.","我画画。"],["Ik schilder.","我绘画。"],["Ik maak muziek.","我演奏音乐。"],["Ik dans.","我跳舞。"],["Ik zing.","我唱歌。"]
  ]},
  future: {title:"我想做什么",note:"wil 后面还可以加动词原形，例如 leren、werken。",items:[
    ["Ik wil Nederlands leren.","我想学荷兰语。"],["Ik wil naar huis.","我想回家。"],["Ik wil op vakantie.","我想去度假。"],["Ik wil werken.","我想工作。"],["Ik wil mensen leren kennen.","我想认识一些人。"]
  ]},
  problems: {title:"什么坏了",items:[
    ["De auto is kapot.","汽车坏了。"],["De computer is kapot.","电脑坏了。"],["De telefoon is kapot.","手机坏了。"],["Het kopje is kapot.","杯子坏了。"],["De fiets is kapot.","自行车坏了。"]
  ]},
  help: {title:"可以找谁帮忙",note:"kan 后面的 bellen 用原形。",items:[
    ["Ik kan mijn baas bellen.","我可以给老板打电话。"],["Ik kan de winkel bellen.","我可以给商店打电话。"],["Ik kan de huisarts bellen.","我可以给家庭医生打电话。"],["Ik kan de tandarts bellen.","我可以给牙医打电话。"]
  ]},
  carWork: {title:"汽车相关动作",items:[
    ["Ik kijk naar de banden.","我检查轮胎。"],["Ik kijk naar de olie.","我查看机油。"],["Ik maak de auto schoon.","我清洁汽车。"],["Ik bel de garage.","我给修车厂打电话。"]
  ]},
  service: {title:"帮助和服务",items:[
    ["Ik help de mensen.","我帮助人们。"],["Ik geef informatie.","我提供信息。"],["Ik geef eten.","我提供食物。"],["Ik geef drinken.","我提供饮料。"],["Ik kijk naar de kaartjes.","我查看票。"]
  ]},
  routine: {title:"一天的活动",items:[
    ["Ik sta op.","我起床。"],["Ik eet.","我吃饭。"],["Ik ga naar mijn werk.","我去上班。"],["Ik kom thuis.","我回到家。"],["Ik kook.","我做饭。"],["Ik slaap.","我睡觉。"]
  ]}
};

const networkData = typeof module !== "undefined" && module.exports ? require("./network.js") : window.NetworkSpeaking;
Object.assign(groups, networkData.expansionGroups);
groups.simpleActions = {"title": "最省心的日常动作", "note": "打扫用 maakt … schoon；单纯收拾东西和清洁不同。aandoen / uitdoen 用于衣服、灯、电视等，不用于开关门。afspreken 要带 met。加 gaat 或 moet 时，第二个动词用原形放句尾；gaat 表示打算，moet 表示必须。", "items": [["Zij parkeert haar fiets.", "她停好自行车。"], ["Zij parkeert de auto.", "她停车。"], ["Hij maakt zijn kamer schoon.", "他打扫房间。"], ["Zij maakt haar tanden schoon.", "她清洁牙齿／刷牙。"], ["Zij doet haar jas aan.", "她穿上外套。"], ["Hij doet de lamp aan.", "他开灯。"], ["Hij doet zijn schoenen uit.", "他脱鞋。"], ["Zij doet de tv uit.", "她关电视。"], ["Hij gooit oude e-mails weg.", "他删掉旧邮件。"], ["Ik gooi de vuilniszak weg.", "我扔掉垃圾袋。"], ["Zij hangt de kleren op.", "她晾衣服。"], ["Hij pompt zijn band op.", "他给车胎打气。"], ["Zij droogt haar handen af.", "她擦干双手。"], ["Ik spreek met vrienden af.", "我和朋友约见面。"], ["We gaan samen uit.", "我们一起出去玩。"], ["Hij staat om zeven uur op.", "他七点起床。"], ["Hij gaat zijn kamer schoonmaken.", "他打算打扫房间。"], ["Zij gaat haar jas aandoen.", "她打算穿上外套。"], ["Hij moet zijn kamer schoonmaken.", "他必须打扫房间。"]]};
for (const id of ["washing", "netHousework"]) groups[id].audioVersion = "simple-actions-20261114";
const bindings = [
  [["travel","transport"],["度假","假期","旅行","去西班牙","度假交通","图片：旅行","骑车度假"]],
  [["transport","destinations"],["交通","出行","去车站","坐公交车","交通工具","图片：上班","去上班","开车"]],
  [["problems","help"],["图片：汽车坏了","图片：电脑故障","包裹损坏"]],
  [["transport","help"],["迟到","上班迟到","图片：堵车"]],
  [["destinations","routine"],["出门","图片：走路","散步"]],
  [["languages","learning"],["语言","荷兰语","学荷兰语"]],
  [["studyPlaces","duration"],["学习地点","荷兰语课"]],
  [["classroom","schoolItems"],["小学","学校","学习","图片：上课","学生学习","上课方式","网课"]],
  [["schoolItems"],["教室物品"]],
  [["documents","feelings"],["毕业","完成学业"]],
  [["arts","learning"],["绘画课","图片：画作"]],
  [["jobs","workPlaces"],["工作","工作经历","适合的职业","工作选择","图片：职业","换工作"]],
  [["workPlaces","shopping"],["商店工作","图片：卖衣服","自己开店"]],
  [["dayparts","frequency"],["工作休息","工作时间"]],
  [["cleaning","cooking"],["重要任务"]],
  [["washing","jobs"],["理发师工作","理发师任务"]],
  [["pets","jobs"],["兽医"]],
  [["carWork"],["图片：修车"]],
  [["service"],["图片：飞机","图片：警察工作"]],
  [["homes","workPlaces"],["图片：建筑工"]],
  [["opinions","reasons"],["合作","对小组讲话"]],
  [["future","learning"],["技能"]],
  [["shopping","shops"],["购物","买东西","图片：购物","图片：市场","买日用品","买菜时间","二手购物","二手物品"]],
  [["shopping","clothes"],["最近买的东西"]],
  [["shopping","money"],["花钱","开销"]],
  [["bags"],["包和箱子"]],
  [["food","drinks"],["早餐","学校午餐","图片：午餐","学校食物"]],
  [["mealtimes","food"],["晚饭时间"]],
  [["food","opinions"],["食物","食物选择","健康饮食","汤"]],
  [["food","companions"],["一起吃饭","吃饭","图片：餐馆","选择：吃饭","选择：外出吃饭"]],
  [["drinks"],["饮料"]],
  [["fruit"],["水果"]],
  [["cooking"],["做饭"]],
  [["hobbies","frequency"],["空闲时间","爱好","休闲","周末"]],
  [["listening","frequency"],["音乐","收音机","新闻","报纸"]],
  [["listening","arts"],["选择：音乐","选择：音乐会","图片：音乐会","演奏音乐"]],
  [["hobbies","opinions"],["电视","电视节目","图片：看电影","阅读"]],
  [["arts"],["图片：街头表演"]],
  [["devices","digital"],["手机","电脑","看电脑","社交媒体","图片：用电脑工作","图片：邮件"]],
  [["social"],["玩游戏","朋友","朋友来访","朋友聚会","晚上出门"]],
  [["healthy","sports"],["健康"]],
  [["sports","frequency"],["运动","喜欢的运动","不太喜欢的运动","图片：游泳","图片：跑步","图片：健身房","图片：足球比赛"]],
  [["washing"],["刷牙","洗手"]],
  [["pain","help"],["看牙医","骑车摔倒","生病与工作"]],
  [["family","social"],["家庭"]],
  [["social","duration"],["邻居","住处与邻居"]],
  [["cleaning"],["一起做家务","图片：打扫"]],
  [["feelings"],["生气","心情"]],
  [["pets"],["宠物"]],
  [["animalLikes"],["动物"]],
  [["celebrations","gifts"],["生日","礼物","图片：圣尼古拉斯节","图片：国王节"]],
  [["routine","dayparts"],["早晨","明天"]],
  [["weekdays"],["星期"]],
  [["dayparts","frequency"],["时间"]],
  [["hobbies","family"],["童年"]],
  [["documents","transport"],["驾照"]],
  [["homes","rooms"],["住处","住房","房子","居住地","城市还是村庄"]],
  [["furniture","colors"],["家居"]],
  [["homes","duration"],["住在哪座城市"]],
  [["rooms","furniture"],["房间"]],
  [["homes","opinions"],["理想的房子","度假房子"]],
  [["bags","homes"],["搬家"]],
  [["cityPlaces","reasons"],["城市","理想的城市","漂亮的城市","城市与自然","学校建筑"]],
  [["travel","cityPlaces"],["国家","首都","家乡","自己的国家","想住的国家","想去的城市","去过的城市","图片：城市游玩","图片：荷兰度假","图片：阿姆斯特丹","图片：库肯霍夫","海边"]],
  [["weather"],["天气","好天气"]],
  [["seasons","weather"],["季节"]]
];
const topicMap = new Map();
for (const [ids, topics] of bindings) {
  for (const id of ids) if (!groups[id]) throw new Error("Unknown expansion group: " + id);
  for (const topic of topics) {
    if (topicMap.has(topic)) throw new Error("Duplicate expansion topic: " + topic);
    topicMap.set(topic, ids);
  }
}
const fallback = {
  "居住与环境":["homes"],"学习与语言":["classroom"],"工作与职业":["jobs"],
  "购物与消费":["shopping"],"饮食与做饭":["food"],"交通与出行":["transport"],
  "旅行与度假":["travel"],"爱好与休闲":["hobbies"],"健康与运动":["healthy"],"日常生活与社交":["social"]
};
function forCard(card) {
  const ids = [...(card.expansionIds || topicMap.get(card.topic) || fallback[card.category] || [])];
  if (["日常生活与社交", "交通与出行"].includes(card.category)) ids.push("simpleActions");
  return ids.map(id => ({
    id, ...groups[id], audio: "./audio/expansions/" + id + ".mp3"
  }));
}
const DutchExpansions = {groups,forCard,hasSpecificTopic:topic=>topicMap.has(topic)};
if (typeof module !== "undefined" && module.exports) module.exports = DutchExpansions;
if (typeof window !== "undefined") window.DutchExpansions = DutchExpansions;
})();
