// Height-field water simulation for 洪水来了 (Flood Is Coming).
// The world is a W×D grid of columns. Each column has a ground height (whole
// blocks) and a water depth (fractional blocks) on top. Water moves between the
// four neighbours towards lower water surfaces, so it pools, spills and drains
// like a simplified 3D voxel world.

export const W = 14;
export const D = 18;
export const DAYS = 20;
export const SUBSTEPS = 180;
export const MAX_GROUND = 14;
export const DAM_RISE = 4;
/** Most water an open dam gate passes per substep. */
export const GATE_Q = 0.1;
/** Water deeper than this on a house floods it. */
export const FLOOD_DEPTH = 0.35;
export const HOUSE_HP = 2;
/** Energy needed for one extra coin of income. */
export const ENERGY_PER_COIN = 20;
/** Energy for the third star. */
export const ENERGY_GOAL = 300;

export type Tool = 'raise' | 'dig' | 'dam' | 'gate';

export const COST: Record<Exclude<Tool, 'gate'>, number> = { raise: 1, dig: 1, dam: 5 };

export interface Cell {
  ground: number;
  water: number;
  /** 0 = none; otherwise the dam's rise above the ground. */
  dam: number;
  gateOpen: boolean;
  house: number; // 0 = none, otherwise remaining hp
  /** Energy made by this dam's turbine today. */
  power: number;
}

export interface World {
  cells: Cell[];
  day: number; // 1-based day about to be played
  coins: number;
  energyTotal: number;
  energyToday: number;
  housesStart: number;
  log: string[];
  over: boolean;
}

/** Water entering at the upstream edge, per day, in blocks of water. */
export const INFLOW = [8, 10, 12, 16, 12, 20, 28, 20, 16, 32, 48, 64, 44, 28, 20, 16, 60, 80, 44, 20];

export function weatherName(q: number): string {
  if (q <= 24) return '晴';
  if (q <= 40) return '小雨';
  if (q <= 64) return '中雨';
  if (q <= 100) return '大雨';
  return '暴雨';
}

export const idx = (x: number, y: number) => y * W + x;

/** River centre line: upstream at y = 0, downstream at y = D - 1. */
export function riverX(y: number): number {
  return Math.round(6.5 + 2.4 * Math.sin(y / 3 + 0.3));
}

export const INLETS = [riverX(0) - 1, riverX(0), riverX(0) + 1];

/** Houses as [row, side, distance from the river]. */
const HOUSES: Array<[number, number, number]> = [
  [9, -1, 2], [10, -1, 3], [11, 1, 2], [12, 1, 3], [14, -1, 2], [15, -1, 3], [15, 1, 2], [16, 1, 3],
];

export function newWorld(): World {
  const cells: Cell[] = [];
  for (let y = 0; y < D; y++) {
    const rx = riverX(y);
    const base = 5 - (4 * y) / (D - 1);
    for (let x = 0; x < W; x++) {
      const dist = Math.abs(x - rx);
      let g: number;
      if (dist === 0) g = base - 2;
      else if (dist === 1) g = base - 1;
      else if (y >= 4 && y <= 6) g = base + Math.min(dist - 1, 3) * 1.6; // gorge: a natural dam site
      else if (y <= 3 && dist <= 5) g = base - 1; // basin above the gorge
      else if (dist <= 4) g = base; // flat flood plain
      else g = base + (dist - 4);
      if ((x * 7 + y * 13) % 11 === 0 && dist > 1) g += 1;
      g = Math.max(0, Math.min(MAX_GROUND, Math.round(g)));
      cells.push({ ground: g, water: 0, dam: 0, gateOpen: false, house: 0, power: 0 });
    }
  }
  for (const [y, side, dist] of HOUSES) {
    const c = cells[idx(riverX(y) + side * dist, y)];
    c.house = HOUSE_HP;
  }
  // Start with the river bed holding a little water.
  for (let y = 0; y < D; y++) cells[idx(riverX(y), y)].water = 0.6;
  return {
    cells,
    day: 1,
    coins: 12,
    energyTotal: 0,
    energyToday: 0,
    housesStart: HOUSES.length,
    log: ['上游来水了。修堤、挖渠、筑坝，保住村子。'],
    over: false,
  };
}

export function cloneWorld(w: World): World {
  return { ...w, cells: w.cells.map((c) => ({ ...c })), log: [...w.log] };
}

/** Height that blocks water: ground plus a closed dam. */
export function solid(c: Cell): number {
  return c.ground + (c.dam && !c.gateOpen ? c.dam : 0);
}

export function surface(c: Cell): number {
  return solid(c) + c.water;
}

/** Can the tool be used on cell i? Returns a reason when not. */
export function canUse(w: World, tool: Tool, i: number): string | null {
  const c = w.cells[i];
  if (w.over) return '本局已结束';
  if (tool === 'gate') return c.dam ? null : '这里没有坝';
  if (c.house) return '这里有房子';
  if (tool === 'dam' && c.dam) return '已经有坝了';
  if (tool === 'raise' && c.ground >= MAX_GROUND) return '已经最高了';
  if (tool === 'dig' && c.ground <= 0 && !c.dam) return '挖到基岩了';
  if (w.coins < COST[tool]) return '钱不够';
  return null;
}

export function apply(w: World, tool: Tool, i: number): void {
  const c = w.cells[i];
  if (tool === 'gate') {
    c.gateOpen = !c.gateOpen;
    return;
  }
  w.coins -= COST[tool];
  if (tool === 'raise') c.ground += 1;
  else if (tool === 'dam') c.dam = DAM_RISE;
  else if (c.dam) {
    c.dam = 0; // digging a dam removes it
    c.gateOpen = false;
  } else c.ground -= 1;
}

const NB: Array<[number, number]> = [[1, 0], [-1, 0], [0, 1], [0, -1]];
/** Flow per substep = K × surface drop × conveyance, where deeper water conveys more. */
const K = 0.08;
const MAX_CONVEY = 3;

/** One small flow step. `inflow` is added at the upstream inlets. */
export function substep(w: World, inflow: number): void {
  const { cells } = w;
  for (const x of INLETS) cells[idx(x, 0)].water += inflow / INLETS.length;
  const delta = new Float32Array(cells.length);
  for (let y = 0; y < D; y++) {
    for (let x = 0; x < W; x++) {
      const i = idx(x, y);
      const c = cells[i];
      if (c.water <= 1e-4) continue;
      const s = surface(c);
      const convey = Math.min(MAX_CONVEY, 0.3 + c.water);
      const outs: Array<[number, number]> = [];
      let total = 0;
      for (const [dx, dy] of NB) {
        const nx = x + dx;
        const ny = y + dy;
        let ns: number;
        let j = -1;
        if (nx < 0 || nx >= W || ny < 0) continue; // walls
        if (ny >= D) ns = solid(c) - 1; // downstream edge drains away
        else {
          j = idx(nx, ny);
          ns = surface(cells[j]);
        }
        const d = s - ns;
        if (d <= 0) continue;
        const f = K * d * convey;
        outs.push([j, f]);
        total += f;
      }
      if (total <= 0) continue;
      let cap = c.water;
      if (c.dam && c.gateOpen) cap = Math.min(cap, GATE_Q);
      const scale = total > cap ? cap / total : 1;
      for (const [j, f] of outs) {
        const q = f * scale;
        delta[i] -= q;
        if (j >= 0) delta[j] += q;
      }
      if (c.dam && c.gateOpen) {
        // Turbine: energy = flow × head across the dam.
        let hi = -Infinity;
        let lo = Infinity;
        for (const [dx, dy] of NB) {
          const nx = x + dx;
          const ny = y + dy;
          if (nx < 0 || nx >= W || ny < 0 || ny >= D) continue;
          const n = cells[idx(nx, ny)];
          if (n.dam) continue;
          const ns = surface(n);
          hi = Math.max(hi, ns);
          lo = Math.min(lo, ns);
        }
        const head = Math.max(0, hi - lo);
        const e = total * scale * head;
        c.power += e;
        w.energyToday += e;
      }
    }
  }
  for (let i = 0; i < cells.length; i++) {
    const c = cells[i];
    c.water = Math.max(0, c.water + delta[i] - 0.0008);
  }
}

export interface DayResult {
  flooded: number[];
  lost: number[];
  energy: number;
  income: number;
}

/** Bookkeeping at the end of a day, after all substeps ran. */
export function endDay(w: World, maxDepth: Float32Array): DayResult {
  const flooded: number[] = [];
  const lost: number[] = [];
  w.cells.forEach((c, i) => {
    if (c.house > 0 && maxDepth[i] > FLOOD_DEPTH) {
      c.house -= 1;
      if (c.house <= 0) {
        c.house = -1; // ruin
        lost.push(i);
      } else flooded.push(i);
    }
  });
  const energy = w.energyToday;
  const income = 3 + Math.floor(energy / ENERGY_PER_COIN);
  w.energyTotal += energy;
  w.energyToday = 0;
  w.coins += income;
  for (const c of w.cells) c.power = 0;
  const q = INFLOW[w.day - 1];
  let msg = `第${w.day}天 ${weatherName(q)}，来水 ${q}。`;
  if (lost.length) msg += ` ${lost.length} 座房子被冲毁！`;
  else if (flooded.length) msg += ` ${flooded.length} 座房子进水了。`;
  if (energy > 0.5) msg += ` 发电 ${energy.toFixed(0)}。`;
  msg += ` 收入 ${income}。`;
  w.log = [msg, ...w.log].slice(0, 30);
  w.day += 1;
  if (w.day > DAYS) w.over = true;
  return { flooded, lost, energy, income };
}

export function housesLeft(w: World): number {
  return w.cells.filter((c) => c.house > 0).length;
}

export function stars(w: World): number {
  const left = housesLeft(w);
  if (left === w.housesStart && w.energyTotal >= ENERGY_GOAL) return 3;
  if (left >= w.housesStart - 1) return 2;
  if (left >= w.housesStart / 2) return 1;
  return 0;
}

/** Runs a whole day without animation (used for tests and fast-forward). */
export function runDay(w: World): DayResult {
  const maxDepth = new Float32Array(w.cells.length);
  const q = INFLOW[w.day - 1];
  for (let s = 0; s < SUBSTEPS; s++) {
    substep(w, q / SUBSTEPS);
    w.cells.forEach((c, i) => {
      if (c.water > maxDepth[i]) maxDepth[i] = c.water;
    });
  }
  return endDay(w, maxDepth);
}
