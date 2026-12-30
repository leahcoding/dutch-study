# Dutch study

Study websites published with GitHub Pages. Open the links below directly; no download or ChatGPT account is needed.

## KNM · English & Türkçe

- [Open in English](https://leahcoding.github.io/dutch-study/knm/?lang=en)
- [Türkçe aç](https://leahcoding.github.io/dutch-study/knm/?lang=tr)
- [KNM source and instructions](knm/README.md)

The `knm/` folder contains 523 question cards, 105 lesson groups and 455 study notes. Dutch text is paired with English or Turkish explanations. Answers start covered. The original root website link forwards to KNM and keeps the language and question link.

## Dutch speaking practice · 荷兰语口语

The [来福魔法口语学院](speaking/README.md) is included in `speaking/`, with its complete static webpage, 252 question cards, local question/answer audio, pictures, videos and tests.

- [Open speaking practice](https://leahcoding.github.io/dutch-study/speaking/)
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

