# Sanguozhi Cao Cao Zhuan (三国志曹操传) assets

Sprites, portraits and maps extracted from the owner's own copy of the game, for
private prototyping only. All art belongs to KOEI. Do not publish these files,
do not import them into any app under `apps/` (that would ship them in the Pages
build), and keep this repository private while they are here.

Nothing in the build reads this folder.

## Layout

| Folder | Contents |
| --- | --- |
| `01_头像/` | 228 portraits, 64×80. Named `<id>_<people who use it>.png`; `faces.json` lists the people per face id. |
| `02_兵种/通用兵种/<group>/<id>_<side>/` | Generic unit sprites, one folder per sprite, one PNG per frame. Sides: 敌军红 enemy, 友军黄 ally, 我军蓝 player. Groups 00–20 are 步兵, 骑兵, 弓兵, 弓骑兵, 武术家, 贼兵, 炮车 (tiers 1–3); 30/31 are tiger/bear tamers; groups named 未命名组 are not identified yet. |
| `02_兵种/专属造型/<id>/` | Unique sprites (heroes, dancers, ghosts…), same frame layout. |
| `03_地图/整图/` | All 58 battle maps, full size, 48 px grid. |
| `03_地图/拼图索引/` | Per map: size in tiles, terrain id per tile (`.json` and `_terrain.csv`). Tile (x, y) is the 48×48 crop at (x·48, y·48) of the full map. |
| `03_地图/地形图块库/<terrain>/` | Up to 192 visually distinct 48×48 tiles per terrain type, picked from all maps, plus a `_<terrain>_合集.png` sheet (16 per row). `tiles.json` gives each tile's source map and position. |
| `03_地图/小地图/` | Minimap per battle map. |
| `04_道具图标/` | 32×32 item sprites and the icon bitmaps from the game DLLs (magenta = transparent). |
| `05_剧情场景/` | All 115 story backgrounds, 640×400: 0–39 outdoor camps and cities, 40–113 interiors (halls, studies, gates) and landscapes, 114 the world map. |
| `06_数据/` | Game tables as CSV (UTF-8, opens in Excel) and JSON: 武将 people, 道具 items, 兵种名 class names, 地形效果_百分比 / 地形移动消耗 terrain bonus and move cost per class, 策略 strategies, and the raw per-tier class table. See "Data tables" below. |
| `07_范围/` | Attack ranges (攻击范围, 16) and strategy areas (策略范围, 10): the game's 64×64 diagram plus `范围.json` with each as a grid. |
| `08_特效/` | 58 battle effect animations (fire, rocks, tornado, ice, sparkles…): one folder of frames each, a strip, and `meff.json` with raw playback steps. |
| `09_地图标记/` | Overlay pieces drawn on battle maps (range highlights, shore and grass edges, fire, tents, bridges), 48 px wide. Cut at transparent rows, so a few touching pieces share one file; `_Mark_整条.png` is the whole strip. |
| `10_音频/` | 21 music tracks (`BGM/`, mp3) and 89 sound effects (`音效/`, wav). |
| `tools/` | The scripts that produced all of this. |

### Unit frames

Every frame PNG has transparency. Right-facing frames are the left-facing ones
mirrored (`(翻转)` files). `_mov_整条.png` etc. are the original strips.

- `mov` (48×48, 11): down walk ×2, up walk ×2, left walk ×2, idle down/up/left, weak ×2
- `atk` (64×64, 12): attack down ×4, up ×4, left ×4
- `spc` (48×48, 5): guard down/up/left, hit, cheer

### Terrain ids

0 平原, 1 草原, 2 树林, 3 荒地, 4 山地, 5 岩山, 6 山崖, 7 雪原, 8 桥梁, 9 浅滩,
10 沼泽, 11 池塘, 12 小河, 13 大河, 14 栅栏, 15 城墙, 16 城内, 17 城门, 18 城池,
19 关隘, 20 鹿砦, 21 树木, 22 兵营, 23 民居, 24 宝物库, 25 水池, 26 火, 27 船,
28 祭坛, 29 地下 (names read from `Ekd5.exe`).

## Data tables

From `Data.e5`. Field names are given only where the meaning was checked; other
bytes are kept as hex in the last column.

- 武将: name, face id, and five abilities (能力1–5). The order is most likely
  武力, 统率, 智力, 敏捷, 运气, but this is not confirmed. byte15/byte16 are unknown.
- 道具: name, type (0 sword, 2 spear, …), power, icon id.
- 兵种名: the 27 class categories and the 53 tier names, from `Ekd5.exe`.
- 地形效果_百分比 / 地形移动消耗: one row per category, one column per terrain.
  An empty move cost means impassable.
- 策略: name and MP cost.

## File formats (for re-extracting)

1. The distributed `三国志曹操传.exe` is a Wise installer: after the 12 KB stub,
   files are raw deflate streams each followed by a CRC32 (`tools/wise.py`,
   `wise2.py`). Stream 0 is the install script; the 4 bytes before each
   `%MAINDIR%\…` path are that file's CRC, which recovers the names (`name.py`).
2. Most `.e5` files are KOEI `Ls12` archives: 16-byte magic, 256-byte
   dictionary, entry table of big-endian (packed size, size, offset) ending in 0,
   then a bitstream. A code is n leading 1-bits, then n more bits; code < 256 is
   a dictionary byte, otherwise a back-reference of distance code−256 and length
   (next code)+3 (`tools/ls11.c`).
3. Images are 8-bit indexed. Palettes store each colour as (G, B, R). Indices 0–9
   are the transparent key, 0–173 are shared, 174–245 belong to the map or scene.
   Faces and units use `Spalet.e5` entry 0; map *i* uses `Spalet.e5` entry *i*;
   scene *i* uses `Pmpalet.e5` entry *i*.
   `Mmap.e5` scenes are 640×400: entries 0–39 and 114 are stored row by row,
   entries 40–113 as 8×8 blocks, 80 blocks per row.
4. `Hm<i>.e5` is the map stored as 48×48 tiles, row by row. The first two bytes
   of `Hexzmap.e5` entry *i* are its width and height in 16 px units; the rest is
   one terrain byte per 48 px tile.
5. `Meff.e5` entries: byte 0 is the number of playback steps, bytes 8–15 are
   width and height (u32 LE), then 20 bytes per step after a 20-byte header,
   then the frames (8-bit, width×height each) to the end of the entry.
6. `Effarea.e5` and `Hitarea.e5` entries are 64×64 images: 7×7 grids of 9 px
   cells or 11×11 grids of 6 px cells.
7. `Mark.e5` is not compressed: one 48-pixel-wide image, 8-bit.
8. The person table is `Data.e5` entry 0: 32-byte records, GBK name first, face
   id at byte 13.
