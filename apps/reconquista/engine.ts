/**
 * Rules of the dice game, without any UI. One turn is a month: both sides roll, the enemy
 * places its dice first and in the open, then the player places theirs and the month is
 * settled. The difference counts: that many steps forward, or siege points before a city, or
 * that many steps back, or, for an army still in the city it has just taken, points of an enemy
 * siege that can take the city back. A siege also eats a little gold. That is all, on purpose.
 */
import { CITIES, FRONTS, STAGE_FRONTS, type City, type FrontId, type StageId } from './campaign';

export type SlotId = FrontId | 'economy';

export interface Die {
  id: number;
  face: number;
  slot: SlotId | null;
}

export const MONTHS = 36;
/** Dice that fit on a front, for either side. */
export const FRONT_ROOM = 2;
/** The player's first dice and gold (in the campaign: for those who skip the lesson), and how many dice they can have before the shop closes. */
const DICE: Record<StageId, { mine: number; most: number; gold: number }> = {
  landing: { mine: 3, most: 4, gold: 0 },
  conquest: { mine: 4, most: 10, gold: 4 },
};
/** The first roll of the lesson is fixed: one die is just enough, the others are to spare. */
const FIRST_ROLL = { mine: [5, 2, 3], foe: [4] };
export const REWARD_GOLD = 12;
/** The first die costs `first`, each one after it `step` more. */
export const DIE_PRICE = { first: 6, step: 4 };
/** What it costs to open the first, second and third front of the campaign. */
export const OPEN_COST = [0, 6, 9];
/** The lesson has no time limit, so the gold taken along from it has one. */
const MOST_GOLD_LANDED = 10;
/** Supplies: every siege costs this much a month, whether or not it has dice. */
export const SUPPLY = 1;
/** Win by these months for three and for two stars. */
export const STARS = [19, 25] as const;

export interface Front {
  /** Cities taken on this front. */
  taken: number;
  /** Steps gained towards the next city; at its `road` the city is under siege. */
  pos: number;
  /** Siege points collected. A lost month takes away as many as it was lost by; what is left over pushes the army back. All are gone when supplies run out. */
  siege: number;
  /** Points of the enemy's siege of the last city taken, while the army is still there. It takes as many as the player needed, and a month the player wins takes points away in the same way. */
  threat?: number;
}

export interface Game {
  stage: StageId;
  month: number;
  gold: number;
  bought: number;
  nextId: number;
  dice: Die[];
  enemy: Record<FrontId, number[]>;
  /** Enemy dice without a square this month. Missing in older saved games. */
  bench?: number[];
  fronts: Record<FrontId, Front>;
  /** The fronts opened so far, finished ones included. */
  open: FrontId[];
  /** Cities whose prize has been paid; taking one again pays nothing. Missing in older saved games. */
  prizes?: string[];
  result: 'won' | 'lost' | null;
}

export type Outcome =
  | { type: 'advance'; steps: number; arrives: boolean }
  | { type: 'retreat'; steps: number }
  | { type: 'hold' }
  | { type: 'siege'; points: number; falls: boolean }
  /** The enemy besieges the city taken last. */
  | { type: 'besieged'; points: number; falls: boolean }
  /** A siege loses points because its defender won the month. `foe`: it is the enemy's siege. */
  | { type: 'ease'; points: number; foe: boolean }
  /** No gold for the supplies of this siege: it stops and its points are gone. */
  | { type: 'unpaid'; steps: number }
  /** Finished, or not open yet. */
  | { type: 'done' };

type Rng = () => number;
const roll = (rng: Rng) => 1 + Math.floor(rng() * 6);
const sum = (faces: number[]) => faces.reduce((a, b) => a + b, 0);

export const frontIds = (g: Game) => STAGE_FRONTS[g.stage];
export const target = (g: Game, id: FrontId): City | null => FRONTS[id].cities[g.fronts[id].taken] ?? null;
export const done = (g: Game, id: FrontId) => target(g, id) === null;
/** Open and not finished: there is fighting on it. */
export const isActive = (g: Game, id: FrontId) => g.open.includes(id) && !done(g, id);
export const inSiege = (g: Game, id: FrontId) => {
  const city = target(g, id);
  return city !== null && g.fronts[id].pos >= city.road;
};
/** The city the army is still in: taken, and not a step beyond it. The enemy can besiege it. The main city is safe. */
export const exposed = (g: Game, id: FrontId): City | null => (isActive(g, id) && g.fronts[id].pos === 0 && FRONTS[id].cities[g.fronts[id].taken - 1]) || null;
/** What a city still gives: dice and coins only the first time, a treasury square every time. */
export const prize = (g: Game, city: City): City['reward'] => (city.reward !== 'purse' && g.prizes?.includes(city.id) ? 'none' : city.reward);
export const citiesTaken = (g: Game) => sum(frontIds(g).map((id) => g.fronts[id].taken));
export const price = (g: Game) => DIE_PRICE.first + DIE_PRICE.step * g.bought;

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
  if (!city || !isActive(g, id)) return { type: 'done' };
  const diff = mine(g, id) - theirs(g, id);
  /** An army never goes back beyond the city it came from, nor forward past the next one. */
  const back = Math.min(f.pos, Math.max(0, -diff));
  const held = exposed(g, id);
  if (inSiege(g, id) && !isPaid(g, id)) return { type: 'unpaid', steps: back };
  // Whoever is besieged first has to work off the siege points.
  if (diff < 0 && inSiege(g, id) && f.siege > 0) {
    return -diff <= f.siege ? { type: 'ease', points: -diff, foe: false } : { type: 'retreat', steps: Math.min(f.pos, -diff - f.siege) };
  }
  if (diff > 0) {
    const threat = (held && f.threat) || 0;
    if (threat > 0 && diff <= threat) return { type: 'ease', points: diff, foe: true };
    const steps = diff - threat;
    return inSiege(g, id)
      ? { type: 'siege', points: diff, falls: f.siege + diff >= city.need }
      : { type: 'advance', steps: Math.min(steps, city.road - f.pos), arrives: f.pos + steps >= city.road };
  }
  if (diff < 0 && held) return { type: 'besieged', points: -diff, falls: (f.threat ?? 0) - diff >= held.need };
  return back > 0 ? { type: 'retreat', steps: back } : { type: 'hold' };
}

function rollMonth(g: Game, rng: Rng) {
  for (const d of g.dice) {
    d.face = roll(rng);
    d.slot = null;
  }
  g.enemy = { strait: [], west: [], centre: [], east: [] };
  g.bench = [];
  if (g.stage === 'landing' && g.month === 1) {
    g.dice.forEach((d, i) => (d.face = FIRST_ROLL.mine[i]));
    g.enemy.strait = [...FIRST_ROLL.foe];
    return;
  }
  // One die for every front opened so far and, in the campaign, one more: 2, 3 or 4 in all.
  // Finished fronts still count, so the others get their dice, as far as there are squares.
  // Dice beyond that stay beside, whatever they show: sending the best ones makes the last front too hard.
  const open = frontIds(g).filter((id) => isActive(g, id));
  const more = g.stage === 'conquest' ? 1 : 0;
  if (!g.open.length) return;
  const faces = Array.from({ length: g.open.length + more }, () => roll(rng));
  g.bench = faces.splice(open.length * FRONT_ROOM);
  faces.forEach((face, i) => {
    const free = open.filter((id) => g.enemy[id].length < (i < open.length ? 1 : FRONT_ROOM));
    g.enemy[free[Math.floor(rng() * free.length)]].push(face);
  });
}

/** `landed` is the finished lesson: its dice and gold come along. */
export function newGame(stage: StageId, rng: Rng = Math.random, landed?: Game): Game {
  const count = landed?.dice.length ?? DICE[stage].mine;
  const g: Game = {
    stage,
    month: 1,
    gold: landed ? Math.min(landed.gold, MOST_GOLD_LANDED) : DICE[stage].gold,
    // The price of the next die goes on from the dice there are.
    bought: count - DICE.landing.mine,
    nextId: count,
    dice: Array.from({ length: count }, (_, id) => ({ id, face: 1, slot: null })),
    enemy: { strait: [], west: [], centre: [], east: [] },
    fronts: {
      strait: { taken: 0, pos: 0, siege: 0 },
      west: { taken: 0, pos: 0, siege: 0 },
      centre: { taken: 0, pos: 0, siege: 0 },
      east: { taken: 0, pos: 0, siege: 0 },
    },
    open: stage === 'landing' ? ['strait'] : [],
    result: null,
  };
  rollMonth(g, rng);
  return g;
}

/** How many dice fit on a place. The treasury starts with one square; some cities add another. */
export function room(g: Game, slot: SlotId): number {
  if (slot !== 'economy') return isActive(g, slot) ? FRONT_ROOM : 0;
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
  if (!die || die.slot === slot || (slot && room(g, slot) === 0)) return g;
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

export const openCost = (g: Game) => OPEN_COST[g.open.length] ?? 0;
export const canOpen = (g: Game, id: FrontId) => !g.open.includes(id) && g.gold >= openCost(g);

/** Opens a front. The enemy is there at once, with two dice on the first and one on the others, plus those that had no square, and the player can fight for it the same month. */
export function openFront(g: Game, id: FrontId, rng: Rng = Math.random): Game {
  if (!canOpen(g, id)) return g;
  const all = [roll(rng), ...(g.open.length === 0 ? [roll(rng)] : (g.bench ?? []))].sort((a, b) => b - a);
  const foe = all.slice(0, FRONT_ROOM);
  return { ...g, bench: all.slice(FRONT_ROOM), gold: g.gold - openCost(g), open: [...g.open, id], enemy: { ...g.enemy, [id]: foe } };
}

export interface Report {
  fronts: Partial<Record<FrontId, Outcome>>;
  /** The fronts as the month left them. */
  after: Partial<Record<FrontId, Front>>;
  /** The gold once income and supplies are settled, before any prize. */
  gold: number;
  /** Cities taken this month. */
  taken: City[];
  /** Cities lost this month. */
  lost: City[];
}

/** Settles the month and, unless the game is over, rolls the next one. */
export function endMonth(before: Game, rng: Rng = Math.random): { game: Game; report: Report } {
  const report: Report = { fronts: {}, after: {}, gold: 0, taken: [], lost: [] };
  const g = structuredClone(before);
  const prizes = (g.prizes ??= frontIds(g).flatMap((id) => FRONTS[id].cities.slice(0, g.fronts[id].taken)).map((c) => c.id));
  g.gold = Math.max(0, g.gold + mine(before, 'economy') - supplies(before));
  report.gold = g.gold;
  for (const id of frontIds(before)) {
    const f = g.fronts[id];
    const o = outcome(before, id);
    report.fronts[id] = o;
    if (o.type === 'advance') {
      f.pos += o.steps;
      f.threat = 0;
    }
    if (o.type === 'besieged') {
      f.threat = (f.threat ?? 0) + o.points;
      if (o.falls) {
        report.lost.push(exposed(before, id)!);
        // The army is driven out by as many steps as it was beaten by.
        g.fronts[id] = { taken: f.taken - 1, pos: Math.max(0, FRONTS[id].cities[f.taken - 1].road - o.points), siege: 0 };
      }
    }
    if (o.type === 'ease' && o.foe) f.threat = (f.threat ?? 0) - o.points;
    if (o.type === 'ease' && !o.foe) f.siege -= o.points;
    if (o.type === 'retreat' || o.type === 'unpaid') {
      f.pos -= o.steps;
      f.siege = 0;
    }
    if (o.type === 'siege') f.siege += o.points;
    if (o.type === 'siege' && o.falls) {
      const city = target(before, id)!;
      const reward = prize(g, city);
      report.taken.push({ ...city, reward });
      g.fronts[id] = { taken: f.taken + 1, pos: 0, siege: 0 };
      if (!prizes.includes(city.id)) prizes.push(city.id);
      if (reward === 'die') g.dice.push({ id: g.nextId++, face: 1, slot: null });
      if (reward === 'gold') g.gold += REWARD_GOLD;
    }
    report.after[id] = { ...g.fronts[id] };
  }
  // The lesson has no time limit and leads straight into the campaign.
  if (g.stage === 'landing' && done(g, 'strait')) return { game: newGame('conquest', rng, g), report };
  if (citiesTaken(g) === CITIES[g.stage].length) g.result = 'won';
  else if (g.stage === 'conquest' && g.month >= MONTHS) g.result = 'lost';
  if (!g.result) {
    g.month += 1;
    rollMonth(g, rng);
  }
  return { game: g, report };
}

/** Fits a game from before roads had their own lengths, when each was two steps long. */
export function stretch(old: Game): Game {
  const g = structuredClone(old);
  for (const id of frontIds(g)) g.fronts[id].pos = Math.round((g.fronts[id].pos / 2) * (target(g, id)?.road ?? 0));
  return g;
}
