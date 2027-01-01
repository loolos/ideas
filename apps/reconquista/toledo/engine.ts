/**
 * Rules of the fifth level, Toledo from 1079 to 1086, without any UI. First half: the player is
 * Alfonso VI, stronger than any taifa. He takes tribute and marches on cities while a countdown
 * runs; every city taken makes it jump. When it is full the Almoravids land with far more dice
 * than he has and march north on three routes. A city of his on a route has to fall before that
 * army can go on to Toledo. Toledo must be his by then, and hold for five months.
 */
export type CityId = 'toledo' | 'badajoz' | 'cordoba' | 'valencia';
/** Three cities stand in the way of the three armies, one each. */
export type BufferId = Exclude<CityId, 'toledo'>;
export type SlotId = CityId | 'economy';
export const BUFFERS: BufferId[] = ['badajoz', 'cordoba', 'valencia'];
export const CITIES: CityId[] = ['toledo', ...BUFFERS];
export type Place = CityId | 'burgos' | 'leon' | 'algeciras';
/** Where the cities lie, as longitude and latitude. */
export const PLACES: Record<Place, [number, number]> = {
  toledo: [-4.02, 39.86],
  badajoz: [-6.97, 38.88],
  cordoba: [-4.78, 37.88],
  valencia: [-0.38, 39.47],
  burgos: [-3.7, 42.34],
  leon: [-5.57, 42.6],
  algeciras: [-5.45, 36.13],
};

export type Upgrade = 'storm' | 'guard';
export interface Die {
  id: number;
  face: number;
  slot: SlotId | null;
  upgrade?: Upgrade;
  /** How often it was upgraded, 0 for a plain die. */
  level: number;
}

export const DICE = 3;
/** Each level of an upgrade adds this much, where it counts. */
export const UPGRADE = { price: 6, adds: 2, most: { storm: 2, guard: 2 } };
/** Turns a storm die into a guard die of the same level. */
export const REFIT = 3;
/** The dice that can be bought in the whole game. */
export const DIE_PRICES = [8, 12];
/** Dice of the player on the way to a city. */
export const WIDTH = 3;
/** The taifas: their dice, their walls and the siege points that take the city. */
export const TAIFA: Record<CityId, { dice: number; wall: number; need: number }> = {
  toledo: { dice: 2, wall: 5, need: 14 },
  badajoz: { dice: 1, wall: 3, need: 10 },
  cordoba: { dice: 1, wall: 3, need: 10 },
  valencia: { dice: 1, wall: 3, need: 10 },
};
/** What a taifa pays every month it is left in peace. */
export const TRIBUTE = 2;
export const COUNTDOWN = { full: 30, month: 1, city: 8 };
/** The Almoravids: dice when they land, new ones every month, and at most on a route or before a city on it, and before Toledo. */
export const HOST = { first: 15, more: 2, route: 4, toledo: 8 };
/** Cities of the player in the second half: room for dice, the wall, the points that take them. */
export const HOLD: Record<CityId, { room: number; wall: number; need: number }> = {
  toledo: { room: 5, wall: 2, need: 10 },
  badajoz: { room: 3, wall: 0, need: 4 },
  cordoba: { room: 3, wall: 0, need: 4 },
  valencia: { room: 3, wall: 0, need: 4 },
};
/** Toledo has to hold for so many months. */
export const STAND = 5;
/** Siege points against Toledo at the end, at most, for three and for two stars. */
export const STARS = [2, 5] as const;
/** A step of a road is about this many km. */
export const STEP = 60;

/** One of the three armies, on the road from Algeciras by way of a city to Toledo. */
export interface Route {
  dice: number[];
  /** Steps from Algeciras. */
  pos: number;
}

export interface Game {
  phase: 'taifas' | 'host';
  month: number;
  nextId: number;
  dice: Die[];
  gold: number;
  bought: number;
  owned: CityId[];
  countdown: number;
  /** The way to each city that is not the player's: where it starts, its dice, how far he is, his siege. */
  roads: Record<CityId, { from: Place; dice: number[]; pos: number; siege: number }>;
  /** Siege points of the Almoravids against the player's cities. */
  threat: Record<CityId, number>;
  routes: Record<BufferId, Route>;
  host: number;
  /** Dice of all the armies before Toledo together; those armies have none of their own. */
  storm: number[];
  /** Dice of the host that find no room this month. */
  idle: number[];
  /** Months that Toledo has held. */
  held: number;
  news?: { taken: CityId[]; lost: CityId[] };
  result: 'won' | 'lost' | null;
  /** How the game was lost: without Toledo when they landed, or Toledo fell. */
  why?: 'late' | 'fell';
}

type Rng = () => number;
const roll = (rng: Rng) => 1 + Math.floor(rng() * 6);
const rolls = (n: number, rng: Rng) => Array.from({ length: n }, () => roll(rng)).sort((a, b) => b - a);
export const sum = (faces: number[]) => faces.reduce((a, b) => a + b, 0);

const km = (a: Place, b: Place) => Math.hypot((PLACES[a][0] - PLACES[b][0]) * 0.77, PLACES[a][1] - PLACES[b][1]) * 111;
export const steps = (a: Place, b: Place) => Math.max(3, Math.min(10, Math.round(km(a, b) / STEP)));
export const owns = (g: Game, c: CityId) => g.owned.includes(c);
export const roadLength = (g: Game, c: CityId) => steps(g.roads[c].from, c);
/** Steps from Algeciras to the city on a route, and to Toledo. */
export const gate = (r: BufferId) => steps('algeciras', r);
export const routeEnd = (r: BufferId) => gate(r) + steps(r, 'toledo');
/** The city an army makes for: the player's city on its route, or Toledo. */
export const aim = (g: Game, r: BufferId): CityId => (owns(g, r) ? r : 'toledo');
export const arrived = (g: Game, r: BufferId) => g.routes[r].pos >= (owns(g, r) ? gate(r) : routeEnd(r));
/** The armies that stand before a city of the player. */
export const before = (g: Game, c: CityId) => BUFFERS.filter((r) => aim(g, r) === c && arrived(g, r));

export const inSlot = (g: Game, slot: SlotId | null) => g.dice.filter((d) => d.slot === slot);
export function room(g: Game, slot: SlotId) {
  if (slot === 'economy') return 1;
  if (g.phase === 'taifas') return owns(g, slot) ? 0 : WIDTH;
  return owns(g, slot) ? HOLD[slot].room : 0;
}
/** The player stands before the walls of a taifa. */
export const atWalls = (g: Game, c: CityId) => g.roads[c].pos >= roadLength(g, c);
/** What an upgrade adds to a die where it lies: only before the walls. */
export function extra(g: Game, d: Die) {
  if (!d.upgrade || !d.slot || d.slot === 'economy') return 0;
  const counts = g.phase === 'taifas' ? d.upgrade === 'storm' && atWalls(g, d.slot) : d.upgrade === 'guard' && before(g, d.slot).length > 0;
  return counts ? d.level * UPGRADE.adds : 0;
}
export const mine = (g: Game, c: CityId) => sum(inSlot(g, c).map((d) => d.face + extra(g, d)));
/** The dice against the player at a city: the taifa's, or those of the armies before it, or on the way to it. */
export function foes(g: Game, c: CityId): number[] {
  if (g.phase === 'taifas') return g.roads[c].dice;
  return c === 'toledo' ? g.storm : g.routes[c].dice;
}
export const theirs = (g: Game, c: CityId) => sum(foes(g, c));
export const pays = (g: Game, c: CityId) => g.phase === 'taifas' && !owns(g, c) && !inSlot(g, c).length;
export const tribute = (g: Game) => CITIES.filter((c) => pays(g, c)).length * TRIBUTE;
export const income = (g: Game) => sum(inSlot(g, 'economy').map((d) => d.face)) + tribute(g);

export type Outcome =
  /** The player comes closer to the city, or is driven back. */
  | { type: 'march'; steps: number; back: boolean }
  /** The player gains siege points. */
  | { type: 'siege'; points: number; falls: boolean }
  /** The enemy gains siege points, or loses some. */
  | { type: 'besieged'; points: number; falls: boolean }
  | { type: 'ease'; points: number }
  /** The siege of the player loses points. */
  | { type: 'slip'; points: number }
  | { type: 'hold' }
  | { type: 'quiet' };

/** What the dice as they lie bring at a city. In the second half `march` is told by `advance`. */
export function outcome(g: Game, c: CityId): Outcome {
  const diff = mine(g, c) - theirs(g, c);
  if (g.phase === 'taifas') {
    if (owns(g, c)) return { type: 'quiet' };
    const { pos, siege } = g.roads[c];
    if (atWalls(g, c)) {
      // The wall always counts, and the siege moves by the difference, also in a month without an attack.
      const points = diff - TAIFA[c].wall;
      if (points > 0) return { type: 'siege', points, falls: siege + points >= TAIFA[c].need };
      if (points < 0 && siege > 0) return { type: 'slip', points: Math.min(-points, siege) };
      return { type: inSlot(g, c).length ? 'hold' : 'quiet' };
    }
    if (!inSlot(g, c).length) return { type: 'quiet' };
    if (diff > 0) return { type: 'march', steps: Math.min(diff, roadLength(g, c) - pos), back: false };
    if (diff < 0 && pos > 0) return { type: 'march', steps: Math.min(-diff, pos), back: true };
    return { type: 'hold' };
  }
  if (!owns(g, c) || !before(g, c).length) return { type: 'quiet' };
  const points = -diff - HOLD[c].wall;
  if (points > 0) return { type: 'besieged', points, falls: g.threat[c] + points >= HOLD[c].need };
  if (points < 0 && g.threat[c] > 0) return { type: 'ease', points: Math.min(-points, g.threat[c]) };
  return { type: 'hold' };
}

/** How far an army moves this month. Dice in the city ahead of it slow it down or throw it back. */
export function advance(g: Game, r: BufferId): number {
  if (g.phase === 'taifas' || arrived(g, r)) return 0;
  const end = owns(g, r) ? gate(r) : routeEnd(r);
  const { dice, pos } = g.routes[r];
  const ahead = sum(dice) - (owns(g, r) ? mine(g, r) : 0);
  return Math.max(-pos, Math.min(ahead, end - pos));
}

export interface Report {
  lines: Partial<Record<CityId, Outcome>>;
  moves: Record<BufferId, number>;
  taken: CityId[];
  lost: CityId[];
  /** The countdown is full: they land. */
  landing: boolean;
  /** The game as the month left it, before new dice are rolled. */
  after: Game;
}

/** The nearest city of the player from which the road to a city starts. */
function start(g: Game, c: CityId): Place {
  const from: Place[] = ['burgos', 'leon', ...g.owned];
  return from.reduce((a, b) => (km(b, c) < km(a, c) ? b : a));
}

/** One die for each city, and those bought. A lost city takes a plain die if there is any. */
function recount(g: Game) {
  const n = DICE + g.bought + g.owned.length;
  while (g.dice.length < n) g.dice.push({ id: g.nextId++, face: 1, slot: null, level: 0 });
  while (g.dice.length > n) {
    const out = g.dice.reduce((a, b) => (b.level <= a.level ? b : a));
    g.dice = g.dice.filter((d) => d !== out);
  }
}

function rollMonth(g: Game, rng: Rng) {
  recount(g);
  for (const d of g.dice) {
    d.face = roll(rng);
    d.slot = null;
  }
  for (const c of CITIES) g.roads[c].dice = g.phase === 'taifas' && !owns(g, c) ? rolls(TAIFA[c].dice, rng) : [];
  if (g.phase === 'taifas') return;
  // Best dice first, one after the other to each place that has room: Toledo, once an army is there, and every army elsewhere.
  const all = rolls(g.host, rng);
  for (const r of BUFFERS) g.routes[r].dice = [];
  g.storm = [];
  const there = before(g, 'toledo');
  const places = [
    ...(there.length ? [{ dice: g.storm, room: HOST.toledo }] : []),
    ...(['cordoba', 'badajoz', 'valencia'] as const).filter((r) => !there.includes(r)).map((r) => ({ dice: g.routes[r].dice, room: HOST.route })),
  ];
  while (all.length && places.some((p) => p.dice.length < p.room)) for (const p of places) if (all.length && p.dice.length < p.room) p.dice.push(all.shift()!);
  g.idle = all;
}

export function newGame(rng: Rng = Math.random): Game {
  const each = <T>(make: (c: CityId) => T) => Object.fromEntries(CITIES.map((c) => [c, make(c)])) as Record<CityId, T>;
  const g: Game = {
    phase: 'taifas',
    month: 1,
    nextId: 0,
    dice: [],
    gold: 0,
    bought: 0,
    owned: [],
    countdown: 0,
    roads: each(() => ({ from: 'burgos', dice: [], pos: 0, siege: 0 })),
    threat: each(() => 0),
    routes: { badajoz: { dice: [], pos: 0 }, cordoba: { dice: [], pos: 0 }, valencia: { dice: [], pos: 0 } },
    host: 0,
    storm: [],
    idle: [],
    held: 0,
    result: null,
  };
  for (const c of CITIES) g.roads[c].from = start(g, c);
  rollMonth(g, rng);
  return g;
}

/** Moves a die; on a full place it changes places with `onto`, or with the lowest die there. */
export function place(g: Game, id: number, slot: SlotId | null, onto?: number): Game {
  const die = g.dice.find((d) => d.id === id);
  if (!die || die.slot === slot || g.result || (slot && !room(g, slot))) return g;
  const there = slot === null ? [] : inSlot(g, slot);
  const full = slot !== null && there.length >= room(g, slot);
  const out = full ? (there.find((d) => d.id === onto) ?? there.reduce((a, b) => (b.face < a.face ? b : a))) : undefined;
  return { ...g, dice: g.dice.map((d) => (d.id === id ? { ...d, slot } : d === out ? { ...d, slot: die.slot } : d)) };
}
export const canPlace = (g: Game) => inSlot(g, null).length > 0 && [...CITIES, 'economy' as const].some((s) => inSlot(g, s).length < room(g, s));

export const diePrice = (g: Game): number | undefined => DIE_PRICES[g.bought];
export const canBuy = (g: Game) => g.gold >= (diePrice(g) ?? Infinity);
/** Whether a die can still be upgraded like this. */
export const fits = (d: Die, upgrade: Upgrade) => !d.upgrade || (d.upgrade === upgrade && d.level < UPGRADE.most[upgrade]);
export const canUpgrade = (g: Game, d: Die, upgrade: Upgrade) => fits(d, upgrade) && g.gold >= UPGRADE.price;
export const canRefit = (g: Game, d: Die) => d.upgrade === 'storm' && g.gold >= REFIT;

export function buyDie(g: Game, rng: Rng = Math.random): Game {
  if (!canBuy(g) || g.result) return g;
  return { ...g, gold: g.gold - diePrice(g)!, bought: g.bought + 1, nextId: g.nextId + 1, dice: [...g.dice, { id: g.nextId, face: roll(rng), slot: null, level: 0 }] };
}
const change = (g: Game, id: number, cost: number, to: Partial<Die>): Game => ({ ...g, gold: g.gold - cost, dice: g.dice.map((d) => (d.id === id ? { ...d, ...to } : d)) });
export function upgradeDie(g: Game, id: number, upgrade: Upgrade): Game {
  const die = g.dice.find((d) => d.id === id);
  return !die || !canUpgrade(g, die, upgrade) || g.result ? g : change(g, id, UPGRADE.price, { upgrade, level: die.level + 1 });
}
export function refitDie(g: Game, id: number): Game {
  const die = g.dice.find((d) => d.id === id);
  return !die || !canRefit(g, die) || g.result ? g : change(g, id, REFIT, { upgrade: 'guard' });
}

/** Settles the month and, unless the game is over, rolls the next one. */
export function endMonth(from: Game, rng: Rng = Math.random): { game: Game; report: Report } {
  const g = structuredClone(from);
  const lines = Object.fromEntries(CITIES.map((c) => [c, outcome(from, c)])) as Record<CityId, Outcome>;
  const moves = Object.fromEntries(BUFFERS.map((r) => [r, advance(from, r)])) as Record<BufferId, number>;
  const taken: CityId[] = [];
  const lost: CityId[] = [];
  let landing = false;
  g.gold += income(from);
  for (const c of CITIES) {
    const o = lines[c];
    const road = g.roads[c];
    if (o.type === 'march') road.pos += o.back ? -o.steps : o.steps;
    if (o.type === 'siege') road.siege += o.points;
    if (o.type === 'siege' && o.falls) taken.push(c);
    if (o.type === 'besieged') g.threat[c] += o.points;
    if (o.type === 'besieged' && o.falls) lost.push(c);
    if (o.type === 'ease') g.threat[c] -= o.points;
    if (o.type === 'slip') road.siege -= o.points;
  }
  for (const r of BUFFERS) g.routes[r].pos += moves[r];
  // An army that storms a city with points to spare marches on at once.
  for (const r of BUFFERS) if (lost.includes(r)) g.routes[r].pos += Math.min(g.threat[r] - HOLD[r].need, routeEnd(r) - gate(r));
  g.owned = [...g.owned.filter((c) => !lost.includes(c)), ...taken];
  // Whoever has not set out yet starts from the nearest city, which may be a new one.
  for (const c of CITIES) if (g.roads[c].pos === 0) g.roads[c].from = start(g, c);

  if (g.phase === 'taifas') {
    g.countdown = Math.min(COUNTDOWN.full, g.countdown + COUNTDOWN.month + taken.length * COUNTDOWN.city);
    if (g.countdown >= COUNTDOWN.full) {
      landing = true;
      g.phase = 'host';
      g.host = HOST.first;
      if (!owns(g, 'toledo')) [g.result, g.why] = ['lost', 'late'];
    }
  } else {
    g.held += 1;
    g.host += HOST.more;
    if (!owns(g, 'toledo')) [g.result, g.why] = ['lost', 'fell'];
    else if (g.held >= STAND) g.result = 'won';
  }
  g.news = { taken, lost };
  const after = structuredClone(g);
  if (!g.result) {
    g.month += 1;
    rollMonth(g, rng);
  }
  return { game: g, report: { lines, moves, taken, lost, landing, after } };
}
