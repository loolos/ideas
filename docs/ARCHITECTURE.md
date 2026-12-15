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

## App metadata: `meta.ts`

Each app exports its metadata, typed by `shared/types.ts`:

```ts
import type { AppMeta } from '../../shared/types';

export const meta: AppMeta = {
  id: 'color-mixer',                 // must equal the folder name
  name: { en: 'Color Mixer', zh: '调色板' },
  description: { en: 'Mix colors by dragging.', zh: '拖动来混合颜色。' },
  icon: new URL('./icon.svg', import.meta.url).href,
  languages: ['en', 'zh'],           // UI languages the app supports
  tags: ['toy', 'visual'],
  status: 'experimental',            // 'experimental' | 'stable' | 'archived'
  added: '2026-12-15',
};
```

The hub loads every `meta.ts` with `import.meta.glob('../apps/*/meta.ts', { eager: true })`.
`meta.ts` must stay tiny and import nothing heavy, because it is part of the hub bundle.
There is no separate registry file: the folder is the registration. Archived apps are
hidden from the main list but still built.

## Offline manifest

A small Vite plugin in `vite.config.ts` runs after the bundle is generated. For each app
entry it walks the chunk graph and writes `dist/offline-manifest.json`:

```json
{
  "hub": { "hash": "…", "files": ["index.html", "assets/hub-….js", "…"] },
  "apps": {
    "color-mixer": {
      "hash": "…",
      "files": ["apps/color-mixer/index.html", "assets/color-mixer-….js", "assets/react-….js", "…"]
    }
  }
}
```

`files` is every URL the app needs (HTML, JS, CSS, images, fonts, imported assets).
`hash` is a hash of that list. Because Vite puts content hashes in file names, any change
to an app changes its `hash`; no manual version bump is needed.

## Service worker

`sw.ts` is built by `vite-plugin-pwa` with the `injectManifest` strategy (Workbox).

- **Precache (hub shell only):** the hub HTML, its chunks, `offline-manifest.json`, the
  web app manifest and icons. The `globPatterns` / `globIgnores` in the plugin config
  exclude app-only chunks, so installing the hub does not download every app.
- **Per-app caches** (`ideas-app-<id>`): filled on demand by `shared/offline.ts` when the
  user taps **Download for offline**. It fetches every URL in the app's `files` and stores
  them, plus the `hash` it downloaded.
- **Fetch handling:** navigation and asset requests are answered from the precache or any
  `ideas-app-*` cache first, then the network. Shared chunks (e.g. React) are stored once
  per app cache that needs them; that duplication is accepted for simplicity.
- **Updates:** `registerType: 'prompt'`. When a new service worker is waiting, the hub shows
  a "New version available" banner. For apps, the hub compares the stored `hash` with the
  current manifest and shows **Update** when they differ.
- **Removing** an app deletes its cache. Its saved data (see storage below) is kept unless
  the user also chooses "Clear data".

The hub also calls `navigator.storage.persist()` and shows `navigator.storage.estimate()`.

## Hub

The hub (`hub/`) renders a card per app with name, icon, description, language and tags,
and per-app controls: **Open**, **Download for offline**, **Update**, **Remove**. It also
has **Download all**, a search/tag filter, the PWA install button
(`beforeinstallprompt`), and the update banner. UI text is English with Chinese, chosen
from `navigator.language` with a manual switch.

## Shared code

- `shared/ui/`: a tiny UI kit, plain CSS modules plus a few components (`AppShell` with a
  back-to-hub link and title bar, `Button`, `Card`, `Stack`). Theme via CSS custom
  properties; supports light/dark through `prefers-color-scheme`. Apps may use it or not.
- `shared/storage.ts`: `createStorage(appId)` returns get/set/remove helpers over
  `localStorage` with keys prefixed `ideas:<id>:`, and `openAppDB(appId)` opens an
  IndexedDB database named `ideas-<id>`. Apps never touch storage keys outside their prefix.
- `shared/offline.ts`: download / update / remove / status for an app, used by the hub.
- `shared/i18n.ts`: a minimal `t()` helper for apps that support more than one language.

Keep `shared/` small. If something is only used by one app, it belongs in that app.

## CI and deploy

- `.github/workflows/ci.yml` on every pull request: `npm ci`, `npm run lint`,
  `npm run typecheck`, `npm run build`, and a check that every `apps/<id>` has a
  `meta.ts` whose `id` matches the folder.
- `.github/workflows/deploy.yml` on push to `main`: build with `BASE_PATH=/ideas/` and
  publish `dist/` with the official Pages actions.
