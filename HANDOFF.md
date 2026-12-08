# Kevin Joseph: Working Draft — WIP Handoff

## Current state

This branch contains the current in-progress redesign of Kevin Joseph's static GitHub Pages portfolio. The intended experience is a readable, authoritative portfolio presented as a bound working-draft book with a physical bookshelf section. The redesign keeps the portfolio content in a single structured JSON source so future edits can be made without rewriting the page shell.

The main redesign pass is complete at the source level. The project includes the revised cover with direct Resume and Email actions, Preface, selected Work, Experience and Leadership, Education and Credentials, Recognition and Competitions, Bookshelf, Light/Dark mode, mobile scroll mode, desktop folio mode, quick view, legacy hash routing, and a filterable Complete Library drawer.

## Unfinished or follow-up items

This is intentionally a WIP branch and has not been merged into `main`. The current state still needs final human review before production release. In particular, review the rendered portfolio at desktop and mobile widths in both Light and Dark modes, check all project copy and links against the source facts, verify the full bookshelf list, and inspect the GitHub Pages deployment after any eventual merge.

The repository has static validation through `check.py` and JavaScript syntax validation through `node --check`. These should be run again after any future edits. No production deployment is made by this handoff branch.

## Design concept

The design uses an archival paper and bound-folio metaphor rather than a dashboard. Desktop presents one chapter at a time inside a tactile paper folio with running heads, chapter numbering, page-edge shadows, and named Previous/Next chapter navigation. Mobile and reduced-motion displays use the same content in a vertical reading layout with a sticky chapter menu.

The Bookshelf chapter places the books that influenced Kevin most first, renders them as varied cloth-spine volumes on a wooden ledge, follows with mixed Selected Reading cards for books and articles, and keeps the complete archive inside an expandable filterable drawer. Light mode is the default; the header provides a clear Dark/Light toggle.

## File structure

The root contains `index.html` as the metadata, analytics, navigation, and rendering shell; `style.css` as the stylesheet entry point; `script.js` as the compatibility JavaScript entry point; `data/content.json` as the editable portfolio content source; `check.py` as the static validation script; and `LICENSE`, `robots.txt`, and `sitemap.xml` as repository and site configuration files.

The `css/` directory contains `tokens.css` for fonts, colours, spacing, and theme tokens; `base.css` for reset, typography, navigation, buttons, and accessibility; `book.css` for the desktop folio; `scroll.css` for mobile and reduced-motion layout; and `components.css` for the content cards, bookshelf, library drawer, and quick view.

The `js/` directory contains `data.js` for the JSON loader and shared view renderers; `router.js` for current and legacy hash routes; `book.js` for desktop rendering and chapter navigation; `scroll.js` for mobile rendering; `search.js` for local structured-content search; `quickview.js` for the recruiter snapshot; and `theme.js` for navigation and Light/Dark mode.

The `assets/` directory contains self-hosted fonts, certificate PDFs, VyaparVoice evidence images and architecture diagram. The repository root also contains the resume PDF, favicon files, and social preview image.

## Dependencies and build steps

There is no package manager, framework, bundler, backend, or runtime API dependency. The site is plain HTML, CSS, and browser JavaScript and deploys directly from the repository root on GitHub Pages.

For a local preview, run:

```sh
python3 -m http.server 8000
```

Then open `http://127.0.0.1:8000/`. For validation, run:

```sh
python3 check.py
node --check script.js js/*.js
git diff --check
```

The site uses the self-hosted fonts in `assets/fonts/`. Umami analytics remains configured in `index.html`; it is the only external runtime script. When CSS, JavaScript, or content JSON changes, update the cache-busting query strings in `index.html`, `style.css`, and the JSON fetch in `js/data.js`.
