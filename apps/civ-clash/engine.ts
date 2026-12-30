// The rules, with no drawing and no clock: step() plays one turn. The same start and the same
// orders always give the same battle, so the balance script can play thousands of them.
import { building, LEVELS, MAX_LEVEL, RULES, SCORE, trainable, unit, type BuildingId, type CivId, type UnitId } from './data';
import { groundOf, H, W, ZONE, type MapId } from './maps';

export type Side = 0 | 1;

export interface Soldier {
  id: number;
  k: UnitId;
  s: Side;
  x: number;
  y: number;
  /** Where it stood before this turn: drawing glides from there. */
  px: number;
  py: number;
  hp: number;
  max: number;
  dmg: number;
  cd: number;
  /** The cell it just left, so it does not walk to and fro. */
  last: number;
}

export interface Building {
  id: number;
  k: BuildingId;
  s: Side;
  lv: number;
  /** Lowest corner of the footprint, and its size along x and y. */
  x: number;
  y: number;
  w: number;
  h: number;
  hp: number;
  max: number;
  /** Turns of training done. */
  t: number;
  cd: number;
}

export interface SideState {
  civ: CivId;
  gold: number;
  /** Multiplies all income (difficulty). */
  rate: number;
  /** Enemy soldiers killed, what they were worth, and enemy buildings razed. */
  killed: number;
  worth: number;
  razed: number;
  units: Soldier[];
  buildings: Building[];
}

export type Order =
  | { do: 'build'; k: BuildingId; x: number; y: number }
  | { do: 'upgrade'; id: number };

/** What happened in the last turn, for drawing. Coordinates are cell centres. */
export interface Shot { from: [number, number]; to: [number, number]; ranged: boolean; s: Side; by: number; hit: number }

export interface GameState {
  map: MapId;
  turn: number;
  sides: [SideState, SideState];
  nextId: number;
  over: null | { winner: Side | null; reason: 'city' | 'time' };
}

const DIRS = [[1, 0], [-1, 0], [0, 1], [0, -1], [1, 1], [1, -1], [-1, 1], [-1, -1]];
/** The path map has a border of one cell; steps in it, and the two cells a diagonal step passes. */
const COLS = W, ROWS = H, PW = W + 2, PH = H + 2;
const STEP = DIRS.map(([dx, dy]) => dy * PW + dx);
const SIDE_A = DIRS.map(([dx]) => dx);
const SIDE_B = DIRS.map(([, dy]) => dy * PW);
const cell = (x: number, y: number) => y * W + x;
const inside = (x: number, y: number) => x >= 0 && y >= 0 && x < W && y < H;
const other = (s: Side): Side => (s === 0 ? 1 : 0);
const FAR = 1e9;
const STAY = -1;
/** Soldiers fall back when the enemies around are this many times stronger. */
const RETREAT = 2;
/** Someone tearing down a building turns to an enemy this near. */
const WALL = 4;
/** An enemy one is good against counts as this many cells nearer. */
const PREFER = 5;

export const upgradeCost = (b: Building) => (b.lv >= MAX_LEVEL || b.k === 'city' ? null : building(b.k).cost * LEVELS.cost[b.lv]);

/** Turns this building needs for one soldier. */
export const trainTime = (k: BuildingId, lv: number) => (building(k).every ?? 0) * LEVELS.every[lv - 1];

export class Game {
  readonly ground: Uint8Array;
  shots: Shot[] = [];
  fallen: { x: number; y: number; s: Side; k: UnitId }[] = [];
  /** Soldier or building on each cell. */
  private units: (Soldier | null)[] = new Array(W * H).fill(null);
  private solid: Uint8Array;
  /** Steps to the nearest enemy building, per side. */
  private field: [Float32Array, Float32Array] | null = null;

  constructor(public state: GameState) {
    this.ground = groundOf(state.map);
    this.solid = Uint8Array.from(this.ground);
    for (const s of state.sides) {
      for (const b of s.buildings) this.mark(b, 1);
      for (const u of s.units) this.units[cell(u.x, u.y)] = u;
    }
  }

  static start(civs: [CivId, CivId], map: MapId = 'coast', rate = 1): Game {
    const side = (civ: CivId, r: number): SideState => ({ civ, gold: RULES.start, rate: r, killed: 0, worth: 0, razed: 0, units: [], buildings: [] });
    const g = new Game({ map, turn: 0, sides: [side(civs[0], 1), side(civs[1], rate)], nextId: 1, over: null });
    const [d, w] = building('city').size;
    const y = Math.floor((H - w) / 2);
    g.add(0, 'city', 0, y);
    g.add(1, 'city', W - d, y);
    return g;
  }

  get sides() {
    return this.state.sides;
  }

  incomeOf(s: Side): number {
    const side = this.sides[s];
    let sum = RULES.income;
    for (const b of side.buildings) sum += (building(b.k).income ?? 0) * LEVELS.income[b.lv - 1];
    return sum * side.rate;
  }

  // ---- building ----

  /** Why a building cannot stand here, or null when it can. Price is not part of it. */
  blocked(s: Side, k: BuildingId, x: number, y: number): null | 'zone' | 'taken' | 'soldiers' | 'trapped' {
    const [w, h] = building(k).size;
    const from = s === 0 ? 0 : W - ZONE;
    if (x < from || y < 0 || x + w > from + ZONE || y + h > H) return 'zone';
    for (let j = y; j < y + h; j++) for (let i = x; i < x + w; i++) if (this.solid[cell(i, j)]) return 'taken';
    for (let j = y; j < y + h; j++) for (let i = x; i < x + w; i++) if (this.units[cell(i, j)]) return 'soldiers';
    // Nobody may be walled in: every soldier and every training building needs a way out.
    const b = { x, y, w, h };
    this.mark(b, 1);
    const d = this.flow(s);
    const out = (r: { x: number; y: number; w: number; h: number }) => this.around(r).some((c) => !this.solid[c] && d[c] < FAR);
    const side = this.sides[s];
    const ok = side.units.every((u) => d[cell(u.x, u.y)] < FAR)
      && side.buildings.every((o) => !building(o.k).trains || out(o))
      && (!building(k).trains || out(b));
    this.mark(b, 0);
    return ok ? null : 'trapped';
  }

  order(s: Side, o: Order): boolean {
    if (this.state.over) return false;
    const side = this.sides[s];
    if (o.do === 'build') {
      const cost = building(o.k).cost;
      if (o.k === 'city' || side.gold < cost || this.blocked(s, o.k, o.x, o.y)) return false;
      side.gold -= cost;
      this.add(s, o.k, o.x, o.y);
      return true;
    }
    const b = side.buildings.find((v) => v.id === o.id);
    const cost = b && upgradeCost(b);
    if (!b || cost == null || side.gold < cost) return false;
    side.gold -= cost;
    b.lv++;
    const max = Math.round(building(b.k).hp * LEVELS.hp[b.lv - 1]);
    b.hp += max - b.max;
    b.max = max;
    return true;
  }

  private add(s: Side, k: BuildingId, x: number, y: number) {
    const def = building(k);
    const b: Building = { id: this.state.nextId++, k, s, lv: 1, x, y, w: def.size[0], h: def.size[1], hp: def.hp, max: def.hp, t: 0, cd: 0 };
    this.sides[s].buildings.push(b);
    this.mark(b, 1);
    this.field = null;
  }

  private mark(b: { x: number; y: number; w: number; h: number }, v: 0 | 1) {
    for (let j = b.y; j < b.y + b.h; j++) for (let i = b.x; i < b.x + b.w; i++) this.solid[cell(i, j)] = v;
  }

  /** The cells that touch a building. */
  private around(b: { x: number; y: number; w: number; h: number }): number[] {
    const out: number[] = [];
    for (let j = b.y - 1; j <= b.y + b.h; j++) {
      for (let i = b.x - 1; i <= b.x + b.w; i++) {
        const edge = j < b.y || j === b.y + b.h || i < b.x || i === b.x + b.w;
        if (edge && inside(i, j)) out.push(cell(i, j));
      }
    }
    return out;
  }

  /** Breadth-first distance from every enemy building, around everything solid. */
  private flow(s: Side): Float32Array {
    const d = new Float32Array(W * H).fill(FAR);
    const q: number[] = [];
    for (const b of this.sides[other(s)].buildings) {
      for (let j = b.y; j < b.y + b.h; j++) for (let i = b.x; i < b.x + b.w; i++) { d[cell(i, j)] = 0; q.push(cell(i, j)); }
    }
    for (let n = 0; n < q.length; n++) {
      const c = q[n], x = c % W, y = (c / W) | 0;
      for (let k = 0; k < 4; k++) {
        const X = x + DIRS[k][0], Y = y + DIRS[k][1];
        if (!inside(X, Y)) continue;
        const e = cell(X, Y);
        if (this.solid[e] || d[e] <= d[c] + 1) continue;
        d[e] = d[c] + 1;
        q.push(e);
      }
    }
    return d;
  }

  // ---- one turn ----

  step() {
    const st = this.state;
    if (st.over) return;
    st.turn++;
    this.shots = [];
    this.fallen = [];
    for (const s of st.sides) for (const u of s.units) { u.px = u.x; u.py = u.y; }
    this.earnAndTrain();
    const busy = this.attack();
    this.clear();
    if (st.over) return;
    this.field ??= [this.flow(0), this.flow(1)];
    this.move(busy);
    if (st.turn >= RULES.limit) this.callTime();
  }

  private earnAndTrain() {
    const { turn } = this.state;
    this.field ??= [this.flow(0), this.flow(1)];
    for (const s of [0, 1] as Side[]) {
      const side = this.sides[s];
      if (turn % RULES.payday === 0) side.gold += this.incomeOf(s);
      for (const b of side.buildings) {
        const k = trainable(b.k);
        if (!k) continue;
        const need = trainTime(b.k, b.lv);
        b.t = Math.min(b.t + 1, need);
        if (b.t < need || side.units.length >= RULES.cap) continue;
        // Out of the door that is nearest to the enemy.
        const f = this.field[s];
        let best = -1;
        for (const c of this.around(b)) if (!this.solid[c] && !this.units[c] && f[c] < FAR && (best < 0 || f[c] < f[best])) best = c;
        if (best < 0) continue;
        const def = unit(k), m = LEVELS.power[b.lv - 1], x = best % W, y = (best / W) | 0;
        const u: Soldier = { id: this.state.nextId++, k, s, x, y, px: x, py: y, hp: def.hp * m, max: def.hp * m, dmg: def.dmg * m, cd: 0, last: -1 };
        this.units[best] = u;
        side.units.push(u);
        b.t = 0;
      }
    }
  }

  /** Nearest enemy soldier within r cells; the weaker one when two are as near. */
  private nearest(s: Side, r: number, dist: (v: Soldier) => number): Soldier | null {
    let best: Soldier | null = null, bd = FAR;
    for (const v of this.sides[other(s)].units) {
      const d = dist(v);
      if (d <= r && (d < bd || (d === bd && v.hp < best!.hp))) { bd = d; best = v; }
    }
    return best;
  }

  /**
   * The best enemy in range: one this soldier is good against, one it can finish off, a crowd
   * for a splash; near ones when that is equal. Enemies who are about to fall are left alone.
   */
  private target(u: Soldier, pending: Map<Soldier, number>): Soldier | null {
    const def = unit(u.k), foes = this.sides[other(u.s)].units;
    let best: Soldier | null = null, bs = -FAR;
    for (const v of foes) {
      const d = apart(u, v);
      if (d > def.range) continue;
      const left = v.hp - (pending.get(v) ?? 0), mult = def.vs?.[unit(v.k).tag] ?? 1;
      let score = mult * 10 - d - (left / v.max) * 4;
      if (left <= 0) score -= 100;
      else if (left <= u.dmg * mult) score += 5;
      if (def.splash) for (const w of foes) if (w !== v && apart(v, w) <= 1) score += 3;
      if (score > bs) { bs = score; best = v; }
    }
    return best;
  }

  private attack(): Set<Soldier> {
    const busy = new Set<Soldier>();
    const hits: [Soldier | Building, number][] = [];
    /** Damage already on its way, so that nobody wastes a blow on a falling enemy. */
    const pending = new Map<Soldier, number>();
    for (const side of this.sides) {
      for (const u of side.units) {
        const def = unit(u.k);
        if (u.cd > 0) u.cd--;
        const foe = this.target(u, pending);
        let wall: Building | null = null;
        if (!foe) {
          let bd = def.range + 1;
          for (const b of this.sides[other(u.s)].buildings) { const d = toRect(u, b); if (d < bd) { bd = d; wall = b; } }
          if (!wall) continue;
          // Soldiers first: leave the wall for an enemy who is close by.
          if (def.range === 1 && this.nearest(u.s, WALL, (v) => apart(u, v))) wall = null;
          if (!wall) continue;
        }
        busy.add(u);
        if (u.cd > 0) continue;
        u.cd = def.every;
        const to: [number, number] = foe ? [foe.x, foe.y] : [clamp(u.x, wall!.x, wall!.x + wall!.w - 1), clamp(u.y, wall!.y, wall!.y + wall!.h - 1)];
        this.shots.push({ from: [u.x, u.y], to, ranged: def.range > 1, s: u.s, by: u.id, hit: (foe ?? wall!).id });
        if (!foe) { hits.push([wall!, u.dmg * def.siege]); continue; }
        const blow = u.dmg * (def.vs?.[unit(foe.k).tag] ?? 1);
        hits.push([foe, blow]);
        pending.set(foe, (pending.get(foe) ?? 0) + blow);
        let more = def.splash ?? 0;
        if (more) {
          for (const v of this.sides[other(u.s)].units) {
            if (more && v !== foe && apart(foe, v) <= 1) { hits.push([v, u.dmg]); more--; }
          }
        }
      }
      for (const b of side.buildings) {
        const gun = building(b.k).shot;
        if (!gun) continue;
        if (b.cd > 0) b.cd--;
        if (b.cd > 0) continue;
        const foe = this.nearest(b.s, gun.range, (v) => toRect(v, b));
        if (!foe) continue;
        b.cd = gun.every;
        hits.push([foe, gun.dmg * LEVELS.power[b.lv - 1]]);
        this.shots.push({ from: [b.x + (b.w - 1) / 2, b.y + (b.h - 1) / 2], to: [foe.x, foe.y], ranged: true, s: b.s, by: b.id, hit: foe.id });
      }
    }
    for (const [t, d] of hits) t.hp -= d;
    return busy;
  }

  private clear() {
    for (const s of [0, 1] as Side[]) {
      const side = this.sides[s], foe = this.sides[other(s)];
      side.units = side.units.filter((u) => {
        if (u.hp > 0) return true;
        this.units[cell(u.x, u.y)] = null;
        this.fallen.push({ x: u.x, y: u.y, s, k: u.k });
        foe.killed++;
        foe.worth += building(u.k).cost;
        return false;
      });
      side.buildings = side.buildings.filter((b) => {
        if (b.hp > 0) return true;
        this.mark(b, 0);
        this.field = null;
        foe.razed++;
        return false;
      });
    }
    const lost = this.sides.map((s) => !s.buildings.some((b) => b.k === 'city'));
    if (lost[0] || lost[1]) this.state.over = { winner: lost[0] && lost[1] ? null : lost[0] ? 1 : 0, reason: 'city' };
  }

  private move(busy: Set<Soldier>) {
    const paths = [this.paths(0, busy), this.paths(1, busy)];
    const [f0, f1] = this.field!;
    const f = [f0, f1];
    const first = this.state.turn % 2;
    const walkers = [...this.sides[0].units, ...this.sides[1].units].filter((u) => !busy.has(u));
    const steps = new Map(walkers.map((u) => [u, f[u.s][cell(u.x, u.y)]]));
    walkers.sort((a, b) => steps.get(a)! - steps.get(b)! || (a.s !== b.s ? (a.s === first ? -1 : 1) : a.id - b.id));
    for (const u of walkers) {
      const def = unit(u.k);
      for (let n = 0; n < def.speed; n++) {
        const to = this.think(u, paths[u.s], n > 0);
        if (to === STAY) break;
        this.go(u, to);
      }
    }
  }

  private free(x: number, y: number, dx: number, dy: number): number {
    const X = x + dx, Y = y + dy;
    if (!inside(X, Y)) return -1;
    const c = cell(X, Y);
    if (this.solid[c] || this.units[c]) return -1;
    // No squeezing diagonally past a corner.
    if (dx && dy && (this.solid[cell(X, y)] || this.solid[cell(x, Y)])) return -1;
    return c;
  }

  private go(u: Soldier, to: number) {
    const at = cell(u.x, u.y);
    this.units[at] = null;
    u.last = at;
    u.x = to % W;
    u.y = (to / W) | 0;
    this.units[to] = u;
  }

  /** Where a soldier who is not fighting steps next, or STAY. */
  private think(u: Soldier, path: Int32Array, again: boolean): number {
    const def = unit(u.k), foes = this.sides[other(u.s)].units;
    // Whom to go for: near enemies, and rather those this soldier is good against.
    let goal: Soldier | null = null, bd = FAR, near = FAR;
    for (const v of foes) {
      const d = apart(u, v);
      if (d > RULES.sight) continue;
      near = Math.min(near, d);
      const worth = d - (def.vs?.[unit(v.k).tag] ? PREFER : 0);
      if (worth < bd || (worth === bd && v.hp < goal!.hp)) { bd = worth; goal = v; }
    }
    if (goal) {
      if (again && apart(u, goal) <= def.range) return STAY;
      // Outnumbered with friends coming up behind: fall back to them instead of dying alone.
      if (near > 1 && this.outnumbered(u)) return this.retreat(u);
      const to = this.reach(u, goal, def.range);
      if (to !== STAY) return to;
    }
    return this.follow(u, path);
  }

  private outnumbered(u: Soldier): boolean {
    const deep = u.s === 0 ? u.x : W - 1 - u.x;
    // At home, or already storming the enemy's zone, there is no turning back.
    if (deep < ZONE + 10 || deep > W - ZONE - 12) return false;
    let mine = 0, theirs = 0, coming = 0;
    for (const v of this.sides[u.s].units) {
      const d = apart(u, v), p = v.hp * v.dmg;
      if (d <= RULES.sight) mine += p;
      else if (d <= 24 && (u.s === 0 ? v.x < u.x : v.x > u.x)) coming += p;
    }
    for (const v of this.sides[other(u.s)].units) if (apart(u, v) <= RULES.sight + 2) theirs += v.hp * v.dmg;
    return coming > 0 && theirs > mine * RETREAT;
  }

  private retreat(u: Soldier): number {
    const back = u.s === 0 ? -1 : 1;
    for (const dy of u.id % 2 ? [0, 1, -1] : [0, -1, 1]) {
      const c = this.free(u.x, u.y, back, dy);
      if (c >= 0) return c;
    }
    return STAY;
  }

  /** One step down the path map, around whoever is in the way. */
  private follow(u: Soldier, path: Int32Array): number {
    const at = (u.y + 1) * PW + u.x + 1, here = path[at];
    let best = STAY, bd = here + 3;
    for (let k = 0; k < 8; k++) {
      const j = (k + (u.id % 2) * 4) % 8, [dx, dy] = DIRS[j];
      const c = this.free(u.x, u.y, dx, dy);
      if (c < 0 || c === u.last) continue;
      const d = path[at + STEP[j]] + (dx && dy ? 3 : 2);
      if (d < bd) { bd = d; best = c; }
    }
    if (best === STAY) u.last = -1;
    return best;
  }

  /**
   * Walking distance to the enemy's buildings, where cells held by fighting friends count as
   * long detours. So a crowd flows around a fight and spreads over several buildings.
   */
  private paths(s: Side, busy: Set<Soldier>): Int32Array {
    // The hottest loop of the game: plain arrays, and a border so that no step needs a bounds check.
    const d = new Int32Array(PW * PH).fill(FAR), extra = new Int32Array(PW * PH).fill(-1);
    for (let y = 0; y < ROWS; y++) for (let x = 0, c = y * COLS, p = (y + 1) * PW + 1; x < COLS; x++, c++, p++) if (!this.solid[c]) extra[p] = 0;
    for (const u of this.sides[s].units) extra[(u.y + 1) * PW + u.x + 1] = busy.has(u) ? 16 : 1;
    // One list per distance; a step costs at most 3 + 16, so 20 lists used in turn are enough.
    const lists: number[][] = Array.from({ length: 20 }, () => []);
    let open = 0;
    for (const b of this.sides[other(s)].buildings) {
      for (let j = b.y; j < b.y + b.h; j++) for (let i = b.x; i < b.x + b.w; i++) { const p = (j + 1) * PW + i + 1; d[p] = 0; lists[0].push(p); open++; }
    }
    for (let v = 0; open > 0; v++) {
      const list = lists[v % 20];
      open -= list.length;
      for (let n = 0; n < list.length; n++) {
        const p = list[n];
        if (d[p] !== v) continue;
        for (let k = 0; k < 8; k++) {
          const e = p + STEP[k], x = extra[e];
          if (x < 0 || (k > 3 && (extra[p + SIDE_A[k]] < 0 || extra[p + SIDE_B[k]] < 0))) continue;
          const w = v + (k > 3 ? 3 : 2) + x;
          if (w < d[e]) { d[e] = w; lists[w % 20].push(e); open++; }
        }
      }
      list.length = 0;
    }
    return d;
  }

  /** Scratch for reach(): which search saw a cell last, and from where. */
  private stamp = new Int32Array(W * H);
  private came = new Int32Array(W * H);
  private round = 0;

  /**
   * First step of the shortest free way that brings the target into range. When there is none,
   * the step that gets closest, so the second rank closes up instead of wandering off.
   */
  private reach(u: Soldier, t: Soldier, range: number): number {
    const R = RULES.sight + 2, start = cell(u.x, u.y), mark = ++this.round;
    const q = [start];
    this.stamp[start] = mark;
    let end = STAY, bd = apart(u, t);
    for (let n = 0; n < q.length; n++) {
      const c = q[n], x = c % W, y = (c / W) | 0;
      const d = Math.max(Math.abs(x - t.x), Math.abs(y - t.y));
      if (d < bd) { bd = d; end = c; }
      if (d <= range) { end = c; break; }
      for (let k = 0; k < 8; k++) {
        const dx = DIRS[k][0], dy = DIRS[k][1];
        if (Math.abs(x + dx - u.x) > R || Math.abs(y + dy - u.y) > R) continue;
        const e = this.free(x, y, dx, dy);
        if (e < 0 || this.stamp[e] === mark) continue;
        this.stamp[e] = mark;
        this.came[e] = c;
        q.push(e);
      }
    }
    if (end === STAY || end === start) return STAY;
    while (this.came[end] !== start) end = this.came[end];
    return end;
  }

  /** The three parts of a side's score, in points. */
  score(s: Side): { city: number; kills: number; razed: number; total: number } {
    const side = this.sides[s];
    const hp = side.buildings.find((b) => b.k === 'city')?.hp ?? 0;
    const city = Math.ceil(hp / SCORE.cityHp), kills = Math.floor(side.worth / SCORE.killWorth), razed = side.razed * SCORE.razed;
    return { city, kills, razed, total: city + kills + razed };
  }

  private callTime() {
    const a = this.score(0).total, b = this.score(1).total;
    this.state.over = { winner: a === b ? null : a > b ? 0 : 1, reason: 'time' };
  }
}

const clamp = (v: number, lo: number, hi: number) => Math.max(lo, Math.min(hi, v));
const apart = (a: { x: number; y: number }, b: { x: number; y: number }) => Math.max(Math.abs(a.x - b.x), Math.abs(a.y - b.y));
/** Cells between a soldier and the edge of a building; 1 = touching. */
function toRect(u: { x: number; y: number }, b: { x: number; y: number; w: number; h: number }): number {
  return Math.max(b.x - u.x, u.x - (b.x + b.w - 1), b.y - u.y, u.y - (b.y + b.h - 1), 0);
}
