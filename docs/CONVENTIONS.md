# Conventions

## Languages

- **Repository docs** (README, `docs/`, `CLAUDE.md`, code comments, commit messages, PRs):
  English.
- **Hub UI**: English and Chinese.
- **Mini app UI**: English and Chinese. Record it in `meta.languages`.
- **The language is switched on the hub** and every app follows it (first visit:
  `navigator.language`). An app needs no switch of its own.
- Write both versions side by side with `tx('中文', 'English')` from `shared/i18n.ts`. It
  works in components and in plain data files, with strings, templates and JSX. Never use
  a translated text as a key or compare it: use an id.
- Set `document.title` with `tx` in `main.tsx`. In canvas drawings and narrow buttons keep
  the English short; it usually takes about twice the width of the Chinese.

## Phone first (hard rule)

Every page, the hub and every app, must work well on a phone. Most people will open these
ideas on a phone, so design for about 375px wide first and let the layout grow for desktop.

- No horizontal scrolling at 320px, 375px or 414px wide, in any state of the app (menus,
  dialogs, game boards, result screens). Content that is wider on purpose (a big board, a
  long table) scrolls inside its own container, or scales down to fit.
- Touch targets at least 40×40px (the automated check fails below 32px). Leave space
  between neighbouring buttons.
- Text at least 12px; body text 15–16px. No layout that depends on hover.
- Respect the safe areas (`env(safe-area-inset-*)`), e.g. for fixed bars at the bottom.
  `AppShell` already handles the top bar.
- Use `100dvh` rather than `100vh` for full-height layouts, so mobile browser bars do not
  cut content off.
- Every HTML page has `<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">`.
- Games: controls reachable with a thumb, no keyboard-only input, canvases sized from the
  container width, `touch-action` set so taps do not zoom or scroll by accident.
- `npm run check:mobile` (also run by CI) opens the hub and every app at 320, 375 and
  414px (320px in both languages, 375px in Chinese, 414px in English), clicks through up to 60 states, and fails on sideways scroll, elements past the
  screen edge, tap targets under 32px, text under 12px, a missing viewport tag or page
  errors. Pages run in parallel (`CONCURRENCY=n` to change; `npm run check:mobile -- <id>`
  checks one page). On a PR, CI checks only the hub and the apps the PR changes
  (`tools/changed-pages.mjs`), and every page when it touches shared code, config or
  dependencies. It cannot judge everything: also look at the app on a phone-sized screen yourself.

## Progressive disclosure (default UI style)

Every page, the hub and every app, is light to read, easy to scan and easy to start. The
goal: within **3 seconds** people understand what the page is for, within **5 seconds** they
find the next step. They should read because they are curious, not because they cannot use
the page otherwise.

- **Simple by default, more on demand.** The first screen shows only the core information,
  the key numbers and the actions needed now.
- **Cut the required reading, not the information.** Long explanations, background, complex
  rules and advanced options go into a collapsible section or a detail page.
- **Details must really work.** A clear way to open and to close them, the full content
  kept, usable on a phone.
- Prefer pictures, icons, numbers, charts and short labels to paragraphs.
- No redundant titles or subtitles, welcome lines, or instructions for what is obvious.
- On an ordinary functional page, keep explanatory text on the first screen within about
  **100 Chinese characters** (roughly 60 English words). Labels, numbers and button names
  do not count. In story or reading apps the text the user came for is content, not
  explanation; the interface around it still follows this rule.
- Guide through interaction and visual feedback (highlight the next control, show the
  effect of a choice) before writing a tutorial.
- **Tutorials and hints are one short breath.** Each pop-up, tip or coach mark aims for
  **20–30 Chinese characters** and never exceeds **50** (about 15–20 English words, never
  more than 30), not counting the title and buttons. Players do not have the patience for
  more. One hint, one idea: say what to do or what changes, not the whole rule. Finer rules
  go into a folded section of the same hint or into the app's details.
- **Teach each mechanic when it first appears,** not all at the start. A new mechanic in an
  app comes with its own hint, shown once, and players can turn all hints off.
- **Never hide what a decision depends on:** key conditions, costs, risks and other
  necessary information stay visible next to the choice.
- **Do not over-fold.** Simple information is shown directly, without an extra tap.

## Code

- React 19 function components and hooks. TypeScript `strict`, no `any` unless commented why.
- ESLint (typescript-eslint + react-hooks); CI fails on lint errors. Format like the existing
  code: two spaces, single quotes, semicolons, trailing commas.
- Keep dependencies few. A dependency used by one app is fine if it is small and works
  offline once bundled; anything heavy should be lazy-loaded inside that app with
  `import()` / `React.lazy`.
- No runtime requests to other origins: no CDN scripts, remote fonts or remote images.
- Prefer CSS modules or plain CSS files per app. No global styles outside an app's own page.
- Responsive and touch-friendly by default (pointer events, no hover-only controls); see
  "Phone first" above.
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
