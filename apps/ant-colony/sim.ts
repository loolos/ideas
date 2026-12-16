/**
 * Ant colony simulation on a vertical cross-section grid.
 *
 * The world is W columns by H rows. Rows above G are air (with a dirt mound that grows as
 * diggers dump soil); rows from G down are soil. Ants walk through dug cells
 * underground and along the top of the ground above it.
 *
 * Colony logic, in short:
 * - Founding: a mated queen lands, digs a shaft and a chamber, seals herself in, lays a
 *   few eggs and raises the first (smaller) workers from her own body reserves.
 * - Brood: egg -> larva (must be fed several times) -> pupa -> worker.
 * - Division of labour uses a response-threshold model: each task has a stimulus
 *   (hungry larvae, low food stock, nest too small) and each ant a threshold that depends
 *   on its age (young ants nurse, middle-aged ants dig, old ants forage).
 * - The nest grows by a plan: when the colony needs more space, a new chamber and its
 *   tunnel are planned; diggers remove planned soil next to open cells and carry it out.
 * - Foragers search the surface, and ants carrying food home lay a pheromone trail that
 *   recruits others to the same spot.
 */

export const W = 48;
export const SKY = 12;
export const H = SKY + 72;
/** First soil row. */
export const G = SKY;
export const TICKS_PER_SEC = 20;
/** Ticks in one day; the last part of each day is night. */
export const DAY = 2400;
export const NIGHT_FROM = 0.72;

export const C_SOIL = 0;
export const C_DUG = 1;
const C_AIR = 2;
const C_MOUND = 3;

export type RoomKind = 'queen' | 'nursery' | 'food' | 'rest';
export interface Room {
  id: number;
  kind: RoomKind;
  cx: number;
  cy: number;
  cells: number[];
}

/** 0 seed, 1 crumb, 2 sugar, 3 insect, 4 dead spider */
export type FoodKind = 0 | 1 | 2 | 3 | 4;
const FOOD_AMOUNT: Record<FoodKind, number> = { 0: 3, 1: 6, 2: 10, 3: 16, 4: 12 };

export interface Item {
  id: number;
  x: number;
  kind: FoodKind;
  amount: number;
  max: number;
  /** Dropped by the player (vs. found naturally). */
  user: boolean;
  found: boolean;
}

export type Task = 'idle' | 'eat' | 'forage' | 'dig' | 'nurse' | 'rest' | 'fight' | 'plug';

export interface Ant {
  id: number;
  x: number;
  y: number;
  px: number;
  py: number;
  /** Ticks since the last action, for interpolation. */
  mt: number;
  ang: number;
  age: number;
  life: number;
  energy: number;
  size: number;
  task: Task;
  phase: string;
  timer: number;
  target: number;
  /** 0 nothing, 1 dirt, 2 food, 3 brood */
  carry: number;
  carryKind: number;
  carryId: number;
  dir: number;
  dead: number;
}

export interface Brood {
  id: number;
  /** 0 egg, 1 larva, 2 pupa */
  stage: number;
  t: number;
  fed: number;
  lastFed: number;
  cell: number;
  carrier: number;
  claim: number;
  small: boolean;
  /** Ticks spent under water. */
  wet: number;
}

export interface Grain {
  x: number;
  y: number;
  vx: number;
  vy: number;
}

export interface Spider {
  x: number;
  px: number;
  mt: number;
  hp: number;
  max: number;
  biteT: number;
  dir: number;
  age: number;
}

/** Where the sun is drawn, in cells, or null at night. */
export function sunPos(tick: number) {
  const t = (tick % DAY) / DAY;
  if (t >= NIGHT_FROM) return null;
  const p = Math.min(1, t / (NIGHT_FROM - 0.02));
  return { x: p * W, y: G * (0.85 - Math.sin(p * Math.PI) * 0.65) };
}

export interface Queen {
  x: number;
  y: number;
  px: number;
  py: number;
  mt: number;
  ang: number;
  phase: 'land' | 'dig' | 'found' | 'reign';
  energy: number;
  reserve: number;
  layT: number;
  feedT: number;
  digIdx: number;
  laid: number;
  claim: number;
}

export interface LogEntry {
  tick: number;
  key: string;
  arg?: string;
}

export interface Stats {
  day: number;
  night: boolean;
  workers: number;
  eggs: number;
  larvae: number;
  pupae: number;
  stock: number;
  roles: Record<'forage' | 'dig' | 'nurse' | 'rest' | 'fight', number>;
  dug: number;
  rooms: number;
  phase: Queen['phase'];
  raining: boolean;
  spider: boolean;
}

const ENERGY = 6000;
const LARVA_MEALS = 3;
const MAX_POP = 240;
const MOUND_MAX = 8;
const PERIOD_WORKER = 4;
const PERIOD_CARRY = 5;
const PERIOD_QUEEN = 7;

const idx = (x: number, y: number) => y * W + x;
const rnd = (n: number) => Math.floor(Math.random() * n);
const sign = (v: number) => (v > 0 ? 1 : v < 0 ? -1 : 0);
const NB = [-1, 1, -W, W];

type Goal = 'surface' | 'entrance' | 'dig' | 'food' | 'store' | 'nursery' | 'queen' | 'rest' | 'dry' | number;

export class Sim {
  tick = 0;
  E = 24;
  cells = new Uint8Array(W * H);
  planned = new Uint8Array(W * H);
  roomOf = new Int16Array(W * H).fill(-1);
  food = new Uint8Array(W * H);
  foodKind = new Uint8Array(W * H);
  mound = new Int16Array(W);
  pher = new Float32Array(W);
  rooms: Room[] = [];
  ants: Ant[] = [];
  brood: Brood[] = [];
  items: Item[] = [];
  queen!: Queen;
  log: LogEntry[] = [];
  nextId = 1;
  foundingPlan: number[] = [];
  spawnT = 600;
  opened = false;
  firstWorker = false;
  water = new Uint8Array(W * H);
  /** Rain ticks left. */
  rain = 0;
  /** Ticks since the rain began. */
  rainFor = 0;
  rainbowT = 0;
  spider: Spider | null = null;
  /** Things that happened, for achievements and easter eggs. */
  flags: Record<string, number> = {};
  crowned = false;
  queenTaps = 0;
  sunTaps = 0;
  shadesT = 0;
  partyT = 0;
  collapsed = false;
  /** Keep dropping player-style food by itself. */
  autoFood = false;
  autoT = 300;
  /** Soil in the air or rolling. Not saved. */
  grains: Grain[] = [];
  /** Not saved: recent sugar drops, and a stomp for the view to animate. */
  sugarTimes: number[] = [];
  stompFx: { x: number } | null = null;
  /** Bumped when open cells change (paths); terrainVer also when the mound changes. */
  ver = 0;
  terrainVer = 0;
  dynVer = 0;

  private fields = new Map<string, Int16Array>();
  private fieldsVer = -1;
  private fieldsDyn = -1;
  private toCell = new Map<number, Int16Array>();
  private toCellVer = -1;
  private cs = {
    stock: 0,
    hungryLarvae: 0,
    looseBrood: 0,
    queenHungry: false,
    planLeft: 0,
    items: 0,
    byTask: { forage: 0, dig: 0, nurse: 0, rest: 0 } as Record<string, number>,
    workers: 0,
    hasNursery: false,
  };

  static create(): Sim {
    const s = new Sim();
    for (let y = 0; y < G; y++) for (let x = 0; x < W; x++) s.cells[idx(x, y)] = C_AIR;
    s.E = 14 + rnd(W - 28);
    s.planFounding();
    const fromLeft = Math.random() < 0.5;
    const qx = fromLeft ? 1 : W - 2;
    s.queen = {
      x: qx,
      y: G - 1,
      px: qx,
      py: G - 1,
      mt: 0,
      ang: fromLeft ? 0 : Math.PI,
      phase: 'land',
      energy: 80,
      reserve: 140,
      layT: 120,
      feedT: 0,
      digIdx: 0,
      laid: 0,
      claim: 0,
    };
    s.say('land');
    return s;
  }

  // ---------- geometry helpers ----------

  surfY(x: number) {
    return G - 1 - this.mound[x];
  }

  isNight() {
    return (this.tick % DAY) / DAY >= NIGHT_FROM;
  }

  private open(i: number) {
    return i >= G * W && i < W * H && this.cells[i] === C_DUG;
  }

  private dry(i: number) {
    return this.open(i) && !this.water[i];
  }

  entranceOpen() {
    return this.cells[idx(this.E, G)] === C_DUG;
  }

  flag(name: string) {
    this.flags[name] = (this.flags[name] ?? 0) + 1;
  }

  private say(key: string, arg?: string) {
    this.log.push({ tick: this.tick, key, arg });
    if (this.log.length > 30) this.log.shift();
  }

  private ellipse(cx: number, cy: number, rx: number, ry: number) {
    const out: number[] = [];
    for (let dy = -ry; dy <= ry; dy++)
      for (let dx = -rx; dx <= rx; dx++) {
        const v = (dx / (rx + 0.5)) ** 2 + (dy / (ry + 0.5)) ** 2;
        if (v <= 1 && cy + dy >= G && cy + dy < H && cx + dx >= 0 && cx + dx < W) out.push(idx(cx + dx, cy + dy));
      }
    return out;
  }

  /** A jagged 4-connected path from (ax, ay) to (tx, ty), excluding the start. */
  private path(ax: number, ay: number, tx: number, ty: number) {
    const out: number[] = [];
    let x = ax;
    let y = ay;
    while (x !== tx || y !== ty) {
      const dx = tx - x;
      const dy = ty - y;
      if (Math.random() < Math.abs(dx) / (Math.abs(dx) + Math.abs(dy))) x += sign(dx);
      else y += sign(dy);
      out.push(idx(x, y));
    }
    return out;
  }

  private addRoom(kind: RoomKind, cx: number, cy: number, cells: number[]) {
    const room: Room = { id: this.rooms.length, kind, cx, cy, cells };
    this.rooms.push(room);
    for (const c of cells) {
      this.roomOf[c] = room.id;
      if (this.cells[c] === C_SOIL) this.planned[c] = 1;
    }
    return room;
  }

  private planFounding() {
    const E = this.E;
    const shaft: number[] = [];
    for (let y = G; y <= G + 6; y++) shaft.push(idx(E, y));
    const cx = E + rnd(5) - 2;
    const cy = G + 10;
    const tunnel = this.path(E, G + 6, cx, cy - 2);
    const room = this.addRoom('queen', cx, cy, this.ellipse(cx, cy, 3, 2));
    const end = tunnel.length ? tunnel[tunnel.length - 1] : shaft[shaft.length - 1];
    const ex = end % W;
    const ey = Math.floor(end / W);
    const roomCells = room.cells
      .filter((c) => !tunnel.includes(c))
      .sort((a, b) => Math.hypot((a % W) - ex, Math.floor(a / W) - ey) - Math.hypot((b % W) - ex, Math.floor(b / W) - ey));
    this.foundingPlan = [...shaft, ...tunnel.filter((c) => !shaft.includes(c)), ...roomCells];
    for (const c of this.foundingPlan) this.planned[c] = 1;
  }

  private nextKind(): RoomKind {
    const count = (k: RoomKind) => this.rooms.filter((r) => r.kind === k).length;
    if (!count('nursery')) return 'nursery';
    if (!count('food')) return 'food';
    const cellsOf = (k: RoomKind) => this.rooms.filter((r) => r.kind === k).reduce((n, r) => n + r.cells.length, 0);
    if (cellsOf('nursery') * 2 < this.brood.length + 6) return 'nursery';
    if (cellsOf('food') * 4 < this.cs.stock + 20) return 'food';
    return (['rest', 'nursery', 'food'] as const)[this.rooms.length % 3];
  }

  /** Plans one new chamber plus the tunnel that reaches it. Returns its kind, or null. */
  private expandPlan(): RoomKind | null {
    const kind = this.nextKind();
    const anchors: number[] = [];
    for (let i = (G + 1) * W; i < W * H; i++) if (this.cells[i] === C_DUG || this.planned[i]) anchors.push(i);
    if (!anchors.length) return null;
    const pref = { queen: 10, nursery: 24, food: 14, rest: 30 }[kind] + G + this.rooms.length * 2;
    let best: { cells: number[]; tunnel: number[]; cx: number; cy: number } | null = null;
    let bestScore = -Infinity;
    const rx = kind === 'rest' ? 3 : 4;
    const ry = 2;
    for (let k = 0; k < 80; k++) {
      const a = anchors[rnd(anchors.length)];
      const ax = a % W;
      const ay = Math.floor(a / W);
      const dir = Math.random() < 0.5 ? -1 : 1;
      const cx = ax + dir * (rx + 2 + rnd(7));
      const cy = ay + rnd(9) - 1;
      if (cx - rx < 1 || cx + rx > W - 2 || cy - ry < G + 4 || cy + ry > H - 2) continue;
      const cells = this.ellipse(cx, cy, rx, ry);
      if (!this.clear(cells, 2)) continue;
      const tunnel = this.path(ax, ay, cx - dir * rx, cy);
      if (tunnel.some((c) => this.roomOf[c] >= 0 && !cells.includes(c) && this.roomOf[c] !== this.roomOf[a])) continue;
      const score = -tunnel.length * 0.6 - Math.abs(cy - pref) * 0.35 + Math.random() * 3;
      if (score > bestScore) {
        bestScore = score;
        best = { cells, tunnel, cx, cy };
      }
    }
    if (!best) return null;
    for (const c of best.tunnel) if (this.cells[c] === C_SOIL) this.planned[c] = 1;
    this.addRoom(kind, best.cx, best.cy, best.cells);
    this.dynVer++;
    return kind;
  }

  private clear(cells: number[], r: number) {
    for (const c of cells) {
      const x = c % W;
      const y = Math.floor(c / W);
      for (let dy = -r; dy <= r; dy++)
        for (let dx = -r; dx <= r; dx++) {
          const nx = x + dx;
          const ny = y + dy;
          if (nx < 0 || nx >= W || ny < G || ny >= H) continue;
          const n = idx(nx, ny);
          if (this.cells[n] === C_DUG || this.planned[n]) return false;
        }
    }
    return true;
  }

  private dig(c: number) {
    this.cells[c] = C_DUG;
    this.planned[c] = 0;
    this.ver++;
    this.terrainVer++;
    if (c === idx(this.E, G) && this.queen.phase !== 'dig') {
      if (!this.opened) {
        this.opened = true;
        this.say('opened');
      } else if (this.collapsed) {
        this.collapsed = false;
        this.flag('rebuilt');
        this.say('rebuilt');
      } else this.say('reopened');
    }
    if (Math.floor(c / W) >= H - 10) this.flag('deep');
  }

  /** Drops one load of soil on the surface; it rolls down the mound until it rests. */
  /**
   * Lets go of one load of soil at column x, height y (rows). It falls under gravity,
   * rolls down any slope steeper than the soil can hold and settles on the mound.
   */
  dropDirt(x: number, y = this.surfY(Math.max(0, Math.min(W - 1, x))) + 0.4) {
    let c = Math.max(0, Math.min(W - 1, x));
    if (c === this.E) c += Math.random() < 0.5 ? -1 : 1;
    this.grains.push({ x: c + 0.5, y, vx: (Math.random() - 0.5) * 0.04, vy: -0.05 });
  }

  /** Top of the ground or mound in column c, in rows. */
  private ground(c: number) {
    return G - this.mound[c];
  }

  private stepGrains() {
    const next: Grain[] = [];
    for (const gr of this.grains) {
      gr.vy = Math.min(0.45, gr.vy + 0.025);
      gr.x = Math.max(0.01, Math.min(W - 0.01, gr.x + gr.vx));
      gr.y += gr.vy;
      const c = Math.floor(gr.x);
      if (c === this.E) {
        // Fell into the entrance hole.
        if (gr.y >= G - 0.2) {
          this.bury();
          continue;
        }
        next.push(gr);
        continue;
      }
      if (gr.y < this.ground(c)) {
        next.push(gr);
        continue;
      }
      // Landed: roll on if a neighbour is two or more lower (angle of repose).
      const h = this.mound[c];
      const opts = [c - 1, c + 1].filter((n) => {
        if (n < 0 || n >= W) return false;
        if (n === this.E) return h >= 3 && Math.random() < 0.25;
        return this.mound[n] < h;
      });
      if (opts.length || h >= MOUND_MAX) {
        const n = opts.length ? opts[rnd(opts.length)] : c + (c < this.E ? -1 : 1);
        if (n >= 0 && n < W) {
          gr.y = this.ground(c) - 0.05;
          gr.vy = 0;
          gr.vx = Math.sign(n - c) * 0.12;
          next.push(gr);
          continue;
        }
        if (h >= MOUND_MAX) continue;
      }
      this.mound[c]++;
      if (this.mound[c] === MOUND_MAX) this.flag('moundMax');
      this.cells[idx(c, G - this.mound[c])] = C_MOUND;
      this.terrainVer++;
    }
    this.grains = next;
    // Steep faces (after a stomp, or beside the entrance) slump now and then.
    if (this.tick % 25 === 0) {
      const c = rnd(W);
      const h = this.mound[c];
      if (c !== this.E && h > 0) {
        const lower = [c - 1, c + 1].filter((n) => n >= 0 && n < W && h - (n === this.E ? 0 : this.mound[n]) >= 3);
        if (lower.length) {
          const n = lower[rnd(lower.length)];
          this.cells[idx(c, G - h)] = C_AIR;
          this.mound[c]--;
          this.terrainVer++;
          this.grains.push({ x: c + 0.5, y: G - h, vx: Math.sign(n - c) * 0.12, vy: 0 });
        }
      }
    }
  }

  /** Loose soil slid into the entrance and blocked it; the workers will clear it. */
  private bury() {
    const ent = idx(this.E, G);
    if (this.cells[ent] !== C_DUG || this.queen.phase === 'land' || this.queen.phase === 'dig') return;
    this.cells[ent] = C_SOIL;
    this.planned[ent] = 1;
    this.water[ent] = 0;
    this.ver++;
    this.terrainVer++;
    for (const a of this.ants) if (!a.dead && a.x === this.E && a.y === G) this.place(a, this.E, G + 1);
    this.flag('buried');
    if (this.log[this.log.length - 1]?.key !== 'buried') this.say('buried');
  }

  // ---------- navigation ----------

  private bfs(targets: number[]) {
    const d = new Int16Array(W * H).fill(-1);
    const q = new Int32Array(W * H);
    let head = 0;
    let tail = 0;
    for (const t of targets)
      if (this.open(t) && d[t] < 0) {
        d[t] = 0;
        q[tail++] = t;
      }
    while (head < tail) {
      const c = q[head++];
      const x = c % W;
      for (const o of NB) {
        const n = c + o;
        if ((o === -1 && x === 0) || (o === 1 && x === W - 1)) continue;
        if (this.open(n) && d[n] < 0) {
          d[n] = d[c] + 1;
          q[tail++] = n;
        }
      }
    }
    return d;
  }

  private roomCells(kind: RoomKind) {
    const out: number[] = [];
    for (const r of this.rooms) if (r.kind === kind) for (const c of r.cells) if (this.open(c)) out.push(c);
    return out;
  }

  private broodAt() {
    const m = new Map<number, number>();
    for (const b of this.brood) if (!b.carrier) m.set(b.cell, (m.get(b.cell) ?? 0) + 1);
    return m;
  }

  private field(name: Exclude<Goal, 'surface' | number>): Int16Array {
    if (this.fieldsVer !== this.ver || this.fieldsDyn !== this.dynVer) {
      this.fields.clear();
      this.fieldsVer = this.ver;
      this.fieldsDyn = this.dynVer;
    }
    let f = this.fields.get(name);
    if (f) return f;
    let t: number[] = [];
    const queenRoom = this.roomCells('queen');
    switch (name) {
      case 'entrance':
        t = [idx(this.E, G)];
        break;
      case 'dig': {
        // While it rains the plugged entrance stays shut.
        const shut = this.rain > 0 ? idx(this.E, G) : -1;
        for (let i = G * W; i < W * H; i++) {
          if (this.cells[i] !== C_DUG) continue;
          const x = i % W;
          if (
            NB.some(
              (o) =>
                !((o === -1 && x === 0) || (o === 1 && x === W - 1)) &&
                i + o !== shut &&
                this.planned[i + o] &&
                this.cells[i + o] === C_SOIL,
            )
          )
            t.push(i);
        }
        break;
      }
      case 'dry':
        for (let i = G * W; i < W * H; i++) if (this.dry(i)) t.push(i);
        break;
      case 'food':
        for (let i = G * W; i < W * H; i++) if (this.food[i] > 0 && this.open(i)) t.push(i);
        break;
      case 'store': {
        const room = this.roomCells('food').filter((c) => !this.water[c]);
        t = (room.length ? room : queenRoom).filter((c) => this.food[c] < 4 && !this.water[c]);
        break;
      }
      case 'nursery': {
        const at = this.broodAt();
        const free = (c: number) => (at.get(c) ?? 0) < 2 && !this.water[c];
        t = this.roomCells('nursery').filter(free);
        if (!t.length) t = queenRoom.filter(free);
        if (!t.length) for (const r of this.rooms) t.push(...r.cells.filter((c) => this.open(c) && free(c)));
        break;
      }
      case 'queen':
        t = [idx(this.queen.x, this.queen.y)];
        break;
      case 'rest':
        t = this.roomCells('rest').filter((c) => !this.water[c]);
        if (!t.length) for (const r of this.rooms) if (r.kind !== 'food') t.push(...r.cells.filter((c) => this.dry(c)));
        break;
    }
    f = this.bfs(t);
    this.fields.set(name, f);
    return f;
  }

  private fieldTo(cell: number) {
    if (this.toCellVer !== this.ver) {
      this.toCell.clear();
      this.toCellVer = this.ver;
    }
    let f = this.toCell.get(cell);
    if (!f) {
      f = this.bfs([cell]);
      if (this.toCell.size > 200) this.toCell.clear();
      this.toCell.set(cell, f);
    }
    return f;
  }

  private place(a: { x: number; y: number }, x: number, y: number) {
    a.x = x;
    a.y = y;
  }

  /** One step toward a goal. Returns 1 when there, 0 when moving, -1 when unreachable. */
  private go(a: Ant | Queen, goal: Goal): number {
    const onSurf = a.y < G;
    if (goal === 'surface') {
      if (onSurf) return 1;
      const f = this.field('entrance');
      if (f[idx(a.x, a.y)] === 0) {
        this.place(a, a.x, this.surfY(a.x));
        return 0;
      }
      return this.descend(a, f);
    }
    if (onSurf) {
      if (a.x !== this.E) {
        const nx = a.x + sign(this.E - a.x);
        this.place(a, nx, this.surfY(nx));
        return 0;
      }
      if (this.cells[idx(this.E, G)] !== C_DUG) return -1;
      this.place(a, this.E, G);
      return goal === 'entrance' ? 1 : 0;
    }
    const f = typeof goal === 'number' ? this.fieldTo(goal) : this.field(goal);
    return this.descend(a, f);
  }

  private descend(a: Ant | Queen, f: Int16Array) {
    const i = idx(a.x, a.y);
    const d = f[i];
    if (d === 0) return 1;
    if (d < 0) return -1;
    const opts: number[] = [];
    const x = i % W;
    for (const o of NB) {
      if ((o === -1 && x === 0) || (o === 1 && x === W - 1)) continue;
      if (f[i + o] === d - 1) opts.push(i + o);
    }
    if (!opts.length) return -1;
    const n = opts[rnd(opts.length)];
    this.place(a, n % W, Math.floor(n / W));
    return 0;
  }

  private surfaceStep(a: Ant, dir: number) {
    const nx = Math.max(0, Math.min(W - 1, a.x + dir));
    this.place(a, nx, this.surfY(nx));
  }

  private wander(a: Ant) {
    const i = idx(a.x, a.y);
    const x = a.x;
    const opts = NB.filter((o) => !((o === -1 && x === 0) || (o === 1 && x === W - 1)) && this.open(i + o)).map((o) => i + o);
    if (opts.length) {
      const n = opts[rnd(opts.length)];
      this.place(a, n % W, Math.floor(n / W));
    }
  }

  // ---------- player ----------

  dropFood(x: number, kind: FoodKind): boolean {
    if (this.items.length >= 14) return false;
    const amount = FOOD_AMOUNT[kind];
    this.items.push({ id: this.nextId++, x: Math.max(0, Math.min(W - 1, x)), kind, amount, max: amount, user: true, found: false });
    if (this.isNight()) this.flag('midnight');
    if (kind === 2) {
      this.sugarTimes = [...this.sugarTimes.filter((t) => this.tick - t < 300), this.tick];
      if (this.sugarTimes.length >= 5) {
        this.sugarTimes = [];
        this.partyT = 900;
        this.flag('sugarParty');
        this.say('party');
      }
    }
    return true;
  }

  // ---------- simulation ----------

  step() {
    this.tick++;
    const night = this.isNight();
    if (this.tick % 20 === 1) this.updateColonyStats();
    for (let x = 0; x < W; x++) this.pher[x] *= 0.997;

    // Natural food shows up now and then during the day.
    if (!night && --this.spawnT <= 0) {
      this.spawnT = 300 + rnd(400);
      if (this.items.length < 10) {
        let x = rnd(W);
        if (Math.abs(x - this.E) < 4) x = (x + W / 2) % W;
        const kind: FoodKind = Math.random() < 0.15 ? 3 : 0;
        const amount = kind === 3 ? 10 : 3 + rnd(4);
        this.items.push({ id: this.nextId++, x, kind, amount, max: amount, user: false, found: false });
      }
    }

    if (this.autoFood && !night && --this.autoT <= 0) {
      this.autoT = 450 + rnd(450);
      if (this.items.length < 10) {
        let x = rnd(W);
        if (Math.abs(x - this.E) < 3) x = (x + W / 2) % W;
        const kind = (1 + rnd(3)) as FoodKind;
        const amount = FOOD_AMOUNT[kind];
        this.items.push({ id: this.nextId++, x, kind, amount, max: amount, user: false, found: false });
      }
    }
    this.stepGrains();
    this.stepWeather(night);
    this.stepSpider();
    if (this.partyT > 0) this.partyT--;
    if (this.shadesT > 0) this.shadesT--;
    if (this.rainbowT > 0) this.rainbowT--;

    this.stepQueen();
    this.stepBrood();
    for (const a of this.ants) this.stepAnt(a, night);
    if (this.ants.some((a) => a.dead === 1)) this.ants = this.ants.filter((a) => a.dead !== 1);
  }

  private updateColonyStats() {
    const cs = this.cs;
    let stock = 0;
    for (let i = G * W; i < W * H; i++) stock += this.food[i];
    cs.stock = stock;
    const nurseryRoom = this.roomCells('nursery');
    cs.hasNursery = nurseryRoom.length > 0;
    const nset = new Set(nurseryRoom);
    cs.hungryLarvae = this.brood.filter((b) => this.hungry(b) && !b.claim).length;
    cs.looseBrood = this.brood.filter((b) => this.loose(b, nset)).length;
    cs.queenHungry = this.queen.phase === 'reign' && this.queen.energy < 60 && !this.queen.claim;
    let left = 0;
    for (let i = G * W; i < W * H; i++) if (this.planned[i] && this.cells[i] === C_SOIL) left++;
    cs.planLeft = left;
    cs.items = this.items.length;
    const by = { forage: 0, dig: 0, nurse: 0, rest: 0, fight: 0 };
    let workers = 0;
    for (const a of this.ants) {
      if (a.dead) continue;
      workers++;
      if (a.task in by) by[a.task as keyof typeof by]++;
    }
    cs.byTask = by;
    cs.workers = workers;
    if (workers === 42) this.flag('answer42');
    if (this.spider) this.recruit(by.fight, workers);

    if (this.opened && left === 0 && this.queen.phase === 'reign') {
      let dug = 0;
      for (let i = G * W; i < W * H; i++) if (this.cells[i] === C_DUG) dug++;
      const need = 30 + workers * 4 + this.brood.length;
      if (dug < need) {
        const kind = this.expandPlan();
        if (kind) this.say('room', kind);
      }
    }
  }

  /** Brood that should be carried somewhere: outside the nursery, or under water. */
  private loose(b: Brood, nursery: Set<number>) {
    if (b.carrier || b.claim) return false;
    if (this.water[b.cell]) return true;
    return nursery.size > 0 && !nursery.has(b.cell);
  }

  private hungry(b: Brood) {
    return b.stage === 1 && b.fed < LARVA_MEALS && this.tick - b.lastFed > 200;
  }

  private stepQueen() {
    const q = this.queen;
    q.mt++;
    if (q.phase === 'reign') q.energy = Math.max(0, q.energy - 0.004);
    if (q.phase === 'land' || q.phase === 'dig') {
      if (q.mt < PERIOD_QUEEN) return;
      q.mt = 0;
      q.px = q.x;
      q.py = q.y;
      if (q.phase === 'land') {
        if (q.x === this.E) {
          q.phase = 'dig';
          this.say('dig');
        } else {
          const nx = q.x + sign(this.E - q.x);
          q.ang = nx > q.x ? 0 : Math.PI;
          this.place(q, nx, this.surfY(nx));
        }
        return;
      }
      // Founding dig: one cell every few steps, soil pushed out onto the mound.
      if (++q.feedT < 2) return;
      q.feedT = 0;
      const c = this.foundingPlan[q.digIdx++];
      this.dig(c);
      this.dropDirt(this.E + (Math.random() < 0.5 ? -1 : 1) * (1 + rnd(3)));
      this.place(q, c % W, Math.floor(c / W));
      if (q.x !== q.px || q.y !== q.py) q.ang = Math.atan2(q.y - q.py, q.x - q.px);
      if (q.digIdx >= this.foundingPlan.length) {
        const room = this.rooms[0];
        this.place(q, room.cx, room.cy);
        q.px = q.x;
        q.py = q.y;
        // Seal the entrance until the first workers dig it open again.
        const ent = idx(this.E, G);
        this.cells[ent] = C_SOIL;
        this.planned[ent] = 1;
        this.ver++;
        this.terrainVer++;
        q.phase = 'found';
        q.layT = 100;
        this.say('sealed');
      }
      return;
    }

    // A flooded queen wades to the nearest dry cell.
    if (this.water[idx(q.x, q.y)]) {
      if (q.mt >= PERIOD_QUEEN * 2) {
        q.mt = 0;
        q.px = q.x;
        q.py = q.y;
        this.go(q, 'dry');
        if (q.x !== q.px || q.y !== q.py) q.ang = Math.atan2(q.y - q.py, q.x - q.px);
        this.fields.delete('queen');
      }
    } else if (q.mt >= 40) {
      // Resting in the royal chamber: small fidgets.
      q.mt = 0;
      q.px = q.x;
      q.py = q.y;
      q.ang += (Math.random() - 0.5) * 0.6;
    }

    const founding = q.phase === 'found';
    if (q.reserve > 0) {
      // Claustral founding: she lives on her reserves and feeds the first larvae herself.
      if (++q.feedT >= 80) {
        const larva = this.brood.find((b) => this.hungry(b));
        if (larva) {
          q.feedT = 0;
          larva.fed++;
          larva.lastFed = this.tick;
          q.reserve -= 5;
        }
      }
    }
    if (--q.layT > 0) return;
    q.layT = founding ? 100 : 120;
    const cap = founding
      ? 6
      : Math.min(MAX_POP - this.ants.length, this.roomCells('nursery').length * 2 + 6, this.cs.workers * 1.5 + 6);
    if (founding && q.laid >= 6) return;
    if (this.brood.length >= cap) return;
    if (founding) {
      if (q.reserve < 5) return;
      q.reserve -= 5;
    } else {
      if (q.energy < 20) return;
      if (this.cs.stock === 0 && this.cs.hungryLarvae > 3) return;
      q.energy -= 2;
    }
    q.laid++;
    this.brood.push({
      id: this.nextId++,
      stage: 0,
      t: 0,
      fed: 0,
      lastFed: this.tick,
      cell: idx(q.x, q.y),
      carrier: 0,
      claim: 0,
      small: founding,
      wet: 0,
    });
    if (q.laid === 1) this.say('eggs');
  }

  private stepBrood() {
    let changed = false;
    for (const b of this.brood) {
      if (b.carrier) {
        const c = this.ants.find((a) => a.id === b.carrier);
        if (c && !c.dead) b.cell = idx(c.x, c.y);
        else b.carrier = 0;
      }
      if (this.water[b.cell] && !b.carrier) {
        if (++b.wet > 900) {
          b.t = -1;
          changed = true;
          this.say('drowned');
          continue;
        }
      } else b.wet = 0;
      b.t++;
      if (b.stage === 0 && b.t >= 500) {
        b.stage = 1;
        b.t = 0;
        b.lastFed = this.tick - 150;
        changed = true;
      } else if (b.stage === 1) {
        if (b.fed >= LARVA_MEALS && b.t >= 500) {
          b.stage = 2;
          b.t = 0;
          changed = true;
        } else if (this.tick - b.lastFed > 5000) {
          b.t = -1; // starved
          changed = true;
        }
      } else if (b.stage === 2 && b.t >= 600 && !b.carrier) {
        this.hatch(b);
        b.t = -1;
        changed = true;
      }
    }
    if (changed) {
      this.brood = this.brood.filter((b) => b.t >= 0);
      this.dynVer++;
    }
  }

  private hatch(b: Brood) {
    const x = b.cell % W;
    const y = Math.floor(b.cell / W);
    this.ants.push({
      id: this.nextId++,
      x,
      y,
      px: x,
      py: y,
      mt: 0,
      ang: Math.random() * Math.PI * 2,
      age: 0,
      life: DAY * (25 + rnd(20)),
      energy: ENERGY * 0.8,
      size: b.small ? 0.82 : 0.95 + Math.random() * 0.1,
      task: 'idle',
      phase: '',
      timer: 0,
      target: 0,
      carry: 0,
      carryKind: 0,
      carryId: 0,
      dir: Math.random() < 0.5 ? -1 : 1,
      dead: 0,
    });
    if (!this.firstWorker) {
      this.firstWorker = true;
      this.queen.phase = 'reign';
      this.queen.energy = 70;
      this.say('worker');
    }
  }

  private die(a: Ant) {
    this.drop(a);
    this.release(a);
    a.dead = 400;
    a.task = 'idle';
  }

  /** Puts down whatever the ant carries where it stands. */
  private drop(a: Ant) {
    const i = idx(a.x, a.y);
    if (a.carry === 2 && this.open(i) && this.food[i] < 4) {
      this.food[i]++;
      this.foodKind[i] = a.carryKind;
      this.dynVer++;
    }
    if (a.carry === 3) {
      const b = this.brood.find((x) => x.id === a.carryId);
      if (b) {
        b.carrier = 0;
        b.cell = i;
      }
      this.dynVer++;
    }
    a.carry = 0;
  }

  private release(a: Ant) {
    for (const b of this.brood) if (b.claim === a.id) b.claim = 0;
    if (this.queen.claim === a.id) this.queen.claim = 0;
  }

  private done(a: Ant) {
    if (a.carry) this.drop(a);
    this.release(a);
    a.task = 'idle';
    a.phase = '';
    a.timer = 0;
  }

  private stepAnt(a: Ant, night: boolean) {
    if (a.dead) {
      a.dead--;
      return;
    }
    a.age++;
    a.energy--;
    if (a.energy <= 0 || a.age > a.life) {
      this.die(a);
      if (a.energy <= 0 && this.log[this.log.length - 1]?.key !== 'starve') this.say('starve');
      return;
    }
    a.mt++;
    if (a.mt < this.period(a)) return;
    a.mt = 0;
    a.px = a.x;
    a.py = a.y;
    if (a.y < G && a.y !== this.surfY(a.x)) a.y = this.surfY(a.x);
    if (a.task === 'idle') this.chooseTask(a, night);
    this.act(a, night);
    if (a.x !== a.px || a.y !== a.py) a.ang = Math.atan2(a.y - a.py, a.x - a.px);
  }

  /** Ticks between actions: slower carrying or wading, faster after a sugar party. */
  period(a: Ant) {
    let p = a.carry ? PERIOD_CARRY : PERIOD_WORKER;
    if (a.y >= G && this.water[idx(a.x, a.y)]) p *= 2;
    if (this.partyT > 0) p -= 1;
    return p;
  }

  private act(a: Ant, night: boolean) {
    switch (a.task) {
      case 'eat':
        return this.doEat(a);
      case 'forage':
        return this.doForage(a, night);
      case 'dig':
        return this.doDig(a);
      case 'nurse':
        return this.doNurse(a);
      case 'rest':
        return this.doRest(a);
      case 'fight':
        return this.doFight(a);
      case 'plug':
        return this.doPlug(a);
    }
  }

  private chooseTask(a: Ant, night: boolean) {
    const cs = this.cs;
    a.timer = 0;
    if (a.energy < ENERGY * 0.4 && cs.stock > 0) {
      a.task = 'eat';
      a.phase = 'go';
      return;
    }
    // Rain: the first free ant underground goes to plug the entrance.
    if (this.rain > 0 && this.rainFor > 300 && a.y >= G && this.entranceOpen() && !this.ants.some((b) => b.task === 'plug' && !b.dead)) {
      a.task = 'plug';
      a.phase = 'go';
      return;
    }
    const ageD = a.age / DAY;
    const thr = {
      nurse: ageD < 2 ? 0.25 : ageD < 5 ? 0.8 : 1.6,
      dig: ageD < 1 ? 0.9 : ageD < 6 ? 0.35 : 0.7,
      forage: ageD < 2 ? 1.6 : ageD < 4 ? 0.6 : 0.2,
    };
    const target = 4 + cs.workers * 1.5 + this.brood.length;
    const nurseNeed = (cs.stock > 0 ? cs.hungryLarvae : 0) + cs.looseBrood + (cs.queenHungry && cs.stock > 0 ? 2 : 0);
    const stim = {
      nurse: (nurseNeed * 1.5) / (1 + cs.byTask.nurse),
      dig: !this.entranceOpen() && this.rain === 0 ? 3 : cs.planLeft > 0 ? Math.min(2, 0.3 + cs.planLeft / 40) / (1 + cs.byTask.dig * 0.25) : 0,
      forage:
        night || this.rain > 0 || !this.entranceOpen()
          ? 0
          : (cs.stock < target ? 0.4 + (1.6 * (target - cs.stock)) / target : 0.15) + (cs.items > 0 ? 0.3 : 0),
    };
    const order = (['nurse', 'dig', 'forage'] as const).slice().sort(() => Math.random() - 0.5);
    for (const t of order) {
      const s = stim[t];
      const p = (s * s) / (s * s + thr[t] * thr[t]);
      if (s > 0 && Math.random() < p) {
        if (t === 'nurse' && !this.pickNurseJob(a)) continue;
        a.task = t;
        if (t === 'forage') a.phase = 'out';
        if (t === 'dig') a.phase = 'go';
        return;
      }
    }
    a.task = 'rest';
    a.phase = 'go';
    a.timer = 10 + rnd(30);
  }

  private pickNurseJob(a: Ant): boolean {
    const cs = this.cs;
    if (cs.stock > 0 && this.queen.phase === 'reign' && this.queen.energy < 60 && !this.queen.claim) {
      this.queen.claim = a.id;
      a.phase = 'food';
      a.target = -1;
      return true;
    }
    {
      const nset = new Set(this.roomCells('nursery'));
      const loose =
        this.brood.find((b) => this.loose(b, nset) && this.water[b.cell]) ?? this.brood.find((b) => this.loose(b, nset));
      if (loose) {
        loose.claim = a.id;
        a.carryId = loose.id;
        a.phase = 'fetch';
        return true;
      }
    }
    if (cs.stock > 0) {
      const larva = this.brood.find((b) => this.hungry(b) && !b.claim);
      if (larva) {
        larva.claim = a.id;
        a.carryId = larva.id;
        a.target = larva.id;
        a.phase = 'food';
        return true;
      }
    }
    return false;
  }

  private takeFood(a: Ant) {
    const i = idx(a.x, a.y);
    if (this.food[i] <= 0) return false;
    this.food[i]--;
    a.carryKind = this.foodKind[i];
    this.dynVer++;
    return true;
  }

  private doEat(a: Ant) {
    const r = this.go(a, 'food');
    if (r === 1) {
      if (this.takeFood(a)) a.energy = ENERGY;
      this.done(a);
    } else if (r < 0) this.done(a);
  }

  private doForage(a: Ant, night: boolean) {
    switch (a.phase) {
      case 'out': {
        const r = this.go(a, 'surface');
        if (r === 1) a.phase = 'search';
        else if (r < 0) this.done(a);
        return;
      }
      case 'search': {
        if (night || this.rain > 0 || ++a.timer > 160) {
          a.phase = 'home';
          return;
        }
        let best: Item | null = null;
        for (const it of this.items)
          if (Math.abs(it.x - a.x) <= 7 && (!best || Math.abs(it.x - a.x) < Math.abs(best.x - a.x))) best = it;
        if (best) {
          a.target = best.id;
          a.phase = 'toFood';
          return;
        }
        let dir = a.dir;
        if (this.pher[a.x] > 0.3 && Math.random() < 0.85) {
          dir = a.x === this.E ? (this.pher[Math.max(0, a.x - 1)] > this.pher[Math.min(W - 1, a.x + 1)] ? -1 : 1) : sign(a.x - this.E);
        } else if (Math.random() < 0.12) dir = -dir;
        if ((a.x === 0 && dir < 0) || (a.x === W - 1 && dir > 0)) dir = -dir;
        a.dir = dir;
        this.surfaceStep(a, dir);
        return;
      }
      case 'toFood': {
        const it = this.items.find((x) => x.id === a.target);
        if (!it) {
          a.phase = 'search';
          return;
        }
        if (it.x !== a.x) {
          a.dir = sign(it.x - a.x);
          this.surfaceStep(a, a.dir);
          return;
        }
        it.amount--;
        if (it.user && !it.found) {
          it.found = true;
          this.say('found', String(it.kind));
        }
        if (it.amount <= 0) this.items = this.items.filter((x) => x !== it);
        a.carry = 2;
        a.carryKind = it.kind;
        a.phase = 'home';
        return;
      }
      case 'home': {
        if (a.y < G && a.carry) this.pher[a.x] = Math.min(6, this.pher[a.x] + 1);
        const r = this.go(a, 'entrance');
        if (r === 1) {
          if (a.carry) a.phase = 'store';
          else this.done(a);
        } else if (r < 0) this.done(a);
        return;
      }
      case 'store': {
        const r = this.go(a, 'store');
        if (r === 1) {
          const i = idx(a.x, a.y);
          if (this.food[i] < 4) {
            this.food[i]++;
            this.foodKind[i] = a.carryKind;
            this.flag(`stored${a.carryKind}`);
            a.carry = 0;
            this.dynVer++;
          }
          this.done(a);
        } else if (r < 0) this.done(a);
        return;
      }
    }
  }

  private doDig(a: Ant) {
    switch (a.phase) {
      case 'go': {
        const r = this.go(a, 'dig');
        if (r < 0) return this.done(a);
        if (r === 0) return;
        const i = idx(a.x, a.y);
        const opts = NB.map((o) => i + o).filter(
          (n) => n >= G * W && n < W * H && Math.abs((n % W) - a.x) <= 1 && this.planned[n] && this.cells[n] === C_SOIL,
        );
        if (!opts.length) return this.done(a);
        a.target = opts[rnd(opts.length)];
        a.ang = Math.atan2(Math.floor(a.target / W) - a.y, (a.target % W) - a.x);
        a.phase = 'dig';
        a.timer = 0;
        return;
      }
      case 'dig': {
        if (!this.planned[a.target] || this.cells[a.target] !== C_SOIL) {
          a.phase = 'go';
          return;
        }
        if (++a.timer < 5) return;
        this.dig(a.target);
        a.carry = 1;
        a.phase = 'out';
        return;
      }
      case 'out': {
        const r = this.go(a, 'surface');
        if (r === 1) {
          a.dir = Math.random() < 0.5 ? -1 : 1;
          a.target = Math.max(0, Math.min(W - 1, this.E + a.dir * (2 + rnd(5))));
          a.phase = 'dump';
        } else if (r < 0) this.done(a);
        return;
      }
      case 'dump': {
        if (a.x !== a.target) return this.surfaceStep(a, sign(a.target - a.x));
        this.dropDirt(a.x, a.y - 0.3);
        a.carry = 0;
        a.task = 'idle';
        a.phase = '';
        return;
      }
    }
  }

  private doNurse(a: Ant) {
    switch (a.phase) {
      case 'food': {
        const r = this.go(a, 'food');
        if (r < 0) return this.done(a);
        if (r === 0) return;
        if (!this.takeFood(a)) return this.done(a);
        a.carry = 2;
        a.phase = a.target === -1 ? 'toQueen' : 'toLarva';
        return;
      }
      case 'toQueen': {
        const r = this.go(a, 'queen');
        if (r < 0) return this.done(a);
        if (r === 1) {
          this.queen.energy = Math.min(100, this.queen.energy + 25);
          a.carry = 0;
          this.done(a);
        }
        return;
      }
      case 'toLarva': {
        const b = this.brood.find((x) => x.id === a.carryId);
        if (!b || b.stage !== 1) {
          a.energy = ENERGY;
          a.carry = 0;
          return this.done(a);
        }
        const r = this.go(a, b.cell);
        if (r < 0) return this.done(a);
        if (r === 1) {
          b.fed++;
          b.lastFed = this.tick;
          a.carry = 0;
          this.done(a);
        }
        return;
      }
      case 'fetch': {
        const b = this.brood.find((x) => x.id === a.carryId);
        if (!b || b.carrier) return this.done(a);
        const r = this.go(a, b.cell);
        if (r < 0) return this.done(a);
        if (r === 1) {
          if (this.water[b.cell]) this.flag('rescue');
          b.carrier = a.id;
          a.carry = 3;
          a.phase = 'toNursery';
          this.dynVer++;
        }
        return;
      }
      case 'toNursery': {
        const r = this.go(a, 'nursery');
        if (r !== 0) this.done(a);
        return;
      }
    }
  }

  private doRest(a: Ant) {
    if (a.phase === 'go') {
      const r = this.go(a, 'rest');
      if (r !== 0) a.phase = 'idle';
      return;
    }
    if (a.y < G) {
      a.phase = 'go';
      return;
    }
    if (Math.random() < 0.3) this.wander(a);
    if (--a.timer <= 0) this.done(a);
  }

  // ---------- weather, enemies, player ----------

  private stepWeather(night: boolean) {
    if (this.rain > 0) {
      this.rain--;
      this.rainFor++;
      for (let x = 0; x < W; x++) this.pher[x] *= 0.98;
      if (this.spider) {
        this.spider = null;
        this.flag('washSpider');
        this.say('washSpider');
      }
      if (this.entranceOpen() && this.tick % 4 === 0) this.flood();
      if (this.rain === 0) {
        this.flag('rainEnd');
        this.say('rainEnd');
        if (!night) {
          this.rainbowT = 500;
          this.flag('rainbow');
        }
        this.ver++; // the entrance may be dug open again
      }
    } else if (this.tick % 15 === 0) {
      // Water soaks away from the top down.
      for (let i = G * W; i < W * H; i++)
        if (this.water[i]) {
          this.water[i] = 0;
          this.dynVer++;
          break;
        }
    }
    if (this.tick % 300 === 0)
      for (let i = G * W; i < W * H; i++)
        if (this.water[i] && this.food[i] > 0) {
          this.food[i]--;
          this.dynVer++;
        }
  }

  /** Rain runs in through the entrance and fills the lowest open cell it can reach. */
  private flood() {
    const seen = new Uint8Array(W * H);
    const start = idx(this.E, G);
    const q = [start];
    seen[start] = 1;
    let low: number[] = [];
    let lowY = -1;
    for (let h = 0; h < q.length; h++) {
      const c = q[h];
      const y = Math.floor(c / W);
      if (!this.water[c] && y >= lowY) {
        if (y > lowY) low = [];
        lowY = y;
        low.push(c);
      }
      const x = c % W;
      for (const o of NB) {
        if ((o === -1 && x === 0) || (o === 1 && x === W - 1)) continue;
        const n = c + o;
        if (!seen[n] && this.open(n)) {
          seen[n] = 1;
          q.push(n);
        }
      }
    }
    const best = low.length ? low[rnd(low.length)] : -1;
    if (best >= 0 && best !== start) {
      this.water[best] = 1;
      this.dynVer++;
    }
  }

  startRain(): boolean {
    if (this.rain > 0) return false;
    this.rain = 1100 + rnd(500);
    this.rainFor = 0;
    this.rainbowT = 0;
    this.say('rain');
    return true;
  }

  /** Puts a spider on the ground at column x; a spider already there is picked up and moved. */
  spawnSpider(x: number): boolean {
    if (!this.opened) return false;
    x = Math.max(0, Math.min(W - 1, x));
    if (this.spider) {
      this.spider.x = x;
      this.spider.px = x;
      return true;
    }
    this.spider = { x, px: x, mt: 0, hp: 50, max: 50, biteT: 0, dir: x < this.E ? 1 : -1, age: 0 };
    this.say('spider');
    return true;
  }

  private stepSpider() {
    const sp = this.spider;
    if (!sp) return;
    sp.age++;
    if (sp.biteT > 0) sp.biteT--;
    const near = this.ants.filter((a) => !a.dead && a.y < G && Math.abs(a.x - sp.x) <= 1);
    if (near.length && sp.biteT === 0) {
      this.die(near[rnd(near.length)]);
      sp.biteT = 40;
    }
    if (sp.age > DAY * 2) {
      this.spider = null;
      this.say('spiderLeft');
      return;
    }
    if (++sp.mt < 7) return;
    sp.mt = 0;
    sp.px = sp.x;
    // Stalk the closest ant outside, or lurk near the entrance.
    let target = this.E + (sp.x < this.E ? -3 : 3);
    let bestD = 99;
    for (const a of this.ants)
      if (!a.dead && a.y < G && Math.abs(a.x - sp.x) < bestD) {
        bestD = Math.abs(a.x - sp.x);
        target = a.x;
      }
    if (Math.abs(target - sp.x) > 1) {
      sp.dir = Math.sign(target - sp.x);
      sp.x = Math.max(0, Math.min(W - 1, sp.x + sp.dir));
    }
  }

  /** Alarm: enough older ants leave what they are doing to fight the spider. */
  private recruit(fighters: number, workers: number) {
    const want = Math.min(14, Math.max(3, Math.ceil(workers * 0.45)));
    if (fighters >= want) return;
    const sp = this.spider!;
    const pool = this.ants
      .filter((a) => !a.dead && a.task !== 'fight' && a.task !== 'plug' && a.carry !== 3 && (a.y < G || a.age > DAY))
      .sort((a, b) => (a.y < G ? Math.abs(a.x - sp.x) : 100 + (a.y - G)) - (b.y < G ? Math.abs(b.x - sp.x) : 100 + (b.y - G)));
    for (const a of pool.slice(0, want - fighters)) {
      this.done(a);
      a.task = 'fight';
      a.phase = '';
    }
  }

  private doFight(a: Ant) {
    const sp = this.spider;
    if (!sp) return this.done(a);
    if (a.y >= G) {
      if (this.go(a, 'surface') < 0) this.done(a);
      return;
    }
    if (Math.abs(sp.x - a.x) > 1) return this.surfaceStep(a, Math.sign(sp.x - a.x));
    a.ang = sp.x >= a.x ? 0 : Math.PI;
    if (Math.random() < 0.12 && --sp.hp <= 0) this.killSpider('fight');
  }

  private killSpider(how: 'fight' | 'stomp') {
    const sp = this.spider;
    if (!sp) return;
    this.spider = null;
    this.items.push({ id: this.nextId++, x: sp.x, kind: 4, amount: 12, max: 12, user: false, found: true });
    this.flag(how === 'fight' ? 'spiderKill' : 'stompSpider');
    this.say(how === 'fight' ? 'spiderKill' : 'stompSpider');
    for (const a of this.ants) if (a.task === 'fight') this.done(a);
  }

  private doPlug(a: Ant) {
    const ent = idx(this.E, G);
    if (this.rain === 0 || !this.entranceOpen()) return this.done(a);
    const r = this.go(a, 'entrance');
    if (r < 0) return this.done(a);
    if (r === 0) return;
    // Step below the entrance, then pull soil into it.
    if (!this.open(ent + W)) return this.done(a);
    this.place(a, this.E, G + 1);
    this.water[ent] = 0;
    this.cells[ent] = C_SOIL;
    this.planned[ent] = 1;
    this.ver++;
    this.terrainVer++;
    this.flag('plug');
    this.say('plugged');
    this.done(a);
  }

  /** A giant foot comes down at column x. */
  stomp(x: number) {
    this.stompFx = { x };
    this.flag('stomp');
    for (const a of this.ants) if (!a.dead && a.y < G && Math.abs(a.x - x) <= 2) this.die(a);
    if (this.spider && Math.abs(this.spider.x - x) <= 2) this.killSpider('stomp');
    for (let c = Math.max(0, x - 2); c <= Math.min(W - 1, x + 2); c++) {
      const h = Math.floor(this.mound[c] * 0.4);
      for (let y = G - this.mound[c]; y < G - h; y++) this.cells[idx(c, y)] = C_AIR;
      this.mound[c] = h;
    }
    let caved = false;
    if (Math.abs(x - this.E) <= 2 && this.opened)
      for (let y = G; y <= G + 2; y++)
        for (let c = Math.max(0, x - 2); c <= Math.min(W - 1, x + 2); c++) {
          const i = idx(c, y);
          if (this.cells[i] !== C_DUG) continue;
          this.cells[i] = C_SOIL;
          this.planned[i] = 1;
          this.water[i] = 0;
          caved = true;
          for (const a of this.ants) if (!a.dead && idx(a.x, a.y) === i) this.die(a);
          this.brood = this.brood.filter((b) => b.cell !== i || b.carrier);
        }
    this.ver++;
    this.terrainVer++;
    this.dynVer++;
    if (caved && !this.entranceOpen()) {
      this.collapsed = true;
      this.flag('collapse');
      this.say('collapse');
    } else this.say('stomp');
  }

  /** Taps on the sun or the queen. Returns what was hit. */
  tap(x: number, y: number): 'sun' | 'queen' | null {
    const sun = sunPos(this.tick);
    if (sun && Math.hypot(x - sun.x, y - sun.y) < 2.2) {
      if (++this.sunTaps >= 5 && !this.shadesT) {
        this.sunTaps = 0;
        this.shadesT = DAY / 2;
        this.flag('shades');
        this.say('shades');
      }
      return 'sun';
    }
    const q = this.queen;
    if (Math.hypot(x - (q.x + 0.5), y - (q.y + 0.5)) < 2) {
      if (++this.queenTaps >= 7 && !this.crowned) {
        this.crowned = true;
        this.flag('crown');
        this.say('crown');
      }
      return 'queen';
    }
    return null;
  }

  // ---------- read-outs ----------

  stats(): Stats {
    const roles = { forage: 0, dig: 0, nurse: 0, rest: 0, fight: 0 };
    let workers = 0;
    for (const a of this.ants) {
      if (a.dead) continue;
      workers++;
      if (a.task in roles) roles[a.task as keyof typeof roles]++;
    }
    let stock = 0;
    let dug = 0;
    for (let i = G * W; i < W * H; i++) {
      stock += this.food[i];
      if (this.cells[i] === C_DUG) dug++;
    }
    return {
      day: Math.floor(this.tick / DAY) + 1,
      night: this.isNight(),
      workers,
      eggs: this.brood.filter((b) => b.stage === 0).length,
      larvae: this.brood.filter((b) => b.stage === 1).length,
      pupae: this.brood.filter((b) => b.stage === 2).length,
      stock,
      roles,
      dug,
      rooms: this.rooms.filter((r) => r.cells.some((c) => this.cells[c] === C_DUG)).length,
      phase: this.queen.phase,
      raining: this.rain > 0,
      spider: !!this.spider,
    };
  }

  // ---------- save / load ----------

  save(): string {
    const str = (a: ArrayLike<number>) => Array.from(a, (v) => v.toString(36)).join('');
    return JSON.stringify({
      v: 1,
      tick: this.tick,
      E: this.E,
      cells: str(this.cells),
      planned: str(this.planned),
      food: str(this.food),
      foodKind: str(this.foodKind),
      mound: Array.from(this.mound),
      rooms: this.rooms,
      ants: this.ants,
      brood: this.brood,
      items: this.items,
      queen: this.queen,
      log: this.log,
      nextId: this.nextId,
      foundingPlan: this.foundingPlan,
      spawnT: this.spawnT,
      opened: this.opened,
      firstWorker: this.firstWorker,
      water: str(this.water),
      rain: this.rain,
      rainFor: this.rainFor,
      rainbowT: this.rainbowT,
      spider: this.spider,
      flags: this.flags,
      crowned: this.crowned,
      shadesT: this.shadesT,
      partyT: this.partyT,
      collapsed: this.collapsed,
      autoFood: this.autoFood,
    });
  }

  static load(json: string | null): Sim | null {
    if (!json) return null;
    try {
      const d = JSON.parse(json);
      if (d.v !== 1) return null;
      const s = new Sim();
      const arr = (t: Uint8Array, src: string) => {
        if (src.length !== t.length) throw new Error('size');
        for (let i = 0; i < t.length; i++) t[i] = parseInt(src[i], 36);
      };
      arr(s.cells, d.cells);
      arr(s.planned, d.planned);
      arr(s.food, d.food);
      arr(s.foodKind, d.foodKind);
      s.mound.set(d.mound);
      Object.assign(s, {
        tick: d.tick,
        E: d.E,
        rooms: d.rooms,
        ants: d.ants,
        brood: d.brood,
        items: d.items,
        queen: d.queen,
        log: d.log,
        nextId: d.nextId,
        foundingPlan: d.foundingPlan,
        spawnT: d.spawnT,
        opened: d.opened,
        firstWorker: d.firstWorker,
        rain: d.rain ?? 0,
        rainFor: d.rainFor ?? 0,
        rainbowT: d.rainbowT ?? 0,
        spider: d.spider ?? null,
        flags: d.flags ?? {},
        crowned: d.crowned ?? false,
        shadesT: d.shadesT ?? 0,
        partyT: d.partyT ?? 0,
        collapsed: d.collapsed ?? false,
        autoFood: d.autoFood ?? false,
      });
      if (d.water) arr(s.water, d.water);
      for (const b of s.brood) b.wet ??= 0;
      for (const r of s.rooms) for (const c of r.cells) s.roomOf[c] = r.id;
      s.updateColonyStats();
      return s;
    } catch {
      return null;
    }
  }
}
