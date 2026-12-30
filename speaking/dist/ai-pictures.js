(() => {
const pictures = {
  "105": {
    "imageAlt": "音乐会与电影院",
    "imageNote": "AI 练习示意图 · 按题意绘制，与原视频画面可能不同",
    "aiGenerated": true,
    "images": [
      "./images/generated/card-105-ai-1.jpg",
      "./images/generated/card-105-ai-2.jpg"
    ]
  },
  "106": {
    "imageAlt": "快餐店与餐馆",
    "imageNote": "AI 练习示意图 · 按题意绘制，与原视频画面可能不同",
    "aiGenerated": true,
    "images": [
      "./images/generated/card-106-ai-1.jpg",
      "./images/generated/card-106-ai-2.jpg"
    ]
  },
  "107": {
    "imageAlt": "修车：检查轮胎、机油、清洁汽车",
    "imageNote": "AI 练习示意图 · 按题意绘制，与原视频画面可能不同",
    "aiGenerated": true,
    "images": [
      "./images/generated/card-107-ai-1.jpg",
      "./images/generated/card-107-ai-2.jpg",
      "./images/generated/card-107-ai-3.jpg"
    ]
  },
  "108": {
    "imageAlt": "空乘：查票、帮助乘客、送餐",
    "imageNote": "AI 练习示意图 · 按题意绘制，与原视频画面可能不同",
    "aiGenerated": true,
    "images": [
      "./images/generated/card-108-ai-1.jpg",
      "./images/generated/card-108-ai-2.jpg",
      "./images/generated/card-108-ai-3.jpg"
    ]
  },
  "115": {
    "imageAlt": "电影院看电影",
    "imageNote": "AI 练习示意图 · 按题意绘制，与原视频画面可能不同",
    "aiGenerated": true,
    "image": "./images/generated/card-115-ai.jpg"
  },
  "116": {
    "imageAlt": "剧院音乐会与电子票",
    "imageNote": "AI 练习示意图 · 按题意绘制，与原视频画面可能不同",
    "aiGenerated": true,
    "image": "./images/generated/card-116-ai.jpg"
  },
  "117": {
    "imageAlt": "骑车或步行去车站",
    "imageNote": "AI 练习示意图 · 按题意绘制，与原视频画面可能不同",
    "aiGenerated": true,
    "images": [
      "./images/generated/card-117-ai-1.jpg",
      "./images/generated/card-117-ai-2.jpg"
    ]
  },
  "118": {
    "imageAlt": "坐火车或飞机去西班牙",
    "imageNote": "AI 练习示意图 · 按题意绘制，与原视频画面可能不同",
    "aiGenerated": true,
    "images": [
      "./images/generated/card-118-ai-1.jpg",
      "./images/generated/card-118-ai-2.jpg"
    ]
  },
  "119": {
    "imageAlt": "电脑：购物、邮件、视频交流",
    "imageNote": "AI 练习示意图 · 按题意绘制，与原视频画面可能不同",
    "aiGenerated": true,
    "images": [
      "./images/generated/card-119-ai-1.jpg",
      "./images/generated/card-119-ai-2.jpg",
      "./images/generated/card-119-ai-3.jpg"
    ]
  },
  "120": {
    "imageAlt": "上课：电脑、耳机、书本",
    "imageNote": "AI 练习示意图 · 按题意绘制，与原视频画面可能不同",
    "aiGenerated": true,
    "images": [
      "./images/generated/card-120-ai-1.jpg",
      "./images/generated/card-120-ai-2.jpg",
      "./images/generated/card-120-ai-3.jpg"
    ]
  },
  "127": {
    "imageAlt": "咖啡洒在键盘上",
    "imageNote": "AI 练习示意图 · 按题意绘制，与原视频画面可能不同",
    "aiGenerated": true,
    "image": "./images/generated/card-127-ai.jpg"
  },
  "128": {
    "imageAlt": "删除旧邮件",
    "imageNote": "AI 练习示意图 · 按题意绘制，与原视频画面可能不同",
    "aiGenerated": true,
    "image": "./images/generated/card-128-ai.jpg"
  },
  "129": {
    "imageAlt": "假期睡觉或徒步",
    "imageNote": "AI 练习示意图 · 按题意绘制，与原视频画面可能不同",
    "aiGenerated": true,
    "images": [
      "./images/generated/card-129-ai-1.jpg",
      "./images/generated/card-129-ai-2.jpg"
    ]
  },
  "130": {
    "imageAlt": "度假：火车与飞机",
    "imageNote": "AI 练习示意图 · 按题意绘制，与原视频画面可能不同",
    "aiGenerated": true,
    "images": [
      "./images/generated/card-130-ai-1.jpg",
      "./images/generated/card-130-ai-2.jpg"
    ]
  },
  "131": {
    "imageAlt": "和兄弟去餐馆：入座、吃饭、喝饮料",
    "imageNote": "AI 练习示意图 · 按题意绘制，与原视频画面可能不同",
    "aiGenerated": true,
    "images": [
      "./images/generated/card-131-ai-1.jpg",
      "./images/generated/card-131-ai-2.jpg",
      "./images/generated/card-131-ai-3.jpg"
    ]
  },
  "132": {
    "imageAlt": "街头艺人：音乐、舞蹈、绘画",
    "imageNote": "AI 练习示意图 · 按题意绘制，与原视频画面可能不同",
    "aiGenerated": true,
    "images": [
      "./images/generated/card-132-ai-1.jpg",
      "./images/generated/card-132-ai-2.jpg",
      "./images/generated/card-132-ai-3.jpg"
    ]
  },
  "139": {
    "imageAlt": "圣尼古拉斯节送礼物",
    "imageNote": "AI 练习示意图 · 按题意绘制，与原视频画面可能不同",
    "aiGenerated": true,
    "image": "./images/generated/card-139-ai.jpg"
  },
  "140": {
    "imageAlt": "国王节穿橙色、买卖旧物",
    "imageNote": "AI 练习示意图 · 按题意绘制，与原视频画面可能不同",
    "aiGenerated": true,
    "image": "./images/generated/card-140-ai.jpg"
  },
  "141": {
    "imageAlt": "城市与村庄",
    "imageNote": "AI 练习示意图 · 按题意绘制，与原视频画面可能不同",
    "aiGenerated": true,
    "images": [
      "./images/generated/card-141-ai-1.jpg",
      "./images/generated/card-141-ai-2.jpg"
    ]
  },
  "142": {
    "imageAlt": "公寓与带花园的房子",
    "imageNote": "AI 练习示意图 · 按题意绘制，与原视频画面可能不同",
    "aiGenerated": true,
    "images": [
      "./images/generated/card-142-ai-1.jpg",
      "./images/generated/card-142-ai-2.jpg"
    ]
  },
  "143": {
    "imageAlt": "城市游玩：逛店、购物、露台喝咖啡",
    "imageNote": "AI 练习示意图 · 按题意绘制，与原视频画面可能不同",
    "aiGenerated": true,
    "images": [
      "./images/generated/card-143-ai-1.jpg",
      "./images/generated/card-143-ai-2.jpg",
      "./images/generated/card-143-ai-3.jpg"
    ]
  },
  "144": {
    "imageAlt": "荷兰度假：骑车、散步、水边休息",
    "imageNote": "AI 练习示意图 · 按题意绘制，与原视频画面可能不同",
    "aiGenerated": true,
    "images": [
      "./images/generated/card-144-ai-1.jpg",
      "./images/generated/card-144-ai-2.jpg",
      "./images/generated/card-144-ai-3.jpg"
    ]
  },
  "151": {
    "imageAlt": "梦想中的别墅",
    "imageNote": "AI 练习示意图 · 按题意绘制，与原视频画面可能不同",
    "aiGenerated": true,
    "image": "./images/generated/card-151-ai.jpg"
  },
  "152": {
    "imageAlt": "六个房间的房屋剖面图",
    "imageNote": "AI 练习示意图 · 按题意绘制，与原视频画面可能不同",
    "aiGenerated": true,
    "image": "./images/generated/card-152-ai.jpg"
  },
  "153": {
    "imageAlt": "教师与商店工作人员",
    "imageNote": "AI 练习示意图 · 按题意绘制，与原视频画面可能不同",
    "aiGenerated": true,
    "images": [
      "./images/generated/card-153-ai-1.jpg",
      "./images/generated/card-153-ai-2.jpg"
    ]
  },
  "154": {
    "imageAlt": "行政工作与护理工作",
    "imageNote": "AI 练习示意图 · 按题意绘制，与原视频画面可能不同",
    "aiGenerated": true,
    "images": [
      "./images/generated/card-154-ai-1.jpg",
      "./images/generated/card-154-ai-2.jpg"
    ]
  },
  "155": {
    "imageAlt": "午餐：面包、咖啡、电脑",
    "imageNote": "AI 练习示意图 · 按题意绘制，与原视频画面可能不同",
    "aiGenerated": true,
    "images": [
      "./images/generated/card-155-ai-1.jpg",
      "./images/generated/card-155-ai-2.jpg",
      "./images/generated/card-155-ai-3.jpg"
    ]
  },
  "156": {
    "imageAlt": "购物：水果、蔬菜、饼干",
    "imageNote": "AI 练习示意图 · 按题意绘制，与原视频画面可能不同",
    "aiGenerated": true,
    "images": [
      "./images/generated/card-156-ai-1.jpg",
      "./images/generated/card-156-ai-2.jpg",
      "./images/generated/card-156-ai-3.jpg"
    ]
  },
  "163": {
    "imageAlt": "游泳",
    "imageNote": "AI 练习示意图 · 按题意绘制，与原视频画面可能不同",
    "aiGenerated": true,
    "image": "./images/generated/card-163-ai.jpg"
  },
  "164": {
    "imageAlt": "独自跑步",
    "imageNote": "AI 练习示意图 · 按题意绘制，与原视频画面可能不同",
    "aiGenerated": true,
    "image": "./images/generated/card-164-ai.jpg"
  },
  "165": {
    "imageAlt": "两幅画：花卉与风景",
    "imageNote": "AI 练习示意图 · 按题意绘制，与原视频画面可能不同",
    "aiGenerated": true,
    "images": [
      "./images/generated/card-165-ai-1.jpg",
      "./images/generated/card-165-ai-2.jpg"
    ]
  },
  "166": {
    "imageAlt": "甘草糖与苹果派",
    "imageNote": "AI 练习示意图 · 按题意绘制，与原视频画面可能不同",
    "aiGenerated": true,
    "images": [
      "./images/generated/card-166-ai-1.jpg",
      "./images/generated/card-166-ai-2.jpg"
    ]
  },
  "167": {
    "imageAlt": "建筑工作：搬砖、砌墙、修屋顶",
    "imageNote": "AI 练习示意图 · 按题意绘制，与原视频画面可能不同",
    "aiGenerated": true,
    "images": [
      "./images/generated/card-167-ai-1.jpg",
      "./images/generated/card-167-ai-2.jpg",
      "./images/generated/card-167-ai-3.jpg"
    ]
  },
  "168": {
    "imageAlt": "打扫：地板、厕所、窗户",
    "imageNote": "AI 练习示意图 · 按题意绘制，与原视频画面可能不同",
    "aiGenerated": true,
    "images": [
      "./images/generated/card-168-ai-1.jpg",
      "./images/generated/card-168-ai-2.jpg",
      "./images/generated/card-168-ai-3.jpg"
    ]
  },
  "175": {
    "imageAlt": "背着背包去旅行",
    "imageNote": "AI 练习示意图 · 按题意绘制，与原视频画面可能不同",
    "aiGenerated": true,
    "image": "./images/generated/card-175-ai.jpg"
  },
  "176": {
    "imageAlt": "伦敦旅行拍照",
    "imageNote": "AI 练习示意图 · 按题意绘制，与原视频画面可能不同",
    "aiGenerated": true,
    "image": "./images/generated/card-176-ai.jpg"
  },
  "177": {
    "imageAlt": "运动选择：骑车与游泳",
    "imageNote": "AI 练习示意图 · 按题意绘制，与原视频画面可能不同",
    "aiGenerated": true,
    "images": [
      "./images/generated/card-177-ai-1.jpg",
      "./images/generated/card-177-ai-2.jpg"
    ]
  },
  "178": {
    "imageAlt": "运动选择：足球与网球",
    "imageNote": "AI 练习示意图 · 按题意绘制，与原视频画面可能不同",
    "aiGenerated": true,
    "images": [
      "./images/generated/card-178-ai-1.jpg",
      "./images/generated/card-178-ai-2.jpg"
    ]
  },
  "179": {
    "imageAlt": "阿姆斯特丹：自行车、船、老房子",
    "imageNote": "AI 练习示意图 · 按题意绘制，与原视频画面可能不同",
    "aiGenerated": true,
    "images": [
      "./images/generated/card-179-ai-1.jpg",
      "./images/generated/card-179-ai-2.jpg",
      "./images/generated/card-179-ai-3.jpg"
    ]
  },
  "180": {
    "imageAlt": "库肯霍夫：花、风车、木鞋",
    "imageNote": "AI 练习示意图 · 按题意绘制，与原视频画面可能不同",
    "aiGenerated": true,
    "images": [
      "./images/generated/card-180-ai-1.jpg",
      "./images/generated/card-180-ai-2.jpg",
      "./images/generated/card-180-ai-3.jpg"
    ]
  },
  "187": {
    "imageAlt": "餐馆吃芝士意面",
    "imageNote": "AI 练习示意图 · 按题意绘制，与原视频画面可能不同",
    "aiGenerated": true,
    "image": "./images/generated/card-187-ai.jpg"
  },
  "188": {
    "imageAlt": "和女儿在市场买水果",
    "imageNote": "AI 练习示意图 · 按题意绘制，与原视频画面可能不同",
    "aiGenerated": true,
    "image": "./images/generated/card-188-ai.jpg"
  },
  "189": {
    "imageAlt": "笔记本电脑与台式电脑",
    "imageNote": "AI 练习示意图 · 按题意绘制，与原视频画面可能不同",
    "aiGenerated": true,
    "images": [
      "./images/generated/card-189-ai-1.jpg",
      "./images/generated/card-189-ai-2.jpg"
    ]
  },
  "190": {
    "imageAlt": "社交媒体看照片与发消息",
    "imageNote": "AI 练习示意图 · 按题意绘制，与原视频画面可能不同",
    "aiGenerated": true,
    "images": [
      "./images/generated/card-190-ai-1.jpg",
      "./images/generated/card-190-ai-2.jpg"
    ]
  },
  "191": {
    "imageAlt": "健身房：跑步机、健身车、洗澡",
    "imageNote": "AI 练习示意图 · 按题意绘制，与原视频画面可能不同",
    "aiGenerated": true,
    "images": [
      "./images/generated/card-191-ai-1.jpg",
      "./images/generated/card-191-ai-2.jpg",
      "./images/generated/card-191-ai-3.jpg"
    ]
  },
  "192": {
    "imageAlt": "在家看足球、喝啤酒、穿橙色",
    "imageNote": "AI 练习示意图 · 按题意绘制，与原视频画面可能不同",
    "aiGenerated": true,
    "images": [
      "./images/generated/card-192-ai-1.jpg",
      "./images/generated/card-192-ai-2.jpg",
      "./images/generated/card-192-ai-3.jpg"
    ]
  },
  "199": {
    "imageAlt": "肉店屠夫右手拿刀",
    "imageNote": "AI 练习示意图 · 按题意绘制，与原视频画面可能不同",
    "aiGenerated": true,
    "image": "./images/generated/card-199-ai.jpg"
  },
  "200": {
    "imageAlt": "在城市商店卖衣服",
    "imageNote": "AI 练习示意图 · 按题意绘制，与原视频画面可能不同",
    "aiGenerated": true,
    "image": "./images/generated/card-200-ai.jpg"
  },
  "201": {
    "imageAlt": "超市购物与网上买日用品",
    "imageNote": "AI 练习示意图 · 按题意绘制，与原视频画面可能不同",
    "aiGenerated": true,
    "images": [
      "./images/generated/card-201-ai-1.jpg",
      "./images/generated/card-201-ai-2.jpg"
    ]
  },
  "202": {
    "imageAlt": "咖啡与橙汁",
    "imageNote": "AI 练习示意图 · 按题意绘制，与原视频画面可能不同",
    "aiGenerated": true,
    "images": [
      "./images/generated/card-202-ai-1.jpg",
      "./images/generated/card-202-ai-2.jpg"
    ]
  },
  "203": {
    "imageAlt": "警察：测速、开罚单、办公室工作",
    "imageNote": "AI 练习示意图 · 按题意绘制，与原视频画面可能不同",
    "aiGenerated": true,
    "images": [
      "./images/generated/card-203-ai-1.jpg",
      "./images/generated/card-203-ai-2.jpg",
      "./images/generated/card-203-ai-3.jpg"
    ]
  },
  "204": {
    "imageAlt": "堵车时喝茶、看镜子、看手机",
    "imageNote": "AI 练习示意图 · 按题意绘制，与原视频画面可能不同",
    "aiGenerated": true,
    "images": [
      "./images/generated/card-204-ai-1.jpg",
      "./images/generated/card-204-ai-2.jpg",
      "./images/generated/card-204-ai-3.jpg"
    ]
  }
};
if (typeof module !== "undefined" && module.exports) module.exports = pictures;
if (typeof window !== "undefined") window.DutchAIPictures = pictures;
})();
