# Conventions

## Languages

- **Repository docs** (README, `docs/`, `CLAUDE.md`, code comments, commit messages, PRs):
  English.
- **Hub UI**: English, with Chinese where it is easy to add.
- **Mini app UI**: chosen per app, whatever suits the idea: English, Chinese, or both.
  Record it in `app.json` → `language`. When an app supports both, detect from
  `navigator.language` and allow switching.

## Code

- Plain HTML, CSS and modern JavaScript (ES2020+, ES modules). No framework, bundler or
  transpiler unless an app really needs one; if it does, commit the built output inside the
  app folder so the site still has no build step.
- No runtime dependencies from CDNs. Vendor third-party files into the app folder.
- Small, readable files. Prefer clarity over cleverness: these are experiments, but someone
  should be able to read one in a few minutes.
- Two-space indentation, semicolons, `const`/`let`, no `var`.
- Responsive and touch-friendly by default (`<meta name="viewport" ...>`, pointer events).
- Respect `prefers-color-scheme` and `prefers-reduced-motion` where it matters.

## Isolation between apps

- Each app lives entirely in `apps/<id>/` and never reads another app's files.
- Storage keys (`localStorage`, IndexedDB database names, cache names) start with
  `ideas:<id>:` (or `ideas-<id>` where `:` is not allowed) so apps never collide.
- Global CSS stays inside the app's own pages; the hub and apps share no stylesheet.

## Git workflow

- Branch per change, one pull request per app or per hub change.
- PRs are merged directly once checks pass; no manual review step is required.
- Commit messages: short imperative summary, optionally prefixed with the scope, e.g.
  `color-mixer: add palette export` or `hub: show storage usage`.
- Never commit secrets, API keys or personal data. Apps must work without any keys.
