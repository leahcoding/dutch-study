# 来福的魔法口语学院：独立新站

本项目是哈利·波特氛围的独立站点，保留原 Flashcards 站点和其登录、网址、提醒。新的站点使用独立本地存储，不自动同步旧站进度。

# 来福 · 荷兰语口语陪练

目标：帮助启动困难的学习者在 2026-11-17 口语考试前持续开口练习。

## 实际行为

- 仅使用 2025 视频题和 2024 DUO 官方题，共 156 张。其他题库仍保留在源码，当前隐藏。
- 以三题暖身开始；每轮结束可继续或暂停。刷新后可以从保留的题目继续。
- 每天最多安排 20 道未练新题和 10 道到期复习。八次学习可以接触完整题库，剩余学习优先用于薄弱题与整套练习。该数量是练习安排，不是通过考试的承诺。
- 按主题穿插练习；新题优先覆盖官方题。整套练习挑选练习次数最少的 DUO 套题。
- 提示依次提供：题目和中文、示范答案的前三个词、完整示范与现有音频。
- 看过提示时不能直接记作独立回答；可遮住提示重新尝试。所有表现记录均为学习者自评，不进行语音识别、发音评分或考试评分。
- “再练”当天到期，并在普通练习中隔题回排；“提示后能说”次日复习；独立回答后按不同日期的成功回忆，安排约 1、3、6 天间隔。这是透明的简单规则，并非经过个性化验证的最优算法。
- 唯有在两个不同日期自评独立说出、且最近一次仍能独立说出的题，才计入“隔天独立说出”的统计。练过、独立说出和隔天说出分别计数。
- 不使用断签惩罚、羞辱、虚构的成绩或过关保证。固定提示语根据练习状态变化，不是在线大模型聊天。
- 日期按 Europe/Amsterdam 计算。进度使用当前浏览器 localStorage 保存，不跨设备同步，不上传录音或情绪状态。

## 提醒

用户明确指定每天阿姆斯特丹时间 08:00 和 19:00。
在 Codex 当前对话创建 heartbeat“**来福陪练荷兰语口语**”，ID `automation-3`，启用至 2026-11-17。
提醒在对话交付，附网页链接；网页自身不宣称可以后台推送，也不把浏览器本地练习记录冒充提醒可读取的数据。

## 研究参考

- Roediger & Karpicke (2006), [Test-enhanced learning](https://pubmed.ncbi.nlm.nih.gov/16507066/)：支持将主动回忆用于学习，而非只反复阅读答案。
- Cepeda et al. (2006), [Distributed practice](https://pubmed.ncbi.nlm.nih.gov/16719566/)：支持分散练习。三题暖身、每日题量及本页具体间隔由产品设计决定，研究不直接验证此页或考试通过率。

## 小猫素材

使用内置 imagegen 生成，透明 PNG，保存于 `dist/images/companion/study-kitten.png`。

生成提示词：

> Use case: stylized-concept. Asset type: transparent mascot illustration for a personal Dutch-speaking study companion web app. Primary request: one extremely cute, gentle little cream-and-ginger kitten, fluffy rounded silhouette, tiny pink nose, expressive kind dark eyes, subtle rosy cheeks, sitting upright with one little paw raised inviting the learner to join it. A small open notebook rests at its feet. Warm tactile illustrated storybook / soft gouache style, clean polished edges, legible as a 160px web mascot, full body in frame, centered with generous transparent padding. Emotion: patient, reassuring, quietly playful, an adult-friendly little companion. True transparent background. No lettering, no logos, no watermark, no additional characters.

## 来福的口语小镇

新增十个可点击地点，每个地点映射到原题库的一个现有主题：花园公园（健康与运动）、花朵市集（购物与消费）、运河小家（居住与环境）、小镇学校（学习与语言）、音乐剧场（爱好与休闲）、小镇车站（交通与出行）、郁金香广场（日常生活与社交）、小镇工作室（工作与职业）、面包咖啡馆（饮食与做饭）、旅行小码头（旅行与度假）。共覆盖 156 张现有开放题卡，每题只归一个地点。

地点里的角色欢迎语是预设情景，题目、音频、官方图片和来源沿用原题卡；用户说出答案后自评，网页不识别语音，也不假称实时理解或批改。每道题在每个阿姆斯特丹本地日期首次完成自评时奖励一条小鱼干，包括需要提示或再练的情况。同一题当天重复练习不重复发放。鱼干、地标进度和题卡复习状态保存在同一个浏览器本地记录，旧进度升级时保留，跨设备不会自动同步。

地图插画使用内置 imagegen 生成并保存到 `dist/images/adventure/laifu-town-map.png`。生成提示词：

> Use case: illustration-story. Asset type: vertical illustrated interactive game map background for an adult's cozy Dutch language practice web app. Create a richly detailed hand-painted bird's-eye picture-book map of a whimsical small Netherlands town, vertical 4:5 composition. Soft gouache and pencil texture, warm cream, sage green, terracotta and pale blue; winding cobblestone paths and a blue canal link a garden park at top left, flower market at top right, townhouses and neighborhood left middle, school and books at right middle, railway/tram station left lower middle, little workplace office right lower middle, cafe and bakery bottom left, a small health clinic bottom center, harbor / holiday boat bottom right, and a music/theatre square in center. Small enough buildings and areas with breathing room around each for overlaid app buttons. Charming mature cozy illustration; subtle Dutch architecture and bicycles, tulips and trees. No characters, no text, no labels, no lettering, no numbers, no symbols, no UI, no borders, no watermark. All buildings and winding path stay comfortably within the frame.


## 魔法版地图与来福插画

使用内置 imagegen。地图：`dist/images/adventure/wizard-school-map.png`。提示词：

> Use case: illustration-story. Asset: vertical illustrated interactive game map background, aspect ratio 4:5. Theme: Harry Potter inspired magical British wizarding school and village at twilight, cozy, wondrous, enchanting, for an adult language learner. A beautiful original hand-painted bird's-eye illustrated magical map with winding paths, candlelit windows, deep midnight blue, plum, antique gold, burgundy, and muted forest green. Arrange distinct landmarks with generous breathing room for app buttons: top left an enchanted greenhouse and grounds, top right magical shopping village, middle left medieval wizard cottages, middle right a grand castle school library, center a cozy theater/dining hall, lower left a magical steam train station, center-lower a lantern-lit square, lower right a stately wizard ministry, bottom left a warm old-world tavern, bottom right a moonlit lake and little dock. A distant towering gothic wizard academy castle crowns the scene, floating candles, twinkling stars, hidden whimsical details. Look like a sophisticated watercolor/gouache fantasy book map, textured, atmospheric and richly detailed, inviting rather than scary. All geography within frame. No characters, no text, no labels, no lettering, no numbers, no UI, no watermark.

来福：`dist/images/companion/study-kitten-magic.png`。原图是来福原有透明小猫图；提示词：

> Edit the supplied cat mascot for a cozy Harry Potter-inspired wizard school language game. Keep the exact same kitten identity, expression, pose, proportions, warm ginger-and-cream fluffy fur, storybook gouache illustration style, raised paw, and open book. Add a small charming burgundy and golden striped knitted scarf around the kitten's neck and a tiny slightly tilted deep burgundy pointed wizard hat, sized so the whole cat and hat remain comfortably inside the image with breathing room. The kitten stays sweet, gentle and clearly recognizable as the same character. True transparent background. No text, no logos, no watermark, no other objects or characters.


## 纯地图入口

魔法版界面只显示可直接点击的地图：不显示写作模式、题库筛选或地图文字。主要建筑的透明点击区域带轻微金光，并有键盘和读屏标签；城堡是图书馆的第二个入口，两者对应同一个学习与语言主题，不增加或复制题目。所选 2024 DUO 及 2025 视频题共 156 道，10 个主题各对应一个地点，后台按主题完整排列。此前隐藏的 96 道旧题和个人卡片仍然不进入本地图。点击建筑后进入该主题的完整原题练习，显示该主题的实际题数并连续出题；可随时暂停或返回地图，重新进入同一地点时继续。需要重练的题标为复习，不增加该主题的总题数。
