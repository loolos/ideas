/**
 * Rules of the second level, Covadonga to Gijón, without any UI. The player has fewer dice
 * than the enemy but knows the mountains. The west road narrows towards Covadonga: the deeper
 * the enemy comes, the fewer dice either side can bring and the more points the ground gives
 * the player, and a clear win in the gorge costs the enemy a die for good. The south road runs
 * between the player's walled town and Amaya, where the enemy's new dice come from. Taking
 * Gijón wins the level; taking Amaya first ends the reinforcements and the war in the south.
 */
export type RoadId = 'west' | 'south';
export type SlotId = RoadId | 'economy';
export const ROADS: RoadId[] = ['west', 'south'];

export type Upgrade = 'bond' | 'hill';

export interface Die {
  id: number;
  face: number;
  slot: SlotId | null;
  /** Upgraded: worth more beside a die with the same number. */
  bond?: boolean;
  /** Upgraded: worth more on the narrow stretches of the west road. A die takes one upgrade only. */
  hill?: boolean;
}

/** The player's dice at the start, on normal and on hard, and at most. */
export const DICE = { normal: 3, hard: 2, most: 6 };
/** The enemy's dice at the start and at most. */
export const FOES = { first: 5, most: 7 };
/** Months between two new enemy dice. */
export const RELIEF = 7;
/** Gold at the start of a hard game; a normal one starts with none. */
export const HARD_GOLD = 2;
/** The first die bought and what each one after it costs more, the same on normal and on hard. */
export const DIE_PRICE = { first: 6, step: 4 };
/** For either upgrade. */
export const UPGRADE_PRICE = 6;
/** What an upgraded die adds when it matches the other die on its road. */
export const BOND = 2;
/** What a mountain die adds in the gorge and on the slope. */
export const HILL = 2;

export type Ground = 'gorge' | 'slope' | 'plain';
/** Steps of the west road from Covadonga, at 0, to Gijón. */
export const ROAD = 18;
/** The last steps of the gorge and of the slope. */
export const GORGE = 5;
export const SLOPE = 10;
/** Points the ground gives the player. */
export const BONUS: Record<Ground, number> = { gorge: 1, slope: 0, plain: 0 };
/** Dice that fit there, for either side. */
export const WIDTH: Record<Ground, number> = { gorge: 1, slope: 2, plain: 3 };
export const groundAt = (step: number): Ground => (step <= GORGE ? 'gorge' : step <= SLOPE ? 'slope' : 'plain');
/** Where the two armies stand at first. */
const START = { west: 11, south: 6 };
/** Steps of the south road from the town, at 0, to Amaya. */
export const SOUTH = 12;
/**
 * Winning by this much is an ambush: the loser, whichever side it is, has a die less for good.
 */
export const AMBUSH: Record<Ground, number> = { gorge: 3, slope: 5, plain: Infinity };

export const TOWN = { wall: 3, need: 10 };
export const CAVE = { need: 10 };
/** Up on the wall of Gijón the enemy has room for more dice than the player has below it. */
export const GARRISON = 5;
export const GIJON = { wall: 2, need: 15 };
/** Taking it brings gold, besides ending the reinforcements. */
export const AMAYA = { wall: 3, need: 10, gold: 15 };
/** Gold a month for each siege. */
export const SUPPLY = 1;
/** The last month to take Gijón. */
export const MONTHS = 36;
/** Win by these months for three and for two stars. */
export const STARS = [20, 28] as const;

export interface Game {
  /** On hard the player starts with one die less. */
  hard?: boolean;
  month: number;
  gold: number;
  nextId: number;
  dice: Die[];
  enemy: Record<RoadId, number[]>;
  /** Enemy dice without room on a road this month. Missing in older saved games. */
  bench?: number[];
  foes: number;
  /** Months until the next enemy die arrives; null while there is room for no more. */
  relief: number | null;
  /** How far the enemy on the west road is from Covadonga. */
  west: number;
  /** Siege points against Gijón. */
  siege: number;
  /** Months the garrison of Gijón has won since the player was last told what to do about it. */
  stuck?: number;
  /** How far the enemy on the south road is from the town, and siege points against Amaya. */
  south: number;
  amaya: number;
  amayaTaken: boolean;
  /** The enemy's siege points against the town. Once it has fallen, the player's wins count them down again until it is back. */
  town: number;
  townStands: boolean;
  /** The enemy's siege points against Covadonga, from either road. */
  cave: number;
  result: 'won' | 'lost' | null;
}

export type Outcome =
  | { type: 'advance'; steps: number; kill: boolean; arrives: boolean }
  /** `loses`: the die the player loses for good, beaten badly in the gorge or on the slope. */
  | { type: 'retreat'; steps: number; loses?: number }
  | { type: 'hold' }
  /** The player besieges Gijón or Amaya. */
  | { type: 'siege'; points: number; falls: boolean; gold: number }
  | { type: 'unpaid'; steps: number }
  /** The enemy besieges the town or Covadonga. */
  | { type: 'besieged'; what: 'town' | 'cave'; points: number; falls: boolean; loses?: number }
  /** A siege loses points because its defender won the month. `foe`: it is the enemy's siege. */
  | { type: 'ease'; points: number; foe: boolean }
  /** The player wins the lost town back, bit by bit. */
  | { type: 'regain'; points: number; done: boolean }
  /** Nothing is left to fight for on this road. */
  | { type: 'done' };

export interface Report {
  roads: Record<RoadId, Outcome>;
  /** The game as the month left it, before new dice are rolled. */
  after: Game;
  /** A new enemy die has arrived. */
  relief: boolean;
}

/** Dice that fit in a place, for the player and, but for the wall of Gijón, the enemy. The treasury takes one. */
export const room = (g: Game, slot: SlotId) => (slot === 'economy' ? 1 : slot === 'south' ? (g.amayaTaken ? 0 : 2) : WIDTH[groundAt(g.west)]);

/** Enemy dice that fit on a road. */
export const foeRoom = (g: Game, id: RoadId) => (id === 'west' && besieging(g, id) ? GARRISON : room(g, id));

type Rng = () => number;
const roll = (rng: Rng) => 1 + Math.floor(rng() * 6);
const sum = (faces: number[]) => faces.reduce((a, b) => a + b, 0);

export const inSlot = (g: Game, slot: SlotId | null) => g.dice.filter((d) => d.slot === slot);
/** Whether an upgraded die lies beside another one with the same number. */
export const matches = (g: Game, d: Die) => !!d.bond && d.slot !== null && g.dice.some((o) => o !== d && o.slot === d.slot && o.face === d.face);
/** What the upgrade of a die adds where it lies. */
export const extra = (g: Game, d: Die) => (matches(g, d) ? BOND : d.hill && d.slot === 'west' && groundAt(g.west) !== 'plain' ? HILL : 0);
/** Whether the player's army stands before the enemy city of a road. */
export const besieging = (g: Game, id: RoadId) => (id === 'west' ? g.west >= ROAD : g.townStands && !g.amayaTaken && g.south >= SOUTH);
/** Whether the enemy stands before the town. */
export const atTown = (g: Game) => g.townStands && g.south === 0;
/** Points the ground or the wall gives the player on a road. */
export const ground = (g: Game, id: RoadId) => (id === 'south' ? (atTown(g) ? TOWN.wall : 0) : besieging(g, 'west') ? 0 : BONUS[groundAt(g.west)]);
export const dicePoints = (g: Game, slot: SlotId) => sum(inSlot(g, slot).map((d) => d.face + extra(g, d)));
export const mine = (g: Game, id: RoadId) => dicePoints(g, id) + ground(g, id);
/** The wall of the enemy city on a road. */
export const wall = (id: RoadId) => (id === 'west' ? GIJON : AMAYA).wall;
export const theirs = (g: Game, id: RoadId) => sum(g.enemy[id]) + (besieging(g, id) ? wall(id) : 0);
export const supplies = (g: Game) => SUPPLY * ROADS.filter((id) => besieging(g, id)).length;
/** Whether there is gold for a siege. When it is only enough for one, Gijón comes first. */
const paid = (g: Game, id: RoadId) => g.gold + dicePoints(g, 'economy') >= (id === 'west' ? SUPPLY : supplies(g));

/** The die that is lost when the enemy wins the gorge or the slope by enough: the lowest that fought there, or the lowest if nobody did. The last die stays. */
function loss(g: Game, id: RoadId, diff: number): number | undefined {
  if (id !== 'west' || diff > -AMBUSH[groundAt(g.west)] || g.dice.length < 2) return undefined;
  const there = inSlot(g, 'west');
  return (there.length ? there : g.dice).reduce((a, b) => (b.face < a.face ? b : a)).id;
}

/** What happens on a road if the month ends with the dice as they lie now. */
export function outcome(g: Game, id: RoadId): Outcome {
  if (id === 'south' && g.amayaTaken) return { type: 'done' };
  const diff = mine(g, id) - theirs(g, id);
  const pos = g[id];
  if (id === 'south' && !g.townStands) {
    if (diff < 0) return { type: 'besieged', what: 'cave', points: -diff, falls: g.cave - diff >= CAVE.need };
    if (diff === 0 || !inSlot(g, id).length) return { type: 'hold' };
    // First the siege of Covadonga has to go, then the town can be won back.
    const rest = diff - g.cave;
    return rest > 0 ? { type: 'regain', points: rest, done: rest >= g.town } : { type: 'ease', points: diff, foe: true };
  }
  if (besieging(g, id)) {
    const steps = Math.min(Math.max(0, -diff), pos);
    if (!paid(g, id)) return { type: 'unpaid', steps };
    if (diff > 0) {
      const falls = id === 'west' ? g.siege + diff >= GIJON.need : g.amaya + diff >= AMAYA.need;
      return { type: 'siege', points: diff, falls, gold: falls && id === 'south' ? AMAYA.gold : 0 };
    }
    const points = id === 'west' ? g.siege : g.amaya;
    if (diff < 0 && -diff <= points) return { type: 'ease', points: -diff, foe: false };
    return diff < 0 ? { type: 'retreat', steps: Math.min(-diff - points, pos) } : { type: 'hold' };
  }
  // An army only gains ground where it has dice; the mountains or a wall alone just hold.
  if (diff > 0 && inSlot(g, id).length) {
    const end = id === 'west' ? ROAD : SOUTH;
    const kill = id === 'west' && diff >= AMBUSH[groundAt(pos)] && g.enemy.west.length > 0;
    // Whoever is besieged first has to work off the siege points.
    const siege = pos > 0 ? 0 : id === 'south' ? g.town : g.cave;
    if (siege > 0 && diff <= siege && !kill) return { type: 'ease', points: diff, foe: true };
    const steps = Math.max(0, diff - siege);
    return { type: 'advance', steps: Math.min(steps, end - pos), kill, arrives: pos + steps >= end };
  }
  if (diff >= 0) return { type: 'hold' };
  const loses = loss(g, id, diff);
  if (pos > 0) return { type: 'retreat', steps: Math.min(-diff, pos), loses };
  const what = id === 'west' ? 'cave' : 'town';
  return { type: 'besieged', what, points: -diff, falls: g[what] - diff >= (what === 'town' ? TOWN : CAVE).need, loses };
}

function rollMonth(g: Game, rng: Rng) {
  for (const d of g.dice) {
    d.face = roll(rng);
    d.slot = null;
  }
  g.enemy = { west: [], south: [] };
  const open = ROADS.filter((id) => id === 'west' || !g.amayaTaken);
  const bench: number[] = (g.bench = []);
  // The enemy sends its best dice: one to each road first, then wherever there is room. A siege of Gijón calls them all to its wall.
  const alarm = besieging(g, 'west');
  const faces = Array.from({ length: g.foes }, () => roll(rng)).sort((a, b) => b - a);
  faces.forEach((face, i) => {
    const free = open.filter((id) => g.enemy[id].length < (alarm ? (id === 'west' ? foeRoom(g, id) : 0) : i < open.length ? 1 : foeRoom(g, id)));
    if (free.length) g.enemy[free[Math.floor(rng() * free.length)]].push(face);
    else bench.push(face);
  });
}

export function newGame(hard = false, rng: Rng = Math.random): Game {
  const first = hard ? DICE.hard : DICE.normal;
  const g: Game = {
    hard,
    month: 1,
    gold: hard ? HARD_GOLD : 0,
    nextId: first,
    dice: Array.from({ length: first }, (_, id) => ({ id, face: 1, slot: null })),
    enemy: { west: [], south: [] },
    bench: [],
    foes: FOES.first,
    relief: RELIEF,
    west: START.west,
    south: START.south,
    amaya: 0,
    amayaTaken: false,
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
  if (!die || die.slot === slot || (slot && !room(g, slot))) return g;
  let out: Die | undefined;
  if (slot && !hasRoom(g, slot)) {
    const there = inSlot(g, slot);
    out = there.find((d) => d.id === onto) ?? there.reduce((a, b) => (b.face < a.face ? b : a));
  }
  return { ...g, dice: g.dice.map((d) => (d === die ? { ...d, slot } : d === out ? { ...d, slot: die.slot } : d)) };
}

export const price = (g: Game) => DIE_PRICE.first + DIE_PRICE.step * Math.max(0, g.dice.length - (g.hard ? DICE.hard : DICE.normal));
export const isFull = (g: Game) => g.dice.length >= DICE.most;
export const canBuy = (g: Game) => !isFull(g) && g.gold >= price(g);
export const isUpgraded = (d: Die) => !!(d.bond || d.hill);
export const canUpgrade = (g: Game) => g.gold >= UPGRADE_PRICE && !g.dice.every(isUpgraded);

/** A bought die is rolled at once and can be used the same month. */
export function buy(g: Game, rng: Rng = Math.random): Game {
  if (!canBuy(g)) return g;
  return { ...g, gold: g.gold - price(g), nextId: g.nextId + 1, dice: [...g.dice, { id: g.nextId, face: roll(rng), slot: null }] };
}

export function upgrade(g: Game, dieId: number, kind: Upgrade): Game {
  const die = g.dice.find((d) => d.id === dieId);
  if (!die || isUpgraded(die) || g.gold < UPGRADE_PRICE) return g;
  return { ...g, gold: g.gold - UPGRADE_PRICE, dice: g.dice.map((d) => (d === die ? { ...d, [kind]: true } : d)) };
}

/** Whether Gijón has thrown the player back often enough to need the advice to go and ambush. */
export const isStuck = (g: Game) => (g.stuck ?? 0) >= 2;

/** Settles the month and, unless the game is over, rolls the next one. */
export function endMonth(before: Game, rng: Rng = Math.random): { game: Game; report: Report } {
  const g = structuredClone(before);
  if (isStuck(before)) g.stuck = 0;
  const roads = { west: outcome(before, 'west'), south: outcome(before, 'south') };
  g.gold = Math.max(0, g.gold + dicePoints(before, 'economy') - supplies(before));
  for (const id of ROADS) {
    const o = roads[id];
    if (o.type === 'advance') {
      g[id] += o.steps;
      // An ambush that does not free Covadonga still weakens the siege.
      if (before[id] === 0) {
        const what = id === 'south' ? 'town' : 'cave';
        g[what] = Math.max(0, g[what] - (mine(before, id) - theirs(before, id)));
      }
      if (o.kill) g.foes -= 1;
    }
    if ((o.type === 'retreat' || o.type === 'besieged') && o.loses !== undefined) g.dice = g.dice.filter((d) => d.id !== o.loses);
    if (o.type === 'retreat' || o.type === 'unpaid') g[id] -= o.steps;
    // Pushed back or without supplies, an army has to start its siege again.
    if (o.type === 'retreat' || o.type === 'unpaid') g[id === 'west' ? 'siege' : 'amaya'] = 0;
    if (o.type === 'siege') {
      g[id === 'west' ? 'siege' : 'amaya'] += o.points;
      g.gold += o.gold;
      if (o.falls && id === 'west') g.result = 'won';
      if (o.falls && id === 'south') g.amayaTaken = true;
    }
    if (o.type === 'besieged') {
      g[o.what] = Math.min(o.what === 'town' ? TOWN.need : CAVE.need, g[o.what] + o.points);
      if (o.falls && o.what === 'town') g.townStands = false;
    }
    if (o.type === 'ease') {
      const what = o.foe ? (id === 'south' && g.townStands ? 'town' : 'cave') : id === 'west' ? 'siege' : 'amaya';
      g[what] = Math.max(0, g[what] - o.points);
    }
    if (o.type === 'regain') {
      g.town = Math.max(0, g.town - o.points);
      g.cave = 0;
      g.townStands = o.done;
    }
  }
  // Losing Covadonga is the end, even in the month Gijón falls.
  if (g.cave >= CAVE.need || (!g.result && g.month >= MONTHS)) g.result = 'lost';
  if (besieging(before, 'west') && theirs(before, 'west') > mine(before, 'west')) g.stuck = (g.stuck ?? 0) + 1;
  let relief = false;
  // The new dice come by way of Amaya.
  if (g.foes >= FOES.most || g.amayaTaken) g.relief = null;
  else if (g.relief === null) g.relief = RELIEF;
  else if (--g.relief === 0) {
    g.foes += 1;
    relief = true;
    g.relief = g.foes < FOES.most ? RELIEF : null;
  }
  const report: Report = { roads, after: structuredClone(g), relief };
  if (!g.result) {
    g.month += 1;
    rollMonth(g, rng);
  }
  return { game: g, report };
}
