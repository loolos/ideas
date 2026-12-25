/**
 * Rules of the dice game, without any UI. One turn is a month: both sides roll, the enemy
 * places its dice first and in the open, then the player places theirs and the month is
 * settled. Everything the player needs to work out the result is on the table.
 */
import { FRONT_IDS, LEVELS, type City, type DieKind, type FrontId, type LevelId } from './levels';

export type SlotId = FrontId | 'economy';

export interface Die {
  id: number;
  kind: DieKind;
  face: number;
  slot: SlotId | null;
  /** The city this die came from: it is lost together with the city. */
  from?: string;
}

export const MAX_DICE = 12;
export const REROLL_COST = 2;
/** A win or a loss by this much moves the front two steps instead of one. */
export const ROUT = 5;
/** Own walls: subtracted from the damage each month. */
export const OWN_WALL = 2;
export const KNIGHT_BONUS = 2;
export const SIEGE_BONUS = 2;
export const BREACH = 2;

export interface Front {
  /** Cities taken on this front, 0 to 3. */
  taken: number;
  /** Steps gained towards the next city; at its `road` the city is under siege. */
  pos: number;
  /** Siege points collected. */
  siege: number;
  breach: boolean;
  /** Damage to the player's own last city, while the enemy stands before it. */
  damage: number;
}

export interface Game {
  level: LevelId;
  month: number;
  gold: number;
  bought: number;
  nextId: number;
  dice: Die[];
  enemy: Record<FrontId, number[]>;
  fronts: Record<FrontId, Front>;
  /** Cities whose gold has been paid out, so that losing and retaking one pays only once. */
  paid: string[];
  result: 'won' | 'lost-home' | 'lost-time' | null;
}

export type Outcome =
  | { type: 'advance' | 'retreat'; steps: number; arrives: boolean }
  | { type: 'hold' }
  | { type: 'progress'; points: number; falls: boolean }
  | { type: 'stall' }
  | { type: 'relieved' }
  | { type: 'damage'; points: number; falls: boolean }
  | { type: 'done' };

type Rng = () => number;
const roll = (rng: Rng) => 1 + Math.floor(rng() * 6);

export const done = (f: Front) => f.taken === 3;
export const lineOf = (g: Game, id: FrontId) => LEVELS[g.level].fronts[id];
export const target = (g: Game, id: FrontId): City | null => lineOf(g, id).cities[g.fronts[id].taken] ?? null;
export const inSiege = (g: Game, id: FrontId) => {
  const city = target(g, id);
  return city !== null && g.fronts[id].pos >= city.road;
};
/** The enemy cities still standing on the two outer fronts: each one helps the prize city. */
export const helpers = (g: Game) => 6 - g.fronts.west.taken - g.fronts.east.taken;

export const price = (g: Game) => {
  const [first, more] = LEVELS[g.level].price;
  return first + more * g.bought;
};
export const waveAt = (level: LevelId, month: number) =>
  LEVELS[level].waves.find((w) => month >= w.from && month <= w.to) ?? null;
/** The dice the enemy rolls this month: a front it has lost for good costs it one. */
export const enemyDice = (g: Game) =>
  Math.max(2, LEVELS[g.level].foeDice + (waveAt(g.level, g.month)?.dice ?? 0) - FRONT_IDS.filter((id) => done(g.fronts[id])).length);

/** Siege stages, as in the grand strategy games: a hungry garrison defends less well. */
export function stage(g: Game, id: FrontId): 0 | 1 | 2 {
  const city = target(g, id);
  if (!city) return 0;
  const share = g.fronts[id].siege / city.need;
  return share >= 2 / 3 ? 2 : share >= 1 / 3 ? 1 : 0;
}

/** The parts of the wall value the player has to beat on top of the enemy's dice. */
export function wall(g: Game, id: FrontId, breach = g.fronts[id].breach) {
  const city = target(g, id)!;
  const base = city.wall;
  const help = city.id === LEVELS[g.level].prize ? helpers(g) : 0;
  const less = stage(g, id) + (breach ? BREACH : 0);
  return { base, help, less, total: Math.max(0, base + help - less) };
}

export function dieValue(g: Game, die: Die, slot: SlotId): number {
  if (slot === 'economy') return die.kind === 'merchant' ? die.face * 2 : die.face;
  if (die.kind === 'siege' && inSiege(g, slot)) return die.face + SIEGE_BONUS;
  if (die.kind === 'knight' && !inSiege(g, slot)) return die.face + KNIGHT_BONUS;
  return die.face;
}

export const inSlot = (g: Game, slot: SlotId) => g.dice.filter((d) => d.slot === slot);
export const mine = (g: Game, slot: SlotId) => inSlot(g, slot).reduce((n, d) => n + dieValue(g, d, slot), 0);
export const breaches = (g: Game, id: FrontId) => inSiege(g, id) && (g.fronts[id].breach || inSlot(g, id).some((d) => d.face === 6));

/** Everything the enemy has on a front this month: dice, plus walls during a siege. */
export function theirs(g: Game, id: FrontId): number {
  const dice = g.enemy[id].reduce((a, b) => a + b, 0);
  return dice + (inSiege(g, id) ? wall(g, id, breaches(g, id)).total : 0);
}

/** What happens on a front if the month ends with the dice as they lie now. */
export function outcome(g: Game, id: FrontId): Outcome {
  const f = g.fronts[id];
  const city = target(g, id);
  if (!city) return { type: 'done' };
  const diff = mine(g, id) - theirs(g, id);
  if (inSiege(g, id)) {
    if (diff > 0) return { type: 'progress', points: diff, falls: f.siege + diff >= city.need };
    return diff <= -ROUT ? { type: 'relieved' } : { type: 'stall' };
  }
  const steps = Math.abs(diff) >= ROUT ? 2 : 1;
  if (diff > 0) {
    const real = Math.min(steps, city.road - f.pos);
    return { type: 'advance', steps: real, arrives: f.pos + real >= city.road };
  }
  if (diff === 0) return { type: 'hold' };
  if (f.pos > 0) return { type: 'retreat', steps: Math.min(steps, f.pos), arrives: false };
  const points = Math.max(0, -diff - OWN_WALL);
  return points === 0 ? { type: 'hold' } : { type: 'damage', points, falls: f.damage + points >= LEVELS[g.level].hold };
}

const freshFront = (taken = 0, pos = 0): Front => ({ taken, pos, siege: 0, breach: false, damage: 0 });

function rollMonth(g: Game, rng: Rng) {
  for (const d of g.dice) {
    d.face = roll(rng);
    d.slot = null;
  }
  g.enemy = { west: [], centre: [], east: [] };
  const open = FRONT_IDS.filter((id) => !done(g.fronts[id]));
  for (let i = 0; i < enemyDice(g); i++) {
    // One die to every front first, the rest wherever they please.
    const id = i < open.length ? open[i] : open[Math.floor(rng() * open.length)];
    g.enemy[id].push(roll(rng));
  }
}

export function newGame(level: LevelId, rng: Rng = Math.random): Game {
  const { startDice } = LEVELS[level];
  const g: Game = {
    level,
    month: 1,
    gold: 0,
    bought: 0,
    nextId: startDice,
    dice: Array.from({ length: startDice }, (_, id) => ({ id, kind: 'plain', face: 1, slot: null })),
    enemy: { west: [], centre: [], east: [] },
    fronts: { west: freshFront(), centre: freshFront(), east: freshFront() },
    paid: [],
    result: null,
  };
  rollMonth(g, rng);
  return g;
}

/** Puts a die on a slot, or back in the tray. The economy takes one die; a second swaps it. */
export function place(g: Game, dieId: number, slot: SlotId | null): Game {
  if (slot && slot !== 'economy' && done(g.fronts[slot])) return g;
  return {
    ...g,
    dice: g.dice.map((d) => {
      if (d.id === dieId) return { ...d, slot };
      return slot === 'economy' && d.slot === 'economy' ? { ...d, slot: null } : d;
    }),
  };
}

export const canBuy = (g: Game) => g.gold >= price(g) && g.dice.length < MAX_DICE;

/** A bought die is rolled at once and can be used the same month. */
export function buy(g: Game, rng: Rng = Math.random): Game {
  if (!canBuy(g)) return g;
  return {
    ...g,
    gold: g.gold - price(g),
    bought: g.bought + 1,
    nextId: g.nextId + 1,
    dice: [...g.dice, { id: g.nextId, kind: 'plain', face: roll(rng), slot: null }],
  };
}

export function reroll(g: Game, dieId: number, rng: Rng = Math.random): Game {
  if (g.gold < REROLL_COST) return g;
  return {
    ...g,
    gold: g.gold - REROLL_COST,
    dice: g.dice.map((d) => (d.id === dieId ? { ...d, face: roll(rng) } : d)),
  };
}

export interface Report {
  income: number;
  fronts: Record<FrontId, Outcome>;
  taken: string[];
  lost: string[];
}

/** Settles the month and, unless the game is over, rolls the next one. */
export function endMonth(before: Game, rng: Rng = Math.random): { game: Game; report: Report } {
  const fronts = {
    west: outcome(before, 'west'),
    centre: outcome(before, 'centre'),
    east: outcome(before, 'east'),
  };
  const report: Report = { income: mine(before, 'economy'), fronts, taken: [], lost: [] };
  const g = structuredClone(before);
  g.gold += report.income;
  for (const id of FRONT_IDS) {
    const f = g.fronts[id];
    const o = fronts[id];
    if (breaches(before, id)) f.breach = true;
    if (o.type !== 'damage' && !(o.type === 'hold' && f.pos === 0)) f.damage = 0;
    if (o.type === 'advance') f.pos += o.steps;
    if (o.type === 'retreat') f.pos -= o.steps;
    if (o.type === 'progress') f.siege += o.points;
    if (o.type === 'relieved') g.fronts[id] = freshFront(f.taken, f.pos - 1);
    if (o.type === 'progress' && o.falls) {
      const city = lineOf(g, id).cities[f.taken];
      report.taken.push(city.id);
      g.fronts[id] = freshFront(f.taken + 1);
      const { reward } = city;
      if (reward && 'die' in reward) g.dice.push({ id: g.nextId++, kind: reward.die, face: 1, slot: null, from: city.id });
      if (reward && 'gold' in reward && !g.paid.includes(city.id)) {
        g.gold += reward.gold;
        g.paid.push(city.id);
      }
    }
    if (o.type === 'damage') {
      f.damage += o.points;
      if (o.falls && f.taken === 0) g.result = 'lost-home';
      else if (o.falls) {
        const city = lineOf(g, id).cities[f.taken - 1];
        report.lost.push(city.id);
        g.dice = g.dice.filter((d) => d.from !== city.id);
        g.fronts[id] = freshFront(f.taken - 1, city.road - 1);
      }
    }
  }
  const { prize, months } = LEVELS[g.level];
  if (prize ? report.taken.includes(prize) : FRONT_IDS.every((id) => done(g.fronts[id]))) g.result = 'won';
  else if (!g.result && g.month >= months) g.result = 'lost-time';
  if (!g.result) {
    g.month += 1;
    rollMonth(g, rng);
  }
  return { game: g, report };
}
