// Game rules and turn flow. The Game class owns the state and pushes immutable
// snapshots to React through subscribe/getSnapshot (useSyncExternalStore).
import { STAGES, type Kind } from './stages';

export type Terrain = 'plain' | 'forest' | 'hill' | 'rock' | 'water' | 'bridge' | 'village';
export type Side = 'blue' | 'red';
export type Pose = 'idle' | 'walk' | 'attack' | 'hit' | 'guard' | 'dead' | 'cheer';
export type Dir = 'down' | 'up' | 'left' | 'right';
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
  mode: 'move' | 'target';
  reach: string[];
  targets: string[];
  fx: Fx[];
  log: string;
  turn: number;
  hero: Hero;
}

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
  general: { name: '敌将', hp: 48, atk: 14, def: 8, move: 2, range: [1, 1], xp: 40 },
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
  private mode: 'move' | 'target' = 'move';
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
    this.map = def.map.map((row) => [...row].map((c) => LEGEND[c] ?? 'plain'));
    const me: Unit = {
      id: 'me',
      side: 'blue',
      kind: 'spear',
      name: '小兵',
      x: def.start.x,
      y: def.start.y,
      hp: hero.maxHp,
      maxHp: hero.maxHp,
      atk: hero.atk,
      def: hero.def,
      move: 2,
      rangeMin: 1,
      rangeMax: 1,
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
        name: b.name,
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
      if (this.inRange(me, other)) {
        void this.playerAttack(other);
      } else {
        this.mode = 'move';
        this.targets = [];
        this.log = `${other.name}：兵力 ${other.hp}/${other.maxHp}，攻 ${other.atk}，防 ${other.def}，移动 ${other.move}${other.rangeMax > 1 ? '，射程 2' : ''}。`;
        this.emit();
      }
      return;
    }
    if (this.mode === 'target') {
      this.mode = 'move';
      this.targets = [];
      this.log = '已取消攻击。点亮着的格子移动。';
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
      this.log = this.passable(x, y) ? '太远了，一次最多走 2 格。' : `${TERRAIN_NAME[t]}过不去。`;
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
      this.log = '身边没有敌人。先走到敌人旁边再攻击。';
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

  pressGuard() {
    if (this.phase !== 'player') return;
    const me = this.me();
    if (!me) return;
    me.guard = true;
    me.pose = 'guard';
    this.log = '你举盾防御，这一轮受到的伤害减半。';
    this.endPlayerTurn();
  }

  // ---- Actions ----

  private wait(ms: number) {
    return new Promise<void>((r) => setTimeout(r, reducedMotion() ? Math.min(ms, 60) : ms));
  }

  private async walk(u: Unit, path: { x: number; y: number }[]) {
    u.pose = 'walk';
    for (const c of path) {
      u.facing = dirOf(c.x - u.x, c.y - u.y);
      u.x = c.x;
      u.y = c.y;
      this.emit();
      await this.wait(170);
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

  private async strike(a: Unit, b: Unit) {
    const dx = Math.sign(b.x - a.x);
    const dy = Math.sign(b.y - a.y);
    a.facing = dirOf(b.x - a.x, b.y - a.y);
    b.facing = dirOf(a.x - b.x, a.y - b.y);
    a.pose = 'attack';
    a.lunge = { dx, dy };
    this.emit();
    await this.wait(260);
    if (!this.alive) return;

    const terrain = this.map[b.y][b.x];
    const missChance = 0.06 + (terrain === 'forest' ? 0.08 : 0);
    let text: string;
    if (Math.random() < missChance) {
      this.addFx(b.x, b.y, '闪避', 'miss');
      text = `${b.id === 'me' ? '你' : b.name}闪开了这一击。`;
    } else {
      const crit = Math.random() < 0.12;
      let dmg = (a.atk - b.def / 2) * (1 - TERRAIN_DEF[terrain]) * (0.85 + Math.random() * 0.3);
      if (crit) dmg *= 1.5;
      if (b.guard) dmg *= 0.5;
      const n = Math.max(1, Math.round(dmg));
      b.hp = Math.max(0, b.hp - n);
      b.pose = b.hp > 0 ? 'hit' : 'dead';
      this.addFx(b.x, b.y, crit ? `暴击 ${n}` : `${n}`, crit ? 'crit' : 'dmg');
      const who = a.id === 'me' ? '你' : a.name;
      const whom = b.id === 'me' ? '你' : b.name;
      text = `${who}${crit ? '奋力一击' : '攻击'}${whom}，造成 ${n} 点伤害${b.guard ? '（已防御）' : ''}。`;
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
      me.atk = h.atk;
      me.def = h.def;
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
      this.log = STAGES[this.stage + 1] ? '敌人全部击退！' : '敌将已被斩，天下闻名！';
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
