# AGENTS.md: how to edit this site safely

This is a plain static portfolio: `index.html`, `style.css`, `script.js`, and a few images in `assets/`. No build step, no frameworks, no package manager. GitHub Pages serves the repository root, so whatever is on `main` is the live site.

## Rules that keep the site intact

1. **Change text inside existing tags.** Do not restructure sections, rename classes, or reorder blocks unless the task is explicitly a redesign.
2. **Keep every class name.** CSS targets them. If you remove a class from the HTML, its styles become dead code; if you rename one, the element loses its styling.
3. **Keep every link destination.** Do not invent URLs. If a new link is needed, ask the owner for the exact URL first.
4. **Do not add frameworks, bundlers, trackers, or cookie banners.** One small Umami analytics script is already present in `<head>`; leave it alone.
5. **Do not reintroduce a theme toggle.** The design is dark only. There is no light mode to switch to.
6. **Do not use em dashes (—) in new copy.** Use commas, colons, or full stops.
7. **Match the tone.** First person, plain sentences, specific numbers, no hype words such as "passionate", "revolutionary", or "game-changing".
8. **Keep the disclaimers.** The SQL Studio "proof of concept" line, the VyaparVoice "independent solo project" line, and the "projection, not realised savings" wording are deliberate and must stay.
9. **Bump the cache-busting version** in `index.html` whenever `style.css` or `script.js` changes:
   `style.css?v=YYYYMMDDx` and `script.js?v=YYYYMMDDx` (for example `v=20261205a`). Without this, visitors keep the old file.
10. **Run the checker before finishing:** `python3 check.py`. Fix anything it reports.

## Where things live

The HTML is organised by numbered section comments. Jump to the comment, edit inside it, stop at the next one.

| Marker in `index.html` | What it contains | Styles in `style.css` |
| --- | --- | --- |
| `<!-- SECTION: hero -->` | Name, headline, intro, buttons, proof numbers | Hero, proof strip |
| `<!-- SECTION: work -->` | Featured SQL Studio case study, four project cards | Case study, project cards |
| `<!-- SECTION: experience -->` | Timeline of roles and leadership | Experience timeline |
| `<!-- SECTION: education -->` | Degrees and professional learning | Education |
| `<!-- SECTION: about -->` | About text, skills, interests | About |
| `<!-- SECTION: recognition -->` | Rankings, competitions, awards | Recognition |
| `<!-- SECTION: contact -->` | Contact copy, buttons, social links | Contact |
| Footer | Copyright line and back-to-top | Footer |

Inside `style.css` the same order applies, numbered 1 to 16:

1. Tokens (colours, fonts, spacing)
2. Base and typography
3. Layout helpers
4. Header and navigation
5. Hero and proof strip
6. Section headings
7. Featured case study
8. Project cards and their illustrations
9. Experience timeline
10. Education
11. About
12. Recognition
13. Contact and footer
14. Motion
15. Responsive breakpoints (1024px, 860px, 480px)

## Common edits

**Change wording:** edit the text between the tags in `index.html`. Leave the tags alone.

**Change a colour:** edit the token in `:root` at the top of `style.css`, not individual rules. `--ink` is the main text colour, `--muted` is secondary text, `--accent` is the pale blue highlight, `--black` and `--surface` are the backgrounds, `--line` and `--line-strong` are the hairlines.

**Add a project card:** copy an existing `<article class="project-card">` block inside `<!-- SECTION: work -->` and edit its text. Keep `project-graphic` empty of new markup or reuse one of the existing illustrations.

**Add a timeline entry:** copy a `<div class="timeline-item">` block inside `<!-- SECTION: experience -->`. Keep the three parts: date, marker, body.

**Add a link:** add an `<a>` inside the relevant paragraph or button row, with `target="_blank" rel="noopener noreferrer"` for external URLs.

## Checking your work

`python3 check.py` verifies tag balance, duplicate IDs, internal anchors, local files, image alt text, and cache-busting versions. It exits non-zero when something is wrong. Preview locally with `python3 -m http.server` and open `http://localhost:8000`.
