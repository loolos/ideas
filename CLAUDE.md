# Notes for AI coding agents

This repo is a playground of small experimental ideas, served as one offline-capable PWA
hub with many mini apps. Read these first:

- [README.md](README.md): purpose and layout
- [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md): hub, registry, `app.json`, service worker, offline model
- [docs/ADDING_AN_APP.md](docs/ADDING_AN_APP.md): how to add or change an app, with checklist
- [docs/CONVENTIONS.md](docs/CONVENTIONS.md): languages, code style, isolation, git workflow

## Rules that are easy to miss

- No build step. The repository root is the deployed site. Do not add a bundler or
  `package.json` dependencies the site needs at runtime.
- All URLs relative. The site is served under a GitHub Pages sub-path.
- Every app is self-contained in `apps/<id>/`, works offline after download, and loads
  nothing from other origins.
- When an app's files change, bump its `app.json` `version` and keep `files` complete.
- When hub shell files change, bump the cache version in `sw.js`.
- Adding an app = folder + `app.json` + `apps/registry.json` entry + README table row.
- Docs and code comments in English. The language of each app's UI is chosen per app.
- The owner writes in Chinese; reply in the language they use.
- One PR per app or hub change. The owner has asked for PRs to be merged directly
  without waiting for their approval.

## Verifying a change

Serve the repo root (`python3 -m http.server 8000`), open the hub, open the app, download it
for offline, switch DevTools to offline, reload, and check the console for errors. A
headless Playwright run that does the same is a good substitute.
