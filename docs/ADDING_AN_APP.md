# Adding a mini app

1. **Pick an id**: short, lowercase, hyphenated, e.g. `color-mixer`. It is the folder name
   and the `id` in `app.json`.
2. **Create the folder** `apps/<id>/` with at least:
   - `index.html`: the entry point. Include a small link back to the hub (`../../`).
   - `app.json`: metadata, see [ARCHITECTURE.md](ARCHITECTURE.md#app-metadata-appjson).
   - `icon.svg`: a square icon (SVG preferred; PNG 192×192 or larger is fine).
3. **Build the app** with plain HTML/CSS/JS. ES modules are fine. Keep all code and assets
   inside the app folder; shared helpers may be copied in rather than imported from
   another app.
4. **List every file** the app needs in `app.json` → `files`.
5. **Register it**: add `{ "id": "<id>", "path": "apps/<id>/" }` to `apps/registry.json`.
6. **Update the README** apps table.
7. **Test** with a local server (see README):
   - The app opens from the hub and works.
   - Download it for offline, turn the network off in DevTools, reload: it still works.
   - It looks right on a phone-sized screen (about 375px wide) and on desktop.
   - The browser console shows no errors.
8. **Open a PR** for the app alone, then merge it.

## Checklist

- [ ] Folder name, `app.json` `id` and registry entry match
- [ ] `files` lists every file; nothing is loaded from another origin
- [ ] Only relative paths
- [ ] Storage keys use the `ideas:<id>:` prefix
- [ ] Works offline after download
- [ ] Usable on touch screens and with a keyboard
- [ ] Back link to the hub
- [ ] README apps table updated

## Changing an app later

Any change to an app's files must bump `version` in its `app.json`, otherwise users who
downloaded it keep the old copy. Update `files` if files were added, renamed or removed.

## Removing or archiving an app

- Archive: set `status` to `archived`. It stays in the repo but is hidden from the main list.
- Remove: delete the folder, its registry entry and its README row.
