// Pure game logic for 小兵冲阵: no drawing, no DOM. One World is one run of a level.
//
// Coordinates: x runs 0..W across the road, y is the distance along the road and grows
// forward (up on screen). The camera's camY is the world y at the bottom of the screen;
// it moves forward at a steady speed until the boss comes into view.
import { tx } from '../../shared/i18n';
import { type Effect, type Level } from './level';
import type { Sound } from './sounds';

export const W = 360;
const CAMERA_SPEED = 34;
const ARMY_SPEED = 95;
const SOLDIER_SPEED = 140;
const FOE_SPEED = 55;
/** Enemy riders charge when you come within this distance of them, faster than you can run. */
export const CAV_RANGE = 150;
/** Enemy archers: how close you must be, how often they shoot, and the warning before arrows land. */
const BOW_RANGE = 330;
const BOW_EVERY = 2.6;
export const RAIN_WARN = 1.4;
/** Arrow rain and burning ground kill any soldier they catch (spearmen have 2 HP). */
const RAIN_DAMAGE = 2;
const FIRE_TICK = 1.8;
/** A charging boss rider. */
const RIDER_SPEED = 170;
/** The boss: walking speed, blade reach, and how much of an arrow's damage gets through. */
export const BOSS_REACH = 46;
const BOSS_SPEED = 14;
const BOSS_ARROW = 0.34;
/** A city gate: half its width, and how far below the wall the army must stay. */
export const GATE_HALF = 34;
const WALL_GAP = 14;
/** Seconds between sallies of defenders from beside the gate. */
const GATE_SALLY_EVERY = 8;
/** Granaries: how close spearmen must stand to set them alight, and the great granary's size. */
export const GRANARY_R = 20;
export const DEPOT_R = 44;
/** A retreat's wall of fire: how far up from the bottom of the screen it burns, and how often. */
export const BLAZE_H = 40;
const BLAZE_TICK = 0.5;
/** In mud the army slows down, more the bigger it is: at MUD_CROWD soldiers it barely moves. */
const MUD_CROWD = 60;
const MUD_MIN = 0.3;
/** Seconds between waves of relief troops once the great granary's clock runs out. */
const RELIEF_EVERY = 3;
/** The battering ram: hit points, how hard and how often it strikes the gate, and the shelter it gives. */
export const RAM_HP = 8;
const RAM_HIT = 5;
const RAM_EVERY = 1.5;
export const RAM_COVER = 30;
const CAV_SPEED = 112;
const CAV_HP = 3;
/** Squads you slipped past turn round and follow you a little faster than the camera. */
const CHASE_SPEED = CAMERA_SPEED + 16;
const MELEE_RANGE = 11;
const ARROW_SPEED = 430;
const ARCHER_RANGE = 210;
const VOLLEY_EVERY = 1.4;
const MAX_ARMY = 240;
const MAX_ARROW_MULT = 3;

export type Kind = 0 | 1; // 0 spearman, 1 archer

export interface Soldier {
  kind: Kind;
  x: number;
  y: number;
  /** Formation slot, relative to the army centre. */
  sx: number;
  sy: number;
  alive: boolean;
  /** Seconds left of the shooting pose (archers), or until the next blow at the boss (spearmen). */
  shoot: number;
  /** Spearmen can take two hits, archers one. */
  hp: number;
}

export interface Foe {
  x: number;
  y: number;
  ox: number;
  oy: number;
  hp: number;
  bearer: boolean;
  alive: boolean;
  squad: Squad;
  /** Riders: their charge velocity, and seconds until they turn toward you again. */
  horse?: boolean;
  charging?: boolean;
  vx?: number;
  vy?: number;
  aim?: number;
}

export interface Squad {
  x: number;
  y: number;
  banner: boolean;
  hasBearer: boolean;
  /** Half the squad's width: line squads stretch across the road. */
  half: number;
  line: boolean;
  cav: boolean;
  /** Enemy archers: they stand still and rain arrows on you. */
  bow: boolean;
  /** Banner squads: 0..1 toward the flag's next call for recruits. */
  recruit: number;
  /** Seconds since our spearmen last fought this squad. */
  sinceMelee: number;
  awake: boolean;
  foes: Foe[];
}

export interface Gate {
  x: number;
  y: number;
  w: number;
  fx: Effect;
  row: number;
  used: boolean;
  taken: boolean;
}

export interface Arrow {
  x0: number;
  y0: number;
  x1: number;
  y1: number;
  t: number;
  dur: number;
  dmg: number;
  foe: Foe | null;
  boss: boolean;
  granary?: Granary;
}

export interface Boss {
  x: number;
  y: number;
  hp: number;
  maxHp: number;
  alive: boolean;
  hurt: number;
  /** Seconds until the next sweep of his blade and the next call for guards. */
  swing: number;
  summon: number;
  /** Seconds left of the sweep animation. */
  slam: number;
  kind: 'guard' | 'rider' | 'gate' | 'depot';
  /** Great granary: relief waves sent so far once its clock ran out. */
  wave?: number;
  name: string;
  /** Riders: resting (open to attack), aiming, or charging. */
  phase: 'rest' | 'aim' | 'charge';
  pt: number;
  vx: number;
  vy: number;
  aimX: number;
  aimY: number;
}

/** A patch of burning ground. Map fires burn and die down in turn; ours come from fire arrows. */
/** A roadside granary. Spearmen next to it set it alight, fire and fire arrows burn it. */
export interface Granary {
  x: number;
  y: number;
  hp: number;
  maxHp: number;
  bonus: number;
  alive: boolean;
  hurt: number;
}

/** Mud the army wades through. */
export interface Mud {
  x0: number;
  x1: number;
  y0: number;
  y1: number;
}

export interface Ram {
  x: number;
  y: number;
  hp: number;
  /** Seconds until its next blow at the gate, and of the hurt flash. */
  hit: number;
  hurt: number;
}

export interface Fire {
  x0: number;
  x1: number;
  y0: number;
  y1: number;
  on: number;
  off: number;
  t: number;
  tick: number;
  ours: boolean;
  ttl: number;
}

/** Is this fire burning right now, and is a map fire about to flare up again? */
export function fireBurning(f: Fire): boolean {
  return f.ours ? f.ttl > 0 : f.t % (f.on + f.off) < f.on;
}
export function fireWarning(f: Fire): boolean {
  return !f.ours && f.t % (f.on + f.off) > f.on + f.off - 0.8;
}

/** Enemy arrows on their way: a red circle for t seconds, then they land (fall plays the hit). */
export interface Rain {
  x: number;
  y: number;
  r: number;
  t: number;
  fall: number;
}

export interface Float {
  x: number;
  y: number;
  text: string;
  good: boolean;
  t: number;
}

export interface Puff {
  x: number;
  y: number;
  t: number;
  red: boolean;
}

export type Status = 'playing' | 'won' | 'lost';

/** Sunflower spiral: slot i of a round crowd, 0 at the centre. */
function spiral(i: number, gap: number): [number, number] {
  const r = gap * Math.sqrt(i + 0.3);
  const a = i * 2.39996;
  return [r * Math.cos(a), r * Math.sin(a)];
}

export class World {
  readonly level: Level;
  status: Status = 'playing';
  time = 0;
  camY = 0;
  /** Visible world height; set by the view on every resize. */
  viewH = 600;
  /** Army centre (world) and where the player wants it, as a point on the screen. */
  ax = W / 2;
  ay = 120;
  tx = W / 2;
  tyScreen = 0.22;
  arrowMult = 1;
  volley = 0.6;
  soldiers: Soldier[] = [];
  squads: Squad[] = [];
  gates: Gate[] = [];
  arrows: Arrow[] = [];
  boss: Boss | null = null;
  floats: Float[] = [];
  /** Sounds to play, drained by the view every frame. */
  sounds: Sound[] = [];
  puffs: Puff[] = [];
  fires: Fire[] = [];
  rains: Rain[] = [];
  fireArrows = false;
  ram: Ram | null = null;
  granaries: Granary[] = [];
  muds: Mud[] = [];
  /** The finish line of a retreat, once it is in sight. */
  finishY = Infinity;
  private blazeTick = 0;
  /** Soldiers the boss rider has already ridden over in this charge. */
  private trampled = new Set<Soldier>();
  private firePatches = 0;
  /** The camera stops here so the boss stays on screen. */
  private camStop = Infinity;
  private next = 0;
  private bestArmy = 0;
  private formationDirty = true;

  constructor(level: Level) {
    this.level = level;
    this.add(0, level.start.inf);
    this.add(1, level.start.arc);
    this.ay = this.camY + this.viewH * this.tyScreen;
    for (const s of this.soldiers) {
      s.x = this.ax + s.sx;
      s.y = this.ay + s.sy;
    }
  }

  get infantry() {
    return this.soldiers.reduce((n, s) => n + (s.alive && s.kind === 0 ? 1 : 0), 0);
  }

  get archers() {
    return this.soldiers.reduce((n, s) => n + (s.alive && s.kind === 1 ? 1 : 0), 0);
  }

  get armyRadius() {
    return 7.2 * Math.sqrt(this.soldiers.length + 0.3) + 6;
  }

  /** Stars for a won run: by how many soldiers are left, out of the most you had. */
  stars(): number {
    const left = this.soldiers.length;
    if (this.status !== 'won') return 0;
    if (left >= this.level.stars[1]) return 3;
    if (left >= this.level.stars[0]) return 2;
    return 1;
  }

  get peak() {
    return this.bestArmy;
  }

  /** The player tapped or dragged: screen point in world units from the bottom-left. */
  steer(x: number, yFromBottom: number) {
    this.tx = Math.max(16, Math.min(W - 16, x));
    this.tyScreen = Math.max(0.06, Math.min(0.9, yFromBottom / this.viewH));
  }

  private add(kind: Kind, n: number) {
    n = Math.min(n, MAX_ARMY - this.soldiers.length);
    for (let i = 0; i < n; i++) {
      this.soldiers.push({
        kind,
        x: this.ax + (Math.random() - 0.5) * 20,
        y: this.ay + (Math.random() - 0.5) * 20,
        sx: 0,
        sy: 0,
        alive: true,
        shoot: 0,
        hp: kind === 0 ? 2 : 1,
      });
    }
    if (n > 0) this.formationDirty = true;
  }

  private remove(kind: Kind, n: number) {
    // Lose from the back of that kind's slots first.
    const own = this.soldiers.filter((s) => s.kind === kind).sort((a, b) => a.sy - b.sy);
    for (const s of own.slice(0, n)) this.kill(s);
  }

  private kill(s: Soldier) {
    if (!s.alive) return;
    s.alive = false;
    this.puffs.push({ x: s.x, y: s.y, t: 0, red: false });
    this.formationDirty = true;
  }

  /** Spearmen take the front and outer slots, archers the back and middle. */
  private reform() {
    this.soldiers = this.soldiers.filter((s) => s.alive);
    const n = this.soldiers.length;
    const slots: Array<[number, number]> = [];
    for (let i = 0; i < n; i++) slots.push(spiral(i, 7.2));
    slots.sort((a, b) => b[1] + Math.hypot(a[0], a[1]) * 0.7 - (a[1] + Math.hypot(b[0], b[1]) * 0.7));
    const inf = this.soldiers.filter((s) => s.kind === 0);
    const arc = this.soldiers.filter((s) => s.kind === 1);
    // Within each kind, keep soldiers near their old place: sort both by x.
    const infSlots = slots.slice(0, inf.length).sort((a, b) => a[0] - b[0]);
    const arcSlots = slots.slice(inf.length).sort((a, b) => a[0] - b[0]);
    inf.sort((a, b) => a.x - b.x).forEach((s, i) => ([s.sx, s.sy] = infSlots[i]));
    arc.sort((a, b) => a.x - b.x).forEach((s, i) => ([s.sx, s.sy] = arcSlots[i]));
    this.formationDirty = false;
  }

  private spawnSquad(x: number, y: number, n: number, o: { banner?: boolean; hp?: number; wide?: number; cav?: boolean; bow?: boolean } = {}) {
    const banner = !!o.banner;
    const hp = o.hp ?? 1;
    const wide = o.wide ?? 0;
    const cav = !!o.cav;
    const bow = !!o.bow;
    const line = wide > 0;
    const sq: Squad = { x, y, banner, hasBearer: banner, half: 40, line, cav, bow, recruit: 0, sinceMelee: 99, awake: false, foes: [] };
    if (bow) {
      // A row of archers at the roadside, facing down the road.
      for (let i = 0; i < n; i++) {
        const ox = (i - (n - 1) / 2) * 16;
        sq.foes.push({ x: x + ox, y, ox, oy: 0, hp: 1, bearer: false, alive: true, squad: sq });
      }
      sq.half = n * 8 + 20;
      this.squads.push(sq);
      return;
    }
    if (cav) {
      // A row of riders waiting at the roadside.
      for (let i = 0; i < n; i++) {
        const ox = (i - (n - 1) / 2) * 24;
        sq.foes.push({ x: x + ox, y, ox, oy: 0, hp: CAV_HP, bearer: false, alive: true, squad: sq, horse: true, vx: 0, vy: 0, aim: 0 });
      }
      this.squads.push(sq);
      return;
    }
    if (banner) sq.foes.push({ x, y, ox: 0, oy: 0, hp: 3, bearer: true, alive: true, squad: sq });
    if (line) {
      // Rows of soldiers across the road: too wide to walk round.
      const cols = Math.max(1, Math.floor(wide / 13));
      for (let i = 0; i < n; i++) {
        const ox = ((i % cols) - (cols - 1) / 2) * 13;
        const oy = Math.floor(i / cols) * 13;
        sq.foes.push({ x: x + ox, y: y + oy, ox, oy, hp, bearer: false, alive: true, squad: sq });
      }
      sq.half = wide / 2 + 20;
    } else this.addFoes(sq, n, hp, null);
    this.squads.push(sq);
  }

  /** Adds soldiers to a round squad; recruits (from) run in from the roadside. */
  private addFoes(sq: Squad, n: number, hp: number, from: number | null) {
    const start = sq.foes.length;
    for (let i = 0; i < n; i++) {
      const [ox, oy] = spiral(start + i, 8);
      const x = from ?? sq.x + ox;
      sq.foes.push({ x, y: sq.y + oy, ox, oy, hp, bearer: false, alive: true, squad: sq });
    }
    sq.half = Math.max(sq.half, 8 * Math.sqrt(sq.foes.length) + 30);
  }

  private float(x: number, y: number, text: string, good: boolean) {
    this.floats.push({ x, y, text, good, t: 0 });
  }

  private applyGate(g: Gate) {
    const fx = g.fx;
    let text: string;
    if (fx.kind === 'fire') {
      this.fireArrows = true;
      text = tx('火箭！', 'Fire arrows!');
    } else if (fx.kind === 'ram') {
      if (this.ram) this.ram.hp = RAM_HP;
      else this.ram = { x: this.ax, y: this.ay + this.armyRadius + 14, hp: RAM_HP, hit: 0, hurt: 0 };
      text = tx('冲车！', 'Ram!');
    } else if (fx.kind === 'arrow') {
      this.arrowMult = Math.min(MAX_ARROW_MULT, this.arrowMult + fx.n);
      text = tx(`箭 ×${this.arrowMult}`, `Arrows ×${this.arrowMult}`);
    } else {
      const kind: Kind = fx.kind === 'inf' ? 0 : 1;
      const have = kind === 0 ? this.infantry : this.archers;
      const name = kind === 0 ? tx('步', 'Inf') : tx('弓', 'Arch');
      if (fx.op === '+') {
        this.add(kind, fx.n);
        text = `${name} +${fx.n}`;
      } else if (fx.op === 'x') {
        this.add(kind, have * (fx.n - 1));
        text = `${name} ×${fx.n}`;
      } else {
        this.remove(kind, fx.n);
        text = `${name} −${fx.n}`;
      }
    }
    const good = !('op' in fx && fx.op === '-');
    this.float(this.ax, this.ay + 30, text, good);
    this.sounds.push(good ? 'gateGood' : 'gateBad');
  }

  step(dt: number) {
    if (this.status !== 'playing') {
      this.tickEffects(dt);
      return;
    }
    this.time += dt;
    this.spawnAhead();

    // Camera
    this.camY = Math.min(this.camStop, this.camY + (this.level.speed ?? CAMERA_SPEED) * dt);

    // Army centre walks toward the steered point, which rides along with the camera.
    const wantY = this.camY + this.tyScreen * this.viewH;
    const r = Math.min(this.armyRadius, W / 2 - 12);
    const wantX = Math.max(r, Math.min(W - r, this.tx));
    const dx = wantX - this.ax;
    const dy = wantY - this.ay;
    const d = Math.hypot(dx, dy);
    const prevY = this.ay;
    if (d > 0.5) {
      const m = Math.min(d, ARMY_SPEED * this.mudFactor(this.ax, this.ay) * dt);
      this.ax += (dx / d) * m;
      this.ay += (dy / d) * m;
    }
    this.ay = Math.max(this.ay, this.camY + 14);
    const wall = this.wallY();
    this.ay = Math.min(this.ay, wall - WALL_GAP - (this.ram ? 26 : 6));

    // Gates: the army centre decides which one you went through.
    for (const g of this.gates) {
      if (g.used) continue;
      if (prevY < g.y && this.ay >= g.y && Math.abs(this.ax - g.x) <= g.w / 2) {
        g.taken = true;
        for (const o of this.gates) if (o.row === g.row) o.used = true;
        this.applyGate(g);
      } else if (this.ay > g.y + 30) {
        g.used = true;
      }
    }

    if (this.formationDirty) this.reform();

    // Soldiers run to their slots.
    for (const s of this.soldiers) {
      const gx = this.ax + s.sx - s.x;
      const gy = this.ay + s.sy - s.y;
      const gd = Math.hypot(gx, gy);
      if (gd > 0.3) {
        // Soldiers stuck in mud fall behind their slots.
        const m = Math.min(gd, SOLDIER_SPEED * (this.inMud(s.x, s.y) ? 0.45 : 1) * dt);
        s.x += (gx / gd) * m;
        s.y += (gy / gd) * m;
      }
      s.y = Math.min(s.y, wall - WALL_GAP);
      const dp = this.boss;
      if (dp && dp.alive && dp.kind === 'depot') {
        // Nobody walks through the great granary: they crowd round it.
        const ex = s.x - dp.x;
        const ey = s.y - dp.y;
        const ed = Math.hypot(ex, ey) || 1;
        if (ed < DEPOT_R * 0.85) {
          s.x = dp.x + (ex / ed) * DEPOT_R * 0.85;
          s.y = dp.y + (ey / ed) * DEPOT_R * 0.85;
        }
      }
      s.shoot = Math.max(0, s.shoot - dt);
    }
    this.moveRam(dt, wall);

    this.moveFoes(dt);
    this.moveBoss(dt);
    this.melee();
    this.tickRains(dt);
    this.tickFires(dt);
    this.tickBlaze(dt);
    this.shoot(dt);
    this.moveArrows(dt);
    this.tickEffects(dt);

    if (this.formationDirty) this.reform();
    this.bestArmy = Math.max(this.bestArmy, this.soldiers.length);
    if (this.soldiers.length === 0) this.status = 'lost';
    else if (this.boss && !this.boss.alive) this.status = 'won';
    else if (this.ay >= this.finishY) this.status = 'won';
    if (this.status !== 'playing') this.sounds.push(this.status === 'won' ? 'win' : 'lose');
  }

  /** Bring level events into the world a little before they scroll into view. */
  private spawnAhead() {
    const ev = this.level.events;
    while (this.next < ev.length && ev[this.next].y < this.camY + this.viewH + 120) {
      const e = ev[this.next++];
      if (e.gates) {
        for (const g of e.gates) this.gates.push({ x: g.x, y: e.y, w: g.w, fx: g.fx, row: this.next, used: false, taken: false });
      }
      if (e.squad) this.spawnSquad(e.squad.x, e.y, e.squad.n, e.squad);
      if (e.fire) {
        const f = e.fire;
        this.fires.push({ x0: f.x0, x1: f.x1, y0: e.y, y1: e.y + f.h, on: f.on, off: f.off, t: f.phase ?? 0, tick: 0, ours: false, ttl: 0 });
      }
      if (e.mud) this.muds.push({ x0: e.mud.x0, x1: e.mud.x1, y0: e.y, y1: e.y + e.mud.h });
      if (e.finish) this.finishY = e.y;
      if (e.granary) {
        const g = e.granary;
        this.granaries.push({ x: g.x, y: e.y, hp: g.hp, maxHp: g.hp, bonus: g.bonus, alive: true, hurt: 0 });
      }
      if (e.boss) {
        const k = e.boss;
        this.boss = {
          x: k.x, y: e.y, hp: k.hp, maxHp: k.hp, alive: true, hurt: 0, swing: 2, summon: 5, slam: 0,
          kind: k.kind ?? 'guard', name: k.name, phase: 'rest', pt: k.time ?? 2, vx: 0, vy: 0, aimX: k.x, aimY: e.y,
        };
        // Leave room above a great granary for its name and health bar.
        this.camStop = e.y - this.viewH * (k.kind === 'depot' ? 0.68 : 0.8);
      }
    }
  }

  private moveFoes(dt: number) {
    const reach = this.armyRadius + 70;
    for (const sq of this.squads) {
      sq.foes = sq.foes.filter((f) => f.alive);
      if (sq.foes.length === 0) continue;
      if (!sq.awake && sq.y < this.camY + this.viewH - 10) sq.awake = true;
      if (!sq.awake) continue;
      if (sq.cav) {
        this.moveRiders(sq, dt);
        continue;
      }
      if (sq.bow) {
        this.bowVolley(sq, dt);
        continue;
      }

      // Squads march down the road at you and charge when you are close. A squad you
      // slipped past turns round and follows you, so dodging only buys time.
      const dx = this.ax - sq.x;
      const dy = this.ay - sq.y;
      const d = Math.hypot(dx, dy) || 1;
      if (sq.y < this.ay - 20 && !sq.line) {
        sq.x += (dx / d) * CHASE_SPEED * dt;
        sq.y += (dy / d) * CHASE_SPEED * dt;
      } else if (d < reach && !sq.line) {
        sq.x += (dx / d) * 28 * dt;
        sq.y += (dy / d) * 28 * dt;
      } else {
        // Banner squads also shadow you sideways so they are hard to slip past.
        const side = sq.line ? 0 : sq.banner ? 30 : 10;
        sq.x += Math.sign(dx) * Math.min(Math.abs(dx), side * dt);
        sq.y -= (sq.banner ? 10 : 24) * dt;
      }

      // The flag calls up recruits every few seconds, except while our spearmen are in its ranks.
      sq.sinceMelee += dt;
      if (sq.banner && sq.hasBearer && sq.sinceMelee > 0.4) {
        sq.recruit += dt / this.level.recruitEvery;
        if (sq.recruit >= 1) {
          sq.recruit = 0;
          const n = this.level.recruitCount;
          this.addFoes(sq, n, 1, sq.x < W / 2 ? -10 : W + 10);
          this.float(sq.x, sq.y + 44, tx(`招兵 +${n}`, `Recruits +${n}`), false);
          this.sounds.push('recruit');
        }
      }

      for (const f of sq.foes) {
        const gx = sq.x + f.ox - f.x;
        const gy = sq.y + f.oy - f.y;
        const gd = Math.hypot(gx, gy);
        if (gd > 0.3) {
          const m = Math.min(gd, FOE_SPEED * dt);
          f.x += (gx / gd) * m;
          f.y += (gy / gd) * m;
        }
      }
    }
    // Chasers may drop out of sight for a while; line squads behind you are done.
    this.squads = this.squads.filter((sq) => sq.foes.length > 0 && sq.y > this.camY - (sq.line || sq.bow ? 60 : 300));
  }

  /** Riders wait until you come close, then charge; every so often they wheel round at you again. */
  private moveRiders(sq: Squad, dt: number) {
    const reach = CAV_RANGE + this.armyRadius;
    let sx = 0;
    let sy = 0;
    for (const f of sq.foes) {
      const dx = this.ax - f.x;
      const dy = this.ay - f.y;
      const d = Math.hypot(dx, dy) || 1;
      if (!f.charging) {
        // Drift down the road with the squad, keeping level with you.
        f.y -= 10 * dt;
        f.x += Math.sign(dx) * Math.min(Math.abs(dx), 14 * dt);
        if (d < reach) {
          // The whole troop goes when one of them sees you.
          for (const o of sq.foes) o.charging = true;
          this.float(sq.x, sq.y + 30, tx('骑兵冲锋！', 'Cavalry charge!'), false);
          this.sounds.push('charge');
        }
      }
      if (f.charging) {
        f.aim = (f.aim ?? 0) - dt;
        if (f.aim <= 0) {
          // Aim a little past you, so a rider that misses overshoots and has to turn.
          f.vx = (dx / d) * CAV_SPEED;
          f.vy = (dy / d) * CAV_SPEED;
          f.aim = 1.3;
        }
        f.x = Math.max(8, Math.min(W - 8, f.x + (f.vx ?? 0) * dt));
        f.y += (f.vy ?? 0) * dt;
      }
      sx += f.x;
      sy += f.y;
    }
    sq.x = sx / sq.foes.length;
    sq.y = sy / sq.foes.length;
    sq.half = Math.max(40, ...sq.foes.map((f) => Math.max(Math.abs(f.x - sq.x), Math.abs(f.y - sq.y)) + 20));
  }

  private melee() {
    for (const s of this.soldiers) {
      if (!s.alive) continue;
      // One exchange of blows per soldier per step.
      let fought = false;
      for (const sq of this.squads) {
        if (Math.abs(sq.x - s.x) > sq.half || Math.abs(sq.y - s.y) > sq.half + 40) continue;
        for (const f of sq.foes) {
          if (!f.alive) continue;
          const range = f.horse ? MELEE_RANGE + 4 : MELEE_RANGE;
          if (Math.abs(f.x - s.x) > range || Math.abs(f.y - s.y) > range) continue;
          // Spearmen strike back and can take two hits;
          // archers caught in melee just fall.
          if (s.kind === 0) {
            sq.sinceMelee = 0;
            this.hitFoe(f, 1);
          }
          s.hp -= 1;
          if (s.hp <= 0) this.kill(s);
          fought = true;
          this.sounds.push('clash');
          break;
        }
        if (fought) break;
      }
      const b = this.boss;
      // Spearmen next to the boss hack at him every couple of seconds; his sweep is what
      // hurts them. Archers that reach him are cut down at once.
      if (s.alive && s.kind === 0 && s.shoot <= 0) {
        // Spearmen next to a granary put a torch to it.
        for (const g of this.granaries) {
          if (!g.alive || Math.hypot(g.x - s.x, g.y - s.y) > GRANARY_R + 8) continue;
          s.shoot = 2;
          this.hitGranary(g, 1);
          break;
        }
      }
      if (s.alive && s.kind === 0 && b && b.alive && b.kind === 'depot') {
        if (Math.hypot(b.x - s.x, b.y - s.y) < DEPOT_R + 8 && s.shoot <= 0) {
          s.shoot = 2;
          this.hitBoss(1);
        }
      } else if (s.alive && s.kind === 0 && b && b.alive && b.kind === 'gate') {
        // Spearmen at the foot of the gate hack at it; the wall keeps everyone else off.
        if (Math.abs(s.x - b.x) < GATE_HALF && s.y > b.y - WALL_GAP - 12 && s.shoot <= 0) {
          s.shoot = 2;
          this.hitBoss(1);
        }
      } else if (s.alive && b && b.alive && b.kind !== 'gate' && b.kind !== 'depot' && (b.kind === 'guard' || b.phase === 'rest') && Math.hypot(b.x - s.x, b.y - s.y) < 26) {
        if (s.kind === 1) this.kill(s);
        else if (s.shoot <= 0) {
          s.shoot = 2;
          this.hitBoss(1);
        }
      }
    }
  }

  private hitFoe(f: Foe, dmg: number) {
    if (!f.alive) return;
    f.hp -= dmg;
    if (f.hp > 0) return;
    f.alive = false;
    this.puffs.push({ x: f.x, y: f.y, t: 0, red: true });
    const sq = f.squad;
    if (f.bearer) {
      sq.hasBearer = false;
      const bonus = this.level.bannerBonus;
      this.add(0, bonus);
      this.float(f.x, f.y + 20, tx(`夺旗！收编 步 +${bonus}`, `Banner taken! Infantry +${bonus}`), true);
      this.sounds.push('banner');
    }
  }

  /**
   * The boss walks at you, sweeps his blade every few seconds (one hit to everyone close
   * by), and calls up a few guards now and then. Arrows barely scratch his armour.
   */
  private moveBoss(dt: number) {
    const b = this.boss;
    if (!b || !b.alive || b.y > this.camY + this.viewH) return;
    if (b.kind === 'rider') {
      this.moveRiderBoss(b, dt);
      return;
    }
    if (b.kind === 'depot') {
      // The clock runs once the granary is in sight; its guards come out every few seconds.
      b.pt -= dt;
      if (b.pt <= 0) {
        // Yuan Shao's relief army arrives: ever bigger waves from behind until the
        // granary burns or nobody is left.
        b.swing -= dt;
        if (b.swing <= 0) {
          b.wave = (b.wave ?? 0) + 1;
          b.swing = RELIEF_EVERY;
          const n = 8 + 4 * b.wave;
          const x = b.wave % 2 ? 70 : W - 70;
          this.spawnSquad(x, this.camY - 30, n, { hp: 2 });
          this.squads[this.squads.length - 1].awake = true;
          this.float(W / 2, this.camY + this.viewH * 0.3, tx(`援兵第 ${b.wave} 波 ${n} 人`, `Relief wave ${b.wave}: ${n} men`), false);
          this.sounds.push('charge');
        }
      }
      b.summon -= dt;
      if (b.summon <= 0) {
        b.summon = GATE_SALLY_EVERY;
        const side = this.ax < b.x ? -1 : 1;
        this.spawnSquad(b.x + side * (DEPOT_R + 20), b.y - 10, 6, { hp: 2 });
        this.squads[this.squads.length - 1].awake = true;
        this.float(b.x, b.y + 50, tx('守军杀出 6 人', '6 defenders rush out'), false);
        this.sounds.push('recruit');
      }
      return;
    }
    if (b.kind === 'gate') {
      b.slam = Math.max(0, b.slam - dt);
      // Defenders sally out by the gate every few seconds, more of them as it weakens.
      b.summon -= dt;
      if (b.summon <= 0) {
        b.summon = GATE_SALLY_EVERY;
        const n = b.hp > b.maxHp / 2 ? 4 : 6;
        const side = this.ax < b.x ? -1 : 1;
        this.spawnSquad(b.x + side * (GATE_HALF + 30), b.y - WALL_GAP - 20, n);
        this.squads[this.squads.length - 1].awake = true;
        this.float(b.x, b.y - 40, tx(`守军出城 ${n} 人`, `${n} defenders rush out`), false);
        this.sounds.push('recruit');
      }
      return;
    }
    b.slam = Math.max(0, b.slam - dt);
    const dx = this.ax - b.x;
    const dy = this.ay - b.y;
    const d = Math.hypot(dx, dy) || 1;
    if (d > 30) {
      b.x += (dx / d) * BOSS_SPEED * dt;
      b.y += (dy / d) * BOSS_SPEED * dt;
    }
    b.swing -= dt;
    if (b.swing <= 0 && this.soldiers.some((s) => Math.hypot(s.x - b.x, s.y - b.y) < BOSS_REACH)) {
      b.swing = 2.6;
      b.slam = 0.4;
      for (const s of this.soldiers) {
        if (Math.hypot(s.x - b.x, s.y - b.y) >= BOSS_REACH) continue;
        s.hp -= 1;
        if (s.hp <= 0) this.kill(s);
      }
      this.sounds.push('slam');
    }
    b.summon -= dt;
    if (b.summon <= 0) {
      b.summon = 8;
      this.spawnSquad(b.x, b.y - 24, 4);
      this.squads[this.squads.length - 1].awake = true;
      this.float(b.x, b.y + 30, tx('渠帅召来亲兵', 'The chief calls his guards'), false);
      this.sounds.push('recruit');
    }
  }

  /**
   * A mounted boss: he rests (the only time he can be hurt up close), takes aim at you,
   * then charges straight through, trampling everyone in his path.
   */
  private moveRiderBoss(b: Boss, dt: number) {
    b.pt -= dt;
    if (b.phase === 'rest') {
      if (b.pt <= 0) {
        // He picks his line once: you have a second to get out of the way.
        b.phase = 'aim';
        b.pt = 1;
        b.aimX = this.ax;
        b.aimY = this.ay;
        this.trampled.clear();
      }
    } else if (b.phase === 'aim') {
      if (b.pt <= 0) {
        const dx = b.aimX - b.x;
        const dy = b.aimY - b.y;
        const d = Math.hypot(dx, dy) || 1;
        b.vx = (dx / d) * RIDER_SPEED;
        b.vy = (dy / d) * RIDER_SPEED;
        b.phase = 'charge';
        // Long enough to ride right through you and out the other side.
        b.pt = Math.min(1.6, (d + 90) / RIDER_SPEED);
        this.sounds.push('charge');
      }
    } else {
      b.x = Math.max(20, Math.min(W - 20, b.x + b.vx * dt));
      b.y = Math.max(this.camY + 30, Math.min(this.camY + this.viewH - 30, b.y + b.vy * dt));
      for (const s of this.soldiers) {
        if (!s.alive || this.trampled.has(s) || Math.hypot(s.x - b.x, s.y - b.y) > 18) continue;
        this.trampled.add(s);
        s.hp -= 1;
        if (s.hp <= 0) this.kill(s);
        this.sounds.push('clash');
      }
      if (b.pt <= 0) {
        b.phase = 'rest';
        b.pt = 2.4;
        this.float(b.x, b.y + 34, tx(`${b.name}勒马喘气！`, `${b.name} is out of breath!`), true);
      }
    }
  }

  /** Enemy archers in range send a volley at where you are; it lands after a warning. */
  private bowVolley(sq: Squad, dt: number) {
    if (Math.hypot(this.ax - sq.x, this.ay - sq.y) > BOW_RANGE) return;
    sq.recruit += dt / BOW_EVERY;
    if (sq.recruit < 1) return;
    sq.recruit = 0;
    const r = Math.min(46, 24 + sq.foes.length * 4);
    this.rains.push({ x: this.ax + (Math.random() - 0.5) * 16, y: this.ay + (Math.random() - 0.5) * 16, r, t: RAIN_WARN, fall: 0.35 });
  }

  private tickRains(dt: number) {
    for (const rn of this.rains) {
      if (rn.t > 0) {
        rn.t -= dt;
        if (rn.t > 0) continue;
        this.sounds.push('arrow');
        // The ram takes the arrows meant for whoever sheltering behind it.
        const ram = this.ram;
        const shield = ram && Math.hypot(ram.x - rn.x, ram.y - rn.y) < rn.r + RAM_COVER;
        if (ram && shield) this.hitRam(ram);
        // A shower of arrows kills whoever it catches, spearmen included.
        for (const s of this.soldiers) {
          if (!s.alive || Math.hypot(s.x - rn.x, s.y - rn.y) > rn.r) continue;
          if (ram && shield && Math.hypot(s.x - ram.x, s.y - ram.y) < RAM_COVER) continue;
          s.hp -= RAIN_DAMAGE;
          if (s.hp <= 0) this.kill(s);
        }
      } else rn.fall -= dt;
    }
    this.rains = this.rains.filter((rn) => rn.t > 0 || rn.fall > 0);
  }

  /** Burning ground hurts whoever stands in it; our own fire only hurts the enemy. */
  private tickFires(dt: number) {
    for (const f of this.fires) {
      f.t += dt;
      if (f.ours) f.ttl -= dt;
      f.tick -= dt;
      if (f.tick > 0 || !fireBurning(f)) continue;
      f.tick = FIRE_TICK;
      const inside = (x: number, y: number) => x > f.x0 && x < f.x1 && y > f.y0 && y < f.y1;
      if (!f.ours) {
        for (const s of this.soldiers) {
          if (!s.alive || !inside(s.x, s.y)) continue;
          // Fire, like arrow rain, kills spearmen and archers alike.
          s.hp -= RAIN_DAMAGE;
          if (s.hp <= 0) this.kill(s);
        }
      }
      for (const sq of this.squads) for (const o of sq.foes) if (o.alive && inside(o.x, o.y)) this.hitFoe(o, 1);
      if (f.ours) {
        const near = (x: number, y: number, r: number) => x + r > f.x0 && x - r < f.x1 && y + r > f.y0 && y - r < f.y1;
        for (const g of this.granaries) if (g.alive && near(g.x, g.y, GRANARY_R)) this.hitGranary(g, 2);
        const b = this.boss;
        if (b && b.alive && b.kind === 'depot' && near(b.x, b.y, DEPOT_R)) this.hitBoss(2);
      }
    }
    this.fires = this.fires.filter((f) => (f.ours ? f.ttl > 0 : f.y1 > this.camY - 40));
  }

  /** The city wall, if one is in play: soldiers cannot go past it. */
  wallY(): number {
    const b = this.boss;
    return b && b.kind === 'gate' && b.alive ? b.y : Infinity;
  }

  /** The ram rolls just ahead of the army and batters the gate when it reaches it. */
  private moveRam(dt: number, wall: number) {
    const ram = this.ram;
    if (!ram) return;
    ram.hurt = Math.max(0, ram.hurt - dt);
    const gx = this.ax - ram.x;
    const gy = Math.min(this.ay + this.armyRadius + 12, wall - WALL_GAP) - ram.y;
    const gd = Math.hypot(gx, gy);
    if (gd > 0.3) {
      const m = Math.min(gd, SOLDIER_SPEED * dt);
      ram.x += (gx / gd) * m;
      ram.y += (gy / gd) * m;
    }
    const b = this.boss;
    ram.hit = Math.max(0, ram.hit - dt);
    if (b && b.alive && b.kind === 'gate' && Math.abs(ram.x - b.x) < GATE_HALF && ram.y > b.y - WALL_GAP - 4 && ram.hit <= 0) {
      ram.hit = RAM_EVERY;
      b.slam = 0.3;
      this.hitBoss(RAM_HIT);
      this.sounds.push('slam');
    }
  }

  private hitRam(ram: Ram) {
    ram.hp -= 1;
    ram.hurt = 0.2;
    if (ram.hp > 0) return;
    this.puffs.push({ x: ram.x, y: ram.y, t: 0, red: false });
    this.float(ram.x, ram.y + 20, tx('冲车被毁', 'Ram destroyed'), false);
    this.ram = null;
  }

  inMud(x: number, y: number): boolean {
    return this.muds.some((m) => x > m.x0 && x < m.x1 && y > m.y0 && y < m.y1);
  }

  /** How fast the army moves here: in mud, slower the more soldiers it has. */
  mudFactor(x: number, y: number): number {
    if (!this.inMud(x, y)) return 1;
    return Math.max(MUD_MIN, 1 - this.soldiers.length / MUD_CROWD);
  }

  /** The wall of fire behind a retreating army burns whoever lags at the bottom of the screen. */
  private tickBlaze(dt: number) {
    if (!this.level.blaze) return;
    this.blazeTick -= dt;
    if (this.blazeTick > 0) return;
    this.blazeTick = BLAZE_TICK;
    const line = this.camY + BLAZE_H;
    for (const s of this.soldiers) {
      if (!s.alive || s.y > line) continue;
      s.hp -= RAIN_DAMAGE;
      if (s.hp <= 0) this.kill(s);
    }
    for (const sq of this.squads) for (const f of sq.foes) if (f.alive && f.y < line) this.hitFoe(f, 2);
    this.muds = this.muds.filter((m) => m.y1 > this.camY - 20);
  }

  private hitGranary(g: Granary, dmg: number) {
    g.hp -= dmg;
    g.hurt = 0.2;
    if (g.hp > 0) return;
    g.alive = false;
    // It goes up in flames, and the guards who give up join you.
    this.fires.push({ x0: g.x - 22, x1: g.x + 22, y0: g.y - 18, y1: g.y + 18, on: 0, off: 0, t: 0, tick: 0.2, ours: true, ttl: 4 });
    this.add(0, g.bonus);
    this.float(g.x, g.y + 26, tx(`粮仓烧了！降兵 +${g.bonus}`, `Granary burnt! Prisoners +${g.bonus}`), true);
    this.sounds.push('banner');
  }

  private hitBoss(dmg: number) {
    const b = this.boss;
    if (!b || !b.alive) return;
    b.hp -= dmg;
    b.hurt = 0.15;
    this.sounds.push('bossHit');
    if (b.hp <= 0) {
      b.alive = false;
      this.puffs.push({ x: b.x, y: b.y, t: 0, red: true });
    }
  }

  private shoot(dt: number) {
    this.volley -= dt;
    if (this.volley > 0) return;
    this.volley = VOLLEY_EVERY;
    this.firePatches = 2;
    const archers = this.soldiers.filter((s) => s.kind === 1);
    if (archers.length === 0) return;

    const targets: Array<{ f: Foe | null; x: number; y: number; hp: number; d: number; g?: Granary }> = [];
    for (const sq of this.squads) {
      for (const f of sq.foes) {
        if (!f.alive || f.y < this.ay - 20) continue;
        const d = Math.hypot(f.x - this.ax, f.y - this.ay);
        if (d < ARCHER_RANGE) targets.push({ f, x: f.x, y: f.y, hp: f.hp, d });
      }
    }
    const b = this.boss;
    if (this.fireArrows) {
      // Fire arrows can set a granary alight from afar; plain arrows do nothing to it.
      for (const g of this.granaries) {
        const d = Math.hypot(g.x - this.ax, g.y - this.ay);
        if (g.alive && d < ARCHER_RANGE) targets.push({ f: null, x: g.x, y: g.y, hp: 6, d: d + 40, g });
      }
    }
    if (b && b.alive && b.kind !== 'gate' && (b.kind !== 'depot' || this.fireArrows)) {
      const d = Math.hypot(b.x - this.ax, b.y - this.ay);
      if (d < ARCHER_RANGE + 20) targets.push({ f: null, x: b.x, y: b.y, hp: Infinity, d: d + 60 });
    }
    if (targets.length === 0) return;
    targets.sort((a, b2) => a.d - b2.d);
    this.sounds.push('arrow');

    // Spread arrows so each target gets just enough to die, nearest first.
    let shots = archers.length * this.arrowMult;
    const dmg = Math.max(1, Math.ceil(shots / 160));
    shots = Math.ceil(shots / dmg);
    let ti = 0;
    let pending = 0;
    for (let i = 0; i < shots; i++) {
      const t = targets[ti];
      const a = archers[i % archers.length];
      a.shoot = 0.35;
      const tx = t.x + (Math.random() - 0.5) * 4;
      const ty = t.y + (Math.random() - 0.5) * 4;
      const len = Math.hypot(tx - a.x, ty - a.y);
      this.arrows.push({ x0: a.x, y0: a.y, x1: tx, y1: ty, t: -Math.random() * 0.12, dur: len / ARROW_SPEED, dmg, foe: t.f, boss: !t.f && !t.g, granary: t.g });
      pending += dmg;
      if (pending >= t.hp) {
        ti = (ti + 1) % targets.length;
        pending = 0;
      }
    }
  }

  private moveArrows(dt: number) {
    for (const a of this.arrows) {
      a.t += dt;
      if (a.t < a.dur) continue;
      if (this.fireArrows && this.firePatches > 0 && (!a.boss || this.boss?.kind === 'depot')) {
        // A couple of fire arrows per volley set the ground alight where they land.
        this.firePatches--;
        this.fires.push({ x0: a.x1 - 16, x1: a.x1 + 16, y0: a.y1 - 16, y1: a.y1 + 16, on: 0, off: 0, t: 0, tick: 0.2, ours: true, ttl: 2.5 });
      }
      if (a.granary) {
        if (a.granary.alive) this.hitGranary(a.granary, a.dmg * 0.5);
      } else if (a.boss) this.hitBoss(a.dmg * BOSS_ARROW);
      else if (a.foe && a.foe.alive) this.hitFoe(a.foe, a.dmg);
      else {
        // The target already fell: the arrow may still find someone standing there.
        for (const sq of this.squads) {
          const f = sq.foes.find((o) => o.alive && Math.abs(o.x - a.x1) < 9 && Math.abs(o.y - a.y1) < 9);
          if (f) {
            this.hitFoe(f, a.dmg);
            break;
          }
        }
      }
    }
    this.arrows = this.arrows.filter((a) => a.t < a.dur);
  }

  private tickEffects(dt: number) {
    for (const f of this.floats) {
      f.t += dt;
      f.y += 24 * dt;
    }
    this.floats = this.floats.filter((f) => f.t < 1.4);
    for (const p of this.puffs) p.t += dt;
    this.puffs = this.puffs.filter((p) => p.t < 0.4);
    if (this.boss) this.boss.hurt = Math.max(0, this.boss.hurt - dt);
    for (const g of this.granaries) g.hurt = Math.max(0, g.hurt - dt);
    this.granaries = this.granaries.filter((g) => g.y > this.camY - 60);
  }
}
