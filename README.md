# Dutch study

## 直接打开网页 · Open the websites

**[▶ 中文口语练习](https://leahcoding.github.io/dutch-study/speaking/?lang=zh) · [▶ English speaking practice](https://leahcoding.github.io/dutch-study/speaking/?lang=en)**

点击上面的链接即可在浏览器练习，无需下载文件，也无需登录 GitHub。网页提供“口语自选题库”和“练一套 DUO”两种方式，可在页面顶部切换中文和 English。

Study websites published with GitHub Pages. Open the links directly; no download, GitHub account or ChatGPT account is needed.

## KNM · English & Türkçe

- [Open in English](https://leahcoding.github.io/dutch-study/knm/?lang=en)
- [Türkçe aç](https://leahcoding.github.io/dutch-study/knm/?lang=tr)
- [KNM source and instructions](knm/README.md)

The `knm/` folder contains 523 question cards, 105 lesson groups and 455 study notes. Dutch text is paired with English or Turkish explanations. Answers start covered. The original root website link forwards to KNM and keeps the language and question link.

## Dutch speaking practice · 荷兰语口语

The [荷兰语 A2 口语练习](speaking/README.md) is included in `speaking/`. It provides 183 active questions across DUO official practice, Ad Appel 2025 videos and a supplementary practice deck, with local question/answer audio, pictures, videos, related expressions and a review list.

- [Open speaking practice in English](https://leahcoding.github.io/dutch-study/speaking/?lang=en)
- [打开中文版](https://leahcoding.github.io/dutch-study/speaking/?lang=zh)
- [Speaking source and instructions](speaking/README.md)

## Repository structure

- `knm/`: KNM webpage, source, translations, assets, build scripts and tests.
- `speaking/`: the separate Dutch speaking practice website and its media.
- `index.html`: forwards older root links to KNM.
- `.nojekyll`: keeps GitHub Pages serving the static files directly.

## Build and check

From the repository root:

```sh
npm run build
npm test
npm run test:browser
npm run test:speaking
```

The KNM build and content checks need Python 3. Browser checks use Playwright. See each module's README for its requirements.

## GitHub Pages

Keep **Settings → Pages → Deploy from a branch → main → /(root)** selected. Both `/knm/` and `/speaking/` are served from this publishing source.

