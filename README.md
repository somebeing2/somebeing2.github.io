# Kevin Joseph

Static GitHub Pages portfolio for Kevin Joseph. Business analytics and applied AI for BFSI.

Built with plain HTML, CSS, and vanilla JavaScript. No build step, backend, API keys, or CDN runtime dependencies. The full portfolio is rendered directly in `index.html`, so it loads without JavaScript and remains readable to recruiters and crawlers.

## Structure
- `index.html`: metadata, analytics, and the complete static portfolio.
- `style.css`: sharp-dark editorial styles and self-hosted fonts.
- `script.js`: progressive enhancement only (section indicator, copy email, diagram notes, library filter, mobile menu).
- `data/content.json`: structured source of the same facts used on the page.
- `assets/`: certificates, VyaparVoice evidence, architecture diagram, and fonts.
- `Kevin_Joseph_Resume_2026.pdf`: current resume.

Preview locally with `python3 -m http.server 8000` and open `http://localhost:8000`. Run `python3 check.py` and `node --check script.js` before publishing. Bump `?v=` query strings whenever CSS or JS changes.
