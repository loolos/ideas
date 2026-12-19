import { ANIMALS, COST, SEASON_TICKS, SPECIES, YEAR, type Animal, type Kind, type Sp } from './species';

/**
 * The ecosystem box. Plants, soil nutrients and dead matter are fields on a grid;
 * animals and mushrooms are individuals that follow a few simple rules. Nothing about
 * population sizes is scripted: cycles come from eating, fleeing and breeding.
 */

export const W = 48;
export const H = 60;
export const TICKS_PER_SEC = 10;
export const MAX_POINTS = 100;
const POINTS_PER_SEASON = 15;
const MAX_AGENTS = 1200;

export type Terrain = 'water' | 'rock' | 'soil';
export const TERRAIN_COST: Record<Terrain, number> = { water: 4, rock: 3, soil: 2 };
const SAMPLE_EVERY = 60;
const MAX_SAMPLES = 800;
const BUCKET = 4;
const BW = Math.ceil(W / BUCKET);
const BH = Math.ceil(H / BUCKET);

export const SOIL = 0;
export const WATER = 1;
export const ROCK = 2;

const GROWTH = [0.009, 0.006, 0.0035, 0.0003];
const META_SEASON = [1, 1, 1, 1.1];
const DIEBACK = [0, 0, 0.0001, 0.00025];
const CROWD: Record<Animal, number> = { rabbit: 2, deer: 8, fox: 2, wolf: 4, hawk: 2 };
const HUNT_AT: Record<Animal, number> = { rabbit: 0, deer: 0, fox: 0.8, wolf: 0.6, hawk: 0.45 };

export const Mode = { Wander: 0, Eat: 1, Flee: 2, Hunt: 3, Chase: 4, Migrate: 5, Hide: 6 } as const;
export type Mode = (typeof Mode)[keyof typeof Mode];

export interface Agent {
  id: number;
  sp: Sp;
  x: number;
  y: number;
  hx: number;
  hy: number;
  e: number;
  age: number;
  cd: number;
  mode: Mode;
  tx: number;
  ty: number;
  target: number;
  chase: number;
  hungry: number;
  denX: number;
  denY: number;
  dead: boolean;
  /** Why it is heading somewhere far: food or a mate. */
  goal: 'food' | 'mate';
  bornAt: number;
  litters: number;
  /** Prey caught, by kind. */
  kills: Partial<Record<Sp, number>>;
  /** Grass eaten, or dead matter broken down by a mushroom. */
  food: number;
  cause?: Cause;
  killer?: Sp;
}

export type Cause = 'starve' | 'old' | 'eaten' | 'buried' | 'faded';

export type Counts = Record<Kind, number>;

export interface LogEntry {
  tick: number;
  key: 'extinct' | 'born' | 'migrate' | 'season' | 'arrive';
  sp?: Sp;
  n?: number;
}

export interface Stats {
  year: number;
  season: number;
  counts: Counts;
  points: number;
  stability: number;
  soil: number;
}

function mulberry(seed: number) {
  let s = seed >>> 0;
  return {
    next() {
      s = (s + 0x6d2b79f5) >>> 0;
      let t = s;
      t = Math.imul(t ^ (t >>> 15), t | 1);
      t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    },
    get state() {
      return s;
    },
  };
}

const r3 = (v: number) => Math.round(v * 1000) / 1000;

export class Sim {
  tick = 0;
  terrain = new Uint8Array(W * H);
  /** 0..1 how close to water (static). */
  moist = new Float32Array(W * H);
  grass = new Float32Array(W * H);
  nutrient = new Float32Array(W * H);
  detritus = new Float32Array(W * H);
  agents: Agent[] = [];
  nextId = 1;
  points = MAX_POINTS;
  stability = 0;
  startSoil = 0.6;
  /** Population samples, one every SAMPLE_EVERY ticks. */
  history: Counts[] = [];
  log: LogEntry[] = [];
  /** Species that have ever lived in this box (for extinction messages). */
  seen = new Set<Sp>();
  bornLogged = new Set<Sp>();
  lastMigrateLog = -9999;
  private rng = mulberry(1);
  private buckets: Agent[][] = Array.from({ length: BW * BH }, () => []);
  private byId = new Map<number, Agent>();
  private born: Agent[] = [];

  static create(seed = (Math.random() * 2 ** 31) | 0): Sim {
    const s = new Sim();
    s.rng = mulberry(seed);
    s.makeTerrain();
    s.history.push(s.counts());
    return s;
  }

  /** Living creature nearest to (x, y) within r cells. */
  pick(x: number, y: number, r: number): Agent | null {
    let best: Agent | null = null;
    let bd = r;
    for (const a of this.agents) {
      if (a.dead) continue;
      const d = Math.hypot(a.x - x, a.y - y) - (a.sp === 'deer' || a.sp === 'wolf' ? 0.4 : 0);
      if (d < bd) {
        bd = d;
        best = a;
      }
    }
    return best;
  }

  rand() {
    return this.rng.next();
  }

  get season() {
    return Math.floor(this.tick / SEASON_TICKS) % 4;
  }

  get year() {
    return Math.floor(this.tick / YEAR) + 1;
  }

  blocked(x: number, y: number) {
    if (x < 0 || y < 0 || x >= W || y >= H) return true;
    return this.terrain[(y | 0) * W + (x | 0)] !== SOIL;
  }

  private makeTerrain() {
    const rnd = () => this.rand();
    const ponds = 1 + (rnd() < 0.6 ? 1 : 0);
    for (let p = 0; p < ponds; p++) {
      const cx = 8 + rnd() * (W - 16);
      const cy = 8 + rnd() * (H - 16);
      const rx = 3 + rnd() * 3;
      const ry = 3 + rnd() * 3;
      for (let y = 0; y < H; y++)
        for (let x = 0; x < W; x++) {
          const d = ((x + 0.5 - cx) / rx) ** 2 + ((y + 0.5 - cy) / ry) ** 2;
          if (d < 1 + (rnd() - 0.5) * 0.35) this.terrain[y * W + x] = WATER;
        }
    }
    const rocks = 3 + Math.floor(rnd() * 3);
    for (let k = 0; k < rocks; k++) {
      let x = Math.floor(rnd() * W);
      let y = Math.floor(rnd() * H);
      const len = 3 + Math.floor(rnd() * 6);
      for (let i = 0; i < len; i++) {
        if (this.terrain[y * W + x] === SOIL) this.terrain[y * W + x] = ROCK;
        x = Math.max(0, Math.min(W - 1, x + Math.floor(rnd() * 3) - 1));
        y = Math.max(0, Math.min(H - 1, y + Math.floor(rnd() * 3) - 1));
      }
    }
    this.computeMoist();
    for (let i = 0; i < W * H; i++) {
      if (this.terrain[i] !== SOIL) continue;
      this.nutrient[i] = 0.5 + rnd() * 0.2;
      this.detritus[i] = 0.1 + rnd() * 0.2;
    }
    // Meadow where it is wet enough; dry corners start bare.
    for (let i = 0; i < W * H; i++)
      if (this.terrain[i] === SOIL && this.moist[i] + rnd() * 0.25 > 0.35) this.grass[i] = 0.35 + rnd() * 0.35;
    this.startSoil = this.avgSoil();
  }

  /** Moisture falls off with (chamfer) distance to the nearest water cell. */
  private computeMoist() {
    const d = new Float32Array(W * H).fill(999);
    for (let i = 0; i < W * H; i++) if (this.terrain[i] === WATER) d[i] = 0;
    const D = Math.SQRT2;
    for (let y = 0; y < H; y++)
      for (let x = 0; x < W; x++) {
        const i = y * W + x;
        if (x > 0) d[i] = Math.min(d[i], d[i - 1] + 1);
        if (y > 0) {
          d[i] = Math.min(d[i], d[i - W] + 1);
          if (x > 0) d[i] = Math.min(d[i], d[i - W - 1] + D);
          if (x < W - 1) d[i] = Math.min(d[i], d[i - W + 1] + D);
        }
      }
    for (let y = H - 1; y >= 0; y--)
      for (let x = W - 1; x >= 0; x--) {
        const i = y * W + x;
        if (x < W - 1) d[i] = Math.min(d[i], d[i + 1] + 1);
        if (y < H - 1) {
          d[i] = Math.min(d[i], d[i + W] + 1);
          if (x < W - 1) d[i] = Math.min(d[i], d[i + W + 1] + D);
          if (x > 0) d[i] = Math.min(d[i], d[i + W - 1] + D);
        }
      }
    for (let i = 0; i < W * H; i++) this.moist[i] = Math.max(0, 1 - d[i] / 22);
  }

  /**
   * Terrain brush: turn a small patch into water, rock or plain soil.
   * Animals standing there step aside; mushrooms there are lost.
   */
  paint(t: Terrain, fx: number, fy: number): 'points' | 'same' | null {
    const cost = TERRAIN_COST[t];
    if (this.points < cost) return 'points';
    const code = t === 'water' ? WATER : t === 'rock' ? ROCK : SOIL;
    const cx = Math.floor(fx);
    const cy = Math.floor(fy);
    let changed = 0;
    for (let y = cy - 1; y <= cy + 1; y++)
      for (let x = cx - 1; x <= cx + 1; x++) {
        if (x < 0 || y < 0 || x >= W || y >= H) continue;
        if (Math.hypot(x - fx + 0.5, y - fy + 0.5) > 1.35) continue;
        const i = y * W + x;
        if (this.terrain[i] === code) continue;
        const was = this.terrain[i];
        this.terrain[i] = code;
        changed++;
        if (code === SOIL) {
          // Fresh ground: a pond bed is rich, broken rock is poor.
          this.nutrient[i] = was === WATER ? 0.6 : 0.3;
          this.detritus[i] = 0;
          this.grass[i] = 0;
        } else {
          this.grass[i] = 0;
          this.nutrient[i] = 0;
          this.detritus[i] = 0;
        }
      }
    if (!changed) return 'same';
    this.points -= cost;
    this.computeMoist();
    for (const a of [...this.agents, ...this.born]) {
      if (a.dead || !this.blocked(a.x, a.y)) continue;
      if (a.sp === 'mushroom') {
        this.die(a, 'buried');
        continue;
      }
      const spot = this.nearestSoil(a.x, a.y);
      if (!spot) this.die(a, 'buried');
      else {
        a.x = spot.x;
        a.y = spot.y;
        a.tx = a.x;
        a.ty = a.y;
      }
    }
    for (const a of this.agents)
      if (a.sp === 'rabbit' && !a.dead && this.blocked(a.denX, a.denY)) {
        a.denX = a.x;
        a.denY = a.y;
      }
    return null;
  }

  private nearestSoil(fx: number, fy: number) {
    for (let r = 1; r <= 6; r++)
      for (let k = 0; k < 16; k++) {
        const ang = (k / 16) * Math.PI * 2;
        const x = fx + Math.cos(ang) * r;
        const y = fy + Math.sin(ang) * r;
        if (!this.blocked(x, y)) return { x, y };
      }
    return null;
  }

  private sow(cx: number, cy: number, r: number, amount: number) {
    let n = 0;
    for (let y = Math.max(0, cy - r); y <= Math.min(H - 1, cy + r); y++)
      for (let x = Math.max(0, cx - r); x <= Math.min(W - 1, cx + r); x++) {
        const i = y * W + x;
        if (this.terrain[i] !== SOIL || Math.hypot(x - cx, y - cy) > r + 0.3) continue;
        if (this.grass[i] < amount) {
          this.grass[i] = amount;
          n++;
        }
      }
    return n;
  }

  /** Mean fertility: free nutrients plus what living grass holds. Dead matter not counted. */
  avgSoil() {
    let sum = 0;
    let n = 0;
    for (let i = 0; i < W * H; i++)
      if (this.terrain[i] === SOIL) {
        sum += this.nutrient[i] + this.grass[i] * 0.6;
        n++;
      }
    return n ? sum / n : 0;
  }

  counts(): Counts {
    const c: Counts = { grass: 0, rabbit: 0, deer: 0, fox: 0, wolf: 0, hawk: 0, mushroom: 0 };
    for (const a of this.agents) if (!a.dead) c[a.sp]++;
    let g = 0;
    let n = 0;
    for (let i = 0; i < W * H; i++)
      if (this.terrain[i] === SOIL) {
        g += this.grass[i];
        n++;
      }
    c.grass = Math.round((g / n) * 100);
    return c;
  }

  stats(): Stats {
    return {
      year: this.year,
      season: this.season,
      counts: this.counts(),
      points: Math.floor(this.points),
      stability: Math.round(this.stability),
      soil: this.startSoil ? Math.round((this.avgSoil() / this.startSoil) * 100) : 0,
    };
  }

  /** Try to put something at cell coordinates (x, y). Returns null or the reason it failed. */
  place(kind: Kind, fx: number, fy: number): 'points' | 'blocked' | 'full' | null {
    const x = Math.floor(fx);
    const y = Math.floor(fy);
    if (this.points < COST[kind]) return 'points';
    if (this.blocked(x, y)) return 'blocked';
    if (kind === 'grass') {
      if (!this.sow(x, y, 2, 0.3)) return 'full';
    } else {
      if (this.agents.length >= MAX_AGENTS) return 'full';
      if (kind === 'mushroom') {
        if (this.agents.some((a) => a.sp === 'mushroom' && Math.floor(a.x) === x && Math.floor(a.y) === y)) return 'full';
        this.spawn('mushroom', x + 0.5, y + 0.5, 0, true);
      } else {
        const a = this.spawn(kind, fx, fy, ANIMALS[kind].adult, true);
        if (kind === 'hawk') this.findNest(a);
      }
    }
    this.points -= COST[kind];
    return null;
  }

  private spawn(sp: Sp, x: number, y: number, age: number, placed = false) {
    const ang = this.rand() * Math.PI * 2;
    const a: Agent = {
      id: this.nextId++,
      sp,
      x,
      y,
      hx: Math.cos(ang),
      hy: Math.sin(ang),
      e: sp === 'mushroom' ? 1 : ANIMALS[sp].maxE * (placed ? 0.8 : 0.45),
      age,
      cd: placed ? 120 : 0,
      mode: Mode.Wander,
      tx: x,
      ty: y,
      target: -1,
      chase: 0,
      hungry: 0,
      denX: x,
      denY: y,
      dead: false,
      goal: 'food',
      bornAt: this.tick,
      litters: 0,
      kills: {},
      food: 0,
    };
    if (!this.seen.has(sp)) this.seen.add(sp);
    this.born.push(a);
    return a;
  }

  step() {
    this.tick++;
    const season = this.season;
    if (this.tick % SEASON_TICKS === 0) this.newSeason();
    this.updateFields(season);
    this.agents.push(...this.born);
    this.born = [];
    this.rebuild();
    for (const a of this.agents) {
      if (a.dead) continue;
      if (a.sp === 'mushroom') this.mushroom(a, season);
      else this.animal(a, season);
    }
    if (this.born.length || this.agents.some((a) => a.dead)) {
      const before = new Set<Sp>();
      for (const a of this.agents) if (!a.dead) before.add(a.sp);
      for (const a of this.born) before.add(a.sp);
      this.agents = this.agents.filter((a) => !a.dead);
      for (const sp of this.seen)
        if (!before.has(sp)) {
          this.seen.delete(sp);
          this.addLog({ tick: this.tick, key: 'extinct', sp });
        }
    }
    if (this.tick % 100 === 0) this.windSpores(season);
    if (this.tick % SAMPLE_EVERY === 0) {
      this.history.push(this.counts());
      if (this.history.length > MAX_SAMPLES) this.history.splice(0, this.history.length - MAX_SAMPLES);
    }
  }

  private addLog(e: LogEntry) {
    this.log.push(e);
    if (this.log.length > 20) this.log.splice(0, this.log.length - 20);
  }

  private newSeason() {
    this.points = Math.min(MAX_POINTS, this.points + POINTS_PER_SEASON);
    this.stability = this.computeStability();
    this.addLog({ tick: this.tick, key: 'season' });
  }

  /** 0..100: species alive, how calm the last two years were, and soil health. */
  computeStability() {
    const per = SEASON_TICKS / SAMPLE_EVERY;
    const recent = this.history.slice(-per * 8);
    if (!recent.length) return 0;
    const now = recent[recent.length - 1];
    const kinds: Kind[] = ['grass', ...SPECIES];
    const alive = kinds.filter((k) => (now[k] ?? 0) > 0);
    if (alive.length <= 1) return Math.round(alive.length * 5);
    let cv = 0;
    for (const k of alive) {
      const xs = recent.map((c) => c[k] ?? 0);
      const m = xs.reduce((s, v) => s + v, 0) / xs.length;
      const sd = Math.sqrt(xs.reduce((s, v) => s + (v - m) ** 2, 0) / xs.length);
      cv += m > 0 ? Math.min(1, sd / m) : 1;
    }
    cv /= alive.length;
    const soil = Math.min(1, this.avgSoil() / Math.max(0.01, this.startSoil));
    return 45 * (alive.length / kinds.length) + 30 * (1 - cv) + 25 * soil;
  }

  private updateFields(season: number) {
    const g0 = GROWTH[season];
    const die = DIEBACK[season];
    const { grass, nutrient, detritus, moist, terrain } = this;
    for (let y = 0; y < H; y++)
      for (let x = 0; x < W; x++) {
        const i = y * W + x;
        if (terrain[i] !== SOIL) continue;
        const g = grass[i];
        // Seeds blow in only from grass next door.
        let nb = 0;
        if (x > 0) nb = Math.max(nb, grass[i - 1]);
        if (x < W - 1) nb = Math.max(nb, grass[i + 1]);
        if (y > 0) nb = Math.max(nb, grass[i - W]);
        if (y < H - 1) nb = Math.max(nb, grass[i + W]);
        const n = nutrient[i];
        const water = season === 1 ? 0.25 + 0.75 * moist[i] : 0.55 + 0.45 * moist[i];
        const growth = g0 * water * (n / (n + 0.15)) * ((g + 0.03 * (g > 0 ? 1 : 0)) * (1 - g) + 0.08 * nb * (1 - g));
        let ng = g + growth;
        const lost = ng * die;
        ng -= lost;
        grass[i] = ng;
        nutrient[i] = Math.max(0, n - growth * 0.3);
        detritus[i] += lost * 0.6;
        // Without decomposers dead matter rots only very slowly.
        const rot = detritus[i] * 0.00012;
        detritus[i] -= rot;
        nutrient[i] += rot * 0.5 + 0.000002;
      }
  }

  private rebuild() {
    for (const b of this.buckets) b.length = 0;
    this.byId.clear();
    for (const a of this.agents) {
      if (a.dead) continue;
      this.byId.set(a.id, a);
      if (a.sp === 'mushroom') continue;
      const bx = Math.min(BW - 1, Math.floor(a.x / BUCKET));
      const by = Math.min(BH - 1, Math.floor(a.y / BUCKET));
      this.buckets[by * BW + bx].push(a);
    }
  }

  private near(x: number, y: number, r: number, fn: (b: Agent, d: number) => void) {
    const x0 = Math.max(0, Math.floor((x - r) / BUCKET));
    const x1 = Math.min(BW - 1, Math.floor((x + r) / BUCKET));
    const y0 = Math.max(0, Math.floor((y - r) / BUCKET));
    const y1 = Math.min(BH - 1, Math.floor((y + r) / BUCKET));
    for (let by = y0; by <= y1; by++)
      for (let bx = x0; bx <= x1; bx++)
        for (const b of this.buckets[by * BW + bx]) {
          if (b.dead) continue;
          const d = Math.hypot(b.x - x, b.y - y);
          if (d <= r) fn(b, d);
        }
  }

  private die(a: Agent, cause: Cause, bodyShare = 1, killer?: Sp) {
    a.dead = true;
    a.cause = cause;
    a.killer = killer;
    if (a.sp === 'mushroom') return;
    const i = Math.floor(a.y) * W + Math.floor(a.x);
    this.detritus[i] += ANIMALS[a.sp].body * bodyShare;
  }

  /** Move toward (tx, ty), sliding around water and rock. */
  private moveTo(a: Agent, tx: number, ty: number, speed: number) {
    const dx = tx - a.x;
    const dy = ty - a.y;
    const d = Math.hypot(dx, dy);
    if (d < 0.01) return;
    this.moveDir(a, dx / d, dy / d, Math.min(speed, d));
  }

  private moveDir(a: Agent, dx: number, dy: number, speed: number) {
    const tries = [0, 0.6, -0.6, 1.2, -1.2, 1.9, -1.9];
    for (const t of tries) {
      const c = Math.cos(t);
      const s = Math.sin(t);
      const vx = dx * c - dy * s;
      const vy = dx * s + dy * c;
      const nx = a.x + vx * speed;
      const ny = a.y + vy * speed;
      const free = a.sp === 'hawk' ? nx >= 0 && ny >= 0 && nx < W && ny < H : !this.blocked(nx, ny);
      if (free) {
        a.x = nx;
        a.y = ny;
        a.hx = a.hx * 0.6 + vx * 0.4;
        a.hy = a.hy * 0.6 + vy * 0.4;
        const l = Math.hypot(a.hx, a.hy) || 1;
        a.hx /= l;
        a.hy /= l;
        return true;
      }
    }
    const ang = this.rand() * Math.PI * 2;
    a.hx = Math.cos(ang);
    a.hy = Math.sin(ang);
    return false;
  }

  private wander(a: Agent, speed: number) {
    const turn = (this.rand() - 0.5) * 0.7;
    const c = Math.cos(turn);
    const s = Math.sin(turn);
    const hx = a.hx * c - a.hy * s;
    const hy = a.hx * s + a.hy * c;
    a.hx = hx;
    a.hy = hy;
    this.moveDir(a, hx, hy, speed);
  }

  /** Best grass among a few random cells within r. */
  private findGrass(a: Agent, r: number, samples: number, cx = a.x, cy = a.y) {
    let best = -1;
    let bx = a.x;
    let by = a.y;
    for (let k = 0; k < samples; k++) {
      const x = Math.floor(cx + (this.rand() * 2 - 1) * r);
      const y = Math.floor(cy + (this.rand() * 2 - 1) * r);
      if (this.blocked(x, y)) continue;
      const g = this.grass[y * W + x] - Math.hypot(x - a.x, y - a.y) * 0.01;
      if (g > best) {
        best = g;
        bx = x + 0.5;
        by = y + 0.5;
      }
    }
    return { best, x: bx, y: by };
  }

  private animal(a: Agent, season: number) {
    const def = ANIMALS[a.sp as Animal];
    a.age++;
    if (a.cd > 0) a.cd--;
    let cost = def.meta * META_SEASON[season];
    if (a.mode === Mode.Hide) cost *= 0.5;
    if (a.mode === Mode.Flee || a.mode === Mode.Chase) cost *= 2.2;
    a.e -= cost;
    if (a.e <= 0 || a.age > def.maxAge) {
      this.die(a, a.e <= 0 ? 'starve' : 'old');
      return;
    }
    if (a.e < def.maxE * 0.35) a.hungry++;
    else if (a.hungry > 0) a.hungry -= 2;
    if (def.prey.length) this.predator(a, season);
    else this.herbivore(a, season);
  }

  private breed(a: Agent, season: number) {
    const def = ANIMALS[a.sp as Animal];
    if (a.cd > 0 || a.age < def.adult || a.e < def.breedAt || !def.breedSeasons.includes(season)) return;
    if (this.agents.length + this.born.length >= MAX_AGENTS) return;
    let mate = false;
    let rival = false;
    let crowd = 0;
    const room = a.sp === 'wolf' ? 20 : a.sp === 'hawk' ? 16 : a.sp === 'rabbit' ? 7 : 6;
    this.near(a.x, a.y, room, (b, d) => {
      if (b === a || b.sp !== a.sp) return;
      if (d < room) crowd++;
      if (b.age < def.adult) return;
      mate = true;
      // Only one wolf in a pack breeds each year.
      if (a.sp === 'wolf' && b.cd > 0) rival = true;
    });
    if (!mate && a.mode !== Mode.Migrate) {
      // Ready but alone: head for the nearest grown-up of the same kind.
      let best = 30;
      for (const b of this.agents)
        if (b !== a && !b.dead && b.sp === a.sp && b.age >= def.adult) {
          const d = Math.hypot(b.x - a.x, b.y - a.y);
          if (d < best) {
            best = d;
            a.tx = b.x;
            a.ty = b.y;
          }
        }
      if (best < 30) {
        a.mode = Mode.Migrate;
        a.goal = 'mate';
      }
    }
    // Crowded animals stop breeding: a soft cap set by space, not by a number.
    if (!mate || rival || crowd >= CROWD[a.sp as Animal]) return;
    // Hawks raise chicks only in a nest on rock.
    if (a.sp === 'hawk' && (!this.isRock(a.denX, a.denY) || Math.hypot(a.denX - a.x, a.denY - a.y) > 3)) return;
    const [lo, hi] = def.litter;
    const n = lo + Math.floor(this.rand() * (hi - lo + 1));
    a.e -= def.breedCost;
    a.cd = def.cooldown;
    a.litters++;
    for (let k = 0; k < n; k++) {
      const c = this.spawn(a.sp, a.x + (this.rand() - 0.5) * 0.6, a.y + (this.rand() - 0.5) * 0.6, 0);
      if (this.blocked(c.x, c.y)) {
        c.x = a.x;
        c.y = a.y;
      }
      c.denX = a.sp === 'rabbit' ? a.denX : c.x;
      c.denY = a.sp === 'rabbit' ? a.denY : c.y;
      if (a.sp === 'hawk') this.findNest(c, true);
    }
    if (!this.bornLogged.has(a.sp)) {
      this.bornLogged.add(a.sp);
      this.addLog({ tick: this.tick, key: 'born', sp: a.sp, n });
    }
  }

  private herbivore(a: Agent, season: number) {
    const def = ANIMALS[a.sp as Animal];
    // 1. Flee.
    let threat: Agent | null = null;
    let td = 99;
    this.near(a.x, a.y, a.sp === 'deer' ? 5 : 4, (b, d) => {
      if (!ANIMALS[b.sp as Animal]?.prey.includes(a.sp as Animal)) return;
      // A diving hawk is seen only at the last moment.
      const noticed = b.sp === 'hawk' ? d < 2 : a.sp === 'deer' || b.mode === Mode.Chase || d < 1.5;
      if (noticed && d < td) {
        td = d;
        threat = b;
      }
    });
    if (threat) {
      const t = threat as Agent;
      if (a.sp === 'rabbit' && Math.hypot(a.denX - a.x, a.denY - a.y) < 3) {
        if (Math.hypot(a.denX - a.x, a.denY - a.y) < 0.3) a.mode = Mode.Hide;
        else {
          a.mode = Mode.Flee;
          this.moveTo(a, a.denX, a.denY, def.sprint);
        }
        return;
      }
      a.mode = Mode.Flee;
      const dx = a.x - t.x;
      const dy = a.y - t.y;
      const d = Math.hypot(dx, dy) || 1;
      this.moveDir(a, dx / d, dy / d, def.sprint);
      if (a.sp === 'deer')
        this.near(a.x, a.y, 4, (b) => {
          if (b.sp === 'deer' && b.mode !== Mode.Flee) {
            b.hx = dx / d;
            b.hy = dy / d;
          }
        });
      return;
    }
    if (a.mode === Mode.Hide || a.mode === Mode.Flee) a.mode = Mode.Wander;

    this.breed(a, season);

    // 2. Migrate after a long hungry spell.
    if (a.mode === Mode.Migrate) {
      const here = this.grass[Math.floor(a.y) * W + Math.floor(a.x)];
      if (Math.hypot(a.tx - a.x, a.ty - a.y) < 1 || (here > 0.45 && a.e < def.maxE * 0.9)) {
        a.mode = Mode.Eat;
        a.hungry = 0;
        if (a.sp === 'rabbit') {
          a.denX = a.x;
          a.denY = a.y;
        }
      } else {
        this.moveTo(a, a.tx, a.ty, def.walk * 1.3);
        if (here > 0.1 && a.e < def.maxE * 0.9) this.eatHere(a, def.bite * 0.5);
        return;
      }
    }
    if (a.hungry > 160) {
      const far = this.findGrass(a, Math.max(W, H), 18);
      a.mode = Mode.Migrate;
      a.goal = 'food';
      a.tx = far.x;
      a.ty = far.y;
      a.hungry = 0;
      if (a.sp === 'deer') {
        let herd = 0;
        this.near(a.x, a.y, 7, (b) => {
          if (b.sp === 'deer' && b !== a && b.mode !== Mode.Migrate) {
            b.mode = Mode.Migrate;
            b.goal = 'food';
            b.tx = far.x + (this.rand() - 0.5) * 3;
            b.ty = far.y + (this.rand() - 0.5) * 3;
            b.hungry = 0;
            herd++;
          }
        });
        if (herd >= 2 && this.tick - this.lastMigrateLog > SEASON_TICKS) {
          this.lastMigrateLog = this.tick;
          this.addLog({ tick: this.tick, key: 'migrate', sp: 'deer', n: herd + 1 });
        }
      }
      return;
    }

    // 3. Eat.
    if (a.e < def.maxE * 0.9) {
      const i = Math.floor(a.y) * W + Math.floor(a.x);
      if (this.grass[i] > 0.12) {
        a.mode = Mode.Eat;
        this.eatHere(a, def.bite);
        return;
      }
      if (a.mode !== Mode.Eat || Math.hypot(a.tx - a.x, a.ty - a.y) < 0.5) {
        // Rabbits graze around their burrow, so most can bolt home in time.
        const f = a.sp === 'rabbit' ? this.findGrass(a, 3.5, 8, a.denX, a.denY) : this.findGrass(a, def.vision, 8);
        a.tx = f.x;
        a.ty = f.y;
        a.mode = Mode.Eat;
      }
      this.moveTo(a, a.tx, a.ty, def.walk);
      return;
    }

    // 4. Wander, deer keep together, rabbits stay near the den.
    a.mode = Mode.Wander;
    if (a.sp === 'deer') {
      let sx = 0;
      let sy = 0;
      let n = 0;
      this.near(a.x, a.y, 8, (b) => {
        if (b.sp === 'deer' && b !== a) {
          sx += b.x;
          sy += b.y;
          n++;
        }
      });
      if (n && Math.hypot(sx / n - a.x, sy / n - a.y) > 2.5) {
        this.moveTo(a, sx / n, sy / n, def.walk);
        return;
      }
    } else if (Math.hypot(a.denX - a.x, a.denY - a.y) > 6) {
      this.moveTo(a, a.denX, a.denY, def.walk * 0.6);
      return;
    }
    if (this.rand() < 0.5) this.wander(a, def.walk * 0.5);
  }

  private eatHere(a: Agent, bite: number) {
    const i = Math.floor(a.y) * W + Math.floor(a.x);
    const def = ANIMALS[a.sp as Animal];
    const take = Math.min(this.grass[i] - 0.05, bite, def.maxE - a.e);
    if (take <= 0) return;
    this.grass[i] -= take;
    a.e += take;
    a.food += take;
    this.detritus[i] += take * 0.35;
  }

  private predator(a: Agent, season: number) {
    const def = ANIMALS[a.sp as Animal];
    this.breed(a, season);
    if (a.e < def.maxE * HUNT_AT[a.sp as Animal]) {
      let prey = a.target >= 0 ? this.byId.get(a.target) : undefined;
      if (prey && (prey.dead || prey.mode === Mode.Hide || (a.sp === 'hawk' && this.nearDen(prey)) || a.chase > 70 || Math.hypot(prey.x - a.x, prey.y - a.y) > def.vision * 1.3)) {
        if (a.chase > 70) a.cd = Math.max(a.cd, 20);
        prey = undefined;
        a.target = -1;
        a.chase = 0;
      }
      if (!prey) {
        let best = 99;
        this.near(a.x, a.y, def.vision, (b, d) => {
          if (b.mode === Mode.Hide) return;
          const rank = def.prey.indexOf(b.sp as Animal);
          if (rank < 0) return;
          // Wolves bother with rabbits only when really hungry.
          if (a.sp === 'wolf' && b.sp === 'rabbit' && a.e > def.maxE * 0.3) return;
          // Hawks take rabbits only out on open ground, away from the burrow.
          if (a.sp === 'hawk' && this.nearDen(b)) return;
          const score = d + rank * 4;
          if (score < best) {
            best = score;
            prey = b;
          }
        });
        if (prey) a.target = (prey as Agent).id;
      }
      if (prey) {
        const p = prey as Agent;
        a.hungry = Math.max(0, a.hungry - 1);
        const d = Math.hypot(p.x - a.x, p.y - a.y);
        if (d < 0.6) {
          let odds = a.sp === 'fox' ? 0.35 : a.sp === 'hawk' ? 0.2 : p.sp === 'deer' ? 0.06 : 0.5;
          if (a.sp === 'wolf' && p.sp === 'deer')
            this.near(p.x, p.y, 3, (b) => {
              if (b.sp === 'wolf' && b !== a) odds += 0.12;
            });
          if (this.rand() < Math.min(0.9, odds)) {
            const meal = ANIMALS[p.sp as Animal].gain;
            const eaten = Math.min(meal, def.maxE - a.e);
            a.e += eaten;
            this.die(p, 'eaten', 0.3 + (meal - eaten) / meal, a.sp);
            a.kills[p.sp] = (a.kills[p.sp] ?? 0) + 1;
            // Pack mates share a deer.
            if (a.sp === 'wolf' && meal - eaten > 1)
              this.near(a.x, a.y, 3, (b) => {
                if (b.sp === 'wolf' && b !== a) b.e = Math.min(ANIMALS.wolf.maxE, b.e + (meal - eaten) / 3);
              });
            a.target = -1;
            a.chase = 0;
            a.mode = Mode.Wander;
            return;
          }
        }
        if (d > 2.5 && a.mode !== Mode.Chase && p.mode !== Mode.Flee) {
          a.mode = Mode.Hunt;
          this.moveTo(a, p.x, p.y, def.walk);
        } else {
          a.mode = Mode.Chase;
          a.chase++;
          this.moveTo(a, p.x, p.y, def.sprint);
        }
        return;
      }
    }
    a.target = -1;
    a.chase = 0;
    if (a.mode === Mode.Migrate) {
      if (Math.hypot(a.tx - a.x, a.ty - a.y) < 1) a.mode = Mode.Wander;
      else {
        this.moveTo(a, a.tx, a.ty, def.walk);
        return;
      }
    }
    if (a.hungry > 120) {
      a.mode = Mode.Migrate;
      a.goal = 'food';
      a.tx = 2 + this.rand() * (W - 4);
      a.ty = 2 + this.rand() * (H - 4);
      a.hungry = 0;
      return;
    }
    a.mode = Mode.Wander;
    if (a.sp === 'wolf') {
      let sx = 0;
      let sy = 0;
      let n = 0;
      this.near(a.x, a.y, 10, (b) => {
        if (b.sp === 'wolf' && b !== a) {
          sx += b.x;
          sy += b.y;
          n++;
        }
      });
      if (n && Math.hypot(sx / n - a.x, sy / n - a.y) > 3) {
        this.moveTo(a, sx / n, sy / n, def.walk);
        return;
      }
    }
    if (a.sp === 'hawk') {
      // Circle around the nest; in spring stay close to it.
      if (!this.isRock(a.denX, a.denY) && this.tick % 300 === a.id % 300) this.findNest(a);
      const r = season === 0 ? 2 : 8;
      if (Math.hypot(a.denX - a.x, a.denY - a.y) > r) {
        this.moveTo(a, a.denX, a.denY, def.walk * 0.8);
        return;
      }
    }
    this.wander(a, def.walk * 0.6);
  }

  isRock(x: number, y: number) {
    const fx = Math.floor(x);
    const fy = Math.floor(y);
    return fx >= 0 && fy >= 0 && fx < W && fy < H && this.terrain[fy * W + fx] === ROCK;
  }

  private nearDen(b: Agent) {
    return b.denX >= 0 && Math.hypot(b.denX - b.x, b.denY - b.y) < 2;
  }

  /** Pick a rock to nest on: the nearest one, or for a young hawk the least crowded of a few. */
  private findNest(a: Agent, spread = false) {
    const rocks: number[] = [];
    for (let i = 0; i < W * H; i++) if (this.terrain[i] === ROCK) rocks.push(i);
    if (!rocks.length) return;
    let best = -1;
    let score = Infinity;
    const tries = spread ? Math.min(12, rocks.length) : rocks.length;
    for (let k = 0; k < tries; k++) {
      const i = spread ? rocks[Math.floor(this.rand() * rocks.length)] : rocks[k];
      const x = (i % W) + 0.5;
      const y = Math.floor(i / W) + 0.5;
      let sc = Math.hypot(x - a.x, y - a.y);
      if (spread) {
        sc = 0;
        for (const b of this.agents) if (b.sp === 'hawk' && !b.dead && b !== a && Math.hypot(b.denX - x, b.denY - y) < 8) sc++;
      }
      if (sc < score) {
        score = sc;
        best = i;
      }
    }
    a.denX = (best % W) + 0.5;
    a.denY = Math.floor(best / W) + 0.5;
  }

  private mushroom(a: Agent, season: number) {
    a.age++;
    const cx = Math.floor(a.x);
    const cy = Math.floor(a.y);
    let got = 0;
    if (season !== 3) {
      for (let y = Math.max(0, cy - 1); y <= Math.min(H - 1, cy + 1); y++)
        for (let x = Math.max(0, cx - 1); x <= Math.min(W - 1, cx + 1); x++) {
          const i = y * W + x;
          const take = Math.min(this.detritus[i], 0.003);
          this.detritus[i] -= take;
          got += take;
        }
      // Released as nutrients over a wider patch.
      let cells = 0;
      for (let y = Math.max(0, cy - 2); y <= Math.min(H - 1, cy + 2); y++)
        for (let x = Math.max(0, cx - 2); x <= Math.min(W - 1, cx + 2); x++) if (this.terrain[y * W + x] === SOIL) cells++;
      const share = (got * 0.9) / Math.max(1, cells);
      for (let y = Math.max(0, cy - 2); y <= Math.min(H - 1, cy + 2); y++)
        for (let x = Math.max(0, cx - 2); x <= Math.min(W - 1, cx + 2); x++) {
          const i = y * W + x;
          if (this.terrain[i] === SOIL) this.nutrient[i] += share;
        }
    }
    a.e += got * 3 - 0.0012;
    a.food += got;
    if (a.e > 1.6) a.e = 1.6;
    if (a.e <= 0 || a.age > YEAR * 2) {
      this.die(a, a.e <= 0 ? 'faded' : 'old');
      return;
    }
    // Spores to a spot with dead matter nearby.
    if (a.e > 1.2 && season !== 3 && this.rand() < 0.004 && this.countOf('mushroom') < 90) {
      for (let k = 0; k < 6; k++) {
        const x = Math.floor(a.x + (this.rand() * 2 - 1) * 8);
        const y = Math.floor(a.y + (this.rand() * 2 - 1) * 8);
        if (this.blocked(x, y) || this.detritus[y * W + x] < 0.15 || this.mushroomAt(x, y)) continue;
        this.spawn('mushroom', x + 0.5, y + 0.5, 0);
        a.e -= 0.5;
        break;
      }
    }
  }

  private countOf(sp: Sp) {
    let n = 0;
    for (const a of this.agents) if (a.sp === sp && !a.dead) n++;
    for (const a of this.born) if (a.sp === sp) n++;
    return n;
  }

  private mushroomAt(x: number, y: number) {
    return this.agents.some((b) => b.sp === 'mushroom' && !b.dead && Math.floor(b.x) === x && Math.floor(b.y) === y);
  }

  /** Spores also ride the wind to rich dead matter anywhere, once mushrooms live in the box. */
  private windSpores(season: number) {
    if (season === 3) return;
    const n = this.countOf('mushroom');
    if (!n || n > 80 || this.rand() > Math.min(1, n / 8)) return;
    for (let k = 0; k < 10; k++) {
      const x = Math.floor(this.rand() * W);
      const y = Math.floor(this.rand() * H);
      if (this.blocked(x, y) || this.detritus[y * W + x] < 0.5 || this.mushroomAt(x, y)) continue;
      this.spawn('mushroom', x + 0.5, y + 0.5, 0);
      return;
    }
  }

  save(): string {
    return JSON.stringify({
      v: 1,
      rng: this.rng.state,
      tick: this.tick,
      terrain: Array.from(this.terrain),
      moist: Array.from(this.moist, r3),
      grass: Array.from(this.grass, r3),
      nutrient: Array.from(this.nutrient, r3),
      detritus: Array.from(this.detritus, r3),
      agents: [...this.agents, ...this.born]
        .filter((a) => !a.dead)
        .map((a) => [a.sp, r3(a.x), r3(a.y), r3(a.e), a.age, a.cd, r3(a.denX), r3(a.denY)]),
      nextId: this.nextId,
      points: this.points,
      stability: this.stability,
      startSoil: this.startSoil,
      history: this.history,
      log: this.log,
      seen: [...this.seen],
      bornLogged: [...this.bornLogged],
    });
  }

  static load(raw: string | null): Sim | null {
    if (!raw) return null;
    try {
      const d = JSON.parse(raw);
      if (d.v !== 1) return null;
      const s = new Sim();
      s.rng = mulberry(d.rng);
      s.tick = d.tick;
      s.terrain.set(d.terrain);
      s.moist.set(d.moist);
      s.grass.set(d.grass);
      s.nutrient.set(d.nutrient);
      s.detritus.set(d.detritus);
      s.nextId = d.nextId;
      s.points = d.points;
      s.stability = d.stability;
      s.startSoil = d.startSoil;
      s.history = d.history;
      s.log = d.log;
      s.seen = new Set(d.seen);
      s.bornLogged = new Set(d.bornLogged);
      for (const [sp, x, y, e, age, cd, denX, denY] of d.agents as [Sp, number, number, number, number, number, number, number][]) {
        const a = s.spawn(sp, x, y, age);
        a.e = e;
        a.cd = cd;
        a.denX = denX;
        a.denY = denY;
      }
      s.agents = s.born;
      s.born = [];
      return s;
    } catch {
      return null;
    }
  }
}
