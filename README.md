# AM&Son website

Plain HTML, CSS and JavaScript. No build step: upload these files to the repo and GitHub Pages serves them.

- **Add a product or service:** copy `product-template.html` to a new page, then add one entry to `assets/products.js`. The home page and the "Next" links update by themselves.
- **AMSON downloads, active users and App Store rating:** first lines of `assets/site.js`.
- **Logo files:** `assets/logo` (SVG and PNG).
- `privacy.html` and `terms.html` (AMSON) are unchanged. The App Store listing links to them, so keep them.
- `deadroom-privacy.html` and `deadroom-terms.html` (Dead Room) are exactly as supplied. They link to each other by name, so keep the names.

## Turning consulting back on

Risk management and training are switched off, but all of their code is still here.

1. In `assets/products.js`, delete the two lines marked "OFF FOR NOW" and "end of the part that is off". The two cards return to the home page.
2. In `consulting.html`, delete the same two marked lines, plus the `refresh` and `robots` lines near the top and the "Go to AM&Son" line. The page works again.
3. Change the wording back if you like: the menu ("Products & services"), the home page heading ("Products and services"), and the contact line ("Ask about the app, a risk on your mind, or training for your team.").
