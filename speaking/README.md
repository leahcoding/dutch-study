# 荷兰语 A2 口语练习

**[▶ 打开中文版](https://leahcoding.github.io/dutch-study/speaking/?lang=zh) · [▶ Open the English version](https://leahcoding.github.io/dutch-study/speaking/?lang=en)**

访客点击上面的链接，就能在手机或电脑浏览器里练习。无需下载文件，也无需登录 GitHub。

页面顶部的语言菜单可切换中文和 English。183 道当前练习题的释义、答案释义、同类表达和健康速查均提供英文，荷兰语原题与音频相同。语言切换保留当前题目和复习标记，菜单选择会记在当前浏览器里。

Use the language menu at the top to switch between Chinese and English. The English version includes the interface, translations of all 183 active questions and example answers, related expressions and the health reference. Dutch questions and audio are the same in both versions. Progress and review marks are kept when switching languages.

## 怎么练习

1. 选择“口语自选题库”或“练一套 DUO”。
2. 点击“播放荷兰语问题”，先自己试着回答。
3. 点击“点一下看问题和答案”，核对示范，再听答案。
4. 需要复习的题可以加入“再学”，掌握后移出。

当前展示 183 题：DUO 官方练习 48 题、Ad Appel 2025 视频练习 108 题、网络整理练习 27 题。页面还提供中文释义、图片与视频、同类表达和健康主题速查。

练习进度保存在当前浏览器的本地存储中，每位访客独立使用。

## 本地运行与验证

在 `speaking/` 目录运行：

```sh
python3 -m http.server 8000 --directory dist
```

在浏览器打开 <http://localhost:8000>。

安装支持 `node:test` 的 Node.js 后运行：

```sh
node --test tests/*.test.cjs
```

或在仓库根目录运行 `npm run test:speaking`。网页没有编译步骤。

## 文件

- `index.html`：GitHub Pages 的口语入口。
- `dist/`：完整静态网页，包括 JavaScript、样式、图片、音频和视频。
- `tests/`：自动化测试。
- `sources/`：题目导入记录、练习插图提示词和音频核对数据。
- `scripts/`：已有内容整理与资源生成脚本，浏览网页无需运行。
- `docs/`：开发记录。
- `.openai/hosting.json`：原有 Sites 托管配置。

题目来源链接及 AI 练习示意图说明保留在网页中。第三方练习素材的权利属于原权利人；本仓库不另行授予其使用许可。
