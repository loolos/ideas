# Notes for AI coding agents

This repo is a playground of small experimental ideas, served as one offline-capable PWA
hub with many mini apps. Stack: React 19 + TypeScript + Vite (multi-page) +
vite-plugin-pwa, deployed to GitHub Pages by GitHub Actions. Read these first:

- [README.md](README.md): purpose, layout, commands
- [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md): multi-page build, `meta.ts`, offline manifest, service worker, shared code
- [docs/ADDING_AN_APP.md](docs/ADDING_AN_APP.md): how to add or change an app, with checklist
- [docs/CONVENTIONS.md](docs/CONVENTIONS.md): languages, code style, isolation, git workflow

## Rules that are easy to miss

- **Phone first is a hard rule.** Every page must fit a 320–414px wide phone screen in
  every state: no sideways scroll, touch targets ≥ 40px, text ≥ 12px, safe areas, `100dvh`.
  `npm run check:mobile` must pass (CI runs it). Details in docs/CONVENTIONS.md.
- **Progressive disclosure is the default UI style.** First screen: core information, key
  numbers and the next action only, at most ~100 Chinese characters of explanation; details
  open on demand. Never hide costs, risks or conditions a decision depends on. Details in
  docs/CONVENTIONS.md.
- **Every tutorial pop-up or hint is short:** 20–30 Chinese characters, never over 50, one
  idea each, shown when its mechanic first appears. Finer rules go in a folded section.
  Details in docs/CONVENTIONS.md.
- An app is a folder `apps/<id>/` (example: `apps/tally`) with `index.html`, `main.tsx`, `App.tsx`, `meta.ts`,
  `icon.svg`. The folder is the registration; there is no registry file.
- `meta.ts` ships in the hub bundle: keep it tiny, no heavy imports.
- The hub must never import app components; that is what keeps it small.
- Apps import only from their own folder and `shared/`, never from another app.
- Nothing loaded from other origins. Import assets through Vite so they land in the
  offline manifest.
- No hard-coded leading `/` in URLs; use `import.meta.env.BASE_URL` (Pages serves under `/ideas/`).
- Storage only via `shared/storage.ts` (`ideas:<id>:` keys, `ideas-<id>` IndexedDB).
- Docs and code comments in English. Every app's UI is in
  Chinese and English via `tx()` in `shared/i18n.ts`; the language is switched on the hub.
- The owner writes in Chinese; reply in the language they use.
- One PR per app or hub change. After CI passes, merge directly without waiting for the
  owner's approval; they asked for that.

## Verifying a change

`npm run check:apps && npm run lint && npm run build` (build includes typecheck), then `npm run preview`
and `npm run check:mobile` in a second terminal. Then open the hub,
open the app, download it for offline, switch DevTools to offline, reload, and check the
console, at phone width first. The dev server has no service worker, so offline must be tested on the preview
build. A headless Playwright script doing the same is a good substitute.

For a new app, also play it as a first-time player with `npm run playtest`; the method is in
[docs/PLAYTEST.md](docs/PLAYTEST.md). For changes to an existing app, tutorials included, do this
only when the owner asks.
