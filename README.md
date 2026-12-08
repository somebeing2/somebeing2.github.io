# Kevin Joseph: Working Draft

Static GitHub Pages portfolio for Kevin Joseph, presented as a tactile bound book and bookshelf titled **Kevin Joseph: Working Draft**. Built with plain HTML, CSS, and vanilla JavaScript — no build step, backend, API keys, or CDN runtime dependencies.

## Structure & Editing
All editable portfolio content lives in `data/content.json`. Presentation lives under `css/` (`tokens.css`, `base.css`, `book.css`, `scroll.css`, `components.css`); behavior lives under `js/` (`data.js`, `router.js`, `book.js`, `scroll.js`, `quickview.js`, `search.js`, `theme.js`).

- **Desktop (>1024px):** Tactile bound-folio book view with hash-routed chapters (`#home`, `#preface`, `#work`, `#experience`, `#education`, `#recognition`, `#shelf`), named Previous/Next chapter turning, keyboard arrow navigation, Quick view, and Dark/Light mode.
- **Mobile (≤1024px) & Reduced Motion:** Full vertical reading mode starting with the Cover and Contact hero, followed by a sticky chapter jump bar and all chapters.

Preview locally with `python3 -m http.server 8000` and open `http://localhost:8000`. Run `python3 check.py` and bump `?v=` query strings whenever CSS, JS, or `content.json` changes. See `AGENTS.md` for the full JSON schema and editing rules.
