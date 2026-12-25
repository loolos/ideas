// The five maps of 洪水来了. Each level builds a fresh World: terrain, houses,
// inlets, the day-by-day inflow of each river and, for the coast, the sea level.
import { tx } from '../../shared/i18n';
import { D, HOUSE_HP, MAX_GROUND, W, idx, type Cell, type World } from './sim';

export interface Level {
  id: string;
  name: string;
  /** One line for the level list. */
  short: string;
  /** What is special here; shown when the level starts. */
  intro: string;
  /** How to win it; shown in the help dialog. */
  tip: string;
  build: () => World;
}

type Grid = number[][]; // [y][x]

function grid(f: (x: number, y: number) => number): Grid {
  return Array.from({ length: D }, (_, y) => Array.from({ length: W }, (_, x) => f(x, y)));
}

interface Spec {
  id: string;
  name: string;
  ground: Grid;
  houses: Array<[number, number]>;
  inlets: number[][];
  inflow: number[][];
  sea?: number[];
  coins: number;
  energyGoal: number;
  /** Cells of landslide debris: [x, y, height, floor]. */
  soft?: Array<[number, number, number, number]>;
  /** Starting water: [x, y, surface level]. */
  water?: Array<[number, number, number]>;
  intro: string;
}

function makeWorld(s: Spec): World {
  const cells: Cell[] = [];
  for (let y = 0; y < D; y++) {
    for (let x = 0; x < W; x++) {
      const g = Math.max(0, Math.min(MAX_GROUND, Math.round(s.ground[y][x])));
      cells.push({ ground: g, water: 0, dam: 0, gateOpen: false, house: 0, power: 0 });
    }
  }
  for (const [x, y, h, floor] of s.soft ?? []) {
    const c = cells[idx(x, y)];
    c.ground = h;
    c.soft = floor;
  }
  for (const [x, y] of s.houses) cells[idx(x, y)].house = HOUSE_HP;
  for (const [x, y, level] of s.water ?? []) {
    const c = cells[idx(x, y)];
    c.water = Math.max(0, level - c.ground);
  }
  return {
    level: s.id,
    name: s.name,
    days: s.inflow[0].length,
    inflow: s.inflow,
    inlets: s.inlets,
    sea: s.sea ?? null,
    energyGoal: s.energyGoal,
    cells,
    day: 1,
    coins: s.coins,
    energyTotal: 0,
    energyToday: 0,
    housesStart: s.houses.length,
    log: [s.intro],
    over: false,
  };
}

/** Fill the river bed cells along a centre line with a little water. */
function riverWater(rx: (y: number) => number, depth: number, ground: Grid, from = 0, to = D - 1) {
  const out: Array<[number, number, number]> = [];
  for (let y = from; y <= to; y++) out.push([rx(y), y, ground[y][rx(y)] + depth]);
  return out;
}

const row0 = (...xs: number[]) => xs.map((x) => idx(x, 0));

// 1. 山谷小村: the first map. A gorge above the village is a natural dam site.
function valley(): World {
  const rx = (y: number) => Math.round(6.5 + 2.4 * Math.sin(y / 3 + 0.3));
  const ground = grid((x, y) => {
    const dist = Math.abs(x - rx(y));
    const base = 5 - (4 * y) / (D - 1);
    let g: number;
    if (dist === 0) g = base - 2;
    else if (dist === 1) g = base - 1;
    else if (y >= 4 && y <= 6) g = base + Math.min(dist - 1, 3) * 1.6;
    else if (y <= 3 && dist <= 5) g = base - 1;
    else if (dist <= 4) g = base;
    else g = base + (dist - 4);
    if ((x * 7 + y * 13) % 11 === 0 && dist > 1) g += 1;
    return g;
  });
  const houses = ([[9, -1, 2], [10, -1, 3], [11, 1, 2], [12, 1, 3], [14, -1, 2], [15, -1, 3], [15, 1, 2], [16, 1, 3]] as const).map(
    ([y, side, dist]) => [rx(y) + side * dist, y] as [number, number],
  );
  const g = ground.map((r) => r.map((v) => Math.round(Math.max(0, v))));
  return makeWorld({
    id: 'valley',
    name: tx('山谷小村', 'Valley Village'),
    ground,
    houses,
    inlets: [row0(rx(0) - 1, rx(0), rx(0) + 1)],
    inflow: [[8, 10, 12, 16, 12, 20, 28, 20, 16, 32, 48, 64, 44, 28, 20, 16, 60, 80, 44, 20]],
    coins: 12,
    energyGoal: 300,
    water: riverWater(rx, 0.6, g),
    intro: tx('上游来水了。修堤、挖渠、筑坝，保住村子。', 'Water is coming down the valley. Build levees, channels and dams to save the village.'),
  });
}

// 2. 双河汇流: two rivers with storms on different days meet at the town.
function twinRivers(): World {
  const left = (y: number) => Math.round(2 + (5 * y) / 9 + 0.8 * Math.sin(y / 1.5));
  const right = (y: number) => Math.round(11.5 - (4.5 * y) / 9 - 0.6 * Math.sin(y / 1.7));
  const main = (y: number) => Math.round(7 + 1.6 * Math.sin((y - 9) / 2.6));
  const ground = grid((x, y) => {
    const base = 6 - (4.5 * y) / (D - 1);
    if (y < 9) {
      const l = left(y);
      const r = right(y);
      const mid = (l + r) / 2;
      const own = x <= mid ? l : r; // the river on this side of the ridge
      const dist = Math.abs(x - own);
      if (dist === 0) return base - 2;
      if (dist === 1) return base - 1;
      // A gorge on each river: the left one at row 4, the right one at row 5.
      if ((y === 4 && x <= mid) || (y === 5 && x > mid)) return base + 4;
      if (y <= 3 && dist <= 3) return base - 1; // basins above the gorges
      const ridge = x > l && x < r ? Math.min(x - l, r - x) * 1.2 : 0;
      return base + ridge + Math.max(0, dist - 3) * 0.8;
    }
    const dist = Math.abs(x - main(y));
    if (dist === 0) return base - 2;
    if (dist === 1) return base - 1;
    return base + Math.max(0, dist - 3) * 0.8;
  });
  const g = ground.map((r) => r.map((v) => Math.round(Math.max(0, v))));
  const houses: Array<[number, number]> = [
    [main(11) - 2, 11], [main(11) + 3, 11], [main(12) + 2, 12], [main(13) - 3, 13],
    [main(14) - 2, 14], [main(15) + 2, 15], [main(16) - 2, 16],
  ];
  return makeWorld({
    id: 'twin',
    name: tx('双河汇流', 'Two Rivers'),
    ground,
    houses,
    inlets: [row0(left(0), left(0) + 1), row0(right(0) - 1, right(0))],
    inflow: [
      [6, 8, 10, 17, 27, 38, 42, 29, 17, 10, 8, 8, 10, 23, 35, 39, 25, 13],
      [6, 6, 8, 8, 10, 13, 18, 29, 39, 42, 31, 17, 10, 14, 29, 39, 38, 18],
    ],
    coins: 14,
    energyGoal: 800,
    water: [...riverWater(left, 0.5, g, 0, 8), ...riverWater(right, 0.5, g, 0, 8), ...riverWater(main, 0.6, g, 9)],
    intro: tx('东西两条河在镇上汇合。两边的雨不在同一天来，最后几天会一起涨。', 'An east river and a west river meet in the town. Their rains fall on different days, but at the end both rise together.'),
  });
}

// 3. 分洪区: a low empty basin beside the river can take the flood peak.
function basin(): World {
  const rx = (y: number) => Math.round(5 + Math.sin(y / 4));
  const ground = grid((x, y) => {
    const base = 5 - (3.5 * y) / (D - 1);
    const r = rx(y);
    const dist = x - r;
    if (dist === 0) return base - 2;
    if (Math.abs(dist) === 1) return base - 1;
    if (dist < 0) return base + Math.max(0, -dist - (y >= 12 ? 4 : 1)) * 0.7;
    if (y >= 3 && y <= 11) {
      if (dist === 2) return base + 2; // natural bank between river and basin
      if (x === W - 1) return base + 3;
      return Math.max(0, base - 4); // the basin floor
    }
    if ((y === 12 || y === 2) && dist >= 2) return base + 2; // basin rim
    if (x === W - 1) return base + 3;
    return base + (dist >= 5 ? 1 : 0);
  });
  const g = ground.map((r) => r.map((v) => Math.round(Math.max(0, v))));
  const houses: Array<[number, number]> = [
    [rx(13) - 2, 13], [rx(14) - 3, 14], [rx(15) - 2, 15], [rx(16) - 3, 16],
    [rx(13) + 3, 13], [rx(14) + 2, 14], [rx(15) + 4, 15], [rx(16) + 2, 16],
  ];
  return makeWorld({
    id: 'basin',
    name: tx('分洪区', 'Flood Basin'),
    ground,
    houses,
    inlets: [row0(rx(0) - 1, rx(0), rx(0) + 1)],
    inflow: [[13, 15, 18, 25, 38, 31, 20, 18, 50, 81, 106, 70, 38, 25, 20, 63, 95, 50]],
    coins: 10,
    energyGoal: 0,
    water: riverWater(rx, 0.6, g),
    intro: tx('河东边有一大片没人住的洼地。洪峰来时，能不能让它替村子装水？', 'East of the river lies a wide, empty lowland. Can it hold the flood peak instead of the village?'),
  });
}

// 4. 海边小城: the river meets the sea, and storm surges push sea water in.
function coast(): World {
  const rx = (y: number) => Math.round(7 + 2 * Math.sin(y / 3.5));
  const ground = grid((x, y) => {
    const base = 4.5 - (3.2 * y) / (D - 1);
    const dist = Math.abs(x - rx(y));
    if (y >= 13 && (x <= 2 || x >= 11)) return 6 + Math.abs(x - 6.5) * 0.3; // headlands
    if (dist === 0) return base - 2;
    if (dist === 1) return base - 1;
    if (y >= 3 && y <= 5) return base + Math.min(dist - 1, 3) * 1.6; // gorge
    if (y <= 2 && dist <= 5) return base - 1; // basin
    if (dist <= 4) return base;
    return base + (dist - 4);
  });
  const g = ground.map((r) => r.map((v) => Math.round(Math.max(0, v))));
  const houses: Array<[number, number]> = [
    [rx(10) - 2, 10], [rx(12) + 2, 12], [rx(13) - 3, 13], [rx(14) + 2, 14],
    [rx(15) - 2, 15], [rx(15) + 3, 15], [rx(16) + 3, 16],
  ];
  return makeWorld({
    id: 'coast',
    name: tx('海边小城', 'Seaside Town'),
    ground,
    houses,
    inlets: [row0(rx(0) - 1, rx(0), rx(0) + 1)],
    inflow: [[8, 10, 12, 14, 18, 22, 26, 18, 14, 12, 12, 16, 18, 22, 26, 24, 16, 12]],
    sea: [0, 0, 0, 0, 0, 1, 2.5, 1, 0, 0, 0, 0, 0, 1, 3, 2.5, 1, 0],
    coins: 16,
    energyGoal: 150,
    water: riverWater(rx, 0.6, g),
    intro: tx('河在城边入海。天气预报里的「海潮」高过岸边，海水就会倒灌进城。', 'The river meets the sea beside the town. When the forecast tide is higher than the shore, the sea flows in.'),
  });
}

// 5. 堰塞湖: a landslide has blocked the gorge; the lake behind it will burst.
function landslide(): World {
  const rx = (y: number) => Math.round(6.5 + 1.5 * Math.sin(y / 3));
  const ground = grid((x, y) => {
    const base = 6 - (4.5 * y) / (D - 1);
    const dist = Math.abs(x - rx(y));
    if (dist === 0) return base - 2;
    if (dist === 1) return base - 1;
    if (y >= 6 && y <= 7) return base + Math.min(dist - 1, 4) * 2.2; // gorge
    if (y <= 5 && dist <= 5) return base - 1; // the valley that became a lake
    if (dist <= 4) return base;
    return base + (dist - 4);
  });
  const g = ground.map((r) => r.map((v) => Math.round(Math.max(0, v))));
  // Debris fills the gorge at row 7 up to 11, with a low point of 10 over the old river.
  const soft: Array<[number, number, number, number]> = [];
  for (let x = 0; x < W; x++) {
    if (g[7][x] < 11) soft.push([x, 7, x === rx(7) ? 10 : 11, g[7][x]]);
  }
  const water: Array<[number, number, number]> = [];
  for (let y = 0; y <= 6; y++) for (let x = 0; x < W; x++) water.push([x, y, 9.5]);
  const houses: Array<[number, number]> = [
    [rx(10) - 2, 10], [rx(11) + 2, 11], [rx(12) - 3, 12], [rx(13) + 3, 13],
    [rx(14) - 2, 14], [rx(15) + 2, 15], [rx(16) - 3, 16], [rx(16) + 3, 16],
  ];
  return makeWorld({
    id: 'landslide',
    name: tx('堰塞湖', 'Landslide Lake'),
    ground,
    houses,
    inlets: [row0(rx(0) - 1, rx(0), rx(0) + 1)],
    inflow: [[26, 28, 30, 32, 34, 34, 32, 30, 28, 26, 24, 22, 20, 18, 16]],
    coins: 12,
    energyGoal: 0,
    soft,
    water: [...water, ...riverWater(rx, 0.5, g, 8)],
    intro: tx('山崩堵住了峡谷，后面憋成一个湖，每天还在涨。水一漫过土石坝就会越冲越大。', 'A landslide has blocked the gorge and the lake behind it rises every day. Once water runs over the rubble, the gap tears wider and wider.'),
  });
}

export const LEVELS: Level[] = [
  {
    id: 'valley',
    name: tx('山谷小村', 'Valley Village'),
    short: tx('第一关：一条河，一个峡谷', 'Level 1: one river, one gorge'),
    intro: tx('上游来水了。修堤、挖渠、筑坝，保住村子。', 'Water is coming down the valley. Build levees, channels and dams to save the village.'),
    tip: tx('峡谷是筑坝的好地方。坝两边要加高到和坝一样高，再开闸发电。', 'The gorge is a good place for a dam. Raise both sides as high as the dam, then open the gate for power.'),
    build: valley,
  },
  {
    id: 'twin',
    name: tx('双河汇流', 'Two Rivers'),
    short: tx('两条河的洪峰错开到来', 'Two rivers, peaks on different days'),
    intro: tx('东西两条河在镇上汇合。两边的雨不在同一天来，最后几天会一起涨。', 'An east river and a west river meet in the town. Their rains fall on different days, but at the end both rise together.'),
    tip: tx('看两条河各自的预报。先拦住正在涨的那条，把另一条放走；两边各有一处窄口可以筑坝。', 'Read each river’s forecast. Hold back the one that is rising and let the other run. Each has a narrow spot for a dam.'),
    build: twinRivers,
  },
  {
    id: 'basin',
    name: tx('分洪区', 'Flood Basin'),
    short: tx('把洪水引进没人的洼地', 'Lead the flood into the empty lowland'),
    intro: tx('河东边有一大片没人住的洼地。洪峰来时，能不能让它替村子装水？', 'East of the river lies a wide, empty lowland. Can it hold the flood peak instead of the village?'),
    tip: tx('挖开河和洼地之间的土埂，挖到比平时水面稍高一点：小水照常走河道，洪水自己漫进洼地。', 'Cut the bank between river and lowland to just above the normal water level: low water stays in the river, floods spill over.'),
    build: basin,
  },
  {
    id: 'coast',
    name: tx('海边小城', 'Seaside Town'),
    short: tx('风暴潮从海上倒灌', 'A storm surge from the sea'),
    intro: tx('河在城边入海。天气预报里的「海潮」高过岸边，海水就会倒灌进城。', 'The river meets the sea beside the town. When the forecast tide is higher than the shore, the sea flows in.'),
    tip: tx('沿海边加高一道海堤；河口筑坝当挡潮闸，涨潮关闸、退潮开闸。关闸时河水出不去，上游最好也有个水库。', 'Raise a sea wall along the shore. Dam the river mouth as a tide gate: close at high tide, open at low. A closed gate traps the river, so a reservoir upstream helps.'),
    build: coast,
  },
  {
    id: 'landslide',
    name: tx('堰塞湖', 'Landslide Lake'),
    short: tx('山崩堵江，湖水随时会决口', 'A blocked river, a lake about to burst'),
    intro: tx('山崩堵住了峡谷，后面憋成一个湖，每天还在涨。水一漫过土石坝就会越冲越大。', 'A landslide has blocked the gorge and the lake behind it rises every day. Once water runs over the rubble, the gap tears wider and wider.'),
    tip: tx('趁湖水还没涨满，早点在土石坝上挖一条小口子，让湖水慢慢泄；水头越低，冲得越慢。下游也可以先加固堤防。', 'Before the lake is full, cut a small notch in the rubble dam so it drains slowly: the lower the water, the slower it erodes. Strengthen the levees downstream too.'),
    build: landslide,
  },
];

export function levelById(id: string): Level {
  return LEVELS.find((l) => l.id === id) ?? LEVELS[0];
}
