// Game rules and turn flow. The Game class owns the state and pushes immutable
// snapshots to React through subscribe/getSnapshot (useSyncExternalStore).
import { STAGES, type Kind, type Role } from './stages';

export type Terrain = 'plain' | 'forest' | 'hill' | 'rock' | 'water' | 'bridge' | 'village';
export type Side = 'blue' | 'red';
export type Pose = 'idle' | 'walk' | 'attack' | 'hit' | 'guard' | 'dead' | 'cheer';
export type Dir = 'down' | 'up' | 'left' | 'right';
/** move: tap to walk; target: pick whom to attack; charge: pick whom to charge. */
export type Mode = 'move' | 'target' | 'charge';
export type Phase = 'player' | 'busy' | 'won' | 'lost';

export const W = 7;
export const H = 8;

export interface Unit {
  id: string;
  side: Side;
  kind: Kind;
  name: string;
  x: number;
  y: number;
  hp: number;
  maxHp: number;
  atk: number;
  def: number;
  move: number;
  rangeMin: number;
  rangeMax: number;
  facing: Dir;
  pose: Pose;
  /** Direction of the current attack lunge, in cells. */
  lunge: { dx: number; dy: number };
  guard: boolean;
}

export interface Fx {
  id: number;
  x: number;
  y: number;
  text: string;
  tone: 'dmg' | 'crit' | 'heal' | 'miss' | 'up';
}

export interface Shot {
  id: number;
  x1: number;
  y1: number;
  x2: number;
  y2: number;
}

export interface Hero {
  level: number;
  xp: number;
  maxHp: number;
  atk: number;
  def: number;
}

export interface Snapshot {
  stage: number;
  map: Terrain[][];
  units: Unit[];
  phase: Phase;
  mode: Mode;
  reach: string[];
  targets: string[];
  fx: Fx[];
  shots: Shot[];
  role: Role;
  aim: boolean;
  log: string;
  turn: number;
  hero: Hero;
}

/** What the soldier serves as in a stage, and how that changes him. */
export const ROLES: Record<Role, { name: string; move: number; range: [number, number]; atk: number; def: number; special: string; help: string }> = {
  spear: {
    name: '步兵',
    move: 2,
    range: [1, 1],
    atk: 0,
    def: 0,
    special: '防御',
    help: '一次走 2 格，攻击身边的敌人。「防御」让这一轮受到的伤害减半。',
  },
  bow: {
    name: '弓兵',
    move: 2,
    range: [1, 3],
    atk: -1,
    def: -2,
    special: '瞄准',
    help: '能射 2–3 格远的敌人，贴身只能拔短刀（伤害减半）。「瞄准」花一回合，下一箭必中且暴击。',
  },
  horse: {
    name: '骑兵',
    move: 4,
    range: [1, 1],
    atk: 1,
    def: 0,
    special: '冲锋',
    help: '一次走 4 格。「冲锋」沿直线冲到同一行或同一列的敌人面前，一回合里又冲又砍，伤害 ×1.5。',
  },
};

export const NEW_HERO: Hero = { level: 1, xp: 0, maxHp: 50, atk: 15, def: 7 };

export const TERRAIN_NAME: Record<Terrain, string> = {
  plain: '平原',
  forest: '树林',
  hill: '山丘',
  rock: '岩山',
  water: '河流',
  bridge: '桥',
  village: '村庄',
};

/** Damage reduction for whoever stands on the terrain. */
export const TERRAIN_DEF: Record<Terrain, number> = {
  plain: 0,
  forest: 0.2,
  hill: 0.3,
  rock: 0,
  water: 0,
  bridge: 0,
  village: 0.1,
};

const LEGEND: Record<string, Terrain> = {
  '.': 'plain',
  f: 'forest',
  h: 'hill',
  r: 'rock',
  w: 'water',
  b: 'bridge',
  v: 'village',
};

const FOE_BASE: Record<Kind, { name: string; hp: number; atk: number; def: number; move: number; range: [number, number]; xp: number }> = {
  spear: { name: '步兵', hp: 20, atk: 10, def: 4, move: 2, range: [1, 1], xp: 10 },
  bow: { name: '弓兵', hp: 15, atk: 9, def: 2, move: 1, range: [1, 2], xp: 10 },
  horse: { name: '骑兵', hp: 22, atk: 11, def: 5, move: 3, range: [1, 1], xp: 14 },
  general: { name: '部将', hp: 48, atk: 14, def: 8, move: 2, range: [1, 1], xp: 40 },
};

export const xpNeeded = (level: number) => 20 + level * 10;
export const key = (x: number, y: number) => `${x},${y}`;
const dist = (a: { x: number; y: number }, b: { x: number; y: number }) => Math.abs(a.x - b.x) + Math.abs(a.y - b.y);
const STEPS = [
  [0, -1],
  [1, 0],
  [0, 1],
  [-1, 0],
];

const dirOf = (dx: number, dy: number): Dir =>
  Math.abs(dx) >= Math.abs(dy) ? (dx > 0 ? 'right' : 'left') : dy > 0 ? 'down' : 'up';

const reducedMotion = () =>
  typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion: reduce)').matches;

export class Game {
  private map: Terrain[][];
  private units: Unit[];
  private phase: Phase = 'player';
  private mode: Mode = 'move';
  private shots: Shot[] = [];
  private aim = false;
  private charges = new Map<string, { x: number; y: number }[]>();
  readonly role: Role;
  private targets: string[] = [];
  private fx: Fx[] = [];
  private log: string;
  private turn = 1;
  private hero: Hero;
  private fxId = 0;
  private alive = true;
  private listeners = new Set<() => void>();
  private snap!: Snapshot;
  readonly stage: number;

  constructor(stage: number, hero: Hero) {
    this.stage = stage;
    this.hero = { ...hero };
    const def = STAGES[stage];
    this.role = def.role;
    const role = ROLES[def.role];
    this.map = def.map.map((row) => [...row].map((c) => LEGEND[c] ?? 'plain'));
    const me: Unit = {
      id: 'me',
      side: 'blue',
      kind: def.role,
      name: '小兵',
      x: def.start.x,
      y: def.start.y,
      hp: hero.maxHp,
      maxHp: hero.maxHp,
      atk: hero.atk + role.atk,
      def: hero.def + role.def,
      move: role.move,
      rangeMin: role.range[0],
      rangeMax: role.range[1],
      facing: 'up',
      pose: 'idle',
      lunge: { dx: 0, dy: 0 },
      guard: false,
    };
    const scale = 1 + def.power / 100;
    const foes = def.foes.map((f, i): Unit => {
      const b = FOE_BASE[f.kind];
      const hp = Math.round(b.hp * scale);
      return {
        id: `foe${i}`,
        side: 'red',
        kind: f.kind,
        name: def.faction + b.name,
        x: f.x,
        y: f.y,
        hp,
        maxHp: hp,
        atk: Math.round(b.atk * scale),
        def: Math.round(b.def * scale),
        move: b.move,
        rangeMin: b.range[0],
        rangeMax: b.range[1],
        facing: 'down',
        pose: 'idle',
        lunge: { dx: 0, dy: 0 },
        guard: false,
      };
    });
    this.units = [me, ...foes];
    this.log = def.intro;
    this.emit();
  }

  // ---- React glue ----

  subscribe = (fn: () => void) => {
    this.listeners.add(fn);
    return () => this.listeners.delete(fn);
  };

  getSnapshot = () => this.snap;

  dispose() {
    this.alive = false;
    this.listeners.clear();
  }

  private emit() {
    const me = this.me();
    this.snap = {
      stage: this.stage,
      map: this.map,
      units: this.units.map((u) => ({ ...u })),
      phase: this.phase,
      mode: this.mode,
      reach: this.phase === 'player' && this.mode === 'move' && me ? [...this.reachable(me).keys()] : [],
      targets: this.phase === 'player' ? [...this.targets] : [],
      fx: [...this.fx],
      shots: [...this.shots],
      role: this.role,
      aim: this.aim,
      log: this.log,
      turn: this.turn,
      hero: { ...this.hero },
    };
    this.listeners.forEach((fn) => fn());
  }

  // ---- Queries ----

  private me() {
    return this.units.find((u) => u.id === 'me' && u.hp > 0);
  }

  private foes() {
    return this.units.filter((u) => u.side === 'red' && u.hp > 0);
  }

  private unitAt(x: number, y: number) {
    return this.units.find((u) => u.hp > 0 && u.x === x && u.y === y);
  }

  private passable(x: number, y: number) {
    if (x < 0 || y < 0 || x >= W || y >= H) return false;
    const t = this.map[y][x];
    return t !== 'rock' && t !== 'water';
  }

  /** Cells the unit can end its move on, with the path to each. Allies can be passed through. */
  private reachable(u: Unit) {
    const paths = new Map<string, { x: number; y: number }[]>();
    const seen = new Map<string, { x: number; y: number }[]>([[key(u.x, u.y), []]]);
    let frontier = [{ x: u.x, y: u.y, path: [] as { x: number; y: number }[] }];
    for (let step = 0; step < u.move; step++) {
      const next: typeof frontier = [];
      for (const c of frontier) {
        for (const [dx, dy] of STEPS) {
          const nx = c.x + dx;
          const ny = c.y + dy;
          const k = key(nx, ny);
          if (seen.has(k) || !this.passable(nx, ny)) continue;
          const other = this.unitAt(nx, ny);
          if (other && other.side !== u.side) continue;
          const path = [...c.path, { x: nx, y: ny }];
          seen.set(k, path);
          if (!other) paths.set(k, path);
          next.push({ x: nx, y: ny, path });
        }
      }
      frontier = next;
    }
    return paths;
  }

  private inRange(a: Unit, b: { x: number; y: number }, from: { x: number; y: number } = a) {
    const d = dist(from, b);
    return d >= a.rangeMin && d <= a.rangeMax;
  }

  /** Steps from every cell to the target, ignoring units. */
  private distanceField(target: { x: number; y: number }) {
    const d = new Map<string, number>([[key(target.x, target.y), 0]]);
    let frontier = [target];
    let n = 0;
    while (frontier.length) {
      n++;
      const next: { x: number; y: number }[] = [];
      for (const c of frontier) {
        for (const [dx, dy] of STEPS) {
          const nx = c.x + dx;
          const ny = c.y + dy;
          if (d.has(key(nx, ny)) || !this.passable(nx, ny)) continue;
          d.set(key(nx, ny), n);
          next.push({ x: nx, y: ny });
        }
      }
      frontier = next;
    }
    return d;
  }

  // ---- Player input ----

  tapCell(x: number, y: number) {
    if (this.phase !== 'player') return;
    const me = this.me();
    if (!me) return;
    const other = this.unitAt(x, y);
    if (other && other.side === 'red') {
      const charge = this.mode === 'charge' ? this.charges.get(other.id) : undefined;
      if (charge) {
        void this.playerCharge(other, charge);
      } else if (this.inRange(me, other)) {
        void this.playerAttack(other);
      } else {
        this.mode = 'move';
        this.targets = [];
        this.log = `${other.name}：兵力 ${other.hp}/${other.maxHp}，攻 ${other.atk}，防 ${other.def}，移动 ${other.move}${other.rangeMax > 1 ? `，射程 ${other.rangeMax}` : ''}。`;
        this.emit();
      }
      return;
    }
    if (this.mode !== 'move') {
      this.mode = 'move';
      this.targets = [];
      this.log = '已取消。点亮着的格子移动。';
      this.emit();
      return;
    }
    const path = this.reachable(me).get(key(x, y));
    if (path) {
      void this.playerMove(me, path);
    } else if (other === me) {
      const t = this.map[y][x];
      this.log = `你站在${TERRAIN_NAME[t]}上${TERRAIN_DEF[t] ? `，受到伤害减少 ${TERRAIN_DEF[t] * 100}%` : ''}。`;
      this.emit();
    } else {
      const t = this.map[y][x];
      this.log = this.passable(x, y) ? `太远了，一次最多走 ${me.move} 格。` : `${TERRAIN_NAME[t]}过不去。`;
      this.emit();
    }
  }

  /** Direction pad and arrow keys: step one cell, or attack an enemy standing there. */
  step(dx: number, dy: number) {
    const me = this.me();
    if (!me || this.phase !== 'player') return;
    const x = me.x + dx;
    const y = me.y + dy;
    if (x < 0 || y < 0 || x >= W || y >= H) {
      me.facing = dirOf(dx, dy);
      this.log = '前面是战场边缘，走不过去。';
      this.emit();
      return;
    }
    this.mode = 'move';
    this.targets = [];
    this.tapCell(x, y);
  }

  pressAttack() {
    if (this.phase !== 'player') return;
    const me = this.me();
    if (!me) return;
    const near = this.foes().filter((f) => this.inRange(me, f));
    if (near.length === 0) {
      this.log = me.rangeMax > 1 ? '射程里没有敌人（2–3 格）。先走近一点。' : '身边没有敌人。先走到敌人旁边再攻击。';
      this.emit();
    } else if (near.length === 1) {
      void this.playerAttack(near[0]);
    } else {
      this.mode = 'target';
      this.targets = near.map((f) => f.id);
      this.log = '点一个闪着红光的敌人进行攻击。';
      this.emit();
    }
  }

  /** The role's own button: guard, aim or charge. */
  pressSpecial() {
    if (this.phase !== 'player') return;
    const me = this.me();
    if (!me) return;
    if (this.role === 'bow') {
      this.aim = true;
      this.addFx(me.x, me.y, '瞄准', 'up');
      this.log = '你屏住呼吸拉满弓：下一箭必中，而且是暴击。';
      this.endPlayerTurn();
      return;
    }
    if (this.role === 'horse') {
      this.charges = this.chargeTargets(me);
      const ids = [...this.charges.keys()];
      if (ids.length === 0) {
        this.log = '冲锋要敌人和你在同一行或同一列，中间没有阻挡，相隔 2–5 格。';
        this.emit();
      } else if (ids.length === 1) {
        const t = this.units.find((u) => u.id === ids[0])!;
        void this.playerCharge(t, this.charges.get(ids[0])!);
      } else {
        this.mode = 'charge';
        this.targets = ids;
        this.log = '点一个闪着红光的敌人，向他冲锋。';
        this.emit();
      }
      return;
    }
    me.guard = true;
    me.pose = 'guard';
    this.log = '你举盾防御，这一轮受到的伤害减半。';
    this.endPlayerTurn();
  }

  /** Enemies the rider can charge: same row or column, clear ground up to the cell before them. */
  private chargeTargets(me: Unit) {
    const out = new Map<string, { x: number; y: number }[]>();
    for (const f of this.foes()) {
      if (f.x !== me.x && f.y !== me.y) continue;
      const d = dist(me, f);
      if (d < 2 || d > me.move + 1) continue;
      const sx = Math.sign(f.x - me.x);
      const sy = Math.sign(f.y - me.y);
      const path: { x: number; y: number }[] = [];
      let ok = true;
      for (let i = 1; i < d; i++) {
        const x = me.x + sx * i;
        const y = me.y + sy * i;
        if (!this.passable(x, y) || this.unitAt(x, y)) {
          ok = false;
          break;
        }
        path.push({ x, y });
      }
      if (ok) out.set(f.id, path);
    }
    return out;
  }

  // ---- Actions ----

  private wait(ms: number) {
    return new Promise<void>((r) => setTimeout(r, reducedMotion() ? Math.min(ms, 60) : ms));
  }

  private async walk(u: Unit, path: { x: number; y: number }[], ms = 170) {
    u.pose = 'walk';
    for (const c of path) {
      u.facing = dirOf(c.x - u.x, c.y - u.y);
      u.x = c.x;
      u.y = c.y;
      this.emit();
      await this.wait(ms);
      if (!this.alive) return;
    }
    u.pose = 'idle';
  }

  private addFx(x: number, y: number, text: string, tone: Fx['tone']) {
    const fx = { id: ++this.fxId, x, y, text, tone };
    this.fx.push(fx);
    setTimeout(() => {
      this.fx = this.fx.filter((f) => f !== fx);
      if (this.alive) this.emit();
    }, 900);
  }

  private async strike(a: Unit, b: Unit, mult = 1) {
    const dx = Math.sign(b.x - a.x);
    const dy = Math.sign(b.y - a.y);
    const far = dist(a, b) > 1;
    a.facing = dirOf(b.x - a.x, b.y - a.y);
    b.facing = dirOf(a.x - b.x, a.y - b.y);
    a.pose = 'attack';
    a.lunge = far ? { dx: 0, dy: 0 } : { dx, dy };
    this.emit();
    await this.wait(far ? 180 : 260);
    if (!this.alive) return;
    if (far) {
      const shot = { id: ++this.fxId, x1: a.x, y1: a.y, x2: b.x, y2: b.y };
      this.shots.push(shot);
      this.emit();
      await this.wait(240);
      this.shots = this.shots.filter((s) => s !== shot);
      if (!this.alive) return;
    }

    const sure = a.id === 'me' && this.aim;
    if (a.id === 'me') this.aim = false;
    const close = a.kind === 'bow' && !far;
    const terrain = this.map[b.y][b.x];
    const missChance = 0.06 + (terrain === 'forest' ? 0.08 : 0);
    let text: string;
    if (!sure && Math.random() < missChance) {
      this.addFx(b.x, b.y, '闪避', 'miss');
      text = `${b.id === 'me' ? '你' : b.name}闪开了这一击。`;
    } else {
      const crit = sure || Math.random() < 0.12;
      let dmg = (a.atk - b.def / 2) * (1 - TERRAIN_DEF[terrain]) * (0.85 + Math.random() * 0.3) * mult;
      if (crit) dmg *= 1.5;
      if (close) dmg *= 0.5;
      if (b.guard) dmg *= 0.5;
      const n = Math.max(1, Math.round(dmg));
      b.hp = Math.max(0, b.hp - n);
      b.pose = b.hp > 0 ? 'hit' : 'dead';
      this.addFx(b.x, b.y, crit ? `暴击 ${n}` : `${n}`, crit ? 'crit' : 'dmg');
      const who = a.id === 'me' ? '你' : a.name;
      const whom = b.id === 'me' ? '你' : b.name;
      const verb = mult > 1 ? '冲锋撞向' : close ? '拔刀砍向' : far ? '一箭射中' : crit ? '奋力一击' : '攻击';
      text = `${who}${verb}${whom}，造成 ${n} 点伤害${crit && mult === 1 && verb !== '奋力一击' ? '（暴击）' : ''}${b.guard ? '（已防御）' : ''}。`;
      if (b.hp === 0) text += b.id === 'me' ? '你倒下了……' : `${b.name}被击倒！`;
    }
    this.log = text;
    this.emit();
    await this.wait(380);
    if (!this.alive) return;
    a.pose = 'idle';
    a.lunge = { dx: 0, dy: 0 };
    if (b.hp > 0 && b.pose === 'hit') b.pose = b.guard ? 'guard' : 'idle';
    this.emit();
  }

  private async playerMove(me: Unit, path: { x: number; y: number }[]) {
    this.phase = 'busy';
    this.mode = 'move';
    this.targets = [];
    await this.walk(me, path);
    if (!this.alive) return;
    const t = this.map[me.y][me.x];
    this.log = `移动到${TERRAIN_NAME[t]}。`;
    this.endPlayerTurn();
  }

  private async playerCharge(target: Unit, path: { x: number; y: number }[]) {
    const me = this.me();
    if (!me) return;
    this.phase = 'busy';
    this.mode = 'move';
    this.targets = [];
    await this.walk(me, path, 110);
    if (!this.alive) return;
    await this.strike(me, target, 1.5);
    if (!this.alive) return;
    this.gainXp(target.hp === 0 ? FOE_BASE[target.kind].xp : 3, me);
    if (target.hp === 0) await this.wait(300);
    if (!this.alive) return;
    this.endPlayerTurn();
  }

  private async playerAttack(target: Unit) {
    const me = this.me();
    if (!me) return;
    this.phase = 'busy';
    this.mode = 'move';
    this.targets = [];
    await this.strike(me, target);
    if (!this.alive) return;
    this.gainXp(target.hp === 0 ? FOE_BASE[target.kind].xp : 3, me);
    if (target.hp === 0) {
      await this.wait(300);
      if (!this.alive) return;
    }
    this.endPlayerTurn();
  }

  private gainXp(n: number, me: Unit) {
    const h = this.hero;
    h.xp += n;
    while (h.xp >= xpNeeded(h.level)) {
      h.xp -= xpNeeded(h.level);
      h.level++;
      h.maxHp += 6;
      h.atk += 2;
      h.def += 1;
      me.maxHp = h.maxHp;
      me.atk = h.atk + ROLES[this.role].atk;
      me.def = h.def + ROLES[this.role].def;
      me.hp = Math.min(me.maxHp, me.hp + 10);
      this.addFx(me.x, me.y, `升级 Lv${h.level}`, 'up');
      this.log += ` 升到 ${h.level} 级！`;
    }
  }

  private endPlayerTurn() {
    if (this.foes().length === 0) {
      void this.finish('won');
      return;
    }
    this.phase = 'busy';
    this.emit();
    void this.enemyPhase();
  }

  private async enemyPhase() {
    await this.wait(250);
    const order = [...this.foes()];
    for (const f of order) {
      if (!this.alive) return;
      const me = this.me();
      if (!me) break;
      if (f.hp <= 0) continue;
      await this.enemyAct(f, me);
      if (!this.alive) return;
      if (me.hp === 0) break;
    }
    const me = this.me();
    if (!me) {
      await this.finish('lost');
      return;
    }
    // A new round: drop the guard, villages heal.
    me.guard = false;
    if (me.pose === 'guard') me.pose = 'idle';
    if (this.map[me.y][me.x] === 'village' && me.hp < me.maxHp) {
      const heal = Math.min(me.maxHp - me.hp, 8);
      me.hp += heal;
      this.addFx(me.x, me.y, `+${heal}`, 'heal');
    }
    this.turn++;
    this.phase = 'player';
    this.emit();
  }

  private async enemyAct(f: Unit, me: Unit) {
    if (this.inRange(f, me)) {
      await this.strike(f, me);
      return;
    }
    const reach = this.reachable(f);
    let best: { x: number; y: number }[] | undefined;
    let bestScore = -Infinity;
    const field = this.distanceField(me);
    for (const path of reach.values()) {
      const end = path[path.length - 1];
      const t = this.map[end.y][end.x];
      let score: number;
      if (this.inRange(f, me, end)) {
        // Can strike next round: prefer good terrain and, for archers, keeping distance.
        score = 100 + TERRAIN_DEF[t] * 20 + (f.rangeMax > 1 ? dist(end, me) * 5 : 0);
      } else {
        score = -(field.get(key(end.x, end.y)) ?? 99) + TERRAIN_DEF[t] * 2;
      }
      if (score > bestScore) {
        bestScore = score;
        best = path;
      }
    }
    const stay = -(field.get(key(f.x, f.y)) ?? 99);
    if (best && bestScore > stay) {
      await this.walk(f, best);
      await this.wait(80);
    } else {
      await this.wait(150);
    }
  }

  private async finish(result: 'won' | 'lost') {
    const me = this.units.find((u) => u.id === 'me')!;
    if (result === 'won') {
      me.pose = 'cheer';
      this.log = '敌人全部击退！';
    } else {
      this.log = '你被击倒了。';
    }
    this.phase = 'busy';
    this.emit();
    await this.wait(700);
    if (!this.alive) return;
    this.phase = result;
    this.emit();
  }

  /** Hero stats to carry into the next stage (healed, with the XP earned here). */
  heroAfter(): Hero {
    return { ...this.hero };
  }
}
