import { tx } from '../../shared/i18n';
import {
  BASE_CAPACITY,
  LEVY,
  TRIBUTE,
  BUDDHISTS,
  CITIES,
  EVENTS,
  FOOD,
  GOOD,
  GOODS,
  HARD_LEGS,
  MARKETS,
  PEOPLE,
  PERSON,
  RECRUIT_CITY,
  RECRUIT_TRIP,
  RECRUITS,
  SEAT_CARGO,
  SEAT_COST,
  SEAT_FROM_TRIP,
  SHOP_INCOME,
  HURT_COST,
  SITUATIONS,
  MODES,
  type Mode,
  TRIPS,
  MEMBER_XP,
  CARRY_XP_LOADS,
  POOL_PER_TRIP,
  UPGRADE_XP,
  type BlockCategory,
  type EventCard,
  type Peril,
  type Situation,
  type Category,
  type GoodId,
  type MarketCard,
  type PersonId,
  type Upgrade,
} from './data';
import { FIRST_PRACTICE, practiceOf, PRACTICE_LOSS, PRACTICE_MONEY, PRACTICE_SHARE, PRACTICE_STOCK } from './practice';

export type Phase = 'draft' | 'load' | 'travel' | 'sale' | 'camp' | 'end';
export type Cargo = Partial<Record<GoodId, number>>;

export interface CardResult {
  card: string;
  /** Drawn as a dangerous leg's extra card: why the leg is dangerous. */
  peril?: string;
  /** Drawn again after the falcon scouted: the name of the card it replaced. */
  scouted?: string;
  /** Who stopped a bad card: a person, or the convoy. */
  blockedBy?: PersonId | 'convoy' | 'goods';
  /** Plain line of what happened to the caravan. */
  outcome: string;
  /** 'ok' = blocked or good, 'bad' = took the loss, 'meh' = loss but nothing to lose. */
  tone: 'ok' | 'bad' | 'good';
  rested?: PersonId[];
  /** A barter the player may take or refuse. */
  offer?: Offer;
  /** Two people who want to join; the player takes one. */
  recruit?: PersonId[];
  /** The caravan right after this card, for the live roster. */
  after?: Pick<Game, 'money' | 'cargo' | 'hurt' | 'resting' | 'charges'>;
}

export interface Offer {
  give: GoodId;
  n: number;
  get: GoodId;
  m: number;
}

export interface LegResult {
  leg: number;
  from: number;
  to: number;
  cards: CardResult[];
  food: number;
  notes: string[];
}

export interface SaleLine {
  good: GoodId;
  count: number;
  price: number;
}

export interface Sale {
  city: number;
  market: string;
  lines: SaleLine[];
  total: number;
  notes: string[];
}

export interface TripStats {
  blocked: number;
  hit: number;
  lostCargo: number;
  earned: number;
  startMoney: number;
  /** Money when back in Chang'an (set at the end of the round trip). */
  endMoney?: number;
  team?: PersonId[];
  /** How many cards each person blocked on this round trip. */
  blockedBy?: Partial<Record<PersonId, number>>;
  /** Cards blocked by spending goods. */
  goodsUsed?: number;
  hurtBy?: Partial<Record<PersonId, number>>;
  lootBy?: Partial<Record<PersonId, number>>;
  /** Cards about particular people, per person. */
  storyBy?: Partial<Record<PersonId, number>>;
}

export interface Game {
  v: 2;
  /** Difficulty; missing in saves from before difficulties existed. */
  mode?: Mode;
  /** Trip 8 levy, chosen in camp: give up loads or lend a person. */
  levy?: 'slots' | 'person';
  /** Tribute delivered in full: officials let the caravan pass on this round trip. */
  favorTrip?: number;
  /** Levels and 阅历 on entering this camp, so its upgrades can be undone. */
  campStart?: Pick<Game, 'level' | 'picks' | 'xp' | 'pool'>;
  /** The game as it was on the team screen, so loading in Chang'an can go back to it. */
  before?: Game;
  /** Cards about particular people already drawn on this one-way journey. */
  whoSeen?: string[];
  /** Who blocked each kind of trouble last, so blockers take turns. */
  lastBlock?: Partial<Record<Category, PersonId>>;
  /** Once-per-one-way abilities already used. */
  chased?: boolean;
  recovered?: boolean;
  rescued?: boolean;
  /** One-way journeys (trip + direction) in which the falcon and the shortcut were already used. */
  falconKey?: string;
  shortKey?: string;
  /** Legs left without bandit cards after the archer's whistling arrow. */
  awe?: number;
  /** Lines about this leg's draw, picked up by runLeg. */
  drawNotes?: string[];
  /** One-way journey (trip + direction) in which the archer's kinsmen already came. */
  kinTrip?: string;
  phase: Phase;
  trip: number;
  dir: 'out' | 'back';
  /** City index 0..6 where the caravan stands. */
  pos: number;
  money: number;
  /** Money before buying the goods of this one-way journey, to tell its profit. */
  purse?: number;
  cargo: Cargo;
  team: PersonId[];
  level: Record<PersonId, number>;
  /** Upgrades each person has chosen, in order. */
  picks: Partial<Record<PersonId, string[]>>;
  xp: Record<PersonId, number>;
  /** Shared 阅历, free to spend on anyone. */
  pool: number;
  hurt: Partial<Record<PersonId, number>>;
  resting: PersonId[];
  /** Fell sick on the last round trip: cannot join the next one. */
  recovering?: PersonId[];
  /** Kept home by family or official business for the next round trip. */
  away?: PersonId;
  /** Round trips in a row each person was left in Chang'an (trips they could not go do not count). */
  bench?: Partial<Record<PersonId, number>>;
  /** People who left the caravan for good after being passed over too long. */
  gone?: PersonId[];
  /** Who left at the last camp, to tell the player once. */
  goneNow?: PersonId[];
  /** The round trip whose camp has been set up, so a reload does not roll it again. */
  campTrip?: number;
  /** Round trip when 张怀义 and 炽俟啜 fell out, and whether they made it up. */
  feudTrip?: number;
  feudDone?: boolean;
  /** Round trip on which each pair (sorted ids joined by '+') last had its pair event. */
  pairTrip?: Record<string, number>;
  /** Bought the extra camel: the caravan takes four people. */
  seat?: boolean;
  /** Who joined on the road, if anyone. */
  recruit?: PersonId;
  /** The next bad card is stopped; holds which good card gave the help, true for old saves. */
  convoy: boolean | string;
  festival: boolean;
  /** Skill slots left on this one-way journey. */
  charges?: Partial<Record<PersonId, number>>;
  /** Months since departure; each leg takes two. */
  month: number;
  buyMult: Partial<Record<GoodId, number>>;
  sale?: Sale;
  trips: TripStats[];
  /** What happened on the road since leaving the last end city. */
  log?: LogEntry[];
}

export interface LogEntry {
  from: number;
  to: number;
  card?: string;
  tone: CardResult['tone'] | 'note';
  text: string;
}


const ZERO = Object.fromEntries(PEOPLE.map((p) => [p.id, 0])) as Record<PersonId, number>;

/** A new game; with `practice` it opens with the two trips with the master. */
export function newGame(mode: Mode = 'peace', practice = false): Game {
  return {
    v: 2,
    mode,
    phase: practice ? 'load' : 'draft',
    trip: practice ? FIRST_PRACTICE : 1,
    dir: 'out',
    pos: 0,
    money: practice ? PRACTICE_MONEY : MODES[mode].start,
    cargo: {},
    team: [],
    level: Object.fromEntries(PEOPLE.map((p) => [p.id, 1])) as Record<PersonId, number>,
    picks: {},
    xp: { ...ZERO },
    pool: 0,
    hurt: {},
    resting: [],
    convoy: false,
    festival: false,
    month: 2,
    buyMult: {},
    trips: [],
  };
}

export const active = (g: Game) => g.team.filter((p) => !g.resting.includes(p));

/** The upgrades a person has chosen. */
export function chosen(g: Game, p: PersonId): Upgrade[] {
  const ids = g.picks[p] ?? [];
  return PERSON[p].upgrades.flat().filter((u) => ids.includes(u.id));
}

/** A person's numbers: level 1 plus every chosen upgrade. */
export function statsOf(g: Game, p: PersonId) {
  const base = PERSON[p];
  const ups = chosen(g, p);
  const sum = (k: 'slots' | 'cargo' | 'sell' | 'loot' | 'recover' | 'teach' | 'discount' | 'perLeg') => ups.reduce((a, u) => a + (u[k] ?? 0), 0);
  return {
    blocks: [...base.blocks, ...ups.flatMap((u) => (u.blocks ? [u.blocks] : []))],
    slots: base.slots + sum('slots'),
    cargo: (base.cargo ?? 0) + sum('cargo'),
    sell: (base.sell ?? 0) + sum('sell'),
    loot: sum('loot'),
    medic: ups.some((u) => u.medic),
    weatherSafe: ups.some((u) => u.weatherSafe),
    weatherHalf: !!base.weatherHalf,
    recover: sum('recover'),
    chase: ups.some((u) => u.chase),
    teach: sum('teach'),
    rescue: ups.some((u) => u.rescue),
    discount: sum('discount'),
    perLeg: sum('perLeg'),
    avoidPeril: ups.some((u) => u.avoidPeril),
    luck: ups.reduce((a, u) => a * (u.luck ?? 1), 1),
    halfFine: ups.some((u) => u.halfFine),
    escort: ups.some((u) => u.escort),
    kin: ups.some((u) => u.kin),
    falcon: ups.some((u) => u.falcon),
    awe: ups.some((u) => u.awe),
    shortcut: ups.some((u) => u.shortcut),
  };
}

/** Whether anyone on the road has this ability, and who. */
const onRoad = (g: Game, k: 'medic' | 'weatherSafe' | 'weatherHalf' | 'recover' | 'chase' | 'rescue' | 'perLeg' | 'avoidPeril' | 'halfFine' | 'escort' | 'kin' | 'falcon' | 'shortcut') =>
  active(g).find((p) => statsOf(g, p)[k]);

export function capacity(g: Game): number {
  return (levyOn(g) === 'slots' ? -LEVY.slots : 0) + BASE_CAPACITY + (g.seat ? SEAT_CARGO : 0) + active(g).reduce((a, p) => a + statsOf(g, p).cargo, 0);
}

export const cargoCount = (c: Cargo) => Object.values(c).reduce((a, b) => a + (b ?? 0), 0);
/** Loads that take a slot: horses walk by themselves. */
export const loadCount = (c: Cargo) => (Object.keys(c) as GoodId[]).reduce((a, k) => a + (GOOD[k].horse ? 0 : (c[k] ?? 0)), 0);

export function sellBonus(g: Game): number {
  return active(g).reduce((a, p) => a + statsOf(g, p).sell, 0);
}

export function foodCost(_g: Game): number {
  return FOOD;
}

export const slots = (g: Game, p: PersonId) => statsOf(g, p).slots;
export const chargesLeft = (g: Game, p: PersonId) => g.charges?.[p] ?? slots(g, p);
export const situationOf = (trip: number): Situation => practiceOf(trip) ?? SITUATIONS[Math.min(trip, SITUATIONS.length) - 1];
export const situation = (g: Game) => situationOf(g.trip);
/** Where the caravan turns back towards Chang'an. */
export const farCity = (g: Game) => practiceOf(g.trip)?.dest ?? CITIES.length - 1;

export function season(month: number): { year: number; name: string } {
  const m = month % 12;
  return { year: 732 + Math.floor(month / 12), name: [tx('冬', 'Winter'), tx('冬', 'Winter'), tx('春', 'Spring'), tx('春', 'Spring'), tx('春', 'Spring'), tx('夏', 'Summer'), tx('夏', 'Summer'), tx('夏', 'Summer'), tx('秋', 'Autumn'), tx('秋', 'Autumn'), tx('秋', 'Autumn'), tx('冬', 'Winter')][m] };
}

export const legOf = (g: Game) => (g.dir === 'out' ? g.pos + 1 : g.pos);
export const nextPos = (g: Game) => (g.dir === 'out' ? g.pos + 1 : g.pos - 1);
const endCity = (g: Game) => (g.dir === 'out' ? farCity(g) : 0);

type Rng = () => number;

function pickWeighted<T>(items: T[], weight: (t: T) => number, rng: Rng): T {
  const total = items.reduce((a, t) => a + weight(t), 0);
  let r = rng() * total;
  for (const t of items) {
    r -= weight(t);
    if (r <= 0) return t;
  }
  return items[items.length - 1];
}

function removeRandomCargo(c: Cargo, n: number, rng: Rng): number {
  let removed = 0;
  for (let i = 0; i < n; i++) {
    // Horses are not lost this way; porcelain breaks before anything else.
    const keys = (Object.keys(c) as GoodId[]).filter((k) => !GOOD[k].horse && (c[k] ?? 0) > 0);
    const first = keys.filter((k) => GOOD[k].tribute);
    const fragile = keys.filter((k) => GOOD[k].fragile);
    const units = (first.length ? first : fragile.length ? fragile : keys).flatMap((k) => Array<GoodId>(c[k] ?? 0).fill(k));
    if (!units.length) break;
    const k = units[Math.floor(rng() * units.length)];
    c[k] = (c[k] ?? 0) - 1;
    if (!c[k]) delete c[k];
    removed++;
  }
  return removed;
}

function cardWeight(g: Game, c: EventCard): number {
  // Famous events of the trip's era come up more often than everyday ones.
  const base = (c.cat === 'good' ? 0.4 : c.cat === 'trait' ? 0.7 : 1 * modeOf(g).bad) * (c.onTrip ? 1.5 : 1);
  const sit = situation(g);
  const w = g.dir === 'back' && sit.backWeight ? sit.backWeight : sit.weight;
  const luck = c.cat === 'good' ? active(g).reduce((a, p) => a * statsOf(g, p).luck, 1) : 1;
  return base * luck * (w[c.id] ?? 1);
}

export function drawCards(g: Game, leg: number, rng: Rng): EventCard[] {
  const lesson = practiceOf(g.trip);
  if (lesson)
    return (lesson[g.dir][leg] ?? []).map((id) => {
      const c = EVENTS.find((x) => x.id === id)!;
      return c.loss ? { ...c, loss: PRACTICE_LOSS } : c;
    });
  const here = active(g);
  const key = `${g.trip}${g.dir}`;
  const notes: string[] = (g.drawNotes = []);
  const awed = (g.awe ?? 0) > 0;
  if (awed) g.awe = (g.awe ?? 0) - 1;
  const calm = (c: EventCard) => !awed || c.cat !== 'bandit';
  let pool = EVENTS.filter((c) => calm(c) && !c.lux && !c.practice && c.good !== 'recruit' && (c.fromTrip ?? 0) <= g.trip && (c.onTrip === undefined || c.onTrip === g.trip) && (!c.legs.length || c.legs.includes(leg)) && (!c.who || (c.whoAll ? c.who.every((p) => here.includes(p)) : c.who.some((p) => here.includes(p)))) && feudOk(g, c));
  // Each pair gets at most one pair event per round trip; any card about particular people once per one-way journey.
  pool = pool.filter((c) => (!c.whoAll || g.pairTrip?.[pairKey(c)] !== g.trip) && (!(c.who || c.onTrip) || !g.whoSeen?.includes(c.id)));
  let n = HARD_LEGS.includes(leg) ? 2 : 1;
  const guide = n > 1 && g.shortKey !== key ? onRoad(g, 'shortcut') : undefined;
  if (guide) {
    n--;
    g.shortKey = key;
    notes.push(tx(`${NAME[guide]}领着抄近路，这段难走的路少碰一件事`, `${NAME[guide]} takes a shortcut: one event fewer on this hard leg`));
  }
  const out: EventCard[] = [];
  for (let i = 0; i < n && pool.length; i++) {
    const c = pickWeighted(pool, (x) => cardWeight(g, x), rng);
    out.push(c);
    pool = pool.filter((x) => x !== c);
    if (c.onTrip) g.whoSeen = [...(g.whoSeen ?? []), c.id];
    if (c.who) {
      g.whoSeen = [...(g.whoSeen ?? []), c.id];
      const t = g.trips[g.trips.length - 1];
      if (t) for (const p of c.who.filter((x) => here.includes(x))) t.storyBy = { ...t.storyBy, [p]: (t.storyBy?.[p] ?? 0) + 1 };
    }
    if (c.whoAll) {
      const k = pairKey(c);
      g.pairTrip = { ...g.pairTrip, [k]: g.trip };
      pool = pool.filter((x) => !x.whoAll || pairKey(x) !== k);
    }
  }
  // The archer's falcon scouts ahead on open ground: the first bad card is drawn again.
  const hawk = FALCON_LEGS.includes(leg) && g.falconKey !== key ? onRoad(g, 'falcon') : undefined;
  const badAt = out.findIndex((c) => c.cat !== 'good' && c.cat !== 'trait');
  if (hawk && badAt >= 0 && pool.length) {
    g.falconKey = key;
    const old = out[badAt];
    out[badAt] = { ...pickWeighted(pool, (x) => cardWeight(g, x), rng), scouted: old.name };
  }
  if (awed) notes.push(tx('马贼认得炽俟啜的响箭，这段路没人敢来', 'Thieves know Chisi Chuo’s whistling arrow, and no one dares come here'));
  // Dangerous legs of the times: one extra card of that kind of trouble.
  for (const p of perilsOn(g, leg)) {
    if (!calm({ cat: p.cat } as EventCard)) continue;
    const ok = (c: EventCard) => c.cat === p.cat && !c.lux && !c.practice && !c.who && !c.onTrip && (c.fromTrip ?? 0) <= g.trip && !out.includes(c);
    let more = EVENTS.filter((c) => ok(c) && (!c.legs.length || c.legs.includes(leg)));
    if (!more.length) more = EVENTS.filter(ok);
    if (more.length) out.push({ ...pickWeighted(more, (x) => cardWeight(g, x), rng), peril: tx(`险段，${p.why}`, `Dangerous stretch: ${p.why}`) });
  }
  // Rough times: a chance of one more bad card of any kind on every leg.
  const rough = situation(g)?.rough ?? 0;
  if (rough && rng() < rough) {
    const ok = (c: EventCard) => calm(c) && c.cat !== 'good' && c.cat !== 'trait' && !c.lux && !c.practice && !c.who && !c.onTrip && (c.fromTrip ?? 0) <= g.trip && (!c.legs.length || c.legs.includes(leg)) && !out.includes(c);
    const more = EVENTS.filter(ok);
    if (more.length) out.push({ ...pickWeighted(more, (x) => cardWeight(g, x), rng), peril: tx(`世道乱，${situation(g).title}`, `Hard times: ${situation(g).title}`) });
  }
  // A barter is decided by the player after the leg's other cards, so it always comes last.
  out.sort((a, b) => Number(a.good === 'barter') - Number(b.good === 'barter'));
  // Luxury goods catch eyes: half the time an extra card comes for them.
  if (rng() < luxChance(g.cargo, !!onRoad(g, 'escort'))) {
    const lux = EVENTS.filter((c) => c.lux && calm(c));
    if (lux.length) out.push(lux[Math.floor(rng() * lux.length)]);
  }
  return out;
}

/** Once per one-way journey each: the archer chases bandits down, the old camels find their way back. */
function recoverLoss(g: Game, cat: Category, had: Cargo, stats: TripStats, parts: string[]) {
  const lostMap = (Object.keys(had) as GoodId[]).map((k) => [k, (had[k] ?? 0) - (g.cargo[k] ?? 0)] as const).filter(([, n]) => n > 0);
  const total = lostMap.reduce((a, [, n]) => a + n, 0);
  if (!total) return;
  const chaser = cat === 'bandit' && !g.chased ? onRoad(g, 'chase') : undefined;
  const finder = !chaser && !g.recovered ? onRoad(g, 'recover') : undefined;
  if (!chaser && !finder) return;
  let n = chaser ? total : Math.min(total, statsOf(g, finder!).recover);
  const back = n;
  // The dearest loads come back first.
  for (const [k, m] of [...lostMap].sort((a, b) => GOOD[b[0]].sell - GOOD[a[0]].sell)) {
    const t = Math.min(m, n);
    if (t) g.cargo[k] = (g.cargo[k] ?? 0) + t;
    n -= t;
  }
  stats.lostCargo -= back;
  if (chaser) {
    g.chased = true;
    parts.push(tx(`${NAME[chaser]}带人追上去，${back} 驮货全夺回来了`, `${NAME[chaser]} gives chase and wins back all ${back} load${back === 1 ? '' : 's'}`));
  } else {
    g.recovered = true;
    parts.push(tx(`走散的骆驼认得路，自己找回来 ${back} 驮`, `The stray camels know the way and bring back ${back} load${back === 1 ? '' : 's'}`));
  }
}

/** The dangerous-leg rules that apply on this leg now. */
export function perilsOn(g: Game, leg: number): Peril[] {
  const s = situation(g);
  if (onRoad(g, 'avoidPeril')) return [];
  return (s.perils ?? []).filter((p) => p.legs.includes(leg) && (!p.dir || p.dir === g.dir));
}

const pairKey = (c: EventCard) => [...(c.who ?? [])].sort().join('+');

/** The quarrel comes first; the duel only on a later round trip, once. */
function feudOk(g: Game, c: EventCard): boolean {
  if (c.good === 'feud') return !g.feudTrip;
  if (c.good === 'duel') return !!g.feudTrip && g.feudTrip < g.trip && !g.feudDone;
  return true;
}

/** Chance per leg of an extra 招眼 card: the larger the luxury share of the load, the likelier. */
/** Legs near the Karluk pastures north of the Tianshan, where the archer can call his kinsmen. */
export const KIN_LEGS = [4, 5];
/** Open ground where the archer's falcon can scout: the Hexi corridor and the Moheyan desert. */
export const FALCON_LEGS = [2, 3];

/** Whether someone on the road guards the luxury goods. */
export const escortOn = (g: Game) => !!onRoad(g, 'escort');

export function luxChance(c: Cargo, escort = false): number {
  const total = cargoCount(c);
  const lux = (Object.keys(c) as GoodId[]).reduce((a, k) => a + (GOOD[k].lux ? (c[k] ?? 0) : 0), 0);
  return total ? ((escort ? 0.5 : 1) * LUX_MAX_CHANCE * lux) / total : 0;
}
export const LUX_MAX_CHANCE = 0.8;

/** How each helping card stops the next bad one. */
const CONVOY_TEXT: Record<string, string> = {
  jieban: tx('同行的驼队人多，一起挡住了', 'Two caravans together were enough to stop it'),
  jiubu: tx('安西旧部的老兵还在护送，挡住了', 'The Anxi veterans are still with you and stopped it'),
  baie: tx('白额领着走旧道，绕开了', 'White Brow took the old track around it'),
  jiuzhang: tx('镇将派来的骑兵护着，挡住了', 'The commander’s horsemen stopped it'),
  chishu: tx('跟着传敕书的官差，没人敢拦', 'With the imperial couriers along, no one dares stop you'),
  gaijiayun: tx('大军就在前头，挡住了', 'The great army is just ahead and stopped it'),
  jincheng: tx('吐蕃使团同行，游骑不敢来犯', 'With the Tibetan embassy along, raiders stay away'),
  cefeng: tx('册使的旌节一亮，没人敢拦', 'One look at the envoys’ banners, and no one dares stop you'),
  bijian: tx('张怀义和炽俟啜并肩挡住了', 'Zhang Huaiyi and Chisi Chuo stopped it side by side'),
};

const NAME = Object.fromEntries(PEOPLE.map((p) => [p.id, p.name])) as Record<PersonId, string>;

function resolve(g: Game, card: EventCard, stats: TripStats, rng: Rng): CardResult {
  if (card.cat === 'good' || card.cat === 'trait') {
    switch (card.good) {
      case 'money': {
        const amt = card.amount ?? 0;
        const paid = amt < 0 ? -Math.min(-amt, Math.max(0, g.money)) : amt;
        g.money += paid;
        if (amt > 0) stats.earned += amt;
        return { card: card.id, outcome: amt >= 0 ? tx(`得 ${amt} 银钱`, `Got ${amt} silver`) : paid ? tx(`罚了 ${-paid} 银钱`, `Fined ${-paid} silver`) : tx('身上没钱，挨了顿骂', 'No silver on you, so you only got a scolding'), tone: amt >= 0 ? 'good' : 'bad' };
      }
      case 'convoy':
        g.convoy = card.id;
        return { card: card.id, outcome: tx('下一张坏事会自动挡住', 'The next trouble will be blocked by itself'), tone: 'good' };
      case 'heal': {
        const any = Object.values(g.hurt).some((h) => h);
        g.hurt = {};
        // Half of each person's own slots come back, rounded up; the rest waits for the end of the journey.
        const charges: Partial<Record<PersonId, number>> = { ...g.charges };
        for (const p of active(g)) charges[p] = Math.min(slots(g, p), chargesLeft(g, p) + Math.ceil(slots(g, p) / 2));
        g.charges = charges;
        return { card: card.id, outcome: any ? tx('受伤的人都好了，每人补一半技能格', 'All injuries heal, and everyone gets half their skill slots back') : tx('大家睡了个好觉，每人补一半技能格', 'A good sleep: everyone gets half their skill slots back'), tone: 'good' };
      }
      case 'festival':
        g.festival = true;
        return { card: card.id, outcome: tx('这一趟终点卖价 +10%', 'Sale prices +10% at the end of this journey'), tone: 'good' };
      case 'buyer': {
        const have = (Object.keys(g.cargo) as GoodId[]).sort((a, b) => GOOD[b].sell - GOOD[a].sell);
        if (!have.length) return { card: card.id, outcome: tx('可惜驮子是空的', 'A pity, the packs are empty'), tone: 'good' };
        const k = have[0];
        // A buyer on the road pays a little over the usual price, and not always the same.
        const price = Math.round(GOOD[k].sell * (1.05 + rng() * 0.2) * (1 + sellBonus(g)));
        g.cargo[k] = (g.cargo[k] ?? 0) - 1;
        if (!g.cargo[k]) delete g.cargo[k];
        g.money += price;
        stats.earned += price;
        return { card: card.id, outcome: tx(`卖掉 1 驮${GOOD[k].name}，得 ${price} 银钱（平常约 ${GOOD[k].sell}）`, `Sold 1 load of ${GOOD[k].name} for ${price} silver (usually about ${GOOD[k].sell})`), tone: 'good' };
      }
      case 'xp': {
        const to = (card.xpTo ?? card.who ?? []).filter((p) => g.team.includes(p));
        for (const p of to) g.xp[p] = (g.xp[p] ?? 0) + (card.amount ?? 1);
        return { card: card.id, outcome: tx(`${to.map((p) => NAME[p]).join('、')}${to.length > 1 ? '各' : ''} +${card.amount ?? 1} 阅历`, `${to.map((p) => NAME[p]).join(', ')}${to.length > 1 ? ' each' : ''} +${card.amount ?? 1} XP`), tone: 'good' };
      }
      case 'charge': {
        const to = (card.who ?? []).filter((p) => active(g).includes(p));
        for (const p of to) g.charges = { ...g.charges, [p]: Math.min(slots(g, p), chargesLeft(g, p) + 1) };
        return { card: card.id, outcome: tx(`${to.map((p) => NAME[p]).join('、')}各补回一格技能`, `${to.map((p) => NAME[p]).join(', ')}: one skill slot back each`), tone: 'good' };
      }
      case 'feud': {
        g.feudTrip = g.trip;
        const to = (card.who ?? []).filter((p) => active(g).includes(p));
        for (const p of to) g.charges = { ...g.charges, [p]: Math.max(0, chargesLeft(g, p) - 1) };
        return { card: card.id, outcome: tx('两人这一程各少一格技能。下一趟再一起带上，也许能和解', 'Both have one skill slot fewer this journey. Take them together next trip and they may make peace'), tone: 'bad' };
      }
      case 'duel': {
        g.feudDone = true;
        for (const p of card.who ?? []) if (g.team.includes(p)) g.xp[p] = (g.xp[p] ?? 0) + 1;
        g.convoy = card.id;
        return { card: card.id, outcome: tx('两人各 +1 阅历，下一张坏事两人并肩挡住', 'Both +1 XP, and side by side they block the next trouble'), tone: 'good' };
      }
      case 'barter': {
        const get = card.offers!;
        const have = (Object.keys(g.cargo) as GoodId[]).filter((k) => k !== get && !GOOD[k].tribute && (g.cargo[k] ?? 0) > 0);
        if (!have.length) return { card: card.id, outcome: tx('可惜驮子是空的，换不成', 'A pity, the packs are empty: nothing to trade'), tone: 'good' };
        const give = have[Math.floor(rng() * have.length)];
        const n = Math.min(g.cargo[give] ?? 0, 1 + Math.floor(rng() * 3));
        // Taken at once (lolo: no need to ask). Worth 1 to 1.5 times what you give, at the usual prices.
        const m = Math.max(1, Math.ceil((n * GOOD[give].sell * (1 + rng() * 0.5)) / GOOD[get].sell));
        g.cargo[give] = (g.cargo[give] ?? 0) - n;
        if (!g.cargo[give]) delete g.cargo[give];
        g.cargo[get] = (g.cargo[get] ?? 0) + m;
        return {
          card: card.id,
          outcome: tx(`拿 ${n} 驮${GOOD[give].name}（约值 ${n * GOOD[give].sell}）换来 ${m} 驮${GOOD[get].name}（约值 ${m * GOOD[get].sell}）`, `Gave ${n} load${n === 1 ? '' : 's'} of ${GOOD[give].name} (worth about ${n * GOOD[give].sell}) for ${m} load${m === 1 ? '' : 's'} of ${GOOD[get].name} (about ${m * GOOD[get].sell})`),
          tone: 'good',
        };
      }
    }
    return { card: card.id, outcome: card.goodText ?? '', tone: 'good' };
  }
  const cat = card.cat as BlockCategory;
  if (g.convoy) {
    const from = g.convoy;
    g.convoy = false;
    stats.blocked++;
    return { card: card.id, blockedBy: 'convoy', outcome: CONVOY_TEXT[String(from)] ?? tx('有人帮忙，一起挡住了', 'With help, you stopped it together'), tone: 'ok' };
  }
  // Everyone on the road who can block this kind; slots are shared across all kinds a person blocks.
  if (cat === 'official' && g.favorTrip === g.trip) {
    stats.blocked++;
    return { card: card.id, blockedBy: 'convoy', outcome: tx('拿出鸿胪寺的文书，官吏看了便放行', 'You show the court’s papers, and the officer waves you on'), tone: 'ok' };
  }
  const able = active(g).filter((p) => statsOf(g, p).blocks.includes(cat));
  // Take turns: whoever has the most slots left steps in, and not the same person twice running when it is a tie.
  const last = g.lastBlock?.[cat];
  const who = [...able].sort((a, b) => chargesLeft(g, b) - chargesLeft(g, a) || Number(a === last) - Number(b === last))[0];
  const here = who !== undefined;
  if (here && chargesLeft(g, who) > 0) {
    g.charges = { ...g.charges, [who]: chargesLeft(g, who) - 1 };
    g.lastBlock = { ...g.lastBlock, [cat]: who };
    if (cat === 'bandit' && statsOf(g, who).awe) g.awe = 2;
    g.xp[who]++;
    stats.blocked++;
    stats.blockedBy = { ...stats.blockedBy, [who]: (stats.blockedBy?.[who] ?? 0) + 1 };
    const left = chargesLeft(g, who);
    const loot = statsOf(g, who).loot;
    if (loot) {
      g.money += loot;
      stats.earned += loot;
      stats.lootBy = { ...stats.lootBy, [who]: (stats.lootBy?.[who] ?? 0) + loot };
    }
    const lootText = loot ? tx(`，缴获 ${loot} 银钱`, `, taking ${loot} silver`) : '';
    return { card: card.id, blockedBy: who, outcome: tx(`${NAME[who]}挡住了${lootText}（${left ? `还能挡 ${left} 次` : '技能格用完了'}）`, `${NAME[who]} blocked it${lootText} (${left ? `${left} blocks left` : 'no skill slots left'})`), tone: 'ok' };
  }
  // On the way with the master the lesson about goods never fails: he has some himself.
  if (cat === 'disease' && practiceOf(g.trip) && !(Object.keys(g.cargo) as GoodId[]).some((k) => GOOD[k].use === cat && (g.cargo[k] ?? 0) > 0)) {
    stats.blocked++;
    return { card: card.id, blockedBy: 'goods', outcome: tx('师傅匀出自己的一包麝香，躲过了', 'Your master gave up a packet of his own musk, and all stayed well'), tone: 'ok' };
  }
  // Once per round trip the Karluk archer calls his kinsmen; after they turn on the Tang at Talas, nobody comes.
  const kinKey = `${g.trip}${g.dir}`;
  const caller = g.kinTrip !== kinKey && KIN_LEGS.includes(legOf(g)) && !(g.trip === TRIPS && g.dir === 'back') ? onRoad(g, 'kin') : undefined;
  if (caller) {
    g.kinTrip = kinKey;
    stats.blocked++;
    stats.blockedBy = { ...stats.blockedBy, [caller]: (stats.blockedBy?.[caller] ?? 0) + 1 };
    const why = here ? tx(`${NAME[who]}的技能格用完了，`, `${NAME[who]} has no skill slots left. `) : '';
    return { card: card.id, blockedBy: caller, outcome: tx(`${why}${NAME[caller]}射出一支响箭，葛逻禄族人从草原上赶来，挡住了`, `${why}${NAME[caller]} shot a whistling arrow, and Karluk kinsmen came off the steppe and stopped it`), tone: 'ok' };
  }
  // Nobody could block it: spend one load of a good that serves against this kind, if any.
  const spare = (Object.keys(g.cargo) as GoodId[]).find((k) => GOOD[k].use === cat && (g.cargo[k] ?? 0) > 0);
  if (spare) {
    g.cargo[spare] = (g.cargo[spare] ?? 0) - 1;
    if (!g.cargo[spare]) delete g.cargo[spare];
    stats.blocked++;
    stats.goodsUsed = (stats.goodsUsed ?? 0) + 1;
    const why = here ? tx(`${NAME[who]}的技能格用完了，`, `${NAME[who]} has no skill slots left. `) : '';
    return { card: card.id, blockedBy: 'goods', outcome: tx(`${why}用掉 1 驮${GOOD[spare].name}，躲过了`, `${why}1 load of ${GOOD[spare].name} spent, trouble avoided`), tone: 'ok' };
  }
  stats.hit++;
  const loss = card.loss ?? {};
  const parts: string[] = [];
  if (here) parts.push(tx(`${NAME[who]}的技能格用完了`, `${NAME[who]} has no skill slots left`));
  let cargoN = loss.cargo ?? 0;
  const mender = onRoad(g, 'weatherSafe') ?? onRoad(g, 'weatherHalf');
  if (cargoN && cat === 'weather' && mender) {
    const before = cargoN;
    cargoN = statsOf(g, mender).weatherSafe ? 0 : Math.floor(cargoN / 2);
    if (cargoN < before) parts.push(tx(`${NAME[mender]}护住了货，少丢 ${before - cargoN} 驮`, `${NAME[mender]} protected the goods: ${before - cargoN} fewer loads lost`));
  }
  const had: Cargo = { ...g.cargo };
  if (loss.lux) {
    // Thieves go for the luxury loads first.
    const luxKeys = (Object.keys(g.cargo) as GoodId[]).filter((k) => GOOD[k].lux && (g.cargo[k] ?? 0) > 0);
    let lost = 0;
    for (let i = 0; i < loss.lux && luxKeys.length; i++) {
      const k = luxKeys[0];
      g.cargo[k] = (g.cargo[k] ?? 0) - 1;
      lost++;
      if (!g.cargo[k]) {
        delete g.cargo[k];
        luxKeys.shift();
      }
    }
    stats.lostCargo += lost;
    if (lost) parts.unshift(tx(`被抢走 ${lost} 驮贵货`, `${lost} load${lost === 1 ? '' : 's'} of luxury goods stolen`));
  }
  // A card never takes more than half of what is left, so one bad leg cannot wipe the caravan out.
  cargoN = Math.min(cargoN, Math.floor(loadCount(g.cargo) / 2));
  if (cargoN) {
    const broke = (g.cargo.ci ?? 0) > 0;
    const lost = removeRandomCargo(g.cargo, cargoN, rng);
    stats.lostCargo += lost;
    if (lost) parts.unshift(broke ? tx(`丢了 ${lost} 驮货（瓷器先碎）`, `Lost ${lost} load${lost === 1 ? '' : 's'} (porcelain broke first)`) : tx(`丢了 ${lost} 驮货`, `Lost ${lost} load${lost === 1 ? '' : 's'}`));
  }
  recoverLoss(g, cat, had, stats, parts);
  // Horses die of bad weather and sickness, unless the camel man is there to look after them.
  if ((cat === 'weather' || cat === 'disease') && (g.cargo.ma ?? 0) > 0) {
    if (active(g).includes('camel')) parts.push(tx('骨咄禄照看着，马没事', 'Kutlug looked after the horses, all safe'));
    else {
      g.cargo.ma = (g.cargo.ma ?? 0) - 1;
      if (!g.cargo.ma) delete g.cargo.ma;
      stats.lostCargo++;
      parts.push(tx('死了一匹马', 'One horse died'));
    }
  }
  const fine = cat === 'official' && loss.money ? (situation(g).fine ?? 0) : 0;
  if (loss.money) {
    const half = cat === 'official' ? onRoad(g, 'halfFine') : undefined;
    const ask = half ? Math.ceil((loss.money + fine) / 2) : loss.money + fine;
    const paid = Math.min(ask, Math.max(0, g.money));
    if (half) parts.push(tx(`${NAME[half]}拿小块玉打点，要价减半`, `${NAME[half]} smoothed things with small jades: demand halved`));
    g.money -= paid;
    parts.push(paid ? tx(`花掉 ${paid} 银钱`, `Paid ${paid} silver`) : tx('身上没钱，只挨了顿骂', 'No silver on you, so you only got a scolding'));
  }
  const rested: PersonId[] = [];
  if (loss.hurt) {
    const pool = active(g);
    const medic = onRoad(g, 'medic');
    const hurtWho: PersonId[] = [];
    const lostSlot: PersonId[] = [];
    for (let i = 0; i < loss.hurt && pool.length; i++) {
      const p = pool.splice(Math.floor(rng() * pool.length), 1)[0];
      hurtWho.push(p);
      stats.hurtBy = { ...stats.hurtBy, [p]: (stats.hurtBy?.[p] ?? 0) + 1 };
      let h = (g.hurt[p] ?? 0) + 1;
      const saver = h >= 2 && !g.rescued ? onRoad(g, 'rescue') : undefined;
      if (saver) {
        g.rescued = true;
        h = 1;
        parts.push(tx(`${NAME[p]}差点病倒，${NAME[saver]}把人救了回来`, `${NAME[p]} nearly fell sick, but ${NAME[saver]} saved them`));
      }
      if (h >= 2) {
        g.resting.push(p);
        delete g.hurt[p];
        rested.push(p);
      } else {
        g.hurt[p] = Math.min(h, 1);
        // A hurt blocker loses one skill slot for the rest of this one-way journey.
        if (!medic && slots(g, p) > 0 && chargesLeft(g, p) > 0) {
          g.charges = { ...g.charges, [p]: chargesLeft(g, p) - 1 };
          lostSlot.push(p);
        }
      }
    }
    if (hurtWho.length) {
      const cost = medic ? 0 : Math.min(HURT_COST * hurtWho.length, Math.max(0, g.money));
      g.money -= cost;
      parts.push(tx(`${hurtWho.map((p) => NAME[p]).join('、')}受了伤${cost ? `，药钱 ${cost}` : ''}`, `${hurtWho.map((p) => NAME[p]).join(', ')} hurt${cost ? `, medicine ${cost}` : ''}`));
    }
    else parts.push(tx('你咬牙挺过去了', 'You gritted your teeth and pulled through'));
    if (lostSlot.length) parts.push(tx(`${lostSlot.map((p) => NAME[p]).join('、')}掉了一格技能`, `${lostSlot.map((p) => NAME[p]).join(', ')}: one skill slot lost`));
    if (rested.length) parts.push(tx(`${rested.map((p) => NAME[p]).join('、')}病倒离队，下一趟也去不了`, `${rested.map((p) => NAME[p]).join(', ')} fell sick, left the team and will miss the next trip`));
  }
  return { card: card.id, outcome: parts.join(tx('；', '; ')) || tx('有惊无险', 'A scare, but no harm done'), tone: 'bad', rested };
}

export function offerText(o: Offer): string {
  return tx(`想用 ${o.m} 驮${GOOD[o.get].name}（约值 ${o.m * GOOD[o.get].sell}）换你 ${o.n} 驮${GOOD[o.give].name}（约值 ${o.n * GOOD[o.give].sell}）`, `Offers ${o.m} load${o.m === 1 ? '' : 's'} of ${GOOD[o.get].name} (worth about ${o.m * GOOD[o.get].sell}) for ${o.n} load${o.n === 1 ? '' : 's'} of your ${GOOD[o.give].name} (about ${o.n * GOOD[o.give].sell})`);
}

/** How many people may leave Chang'an with the caravan. */
/** The levy that applies to the round trip being planned or walked (in camp, that is the next one). */
/** The levy in force now. The grain is delivered on the way out, so the loads come back free for the journey home. */
export const levyOn = (g: Game) => {
  const on = (g.phase === 'camp' ? g.trip + 1 : g.trip) === LEVY.trip ? g.levy : undefined;
  return on === 'slots' && g.phase !== 'camp' && g.dir === 'back' ? undefined : on;
};
export const teamSize = (g: Game) => (g.seat ? 4 : 3) - (levyOn(g) === 'person' ? 1 : 0);
/** Loads of tribute carried for the king of Kang on this journey home. */
export const tributeLoads = (g: Game) => (g.trip === TRIBUTE.trip && g.dir === 'back' ? TRIBUTE.loads : 0);
export const canBuySeat = (g: Game) => !g.seat && g.phase === 'camp' && g.trip >= SEAT_FROM_TRIP && g.money >= SEAT_COST;

/** One-time purchase in camp: a camel and its gear, one more seat for good. */
export function buySeat(g0: Game): Game {
  if (!canBuySeat(g0)) return g0;
  return { ...g0, seat: true, money: g0.money - SEAT_COST };
}

/** Someone met on the road joins the caravan at once, as an extra member for the rest of this round trip. */
export function recruit(g0: Game, p: PersonId): Game {
  if (g0.recruit || !RECRUITS.includes(p)) return g0;
  const g: Game = structuredClone(g0);
  g.recruit = p;
  g.team = [...g.team, p];
  g.level[p] ??= 1;
  g.xp[p] ??= 0;
  g.log = (g.log ?? []).map((e) => (e.card === 'recruit' ? { ...e, text: tx(`${NAME[p]}入伙了`, `${NAME[p]} has joined`) } : e));
  return g;
}

/** Whether this person can be picked at all yet. */
export const met = (g: Game, p: PersonId) => (!PERSON[p].joinTrip || g.recruit === p) && !g.gone?.includes(p);

/** After this many round trips in a row left behind, a person warns that they will leave. */
export const BENCH_LIMIT = 3;

/** People who leave if they are passed over once more. */
export const atRisk = (g: Game): PersonId[] =>
  PEOPLE.filter((p) => met(g, p.id) && !unavailable(g).includes(p.id) && (g.bench?.[p.id] ?? 0) >= BENCH_LIMIT).map((p) => p.id);

/** Counts who was left behind; people kept home by sickness or family keep their count as it is. */
function countBench(g: Game, team: PersonId[]): Partial<Record<PersonId, number>> {
  const out = { ...g.bench };
  const off = unavailable(g);
  for (const p of PEOPLE) {
    if (!met(g, p.id)) continue;
    if (team.includes(p.id)) out[p.id] = 0;
    else if (!off.includes(p.id)) out[p.id] = (out[p.id] ?? 0) + 1;
  }
  return out;
}

/** Takes a barter after the leg. Does nothing if the goods are no longer there. */
export function barter(g0: Game, o: Offer): Game {
  if ((g0.cargo[o.give] ?? 0) < o.n) return g0;
  const g: Game = structuredClone(g0);
  g.cargo[o.give] = (g.cargo[o.give] ?? 0) - o.n;
  if (!g.cargo[o.give]) delete g.cargo[o.give];
  g.cargo[o.get] = (g.cargo[o.get] ?? 0) + o.m;
  const last = g.log?.[g.log.length - 1];
  g.log = [...(g.log ?? []), { from: last?.from ?? g.pos, to: last?.to ?? g.pos, tone: 'note', text: tx(`换了：${o.n} 驮${GOOD[o.give].name} → ${o.m} 驮${GOOD[o.get].name}`, `Traded: ${o.n} load${o.n === 1 ? '' : 's'} of ${GOOD[o.give].name} → ${o.m} load${o.m === 1 ? '' : 's'} of ${GOOD[o.get].name}`) }];
  return g;
}

/** Walks one leg. Returns the result and the game after it; `g` is not changed. */
export function runLeg(g0: Game, rng: Rng = Math.random): { result: LegResult; next: Game } {
  const g: Game = structuredClone(g0);
  const leg = legOf(g);
  const from = g.pos;
  const to = nextPos(g);
  const stats = g.trips[g.trips.length - 1];
  const cards = drawCards(g, leg, rng).map((c) => {
    const res = resolve(g, c, stats, rng);
    if (c.peril) res.peril = c.peril;
    if (c.scouted) res.scouted = c.scouted;
    res.after = structuredClone({ money: g.money, cargo: g.cargo, hurt: g.hurt, resting: g.resting, charges: g.charges });
    return res;
  });
  const notes: string[] = [...(g.drawNotes ?? [])];
  g.drawNotes = undefined;
  const food = foodCost(g);
  g.money -= food;
  const hunter = onRoad(g, 'perLeg');
  if (hunter) {
    const got = statsOf(g, hunter).perLeg;
    g.money += got;
    notes.push(tx(`${NAME[hunter]}路上打猎，换得 ${got} 银钱`, `${NAME[hunter]} hunted on the way and earned ${got} silver`));
  }
  if (g.money < 0) {
    let got = 0;
    const sellable = () => (Object.keys(g.cargo) as GoodId[]).filter((k) => !GOOD[k].tribute && (g.cargo[k] ?? 0) > 0);
    while (g.money < 0 && sellable().length) {
      const k = sellable().sort((a, b) => GOOD[a].sell - GOOD[b].sell)[0];
      g.cargo[k] = (g.cargo[k] ?? 0) - 1;
      if (!g.cargo[k]) delete g.cargo[k];
      const p = Math.round(GOOD[k].sell / 2);
      g.money += p;
      got += p;
    }
    if (got) notes.push(tx(`钱不够买粮水，半价卖货得 ${got} 银钱`, `Not enough silver for food: goods sold at half price for ${got} silver`));
    if (g.money < 0) {
      g.money = 0;
      notes.push(tx('粮水是赊的，到下一站再说', 'Food and water on credit; settle it at the next stop'));
    }
  }
  g.pos = to;
  g.month += 2;
  if (g.trip === RECRUIT_TRIP && g.dir === 'out' && to === RECRUIT_CITY && !g.recruit) {
    cards.push({ card: 'recruit', outcome: tx('两个人里挑一个入伙', 'Two want to join. Pick one'), tone: 'good', recruit: RECRUITS, after: structuredClone({ money: g.money, cargo: g.cargo, hurt: g.hurt, resting: g.resting, charges: g.charges }) });
  }
  if (to === endCity(g)) {
    g.sale = makeSale(g, rng);
    g.phase = 'sale';
  }
  g.log = [
    ...(g.log ?? []),
    ...cards.map((c) => ({ from, to, card: c.card, tone: c.tone, text: c.outcome })),
    ...notes.map((n) => ({ from, to, tone: 'note' as const, text: n })),
  ];
  return { result: { leg, from, to, cards, food, notes }, next: g };
}

function makeSale(g: Game, rng: Rng): Sale {
  const city = g.pos;
  const cityId = city === 0 ? 'changan' : 'samarkand';
  const pool = MARKETS.filter((m) => m.city === cityId);
  // Nothing odd happens to prices while learning the trade.
  const market: MarketCard = practiceOf(g.trip) ? pool.find((m) => !m.sell && !m.buy)! : pool[Math.floor(rng() * pool.length)];
  const notes: string[] = [];
  const bonus = sellBonus(g);
  if (bonus) notes.push(tx(`米娑匐讨价还价，卖价 +${Math.round(bonus * 100)}%`, `Mi Suofu’s bargaining: sale prices +${Math.round(bonus * 100)}%`));
  if (g.festival) notes.push(tx('赛祆神时谈好的买家，卖价 +10%', 'Buyers met at the fire festival: sale prices +10%'));
  if (city === 0 && shopIncome(g)) notes.push(tx(`西市铺子这两年的进账 ${SHOP_INCOME} 银钱`, `The Western Market shop earned ${SHOP_INCOME} silver while you were away`));
  const carriers = carriersOn(g);
  const cxp = carrierXp(g);
  if (carriers.length && cxp) notes.push(tx(`平安运到 ${cargoCount(g.cargo)} 驮，${carriers.map((p) => NAME[p]).join('、')}${carriers.length > 1 ? '各' : ''} +${cxp} 阅历`, `${cargoCount(g.cargo)} load${cargoCount(g.cargo) === 1 ? '' : 's'} delivered: ${carriers.map((p) => NAME[p]).join(', ')}${carriers.length > 1 ? ' each' : ''} +${cxp} XP`));
  if (g.cargo.jing && active(g).some((p) => BUDDHISTS.includes(p))) notes.push(tx('队里有佛教徒，写经卖价 +30%', 'A Buddhist in the team: copied sutras +30%'));
  const lines: SaleLine[] = [];
  let extra = 0;
  if (city === 0 && g.trip === TRIBUTE.trip) {
    const got = g.cargo.gong ?? 0;
    extra = got ? Math.round((TRIBUTE.reward * got) / TRIBUTE.loads) : -TRIBUTE.penalty;
    notes.push(
      got === TRIBUTE.loads
        ? tx(`康国贡品 ${got} 驮全数送到，鸿胪寺赏 ${extra} 银钱，还发了文书：下一趟官吏不敢刁难`, `All ${got} load${got === 1 ? '' : 's'} of Kang tribute delivered. The court pays ${extra} silver and gives you papers: no trouble from officials next trip`)
        : got
          ? tx(`康国贡品只送到 ${got}/${TRIBUTE.loads} 驮，鸿胪寺赏 ${extra} 银钱`, `Only ${got}/${TRIBUTE.loads} load${TRIBUTE.loads === 1 ? '' : 's'} of Kang tribute delivered. The court pays ${extra} silver`)
          : tx(`康国贡品一驮都没送到，鸿胪寺罚 ${TRIBUTE.penalty} 银钱`, `None of the Kang tribute arrived. The court fines you ${TRIBUTE.penalty} silver`),
    );
  }
  for (const k of Object.keys(g.cargo) as GoodId[]) {
    const count = g.cargo[k] ?? 0;
    if (!count || GOOD[k].tribute) continue;
    const faith = GOOD[k].buddhist && active(g).some((p) => BUDDHISTS.includes(p)) ? 1 + GOOD[k].buddhist! : 1;
    const mult = (market.sell?.[k] ?? 1) * (0.9 + rng() * 0.2) * (1 + bonus) * (g.festival ? 1.1 : 1) * faith;
    lines.push({ good: k, count, price: Math.round(sellGuess(g, k, city) * mult) });
  }
  const total = lines.reduce((a, l) => a + l.count * l.price, 0) + extra;
  return { city, market: market.id, lines, total, notes };
}

/** What the shop at home earned; the master keeps that of the practice trips. */
export const shopIncome = (g: Game) => (practiceOf(g.trip) ? 0 : SHOP_INCOME);

/** At the end of the last practice trip the shop is yours: your starting money, and your share of the profit. */
export function handover(g: Game, money: number): { start: number; share: number } | undefined {
  if (g.trip !== 0 || g.dir !== 'back') return undefined;
  return { start: modeOf(g).start, share: Math.max(0, Math.round((money - PRACTICE_MONEY) * PRACTICE_SHARE)) };
}

/** Takes the money from the sale and moves on. */
/** People whose skill is carrying, not blocking: they learn from every load brought in safely. */
const carriersOn = (g: Game) => active(g).filter((p) => !PERSON[p].blocks.length && statsOf(g, p).cargo > 0);
const carrierXp = (g: Game) => (practiceOf(g.trip) ? 0 : Math.floor(cargoCount(g.cargo) / CARRY_XP_LOADS));

export function finishSale(g0: Game): Game {
  const g: Game = structuredClone(g0);
  const sale = g.sale!;
  const cxp = carrierXp(g);
  for (const p of carriersOn(g)) g.xp[p] = (g.xp[p] ?? 0) + cxp;
  if (g.pos === 0 && g.trip === TRIBUTE.trip && (g.cargo.gong ?? 0) >= TRIBUTE.loads) g.favorTrip = g.trip + 1;
  g.money = Math.max(0, g.money + sale.total);
  g.trips[g.trips.length - 1].earned += sale.total;
  g.cargo = {};
  g.festival = false;
  const market = MARKETS.find((m) => m.id === sale.market)!;
  g.buyMult = { ...market.buy };
  g.sale = undefined;
  if (g.dir === 'out') {
    // Rest at the far end: the hurt recover and every slot-holder gets one slot back.
    g.hurt = {};
    const charges: Partial<Record<PersonId, number>> = { ...g.charges };
    for (const p of active(g)) charges[p] = Math.min(slots(g, p), chargesLeft(g, p) + 1);
    g.charges = charges;
    g.dir = 'back';
    g.phase = 'load';
    return g;
  }
  const teach = active(g).reduce((a, p) => a + statsOf(g, p).teach, 0);
  for (const p of g.team) g.xp[p] += MEMBER_XP + (teach - statsOf(g, p).teach);
  const lesson = practiceOf(g.trip);
  g.pool += lesson?.pool ?? POOL_PER_TRIP;
  spillXp(g);
  g.money += shopIncome(g);
  const t = g.trips[g.trips.length - 1];
  if (t) t.endMoney = g.money;
  const mine = handover(g, g.money);
  if (mine) g.money = mine.start + mine.share;
  const next = lesson && practiceOf(g.trip + 1);
  if (next) return { ...g, trip: g.trip + 1, team: [...next.team], dir: 'out', phase: 'load', buyMult: {} };
  g.phase = g.trip >= TRIPS ? 'end' : 'camp';
  return g;
}

export function buyPrice(g: Game, k: GoodId): number {
  const off = active(g).reduce((a, p) => a + statsOf(g, p).discount, 0);
  const lesson = g.pos === 0 ? undefined : practiceOf(g.trip);
  // Western goods cost more the farther east they are bought.
  const base = lesson ? GOOD[k].sell * lesson.buyAt : GOOD[k].buy;
  return Math.round(base * (g.buyMult[k] ?? 1) * (1 - off));
}

/** The usual selling price of a good in the city where this journey ends (or in `city`). */
export function sellGuess(g: Game, k: GoodId, city = endCity(g)): number {
  const lesson = city === 0 ? undefined : practiceOf(g.trip);
  return Math.round(GOOD[k].sell * (lesson?.sellAt ?? 1));
}

/** The most loads of a good to be had, where there is a limit. */
export const stockOf = (g: Game, k: GoodId): number | undefined => (practiceOf(g.trip) ? PRACTICE_STOCK : GOOD[k].horse);

/** Luxury goods reach the market from this round trip on. */
export const LUX_FROM_TRIP = 3;
export const luxOpen = (g: Game) => g.trip >= LUX_FROM_TRIP;
export const goodsHere = (g: Game) => {
  const lesson = practiceOf(g.trip);
  return GOODS.filter(
    (x) => x.from === (g.pos === 0 ? 'changan' : 'samarkand') && !x.tribute && (lesson ? lesson.goods.includes(x.id) : (!x.lux || luxOpen(g)) && (x.fromTrip ?? 0) <= g.trip),
  );
};

const snapshot = (g: Game): Game => ({ ...g, before: undefined });

/** Back from loading in Chang'an to where the team was picked; the loads are not kept. */
export const canGoBack = (g: Game) => g.phase === 'load' && g.dir === 'out' && !!g.before;
export const goBack = (g: Game): Game => g.before ?? g;

export function setTeam(g0: Game, team: PersonId[]): Game {
  return { ...g0, before: g0.phase === 'draft' ? snapshot(g0) : g0.before, team, phase: 'load', buyMult: g0.phase === 'draft' ? {} : g0.buyMult, bench: g0.phase === 'draft' ? countBench(g0, team) : g0.bench };
}

/** Leaves the camp in Chang'an for a new trip. */
export function startTrip(g0: Game): Game {
  const g: Game = structuredClone(g0);
  g.phase = 'travel';
  g.log = [];
  g.goneNow = undefined;
  // Slots are full when leaving Chang'an; on the way back they carry over from the outbound journey.
  g.whoSeen = [];
  g.chased = g.recovered = g.rescued = undefined;
  g.before = undefined;
  if (g.dir === 'out') g.charges = {};
  if (tributeLoads(g)) g.cargo = { ...g.cargo, gong: tributeLoads(g) };
  if (g.dir === 'out') g.trips.push({ blocked: 0, hit: 0, lostCargo: 0, earned: 0, startMoney: g.money + cargoCost(g), team: [...g.team], blockedBy: {}, goodsUsed: 0 });
  return g;
}

function cargoCost(g: Game): number {
  return (Object.keys(g.cargo) as GoodId[]).reduce((a, k) => a + (g.cargo[k] ?? 0) * buyPrice(g, k), 0);
}

export function enterCamp(g0: Game, rng: Rng = Math.random): Game {
  // Already done for this camp (the page was reloaded): keep who is away and who is sick.
  if (g0.campTrip === g0.trip) return g0;
  const g: Game = structuredClone(g0);
  g.campTrip = g.trip;
  spillXp(g);
  g.campStart = structuredClone({ level: g.level, picks: g.picks, xp: g.xp, pool: g.pool });
  g.recovering = g.resting;
  g.resting = [];
  g.hurt = {};
  // Someone from the last caravan has business at home and must sit this trip out.
  const fit = g.team.filter((p) => !g.recovering!.includes(p));
  // After the trips with the master everyone is free.
  g.away = fit.length && g.trip >= 1 ? fit[Math.floor(rng() * fit.length)] : undefined;
  // Every trip the team is picked afresh.
  g.team = [];
  return g;
}

/** Undoes every upgrade bought in this camp: 阅历 goes back where it came from. */
export const upgradedInCamp = (g: Game) => !!g.campStart && JSON.stringify(g.campStart.picks) !== JSON.stringify(g.picks);
export function resetUpgrades(g: Game): Game {
  if (!g.campStart) return g;
  return { ...g, ...structuredClone(g.campStart) };
}

/** People who cannot join the next round trip. */
export const unavailable = (g: Game): PersonId[] => [...(g.recovering ?? []), ...(g.away ? [g.away] : [])];

/** 阅历 the next level costs, and whether the person's own plus the shared pool cover it. */
export function canUpgrade(g: Game, p: PersonId): { ok: boolean; cost?: number; options?: [Upgrade, Upgrade] } {
  const l = g.level[p];
  if (l > UPGRADE_XP.length) return { ok: false };
  const cost = UPGRADE_XP[l - 1];
  return { ok: g.xp[p] + g.pool >= cost, cost, options: PERSON[p].upgrades[l - 1] };
}

/** Takes one of the two next-level choices. Spends the person's own 阅历 first, then the pool. */
export function upgrade(g0: Game, p: PersonId, choice: string): Game {
  const { ok, cost, options } = canUpgrade(g0, p);
  if (!ok || !cost || !options?.some((u) => u.id === choice)) return g0;
  const g: Game = structuredClone(g0);
  const own = Math.min(g.xp[p], cost);
  g.xp[p] -= own;
  g.pool -= cost - own;
  g.level[p]++;
  g.picks[p] = [...(g.picks[p] ?? []), choice];
  spillXp(g);
  return g;
}

/** People at the top level cannot use 阅历 any more: theirs goes to the shared pool. */
function spillXp(g: Game) {
  for (const p of Object.keys(g.xp) as PersonId[]) {
    if (g.level[p] > UPGRADE_XP.length && g.xp[p] > 0) {
      g.pool += g.xp[p];
      g.xp[p] = 0;
    }
  }
}

/** After the camp: next trip, buying goods in Chang'an. */
export function leaveCamp(g0: Game, team: PersonId[]): Game {
  // Warned last time and still left behind: they find another caravan.
  const leaving = atRisk(g0).filter((p) => !team.includes(p));
  const bench = countBench(g0, team);
  for (const p of leaving) delete bench[p];
  // The practice trips do not count in the final report.
  const trips = practiceOf(g0.trip) ? [] : g0.trips;
  return { ...g0, trips, before: { ...snapshot(g0), team }, trip: g0.trip + 1, team, dir: 'out', phase: 'load', buyMult: {}, bench, gone: [...(g0.gone ?? []), ...leaving], goneNow: leaving };
}

/** Old saves have no mode: they were played at the old numbers (start 600, normal odds). */
export const modeOf = (g: Game) => (g.mode ? MODES[g.mode] : { name: tx('寻常', 'Ordinary'), text: '', start: 600, bad: 1 });
export const net = (g: Game) => g.money - modeOf(g).start;
