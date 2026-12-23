# AGENTS.md

## Purpose
This is Kevin Joseph's static GitHub Pages portfolio. It presents business analytics and applied AI work for BFSI as a sharp-dark editorial site. It deploys directly from the repository root on `main` with no build step.

## File map
- `index.html`: metadata, Umami analytics, JSON-LD, and the full static portfolio. Content must remain readable with JavaScript disabled.
- `style.css`: sharp-dark editorial styles and self-hosted fonts (`Instrument Serif`, `Manrope`, `DM Mono`).
- `script.js`: progressive enhancement only. Do not move core content into JavaScript rendering.
- `data/content.json`: structured fact source. Keep facts, dates, caveats, links, and disclaimers aligned with `index.html`.
- `assets/`: certificates (PDF), VyaparVoice screenshots and architecture diagram, and self-hosted fonts.

## Hard constraints
- Plain HTML, CSS, and vanilla JavaScript only. No frameworks, bundlers, CDN runtime dependencies, APIs, secrets, emojis, em dashes in `index.html`, invented metrics, testimonials, or profile photos.
- Do not use the phrase "Working Draft" in titles, metadata, headings, or copy.
- Lead with shipped systems and applied work. Keep Unstop rankings and competition tallies in Recognition.
- Preserve every factual statement, date, caveat, disclaimer (including VyaparVoice's independent-project Paytm disclaimer), link, analytics ID, structured-data field, and legacy hash anchor.
- Keep the sharp-dark editorial theme. No generic neon gradients.
- Visible Shelf shows titles only. No author names on the visible shelf.
- Keep source files clean and readable.

## How to ask an AI to edit this site
1. **Change text:** `Update the matching copy in index.html and data/content.json. Preserve all other facts, numbers, dates, links, and disclaimers.`
2. **Add a project:** `Add one static project article in index.html and a matching entry in data/content.json using only supplied facts, links, tags, and caveats.`
3. **Change the theme:** `Edit only style.css colour tokens while maintaining WCAG AA contrast on the dark canvas.`

Run `python3 check.py` and `node --check script.js`, preview locally with `python3 -m http.server 8000`, and bump `?v=` strings whenever CSS or JS changes. Work on a branch, open a PR, and verify desktop and mobile visuals before merging to `main`.
