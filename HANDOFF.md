# Kevin Joseph portfolio handoff

The site is a static sharp-dark editorial portfolio. All recruiter-facing copy lives in `index.html`. `data/content.json` remains the structured fact source and should stay aligned with the page.

JavaScript is progressive enhancement only. The page must remain complete with JS disabled.

Preview with `python3 -m http.server 8000`. Validate with `python3 check.py` and `node --check script.js`.
