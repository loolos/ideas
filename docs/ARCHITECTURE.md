# Architecture

The site is a React 19 + TypeScript Progressive Web App built with Vite as a
**multi-page** application. It has two layers: the **hub** and the **mini apps**.

## Multi-page build

`vite.config.ts` builds one HTML entry per page:

- `index.html` → the hub
- `apps/<id>/index.html` → each mini app

App entries are discovered automatically (a glob over `apps/*/index.html`), so adding a
folder is enough to add a page. Vite splits shared code (React, `shared/`) into common
chunks, and each app's own code into its own chunks. The hub bundle never imports app
components, so it stays small no matter how many apps exist.

`base` comes from `process.env.BASE_PATH` (default `/`). The Pages deploy sets it to
`/ideas/`. Code must build URLs from `import.meta.env.BASE_URL`, never hard-coded `/`.
(In HTML entry files Vite rewrites `src`/`href`, so app pages simply use `./main.tsx`.)

## App metadata: `meta.ts`

Each app exports its metadata, typed by `shared/types.ts`:

```ts
import type { AppMeta } from '../../shared/types';

export const meta: AppMeta = {
  id: 'tally',                       // must equal the folder name
  name: { en: 'Tally', zh: '计数器' },
  description: { en: 'Count anything.', zh: '数任何东西。' },
  icon: new URL('./icon.svg', import.meta.url).href,
  languages: ['en', 'zh'],           // UI languages the app supports
  tags: ['tool'],
  status: 'experimental',            // 'experimental' | 'stable' | 'archived'
  added: '2026-12-15',
};
```

The hub loads every `meta.ts` with `import.meta.glob('../apps/*/meta.ts', { eager: true })`.
`meta.ts` must stay tiny and import nothing heavy, because it is part of the hub bundle.
There is no separate registry file: the folder is the registration. Archived apps are
hidden from the main list but still built.

## Offline manifest

`build/offline-manifest.ts` is a small Vite plugin that runs after the bundle is generated.
For the hub and for each app entry it collects every file the page needs (the HTML, the
files it references, and the whole static and dynamic import graph with CSS and assets)
and writes `dist/offline-manifest.json`:

```json
{
  "hub": { "hash": "…", "files": ["index.html", "assets/hub-….js", "…"] },
  "apps": {
    "tally": {
      "hash": "…",
      "files": ["apps/tally/index.html", "assets/app-tally-….js", "assets/ui-….js", "…"]
    }
  }
}
```

Paths are relative to the site base. `hash` is a hash of the file list. Because Vite puts
content hashes in file names, any change to an app changes its `hash`; no manual version
bump is needed.

## Service worker

`sw.ts` is a small hand-written service worker, compiled by `vite-plugin-pwa` with the
`injectManifest` strategy (the plugin also writes `manifest.webmanifest` and provides the
`virtual:pwa-register/react` hook the hub uses).

- **Install:** caches the injected entries (hub `index.html`, `offline-manifest.json`,
  icons, web app manifest) plus every file of `hub` in `offline-manifest.json` into
  `ideas-hub-<version>`. Apps are **not** cached here, so installing the hub stays small.
- **Per-app caches** (`ideas-app-<id>`): filled on demand by `shared/offline.ts` when the
  user taps **Download for offline**. It fetches the app URL and every file in its entry,
  and records the downloaded `hash` in `localStorage` (`ideas:hub:downloads`).
- **Fetch:** same-origin GET requests are answered from any cache first (`ignoreVary`,
  and `apps/<id>/` falls back to `apps/<id>/index.html`), then the network. An app page
  that is neither cached nor reachable gets a small "not downloaded" page.
  `offline-manifest.json` is network-first so the hub can notice updates.
- **Updates:** the hub registers with `registerType: 'prompt'`. Any deploy changes the
  injected revisions, so a new worker installs and waits; the hub shows a
  "new version" banner and reloads on request. For apps, the hub compares the stored
  `hash` with the current manifest and shows **Update** when they differ.
- **Removing** an app deletes its cache. Its saved data is kept unless the user taps
  **Clear saved data**.

The service worker is disabled in `npm run dev`; test offline behaviour with
`npm run build && npm run preview`.

## Hub

The hub (`hub/`) renders a card per app with name, icon, description, language and tags,
and per-app controls: **Open**, **Download for offline**, **Update**, **Remove**. It also
has **Download all**, **Check for updates**, a search/tag filter, the **Install app**
button (`beforeinstallprompt`, with a one-line explanation under the list), and the update
banner.

**Check for updates** (`hub/updates.tsx`) calls `registration.update()` and waits for a new
service worker to install, then reloads `offline-manifest.json` and compares every
downloaded app's hash. It reports "up to date", or offers **Reload** for a new hub (posts
`SKIP_WAITING` to the waiting worker and reloads on `controllerchange`) and **Update all**
for downloaded apps with a new version. Offline, it says so instead. UI text is English with Chinese, chosen
from `navigator.language` with a manual switch.

## Shared code

- `shared/ui/`: a tiny UI kit, plain CSS modules plus a few components (`AppShell` with a
  back-to-hub link and title bar, `Button`, `Card`, `Stack`). Theme via CSS custom
  properties; supports light/dark through `prefers-color-scheme`. Apps may use it or not.
- `shared/storage.ts`: `createStorage(appId)` returns get/set/remove/keys helpers over
  `localStorage` with keys prefixed `ideas:<id>:`, and `openAppDB(appId)` opens an
  IndexedDB database named `ideas-<id>`. `usePersistentState(storage, key, initial)` is
  `useState` saved to storage. `clearAppData(appId)` wipes both.
- `shared/offline.ts`: download / update / remove / status for an app, used by the hub.
- `shared/i18n.ts`: `Localized` text type, `useLang()` (a shared language preference
  stored under `ideas:lang`, the only storage key outside an app prefix) and `makeT()`.
- `shared/types.ts`: `AppMeta`.

Keep `shared/` small. If something is only used by one app, it belongs in that app.

## CI and deploy

- `.github/workflows/ci.yml` on every pull request: `npm ci`, `npm run check:apps`
  (`tools/check-apps.mjs`: required files present, `meta.ts` id matches the folder),
  `npm run lint`, `npm run build` (which runs `npm run typecheck` first), and
  `npm run check:mobile` against a preview build (`tools/check-mobile.mjs`, Playwright:
  phone-width layout check of the hub and every app).
- `.github/workflows/deploy.yml` on push to `main`: build with `BASE_PATH=/ideas/` and
  publish `dist/` with the official Pages actions.
