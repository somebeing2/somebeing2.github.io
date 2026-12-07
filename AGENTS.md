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
`content.json` contains `profile`, `sections` (`preface`, `work`, `experience`, `education`, `recognition`, `contact`), `chapters` with `number`, `id`, `title`, `summary`, and verbatim `html`, `contactEmail`, and `shelf`. The Shelf has `selectedEdition`, `influenced`, `books`, `articles`, and `others`; book entries are `[title, author]` arrays and article entries are title strings. All current Shelf entries are finished reading, the visible Shelf does not show author names, and the interface must not add personal notes. Example: `{ "number": "02", "id": "finsight-project", "title": "FinSight India", "summary": "Agentic financial research assistant", "html": "<article>...</article>" }`.

The `experience` section is grouped into **Leadership and community** and **Industry, research and fellowships**. The `recognition` section groups Unstop into one card, keeps Beyond GDP beside it, and presents the competition record with an expandable **View selected competition results** panel. There is no Errata page or limitations section; preserve the individual project limitations inside their existing project details.

## Design and hard constraints
Use plain HTML, CSS and vanilla JavaScript only. Do not add frameworks, bundlers, CDN dependencies, APIs, secrets, emojis, em dashes, invented metrics, testimonials or visible placeholder content. Preserve every factual statement, number, date, caveat, disclaimer, link, analytics identifier, structured-data field and legacy anchor. Use Instrument Serif, Manrope and DM Mono from `assets/fonts`. Keep the paper theme light by default with night reading available manually. Keep source files compact and keep one declaration per CSS line. Use `<details>` for long detail panels and preserve keyboard access, focus states, semantic headings, alt text and the skip link. Do not add the excluded novel titles, the DTT course requirement note, The Day 1 Mentality, personal reading notes, or invented reading commentary to the Shelf.

Use consistent third person such as **Kevin built** for authored project work. Do not switch between first and third person. Use neutral factual wording for institutional responsibilities where ownership is not the point. The chapter wrapper already renders the page title, so do not add a second visible section heading or project-card title inside a chapter body; keep only the short summary paragraph. Contact action buttons should hug their labels instead of stretching to the grid row height. Body copy stays sans-serif and is capped near 72 characters per line, while cards and grids may use the full chapter width. Prefer natural card heights over stretching short cards to match the tallest card. Do not add decorative section symbols such as `§` or a standalone shelf letter. The visible Shelf shows titles only, with no authors or personal notes. The selected edition uses numbered cards; the influenced list and expanded edition remain plain lists. A small supplied **Fun project** link to Tenebrae appears on the cover and in the preface; do not invent a description for it.

## How to ask an AI to edit this site
1. **Change text:** `Edit only data/content.json. Change [exact field] to [exact replacement]. Preserve all other text, numbers, dates, links, caveats and disclaimers. Return the full file.`
2. **Add a project:** `Edit only data/content.json. Add one chapter using the existing schema. Use only the supplied factual copy, links, tags and limitations. Return the full file.`
3. **Change the theme:** `Edit only css/tokens.css. Change the named colour or spacing tokens while preserving WCAG AA contrast, font declarations, one declaration per line and all existing token names. Return the full file.`
4. **Edit the Shelf:** `Edit only data/content.json. Add, remove or reorder only supplied finished-reading titles in the shelf fields. Do not add personal notes, course requirements, excluded titles, The Day 1 Mentality, or invented authors. Preserve the selectedEdition, influenced, books, articles and others schema. Return the full file.`
5. **Edit recognition or experience:** `Edit only the relevant section in data/content.json. Preserve the grouped card structure, existing numbers, dates, institution names, links and caveats. Do not add a new claim or split the Unstop items back into separate cards. Return the full file.`

Run `python3 check.py` and preview with `python3 -m http.server 8000`. Bump every `?v=` string whenever a CSS or JS file changes. Work on a branch, open a pull request, and merge to `main` only after the static checks and a desktop/mobile visual review pass.
