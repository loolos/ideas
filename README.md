# ideas

A playground for small experimental ideas, packaged as one **offline-capable web app**.

The site is a hub: it lists a collection of mini apps (games, tools, toys, experiments).
Each mini app can be opened online, or **downloaded for offline use** from the hub, after
which it keeps working with no network connection. The hub itself is a Progressive Web App
(PWA), so it can also be installed to a phone's home screen or a desktop.

> Status: the repository is just getting started. The guides below describe the structure
> every new piece of work should follow.

## Goals

- **Many small ideas, one home.** Each idea is a self-contained mini app in its own folder.
- **Works offline.** Every app can be saved to the device from the hub and used without a network.
- **No build step.** Plain HTML, CSS and JavaScript (ES modules), served as static files.
  Clone the repo, serve the folder, and it runs.
- **Easy to throw away.** Apps are experiments. Removing one is deleting a folder and a
  registry entry.

## Repository layout

```
/
├── index.html              Hub page: lists apps, install/offline controls
├── manifest.webmanifest    PWA manifest for the hub
├── sw.js                   Service worker: caching and offline support
├── hub/                    Hub scripts, styles and icons
├── apps/
│   ├── registry.json       List of all mini apps shown in the hub
│   └── <app-id>/           One folder per mini app
│       ├── index.html      App entry point
│       ├── app.json        App metadata and its list of files for offline download
│       ├── icon.svg        App icon
│       └── ...             The app's own scripts, styles and assets
├── tools/                  Small Node scripts for maintenance (optional, never required to run the site)
└── docs/                   Guides
```

## Running locally

Any static file server works. Service workers need `http://localhost` or HTTPS, so do not
open the files with `file://`.

```sh
# from the repository root, pick one
python3 -m http.server 8000
npx serve .
```

Then open <http://localhost:8000>.

## Deployment

The site is deployed as static files with GitHub Pages from the `main` branch. All paths
are relative, so the site works under a sub-path such as `https://<user>.github.io/ideas/`.

## Guides

- [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md): how the hub, the service worker and offline
  downloads work.
- [docs/ADDING_AN_APP.md](docs/ADDING_AN_APP.md): step-by-step guide and checklist for a new
  mini app.
- [docs/CONVENTIONS.md](docs/CONVENTIONS.md): code style, language, naming, storage and
  workflow rules.
- [CLAUDE.md](CLAUDE.md): working notes for AI coding agents in this repository.

## Apps

| App | Description | Language |
| --- | --- | --- |
| _none yet_ | | |

Keep this table in sync with `apps/registry.json`.
