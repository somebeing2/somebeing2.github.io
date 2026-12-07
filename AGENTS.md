# AGENTS.md

## Purpose
This is Kevin Joseph's static GitHub Pages portfolio, presented as **Kevin Joseph: Working Draft**, a book-like interface for applied AI, analytics, business and data work. It deploys from the repository root with no build step.

## File map
- `index.html`: metadata, analytics, shell, legacy anchors and noscript fallback.
- `data/content.json`: single editable content source. HTML fragments preserve the existing factual copy verbatim.
- `css/tokens.css`: self-hosted fonts, colours, spacing and motion tokens.
- `css/base.css`, `book.css`, `scroll.css`, `components.css`: small presentation modules. `style.css` is the compatibility import entry point.
- `js/data.js`, `router.js`, `book.js`, `scroll.js`, `search.js`, `quickview.js`, `theme.js`: vanilla modules. `script.js` is the compatibility entry point.
- `assets/`: existing PDFs, screenshots, diagram, icons and self-hosted fonts.

## Content schema
`content.json` contains `profile`, `sections` (`preface`, `work`, `experience`, `education`, `recognition`, `contact`), `chapters` with `number`, `id`, `title`, `summary`, and verbatim `html`, `contactEmail`, `errata`, and `shelf`. The Shelf has `status`, `selectedEdition`, `influenced`, `books`, `articles`, and `others`; book entries are `[title, author]` arrays and article entries are title strings. All current Shelf entries are finished reading, and the interface must not add personal notes. Example: `{ "number": "02", "id": "finsight-project", "title": "FinSight India", "summary": "Agentic financial research assistant", "html": "<article>...</article>" }`.

## Design and hard constraints
Use plain HTML, CSS and vanilla JavaScript only. Do not add frameworks, bundlers, CDN dependencies, APIs, secrets, emojis, em dashes, invented metrics, testimonials or visible placeholder content. Preserve every factual statement, number, date, caveat, disclaimer, link, analytics identifier, structured-data field and legacy anchor. Use Instrument Serif, Manrope and DM Mono from `assets/fonts`. Keep the paper theme light by default with night reading available manually. Keep source files compact and keep one declaration per CSS line. Use `<details>` for long detail panels and preserve keyboard access, focus states, semantic headings, alt text and the skip link. Do not add the excluded novel titles, the DTT course requirement note, The Day 1 Mentality, personal reading notes, or invented reading commentary to the Shelf.

## How to ask an AI to edit this site
1. **Change text:** `Edit only data/content.json. Change [exact field] to [exact replacement]. Preserve all other text, numbers, dates, links, caveats and disclaimers. Return the full file.`
2. **Add a project:** `Edit only data/content.json. Add one chapter using the existing schema. Use only the supplied factual copy, links, tags and limitations. Return the full file.`
3. **Change the theme:** `Edit only css/tokens.css. Change the named colour or spacing tokens while preserving WCAG AA contrast, font declarations, one declaration per line and all existing token names. Return the full file.`

4. **Edit the Shelf:** `Edit only data/content.json. Add, remove or reorder only supplied finished-reading titles in the shelf fields. Do not add personal notes, course requirements, excluded titles, The Day 1 Mentality, or invented authors. Preserve the selectedEdition, influenced, books, articles and others schema. Return the full file.`

Run `python3 check.py` and preview with `python3 -m http.server 8000`. Bump every `?v=` string whenever a CSS or JS file changes. Do not merge to `main`.
