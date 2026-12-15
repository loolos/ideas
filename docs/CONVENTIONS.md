# Conventions

## Languages

- **Repository docs** (README, `docs/`, `CLAUDE.md`, code comments, commit messages, PRs):
  English.
- **Hub UI**: English and Chinese.
- **Mini app UI**: chosen per app: English, Chinese, or both. Record it in
  `meta.languages`. When an app supports both, detect from `navigator.language`, allow
  switching, and use `shared/i18n.ts`.

## Code

- React 19 function components and hooks. TypeScript `strict`, no `any` unless commented why.
- ESLint (typescript-eslint + react-hooks); CI fails on lint errors. Format like the existing
  code: two spaces, single quotes, semicolons, trailing commas.
- Keep dependencies few. A dependency used by one app is fine if it is small and works
  offline once bundled; anything heavy should be lazy-loaded inside that app with
  `import()` / `React.lazy`.
- No runtime requests to other origins: no CDN scripts, remote fonts or remote images.
- Prefer CSS modules or plain CSS files per app. No global styles outside an app's own page.
- Responsive and touch-friendly by default (pointer events, no hover-only controls).
- Respect `prefers-color-scheme` and `prefers-reduced-motion`.
- Small, readable files. These are experiments, but someone should be able to read one in
  a few minutes.

## Isolation between apps

- An app imports only from its own folder and from `shared/`. Never from another app.
- `localStorage` keys start with `ideas:<id>:`; IndexedDB databases are named `ideas-<id>`.
  Use the helpers in `shared/storage.ts` rather than raw APIs.
- Anything promoted to `shared/` must be generic and small; the hub depends on it.

## Git workflow

- Branch per change, one pull request per app or per hub/infra change.
- CI (lint, typecheck, build) must pass. PRs are then merged directly; no manual review
  step is required.
- Commit messages: short imperative summary, optionally prefixed with the scope, e.g.
  `color-mixer: add palette export` or `hub: show storage usage`.
- Never commit secrets, API keys or personal data. Apps must work without any keys.
