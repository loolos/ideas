// Pure game logic for 小兵冲阵: no drawing, no DOM. One World is one run of a level.
//
// Coordinates: x runs 0..W across the road, y is the distance along the road and grows
// forward (up on screen). The camera's camY is the world y at the bottom of the screen;
// it moves forward at a steady speed until the boss comes into view.
import { type Effect, type Level } from './level';

export const W = 360;
const CAMERA_SPEED = 46;
const ARMY_SPEED = 170;
const SOLDIER_SPEED = 230;
const FOE_SPEED = 70;
const MELEE_RANGE = 11;
const ARROW_SPEED = 430;
const ARCHER_RANGE = 250;
const VOLLEY_EVERY = 1.1;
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
  /** Seconds left of the shooting pose (archers). */
  shoot: number;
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
}

export interface Squad {
  x: number;
  y: number;
  banner: boolean;
  hasBearer: boolean;
  level: number;
  /** Banner charge 0..1; when full the squad grows and levels up. */
  charge: number;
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
}

export interface Boss {
  x: number;
  y: number;
  hp: number;
  maxHp: number;
  alive: boolean;
  hurt: number;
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
  puffs: Puff[] = [];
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

  private spawnSquad(x: number, y: number, n: number, banner: boolean, level: number) {
    const sq: Squad = { x, y, banner, hasBearer: banner, level, charge: 0, sinceMelee: 99, awake: false, foes: [] };
    if (banner) sq.foes.push({ x, y, ox: 0, oy: 0, hp: 3, bearer: true, alive: true, squad: sq });
    this.addFoes(sq, n);
    this.squads.push(sq);
  }

  private addFoes(sq: Squad, n: number) {
    const start = sq.foes.length;
    for (let i = 0; i < n; i++) {
      const [ox, oy] = spiral(start + i + (sq.banner ? 0 : 0), 8);
      sq.foes.push({ x: sq.x + ox, y: sq.y + oy, ox, oy, hp: sq.level, bearer: false, alive: true, squad: sq });
    }
  }

  private float(x: number, y: number, text: string, good: boolean) {
    this.floats.push({ x, y, text, good, t: 0 });
  }

  private applyGate(g: Gate) {
    const fx = g.fx;
    let text: string;
    if (fx.kind === 'arrow') {
      this.arrowMult = Math.min(MAX_ARROW_MULT, this.arrowMult + fx.n);
      text = `箭 ×${this.arrowMult}`;
    } else {
      const kind: Kind = fx.kind === 'inf' ? 0 : 1;
      const have = kind === 0 ? this.infantry : this.archers;
      const name = kind === 0 ? '步' : '弓';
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
    this.float(this.ax, this.ay + 30, text, !(fx.kind !== 'arrow' && fx.op === '-'));
  }

  step(dt: number) {
    if (this.status !== 'playing') {
      this.tickEffects(dt);
      return;
    }
    this.time += dt;
    this.spawnAhead();

    // Camera
    this.camY = Math.min(this.camStop, this.camY + CAMERA_SPEED * dt);

    // Army centre walks toward the steered point, which rides along with the camera.
    const wantY = this.camY + this.tyScreen * this.viewH;
    const r = Math.min(this.armyRadius, W / 2 - 12);
    const wantX = Math.max(r, Math.min(W - r, this.tx));
    const dx = wantX - this.ax;
    const dy = wantY - this.ay;
    const d = Math.hypot(dx, dy);
    const prevY = this.ay;
    if (d > 0.5) {
      const m = Math.min(d, ARMY_SPEED * dt);
      this.ax += (dx / d) * m;
      this.ay += (dy / d) * m;
    }
    this.ay = Math.max(this.ay, this.camY + 14);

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
        const m = Math.min(gd, SOLDIER_SPEED * dt);
        s.x += (gx / gd) * m;
        s.y += (gy / gd) * m;
      }
      s.shoot = Math.max(0, s.shoot - dt);
    }

    this.moveFoes(dt);
    this.melee();
    this.shoot(dt);
    this.moveArrows(dt);
    this.tickEffects(dt);

    if (this.formationDirty) this.reform();
    this.bestArmy = Math.max(this.bestArmy, this.soldiers.length);
    if (this.soldiers.length === 0) this.status = 'lost';
    else if (this.boss && !this.boss.alive) this.status = 'won';
  }

  /** Bring level events into the world a little before they scroll into view. */
  private spawnAhead() {
    const ev = this.level.events;
    while (this.next < ev.length && ev[this.next].y < this.camY + this.viewH + 120) {
      const e = ev[this.next++];
      if (e.gates) {
        for (const g of e.gates) this.gates.push({ x: g.x, y: e.y, w: g.w, fx: g.fx, row: this.next, used: false, taken: false });
      }
      if (e.squad) this.spawnSquad(e.squad.x, e.y, e.squad.n, !!e.squad.banner, e.squad.level ?? 1);
      if (e.boss) {
        this.boss = { x: e.boss.x, y: e.y, hp: e.boss.hp, maxHp: e.boss.hp, alive: true, hurt: 0 };
        this.camStop = e.y - this.viewH * 0.8;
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

      // Squads march down the road at you and charge when you are close.
      const dx = this.ax - sq.x;
      const dy = this.ay - sq.y;
      const d = Math.hypot(dx, dy) || 1;
      if (d < reach) {
        sq.x += (dx / d) * 34 * dt;
        sq.y += (dy / d) * 34 * dt;
      } else {
        // Banner squads shadow you sideways so they are hard to slip past.
        const side = sq.banner ? 40 : 12;
        sq.x += Math.sign(dx) * Math.min(Math.abs(dx), side * dt);
        sq.y -= (sq.banner ? 12 : 22) * dt;
      }

      // Banner charge: grows while left alone, falls while our spearmen are in its ranks.
      sq.sinceMelee += dt;
      if (sq.banner && sq.hasBearer) {
        if (sq.sinceMelee < 0.4) sq.charge = Math.max(0, sq.charge - 0.3 * dt);
        else sq.charge += dt / this.level.bannerSeconds;
        if (sq.charge >= 1) {
          sq.charge = 0;
          sq.level = Math.min(3, sq.level + 1);
          for (const f of sq.foes) if (!f.bearer) f.hp = Math.max(f.hp, sq.level);
          this.addFoes(sq, 3 + sq.level);
          this.float(sq.x, sq.y + 40, sq.level >= 3 ? '敌军增援' : `敌军变强 ${LEVEL_NAME[sq.level]}`, false);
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
    this.squads = this.squads.filter((sq) => sq.foes.length > 0 && sq.y > this.camY - 80);
  }

  private melee() {
    for (const s of this.soldiers) {
      if (!s.alive) continue;
      for (const sq of this.squads) {
        if (Math.abs(sq.x - s.x) > 90 || Math.abs(sq.y - s.y) > 90) continue;
        for (const f of sq.foes) {
          if (!f.alive) continue;
          if (Math.abs(f.x - s.x) > MELEE_RANGE || Math.abs(f.y - s.y) > MELEE_RANGE) continue;
          // Spearmen trade one for one; archers caught in melee just fall.
          if (s.kind === 0) {
            sq.sinceMelee = 0;
            this.hitFoe(f, 1);
          }
          this.kill(s);
          break;
        }
        if (!s.alive) break;
      }
      const b = this.boss;
      if (s.alive && b && b.alive && Math.abs(b.x - s.x) < 18 && Math.abs(b.y - s.y) < 18) {
        if (s.kind === 0) this.hitBoss(1);
        this.kill(s);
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
      sq.charge = 0;
      sq.level = Math.max(1, sq.level - 1);
      for (const o of sq.foes) if (o.alive) o.hp = Math.min(o.hp, sq.level);
      const bonus = this.level.bannerBonus;
      this.add(0, bonus);
      this.float(f.x, f.y + 20, `夺旗！步 +${bonus}`, true);
    }
  }

  private hitBoss(dmg: number) {
    const b = this.boss;
    if (!b || !b.alive) return;
    b.hp -= dmg;
    b.hurt = 0.15;
    if (b.hp <= 0) {
      b.alive = false;
      this.puffs.push({ x: b.x, y: b.y, t: 0, red: true });
    }
  }

  private shoot(dt: number) {
    this.volley -= dt;
    if (this.volley > 0) return;
    this.volley = VOLLEY_EVERY;
    const archers = this.soldiers.filter((s) => s.kind === 1);
    if (archers.length === 0) return;

    const targets: Array<{ f: Foe | null; x: number; y: number; hp: number; d: number }> = [];
    for (const sq of this.squads) {
      for (const f of sq.foes) {
        if (!f.alive || f.y < this.ay - 20) continue;
        const d = Math.hypot(f.x - this.ax, f.y - this.ay);
        if (d < ARCHER_RANGE) targets.push({ f, x: f.x, y: f.y, hp: f.hp, d });
      }
    }
    const b = this.boss;
    if (b && b.alive) {
      const d = Math.hypot(b.x - this.ax, b.y - this.ay);
      if (d < ARCHER_RANGE + 20) targets.push({ f: null, x: b.x, y: b.y, hp: Infinity, d: d + 60 });
    }
    if (targets.length === 0) return;
    targets.sort((a, b2) => a.d - b2.d);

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
      this.arrows.push({ x0: a.x, y0: a.y, x1: tx, y1: ty, t: -Math.random() * 0.12, dur: len / ARROW_SPEED, dmg, foe: t.f, boss: !t.f });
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
      if (a.boss) this.hitBoss(a.dmg);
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
  }
}

export const LEVEL_NAME = ['', '乡勇', '精兵', '铁甲'];
