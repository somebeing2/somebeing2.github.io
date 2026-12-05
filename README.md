# somebeing2.github.io

Personal portfolio of Kevin Joseph: business analytics, data science, and applied AI. A static site with no build step, published by GitHub Pages from the `main` branch at https://somebeing2.github.io/.

## Files

| File | Purpose |
| --- | --- |
| `index.html` | The whole site: every section, in order, marked with `<!-- SECTION: name -->` comments |
| `style.css` | All styling, numbered sections 1 to 16, design tokens in `:root` at the top |
| `script.js` | Mobile menu and scroll reveal only |
| `assets/` | Resume PDF, certificate, VyaparVoice screenshots and architecture diagram |
| `AGENTS.md` | Rules and a content map for AI assistants editing the site |
| `check.py` | Pre-publish checks: tag balance, ids, anchors, local files, alt text |
| `og-image.png`, `favicon.*`, `sitemap.xml`, `robots.txt` | Social preview, icons, search engine files |

## Editing

1. Edit text between existing tags in `index.html`. Keep class names and links as they are.
2. If you change `style.css` or `script.js`, bump the version in the `?v=` query strings in `index.html` so browsers fetch the new file.
3. Run `python3 check.py` and fix anything it reports.
4. Preview with `python3 -m http.server` at http://localhost:8000.
5. Commit and push to `main`. GitHub Pages deploys in about a minute.

## Design

Refined editorial dark theme: near-black paper, warm off-white serif headlines (Instrument Serif), Manrope body text, and monospaced labels (DM Mono). Hairline rules instead of cards with shadows, one pale blue accent used sparingly, dark only, no theme toggle. All colours live in `:root`, so changing the palette means changing a handful of values.

Content is the source of truth: figures, dates, and disclaimers on the page are deliberate and should not be rounded, exaggerated, or removed.

## Recognition

Competition record: 21 top-3 finishes and 57 finalist positions across competitions, including IIM Calcutta, IIM Udaipur, XLRI, FMS Delhi, SPJIMR, and IIT Kharagpur.
