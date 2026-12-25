# Adding a mini app

1. **Pick an id**: short, lowercase, hyphenated, e.g. `color-mixer` (see `apps/tally` for a small complete example). It is the folder name
   and `meta.id`.
2. **Create `apps/<id>/`** with:
   - `index.html`: a minimal page with `<div id="root"></div>` and
     `<script type="module" src="./main.tsx"></script>`. Set `<title>` and the viewport meta.
   - `main.tsx`: `createRoot(document.getElementById('root')!).render(<App />)`.
   - `App.tsx`: the app. Wrap it in `AppShell` from `shared/ui` to get the × link
     back to the hub, or provide your own × link to `import.meta.env.BASE_URL`. Keep `←` for
     going back one step inside the app.
   - Every text in Chinese and English with `tx()`, see [CONVENTIONS.md](CONVENTIONS.md#languages).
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
   - `npm run check:mobile` against the preview (see README). It must pass.
   - Look at it yourself at 320px and 375px wide with touch emulation (DevTools device
     mode), through every screen of the app, then on desktop. Phone comes first: see
     [CONVENTIONS.md](CONVENTIONS.md#phone-first-hard-rule).
   - No console errors.
7. **Open a PR** for this app alone. Merge it once CI passes.

## Checklist

- [ ] Folder name equals `meta.id`
- [ ] `meta.ts` imports nothing heavy (it ships in the hub bundle)
- [ ] All assets imported through Vite; nothing loaded from another origin
- [ ] URLs built from `import.meta.env.BASE_URL` or relative imports, never a leading `/`
- [ ] Storage only through `createStorage(id)` / `openAppDB(id)`
- [ ] Works offline after download (tested with `npm run preview`)
- [ ] **Phone first:** no sideways scroll at 320/375/414px in any state, touch targets
      ≥ 40px, text ≥ 12px, safe areas respected, `npm run check:mobile` passes
- [ ] Played once as a first-time player ([PLAYTEST.md](PLAYTEST.md)); every severity 3 note fixed
- [ ] **Progressive disclosure:** purpose clear in 3 seconds, next step found in 5; first
      screen has at most ~100 Chinese characters of explanation, the rest opens on demand;
      nothing a decision depends on is hidden (see
      [CONVENTIONS.md](CONVENTIONS.md#progressive-disclosure-default-ui-style))
- [ ] **Tutorials and hints:** each one 20–30 Chinese characters, never over 50; one idea
      per hint, shown when its mechanic first appears; finer rules folded
- [ ] Usable with a keyboard on desktop too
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
