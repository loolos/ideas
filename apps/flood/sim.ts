// Height-field water simulation for 洪水来了 (Flood Is Coming).
// The world is a W×D grid of columns. Each column has a ground height (whole
// blocks) and a water depth (fractional blocks) on top. Water moves between the
// four neighbours towards lower water surfaces, so it pools, spills and drains
// like a simplified 3D voxel world.
import { tx } from '../../shared/i18n';

export const W = 14;
export const D = 18;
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
/** Soft landslide ground lost per block of water flowing off it. */
export const ERODE = 0.6;
/** Flow over debris below this (per substep) is too slow to erode it. */
export const ERODE_MIN_Q = 0.06;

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
  /** Landslide debris: water flowing over it wears it down to this height. */
  soft?: number;
}

export interface World {
  level: string;
  name: string;
  days: number;
  /** Day-by-day inflow for each source (river), in blocks of water. */
  inflow: number[][];
  /** Inlet cells of each source. */
  inlets: number[][];
  /** Sea level outside the downstream edge per day, or null for a free outfall. */
  sea: number[] | null;
  /** Energy needed (with every house kept) for the third star. */
  energyGoal: number;
  cells: Cell[];
  day: number; // 1-based day about to be played
  coins: number;
  energyTotal: number;
  energyToday: number;
  housesStart: number;
  log: string[];
  over: boolean;
}

export function weatherName(q: number): string {
  if (q <= 24) return tx('晴', 'Clear');
  if (q <= 40) return tx('小雨', 'Light rain');
  if (q <= 64) return tx('中雨', 'Rain');
  if (q <= 100) return tx('大雨', 'Heavy rain');
  return tx('暴雨', 'Storm');
}

export function weatherIcon(q: number): string {
  if (q <= 24) return '☀️';
  if (q <= 40) return '🌦';
  if (q <= 64) return '🌧';
  return q <= 100 ? '⛈' : '🌊';
}

export const idx = (x: number, y: number) => y * W + x;

export function dayInflow(w: World, day = w.day): number {
  return w.inflow.reduce((sum, src) => sum + (src[day - 1] ?? 0), 0);
}

export function seaLevel(w: World, day = w.day): number | null {
  return w.sea ? (w.sea[day - 1] ?? null) : null;
}

export function cloneWorld(w: World): World {
  return { ...w, cells: w.cells.map((c) => ({ ...c })), log: [...w.log], inlets: w.inlets.map((l) => [...l]) };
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
  if (w.over) return tx('本局已结束', 'This game is over');
  if (tool === 'gate') return c.dam ? null : tx('这里没有坝', 'There is no dam here');
  if (c.house) return tx('这里有房子', 'There is a house here');
  if (tool === 'dam' && c.dam) return tx('已经有坝了', 'There is already a dam');
  if (tool === 'raise' && c.ground >= MAX_GROUND) return tx('已经最高了', 'Already as high as it goes');
  if (tool === 'dig' && c.ground <= 0 && !c.dam) return tx('挖到基岩了', 'You have hit bedrock');
  if (w.coins < COST[tool]) return tx('钱不够', 'Not enough coins');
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

/** One small flow step: today's inflow enters at the inlets, then water moves. */
export function substep(w: World): void {
  const { cells } = w;
  w.inlets.forEach((cellsOfSrc, k) => {
    const q = (w.inflow[k][w.day - 1] ?? 0) / SUBSTEPS;
    for (const i of cellsOfSrc) cells[i].water += q / cellsOfSrc.length;
  });
  const sea = seaLevel(w);
  const delta = new Float32Array(cells.length);
  for (let y = 0; y < D; y++) {
    for (let x = 0; x < W; x++) {
      const i = idx(x, y);
      const c = cells[i];
      if (y === D - 1 && sea !== null && sea > surface(c)) {
        // Storm surge: the sea pours in over the downstream edge.
        delta[i] += K * (sea - surface(c)) * Math.min(MAX_CONVEY, 0.3 + sea - solid(c));
      }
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
        if (ny >= D) ns = Math.max(solid(c) - 1, sea ?? -Infinity); // downstream edge drains away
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
      if (c.soft !== undefined && c.ground > c.soft) {
        // Water pouring over landslide debris cuts it down: the breach grows.
        c.ground = Math.max(c.soft, c.ground - ERODE * Math.max(0, total * scale - ERODE_MIN_Q));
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
    c.water = Math.max(0, c.water + delta[i] - 0.0008); // soaking in and evaporation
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
  const q = dayInflow(w);
  const sl = seaLevel(w);
  let msg = tx(`第${w.day}天 ${weatherName(q)}，来水 ${q}${sl !== null && sl > 0 ? `，海潮 ${sl}` : ''}。`, `Day ${w.day}: ${weatherName(q)}, inflow ${q}${sl !== null && sl > 0 ? `, tide ${sl}` : ''}.`);
  if (lost.length) msg += tx(` ${lost.length} 座房子被冲毁！`, ` Houses destroyed: ${lost.length}!`);
  else if (flooded.length) msg += tx(` ${flooded.length} 座房子进水了。`, ` Houses flooded: ${flooded.length}.`);
  if (energy > 0.5) msg += tx(` 发电 ${energy.toFixed(0)}。`, ` Power ${energy.toFixed(0)}.`);
  msg += tx(` 收入 ${income}。`, ` Income ${income}.`);
  w.log = [msg, ...w.log].slice(0, 30);
  w.day += 1;
  if (w.day > w.days) w.over = true;
  return { flooded, lost, energy, income };
}

export function housesLeft(w: World): number {
  return w.cells.filter((c) => c.house > 0).length;
}

export function stars(w: World): number {
  const left = housesLeft(w);
  if (left === w.housesStart && w.energyTotal >= w.energyGoal) return 3;
  if (left >= w.housesStart - 1) return 2;
  if (left >= w.housesStart / 2) return 1;
  return 0;
}

/** Runs a whole day without animation (used for tests and fast-forward). */
export function runDay(w: World): DayResult {
  const maxDepth = new Float32Array(w.cells.length);
  for (let s = 0; s < SUBSTEPS; s++) {
    substep(w);
    w.cells.forEach((c, i) => {
      if (c.water > maxDepth[i]) maxDepth[i] = c.water;
    });
  }
  return endDay(w, maxDepth);
}
