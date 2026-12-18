# aboutme
Landing page for my portfolio.

## How the site is put together

Plain HTML, CSS and JavaScript, served by GitHub Pages (no build step).

| Path | What it is |
|---|---|
| `index.html`, `projects/`, `contact/` | The three pages |
| `footer.html` | Shared footer, inserted by `scripts/loadFooter.js` |
| `styles/root.css` | Colour, font and neon tokens; load first on every page |
| `styles/style.css` | Base page styles |
| `styles/header.css`, `scripts/header.js` | Shared header (`<site-header>`) |
| `styles/footer.css` | Shared footer styles |
| `styles/neon.css`, `scripts/neon.js` | Neon theme: panels, buttons, background grid, scanlines, flicker and scroll reveal; load last |
| `projects/styles/`, `contact/styles/` | Page-specific layout |

Light and dark mode follow the visitor's system setting. The accent is blue in
light mode and green in dark mode (`--accent` in `root.css`).

To preview locally, serve the folder from its root (root-relative paths like
`/styles/...` need it), for example `python3 -m http.server 8000`.
