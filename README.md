# ideas

**▶ Play: <https://loolos.github.io/ideas/>** (offline for now: the repository is private while
placeholder art is replaced; run it locally with `npm run dev`)

> **Personal, non-commercial project.** Everything here is a personal playground: small
> experiments made for fun and for trying out ideas. It is not a product or a service, has
> no commercial purpose, and makes no money (no ads, no payments, no data collection).

A playground for small experimental ideas, packaged as one **offline-capable web app**.

The site is a hub: it lists a collection of mini apps (games, tools, toys, experiments).
Each mini app can be opened online, or **downloaded for offline use** from the hub, after
which it keeps working with no network connection. The hub itself is a Progressive Web App
(PWA), so it can also be installed to a phone's home screen or a desktop.

> Status: the hub, offline downloads, CI and Pages deploy are in place. New ideas are added
> as mini apps under `apps/`.

## Stack

- **React 19** + **TypeScript** (strict) + **Vite**
- **vite-plugin-pwa** (Workbox) for the service worker and install support
- Vite **multi-page** build: the hub and every mini app are separate pages, so the hub stays
  small and each app can be downloaded for offline use on its own
- **GitHub Actions**: typecheck, lint and build on every PR; deploy to GitHub Pages from `main`

## Goals

- **Many small ideas, one home.** Each idea is a self-contained mini app in its own folder.
- **Works offline.** Every app can be saved to the device from the hub and used without a network.
- **Small hub.** The hub page never bundles app code; apps load only when opened or downloaded.
- **Phone first.** Everything is designed for a phone screen first, then desktop.
- **Easy to throw away.** Apps are experiments. Removing one is deleting its folder.

## Repository layout

```
/
├── index.html                 Hub entry page
├── hub/                       Hub source (React): app list, offline controls, install prompt
├── apps/
│   └── <app-id>/              One folder per mini app
│       ├── index.html         App entry page (a Vite multi-page input)
│       ├── main.tsx           Mounts the app
│       ├── App.tsx            The app itself
│       ├── meta.ts            App metadata shown in the hub
│       └── icon.svg           App icon
├── shared/
│   ├── ui/                    Tiny shared UI kit (layout shell, buttons, back-to-hub link)
│   ├── storage.ts             Namespaced localStorage / IndexedDB helpers
│   ├── offline.ts             Download / update / remove an app for offline use
│   ├── i18n.ts                English / Chinese helpers
│   └── types.ts               AppMeta type
├── build/offline-manifest.ts  Vite plugin that writes offline-manifest.json
├── tools/check-apps.mjs       Checks every app folder (run in CI)
├── sw.ts                      Service worker source (built by vite-plugin-pwa)
├── public/                    Static files copied as-is (hub icons, robots.txt)
├── vite.config.ts             Multi-page inputs (auto-discovered), PWA plugin, offline manifest plugin
├── .github/workflows/         CI and Pages deploy
└── docs/                      Guides
```

## Getting started

Requires the current Node.js LTS and npm.

```sh
npm install
npm run dev        # dev server with hot reload (service worker disabled)
npm run build      # typecheck + production build into dist/
npm run preview    # serve dist/ locally, with the service worker, to test offline
npm run lint
npm run typecheck
npm run check:apps # every app folder has the required files and a matching id
npm run check:mobile # with `npm run preview` running: phone-width layout check of every page
npm run playtest -- start <app>  # play an app as a first-time player, see docs/PLAYTEST.md
```

**Phone first:** every app must fit a phone screen (320–414px wide). See
[docs/CONVENTIONS.md](docs/CONVENTIONS.md#phone-first-hard-rule).

Offline behaviour can only be tested against `npm run preview` (or the deployed site),
not the dev server.

## Deployment

Pushing to `main` runs `.github/workflows/deploy.yml`, which builds the site and publishes
`dist/` to GitHub Pages. The Vite `base` is set from the `BASE_PATH` environment variable
(`/ideas/` on Pages, `/` locally). The site is at <https://loolos.github.io/ideas/>.

## Guides

- [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md): hub, multi-page build, service worker and
  per-app offline downloads.
- [docs/ADDING_AN_APP.md](docs/ADDING_AN_APP.md): step-by-step guide and checklist for a new
  mini app.
- [docs/CONVENTIONS.md](docs/CONVENTIONS.md): languages, code style, storage, shared UI and
  workflow rules.
- [CLAUDE.md](CLAUDE.md): working notes for AI coding agents in this repository.

## Apps

| App | Play | Description | Language |
| --- | --- | --- | --- |
| [Tally](apps/tally/) | [▶ Play](https://loolos.github.io/ideas/apps/tally/) | Several named counters, saved on the device. | English, 中文 |
| [金陵残梦](apps/honglou/) | [▶ Play](https://loolos.github.io/ideas/apps/honglou/) | Dream of the Red Chamber fate game: story first, three ways to act each turn, endings from the 程高本, the 判词/脂批 and invented ones. Sixteen characters, 67 endings. | 中文, English |
| [浮生十问 Ten Choices, One Life](apps/fusheng/) | [▶ Play](https://loolos.github.io/ideas/apps/fusheng/) | Live an invented life in a real era or a novel: ten questions, three choices each, every one tied to a real event or the book's setting. Seventeen people so far: a Great Pyramid hauler, a Roman senator's second son from Pompey to Augustus, an interpreter between crusaders and Saladin, a silk merchant in the last days of Muslim Granada, a jinshi in Wang Anshi's reforms, one of Gutenberg's typesetters, a seller of colours in the Aztec market, one of Napoleon's staff officers, a postman beside the Berlin Wall, a maid in Dream of the Red Chamber, and unofficial fan lives in the worlds of Harry Potter, The Three-Body Problem, One Hundred Years of Solitude, One Piece, The Lord of the Rings, A Song of Ice and Fire and Star Wars. Five endings each, 257 drawn scenes. | 中文, English |
| [造岩工坊 Rock Lab](apps/rock-lab/) | [▶ Play](https://loolos.github.io/ideas/apps/rock-lab/) | Geology puzzle on a cross-section grid: use volcanoes, water, weathering, life, compression, stretching and time to make target rocks and landforms. 18 levels (caves, faults, salt lakes, deserts, glaciers and more), 4 drill-core puzzles, animated time steps, a sandbox and a rock atlas with the rock cycle; rock names in Chinese and English. | 中文, English |
| [小兵传 Footsoldier](apps/xiaobing/) | [▶ Play](https://loolos.github.io/ideas/apps/xiaobing/) | Turn-by-turn Three Kingdoms skirmish: tap to move, press attack; you act once, then each enemy moves or attacks once. 6 battles. Unit sprites are temporary placeholders listed in `apps/xiaobing/sprites.ts`. | 中文, English |
| [小兵冲阵 Soldier Rush](apps/xiaobing-rush/) | [▶ Play](https://loolos.github.io/ideas/apps/xiaobing-rush/) | Portrait crowd runner: tap or drag to steer spearmen and archers anywhere on the field, pick gates that add or multiply troops, and cut down banner bearers before their flags recruit more men. Squads you dodge chase you from behind; enemy riders charge when you enter their range. Five stages: 黄巾之乱; the night battle 濮阳夜战 with enemy archers, burning ground, fire arrows and a charging cavalry captain of Lü Bu's; and 下邳攻城, where a battering ram shields the army and breaks the city gate under archers on the wall; and 火烧乌巢, a night raid where burnt granaries bring prisoners over and the great granary must burn before reinforcements arrive; and 赤壁败退, a retreat with a wall of fire behind and mud that slows big armies. Unit sprites and sound effects are temporary placeholders listed in `apps/xiaobing-rush/sprites.ts` and `sounds.ts`. | 中文, English |
| [蚁巢 Ant Colony](apps/ant-colony/) | [▶ Play](https://loolos.github.io/ideas/apps/ant-colony/) | Vertical cross-section ant colony simulation: a lone queen founds the nest, workers share jobs by age and need (brood care, digging chambers, foraging with scent trails, storing food). Drop food, stomp, call rain (flooding, plugging, brood rescue) or a spider (workers gang up on it); achievements atlas with hidden easter eggs. Saved on the device. | 中文, English |
| [生态箱 Eco Box](apps/ecobox/) | [▶ Play](https://loolos.github.io/ideas/apps/ecobox/) | Top-down ecosystem in a box: drop grass, rabbits, deer, foxes, wolves, hawks and mushrooms with a limited points budget, then watch them graze, hunt, flee to burrows, breed, migrate in herds and cycle through four seasons. Hawks fly over water and rock, nest only on rocks and snatch rabbits on open ground. Mushrooms turn dung and bodies back into soil nutrients. Terrain brush (water, rock, flatten) and a magnifier that shows a creature's profile and follows it with a zoomed view. Population chart and stability score. Saved on the device. | 中文, English |
| [失眠症小镇 Insomnia Town](apps/macondo/) | [▶ Play](https://loolos.github.io/ideas/apps/macondo/) | Macondo (One Hundred Years of Solitude) catches the insomnia plague: 21 things and people turn to fog; read their features, name them before they are forgotten, then read their story from the novel. 6 days, each night with a slightly different rule; 9 story easter eggs for naming related characters at the right time. Intro and epilogue explain the plot. | 中文, English |
| [王室群聊 Royal Group Chat](apps/royal-chat/) | [▶ Play](https://loolos.github.io/ideas/apps/royal-chat/) | European royal families as group chats: the group owner is the crown, deaths are "left the group", successions are "ownership transferred". At each crisis you pick the next owner, then see the history and a short what-if. First release: Wars of the Roses to 1603 (6 chapters), with hand-drawn caricature avatars, member cards, a family tree and automatic Chinese kinship terms. Every line tagged 史实 / 原话 / 传说 / 争议. | 中文, English |
| [旅跡 Footprints](apps/footprints/) | [▶ Play](https://loolos.github.io/ideas/apps/footprints/) | Travel memories map: 33 trips from 2024 to 2026 on a zoomable world map, a timeline with a calendar of days on the road per year, a page per trip with its route and stops, and a short card for each of about 150 places with a few highlights. Works offline. | 中文, English |
| [洪水来了 Flood Is Coming](apps/flood/) | [▶ Play](https://loolos.github.io/ideas/apps/flood/) | Turn-based flood defense on a 3D block valley: water comes from upstream every day, with storms in the forecast. Raise dikes, dig channels, dam the gorge into a reservoir and open the sluice to make power. 5 levels: a mountain valley, two rivers whose storms come on different days, a flood-diversion basin, a coastal town hit by storm surges, and a landslide lake about to burst. | 中文, English |
| [分枝 Branches](apps/schism/) | [▶ Play](https://loolos.github.io/ideas/apps/schism/) | Two thousand years of Christian splits and reforms in 22 chapters, from the parting with Judaism to the Latter-day Saints and Vatican II's ecumenism (Nicaea, Ephesus, Chalcedon, the rise of Islam, Iconoclasm, 1054, Cluny, crusades and military orders, friars and Waldensians, the Western Schism, Wycliffe and Hus, the Council of Florence and the fall of Constantinople, Luther, Zwingli/Calvin and the Anabaptists, the Church of England, Jesuits and Trent, the Chinese Rites controversy, Puritans). Each chapter: hear each side (lines tagged 原话 / 史实大意 / 传说 / 争议), sort claims to the side that held them, cast your own vote, guess which way a region goes, then watch the map recolour and the denomination tree grow a branch. Religious orders appear as badges on the map. Each chapter's vote stands alone; the ending reviews what you chose in each chapter. | 中文, English |
| [行商 Caravan](apps/xingshang/) | [▶ Play](https://loolos.github.io/ideas/apps/xingshang/) | Historical trading voyages with a level picker and zoomable maps from Natural Earth data. Level 1 「开元驼队」: a Tang-era Sogdian caravan between Chang'an and Samarkand; pick companions whose skill slots stop bandits, officials, weather and disease over eight round trips. Level 2 「圣马可商船」: a Venetian merchant ship in the mid-15th-century Mediterranean; over ten one-way trips choose the next port, trade part or all of the hold, and put the crew on the right posts. The whole crew's stats add up against each danger, and whoever holds the matching post counts three times. Level 3 「万里茶道」: a Shanxi tea house in the mid-19th century; on a map of the tea road from Wuyi to Kyakhta every point sends its tea on at once, and each season you move your few managers to the worst jam. Later you pay to open new roads: another place to buy (Anhua) and two more markets that want different tea (Fuzhou and Urga); where roads fork you set how much goes each way. | 中文, English |
| [双柱志 Between the Pillars](apps/iberia/) | [▶ Play](https://loolos.github.io/ideas/apps/iberia/) | Timeline atlas of the Iberian Peninsula and the north shore of Morocco, from the first humans at Atapuerca to the 2030 World Cup, in 30 eras. Each era has a map of its states or peoples (rough borders painted over Natural Earth coastlines, the same colour for a kingdom in every era), plus its cultures and numbered key events pinned on the map. Tap an area to see who held it, tap an event to fly to its place; a toggle shows today's borders for reference. | 中文, English |
| [Tapas 小酒馆](apps/tapas/) | [▶ Play](https://loolos.github.io/ideas/apps/tapas/) | Light placement puzzle on a 4×4 tavern floor: drag real Spanish tapas next to guests, who pay when full and tip more for dishes they love; each plate holds one to three portions, visibly shrinks with every bite and is cleared after two rounds; from round 5 some guests want several tastes. Five levels, each opened by one star in the one before: six dishes, then drinks that pass food on to guests further away, then the rest of the menu and extra tips for classic pairings, then picky guests who waste a bite and cost money next to a dish they cannot stand, then a big paella now and then that feeds all eight places around it, where neighbours chat and tip more; a picture without words shows what is new, and level 2 starts with a guided round. 10 rounds each, chain animation, 12 dishes with Chinese and Spanish names. Dishes are drawn in code for now (`apps/tapas/art.tsx`). | 中文, English |
| [骰定半岛 Dice of Iberia](apps/reconquista/) | [▶ Play](https://loolos.github.io/ideas/apps/reconquista/) | Dice allocation game in five levels. Level 1, on a map of the Iberian Peninsula: it is 711. A short lesson with a single road takes the Umayyad army across the Strait; then each month you roll your dice and share them between the fronts (two dice each) and the treasury. The first of three fronts is free, the others are opened with coins. A front moves as many steps as it beats the enemy's open dice by, or back; before a city the surplus adds up until it falls, at a coin a month for supplies. An army that stays in the city it just took can be besieged there and lose it again. Coins buy more dice, each dearer than the last; Córdoba brings one, Seville a second treasury square, the other cities coins. Six cities in 36 months. Level 2, Covadonga in 722: you are Pelayo, with few dice in the mountains. The western road narrows from three dice a side to one, so let the enemy into the gorge, ambush him there or on the slope to destroy his dice for good, hold a walled town in the south, buy dice or upgrade them (+2 beside a die with the same number, or +2 in the mountains), then break out and take Gijón before his new dice arrive. A win opens the hard game, which starts with two dice instead of three. Level 3 is Simancas in 939 with two allies, level 4 the civil war of the caliphate in 1009. Level 5, Toledo in 1085: take tribute or take cities while a countdown runs, then hold Toledo for five months against the Almoravids. The history is there to unfold. | 中文, English |
| [文明对垒 Clash of Civilizations](apps/civ-clash/) | [▶ Play](https://loolos.github.io/ideas/apps/civ-clash/) | Auto-battler of rival civilizations on a 50×150 grid. You only place and upgrade buildings, anywhere in your own 50×15 zone; soldiers march around sea and rocks, fight and storm the enemy city by fixed rules, one turn every half second. First battle: Rome (legionaries, velites, cavalry) against Carthage (spearmen, slingers, elephants), either side, three difficulties. After about 8 minutes the higher score wins. Civilizations and maps are data (`data.ts`, `maps.ts`); `node tools/balance-clash.mjs` lets computers play each other to check the balance. | 中文, English |
| [字卡雨 Card Drill](apps/card-drill/) | [▶ Play](https://loolos.github.io/ideas/apps/card-drill/) | Flash cards for hiragana, katakana and Taiwanese bopomofo (single symbols, readings in Latin letters) and 20 common Spanish verbs (four tenses, all persons, against English) in short games: a quiz race, two-column matching where combos add time, a tile board against the clock and ever denser falling cards, and a longer siege where soldiers, whole words and vanishing signs march down and must be read in order, with gifts that add time, slow, clear or weaken. Each has its own list of best rounds, and signs that look alike often appear together. Spanish verbs use the quiz, the falling cards, a siege where each form is built from a stem and an ending, and a cannon: swipe a dial to the form that fills the gap in a sentence and fire at falling fruit; a wrong form jams it, a whole tense without a mistake fires a spread shot. Ask symbol to reading, reading to symbol or both; cards you miss come up more often in every game. Decks are data files in `apps/card-drill/decks/`. | 中文, English |

## Disclaimer

This repository and the site built from it are a personal hobby project, made only for fun,
learning and experimentation. They are not intended for any commercial use. The apps are
provided as is, with no guarantees. Works, stories and characters that apps refer to (for
example *Dream of the Red Chamber*) belong to their respective authors and traditions; they
are used here only for non-commercial play.
