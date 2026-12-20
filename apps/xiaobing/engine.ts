// Game rules and turn flow. The Game class owns the state and pushes immutable
// snapshots to React through subscribe/getSnapshot (useSyncExternalStore).
import type { Lang } from '../../shared/i18n';
import { playSound } from './sounds';
import { stagesFor } from './stages-en';
import type { Kind, Role, Trigger, Wind } from './stages';

export type Terrain = 'plain' | 'forest' | 'hill' | 'rock' | 'water' | 'bridge' | 'village' | 'ford';
/** blue: the hero; yellow: allies the game moves; red: enemies. */
export type Side = 'blue' | 'yellow' | 'red';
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

/** A one-off animation over some cells (fire, flood, rocks, healing). */
export interface Effect {
  id: number;
  kind: Trigger['kind'];
  cells: { x: number; y: number }[];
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
  /** Skills picked on level-ups (missing in old saves). */
  skills?: SkillId[];
  /** Level-ups not yet turned into a skill pick. */
  picks?: number;
}

/** Skills the hero can pick when he levels up. All of them are about the hero alone. */
export const SKILLS = ['push', 'swift', 'keen', 'tough', 'counter', 'bandage', 'finisher', 'fireproof', 'nimble'] as const;
export type SkillId = (typeof SKILLS)[number];

export const SKILL_TEXT: Record<Lang, Record<SkillId, { name: string; help: string }>> = {
  zh: {
    push: { name: '推搡', help: '近身打中敌人时把他推开一格；推进河里直接冲走。' },
    swift: { name: '快腿', help: '每次多走 1 格。' },
    keen: { name: '眼尖', help: '暴击的机会从一成多涨到三成。' },
    tough: { name: '皮糙肉厚', help: '受到的伤害少一成半。' },
    counter: { name: '还手', help: '被近身砍中没倒下时，有三成多的机会立刻还一刀。' },
    bandage: { name: '包扎', help: '每关一次：兵力掉到三成以下时自动包扎，回 20 点。' },
    finisher: { name: '补刀', help: '打兵力不到三分之一的敌人，伤害 ×1.5。' },
    fireproof: { name: '不怕火', help: '火烧不伤你，着火的格子也能走。' },
    nimble: { name: '身手灵活', help: '闪开攻击的机会多一成。' },
  },
  en: {
    push: { name: 'Shove', help: 'Melee hits push the enemy back a cell; shove one into a river and it is swept away.' },
    swift: { name: 'Quick feet', help: 'Move 1 more cell.' },
    keen: { name: 'Sharp eye', help: 'Critical hit chance rises to 30%.' },
    tough: { name: 'Thick skin', help: 'Take 15% less damage.' },
    counter: { name: 'Hit back', help: 'When a melee hit doesn’t knock you down, 35% chance to strike back at once.' },
    bandage: { name: 'Bandage', help: 'Once per battle: when your HP drops below 30%, bandage up for 20.' },
    finisher: { name: 'Finish off', help: '×1.5 damage to enemies below a third of their HP.' },
    fireproof: { name: 'Fireproof', help: 'Fire doesn’t hurt you, and you can walk through burning cells.' },
    nimble: { name: 'Nimble', help: '10% more chance to dodge.' },
  },
};

/** Three skills to choose from (fewer when few are left), not yet owned. */
export function skillChoices(owned: SkillId[], rand: () => number = Math.random): SkillId[] {
  const left = SKILLS.filter((s) => !owned.includes(s));
  for (let i = left.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [left[i], left[j]] = [left[j], left[i]];
  }
  return left.slice(0, 3);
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
  effects: Effect[];
  /** Triggers not used yet. */
  triggers: Trigger[];
  role: Role;
  aim: boolean;
  log: string;
  turn: number;
  hero: Hero;
  /** Cells on fire. */
  burning: string[];
  wind?: Wind;
}

/** What the soldier serves as in a stage, and how that changes him. */
export const ROLES: Record<Role, { move: number; range: [number, number]; atk: number; def: number }> = {
  spear: {
    move: 2,
    range: [1, 1],
    atk: 0,
    def: 0,
  },
  bow: {
    move: 2,
    range: [1, 3],
    atk: -1,
    def: -2,
  },
  horse: {
    move: 4,
    range: [1, 1],
    atk: 1,
    def: 0,
  },
};

/** Name, special button and help line of each role, per language. */
export const ROLE_TEXT: Record<Lang, Record<Role, { name: string; special: string; help: string }>> = {
  zh: {
    spear: { name: '步兵', special: '防御', help: '一次走 2 格，攻击身边的敌人。「防御」让这一轮受到的伤害减半。' },
    bow: {
      name: '弓兵',
      special: '瞄准',
      help: '能射 2–3 格远的敌人，贴身只能拔短刀（伤害减半）。「瞄准」花一回合，下一箭必中且暴击。',
    },
    horse: {
      name: '骑兵',
      special: '冲锋',
      help: '一次走 4 格。「冲锋」沿直线冲到同一行或同一列的敌人面前，一回合里又冲又砍，伤害 ×1.5。',
    },
  },
  en: {
    spear: { name: 'Spearman', special: 'Guard', help: 'Moves 2 cells and attacks enemies next to him. Guard halves the damage taken this round.' },
    bow: {
      name: 'Archer',
      special: 'Aim',
      help: 'Shoots enemies 2–3 cells away; up close he only has a short knife (half damage). Aim takes a turn: the next arrow always hits, as a critical.',
    },
    horse: {
      name: 'Rider',
      special: 'Charge',
      help: 'Moves 4 cells. Charge rushes in a straight line at an enemy in the same row or column and strikes in the same turn, for ×1.5 damage.',
    },
  },
};

export const NEW_HERO: Hero = { level: 1, xp: 0, maxHp: 50, atk: 15, def: 7 };

export const TERRAIN_NAME: Record<Lang, Record<Terrain, string>> = {
  zh: { plain: '平原', forest: '树林', hill: '山丘', rock: '岩山', water: '河流', bridge: '桥', village: '村庄', ford: '浅滩' },
  en: { plain: 'plain', forest: 'forest', hill: 'hill', rock: 'crag', water: 'river', bridge: 'bridge', village: 'village', ford: 'ford' },
};

/** Damage reduction for whoever stands on the terrain (negative: more damage). */
const TERRAIN_DEF: Record<Terrain, number> = {
  plain: 0,
  forest: 0.2,
  hill: 0.3,
  rock: 0,
  water: 0,
  bridge: 0,
  village: 0.1,
  ford: -0.3,
};

const LEGEND: Record<string, Terrain> = {
  '.': 'plain',
  f: 'forest',
  h: 'hill',
  r: 'rock',
  w: 'water',
  b: 'bridge',
  v: 'village',
  s: 'ford',
};

const FOE_BASE: Record<Kind, { hp: number; atk: number; def: number; move: number; range: [number, number]; xp: number }> = {
  spear: { hp: 20, atk: 10, def: 4, move: 2, range: [1, 1], xp: 10 },
  bow: { hp: 15, atk: 9, def: 2, move: 1, range: [1, 2], xp: 10 },
  horse: { hp: 22, atk: 11, def: 5, move: 3, range: [1, 1], xp: 14 },
  general: { hp: 48, atk: 14, def: 8, move: 2, range: [1, 1], xp: 40 },
  shield: { hp: 24, atk: 9, def: 6, move: 2, range: [1, 1], xp: 14 },
};

const FOE_NAME: Record<Lang, Record<Kind, string>> = {
  zh: { spear: '步兵', bow: '弓兵', horse: '骑兵', general: '部将', shield: '盾兵' },
  en: { spear: 'spearman', bow: 'archer', horse: 'rider', general: 'officer', shield: 'shieldman' },
};

/** Battle log lines per language. */
const TEXT = {
  zh: {
    hero: '小兵',
    you: '你',
    foeName: (faction: string, kind: string) => faction + kind,
    foeInfo: (u: Unit) =>
      `${u.name}：兵力 ${u.hp}/${u.maxHp}，攻 ${u.atk}，防 ${u.def}，移动 ${u.move}${u.rangeMax > 1 ? `，射程 ${u.rangeMax}` : ''}。`,
    allyInfo: (u: Unit) => `友军${u.name}：兵力 ${u.hp}/${u.maxHp}，攻 ${u.atk}，防 ${u.def}。他会在你之后行动。`,
    cancelled: '已取消。点亮着的格子移动。',
    standOn: (t: string, cut: number) =>
      `你站在${t}上${cut > 0 ? `，受到伤害减少 ${cut}%` : cut < 0 ? `，受到伤害增加 ${-cut}%` : ''}。`,
    shieldInfo: '盾牌朝着他走路的方向，正面打他只有三成伤害，绕到侧面或背后打。',
    blockedFx: '格挡',
    shieldBlocked: '（盾牌挡住了大半）',
    pushed: (name: string) => `${name}被推开一步。`,
    swept: (name: string) => `${name}被推进河里冲走了！`,
    burned: (name: string, n: number) => `${name}被火烧伤 ${n} 点。`,
    youBurned: (n: number) => `你被火烧伤 ${n} 点。`,
    burnedDown: (name: string) => `${name}葬身火海！`,
    fireStarts: '大火烧过来了！',
    counterFx: '还手',
    counter: '你还了一刀：',
    bandage: ' 你赶紧包扎了伤口。',
    windName: { up: '南风', down: '北风', left: '东风', right: '西风' } as Record<Wind, string>,
    tooFar: (n: number) => `太远了，一次最多走 ${n} 格。`,
    blocked: (t: string) => `${t}过不去。`,
    edge: '前面是战场边缘，走不过去。',
    noTargetFar: '射程里没有敌人（2–3 格）。先走近一点。',
    noTargetNear: '身边没有敌人。先走到敌人旁边再攻击。',
    pickTarget: '点一个闪着红光的敌人进行攻击。',
    aimFx: '瞄准',
    aim: '你屏住呼吸拉满弓：下一箭必中，而且是暴击。',
    noCharge: '冲锋要敌人和你在同一行或同一列，中间没有阻挡，相隔 2–5 格。',
    pickCharge: '点一个闪着红光的敌人，向他冲锋。',
    guard: '你举盾防御，这一轮受到的伤害减半。',
    dodgeFx: '闪避',
    dodge: (who: string) => `${who}闪开了这一击。`,
    critFx: (n: number) => `暴击 ${n}`,
    hit: (who: string, verb: 'charge' | 'knife' | 'arrow' | 'heavy' | 'attack', whom: string, n: number, crit: boolean, guarded: boolean) =>
      `${who}${{ charge: '冲锋撞向', knife: '拔刀砍向', arrow: '一箭射中', heavy: '奋力一击', attack: '攻击' }[verb]}${whom}，造成 ${n} 点伤害${crit ? '（暴击）' : ''}${guarded ? '（已防御）' : ''}。`,
    youFall: '你倒下了……',
    fell: (name: string) => `${name}被击倒！`,
    movedTo: (t: string) => `移动到${t}。`,
    levelFx: (n: number) => `升级 Lv${n}`,
    levelUp: (n: number) => ` 升到 ${n} 级！`,
    caught: (n: number) => (n ? ` ${n} 个敌人被卷了进去！` : ' 可惜没有敌人在那里。'),
    won: '敌人全部击退！',
    lost: '你被击倒了。',
  },
  en: {
    hero: 'Soldier',
    you: 'You',
    foeName: (faction: string, kind: string) => `${faction} ${kind}`,
    foeInfo: (u: Unit) =>
      `${u.name}: strength ${u.hp}/${u.maxHp}, attack ${u.atk}, defence ${u.def}, move ${u.move}${u.rangeMax > 1 ? `, range ${u.rangeMax}` : ''}.`,
    allyInfo: (u: Unit) => `Ally ${u.name}: strength ${u.hp}/${u.maxHp}, attack ${u.atk}, defence ${u.def}. Acts after you.`,
    cancelled: 'Cancelled. Tap a lit cell to move.',
    standOn: (t: string, cut: number) =>
      `You are standing on ${t}${cut > 0 ? `, taking ${cut}% less damage` : cut < 0 ? `, taking ${-cut}% more damage` : ''}.`,
    shieldInfo: ' His shield faces the way he walks: hits from the front do only 30% damage, so get round to his side or back.',
    blockedFx: 'Block',
    shieldBlocked: ' (the shield took most of it)',
    pushed: (name: string) => ` ${name} is shoved back a step.`,
    swept: (name: string) => ` ${name} is shoved into the river and swept away!`,
    burned: (name: string, n: number) => `${name} is burned for ${n}.`,
    youBurned: (n: number) => `You are burned for ${n}.`,
    burnedDown: (name: string) => ` ${name} perishes in the flames!`,
    fireStarts: 'The fire is coming!',
    counterFx: 'Hit back',
    counter: 'You hit back: ',
    bandage: ' You quickly bandage your wounds.',
    windName: { up: 'south wind', down: 'north wind', left: 'east wind', right: 'west wind' } as Record<Wind, string>,
    tooFar: (n: number) => `Too far. You can move at most ${n} cells at a time.`,
    blocked: (t: string) => `You can’t cross the ${t}.`,
    edge: 'That is the edge of the battlefield.',
    noTargetFar: 'No enemy in range (2–3 cells). Get a little closer.',
    noTargetNear: 'No enemy next to you. Walk up to one first.',
    pickTarget: 'Tap an enemy glowing red to attack it.',
    aimFx: 'Aim',
    aim: 'You hold your breath and draw the bow full: the next arrow will hit, and hit hard.',
    noCharge: 'To charge, an enemy must be in your row or column, 2–5 cells away, with nothing in between.',
    pickCharge: 'Tap an enemy glowing red to charge it.',
    guard: 'You raise your shield: damage taken this round is halved.',
    dodgeFx: 'Miss',
    dodge: (who: string) => (who === 'You' ? 'You dodge the blow.' : `${who} dodges the blow.`),
    critFx: (n: number) => `Crit ${n}`,
    hit: (who: string, verb: 'charge' | 'knife' | 'arrow' | 'heavy' | 'attack', whom: string, n: number, crit: boolean, guarded: boolean) => {
      const me = who === 'You';
      const v = {
        charge: me ? 'charge into' : 'charges into',
        knife: me ? 'slash at' : 'slashes at',
        arrow: me ? 'shoot' : 'shoots',
        heavy: me ? 'strike hard at' : 'strikes hard at',
        attack: me ? 'attack' : 'attacks',
      }[verb];
      return `${who} ${v} ${whom === 'You' ? 'you' : whom} for ${n} damage${crit ? ' (critical)' : ''}${guarded ? ' (guarded)' : ''}.`;
    },
    youFall: ' You fall…',
    fell: (name: string) => ` ${name} is down!`,
    movedTo: (t: string) => `Moved onto ${t}.`,
    levelFx: (n: number) => `Lv${n}!`,
    levelUp: (n: number) => ` Reached level ${n}!`,
    caught: (n: number) => (n ? ` ${n} ${n === 1 ? 'enemy was' : 'enemies were'} caught in it!` : ' Sadly no enemy was there.'),
    won: 'All enemies driven off!',
    lost: 'You have been knocked down.',
  },
} satisfies Record<Lang, unknown>;

export const xpNeeded = (level: number) => 20 + level * 10;
export const key = (x: number, y: number) => `${x},${y}`;
const dist = (a: { x: number; y: number }, b: { x: number; y: number }) => Math.abs(a.x - b.x) + Math.abs(a.y - b.y);
const STEPS = [
  [0, -1],
  [1, 0],
  [0, 1],
  [-1, 0],
];

const hostile = (a: { side: Side }, b: { side: Side }) => (a.side === 'red') !== (b.side === 'red');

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
  private effects: Effect[] = [];
  private triggers: Trigger[];
  private aim = false;
  private charges = new Map<string, { x: number; y: number }[]>();
  readonly role: Role;
  private targets: string[] = [];
  private fx: Fx[] = [];
  private log: string;
  private turn = 1;
  private hero: Hero;
  private fxId = 0;
  /** Burning cells and how many more rounds each burns. */
  private burning = new Map<string, number>();
  /** Cells that already burned out and won't burn again. */
  private burnt = new Set<string>();
  private wind?: Wind;
  private fires: Array<{ x: number; y: number; turn: number }>;
  private skills: SkillId[];
  private bandaged = false;
  private alive = true;
  private listeners = new Set<() => void>();
  private snap!: Snapshot;
  readonly stage: number;
  private lang: Lang;
  private tx: (typeof TEXT)[Lang];

  constructor(stage: number, hero: Hero, lang: Lang = 'zh') {
    this.stage = stage;
    this.lang = lang;
    this.tx = TEXT[lang];
    this.hero = { ...hero, skills: [...(hero.skills ?? [])], picks: hero.picks ?? 0 };
    this.skills = this.hero.skills!;
    const def = stagesFor(lang)[stage];
    this.wind = def.wind;
    this.fires = def.fires ?? [];
    this.role = def.role;
    const role = ROLES[def.role];
    this.map = def.map.map((row) => [...row].map((c) => LEGEND[c] ?? 'plain'));
    const me: Unit = {
      id: 'me',
      side: 'blue',
      kind: def.role,
      name: this.tx.hero,
      x: def.start.x,
      y: def.start.y,
      hp: hero.maxHp,
      maxHp: hero.maxHp,
      atk: hero.atk + role.atk,
      def: hero.def + role.def,
      move: role.move + (this.has('swift') ? 1 : 0),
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
        name: this.tx.foeName(def.faction, FOE_NAME[lang][f.kind]),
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
    const allies = (def.allies ?? []).map((a, i): Unit => {
      const b = FOE_BASE[a.kind];
      const hp = Math.round(b.hp * scale * (a.hp ?? 1));
      return {
        id: `ally${i}`,
        side: 'yellow',
        kind: a.kind,
        name: a.name,
        x: a.x,
        y: a.y,
        hp,
        maxHp: hp,
        atk: Math.round(b.atk * scale),
        def: Math.round(b.def * scale),
        move: b.move,
        rangeMin: b.range[0],
        rangeMax: b.range[1],
        facing: 'up',
        pose: 'idle',
        lunge: { dx: 0, dy: 0 },
        guard: false,
      };
    });
    this.triggers = [...(def.triggers ?? [])];
    this.units = [me, ...allies, ...foes];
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
      map: this.map.map((row) => [...row]),
      units: this.units.map((u) => ({ ...u })),
      phase: this.phase,
      mode: this.mode,
      reach: this.phase === 'player' && this.mode === 'move' && me ? [...this.reachable(me).keys()] : [],
      targets: this.phase === 'player' ? [...this.targets] : [],
      fx: [...this.fx],
      shots: [...this.shots],
      effects: [...this.effects],
      triggers: [...this.triggers],
      role: this.role,
      aim: this.aim,
      log: this.log,
      turn: this.turn,
      hero: { ...this.hero, skills: [...this.skills] },
      burning: [...this.burning.keys()],
      wind: this.wind,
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

  /** The hero and allies still standing. */
  private friends() {
    return this.units.filter((u) => u.side !== 'red' && u.hp > 0);
  }

  private unitAt(x: number, y: number) {
    return this.units.find((u) => u.hp > 0 && u.x === x && u.y === y);
  }

  private has(skill: SkillId) {
    return this.skills.includes(skill);
  }

  /** Whether `u` (anyone, if not given) can stand on the cell. Fire blocks all but a fireproof hero. */
  private passable(x: number, y: number, u?: Unit) {
    if (x < 0 || y < 0 || x >= W || y >= H) return false;
    const t = this.map[y][x];
    if (t === 'rock' || t === 'water') return false;
    return !this.burning.has(key(x, y)) || (u?.id === 'me' && this.has('fireproof'));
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
          if (seen.has(k) || !this.passable(nx, ny, u)) continue;
          const other = this.unitAt(nx, ny);
          if (other && hostile(other, u)) continue;
          const path = [...c.path, { x: nx, y: ny }];
          seen.set(k, path);
          if (!other) paths.set(k, path);
          // Wading into a ford ends the move.
          if (this.map[ny][nx] !== 'ford') next.push({ x: nx, y: ny, path });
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

  /**
   * Steps from every cell to the nearest free cell from which `u` could strike `target`.
   * Opponents block the way; cells held by u's own side cost extra, so units go
   * around a friend standing in the way instead of queueing behind him.
   * Returns null when no free cell to strike from exists.
   */
  private approachField(u: Unit, target: Unit) {
    const d = new Map<string, number>();
    let frontier: { x: number; y: number }[] = [];
    for (let y = 0; y < H; y++) {
      for (let x = 0; x < W; x++) {
        if (!this.passable(x, y) || !this.inRange(u, target, { x, y })) continue;
        const other = this.unitAt(x, y);
        if (other && other !== u) continue;
        d.set(key(x, y), 0);
        frontier.push({ x, y });
      }
    }
    if (!frontier.length) return null;
    // Small grid: relax until nothing changes (Bellman-Ford style).
    while (frontier.length) {
      const next: { x: number; y: number }[] = [];
      for (const c of frontier) {
        const base = d.get(key(c.x, c.y))!;
        for (const [dx, dy] of STEPS) {
          const nx = c.x + dx;
          const ny = c.y + dy;
          if (!this.passable(nx, ny)) continue;
          const other = this.unitAt(nx, ny);
          if (other && other !== u && hostile(other, u)) continue;
          const cost = base + (other && other !== u ? 4 : 1);
          const k = key(nx, ny);
          if (cost < (d.get(k) ?? Infinity)) {
            d.set(k, cost);
            next.push({ x: nx, y: ny });
          }
        }
      }
      frontier = next;
    }
    return d;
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
        this.log = this.tx.foeInfo(other) + (other.kind === 'shield' ? this.tx.shieldInfo : '');
        this.emit();
      }
      return;
    }
    if (other && other.side === 'yellow' && this.mode === 'move') {
      this.log = this.tx.allyInfo(other);
      this.emit();
      return;
    }
    if (this.mode !== 'move') {
      this.mode = 'move';
      this.targets = [];
      this.log = this.tx.cancelled;
      this.emit();
      return;
    }
    const path = this.reachable(me).get(key(x, y));
    if (path) {
      void this.playerMove(me, path);
    } else if (other === me) {
      const t = this.map[y][x];
      this.log = this.tx.standOn(TERRAIN_NAME[this.lang][t], TERRAIN_DEF[t] * 100);
      this.emit();
    } else {
      const t = this.map[y][x];
      this.log = this.passable(x, y) ? this.tx.tooFar(me.move) : this.tx.blocked(TERRAIN_NAME[this.lang][t]);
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
      this.log = this.tx.edge;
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
      this.log = me.rangeMax > 1 ? this.tx.noTargetFar : this.tx.noTargetNear;
      this.emit();
    } else if (near.length === 1) {
      void this.playerAttack(near[0]);
    } else {
      this.mode = 'target';
      this.targets = near.map((f) => f.id);
      this.log = this.tx.pickTarget;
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
      this.addFx(me.x, me.y, this.tx.aimFx, 'up');
      playSound('aim');
      this.log = this.tx.aim;
      this.endPlayerTurn();
      return;
    }
    if (this.role === 'horse') {
      this.charges = this.chargeTargets(me);
      const ids = [...this.charges.keys()];
      if (ids.length === 0) {
        this.log = this.tx.noCharge;
        this.emit();
      } else if (ids.length === 1) {
        const t = this.units.find((u) => u.id === ids[0])!;
        void this.playerCharge(t, this.charges.get(ids[0])!);
      } else {
        this.mode = 'charge';
        this.targets = ids;
        this.log = this.tx.pickCharge;
        this.emit();
      }
      return;
    }
    me.guard = true;
    me.pose = 'guard';
    playSound('block');
    this.log = this.tx.guard;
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
      playSound('step');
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
    // A shield only turns when he walks: that is what lets the hero get round him.
    const front = b.kind === 'shield' && dirOf(a.x - b.x, a.y - b.y) === b.facing;
    if (a.kind !== 'shield') a.facing = dirOf(b.x - a.x, b.y - a.y);
    if (b.kind !== 'shield') b.facing = dirOf(a.x - b.x, a.y - b.y);
    a.pose = 'attack';
    a.lunge = far ? { dx: 0, dy: 0 } : { dx, dy };
    playSound(far ? 'arrow' : 'swing');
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
    const missChance = 0.06 + (terrain === 'forest' ? 0.08 : 0) + (b.id === 'me' && this.has('nimble') ? 0.1 : 0);
    let text: string;
    if (!sure && Math.random() < missChance) {
      this.addFx(b.x, b.y, this.tx.dodgeFx, 'miss');
      playSound('miss');
      text = this.tx.dodge(b.id === 'me' ? this.tx.you : b.name);
    } else {
      const crit = sure || Math.random() < (a.id === 'me' && this.has('keen') ? 0.3 : 0.12);
      let dmg = (a.atk - b.def / 2) * (1 - TERRAIN_DEF[terrain]) * (0.85 + Math.random() * 0.3) * mult;
      if (crit) dmg *= 1.5;
      if (close) dmg *= 0.5;
      if (b.guard) dmg *= 0.5;
      if (front) dmg *= 0.3;
      if (b.id === 'me' && this.has('tough')) dmg *= 0.85;
      if (a.id === 'me' && this.has('finisher') && b.hp < b.maxHp / 3) dmg *= 1.5;
      const n = Math.max(1, Math.round(dmg));
      b.hp = Math.max(0, b.hp - n);
      b.pose = b.hp > 0 ? 'hit' : 'dead';
      this.addFx(b.x, b.y, front ? `${this.tx.blockedFx} ${n}` : crit ? this.tx.critFx(n) : `${n}`, front ? 'miss' : crit ? 'crit' : 'dmg');
      const who = a.id === 'me' ? this.tx.you : a.name;
      const whom = b.id === 'me' ? this.tx.you : b.name;
      const verb = mult > 1 ? 'charge' : close ? 'knife' : far ? 'arrow' : crit ? 'heavy' : 'attack';
      text = this.tx.hit(who, verb, whom, n, crit && mult === 1 && verb !== 'heavy', b.guard);
      if (front) text = text.replace(/[。.]$/, `${this.tx.shieldBlocked}$&`);
      playSound(b.hp === 0 ? 'fall' : front ? 'block' : crit ? 'crit' : 'hit');
      if (b.hp === 0) text += b.id === 'me' ? this.tx.youFall : this.tx.fell(b.name);
      else if (a.id === 'me' && !far && this.has('push')) text += this.shove(a, b);
      if (b.id === 'me' && b.hp > 0 && b.hp < b.maxHp * 0.3 && this.has('bandage') && !this.bandaged) {
        this.bandaged = true;
        const heal = Math.min(20, b.maxHp - b.hp);
        b.hp += heal;
        this.addFx(b.x, b.y, `+${heal}`, 'heal');
        playSound('heal');
        text += this.tx.bandage;
      }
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

  /** Push `b` one cell away from `a`. Returns the log text. */
  private shove(a: Unit, b: Unit) {
    const x = b.x + Math.sign(b.x - a.x);
    const y = b.y + Math.sign(b.y - a.y);
    if (x < 0 || y < 0 || x >= W || y >= H || this.unitAt(x, y)) return '';
    const t = this.map[y][x];
    if (t === 'rock') return '';
    if (t === 'water') {
      b.x = x;
      b.y = y;
      b.hp = 0;
      b.pose = 'dead';
      return this.tx.swept(b.name);
    }
    b.x = x;
    b.y = y;
    if (b.kind !== 'shield') b.facing = dirOf(a.x - b.x, a.y - b.y);
    return this.tx.pushed(b.name);
  }

  // ---- Fire ----

  private burnable(x: number, y: number) {
    if (x < 0 || y < 0 || x >= W || y >= H) return false;
    const k = key(x, y);
    const t = this.map[y][x];
    return t !== 'water' && t !== 'rock' && t !== 'ford' && !this.burnt.has(k) && !this.burning.has(k);
  }

  private ignite(x: number, y: number) {
    if (this.burnable(x, y)) this.burning.set(key(x, y), 2);
  }

  /** End of a round: fires start, spread with the wind, burn out, and burn whoever stands in them. */
  private async fireTick() {
    const old = [...this.burning.keys()];
    const starting = this.fires.filter((f) => f.turn === this.turn);
    if (!old.length && !starting.length) return;
    const [wx, wy] = { up: [0, -1], down: [0, 1], left: [-1, 0], right: [1, 0] }[this.wind ?? 'up'];
    for (const k of old) {
      const [x, y] = k.split(',').map(Number);
      if (this.wind) this.ignite(x + wx, y + wy);
      if (this.map[y][x] === 'forest') {
        for (const [dx, dy] of STEPS) if (this.map[y + dy]?.[x + dx] === 'forest') this.ignite(x + dx, y + dy);
      }
    }
    for (const k of old) {
      const left = this.burning.get(k)! - 1;
      if (left > 0) {
        this.burning.set(k, left);
        continue;
      }
      this.burning.delete(k);
      this.burnt.add(k);
      const [x, y] = k.split(',').map(Number);
      if (this.map[y][x] === 'forest') this.map[y][x] = 'plain';
    }
    for (const f of starting) this.ignite(f.x, f.y);
    if (starting.length) {
      this.log = this.tx.fireStarts;
      playSound('fire');
    }
    const me = this.me();
    for (const u of this.units) {
      if (u.hp <= 0 || !this.burning.has(key(u.x, u.y))) continue;
      if (u.id === 'me' && this.has('fireproof')) continue;
      const n = Math.min(u.hp, 8);
      u.hp -= n;
      u.pose = u.hp > 0 ? 'hit' : 'dead';
      this.addFx(u.x, u.y, `${n}`, 'crit');
      this.log = u.id === 'me' ? this.tx.youBurned(n) : this.tx.burned(u.name, n);
      if (u.hp === 0 && u.id !== 'me') this.log += this.tx.burnedDown(u.name);
      if (u.hp === 0 && u.side === 'red' && me) this.gainXp(FOE_BASE[u.kind].xp, me);
    }
    this.emit();
    await this.wait(450);
    for (const u of this.units) if (u.pose === 'hit') u.pose = 'idle';
  }

  private async playerMove(me: Unit, path: { x: number; y: number }[]) {
    this.phase = 'busy';
    this.mode = 'move';
    this.targets = [];
    await this.walk(me, path);
    if (!this.alive) return;
    const t = this.map[me.y][me.x];
    this.log = this.tx.movedTo(TERRAIN_NAME[this.lang][t]);
    await this.checkTrigger(me);
    if (!this.alive) return;
    this.endPlayerTurn();
  }

  private async playerCharge(target: Unit, path: { x: number; y: number }[]) {
    const me = this.me();
    if (!me) return;
    this.phase = 'busy';
    this.mode = 'move';
    this.targets = [];
    playSound('charge');
    await this.walk(me, path, 110);
    if (!this.alive) return;
    await this.checkTrigger(me);
    if (!this.alive) return;
    if (target.hp <= 0) {
      this.endPlayerTurn();
      return;
    }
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
      h.picks = (h.picks ?? 0) + 1;
      h.maxHp += 6;
      h.atk += 2;
      h.def += 1;
      me.maxHp = h.maxHp;
      me.atk = h.atk + ROLES[this.role].atk;
      me.def = h.def + ROLES[this.role].def;
      me.hp = Math.min(me.maxHp, me.hp + 10);
      this.addFx(me.x, me.y, this.tx.levelFx(h.level), 'up');
      playSound('level');
      this.log += this.tx.levelUp(h.level);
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
    // Allies act after the hero, then every enemy.
    for (const a of this.units.filter((u) => u.side === 'yellow' && u.hp > 0)) {
      if (!this.alive) return;
      if (this.foes().length === 0) break;
      await this.act(a, this.foes());
    }
    if (!this.alive) return;
    if (this.foes().length === 0) {
      await this.finish('won');
      return;
    }
    for (const f of [...this.foes()]) {
      if (!this.alive) return;
      if (!this.me()) break;
      if (f.hp <= 0) continue;
      await this.act(f, this.friends());
    }
    if (!this.alive) return;
    if (this.me()) await this.fireTick();
    if (!this.alive) return;
    const me = this.me();
    if (!me) {
      await this.finish('lost');
      return;
    }
    if (this.foes().length === 0) {
      await this.finish('won');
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

  /** One unit's turn for the game: strike someone in range (the weakest), else walk toward the nearest. */
  private async act(u: Unit, opponents: Unit[]) {
    const inReach = opponents.filter((o) => this.inRange(u, o));
    if (inReach.length) {
      inReach.sort((a, b) => a.hp - b.hp || (a.id === 'me' ? -1 : 1));
      const target = inReach[0];
      await this.strike(u, target);
      if (!this.alive) return;
      if (target.id === 'me' && target.hp > 0 && u.hp > 0 && dist(u, target) === 1 && this.has('counter') && Math.random() < 0.35) {
        this.addFx(target.x, target.y, this.tx.counterFx, 'up');
        await this.strike(target, u, 0.8);
        if (!this.alive) return;
        this.log = this.tx.counter + this.log;
        if (u.hp === 0) this.gainXp(FOE_BASE[u.kind].xp, target);
        this.emit();
      }
      return;
    }
    // Head for the opponent with the shortest way to a free cell to strike from;
    // the hero wins ties. Cells taken by others count, so a crowd spreads out.
    let target = opponents[0];
    let field = this.approachField(u, target) ?? this.distanceField(target);
    let best = Infinity;
    for (const o of opponents) {
      const f = this.approachField(u, o) ?? this.distanceField(o);
      const d = (f.get(key(u.x, u.y)) ?? 99) - (o.id === 'me' ? 0.5 : 0);
      if (d < best) {
        best = d;
        target = o;
        field = f;
      }
    }
    const reach = this.reachable(u);
    let bestPath: { x: number; y: number }[] | undefined;
    let bestScore = -Infinity;
    for (const path of reach.values()) {
      const end = path[path.length - 1];
      const t = this.map[end.y][end.x];
      let score: number;
      if (this.inRange(u, target, end)) {
        // Can strike next round: prefer good terrain and, for archers, keeping distance.
        score = 100 + TERRAIN_DEF[t] * 20 + (u.rangeMax > 1 ? dist(end, target) * 5 : 0);
      } else {
        score = -(field.get(key(end.x, end.y)) ?? 99) + TERRAIN_DEF[t] * 2;
      }
      if (score > bestScore) {
        bestScore = score;
        bestPath = path;
      }
    }
    const stay = -(field.get(key(u.x, u.y)) ?? 99);
    if (bestPath && bestScore > stay) {
      await this.walk(u, bestPath);
      await this.wait(80);
    } else {
      await this.wait(150);
    }
  }

  // ---- Terrain triggers ----

  private async checkTrigger(me: Unit) {
    const t = this.triggers.find((g) => g.x === me.x && g.y === me.y);
    if (!t) return;
    this.triggers = this.triggers.filter((g) => g !== t);
    const cells = t.kind === 'heal' ? [{ x: me.x, y: me.y }] : t.area.map(([x, y]) => ({ x, y }));
    const effect = { id: ++this.fxId, kind: t.kind, cells };
    this.effects.push(effect);
    playSound(t.kind);
    this.log = t.text;
    this.emit();
    await this.wait(650);
    this.effects = this.effects.filter((e) => e !== effect);
    if (!this.alive) return;
    if (t.kind === 'heal') {
      const heal = Math.min(me.maxHp - me.hp, t.amount);
      me.hp += heal;
      this.addFx(me.x, me.y, `+${heal}`, 'heal');
    } else {
      let hit = 0;
      if (t.spread) for (const c of cells) this.ignite(c.x, c.y);
      for (const c of cells) {
        if (t.kind === 'flood') this.map[c.y][c.x] = 'water';
        const u = this.unitAt(c.x, c.y);
        if (!u || u.side !== 'red') continue;
        hit++;
        const n = t.kind === 'flood' ? u.hp : Math.min(u.hp, t.amount);
        u.hp -= n;
        u.pose = u.hp > 0 ? 'hit' : 'dead';
        this.addFx(u.x, u.y, `${n}`, 'crit');
        if (u.hp === 0) this.gainXp(FOE_BASE[u.kind].xp, me);
      }
      this.log += this.tx.caught(hit);
    }
    this.emit();
    await this.wait(450);
    for (const u of this.units) if (u.pose === 'hit') u.pose = 'idle';
  }

  private async finish(result: 'won' | 'lost') {
    const me = this.units.find((u) => u.id === 'me')!;
    playSound(result === 'won' ? 'win' : 'lose');
    if (result === 'won') {
      me.pose = 'cheer';
      this.log = this.tx.won;
    } else {
      this.log = this.tx.lost;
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
    return { ...this.hero, skills: [...this.skills] };
  }
}
