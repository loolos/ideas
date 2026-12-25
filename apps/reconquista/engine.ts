/**
 * Rules of the dice game, without any UI. One turn is a month: both sides roll, the enemy
 * places its dice first and in the open, then the player places theirs and the month is
 * settled. More than the enemy: one step forward, or siege points before a city. Fewer:
 * one step back. A siege also eats a little gold. That is all, on purpose.
 */
import { CITIES, FRONTS, STAGE_FRONTS, type City, type FrontId, type StageId } from './campaign';

export type SlotId = FrontId | 'economy';

export interface Die {
  id: number;
  face: number;
  slot: SlotId | null;
}

export const MONTHS = 24;
/** Dice that fit on a front, for either side. */
export const FRONT_ROOM = 2;
/** The player's dice, how many they can have before the shop closes, the enemy's dice beyond one per open front, and the first gold. */
const DICE: Record<StageId, { mine: number; most: number; foe: number; gold: number }> = {
  landing: { mine: 3, most: 4, foe: 0, gold: 0 },
  conquest: { mine: 5, most: 10, foe: 1, gold: 4 },
};
/** The first roll of the lesson is fixed: one die is just enough, the others are to spare. */
const FIRST_ROLL = { mine: [5, 2, 3], foe: [4] };
export const REWARD_GOLD = 8;
/** Supplies: every siege costs this much a month, whether or not it has dice. */
export const SUPPLY = 1;
/** Win by these months for three and for two stars. */
export const STARS = [13, 17] as const;

export interface Front {
  /** Cities taken on this front. */
  taken: number;
  /** Steps gained towards the next city; at its `road` the city is under siege. */
  pos: number;
  /** Siege points collected. They stay when the army is pushed back, but not when supplies run out. */
  siege: number;
}

export interface Game {
  stage: StageId;
  month: number;
  gold: number;
  bought: number;
  nextId: number;
  dice: Die[];
  enemy: Record<FrontId, number[]>;
  fronts: Record<FrontId, Front>;
  result: 'won' | 'lost' | null;
}

export type Outcome =
  | { type: 'advance'; arrives: boolean }
  | { type: 'retreat' }
  | { type: 'hold' }
  | { type: 'siege'; points: number; falls: boolean }
  /** No gold for the supplies of this siege: it stops and its points are gone. */
  | { type: 'unpaid'; retreats: boolean }
  | { type: 'done' };

type Rng = () => number;
const roll = (rng: Rng) => 1 + Math.floor(rng() * 6);
const sum = (faces: number[]) => faces.reduce((a, b) => a + b, 0);

export const frontIds = (g: Game) => STAGE_FRONTS[g.stage];
export const target = (g: Game, id: FrontId): City | null => FRONTS[id].cities[g.fronts[id].taken] ?? null;
export const done = (g: Game, id: FrontId) => target(g, id) === null;
export const inSiege = (g: Game, id: FrontId) => {
  const city = target(g, id);
  return city !== null && g.fronts[id].pos >= city.road;
};
export const citiesTaken = (g: Game) => sum(frontIds(g).map((id) => g.fronts[id].taken));
export const price = (g: Game) => 6 + 2 * g.bought;

export const inSlot = (g: Game, slot: SlotId | null) => g.dice.filter((d) => d.slot === slot);
export const mine = (g: Game, slot: SlotId) => sum(inSlot(g, slot).map((d) => d.face));
/** Everything the enemy has on a front this month: dice, plus the wall during a siege. */
export const theirs = (g: Game, id: FrontId) => sum(g.enemy[id]) + (inSiege(g, id) ? target(g, id)!.wall : 0);

const sieges = (g: Game) => frontIds(g).filter((id) => inSiege(g, id));
export const supplies = (g: Game) => sieges(g).length * SUPPLY;
/** The gold in hand and this month's income pay for the sieges, the one with most to lose first. */
function isPaid(g: Game, id: FrontId): boolean {
  const points = (f: FrontId) => g.fronts[f].siege + Math.max(0, mine(g, f) - theirs(g, f));
  const order = sieges(g).sort((a, b) => points(b) - points(a));
  return (order.indexOf(id) + 1) * SUPPLY <= g.gold + mine(g, 'economy');
}

/** What happens on a front if the month ends with the dice as they lie now. */
export function outcome(g: Game, id: FrontId): Outcome {
  const f = g.fronts[id];
  const city = target(g, id);
  if (!city) return { type: 'done' };
  const diff = mine(g, id) - theirs(g, id);
  if (inSiege(g, id) && !isPaid(g, id)) return { type: 'unpaid', retreats: diff < 0 };
  if (diff > 0) {
    return inSiege(g, id)
      ? { type: 'siege', points: diff, falls: f.siege + diff >= city.need }
      : { type: 'advance', arrives: f.pos + 1 >= city.road };
  }
  return diff < 0 && f.pos > 0 ? { type: 'retreat' } : { type: 'hold' };
}

function rollMonth(g: Game, rng: Rng) {
  for (const d of g.dice) {
    d.face = roll(rng);
    d.slot = null;
  }
  g.enemy = { strait: [], west: [], centre: [], east: [] };
  if (g.stage === 'landing' && g.month === 1) {
    g.dice.forEach((d, i) => (d.face = FIRST_ROLL.mine[i]));
    g.enemy.strait = [...FIRST_ROLL.foe];
    return;
  }
  // One die to every open front first, the rest wherever there is room.
  const open = frontIds(g).filter((id) => !done(g, id));
  for (let i = 0; i < open.length + DICE[g.stage].foe; i++) {
    const free = open.filter((id) => g.enemy[id].length < (i < open.length ? 1 : FRONT_ROOM));
    if (free.length) g.enemy[free[Math.floor(rng() * free.length)]].push(roll(rng));
  }
}

export function newGame(stage: StageId, rng: Rng = Math.random): Game {
  const count = DICE[stage].mine;
  const g: Game = {
    stage,
    month: 1,
    gold: DICE[stage].gold,
    bought: 0,
    nextId: count,
    dice: Array.from({ length: count }, (_, id) => ({ id, face: 1, slot: null })),
    enemy: { strait: [], west: [], centre: [], east: [] },
    fronts: {
      strait: { taken: 0, pos: 0, siege: 0 },
      west: { taken: 0, pos: 0, siege: 0 },
      centre: { taken: 0, pos: 0, siege: 0 },
      east: { taken: 0, pos: 0, siege: 0 },
    },
    result: null,
  };
  rollMonth(g, rng);
  return g;
}

/** How many dice fit on a place. The treasury starts with one square; some cities add another. */
export function room(g: Game, slot: SlotId): number {
  if (slot !== 'economy') return done(g, slot) ? 0 : FRONT_ROOM;
  return 1 + frontIds(g).flatMap((id) => FRONTS[id].cities.slice(0, g.fronts[id].taken)).filter((c) => c.reward === 'purse').length;
}
/** Whether another die fits there. */
export const hasRoom = (g: Game, slot: SlotId) => inSlot(g, slot).length < room(g, slot);
/** Whether a die in the tray can still go somewhere without a swap. */
export const canPlace = (g: Game) => inSlot(g, null).length > 0 && [...frontIds(g), 'economy' as const].some((slot) => hasRoom(g, slot));

/**
 * Puts a die on a place, or back in the tray. If the place is full, the die changes places
 * with the one it was dropped `onto`, or else with the lowest one there.
 */
export function place(g: Game, dieId: number, slot: SlotId | null, onto?: number): Game {
  const die = g.dice.find((d) => d.id === dieId);
  if (!die || die.slot === slot || (slot && slot !== 'economy' && done(g, slot))) return g;
  let out: Die | undefined;
  if (slot && !hasRoom(g, slot)) {
    const there = inSlot(g, slot);
    out = there.find((d) => d.id === onto) ?? there.reduce((a, b) => (b.face < a.face ? b : a));
  }
  return { ...g, dice: g.dice.map((d) => (d === die ? { ...d, slot } : d === out ? { ...d, slot: die.slot } : d)) };
}

export const isFull = (g: Game) => g.dice.length >= DICE[g.stage].most;
export const canBuy = (g: Game) => g.gold >= price(g) && !isFull(g);

/** A bought die is rolled at once and can be used the same month. */
export function buy(g: Game, rng: Rng = Math.random): Game {
  if (!canBuy(g)) return g;
  return {
    ...g,
    gold: g.gold - price(g),
    bought: g.bought + 1,
    nextId: g.nextId + 1,
    dice: [...g.dice, { id: g.nextId, face: roll(rng), slot: null }],
  };
}

export interface Report {
  fronts: Partial<Record<FrontId, Outcome>>;
  taken: City[];
}

/** Settles the month and, unless the game is over, rolls the next one. */
export function endMonth(before: Game, rng: Rng = Math.random): { game: Game; report: Report } {
  const report: Report = { fronts: {}, taken: [] };
  const g = structuredClone(before);
  g.gold = Math.max(0, g.gold + mine(before, 'economy') - supplies(before));
  for (const id of frontIds(before)) {
    const f = g.fronts[id];
    const o = outcome(before, id);
    report.fronts[id] = o;
    if (o.type === 'advance') f.pos += 1;
    if (o.type === 'retreat' || (o.type === 'unpaid' && o.retreats)) f.pos -= 1;
    if (o.type === 'unpaid') f.siege = 0;
    if (o.type === 'siege') f.siege += o.points;
    if (o.type === 'siege' && o.falls) {
      const city = target(before, id)!;
      report.taken.push(city);
      g.fronts[id] = { taken: f.taken + 1, pos: 0, siege: 0 };
      if (city.reward === 'die') g.dice.push({ id: g.nextId++, face: 1, slot: null });
      if (city.reward === 'gold') g.gold += REWARD_GOLD;
    }
  }
  // The lesson has no time limit and leads straight into the campaign, which always starts the same way.
  if (g.stage === 'landing' && done(g, 'strait')) return { game: newGame('conquest', rng), report };
  if (citiesTaken(g) === CITIES[g.stage].length) g.result = 'won';
  else if (g.stage === 'conquest' && g.month >= MONTHS) g.result = 'lost';
  if (!g.result) {
    g.month += 1;
    rollMonth(g, rng);
  }
  return { game: g, report };
}
