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
const cell = (x: number, y: number) => y * W + x;
const inside = (x: number, y: number) => x >= 0 && y >= 0 && x < W && y < H;
const other = (s: Side): Side => (s === 0 ? 1 : 0);
const FAR = 1e9;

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

  private attack(): Set<Soldier> {
    const busy = new Set<Soldier>();
    const hits: [Soldier | Building, number][] = [];
    for (const side of this.sides) {
      for (const u of side.units) {
        const def = unit(u.k);
        if (u.cd > 0) u.cd--;
        const foe = this.nearest(u.s, def.range, (v) => apart(u, v));
        let wall: Building | null = null;
        if (!foe) {
          let bd = def.range + 1;
          for (const b of this.sides[other(u.s)].buildings) { const d = toRect(u, b); if (d < bd) { bd = d; wall = b; } }
          if (!wall) continue;
        }
        busy.add(u);
        if (u.cd > 0) continue;
        u.cd = def.every;
        const to: [number, number] = foe ? [foe.x, foe.y] : [clamp(u.x, wall!.x, wall!.x + wall!.w - 1), clamp(u.y, wall!.y, wall!.y + wall!.h - 1)];
        this.shots.push({ from: [u.x, u.y], to, ranged: def.range > 1, s: u.s, by: u.id, hit: (foe ?? wall!).id });
        if (!foe) { hits.push([wall!, u.dmg * def.siege]); continue; }
        hits.push([foe, u.dmg * (def.vs?.[unit(foe.k).tag] ?? 1)]);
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
    const [f0, f1] = this.field!;
    const f = [f0, f1];
    const first = this.state.turn % 2;
    const walkers = [...this.sides[0].units, ...this.sides[1].units].filter((u) => !busy.has(u));
    const steps = new Map(walkers.map((u) => [u, f[u.s][cell(u.x, u.y)]]));
    walkers.sort((a, b) => steps.get(a)! - steps.get(b)! || (a.s !== b.s ? (a.s === first ? -1 : 1) : a.id - b.id));
    for (const u of walkers) {
      const def = unit(u.k);
      for (let n = 0; n < def.speed; n++) {
        const seen = this.nearest(u.s, RULES.sight, (v) => apart(u, v));
        if (n && seen && apart(u, seen) <= def.range) break;
        let to = seen ? this.approach(u, seen, def.range) : -1;
        if (to < 0) to = this.advance(u, f[u.s]);
        const at = cell(u.x, u.y);
        if (to < 0) { u.last = -1; break; }
        this.units[at] = null;
        u.last = at;
        u.x = to % W;
        u.y = (to / W) | 0;
        this.units[to] = u;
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

  /** First step of the shortest way to get the target into range, looking only nearby. */
  private approach(u: Soldier, t: Soldier, range: number): number {
    const R = RULES.sight + 2, start = cell(u.x, u.y);
    const from = new Map<number, number>([[start, -1]]);
    const q = [start];
    for (let n = 0; n < q.length; n++) {
      const c = q[n], x = c % W, y = (c / W) | 0;
      if (n && Math.max(Math.abs(x - t.x), Math.abs(y - t.y)) <= range) {
        let p = c;
        while (from.get(p) !== start) p = from.get(p)!;
        return p;
      }
      for (const [dx, dy] of DIRS) {
        const e = this.free(x, y, dx, dy);
        if (e < 0 || from.has(e) || Math.abs(x + dx - u.x) > R || Math.abs(y + dy - u.y) > R) continue;
        from.set(e, c);
        q.push(e);
      }
    }
    return -1;
  }

  /** One step along the way to the enemy's buildings; around friends, but never a real retreat. */
  private advance(u: Soldier, f: Float32Array): number {
    let best = -1, bd = f[cell(u.x, u.y)] + 1.01;
    for (const [dx, dy] of DIRS) {
      const c = this.free(u.x, u.y, dx, dy);
      if (c >= 0 && c !== u.last && f[c] < bd) { bd = f[c]; best = c; }
    }
    return best;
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
