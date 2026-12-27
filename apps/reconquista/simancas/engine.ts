/**
 * Rules of the third level, Simancas 939, without any UI. The caliph marches north on three
 * lines. The player is León and holds the middle one; Castile and Navarre, played by the
 * computer, hold one each with dice of their own. The player can put a die beside theirs.
 * Hearts say how much an ally trusts the player. He sends dice to León when his trust and the
 * state of his own line allow it. Without hearts he makes peace with Córdoba and the enemy before him
 * turns on the others; an ally who has won his line comes to help.
 * Alone the player can hold Simancas but hardly advance; the way south opens with the allies.
 * Taking the caliph's camp wins the level, losing Simancas loses it.
 */
export type AllyId = 'castile' | 'navarre';
export type LineId = 'main' | AllyId;
export type SlotId = LineId | 'economy';
export const ALLIES: AllyId[] = ['castile', 'navarre'];
export const LINES: LineId[] = ['main', ...ALLIES];

export interface Die {
  id: number;
  face: number;
  slot: SlotId | null;
  /** The ally who sent it, for this week. */
  from?: AllyId;
  upgrade?: Upgrade;
}

/** `bond`: more beside a die with the same number. `aid`: more beside an ally's dice. `guard`: more while the enemy stands before the city of its line. */
export type Upgrade = 'bond' | 'aid' | 'guard';
export const UPGRADE = { price: 6, bond: 2, aid: 2, guard: 2 };
/** One die can be bought in the whole game; the others have to come from the allies. */
export const DIE_PRICE = 12;

/** The player's own dice at the start and at most. */
export const DICE = { first: 3, most: 4 };
/** Dice of each ally. */
export const ALLY_DICE = 2;
/** An ally sends a die next week when his hearts and the points his own dice are ahead make `one`, and two dice at `two`. */
export const SPARE = { one: 4, two: 7 };
/** An ally who has won rolls this many dice every week and sends the best one. */
export const JOINED = { rolls: 3 };
/**
 * The enemy has one pool of dice for all lines: how many at first and at most. Every week each
 * line gets `least` of them, Simancas `hold`, and the others go where they matter most, up to
 * `ally` on an ally's line and `fit` before Simancas; each die counts for `gap` of urgency. When an ally takes his stronghold, `routed` dice are lost for
 * good. Once both have, `massed` dice fit before Simancas and no new ones come.
 */
export const FOES = { first: 9, most: 12, least: 2, hold: 3, ally: 4, fit: 3, routed: 2, massed: 4, gap: 0.2 };
/** On hard the enemy has more dice and shares them out more freely, up to four on any line; each ally has `allied` dice of his own. */
export const HARD = { first: 11, most: 13, hold: 2, fit: 4, allied: 3 };
/** Weeks between two new enemy dice. */
export const RELIEF = { every: 10 };
/** Dice the player can put on the main line; every ally who joins brings room for one more. */
export const WIDTH = 4;
/** Up to this step the river Duero helps the player on the main line. */
export const RIVER = { to: 5, points: 5 };
/** Steps of a line from the city, at 0, to the enemy's camp, and where the armies meet at first. */
export const ROAD = { main: 13, ally: 10 };
export const START = { main: 5, ally: 7 };
export const CAMP = { wall: 2, need: 8 };
export const CITY = { wall: 2, need: 12 };
/** Siege points an ally needs to take the enemy's stronghold at the end of his road. */
export const FORT = { need: 4 };
export const HEARTS = { first: 3, most: 5 };
/** The last week to take the camp. */
export const WEEKS = 24;
/** Win by these weeks for three and for two stars. */
export const STARS = [14, 19] as const;

export interface Ally {
  hearts: number;
  /** `joined`: his line is won and his dice fight for the player. `gone`: he made peace with the enemy. */
  state: 'ally' | 'joined' | 'gone';
  /** His own dice on his line this week. */
  dice: number[];
  /** Dice he sends for the coming week. */
  sends: number;
  pos: number;
  /** His siege points against the stronghold. */
  siege: number;
  /** The enemy's siege points against his city. */
  city: number;
}

export interface Game {
  hard?: boolean;
  week: number;
  nextId: number;
  dice: Die[];
  enemy: Record<LineId, number[]>;
  gold: number;
  /** The one die for sale is taken. */
  bought: boolean;
  /** Enemy dice that found no room on any line this week. */
  bench: number[];
  /** All dice of the enemy. */
  foes: number;
  allies: Record<AllyId, Ally>;
  pos: number;
  /** Siege points against the camp, and the enemy's against Simancas. */
  camp: number;
  city: number;
  /** Allies who joined or left at the end of last week. */
  news?: { joined: AllyId[]; left: AllyId[] };
  result: 'won' | 'lost' | null;
}

export type Outcome =
  | { type: 'advance'; steps: number; arrives: boolean }
  | { type: 'retreat'; steps: number }
  | { type: 'hold' }
  /** The player besieges the camp, or an ally a stronghold. */
  | { type: 'siege'; points: number; falls: boolean }
  /** The enemy besieges the city of a line. */
  | { type: 'besieged'; points: number; falls: boolean }
  /** A siege loses points because its defender won the week. `foe`: it is the enemy's siege. */
  | { type: 'ease'; points: number; foe: boolean }
  /** Nothing is left to fight for on this line. */
  | { type: 'done' };

/** Why an ally trusts the player more or less than a week ago. */
export type Mood = 'helped' | 'alone' | null;

export interface Report {
  lines: Record<LineId, Outcome>;
  moods: Record<AllyId, Mood>;
  /** Allies who joined or left at the end of this week. */
  joined: AllyId[];
  left: AllyId[];
  /** A new enemy die has arrived. */
  relief: boolean;
  /** The game as the week left it, before new dice are rolled. */
  after: Game;
}

type Rng = () => number;
const roll = (rng: Rng) => 1 + Math.floor(rng() * 6);
const sum = (faces: number[]) => faces.reduce((a, b) => a + b, 0);

export const inSlot = (g: Game, slot: SlotId | null) => g.dice.filter((d) => d.slot === slot);
export const isAlly = (id: SlotId): id is AllyId => id !== 'main' && id !== 'economy';
const open = (g: Game, id: AllyId) => g.allies[id].state === 'ally';

/** Dice of the player that fit in a place. */
export const room = (g: Game, slot: SlotId) => {
  if (slot === 'economy') return 1;
  if (isAlly(slot)) return open(g, slot) ? 1 : 0;
  return WIDTH + ALLIES.filter((id) => g.allies[id].state === 'joined').length;
};
const posOf = (g: Game, id: LineId) => (isAlly(id) ? g.allies[id].pos : g.pos);
const roadOf = (id: LineId) => (isAlly(id) ? ROAD.ally : ROAD.main);
/** Whether the army of a line stands before the enemy's camp or stronghold. */
export const besieging = (g: Game, id: LineId = 'main') => posOf(g, id) >= roadOf(id);
const siegeOf = (g: Game, id: LineId) => (isAlly(id) ? g.allies[id].siege : g.camp);
export const needOf = (id: LineId) => (isAlly(id) ? FORT.need : CAMP.need);
/** The city behind a line gives its defenders these points. */
export const wall = (g: Game, id: LineId) => (id === 'main' ? (g.pos <= RIVER.to ? RIVER.points : 0) : posOf(g, id) === 0 ? CITY.wall : 0);
/** What an upgrade adds to a die where it lies. */
export function extra(g: Game, d: Die) {
  if (!d.upgrade || !d.slot || d.slot === 'economy') return 0;
  if (d.upgrade === 'aid') return isAlly(d.slot) ? UPGRADE.aid : 0;
  if (d.upgrade === 'guard') return posOf(g, d.slot) === 0 ? UPGRADE.guard : 0;
  const beside = [...inSlot(g, d.slot).filter((o) => o !== d).map((o) => o.face), ...(isAlly(d.slot) ? g.allies[d.slot].dice : [])];
  return beside.includes(d.face) ? UPGRADE.bond : 0;
}
export const income = (g: Game) => sum(inSlot(g, 'economy').map((d) => d.face));
export const mine = (g: Game, id: LineId) => sum(inSlot(g, id).map((d) => d.face + extra(g, d))) + (isAlly(id) ? sum(g.allies[id].dice) : 0) + wall(g, id);
export const theirs = (g: Game, id: LineId) => sum(g.enemy[id]) + (id === 'main' && besieging(g) ? CAMP.wall : 0);

/**
 * Dice an ally sends next week. On his own line he weighs his trust, with what this week adds
 * or costs, and how far his own dice are ahead or behind. Once he has won he always sends some.
 */
export function sends(g: Game, id: AllyId) {
  const a = g.allies[id];
  if (a.state === 'gone') return 0;
  if (a.state === 'joined') return 1;
  const by = mood(g, id);
  const hearts = Math.min(HEARTS.most, a.hearts + (by === 'helped' ? 1 : by === 'alone' ? -1 : 0));
  const o = outcome(g, id);
  if (hearts <= 0 || (o.type === 'besieged' && o.falls)) return 0;
  if (o.type === 'siege' && o.falls) return 1;
  const will = hearts + sum(a.dice) + wall(g, id) - theirs(g, id);
  return will >= SPARE.two ? 2 : will >= SPARE.one ? 1 : 0;
}

export function outcome(g: Game, id: LineId): Outcome {
  if (isAlly(id) && !open(g, id)) return { type: 'done' };
  const diff = mine(g, id) - theirs(g, id);
  const pos = posOf(g, id);
  const end = roadOf(id);
  const city = isAlly(id) ? g.allies[id].city : g.city;
  if (diff === 0) return { type: 'hold' };
  if (diff > 0) {
    if (besieging(g, id)) return { type: 'siege', points: diff, falls: siegeOf(g, id) + diff >= needOf(id) };
    if (city > 0 && diff <= city) return { type: 'ease', points: diff, foe: true };
    const steps = Math.min(diff - city, end - pos);
    return { type: 'advance', steps, arrives: pos + steps >= end };
  }
  if (besieging(g, id) && siegeOf(g, id) >= -diff) return { type: 'ease', points: -diff, foe: false };
  if (pos === 0) return { type: 'besieged', points: -diff, falls: city - diff >= CITY.need };
  const back = -diff - siegeOf(g, id);
  return { type: 'retreat', steps: Math.min(back, pos) };
}

/** How an ally's trust changes with this week: help that holds the line wins it, being left alone under siege costs it. */
export function mood(g: Game, id: AllyId): Mood {
  const o = outcome(g, id);
  const helped = inSlot(g, id).length > 0;
  if (o.type === 'done') return null;
  if (helped) return o.type === 'besieged' || o.type === 'retreat' ? null : 'helped';
  return o.type === 'besieged' ? 'alone' : null;
}

/** Both strongholds have fallen: the caliph is left with the army before Simancas. */
export const isMassed = (g: Game) => ALLIES.every((id) => g.allies[id].state === 'joined');
/** The most dice the enemy ever has. */
export const most = (g: Game) => (g.hard ? HARD.most : FOES.most);
/** Dice every ally has for his own line. */
export const allyDice = (g: Game) => (g.hard ? HARD.allied : ALLY_DICE);
/** Enemy dice that fit on a line. */
export const foeRoom = (g: Game, id: LineId) => (isAlly(id) ? (open(g, id) ? FOES.ally : 0) : isMassed(g) ? FOES.massed : g.hard ? HARD.fit : FOES.fit);
/** How much a line matters to the enemy, 0 to 2: most when a city is about to fall to him or a camp of his to the other side. */
function urgency(g: Game, id: LineId) {
  const city = isAlly(id) ? g.allies[id].city : g.city;
  const south = posOf(g, id) / roadOf(id);
  return Math.max(1 - south + city / CITY.need, south + siegeOf(g, id) / needOf(id));
}

/** The enemy shares out his dice: a few for every line and the others where they matter most. */
function deploy(g: Game, pool: number[]) {
  g.enemy = { main: [], castile: [], navarre: [] };
  const lines = LINES.filter((id) => foeRoom(g, id) > 0);
  const count = { main: 0, castile: 0, navarre: 0 };
  for (const id of lines) count[id] = id === 'main' ? (g.hard ? HARD.hold : FOES.hold) : FOES.least;
  for (let left = pool.length - sum(Object.values(count)); left > 0; left--) {
    const free = lines.filter((id) => count[id] < foeRoom(g, id));
    if (!free.length) break;
    // Every die already there makes a line a little less pressing.
    count[free.reduce((a, b) => (urgency(g, b) - count[b] * FOES.gap > urgency(g, a) - count[a] * FOES.gap ? b : a))]++;
  }
  // The lowest dice stay behind when not all fit.
  g.bench = [...pool].sort((a, b) => b - a).slice(sum(Object.values(count)));
  for (const face of g.bench) pool.splice(pool.indexOf(face), 1);
  for (const id of lines) g.enemy[id] = pool.splice(0, count[id]).sort((a, b) => b - a);
}

function rollWeek(g: Game, rng: Rng) {
  const own = g.dice.filter((d) => !d.from);
  for (const d of own) {
    d.face = roll(rng);
    d.slot = null;
  }
  g.dice = own;
  const pool = Array.from({ length: g.foes }, () => roll(rng));
  for (const id of ALLIES) {
    const a = g.allies[id];
    a.dice = [];
    if (a.state === 'gone') continue;
    if (a.state === 'joined') {
      a.dice = Array.from({ length: JOINED.rolls }, () => roll(rng)).sort((x, y) => y - x);
      g.dice.push({ id: g.nextId++, face: a.dice[0], slot: null, from: id });
      continue;
    }
    for (let i = 0; i < a.sends; i++) g.dice.push({ id: g.nextId++, face: roll(rng), slot: null, from: id });
    a.dice = Array.from({ length: allyDice(g) }, () => roll(rng));
  }
  deploy(g, pool);
}

export function newGame(rng: Rng = Math.random, hard = false): Game {
  const ally = (): Ally => ({ hearts: HEARTS.first, state: 'ally', dice: [], sends: 0, pos: START.ally, siege: 0, city: 0 });
  const g: Game = {
    hard,
    week: 1,
    nextId: DICE.first,
    dice: Array.from({ length: DICE.first }, (_, id) => ({ id, face: 1, slot: null })),
    enemy: { main: [], castile: [], navarre: [] },
    gold: 0,
    bought: false,
    bench: [],
    foes: hard ? HARD.first : FOES.first,
    allies: { castile: ally(), navarre: ally() },
    pos: START.main,
    camp: 0,
    city: 0,
    result: null,
  };
  rollWeek(g, rng);
  return g;
}

/** Moves a die; on a full place it changes places with `onto`, or with the lowest die there. */
export function place(g: Game, id: number, slot: SlotId | null, onto?: number): Game {
  const die = g.dice.find((d) => d.id === id);
  if (!die || die.slot === slot || g.result) return g;
  const there = slot === null ? [] : inSlot(g, slot);
  const full = slot !== null && there.length >= room(g, slot);
  if (full && !there.length) return g;
  const out = full ? (there.find((d) => d.id === onto) ?? there.reduce((a, b) => (b.face < a.face ? b : a))) : undefined;
  return { ...g, dice: g.dice.map((d) => (d.id === id ? { ...d, slot } : d === out ? { ...d, slot: die.slot } : d)) };
}

/** Whether a die is left that still fits somewhere. */
export const canPlace = (g: Game) => inSlot(g, null).length > 0 && [...LINES, 'economy' as const].some((s) => inSlot(g, s).length < room(g, s));

export const canBuy = (g: Game) => !g.bought && g.gold >= DIE_PRICE;
export const canUpgrade = (g: Game) => g.gold >= UPGRADE.price && g.dice.some((d) => !d.from && !d.upgrade);

/** Buys the one die for sale; it rolls at once. */
export function buyDie(g: Game, rng: Rng = Math.random): Game {
  if (!canBuy(g) || g.result) return g;
  return { ...g, gold: g.gold - DIE_PRICE, bought: true, nextId: g.nextId + 1, dice: [...g.dice, { id: g.nextId, face: roll(rng), slot: null }] };
}

/** Upgrades a die of the player for good. Each die can be upgraded once. */
export function upgradeDie(g: Game, id: number, upgrade: Upgrade): Game {
  const die = g.dice.find((d) => d.id === id);
  if (!die || die.from || die.upgrade || g.gold < UPGRADE.price || g.result) return g;
  return { ...g, gold: g.gold - UPGRADE.price, dice: g.dice.map((d) => (d === die ? { ...d, upgrade } : d)) };
}

function trust(g: Game, id: AllyId, by: number, report: { left: AllyId[] }) {
  const a = g.allies[id];
  if (a.state === 'gone') return;
  a.hearts = Math.max(0, Math.min(HEARTS.most, a.hearts + by));
  if (a.hearts === 0 && a.state === 'ally') leave(g, id, report);
}

/** An ally is out of the war; the enemy dice before him are free for the other lines. */
function leave(g: Game, id: AllyId, report: { left: AllyId[] }) {
  const a = g.allies[id];
  a.state = 'gone';
  a.sends = 0;
  report.left.push(id);
}

/** Weeks until the next enemy die arrives; null when no more will come. */
export const relief = (g: Game) => (g.foes < most(g) && !isMassed(g) ? RELIEF.every - ((g.week - 1) % RELIEF.every) : null);

/** Settles the week and, unless the game is over, rolls the next one. */
export function endWeek(before: Game, rng: Rng = Math.random): { game: Game; report: Report } {
  const g = structuredClone(before);
  const lines = Object.fromEntries(LINES.map((id) => [id, outcome(before, id)])) as Record<LineId, Outcome>;
  const report: Omit<Report, 'after'> = { lines, moods: { castile: null, navarre: null }, joined: [], left: [], relief: false };

  g.gold += income(before);
  const o = lines.main;
  if (o.type === 'advance') {
    g.pos += o.steps;
    g.city = 0;
  }
  if (o.type === 'retreat') {
    g.pos -= o.steps;
    g.camp = 0;
  }
  if (o.type === 'siege') g.camp += o.points;
  if (o.type === 'besieged') g.city += o.points;
  if (o.type === 'ease') g[o.foe ? 'city' : 'camp'] -= o.points;

  for (const id of ALLIES) {
    const a = g.allies[id];
    const o = lines[id];
    a.sends = sends(before, id);
    if (o.type === 'done') continue;
    if (o.type === 'advance') {
      a.pos += o.steps;
      a.city = 0;
    }
    if (o.type === 'retreat') {
      a.pos -= o.steps;
      a.siege = 0;
    }
    if (o.type === 'siege') a.siege += o.points;
    if (o.type === 'besieged') a.city += o.points;
    if (o.type === 'ease') a[o.foe ? 'city' : 'siege'] -= o.points;
    if (o.type === 'siege' && o.falls) {
      a.state = 'joined';
      report.joined.push(id);
      g.foes -= FOES.routed;
    } else if (o.type === 'besieged' && o.falls) leave(g, id, report);
    else {
      report.moods[id] = mood(before, id);
      if (report.moods[id]) trust(g, id, report.moods[id] === 'helped' ? 1 : -1, report);
    }
  }

  if (o.type === 'siege' && o.falls) g.result = 'won';
  else if (o.type === 'besieged' && o.falls) g.result = 'lost';
  else if (g.week >= WEEKS) g.result = 'lost';
  if (g.week % RELIEF.every === 0 && g.foes < most(g) && !isMassed(g)) {
    g.foes += 1;
    report.relief = true;
  }
  g.news = { joined: report.joined, left: report.left };
  const after = structuredClone(g);
  if (!g.result) {
    g.week += 1;
    rollWeek(g, rng);
  }
  return { game: g, report: { ...report, after } };
}
