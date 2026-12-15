# Architecture

The site is a static Progressive Web App (PWA) with two layers: the **hub** and the
**mini apps**. There is no build step and no server code.

## Hub

`index.html` together with `hub/` is the hub. On load it:

1. Fetches `apps/registry.json` and renders one card per app (name, description, icon, tags).
2. Shows, for each app, whether it is available offline, with buttons to
   **Download for offline**, **Update** (when a newer version exists) and **Remove**.
3. Offers **Download all** and shows roughly how much storage is used
   (`navigator.storage.estimate()`).
4. Registers `sw.js` and asks for persistent storage (`navigator.storage.persist()`) so the
   browser is less likely to evict offline data.
5. Handles the PWA install prompt (`beforeinstallprompt`) where the browser supports it.

The hub UI is in English, with Chinese as a second language where it is cheap to add.

## Registry

`apps/registry.json` is the single list of apps the hub shows:

```json
{
  "apps": [
    { "id": "example-app", "path": "apps/example-app/" }
  ]
}
```

Order in the list is the display order. Everything else about an app lives in its own
`app.json`, so adding an app touches only one line here.

## App metadata: `app.json`

```json
{
  "id": "example-app",
  "name": { "en": "Example App", "zh": "示例应用" },
  "description": { "en": "One line about the idea.", "zh": "一句话介绍。" },
  "version": "1.0.0",
  "icon": "icon.svg",
  "entry": "index.html",
  "language": ["en"],
  "tags": ["game"],
  "status": "experimental",
  "files": [
    "index.html",
    "app.js",
    "style.css",
    "icon.svg"
  ]
}
```

| Field | Meaning |
| --- | --- |
| `id` | Same as the folder name. Lowercase letters, digits and hyphens. |
| `name`, `description` | Shown in the hub. `en` is required; other languages optional. |
| `version` | Semver. **Bump it whenever any file of the app changes**; the hub uses it to offer updates. |
| `icon`, `entry` | Paths relative to the app folder. |
| `language` | UI languages the app itself supports, e.g. `["zh"]` or `["en", "zh"]`. |
| `tags` | Free-form, e.g. `game`, `tool`, `toy`, `visual`. |
| `status` | `experimental`, `stable` or `archived`. Archived apps are hidden from the main list. |
| `files` | **Every** file the app needs, relative to the app folder. This is exactly what gets downloaded for offline use. |

`tools/` may contain a script that regenerates `files` from the folder contents and checks
that every listed file exists. Use it if it exists; the site never depends on it.

## Offline model

Caching uses the Cache Storage API from the service worker.

- **Hub shell cache** (`ideas-hub-v<N>`): `index.html`, `hub/*`, `manifest.webmanifest`,
  `apps/registry.json` and every app's `app.json` and icon. Cached on service worker
  install, so the hub always opens offline. Bump `N` in `sw.js` when hub files change.
- **One cache per app** (`ideas-app-<id>`): filled only when the user taps
  **Download for offline**. The hub fetches each entry of `files` and stores it. The
  installed version is stored alongside, so the hub can compare it with `app.json` and
  offer an update.
- **Fetch strategy**:
  - Hub shell: stale-while-revalidate (fast offline, refreshes when online).
  - App files: cache-first when the app is downloaded, network otherwise.
  - Anything else: network, falling back to cache.
- **Removing** an app deletes its cache. User data in `localStorage`/IndexedDB is kept
  unless the user chooses to clear it too.

Apps must not need the network once downloaded: no CDN scripts, web fonts or remote
images. Put third-party code in the app folder (`vendor/`) and list it in `files`.

## Paths

All URLs are relative (`./`, `../`), never root-absolute (`/`), so the site works both at
a domain root and under a GitHub Pages sub-path. Each app is opened at its own folder URL,
e.g. `apps/example-app/`, and links back to the hub with `../../`.
