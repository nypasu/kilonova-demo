# Kilonova Demo

Session-only live demo for [nypasu/nypasu.github.io](https://github.com/nypasu/nypasu.github.io), published via GitHub Pages at <https://nypasu.github.io/kilonova-demo/>.

## How It Works

- Loads [`shim.js`](./shim.js) first to isolate storage to `sessionStorage`, block cross-tab `storage` events, preload sample bookmarks, and intercept `https://api.github.com/repos/` requests locally in the browser tab.
- Fetches the same-origin main site entry (`https://nypasu.github.io/`) at runtime in [`index.html`](./index.html) and loads its built stylesheets and module scripts directly, keeping the demo synchronized with the main site without rebuilding.
