# KNM · English & Türkçe

## 直接打开网页 · Open the websites

**[▶ 打开「荷兰语 A2 口语练习」](https://leahcoding.github.io/dutch-study/speaking/)**

点击上面的链接即可在浏览器练习，无需下载文件，也无需登录 GitHub。网页提供“口语自选题库”和“练一套 DUO”两种方式。

KNM 学习网页：[English](https://leahcoding.github.io/dutch-study/?lang=en) · [Türkçe](https://leahcoding.github.io/dutch-study/?lang=tr)

A separate English/Turkish edition of the personal KNM study website. Dutch questions and lesson text stay in Dutch. Use the language switch for English or Turkish explanations.

- 523 question cards from 17 source videos, grouped into eight topics.
- 105 lesson groups, with 998 paired Dutch/translation keyword entries across the groups.
- 455 short study notes and a directory of 39 source videos.
- Answers start covered. Translation visibility has its own switch. Correct options are not highlighted.
- Original question numbers, option order, question types and video timestamps are preserved. Some source videos include classroom open-answer, matching or fill-in exercises; these are labelled as classroom practice.
- Your place and language choice are saved only in the current browser.

The Chinese edition is a separate project and is not modified by this copy.

## Dutch speaking practice · 荷兰语口语

The [荷兰语 A2 口语练习](speaking/README.md) is included in `speaking/`. It provides 183 active questions across DUO official practice, Ad Appel 2025 videos and a supplementary practice deck, with local question/answer audio, pictures, videos, related expressions and a review list.

Open <https://leahcoding.github.io/dutch-study/speaking/> to practice. For local setup, see [speaking/README.md](speaking/README.md). Run its checks with `npm run test:speaking`.

## Open the website

This standalone repository is prepared for GitHub Pages. Once published, visitors can open the website directly without downloading files or signing in to GitHub or ChatGPT.

Expected address after Pages is enabled:

- English: https://leahcoding.github.io/dutch-study/?lang=en
- Türkçe: https://leahcoding.github.io/dutch-study/?lang=tr

The single `index.html` includes both languages, scripts, styles and images. Video playback and reference links need an internet connection.

## Publish with GitHub Pages

In this repository, open **Settings → Pages**. Select **Deploy from a branch**, then **main** and **/(root)**, and save. Use the published URL shown by GitHub once the deployment succeeds. `.nojekyll` keeps the built page unchanged.

## Build and check

Python 3 is sufficient for the build and content checks. The browser test uses Playwright.

```sh
python3 scripts/build.py
python3 scripts/check.py
npm install
npx playwright install chromium
npm run test:browser
```

The build checks complete EN/TR coverage, original question identities and option counts, answer letters, and all paired keyword inventories. `index.html` is the portable output; `dist/index.html` is the same page used for hosting.

## Files

- `src/data/content.json`: Dutch content, question identities, topic assignments, original numbers and sources.
- `src/locales/part-*.jsonl`: complete English and Turkish explanations, translations and study notes.
- `src/ui.json`: interface copy in English and Turkish.
- `src/app.js`, `src/index.html`, `src/style.css`: the static application.
- `assets/`: the province map from the original study project.

## Sources and scope

This copy carries over the original study page’s selection against the KNM objectives effective July 2025, last reviewed for content on **18 November 2026**. Translation does not mean that time-sensitive facts have been freshly checked. Dated references, source timestamps and textbook page references stay with the material.

- [Official KNM objectives](https://zoek.officielebekendmakingen.nl/stcrt-2024-15802.html)
- [DUO official practice](https://www.inburgeren.nl/examen-doen/oefenen.jsp)
- MarianNt2 source videos, linked from each card.
- Condensed notes from the user-supplied TaalCompleet KNM book and Welkom in Nederland, third revised edition (2015).

Full books, raw subtitles, private account data and credentials are not included. These are personal study summaries, not an official DUO question bank. No general reuse licence for third-party source material is implied.

## Türkçe

Bu, kişisel KNM çalışma sitesinin ayrı İngilizce/Türkçe sürümüdür. Hollandaca soru ve metinler korunur; açıklama dilini üstteki menüden seçebilirsiniz. Yanıtlar başta kapalıdır. Kaldığınız yer yalnızca kullandığınız tarayıcıya kaydedilir. Çince sürüm ayrı kalır.

`index.html` dosyasını indirip doğrudan tarayıcıda açabilirsiniz. Videoları ve kaynak bağlantılarını açmak için internet gerekir. Yeniden oluşturmak için `python3 scripts/build.py`, içerik kontrolü için `python3 scripts/check.py` komutlarını kullanın.
