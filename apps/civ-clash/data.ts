// Units, buildings and civilisations. A new civilisation is one entry in CIVS plus the
// units and buildings it brings; nothing in the engine knows a civilisation by name.
import { tx } from '../../shared/i18n';

export type Tag = 'inf' | 'rng' | 'cav' | 'ele';

export interface UnitDef {
  name: string;
  tag: Tag;
  hp: number;
  dmg: number;
  range: number;
  /** Cells per turn. */
  speed: number;
  /** Turns between two attacks. */
  every: number;
  /** Damage multiplier against buildings. */
  siege: number;
  /** Damage multipliers against other kinds of soldiers. */
  vs?: Partial<Record<Tag, number>>;
  /** Neighbours of the target that are hit as well. */
  splash?: number;
  /** One short line for the build bar. */
  note: string;
}

export const UNITS = {
  legion: {
    name: tx('军团步兵', 'Legionary'), tag: 'inf', hp: 126, dmg: 12.5, range: 1, speed: 1, every: 2, siege: 2.7,
    note: tx('正面最耐打的步兵', 'The toughest foot soldier'),
  },
  velite: {
    name: tx('标枪兵', 'Velite'), tag: 'rng', hp: 55, dmg: 6.4, range: 6, speed: 1, every: 2, siege: 0.8, vs: { ele: 3 },
    note: tx('射程 6，对战象伤害 ×3', 'Range 6, ×3 damage to elephants'),
  },
  equite: {
    name: tx('骑兵', 'Cavalry'), tag: 'cav', hp: 155, dmg: 19, range: 1, speed: 2, every: 2, siege: 1.8, vs: { rng: 2 },
    note: tx('跑得快，对远程兵伤害 ×2', 'Fast, ×2 damage to ranged troops'),
  },
  libyan: {
    name: tx('长枪兵', 'Spearman'), tag: 'inf', hp: 112, dmg: 11.5, range: 1, speed: 1, every: 2, siege: 2.7, vs: { cav: 2 },
    note: tx('对骑兵伤害 ×2', '×2 damage to cavalry'),
  },
  slinger: {
    name: tx('投石手', 'Slinger'), tag: 'rng', hp: 60, dmg: 8.3, range: 7, speed: 1, every: 2, siege: 0.8,
    note: tx('射程 7，全场最远', 'Range 7, the longest'),
  },
  elephant: {
    name: tx('战象', 'Elephant'), tag: 'ele', hp: 540, dmg: 34, range: 1, speed: 1, every: 3, siege: 4, splash: 2,
    note: tx('一次打 3 个，拆建筑 ×4', 'Hits 3 at once, ×4 to buildings'),
  },
} satisfies Record<string, UnitDef>;

export type UnitId = keyof typeof UNITS;
export const unit = (k: UnitId): UnitDef => UNITS[k];

export interface Gun {
  dmg: number;
  range: number;
  /** Turns between shots. */
  every: number;
  /** Hurts every enemy within this many cells of the one it hits. */
  blast?: number;
}

export interface BuildingDef {
  name: string;
  cost: number;
  hp: number;
  /** Footprint in cells: depth (towards the enemy) and width (across the field). */
  size: [number, number];
  /** Trains this unit, one every `every` turns. */
  trains?: UnitId;
  every?: number;
  /** Most of these a side may have at once. */
  limit?: number;
  /** Highest level, when it is not the usual 3. */
  levels?: number;
  /** Extra coins at each payday. */
  income?: number;
  /** Shoots at soldiers. */
  shot?: Gun;
}

export const BUILDINGS = {
  city: { name: tx('主城', 'City'), cost: 0, hp: 2100, size: [7, 9], shot: { dmg: 8, range: 10, every: 3, blast: 4 } },
  market: { name: tx('市场', 'Market'), cost: 200, hp: 400, size: [3, 3], income: 7, limit: 5, levels: 6 },
  tower: { name: tx('箭塔', 'Tower'), cost: 220, hp: 650, size: [2, 2], shot: { dmg: 21, range: 10, every: 2 } },
  legion: { name: tx('步兵营', 'Barracks'), cost: 200, hp: 600, size: [4, 5], trains: 'legion', every: 16, limit: 2 },
  velite: { name: tx('标枪营', 'Javelins'), cost: 200, hp: 500, size: [3, 4], trains: 'velite', every: 16, limit: 2 },
  equite: { name: tx('马厩', 'Stable'), cost: 240, hp: 500, size: [4, 6], trains: 'equite', every: 20, limit: 2 },
  libyan: { name: tx('长枪营', 'Spears'), cost: 200, hp: 600, size: [4, 5], trains: 'libyan', every: 16, limit: 2 },
  slinger: { name: tx('投石营', 'Slingers'), cost: 200, hp: 500, size: [3, 4], trains: 'slinger', every: 16, limit: 2 },
  elephant: { name: tx('象栏', 'Elephants'), cost: 400, hp: 600, size: [5, 6], trains: 'elephant', every: 42, limit: 2 },
} satisfies Record<string, BuildingDef>;

export type BuildingId = keyof typeof BUILDINGS;
export const building = (k: BuildingId): BuildingDef => BUILDINGS[k];

export type CivId = 'rome' | 'carthage';

export interface CivDef {
  name: string;
  color: string;
  dark: string;
  /** Shown on the build bar in this order. */
  builds: BuildingId[];
  blurb: string;
}

export const CIVS: Record<CivId, CivDef> = {
  rome: {
    name: tx('罗马', 'Rome'), color: '#c8372d', dark: '#7d1d17',
    builds: ['legion', 'velite', 'equite', 'market', 'tower'],
    blurb: tx('步兵耐打，骑兵能绕到远程兵跟前。', 'Tough infantry, and cavalry that hunts ranged troops.'),
  },
  carthage: {
    name: tx('迦太基', 'Carthage'), color: '#2f62b5', dark: '#1b3a70',
    builds: ['libyan', 'slinger', 'elephant', 'market', 'tower'],
    blurb: tx('投石手打得远，战象又贵又猛。', 'Long-range slingers, and elephants: dear but fierce.'),
  },
};
export const CIV_IDS = Object.keys(CIVS) as CivId[];

/** Most buildings stop at level 3; markets, of which a side may have only a few, go on. */
export const maxLevel = (k: BuildingId) => building(k).levels ?? 3;

/** Per level, from level 1. */
export const LEVELS = {
  /** Price of reaching the level, as a share of the building's cost. */
  cost: [0, 3, 6],
  /** The same for markets: steeper, so that nobody can afford the top level of everything. */
  marketCost: [0, 1.5, 2.5, 3.5, 4.5, 5.5],
  every: [1, 0.8, 0.65],
  /** Health and attack of new soldiers, and a tower's attack. */
  power: [1, 1.25, 1.55],
  hp: [1, 1.3, 1.6, 1.9, 2.2, 2.5],
  income: [1, 1.75, 2.5, 3.25, 4, 4.75],
};

/** The city upgrades only its defence: light damage over a wide area, reaching farther and firing more often. */
export const CITY = {
  cost: [0, 300, 450],
  range: [10, 12, 14],
  every: [3, 2, 1],
  blast: [4, 5, 6],
};

/** How a building shoots at a level, if it does. */
export function gunOf(k: BuildingId, lv: number): Gun | undefined {
  const gun = building(k).shot;
  if (!gun) return undefined;
  if (k === 'city') return { dmg: gun.dmg, range: CITY.range[lv - 1], every: CITY.every[lv - 1], blast: CITY.blast[lv - 1] };
  return { ...gun, dmg: gun.dmg * LEVELS.power[lv - 1] };
}

export const RULES = {
  start: 300,
  /** Coins at each payday, and turns between paydays. */
  income: 5,
  payday: 5,
  /** Most soldiers a side can have on the field: high enough that nine battles in ten never reach it. */
  cap: 300,
  /** Soldiers walk towards enemies they see within this many cells. */
  sight: 8,
  /** The battle ends on this turn; the higher score wins. */
  limit: 1800,
  secondsPerTurn: 0.5,
  /** Share of its full health every building regains each turn. */
  repair: 0.002,
};

/** Points at the time limit: health left in the city, worth of enemies killed, buildings razed. */
export const SCORE = { cityHp: 14, killWorth: 1000, razed: 5 };

/** Coins the computer earns, compared with the player. */
export const DIFFICULTY = {
  easy: { name: tx('简单', 'Easy'), income: 0.8 },
  normal: { name: tx('普通', 'Normal'), income: 1 },
  hard: { name: tx('困难', 'Hard'), income: 1.25 },
};
export type Difficulty = keyof typeof DIFFICULTY;

/** The soldier a building trains, if any. */
export const trainable = (k: BuildingId): UnitId | undefined => building(k).trains;
