# 洪水来了 Flood Is Coming: design

## Idea

Water comes down a valley every day; the player shapes the land to keep a village dry.
Turn based: plan with a budget, then press "过一天" and watch the day's water flow.

## World (`sim.ts`)

- 14 × 18 grid of columns (a simplified 3D voxel world: a height field). Each column has
  whole-block ground height and fractional water depth on top.
- Upstream is row 0: the day's inflow enters at three inlet cells. Water leaves the map
  over the downstream edge (last row). Other edges are walls.
- Map: a meandering river with a channel 1–2 blocks deep, a flat flood plain, a narrow
  gorge (rows 4–6, a natural dam site) and a basin above it (a natural reservoir).
  8 houses on the flood plain.
- Flow: each of 180 substeps per day, water moves to each lower 4-neighbour at
  `K × surface drop × conveyance`, where conveyance grows with depth (deep channels carry
  more). Outflow is scaled so a cell never gives more water than it has.
- Houses: water deeper than 0.35 blocks floods a house; two floods destroy it.

## Player tools

| Tool | Cost | Effect |
|---|---|---|
| 加高 raise | 1 | ground +1 (dikes) |
| 挖低 dig | 1 | ground −1 (channels); digging a dam removes it |
| 筑坝 dam | 5 | a 4-block dam with a sluice gate, closed when built |
| 闸门 gate | free | open/close a dam. Open: water passes at most 0.1 per substep through a turbine; energy = flow × head across the dam |

Income: 3 per day + 1 per 20 energy. Start with 12.

## Days

20 days with a fixed inflow schedule (dry start, storms on days 10–13, a bigger storm on
days 17–19), shown as a 3-day forecast.

Balance targets (checked with a headless script): doing nothing loses 2 houses; ring
dikes that get overtopped make houses worse off (pits); a gorge dam with its sides raised
(≈35 coins) and the gate open saves all 8 and makes ~300+ energy.

Stars: 3 = all houses and energy ≥ 300; 2 = at most one lost; 1 = at least half kept.

## View (`render.ts`)

Isometric blocks on a canvas, rotatable in quarter turns, or a flat top view with ground
heights printed in each cell (easier to tap; drag to paint raise/dig). Tap picks the
front-most column under the finger. The whole game fits one phone screen; the map starts fitted to its box and zooms to 3×; when zoomed,
touch drags scroll the map.

Two ways to build: tap a cell first, then press tools (each press acts on that cell), or
press a tool first and tap cells. Pressing the active tool again deselects it.

## Levels (`levels.ts`)

Same 14 × 18 grid; each level builds its own terrain, houses, inlets and day-by-day inflow.
Balance checked with headless scripts (doing nothing vs. the intended plan).

| Level | Mechanic | Do nothing | Intended plan |
|---|---|---|---|
| 山谷小村 | one river, a gorge for a reservoir | 6/8 | gorge dam, raised sides, gate open: 8/8 |
| 双河汇流 | two rivers (two inflow series) whose storms come on different days, then together | 4/7 | dam both gorges: 6/7, plus dikes with the spare coins |
| 分洪区 | an empty basin beside the river, closed by a natural bank | 4/8 | dig a cut in the bank before the peak: 8/8 |
| 海边小城 | `sea` level per day; above the beach the sea pours in over the outlet edge | 1/7 | sea wall + tide gate at the mouth (shut while the sea is higher): 6/7 |
| 堰塞湖 | `soft` landslide debris: flow over it above `ERODE_MIN_Q` per substep wears it down, so a breach runs away | 3/8 | dig a wide shallow spillway (3 cells) on day 1: 8/8; one narrow notch: 6/8; too late: 0/8 |

Stars: 3 = every house (and the level's energy goal, if any); 2 = at most one lost; 1 = at
least half kept. Best stars are saved per level.

## Ideas after the MVP

- More maps, random weather, levee breaches of the player's own dikes.
- Proper reservoir gate levels (partly open), spillways, water wheels on fast rivers.
- Farmland that wants some water (irrigation) so not all water is bad.
- Undo across days, replays, per-map best scores.
