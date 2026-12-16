// Cross-section model. The section is a row of columns; each column is a stack of
// solid cells (bottom first) with some water on top and air above that. Columns
// never have gaps, which keeps every rule simple.
import type { Localized } from '../../shared/i18n';
import { ROCKS, isLoose, isMelt, type Mat } from './rocks';

export const W = 10;
export const H = 12;
/** Rock whose top is in the highest rows weathers into gravel. */
const HIGH = H - 3;
/** Glaciers only form on columns at least this tall. */
const GLACIER = 8;

export interface Cell {
  m: Mat;
  /** Holds fossils. */
  f?: boolean;
  /** Carried and laid down by water (will not be carried again). */
  d?: boolean;
  /** Time steps since the cell formed. */
  a: number;
}

/** Tectonic setting of a column, set by the last compression or extension there. */
export type Regime = 'calm' | 'arc' | 'rift';

export interface Column {
  solid: Cell[];
  water: number;
  regime: Regime;
}

export interface World {
  cols: Column[];
  /** Time steps so far (each is about ten million years). */
  eras: number;
}

export type Tool =
  | 'look'
  | 'volcano'
  | 'water'
  | 'weather'
  | 'life'
  | 'compress'
  | 'extend'
  | 'fault'
  | 'evaporate'
  | 'glacier'
  | 'time';

/** A line in the event log. */
export type Note = Localized;

const nm = (m: Mat) => ROCKS[m].name;
const zh = (m: Mat) => nm(m).zh;
const en = (m: Mat) => nm(m).en;

export const cell = (m: Mat, extra: Partial<Cell> = {}): Cell => ({ m, a: 0, ...extra });

function cloneWorld(w: World): World {
  return {
    eras: w.eras,
    cols: w.cols.map((c) => ({ water: c.water, regime: c.regime, solid: c.solid.map((s) => ({ ...s })) })),
  };
}

/** Material at (row from top, column), or null for air / 'water'. */
export function at(w: World, row: number, col: number): Cell | 'water' | null {
  const c = w.cols[col];
  const h = H - 1 - row;
  if (h < c.solid.length) return c.solid[h];
  if (h < c.solid.length + c.water) return 'water';
  return null;
}

/** Number of solid cells above index i in a column. */
const coverAbove = (c: Column, i: number) => c.solid.length - 1 - i;

/** Lets water run downhill, then levels each lake so its surface is as flat as cells allow. */
export function settleWater(w: World) {
  for (const c of w.cols) {
    const over = c.solid.length + c.water - H;
    if (over > 0) c.water = Math.max(0, c.water - over);
  }
  for (let round = 0; round < 20; round++) {
    runDownhill(w);
    if (!levelLakes(w)) break;
  }
}

const top = (w: World, i: number) => w.cols[i].solid.length + w.cols[i].water;

function runDownhill(w: World) {
  for (let guard = 0; guard < 2000; guard++) {
    let moved = false;
    for (let i = 0; i < W; i++) {
      if (w.cols[i].water === 0) continue;
      // Prefer the lower neighbour.
      const nbrs = [i - 1, i + 1].filter((n) => n >= 0 && n < W).sort((a, b) => top(w, a) - top(w, b));
      for (const n of nbrs) {
        if (top(w, n) + 1 < top(w, i)) {
          w.cols[i].water--;
          w.cols[n].water++;
          moved = true;
          break;
        }
      }
    }
    if (!moved) return;
  }
}

/** Refills each run of wet columns from the bottom up. Returns whether anything moved. */
function levelLakes(w: World): boolean {
  let changed = false;
  for (let i = 0; i < W; ) {
    if (w.cols[i].water === 0) {
      i++;
      continue;
    }
    let j = i;
    while (j + 1 < W && w.cols[j + 1].water > 0) j++;
    const run = w.cols.slice(i, j + 1);
    const before = run.map((c) => c.water);
    let volume = before.reduce((a, b) => a + b, 0);
    run.forEach((c) => (c.water = 0));
    while (volume > 0) {
      let best = -1;
      run.forEach((c, k) => {
        if (c.solid.length + c.water >= H) return;
        if (best < 0 || c.solid.length + c.water < run[best].solid.length + run[best].water) best = k;
      });
      if (best < 0) break;
      run[best].water++;
      volume--;
    }
    if (run.some((c, k) => c.water !== before[k])) changed = true;
    i = j + 1;
  }
  return changed;
}

/** Puts a cell on top of a column's solid stack (under any water). */
function pushTop(w: World, ci: number, c: Cell): boolean {
  const col = w.cols[ci];
  if (col.solid.length >= H) return false;
  col.solid.push(c);
  if (col.solid.length + col.water > H) col.water = H - col.solid.length;
  return true;
}

const contactMeta: Partial<Record<Mat, Mat>> = {
  limestone: 'marble',
  shale: 'hornfels',
  sandstone: 'quartzite',
  coal: 'anthracite',
};

const pressureMeta: Partial<Record<Mat, Mat>> = {
  shale: 'slate',
  slate: 'schist',
  schist: 'gneiss',
  granite: 'gneiss',
  sandstone: 'quartzite',
  limestone: 'marble',
  conglomerate: 'metaconglomerate',
  basalt: 'greenschist',
  pillow: 'greenschist',
  andesite: 'greenschist',
  gabbro: 'greenschist',
  tuff: 'greenschist',
  coal: 'anthracite',
  hornfels: 'schist',
};

const weatherTo: Partial<Record<Mat, Mat | 'gone'>> = {
  granite: 'sand',
  gneiss: 'sand',
  sandstone: 'sand',
  quartzite: 'sand',
  conglomerate: 'gravel',
  metaconglomerate: 'gravel',
  basalt: 'mud',
  pillow: 'mud',
  andesite: 'mud',
  gabbro: 'mud',
  greenschist: 'mud',
  schist: 'mud',
  shale: 'mud',
  slate: 'mud',
  hornfels: 'mud',
  tuff: 'mud',
  limestone: 'gone',
  marble: 'gone',
  coal: 'gone',
  anthracite: 'gone',
  gypsum: 'gone',
  halite: 'gone',
  aeolian: 'sand',
  tillite: 'gravel',
};

const lithify: Partial<Record<Mat, Mat>> = {
  sand: 'sandstone',
  mud: 'shale',
  gravel: 'conglomerate',
  shells: 'limestone',
  peat: 'coal',
  ash: 'tuff',
  dune: 'aeolian',
  till: 'tillite',
};

export interface Result {
  ok: boolean;
  notes: Note[];
}

const fail = (zh: string, enText: string): Result => ({ ok: false, notes: [{ zh, en: enText }] });

/** In-between pictures of the step being applied, for animation. Null when not recording. */
let frames: World[] | null = null;

/** Records the world as it is now (with water settled) as an animation frame. */
function snap(w: World) {
  if (!frames) return;
  const copy = cloneWorld(w);
  settleWater(copy);
  frames.push(copy);
}

/**
 * Applies a tool at (row, col) to a copy of the world. Returns the new world, or the old one if
 * nothing happened, plus in-between frames to animate (the last frame is not the final world).
 */
export function apply(w0: World, tool: Tool, row: number, col: number): { world: World; frames: World[] } & Result {
  const w = cloneWorld(w0);
  frames = [];
  const r = run(w, tool, row, col);
  const steps = frames;
  frames = null;
  if (r.ok) settleWater(w);
  return { world: r.ok ? w : w0, frames: r.ok ? steps : [], ...r };
}

function run(w: World, tool: Tool, row: number, ci: number): Result {
  const c = w.cols[ci];
  const notes: Note[] = [];
  switch (tool) {
    case 'look':
      return { ok: false, notes: [] };

    case 'volcano': {
      const h = H - 1 - row;
      if (h < c.solid.length - 1 && h >= 0) {
        const old = c.solid[h];
        if (isMelt(old.m)) return fail('这里已经是岩浆了。', 'This is already molten.');
        c.solid[h] = cell('magma');
        notes.push({
          zh: `岩浆侵入地下，熔掉了${zh(old.m)}。等时间流逝它会慢慢冷却。`,
          en: `Magma intrudes underground, melting the ${en(old.m).toLowerCase()}. Let time pass to cool it slowly.`,
        });
        return { ok: true, notes };
      }
      if (c.solid.length >= H) return fail('已经到顶了。', 'No room up here.');
      pushTop(w, ci, cell('lava'));
      for (const n of [ci - 1, ci + 1]) if (n >= 0 && n < W) pushTop(w, n, cell('ash'));
      notes.push(
        c.water > 0
          ? { zh: '水下火山喷发！熔岩遇水急冷，火山灰落在两旁。', en: 'An underwater eruption! Lava meets water; ash falls on both sides.' }
          : { zh: '火山喷发！熔岩流出地表，火山灰落在两旁。', en: 'Eruption! Lava pours out and ash falls on both sides.' },
      );
      return { ok: true, notes };
    }

    case 'water': {
      const room = H - c.solid.length - c.water;
      if (room <= 0) return fail('这里没有空间放水了。', 'No room for more water here.');
      c.water += Math.min(3, room);
      return {
        ok: true,
        notes: [{ zh: '引来水流，水往低处流，积成湖海。', en: 'Water flows in, runs downhill and pools into a lake or sea.' }],
      };
    }

    case 'weather': {
      if (c.water > 0) return fail('水下的岩石不会被风吹日晒。', 'Rock under water is not weathered.');
      const top = c.solid[c.solid.length - 1];
      if (!top) return fail('这里没有岩石。', 'There is no rock here.');
      if (isLoose(top.m)) return fail(`${zh(top.m)}已经是松散沉积物了。`, `${en(top.m)} is already loose.`);
      if (isMelt(top.m)) return fail('熔岩还没冷却。', 'The lava has not cooled yet.');
      const to = weatherTo[top.m];
      if (!to) return fail(`${zh(top.m)}不会被风化。`, `${en(top.m)} does not weather here.`);
      if (to === 'gone') {
        c.solid.pop();
        notes.push(
          top.m === 'coal' || top.m === 'anthracite'
            ? { zh: `${zh(top.m)}在空气中氧化分解，消失了。`, en: `The ${en(top.m).toLowerCase()} oxidises away.` }
            : { zh: `${zh(top.m)}被雨水溶蚀掉了（喀斯特作用）。`, en: `Rain dissolves the ${en(top.m).toLowerCase()} (karst).` },
        );
      } else {
        const high = c.solid.length >= HIGH;
        const product: Mat = high ? 'gravel' : to;
        c.solid[c.solid.length - 1] = cell(product);
        notes.push({
          zh: `风化：${zh(top.m)} → ${zh(product)}${high ? '（高山急流带来粗大的砾石）' : ''}。有水的地方，时间流逝时它会被冲进水里。`,
          en: `Weathering: ${en(top.m)} → ${en(product).toLowerCase()}${high ? ' (steep mountains make coarse gravel)' : ''}. If there is water, time will wash it in.`,
        });
      }
      return { ok: true, notes };
    }

    case 'life': {
      if (c.solid.length >= H) return fail('已经到顶了。', 'No room up here.');
      if (c.water >= 3) {
        pushTop(w, ci, cell('shells', { f: true }));
        notes.push({ zh: '海洋生物死后，贝壳沉到海底。', en: 'Sea creatures die and their shells sink to the floor.' });
      } else if (c.water > 0) {
        pushTop(w, ci, cell('peat'));
        notes.push({ zh: '浅水沼泽里的植物倒下，堆成泥炭。', en: 'Swamp plants fall into the shallow water and pile up as peat.' });
      } else {
        pushTop(w, ci, cell('mud', { f: true }));
        notes.push({
          zh: '动物死在泛滥平原上，骨骼留在泥里。要尽快掩埋才能变成化石。',
          en: 'An animal dies on the floodplain; its bones lie in the mud. Bury it quickly to make a fossil.',
        });
      }
      return { ok: true, notes };
    }

    case 'compress':
    case 'extend': {
      let changed = 0;
      for (const n of [ci - 1, ci, ci + 1]) {
        if (n < 0 || n >= W) continue;
        const col = w.cols[n];
        const amount = n === ci ? 2 : 1;
        if (tool === 'compress') {
          col.regime = 'arc';
          for (let k = 0; k < amount; k++) col.solid.unshift({ ...col.solid[0], f: false, a: 0 });
          while (col.solid.length > H - 1) col.solid.pop();
          col.solid.forEach((s, i) => {
            if (coverAbove(col, i) < 2) return;
            const lith = lithify[s.m];
            const base = lith ?? s.m;
            const to = pressureMeta[base];
            if (to) {
              col.solid[i] = { m: to, a: 0 };
              changed++;
            } else if (lith) {
              col.solid[i] = { ...s, m: lith };
            }
          });
        } else {
          col.regime = 'rift';
          for (let k = 0; k < amount && col.solid.length > 2; k++) col.solid.shift();
        }
      }
      notes.push(
        tool === 'compress'
          ? {
              zh: `板块挤压：地壳隆起成山，深处的岩石受压变质（${changed} 格）。`,
              en: `Plates collide: the crust rises into mountains and ${changed} buried cells are metamorphosed.`,
            }
          : { zh: '地壳拉伸：中间断陷成裂谷（地堑）。', en: 'The crust stretches: the middle drops into a rift valley (graben).' },
      );
      return { ok: true, notes };
    }

    case 'fault': {
      // Everything from the tapped column to the right edge is pushed up one cell.
      for (let n = ci; n < W; n++) {
        const col = w.cols[n];
        col.solid.unshift({ ...col.solid[0], f: false, a: 0 });
        while (col.solid.length > H - 1) col.solid.pop();
      }
      return {
        ok: true,
        notes: [
          {
            zh: '地震！岩层沿断层断开，右边的地块被抬高了 1 格，同一层岩石出现了错位。',
            en: 'Earthquake! The rock breaks along a fault and the block on the right rises one cell, offsetting the layers.',
          },
        ],
      };
    }

    case 'evaporate': {
      // A tap on the lake or on its shore (salt crusts form at the edge as it shrinks).
      const wetAt = c.water > 0 ? ci : [ci - 1, ci + 1].find((n) => w.cols[n]?.water > 0);
      if (wetAt === undefined) return fail('这里没有水可以蒸发。', 'There is no water here to evaporate.');
      let a = wetAt;
      let b = wetAt;
      while (a > 0 && w.cols[a - 1].water > 0) a--;
      while (b < W - 1 && w.cols[b + 1].water > 0) b++;
      for (let n = a; n <= b; n++) w.cols[n].water--;
      let left = 0;
      for (let n = a; n <= b; n++) left += w.cols[n].water;
      const salt: Mat = left >= 3 ? 'gypsum' : 'halite';
      pushTop(w, ci, cell(salt));
      return {
        ok: true,
        notes: [
          salt === 'gypsum'
            ? { zh: '烈日下湖水蒸发，水越来越咸，先析出了石膏。', en: 'The sun evaporates the lake; the water gets saltier and gypsum crystallises first.' }
            : { zh: '湖快干了，盐度极高，析出了岩盐（食盐）。', en: 'The lake is nearly dry and very salty: rock salt crystallises.' },
        ],
      };
    }

    case 'glacier': {
      if (c.water > 0 || c.solid.length < GLACIER) {
        return fail(`冰川只在高山上形成（至少 ${GLACIER} 格高，不在水下）。`, `Glaciers only form on high mountains (${GLACIER}+ cells, not under water).`);
      }
      const top = c.solid.pop();
      if (!top) return fail('这里没有岩石。', 'There is no rock here.');
      const nbrs = [ci - 1, ci + 1].filter((n) => n >= 0 && n < W);
      const low = nbrs.reduce((best, n) => (w.cols[n].solid.length < w.cols[best].solid.length ? n : best), nbrs[0]);
      pushTop(w, low, cell('till'));
      return {
        ok: true,
        notes: [
          {
            zh: `冰川刨蚀山顶的${zh(top.m)}，把碎石推到山下堆成冰碛物。`,
            en: `The glacier scrapes away the ${en(top.m).toLowerCase()} and pushes the rubble downhill as till.`,
          },
        ],
      };
    }

    case 'time':
      return passTime(w);
  }
}

function passTime(w: World): Result {
  const notes: Note[] = [];
  const made = new Map<Mat, number>();
  let total = 0;
  const count = (m: Mat) => {
    total++;
    made.set(m, (made.get(m) ?? 0) + 1);
  };

  // 1. Molten rock cools. Intrusions bake their neighbours.
  w.cols.forEach((col, ci) => {
    col.solid.forEach((s, i) => {
      if (s.m === 'lava') {
        const to: Mat = col.water > 0 && i === col.solid.length - 1 ? 'pillow' : col.regime === 'arc' ? 'andesite' : 'basalt';
        col.solid[i] = cell(to);
        count(to);
      } else if (s.m === 'magma') {
        const to: Mat = col.regime === 'rift' ? 'gabbro' : 'granite';
        col.solid[i] = cell(to);
        count(to);
        const around: Array<[number, number]> = [
          [ci, i - 1],
          [ci, i + 1],
          [ci - 1, i],
          [ci + 1, i],
        ];
        for (const [x, y] of around) {
          const t = w.cols[x]?.solid[y];
          const meta = t && contactMeta[t.m];
          if (t && meta) {
            w.cols[x].solid[y] = cell(meta);
            count(meta);
          }
        }
      }
    });
  });

  if (total) snap(w);

  // 2. Water carries weathered sediment to the nearest water.
  const wet = w.cols.map((c, i) => (c.water > 0 ? i : -1)).filter((i) => i >= 0);
  let carried = 0;
  if (wet.length) {
    w.cols.forEach((col, ci) => {
      if (col.water > 0) return;
      for (;;) {
        const top = col.solid[col.solid.length - 1];
        if (!top || !['sand', 'mud', 'gravel'].includes(top.m) || top.d || top.f) break;
        const target = wet.reduce((best, x) => (Math.abs(x - ci) < Math.abs(best - ci) ? x : best), wet[0]);
        if (w.cols[target].solid.length >= H) break;
        col.solid.pop();
        pushTop(w, target, { m: top.m, d: true, a: 0 });
        carried++;
        snap(w);
      }
    });
    settleWater(w);
  } else {
    // A desert: with no water anywhere, wind heaps weathered sand into dunes.
    let dunes = 0;
    for (const col of w.cols) {
      const top = col.solid[col.solid.length - 1];
      if (top?.m === 'sand' && !top.d) {
        col.solid[col.solid.length - 1] = { m: 'dune', d: true, a: 0 };
        dunes++;
      }
    }
    if (dunes) {
      notes.push({ zh: `没有水，风把砂堆成了沙丘（${dunes} 格）。`, en: `With no water, wind piles the sand into dunes (${dunes} cells).` });
      snap(w);
    }
  }
  if (carried) notes.push({ zh: `流水把 ${carried} 格沉积物搬进水里。`, en: `Water carries ${carried} cell(s) of sediment into the water.` });

  const before = total;

  // 3. Buried or settled sediment turns to rock.
  for (const col of w.cols) {
    col.solid.forEach((s, i) => {
      const to = lithify[s.m];
      if (!to) return;
      const buried = coverAbove(col, i) > 0;
      const settled = s.a >= 1 && (s.d || col.water > 0) && s.m !== 'peat' && s.m !== 'dune';
      if (buried || settled) {
        col.solid[i] = { m: to, f: s.f, a: 0 };
        count(to);
      }
    });
  }

  if (total > before) snap(w);

  // 4. Karst: groundwater dissolves limestone below the water table into caves;
  //    caves left above it are decorated by dripping water.
  const table = waterTable(w);
  for (const col of w.cols) {
    for (let i = col.solid.length - 2; i >= 0; i--) {
      const s = col.solid[i];
      if (s.m === 'cave' && s.a >= 1 && i >= table) {
        col.solid[i] = cell('dripcave');
        count('dripcave');
      }
    }
    if (col.water > 0) continue; // seawater does not eat limestone; groundwater under land does
    for (let i = Math.min(table, col.solid.length - 1) - 1; i >= 0; i--) {
      if (col.solid[i].m === 'limestone' && coverAbove(col, i) > 0) {
        col.solid[i] = cell('cave');
        count('cave');
        break; // one cell per column per step: caves grow slowly
      }
    }
  }

  for (const col of w.cols) for (const s of col.solid) s.a++;
  w.eras++;

  const list = [...made.entries()];
  if (list.length) {
    notes.push({
      zh: `形成了：${list.map(([m, n]) => `${zh(m)}×${n}`).join('、')}。`,
      en: `Formed: ${list.map(([m, n]) => `${en(m)} ×${n}`).join(', ')}.`,
    });
  }
  notes.unshift({ zh: '一千万年过去了……', en: 'Ten million years pass…' });
  return { ok: true, notes };
}

/** Height of the groundwater surface: the highest water surface in the section (0 if dry). */
export function waterTable(w: World): number {
  let table = 0;
  for (const c of w.cols) if (c.water > 0) table = Math.max(table, c.solid.length + c.water);
  return table;
}

// ---------- Goals ----------

export type Goal =
  | { kind: 'count'; m: Mat; n: number }
  | { kind: 'surface'; m: Mat }
  | { kind: 'fossil'; m: Mat }
  | { kind: 'above'; top: Mat; bottom: Mat }
  | { kind: 'buried'; m: Mat }
  | { kind: 'peak'; h: number }
  | { kind: 'depth'; n: number }
  | { kind: 'offset'; m: Mat; n: number }
  | { kind: 'core'; seq: Mat[] };

const topIndexOf = (c: Column, m: Mat) => c.solid.map((s) => s.m).lastIndexOf(m);

/** Whether a column holds these rocks in this order from the bottom up (other rock may lie between). */
function coreMatches(c: Column, seq: Mat[]): boolean {
  let k = 0;
  for (const s of c.solid) if (k < seq.length && s.m === seq[k]) k++;
  return k === seq.length;
}

function countOf(w: World, m: Mat) {
  let n = 0;
  for (const c of w.cols) for (const s of c.solid) if (s.m === m) n++;
  return n;
}

export function goalMet(w: World, g: Goal): boolean {
  switch (g.kind) {
    case 'count':
      return countOf(w, g.m) >= g.n;
    case 'surface':
      return w.cols.some((c) => c.water === 0 && c.solid[c.solid.length - 1]?.m === g.m);
    case 'fossil':
      return w.cols.some((c) => c.solid.some((s) => s.m === g.m && s.f));
    case 'above':
      return w.cols.some((c) => {
        const lo = c.solid.findIndex((s) => s.m === g.bottom);
        return lo >= 0 && c.solid.some((s, i) => i > lo && s.m === g.top);
      });
    case 'buried':
      return w.cols.some((c) => c.solid.some((s, i) => s.m === g.m && coverAbove(c, i) > 0));
    case 'peak':
      return Math.max(...w.cols.map((c) => c.solid.length)) >= g.h;
    case 'depth':
      return Math.max(...w.cols.map((c) => c.water)) >= g.n;
    case 'offset':
      for (let i = 0; i + 1 < W; i++) {
        const a = topIndexOf(w.cols[i], g.m);
        const b = topIndexOf(w.cols[i + 1], g.m);
        if (a >= 0 && b >= 0 && Math.abs(a - b) >= g.n) return true;
      }
      return false;
    case 'core':
      return w.cols.some((c) => coreMatches(c, g.seq));
  }
}

export function goalText(g: Goal): Localized {
  switch (g.kind) {
    case 'count':
      return { zh: `${zh(g.m)} ${g.n} 格以上`, en: `${g.n}+ cells of ${en(g.m).toLowerCase()}` };
    case 'surface':
      return { zh: `地表露出${zh(g.m)}`, en: `${en(g.m)} exposed at the surface` };
    case 'fossil':
      return { zh: `含化石的${zh(g.m)}`, en: `${en(g.m)} with fossils` };
    case 'above':
      return { zh: `同一列中${zh(g.top)}在${zh(g.bottom)}之上`, en: `${en(g.top)} above ${en(g.bottom).toLowerCase()} in one column` };
    case 'buried':
      return { zh: `埋在地下的${zh(g.m)}`, en: `${en(g.m)} buried underground` };
    case 'peak':
      return { zh: `山峰高达 ${g.h} 格`, en: `A peak ${g.h} cells high` };
    case 'depth':
      return { zh: `水深 ${g.n} 格以上`, en: `Water ${g.n}+ cells deep` };
    case 'offset':
      return { zh: `断层把${zh(g.m)}层错开 ${g.n} 格以上`, en: `A fault offsets the ${en(g.m).toLowerCase()} by ${g.n}+ cells` };
    case 'core':
      return {
        zh: `钻孔岩芯自下而上：${g.seq.map(zh).join(' → ')}`,
        en: `Drill core, bottom to top: ${g.seq.map(en).join(' → ')}`,
      };
  }
}

/** Every material present in the world. */
export function materialsIn(w: World): Set<Mat> {
  const out = new Set<Mat>();
  for (const c of w.cols) for (const s of c.solid) out.add(s.m);
  return out;
}
