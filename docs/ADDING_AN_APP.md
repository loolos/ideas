# Adding a mini app

1. **Pick an id**: short, lowercase, hyphenated, e.g. `color-mixer` (see `apps/tally` for a small complete example). It is the folder name
   and `meta.id`.
2. **Create `apps/<id>/`** with:
   - `index.html`: a minimal page with `<div id="root"></div>` and
     `<script type="module" src="./main.tsx"></script>`. Set `<title>` and the viewport meta.
   - `main.tsx`: `createRoot(document.getElementById('root')!).render(<App />)`.
   - `App.tsx`: the app. Wrap it in `AppShell` from `shared/ui` to get the back-to-hub
     link, or provide your own link to `import.meta.env.BASE_URL`.
   - `meta.ts`: metadata, see [ARCHITECTURE.md](ARCHITECTURE.md#app-metadata-metats).
   - `icon.svg`: a square icon.
3. **Build the app.** Keep code and assets inside the folder. Import assets (images,
   sounds, JSON) through `import` or `new URL(..., import.meta.url)` so Vite bundles them
   and they end up in the offline manifest. Do not fetch from other origins.
4. **Persist data** only through `shared/storage.ts` with the app's own id.
5. **Add a row** to the README apps table, with a play link `https://loolos.github.io/ideas/apps/<id>/`.
6. **Test:**
   - `npm run check:apps && npm run lint && npm run typecheck`
   - `npm run build && npm run preview`, open the hub, open the app.
   - Download it for offline, set DevTools to offline, reload the app: it still works.
   - Phone-sized screen (about 375px wide) and desktop; touch and keyboard.
   - No console errors.
7. **Open a PR** for this app alone. Merge it once CI passes.

## Checklist

- [ ] Folder name equals `meta.id`
- [ ] `meta.ts` imports nothing heavy (it ships in the hub bundle)
- [ ] All assets imported through Vite; nothing loaded from another origin
- [ ] URLs built from `import.meta.env.BASE_URL` or relative imports, never a leading `/`
- [ ] Storage only through `createStorage(id)` / `openAppDB(id)`
- [ ] Works offline after download (tested with `npm run preview`)
- [ ] Usable on touch screens and with a keyboard
- [ ] Back link to the hub
- [ ] README apps table updated, with play link
- [ ] CI green

## Changing an app later

Just change it. File hashes change, so the offline manifest `hash` changes and users who
downloaded the app see **Update** in the hub. If stored data changes shape, version it
inside the app (e.g. a `schema` key) and migrate old data.

## Removing or archiving an app

- Archive: set `status: 'archived'`. It is hidden from the main list but still built.
- Remove: delete the folder and its README row.
