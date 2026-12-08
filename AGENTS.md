# AGENTS.md

## Purpose
This is Kevin Joseph's static GitHub Pages portfolio, presented as **Kevin Joseph: Working Draft**, a tactile book-and-bookshelf portfolio for data science, business analytics, and applied AI work. It deploys directly from the repository root on `main` with no build step.

## File map
- `index.html`: metadata, analytics (Umami), JSON-LD schema, sticky header, light/dark toggle, legacy anchors, and noscript fallback.
- `data/content.json`: single clean structured JSON content source. All editable portfolio copy lives here.
- `css/tokens.css`: self-hosted fonts (`Instrument Serif`, `Manrope`, `DM Mono`), light paper theme, dark mode, and warm wood bookshelf tokens.
- `css/base.css`, `css/book.css`, `css/scroll.css`, `css/components.css`: modular stylesheets imported by `style.css`.
- `js/data.js`, `js/router.js`, `js/book.js`, `js/scroll.js`, `js/search.js`, `js/quickview.js`, `js/theme.js`: vanilla ES modules. `script.js` is the compatibility entry point.
- `assets/`: certificates (PDF), screenshots, architecture diagram (SVG), icons, and self-hosted fonts.

## Content schema (`data/content.json`)
- `profile`: cover page title, edition, subtitle, role, availability, email, resume URL, social links, and 3 headline stats. Contact and Resume live directly on the Cover (there is no separate Colophon/Contact chapter).
- `preface`: `headline`, `paragraphs`, and 3 spacious `skillGroups` (`Data Science & Applied AI`, `Tools & Engineering`, `Business & Domain`).
- `work`: `intro`, `githubUrl`, `featured` (SQL Studio with structured `metrics` and `blocks`), `projects` (FinSight India, Architect-WASM-IDE, VyaparVoice, AURORA), and `sideProject` (Tenebrae Rest).
- `experience`: `groups` (`Leadership & Community` and `Industry, Research & Fellowships`). Mark only active items with `ongoing: true`; omit redundant `Completed` pills.
- `education`: `degrees` (3 balanced cards) and `certifications` ordered by rigour and selectivity.
- `recognition`: `highlights` (Unstop and Beyond GDP Youth Network side by side) and `competitions` (Nothing Essentials Playground Top 50 Global spotlight + direct visible results ledger).
- `shelf`: `influenced` (6 core volumes rendered as tactile standing books on a wood shelf ledge; excludes `Same as Ever`), `selectedReading` (mixed books and articles), and the full archive (`books`, `articles`, `others`) inside an expandable, filterable Complete Library drawer.

## Design and hard constraints
- Plain HTML, CSS, and vanilla JavaScript only. No frameworks, bundlers, CDN runtime dependencies, APIs, secrets, emojis, em dashes in `index.html`, invented metrics, or testimonials.
- Preserve every factual statement, date, caveat, disclaimer (including VyaparVoice's independent-project Paytm disclaimer), link, analytics ID, structured-data field, and legacy hash anchor.
- Use clean artifact-first project prose; avoid repeating "Kevin built" or "I built" across project cards.
- Keep the light archival paper theme as the default with a standard **Dark** / **Light** toggle in the header.
- Visible Shelf shows titles only — no author names, no personal notes, no course-requirement annotations, and none of the excluded novel titles or `The Day 1 Mentality`.
- Keep source files clean, readable, and editable by future LLMs. Keep one declaration per CSS line in `css/tokens.css`.

## How to ask an AI to edit this site
1. **Change text:** `Edit only data/content.json. Update [exact field] to [exact replacement]. Preserve all other facts, numbers, dates, links, and disclaimers.`
2. **Add a project:** `Edit only data/content.json. Add one entry to work.projects matching the existing schema using only supplied facts, links, tags, and caveats.`
3. **Change the theme:** `Edit only css/tokens.css. Update colour tokens while maintaining WCAG AA contrast in both light and dark modes.`
4. **Edit the Bookshelf:** `Edit only data/content.json under shelf. Add, remove, or reorder supplied titles only; keep author names hidden and never add personal notes or excluded titles.`

Run `python3 check.py` and `node --check script.js js/*.js`, preview locally with `python3 -m http.server 8000`, and bump `?v=` strings whenever CSS, JS, or `content.json` changes. Work on a branch, open a PR, verify desktop and mobile visuals in both Light and Dark modes, and merge to `main`.
