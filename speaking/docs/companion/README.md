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
