# Kevin Joseph: Working Draft

Static GitHub Pages portfolio for Kevin Joseph, presented as a book experience titled **Kevin Joseph: Working Draft**. The site uses plain HTML, CSS and vanilla JavaScript with no build step, backend, API keys or CDN runtime dependencies.

## Editing
All editable portfolio content lives in `data/content.json`. Presentation lives in the split files under `css/`; behavior lives in the split files under `js/`. Edit only the named file, preserve factual text and limitations, bump cache-busting `?v=` values on CSS or JS changes, then run `python3 check.py`.

Preview locally with `python3 -m http.server 8000` and open `http://localhost:8000`. Desktop widths use book mode with hash-routed pages. Widths at 1024px and below, or reduced-motion preferences, use the same content as one vertical scroll. Quick view and night reading are available in the header.

## Content and design rules
The portfolio preserves existing metrics, dates, links, organisation names, disclaimers and limitations. It uses self-hosted Instrument Serif, Manrope and DM Mono fonts in `assets/fonts`. The light paper theme is the default; night reading is an optional manual and system theme. Long details use native `<details>` panels. The original Umami analytics, structured data, canonical, social tags and favicons remain in `index.html`.

See `AGENTS.md` for the complete file map, schema, hard constraints, and copy-paste prompts for future AI edits. The site deploys from `main` through GitHub Pages; make changes on a branch, verify desktop and mobile layouts, then merge after review.
