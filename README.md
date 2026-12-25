# Kilonova Demo

Session-only live demo for [nypasu/nypasu.github.io](https://github.com/nypasu/nypasu.github.io), published via GitHub Pages at <https://nypasu.github.io/kilonova-demo/>.

## How It Works

- Loads [`shim.js`](./shim.js) first to isolate `localStorage` into `sessionStorage`, block cross-tab `storage` events from the main site, and seed sample bookmarks once per tab session.
- Fetches the same-origin main site entry (`https://nypasu.github.io/`) at runtime in [`index.html`](./index.html) and loads its built stylesheets, favicon, and module scripts directly so the demo stays in sync without rebuilding.
