# dev-portfolio

Personal portfolio for **Satya Yallavula** — a fast, fully static site (no build step) hosted on GitHub Pages.

**Live:** https://satyasai1916.github.io/dev-portfolio/

## Tech
- Plain HTML, CSS, and vanilla JavaScript — no frameworks, no build.
- Light + neon dark mode (respects system preference, remembers your choice).
- Fully responsive (mobile → large screens).

## Files
| File | Purpose |
|------|---------|
| `index.html` | Page structure and sections |
| `styles.css` | All styling, theming, responsive layout |
| `script.js` | Theme toggle, mobile menu, rendering, scroll animations |
| `data.js` | **Your content** — edit this to update projects, experience, skills, blogs |
| `assets/` | Images (profile photo) |
| `.nojekyll` | Tells GitHub Pages to serve files as-is |

## Update your content
Edit `data.js` and refresh. No build or install needed.

## Run locally
Just open `index.html` in a browser, or serve the folder:
```bash
python -m http.server 8080
```
Then visit http://localhost:8080

## Deploy (GitHub Pages)
1. Push to the `main` branch of `satyasai1916/dev-portfolio`.
2. Repo → **Settings → Pages** → Source: **Deploy from a branch** → Branch: `main` / root.
3. Site goes live at the URL above.
