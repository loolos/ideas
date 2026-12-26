/**
 * Rules of the second level, Covadonga to Gijón, without any UI. The player has fewer dice
 * than the enemy but knows the mountains. The west road narrows towards Covadonga: the deeper
 * the enemy comes, the fewer dice either side can bring and the more points the ground gives
 * the player, and a clear win in the gorge costs the enemy a die for good. The south road is
 * held by a walled town. New enemy dice arrive after a while, so there are only a few months
 * to break out and take Gijón.
 */
export type RoadId = 'west' | 'south';
export type SlotId = RoadId | 'economy';
export const ROADS: RoadId[] = ['west', 'south'];

export interface Die {
  id: number;
  face: number;
  slot: SlotId | null;
  /** Upgraded: worth more beside a die with the same number. */
  bond?: boolean;
}

/** The player's dice at the start and at most. */
export const DICE = { first: 3, most: 6 };
/** The enemy's dice at the start; it never has more. */
export const FOES = 5;
/** Months until a lost enemy die is replaced. */
export const RELIEF = 4;
export const DIE_PRICE = { first: 6, step: 4 };
export const BOND_PRICE = 6;
/** What an upgraded die adds when it matches the other die on its road. */
export const BOND = 2;

export type Ground = 'gorge' | 'slope' | 'plain';
/** Steps of the west road from Covadonga, at 0, to Gijón. */
export const ROAD = 12;
/** Points the ground gives the player. */
export const BONUS: Record<Ground, number> = { gorge: 3, slope: 1, plain: 0 };
/** Dice that fit there, for either side. */
export const WIDTH: Record<Ground, number> = { gorge: 1, slope: 2, plain: 3 };
export const groundAt = (step: number): Ground => (step <= 3 ? 'gorge' : step <= 6 ? 'slope' : 'plain');
/** Where the two armies stand at first. */
const START = 7;
/** Winning by this much in the gorge is an ambush. */
export const AMBUSH = 3;

export const TOWN = { wall: 3, need: 10 };
export const CAVE = { need: 10 };
export const GIJON = { wall: 3, need: 10 };
/** Gold a month for the siege of Gijón. */
export const SUPPLY = 1;
/** Win by these months for three and for two stars. */
export const STARS = [14, 22] as const;

export interface Game {
  month: number;
  gold: number;
  nextId: number;
  dice: Die[];
  enemy: Record<RoadId, number[]>;
  foes: number;
  /** Months until the next enemy die arrives; null while none is missing. */
  relief: number | null;
  /** How far the enemy on the west road is from Covadonga. */
  west: number;
  /** Siege points against Gijón. */
  siege: number;
  /** The enemy's siege points against the town on the south road, and whether it still stands. */
  town: number;
  townStands: boolean;
  /** The enemy's siege points against Covadonga, from either road. */
  cave: number;
  result: 'won' | 'lost' | null;
}

export type Outcome =
  | { type: 'advance'; steps: number; kill: boolean; arrives: boolean }
  | { type: 'retreat'; steps: number }
  | { type: 'hold' }
  /** The player besieges Gijón. */
  | { type: 'siege'; points: number; falls: boolean }
  | { type: 'unpaid'; steps: number }
  /** The enemy besieges the town or Covadonga. */
  | { type: 'besieged'; what: 'town' | 'cave'; points: number; falls: boolean }
  /** The town drives the enemy off: its points are gone. */
  | { type: 'relieved' };

export interface Report {
  roads: Record<RoadId, Outcome>;
  /** The game as the month left it, before new dice are rolled. */
  after: Game;
  /** A new enemy die has arrived. */
  relief: boolean;
}

/** Dice that fit in a place, for either side. The treasury takes one. */
export const room = (g: Game, slot: SlotId) => (slot === 'economy' ? 1 : slot === 'south' ? 2 : WIDTH[groundAt(g.west)]);

type Rng = () => number;
const roll = (rng: Rng) => 1 + Math.floor(rng() * 6);
const sum = (faces: number[]) => faces.reduce((a, b) => a + b, 0);

export const inSlot = (g: Game, slot: SlotId | null) => g.dice.filter((d) => d.slot === slot);
/** Whether an upgraded die lies beside another one with the same number. */
export const matches = (g: Game, d: Die) => !!d.bond && d.slot !== null && g.dice.some((o) => o !== d && o.slot === d.slot && o.face === d.face);
/** What the matching upgraded dice on a place add. */
export const bonded = (g: Game, slot: SlotId) => BOND * inSlot(g, slot).filter((d) => matches(g, d)).length;
export const besieging = (g: Game) => g.west >= ROAD;
/** Points the ground or the wall gives the player on a road. */
export const ground = (g: Game, id: RoadId) => (id === 'south' ? (g.townStands ? TOWN.wall : 0) : besieging(g) ? 0 : BONUS[groundAt(g.west)]);
export const dicePoints = (g: Game, slot: SlotId) => sum(inSlot(g, slot).map((d) => d.face)) + bonded(g, slot);
export const mine = (g: Game, id: RoadId) => dicePoints(g, id) + ground(g, id);
export const theirs = (g: Game, id: RoadId) => sum(g.enemy[id]) + (id === 'west' && besieging(g) ? GIJON.wall : 0);
export const supplies = (g: Game) => (besieging(g) ? SUPPLY : 0);

/** What happens on a road if the month ends with the dice as they lie now. */
export function outcome(g: Game, id: RoadId): Outcome {
  const diff = mine(g, id) - theirs(g, id);
  if (id === 'south') {
    const what = g.townStands ? 'town' : 'cave';
    if (diff < 0) return { type: 'besieged', what, points: -diff, falls: g[what] - diff >= (what === 'town' ? TOWN : CAVE).need };
    return diff > 0 && g.townStands && g.town > 0 ? { type: 'relieved' } : { type: 'hold' };
  }
  if (besieging(g)) {
    const steps = Math.max(0, -diff);
    if (g.gold + dicePoints(g, 'economy') < SUPPLY) return { type: 'unpaid', steps };
    if (diff > 0) return { type: 'siege', points: diff, falls: g.siege + diff >= GIJON.need };
    return steps ? { type: 'retreat', steps } : { type: 'hold' };
  }
  // An army only gains ground where it has dice; the mountains alone just hold.
  if (diff > 0 && inSlot(g, 'west').length) {
    const kill = groundAt(g.west) === 'gorge' && diff >= AMBUSH && g.enemy.west.length > 0;
    return { type: 'advance', steps: Math.min(diff, ROAD - g.west), kill, arrives: g.west + diff >= ROAD };
  }
  if (diff >= 0) return { type: 'hold' };
  if (g.west === 0) return { type: 'besieged', what: 'cave', points: -diff, falls: g.cave - diff >= CAVE.need };
  return { type: 'retreat', steps: Math.min(-diff, g.west) };
}

function rollMonth(g: Game, rng: Rng) {
  for (const d of g.dice) {
    d.face = roll(rng);
    d.slot = null;
  }
  g.enemy = { west: [], south: [] };
  for (let i = 0; i < g.foes; i++) {
    // One on each road first, then wherever there is room.
    const free = ROADS.filter((id) => g.enemy[id].length < (i < 2 ? 1 : room(g, id)));
    if (free.length) g.enemy[free[Math.floor(rng() * free.length)]].push(roll(rng));
  }
}

export function newGame(rng: Rng = Math.random): Game {
  const g: Game = {
    month: 1,
    gold: 0,
    nextId: DICE.first,
    dice: Array.from({ length: DICE.first }, (_, id) => ({ id, face: 1, slot: null })),
    enemy: { west: [], south: [] },
    foes: FOES,
    relief: null,
    west: START,
    siege: 0,
    town: 0,
    townStands: true,
    cave: 0,
    result: null,
  };
  rollMonth(g, rng);
  return g;
}

export const hasRoom = (g: Game, slot: SlotId) => inSlot(g, slot).length < room(g, slot);
/** Whether a die in the tray can still go somewhere without a swap. */
export const canPlace = (g: Game) => inSlot(g, null).length > 0 && (['west', 'south', 'economy'] as const).some((slot) => hasRoom(g, slot));

/** Puts a die on a place or back in the tray. On a full place it changes places with the die it was dropped `onto`, or the lowest one. */
export function place(g: Game, dieId: number, slot: SlotId | null, onto?: number): Game {
  const die = g.dice.find((d) => d.id === dieId);
  if (!die || die.slot === slot) return g;
  let out: Die | undefined;
  if (slot && !hasRoom(g, slot)) {
    const there = inSlot(g, slot);
    out = there.find((d) => d.id === onto) ?? there.reduce((a, b) => (b.face < a.face ? b : a));
  }
  return { ...g, dice: g.dice.map((d) => (d === die ? { ...d, slot } : d === out ? { ...d, slot: die.slot } : d)) };
}

export const price = (g: Game) => DIE_PRICE.first + DIE_PRICE.step * (g.dice.length - DICE.first);
export const isFull = (g: Game) => g.dice.length >= DICE.most;
export const canBuy = (g: Game) => !isFull(g) && g.gold >= price(g);
export const canBond = (g: Game) => g.gold >= BOND_PRICE && g.dice.some((d) => !d.bond);

/** A bought die is rolled at once and can be used the same month. */
export function buy(g: Game, rng: Rng = Math.random): Game {
  if (!canBuy(g)) return g;
  return { ...g, gold: g.gold - price(g), nextId: g.nextId + 1, dice: [...g.dice, { id: g.nextId, face: roll(rng), slot: null }] };
}

export function bond(g: Game, dieId: number): Game {
  const die = g.dice.find((d) => d.id === dieId);
  if (!die || die.bond || g.gold < BOND_PRICE) return g;
  return { ...g, gold: g.gold - BOND_PRICE, dice: g.dice.map((d) => (d === die ? { ...d, bond: true } : d)) };
}

/** Settles the month and, unless the game is over, rolls the next one. */
export function endMonth(before: Game, rng: Rng = Math.random): { game: Game; report: Report } {
  const g = structuredClone(before);
  const roads = { west: outcome(before, 'west'), south: outcome(before, 'south') };
  g.gold = Math.max(0, g.gold + dicePoints(before, 'economy') - supplies(before));
  for (const id of ROADS) {
    const o = roads[id];
    if (o.type === 'advance') {
      g.west += o.steps;
      if (g.townStands) g.cave = 0;
      if (o.kill) g.foes -= 1;
    }
    if (o.type === 'retreat') g.west -= o.steps;
    if (o.type === 'relieved') g.town = 0;
    if (o.type === 'unpaid') {
      g.west -= o.steps;
      g.siege = 0;
    }
    if (o.type === 'siege') g.siege += o.points;
    if (o.type === 'besieged') {
      g[o.what] += o.points;
      if (o.falls && o.what === 'town') g.townStands = false;
    }
    if (o.type === 'siege' && o.falls) g.result = 'won';
  }
  // Losing Covadonga is the end, even in the month Gijón falls.
  if (g.cave >= CAVE.need) g.result = 'lost';
  let relief = false;
  if (g.foes >= FOES) g.relief = null;
  else if (g.relief === null) g.relief = RELIEF;
  else if (--g.relief === 0) {
    g.foes += 1;
    relief = true;
    g.relief = g.foes < FOES ? RELIEF : null;
  }
  const report: Report = { roads, after: structuredClone(g), relief };
  if (!g.result) {
    g.month += 1;
    rollMonth(g, rng);
  }
  return { game: g, report };
}
