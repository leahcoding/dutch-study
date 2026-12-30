# Ad Appel A2 Speaking Practice Plan

**Goal:** Expand the private speaking-card page with simple topical practice based on Ad Appel's seven A2 PDFs and links to all nine current-format videos.

**Architecture:** Keep the existing static page and Fenna audio. Add seven 12-card practice decks with short original prompts/answers, a deck and topic filter, and a compact official-source link list.

**Global constraints:** Preserve the existing owner-only site and all current cards. Keep answers simple, bilingual, and playable without recording. Label adapted cards as practice prompts rather than verbatim source text.

## Tasks

1. Add tests for 96 total cards, the seven 12-card practice decks, required bilingual fields, and selecting/filtering cards by deck and topic.
2. Add the practice data, filters, and official source links for seven PDFs and nine current-format videos; keep the existing twelve cards intact.
3. Generate Fenna audio, run the full test suite, package the exact source, and publish the private Site.
