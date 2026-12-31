/**
 * Rules of the fourth level, the civil war of the caliphate from 1009, without any UI. Two sides
 * fight for Córdoba: the people of the city and the Berber army. The player is the count of
 * Castile with one city between them, too weak to beat either. Attacking one side earns favour
 * with the other; a side that owes enough leaves Castile alone and in the end gives a city away.
 * Between any two cities at war lies a road: an army walks it before it can besiege.
 * Dice follow cities, for all three. Five cities win; the level is lost with Burgos, or when one
 * side has no city left and the caliphate is whole again.
 */
export type SideId = 'cordoba' | 'berbers';
export type Owner = SideId | 'castile';
export type SlotId = SideId | 'economy';
export const SIDES: SideId[] = ['cordoba', 'berbers'];
export const rivalOf = (id: SideId): SideId => (id === 'cordoba' ? 'berbers' : 'cordoba');

export type CityId = 'burgos' | 'medinaceli' | 'toledo' | 'tortosa' | 'valencia' | 'cordoba' | 'alcala' | 'calatrava' | 'jaen' | 'merida' | 'algeciras';
/** Where the cities lie, as longitude and latitude. */
export const PLACES: Record<CityId, [number, number]> = {
  burgos: [-3.7, 42.34],
  medinaceli: [-2.43, 41.17],
  toledo: [-4.02, 39.86],
  tortosa: [0.52, 40.81],
  valencia: [-0.38, 39.47],
  cordoba: [-4.78, 37.88],
  alcala: [-3.36, 40.48],
  calatrava: [-3.83, 39.07],
  jaen: [-3.79, 37.77],
  merida: [-6.34, 38.92],
  algeciras: [-5.45, 36.13],
};
const FIRST: Record<Owner, CityId[]> = {
  castile: ['burgos'],
  cordoba: ['medinaceli', 'tortosa', 'valencia', 'jaen', 'cordoba'],
  berbers: ['alcala', 'toledo', 'calatrava', 'merida', 'algeciras'],
};

export type Upgrade = 'bond' | 'guard';
export interface Die {
  id: number;
  face: number;
  slot: SlotId | null;
  upgrade?: Upgrade;
  /** Upgraded a second time, in the same way. */
  twice?: boolean;
}

/** Every side has one die for each city and this many more. */
export const SPARE_DICE = 1;
export const UPGRADE = { price: 6, adds: 2, more: 4 };
/** One die can be bought in the whole game. */
export const DIE_PRICE = 12;
/** Dice of the player against each side, and how many make it an attack. */
export const WIDTH = 3;
export const ATTACK = 2;
/** The walls of an attacked side, and the points that take a city of his. */
export const THEIR = { wall: 2, need: 8 };
/** The same for a city of the player. */
export const OWN = { wall: 3, need: 14 };
/** The two fronts between the sides: the walls at both ends, the points that take a city. */
export const FRONT = { wall: 2, need: 9, dice: 4 };
/** A step of a road is about this many km. Armies start half way, so a road has an even number of steps. */
export const ROAD = { step: 25, least: 2, most: 5 };
/** Favour: how much there is at most and at first, from where a side leaves the player alone, and below which he fights him in earnest. */
export const FAVOUR = { most: 6, first: 2, calm: 4, war: 2, after: 2 };
/** What attacking costs with the side attacked, and earns with the other: `won` more when the attack gets anywhere. */
export const DEED = { hit: 2, gain: 1, won: 1 };
/** Dice a side turns on the player: one to raid, more for the month after he attacked, and at most this many. */
export const RAID = { first: 1, back: 3, most: 3 };
/** A side with fewer cities than this gives none away. */
export const SPARE_CITIES = 3;
/** Cities that win, not counting Burgos. */
export const GOAL = 5;
export const MONTHS = 30;
/** Win by these months for three and for two stars. */
export const STARS = [21, 25] as const;

export interface Side {
  favour: number;
  /** His dice against the player this month. */
  dice: number[];
  /** The road between him and the player: the city at either end, and the steps from the middle to them. */
  own: CityId;
  his: CityId;
  half: number;
  /** Where the armies stand on it, as steps from the player's city. */
  pos: number;
  /** The player's siege points against his city, and his against the player's. */
  siege: number;
  threat: number;
  /** The player attacked him last month. */
  attacked: boolean;
  /** He has given his city; there is only one gift from each side. */
  gave?: boolean;
}

/** One of the two fronts between the sides, from a city of Córdoba's to one of the Berbers'. */
export interface Front {
  ends: Record<SideId, CityId>;
  dice: Record<SideId, number[]>;
  /** Steps from the middle to either city. */
  half: number;
  /** Steps from the middle; more is towards the Berbers. */
  pos: number;
  /** Siege points of the side that stands before the other's city. */
  siege: number;
}

export interface Gift {
  from: SideId;
  city: CityId;
}

export interface Game {
  month: number;
  nextId: number;
  dice: Die[];
  gold: number;
  bought: boolean;
  owner: Record<CityId, Owner>;
  sides: Record<SideId, Side>;
  fronts: Front[];
  /** What happened last month, for the hints. */
  news?: { gifts: Gift[]; cooled: SideId | null; lost: CityId[] };
  result: 'won' | 'lost' | null;
  /** How the game was lost. */
  why?: 'burgos' | 'union' | 'late';
}

export type Outcome =
  /** The player attacks and gains siege points. */
  | { type: 'siege'; points: number; falls: boolean }
  /** The enemy gains siege points against a city of the player. */
  | { type: 'besieged'; points: number; falls: boolean }
  /** Siege points melt; `foe`: those of the enemy. */
  | { type: 'ease'; points: number; foe: boolean }
  /** The armies move along the road; `foe`: the enemy comes closer. */
  | { type: 'march'; steps: number; foe: boolean }
  | { type: 'hold' }
  /** Nobody is there. */
  | { type: 'quiet' };

/** What a month brings to a front, seen from the side that does better. */
export type War =
  | { type: 'hold' }
  | { type: 'march'; by: SideId; steps: number }
  | { type: 'siege'; by: SideId; points: number; falls: boolean }
  | { type: 'ease'; by: SideId; points: number };

export interface Capture {
  city: CityId;
  from: Owner;
  to: Owner;
}

export interface Report {
  lines: Record<SideId, Outcome>;
  fronts: War[];
  captures: { line?: SideId; front?: number; capture: Capture }[];
  gifts: Gift[];
  /** The stronger side, when he is jealous of the player. */
  cooled: SideId | null;
  /** The game as the month left it, before new dice are rolled. */
  after: Game;
}

type Rng = () => number;
const roll = (rng: Rng) => 1 + Math.floor(rng() * 6);
export const sum = (faces: number[]) => faces.reduce((a, b) => a + b, 0);

const CITY_IDS = Object.keys(PLACES) as CityId[];
export const citiesOf = (g: Game, id: Owner) => CITY_IDS.filter((c) => g.owner[c] === id);
/** Cities the player has won so far. */
export const won = (g: Game) => citiesOf(g, 'castile').length - (g.owner.burgos === 'castile' ? 1 : 0);
export const diceOf = (g: Game, id: SideId) => citiesOf(g, id).length + SPARE_DICE;
const ownDice = (g: Game) => citiesOf(g, 'castile').length + SPARE_DICE + (g.bought ? 1 : 0);

const apart = (a: CityId, b: CityId) => Math.hypot((PLACES[a][0] - PLACES[b][0]) * 0.77, PLACES[a][1] - PLACES[b][1]);
const nearest = (from: CityId[], to: CityId[]) =>
  from.reduce((best, c) => {
    const d = Math.min(...to.map((t) => apart(c, t)));
    return d < best.d ? { c, d } : best;
  }, { c: from[0], d: Infinity }).c;
/** Steps from the middle of the road between two cities to either of them. */
const halfWay = (a: CityId, b: CityId) => Math.max(ROAD.least, Math.min(ROAD.most, Math.round((apart(a, b) * 111) / ROAD.step / 2)));
/** The road between the player and a side, with the armies half way. Burgos is only its end while the player has nothing else. */
function road(owner: Game['owner'], id: SideId): Pick<Side, 'own' | 'his' | 'half' | 'pos' | 'siege' | 'threat'> {
  const of = (who: Owner) => CITY_IDS.filter((c) => owner[c] === who);
  const rest = of('castile').filter((c) => c !== 'burgos');
  const own = nearest(rest.length ? rest : ['burgos'], of(id));
  const his = nearest(of(id), [own]);
  const half = halfWay(own, his);
  return { own, his, half, pos: half, siege: 0, threat: 0 };
}
/** The player stands before the city of a side, or the side before his. */
export const atHis = (s: Side) => s.pos === 2 * s.half;
export const atOwn = (s: Side) => s.pos === 0;

export const inSlot = (g: Game, slot: SlotId | null) => g.dice.filter((d) => d.slot === slot);
export const room = (slot: SlotId) => (slot === 'economy' ? 1 : WIDTH);
export const attacks = (g: Game, id: SideId) => inSlot(g, id).length >= ATTACK;
/** What an upgrade adds to a die where it lies. */
export function extra(g: Game, d: Die) {
  if (!d.upgrade || !d.slot || d.slot === 'economy') return 0;
  const adds = d.twice ? UPGRADE.more : UPGRADE.adds;
  const beside = inSlot(g, d.slot).filter((o) => o !== d);
  if (d.upgrade === 'guard') return beside.length ? 0 : adds;
  return beside.some((o) => o.face === d.face) ? adds : 0;
}
export const income = (g: Game) => sum(inSlot(g, 'economy').map((d) => d.face));
export const mine = (g: Game, id: SideId) => sum(inSlot(g, id).map((d) => d.face + extra(g, d)));
export const theirs = (g: Game, id: SideId) => sum(g.sides[id].dice);

export function outcome(g: Game, id: SideId): Outcome {
  const s = g.sides[id];
  if (!s.dice.length && !inSlot(g, id).length) return { type: 'quiet' };
  const diff = mine(g, id) - theirs(g, id);
  if (diff > 0) {
    if (atOwn(s) && s.threat >= diff) return { type: 'ease', points: diff, foe: true };
    if (attacks(g, id) && atHis(s)) {
      const points = diff - THEIR.wall;
      return points > 0 ? { type: 'siege', points, falls: s.siege + points >= THEIR.need } : { type: 'hold' };
    }
    // A single die drives him back, but not past the middle.
    const steps = Math.min(diff - (atOwn(s) ? s.threat : 0), (attacks(g, id) ? 2 : 1) * s.half - s.pos);
    return steps > 0 ? { type: 'march', steps, foe: false } : { type: 'hold' };
  }
  if (diff < 0) {
    if (atHis(s) && s.siege >= -diff) return { type: 'ease', points: -diff, foe: false };
    if (atOwn(s)) {
      const points = -diff - OWN.wall;
      return points > 0 ? { type: 'besieged', points, falls: s.threat + points >= OWN.need } : { type: 'hold' };
    }
    return { type: 'march', steps: Math.min(-diff - (atHis(s) ? s.siege : 0), s.pos), foe: true };
  }
  return { type: 'hold' };
}
/** The attack gets anywhere: closer to his city, or further with the siege. */
const advances = (o: Outcome) => o.type === 'siege' || (o.type === 'march' && !o.foe);

/** What favour the dice as they lie will bring or cost. */
export function deed(g: Game, id: SideId) {
  const other = rivalOf(id);
  const change = (attacks(g, id) ? -DEED.hit : 0) + (attacks(g, other) ? DEED.gain + (advances(outcome(g, other)) ? DEED.won : 0) : 0);
  return Math.max(0, Math.min(FAVOUR.most, g.sides[id].favour + change)) - g.sides[id].favour;
}

export function war(f: Front): War {
  const diff = sum(f.dice.cordoba) - sum(f.dice.berbers);
  if (diff === 0) return { type: 'hold' };
  const by: SideId = diff > 0 ? 'cordoba' : 'berbers';
  const ahead = Math.abs(diff);
  const forward = by === 'cordoba' ? f.pos : -f.pos;
  if (forward >= f.half) {
    const points = ahead - FRONT.wall;
    return points > 0 ? { type: 'siege', by, points, falls: f.siege + points >= FRONT.need } : { type: 'hold' };
  }
  if (forward <= -f.half && f.siege >= ahead) return { type: 'ease', by, points: ahead };
  const steps = Math.min(ahead - (forward <= -f.half ? f.siege : 0), f.half - forward);
  return { type: 'march', by, steps };
}

/** The two nearest pairs of cities of both sides; a side with one city meets both there. */
function meet(g: Game, taken: Front[]): Front['ends'] {
  const free = (id: SideId) => {
    const all = citiesOf(g, id);
    const rest = all.filter((c) => !taken.some((f) => f.ends[id] === c));
    return rest.length ? rest : all;
  };
  const berbers = free('berbers');
  const cordoba = nearest(free('cordoba'), berbers);
  return { cordoba, berbers: nearest(berbers, [cordoba]) };
}
const front = (ends: Front['ends']): Front => ({ ends, dice: { cordoba: [], berbers: [] }, half: halfWay(ends.cordoba, ends.berbers), pos: 0, siege: 0 });
/** A front whose city has changed hands starts again half way between two others. */
function redraw(g: Game) {
  if (SIDES.some((id) => !citiesOf(g, id).length)) return;
  const holds = (f: Front) => SIDES.every((id) => g.owner[f.ends[id]] === id);
  const kept = g.fronts.filter(holds);
  g.fronts = g.fronts.map((f) => {
    if (holds(f)) return f;
    const next = front(meet(g, kept));
    kept.push(next);
    return next;
  });
  for (const id of SIDES) {
    const s = g.sides[id];
    const held = g.owner[s.own] === 'castile' && g.owner[s.his] === id;
    // He turns away from Burgos to another city of the player's, unless the player is on the way to his.
    const turns = s.own === 'burgos' && won(g) > 0 && s.pos <= s.half;
    if (!held || turns) Object.assign(s, road(g.owner, id));
  }
}

/** Each side shares out his dice: one or more against the player, the others where the war is hottest. */
function deploy(g: Game, id: SideId, rng: Rng) {
  const s = g.sides[id];
  const n = diceOf(g, id);
  const atWar = s.favour < FAVOUR.war;
  const count = [Math.min(s.attacked ? RAID.back : s.favour >= FAVOUR.calm ? 0 : RAID.first, Math.max(0, n - 2)), 1, 1];
  const most = [atWar ? RAID.most : count[0], FRONT.dice, FRONT.dice];
  const urgency = (i: number) => {
    if (i === 0) return 0.6 + s.threat / OWN.need + Math.max(0, s.half - s.pos) / s.half / 4 + (won(g) + 1 > Math.min(...SIDES.map((o) => citiesOf(g, o).length)) ? 0.5 : 0);
    const f = g.fronts[i - 1];
    return 0.5 + Math.abs(f.pos) / f.half / 2 + f.siege / FRONT.need;
  };
  for (let left = n - sum(count); left > 0; left--) {
    const free = [0, 1, 2].filter((i) => count[i] < most[i]);
    if (!free.length) break;
    // Every die already there makes a place a little less pressing.
    const value = (i: number) => urgency(i) - count[i] * 0.25;
    count[free.reduce((a, b) => (value(b) > value(a) ? b : a))]++;
  }
  const rolls = (k: number) => Array.from({ length: k }, () => roll(rng)).sort((a, b) => b - a);
  s.dice = rolls(count[0]);
  g.fronts.forEach((f, i) => (f.dice[id] = rolls(count[i + 1])));
}

/** A city more is a die more. A city less takes one, a plain one if there is any. */
function recount(g: Game) {
  const n = ownDice(g);
  while (g.dice.length < n) g.dice.push({ id: g.nextId++, face: 1, slot: null });
  while (g.dice.length > n) {
    const worth = (d: Die) => (d.twice ? 2 : d.upgrade ? 1 : 0);
    const out = g.dice.reduce((a, b) => (worth(b) <= worth(a) ? b : a));
    g.dice = g.dice.filter((d) => d !== out);
  }
}

function rollMonth(g: Game, rng: Rng) {
  recount(g);
  for (const d of g.dice) {
    d.face = roll(rng);
    d.slot = null;
  }
  for (const id of SIDES) deploy(g, id, rng);
}

export function newGame(rng: Rng = Math.random): Game {
  const owner = Object.fromEntries(Object.entries(FIRST).flatMap(([who, list]) => list.map((c) => [c, who]))) as Game['owner'];
  const side = (id: SideId): Side => ({ favour: FAVOUR.first, dice: [], attacked: false, ...road(owner, id) });
  const g: Game = {
    month: 1,
    nextId: 0,
    dice: [],
    gold: 0,
    bought: false,
    owner,
    sides: { cordoba: side('cordoba'), berbers: side('berbers') },
    fronts: [front({ cordoba: 'jaen', berbers: 'calatrava' }), front({ cordoba: 'cordoba', berbers: 'algeciras' })],
    result: null,
  };
  rollMonth(g, rng);
  return g;
}

/** Moves a die; on a full place it changes places with `onto`, or with the lowest die there. */
export function place(g: Game, id: number, slot: SlotId | null, onto?: number): Game {
  const die = g.dice.find((d) => d.id === id);
  if (!die || die.slot === slot || g.result) return g;
  const there = slot === null ? [] : inSlot(g, slot);
  const full = slot !== null && there.length >= room(slot);
  const out = full ? (there.find((d) => d.id === onto) ?? there.reduce((a, b) => (b.face < a.face ? b : a))) : undefined;
  return { ...g, dice: g.dice.map((d) => (d.id === id ? { ...d, slot } : d === out ? { ...d, slot: die.slot } : d)) };
}
export const canPlace = (g: Game) => inSlot(g, null).length > 0 && [...SIDES, 'economy' as const].some((s) => inSlot(g, s).length < room(s));

export const canBuy = (g: Game) => !g.bought && g.gold >= DIE_PRICE;
/** Whether a die can still be upgraded like this: a plain one, or once more one that already has this upgrade. */
export const fits = (d: Die, upgrade: Upgrade) => !d.upgrade || (d.upgrade === upgrade && !d.twice);
export const canUpgrade = (g: Game, d: Die, upgrade: Upgrade) => fits(d, upgrade) && g.gold >= UPGRADE.price;

export function buyDie(g: Game, rng: Rng = Math.random): Game {
  if (!canBuy(g) || g.result) return g;
  return { ...g, gold: g.gold - DIE_PRICE, bought: true, nextId: g.nextId + 1, dice: [...g.dice, { id: g.nextId, face: roll(rng), slot: null }] };
}
export function upgradeDie(g: Game, id: number, upgrade: Upgrade): Game {
  const die = g.dice.find((d) => d.id === id);
  if (!die || !canUpgrade(g, die, upgrade) || g.result) return g;
  return { ...g, gold: g.gold - UPGRADE.price, dice: g.dice.map((d) => (d === die ? { ...d, upgrade, twice: !!die.upgrade } : d)) };
}

/** Settles the month and, unless the game is over, rolls the next one. */
export function endMonth(before: Game, rng: Rng = Math.random): { game: Game; report: Report } {
  const g = structuredClone(before);
  const lines = { cordoba: outcome(before, 'cordoba'), berbers: outcome(before, 'berbers') };
  const report: Omit<Report, 'after'> = { lines, fronts: before.fronts.map(war), captures: [], gifts: [], cooled: null };
  const take = (city: CityId, to: Owner, where: { line?: SideId; front?: number }) => {
    report.captures.push({ ...where, capture: { city, from: g.owner[city], to } });
    g.owner[city] = to;
  };

  g.gold += income(before);
  for (const id of SIDES) {
    const s = g.sides[id];
    s.favour += deed(before, id);
    s.attacked = attacks(before, id);
  }
  for (const id of SIDES) {
    const s = g.sides[id];
    const o = lines[id];
    if (o.type === 'ease') s[o.foe ? 'threat' : 'siege'] -= o.points;
    if (o.type === 'march') {
      s.pos += o.foe ? -o.steps : o.steps;
      s.siege = s.threat = 0;
    }
    if (o.type === 'siege') s.siege += o.points;
    if (o.type === 'besieged') s.threat += o.points;
    if (o.type === 'siege' && o.falls) take(s.his, 'castile', { line: id });
    // Both sides may storm the same city in one month; the first has it.
    if (o.type === 'besieged' && o.falls && g.owner[s.own] === 'castile') take(s.own, id, { line: id });
  }
  const union = () => SIDES.some((id) => !citiesOf(g, id).length);

  report.fronts.forEach((o, i) => {
    const f = g.fronts[i];
    // The city may have gone to the player in the same month.
    if (o.type === 'hold' || SIDES.some((id) => g.owner[f.ends[id]] !== id)) return;
    if (o.type === 'ease') f.siege -= o.points;
    if (o.type === 'march') {
      f.pos += o.by === 'cordoba' ? o.steps : -o.steps;
      f.siege = 0;
    }
    if (o.type === 'siege') {
      f.siege += o.points;
      if (o.falls) take(f.ends[rivalOf(o.by)], o.by, { front: i });
    }
  });

  for (const id of SIDES) {
    const s = g.sides[id];
    if (s.gave || s.favour < FAVOUR.most || citiesOf(g, id).length < SPARE_CITIES || won(g) >= GOAL) continue;
    // Best a city he took himself; else the one at the end of the road, unless it has just changed hands.
    const taken = citiesOf(g, id).filter((c) => !(FIRST[id] as CityId[]).includes(c));
    const city = taken.length ? nearest(taken, citiesOf(g, 'castile')) : g.owner[s.his] === id ? s.his : nearest(citiesOf(g, id), citiesOf(g, 'castile'));
    g.owner[city] = 'castile';
    s.favour = FAVOUR.after;
    s.gave = true;
    report.gifts.push({ from: id, city });
  }

  const [a, b] = SIDES.map((id) => citiesOf(g, id).length);
  if (g.owner.burgos === 'castile' && a !== b && won(g) + 1 > Math.min(a, b)) {
    const id = a > b ? 'cordoba' : 'berbers';
    if (g.sides[id].favour > 0) {
      g.sides[id].favour -= 1;
      report.cooled = id;
    }
  }

  if (g.owner.burgos !== 'castile') [g.result, g.why] = ['lost', 'burgos'];
  else if (won(g) >= GOAL) g.result = 'won';
  else if (union()) [g.result, g.why] = ['lost', 'union'];
  else if (g.month >= MONTHS) [g.result, g.why] = ['lost', 'late'];
  g.news = { gifts: report.gifts, cooled: report.cooled, lost: report.captures.filter((c) => c.capture.from === 'castile').map((c) => c.capture.city) };
  const after = structuredClone(g);
  if (!g.result) {
    redraw(g);
    g.month += 1;
    rollMonth(g, rng);
  }
  return { game: g, report: { ...report, after } };
}
