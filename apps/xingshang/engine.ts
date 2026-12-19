import {
  BASE_CAPACITY,
  BLOCKER,
  CITIES,
  EVENTS,
  FOOD,
  GOOD,
  GOODS,
  HARD_LEGS,
  MARKETS,
  SHOP_INCOME,
  START_MONEY,
  TRIPS,
  UPGRADE,
  type Category,
  type EventCard,
  type GoodId,
  type MarketCard,
  type PersonId,
} from './data';

export type Phase = 'draft' | 'load' | 'travel' | 'sale' | 'camp' | 'end';
export type Cargo = Partial<Record<GoodId, number>>;

export interface CardResult {
  card: string;
  /** Who stopped a bad card: a person, or the convoy. */
  blockedBy?: PersonId | 'convoy';
  /** Plain line of what happened to the caravan. */
  outcome: string;
  /** 'ok' = blocked or good, 'bad' = took the loss, 'meh' = loss but nothing to lose. */
  tone: 'ok' | 'bad' | 'good';
  rested?: PersonId[];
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
}

export interface Game {
  v: 1;
  phase: Phase;
  trip: number;
  dir: 'out' | 'back';
  /** City index 0..6 where the caravan stands. */
  pos: number;
  money: number;
  cargo: Cargo;
  team: PersonId[];
  level: Record<PersonId, number>;
  xp: Record<PersonId, number>;
  hurt: Partial<Record<PersonId, number>>;
  resting: PersonId[];
  convoy: boolean;
  festival: boolean;
  /** Months since departure; each leg takes two. */
  month: number;
  buyMult: Partial<Record<GoodId, number>>;
  sale?: Sale;
  trips: TripStats[];
}

const ZERO = { camel: 0, smith: 0, guard: 0, interp: 0, guide: 0, doctor: 0 } as Record<PersonId, number>;

export function newGame(): Game {
  return {
    v: 1,
    phase: 'draft',
    trip: 1,
    dir: 'out',
    pos: 0,
    money: START_MONEY,
    cargo: {},
    team: [],
    level: { camel: 1, smith: 1, guard: 1, interp: 1, guide: 1, doctor: 1 },
    xp: { ...ZERO },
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
const lv = (g: Game, p: PersonId) => (active(g).includes(p) ? g.level[p] : 0);

export function capacity(g: Game): number {
  const camel = lv(g, 'camel');
  const smith = lv(g, 'smith');
  return BASE_CAPACITY + (camel ? 2 + camel : 0) + (smith ? [0, 2, 3, 3][smith] : 0);
}

export const cargoCount = (c: Cargo) => Object.values(c).reduce((a, b) => a + (b ?? 0), 0);

export function sellBonus(g: Game): number {
  const i = lv(g, 'interp');
  return i ? [0, 0.1, 0.15, 0.2][i] : 0;
}

export function foodCost(g: Game): number {
  const gd = lv(g, 'guide');
  return FOOD[gd ? gd - 1 : 0];
}

export function season(month: number): { year: number; name: string } {
  const m = month % 12;
  return { year: 732 + Math.floor(month / 12), name: ['冬', '冬', '春', '春', '春', '夏', '夏', '夏', '秋', '秋', '秋', '冬'][m] };
}

export const legOf = (g: Game) => (g.dir === 'out' ? g.pos + 1 : g.pos);
export const nextPos = (g: Game) => (g.dir === 'out' ? g.pos + 1 : g.pos - 1);
const endCity = (g: Game) => (g.dir === 'out' ? 6 : 0);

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
    const units = (Object.keys(c) as GoodId[]).flatMap((k) => Array<GoodId>(c[k] ?? 0).fill(k));
    if (!units.length) break;
    const k = units[Math.floor(rng() * units.length)];
    c[k] = (c[k] ?? 0) - 1;
    if (!c[k]) delete c[k];
    removed++;
  }
  return removed;
}

function cardWeight(g: Game, c: EventCard): number {
  if (c.cat === 'good') return 0.5;
  if (c.cat === 'bandit' && lv(g, 'guard') >= 3) return 0.5;
  return 1;
}

export function drawCards(g: Game, leg: number, rng: Rng): EventCard[] {
  let pool = EVENTS.filter((c) => !c.legs.length || c.legs.includes(leg));
  const n = HARD_LEGS.includes(leg) ? 2 : 1;
  const out: EventCard[] = [];
  for (let i = 0; i < n && pool.length; i++) {
    const c = pickWeighted(pool, (x) => cardWeight(g, x), rng);
    out.push(c);
    pool = pool.filter((x) => x !== c);
  }
  return out;
}

const NAME: Record<PersonId, string> = {
  camel: '骨咄禄',
  smith: '何十三娘',
  guard: '张怀义',
  interp: '米娑匐',
  guide: '白苏伐',
  doctor: '安诺娑',
};

function resolve(g: Game, card: EventCard, stats: TripStats, rng: Rng): CardResult {
  if (card.cat === 'good') {
    switch (card.good) {
      case 'convoy':
        g.convoy = true;
        return { card: card.id, outcome: '下一张坏事会自动挡住', tone: 'good' };
      case 'heal': {
        const any = Object.values(g.hurt).some((h) => h);
        g.hurt = {};
        return { card: card.id, outcome: any ? '受伤的人都好了' : '大家好好睡了一觉', tone: 'good' };
      }
      case 'festival':
        g.festival = true;
        return { card: card.id, outcome: '这一趟终点卖价 +10%', tone: 'good' };
      case 'buyer': {
        const have = (Object.keys(g.cargo) as GoodId[]).sort((a, b) => GOOD[b].sell - GOOD[a].sell);
        if (!have.length) return { card: card.id, outcome: '可惜驮子是空的', tone: 'good' };
        const k = have[0];
        const price = Math.round(GOOD[k].sell * (1 + sellBonus(g)));
        g.cargo[k] = (g.cargo[k] ?? 0) - 1;
        if (!g.cargo[k]) delete g.cargo[k];
        g.money += price;
        stats.earned += price;
        return { card: card.id, outcome: `卖掉 1 驮${GOOD[k].name}，得 ${price} 银钱`, tone: 'good' };
      }
    }
    return { card: card.id, outcome: '', tone: 'good' };
  }
  const cat = card.cat as Exclude<Category, 'good'>;
  if (g.convoy) {
    g.convoy = false;
    stats.blocked++;
    return { card: card.id, blockedBy: 'convoy', outcome: '同行的驼队人多，一起挡住了', tone: 'ok' };
  }
  const who = BLOCKER[cat];
  if (active(g).includes(who)) {
    g.xp[who]++;
    stats.blocked++;
    let outcome = `${NAME[who]}挡住了`;
    if (who === 'guard' && g.level.guard >= 2) {
      g.money += 30;
      outcome += '，还缴获 30 银钱';
    }
    return { card: card.id, blockedBy: who, outcome, tone: 'ok' };
  }
  stats.hit++;
  const loss = card.loss ?? {};
  const parts: string[] = [];
  let cargoN = loss.cargo ?? 0;
  const smith = lv(g, 'smith');
  if (cargoN && cat === 'weather' && smith) {
    const before = cargoN;
    cargoN = smith >= 3 ? 0 : Math.floor(cargoN / 2);
    if (cargoN < before) parts.push(`何十三娘修补，少丢 ${before - cargoN} 驮`);
  }
  // A card never takes more than half of what is left, so one bad leg cannot wipe the caravan out.
  cargoN = Math.min(cargoN, Math.floor(cargoCount(g.cargo) / 2));
  if (cargoN) {
    const lost = removeRandomCargo(g.cargo, cargoN, rng);
    stats.lostCargo += lost;
    if (lost) parts.unshift(`丢了 ${lost} 驮货`);
  }
  if (loss.money) {
    const paid = Math.min(loss.money, Math.max(0, g.money));
    g.money -= paid;
    parts.push(paid ? `花掉 ${paid} 银钱` : '身上没钱，只挨了顿骂');
  }
  const rested: PersonId[] = [];
  if (loss.hurt) {
    const pool = [...active(g)];
    const hurtWho: PersonId[] = [];
    for (let i = 0; i < loss.hurt && pool.length; i++) {
      const p = pool.splice(Math.floor(rng() * pool.length), 1)[0];
      hurtWho.push(p);
      const h = (g.hurt[p] ?? 0) + 1;
      if (h >= 2 && lv(g, 'doctor') < 3) {
        g.resting.push(p);
        delete g.hurt[p];
        rested.push(p);
      } else {
        g.hurt[p] = Math.min(h, 1);
      }
    }
    if (hurtWho.length) parts.push(`${hurtWho.map((p) => NAME[p]).join('、')}受了伤`);
    else parts.push('康拂耽延咬牙挺过去了');
    if (rested.length) parts.push(`${rested.map((p) => NAME[p]).join('、')}只好留下养病`);
  }
  return { card: card.id, outcome: parts.join('；') || '有惊无险', tone: 'bad', rested };
}

/** Walks one leg. Returns the result and the game after it; `g` is not changed. */
export function runLeg(g0: Game, rng: Rng = Math.random): { result: LegResult; next: Game } {
  const g: Game = structuredClone(g0);
  const leg = legOf(g);
  const from = g.pos;
  const to = nextPos(g);
  const stats = g.trips[g.trips.length - 1];
  const cards = drawCards(g, leg, rng).map((c) => resolve(g, c, stats, rng));
  const notes: string[] = [];
  const food = foodCost(g);
  g.money -= food;
  if (lv(g, 'doctor') >= 2) {
    const sick = (Object.keys(g.hurt) as PersonId[]).find((p) => g.hurt[p]);
    if (sick) {
      delete g.hurt[sick];
      notes.push(`安诺娑治好了${NAME[sick]}`);
    }
  }
  if (g.money < 0) {
    let got = 0;
    while (g.money < 0 && cargoCount(g.cargo)) {
      const k = (Object.keys(g.cargo) as GoodId[]).sort((a, b) => GOOD[a].sell - GOOD[b].sell)[0];
      g.cargo[k] = (g.cargo[k] ?? 0) - 1;
      if (!g.cargo[k]) delete g.cargo[k];
      const p = Math.round(GOOD[k].sell / 2);
      g.money += p;
      got += p;
    }
    if (got) notes.push(`钱不够买粮水，半价卖货得 ${got} 银钱`);
    if (g.money < 0) {
      g.money = 0;
      notes.push('粮水是赊的，到下一站再说');
    }
  }
  g.pos = to;
  g.month += 2;
  if (to === endCity(g)) {
    g.sale = makeSale(g, rng);
    g.phase = 'sale';
  }
  return { result: { leg, from, to, cards, food, notes }, next: g };
}

function makeSale(g: Game, rng: Rng): Sale {
  const city = g.pos;
  const cityId = CITIES[city].id;
  const pool = MARKETS.filter((m) => m.city === cityId);
  const market: MarketCard = pool[Math.floor(rng() * pool.length)];
  const notes: string[] = [];
  const bonus = sellBonus(g);
  if (bonus) notes.push(`米娑匐讨价还价，卖价 +${Math.round(bonus * 100)}%`);
  if (g.festival) notes.push('赛祆神时谈好的买家，卖价 +10%');
  if (city === 0) notes.push(`西市铺子这两年的进账 ${SHOP_INCOME} 银钱`);
  const lines: SaleLine[] = [];
  for (const k of Object.keys(g.cargo) as GoodId[]) {
    const count = g.cargo[k] ?? 0;
    if (!count) continue;
    const mult = (market.sell?.[k] ?? 1) * (0.9 + rng() * 0.2) * (1 + bonus) * (g.festival ? 1.1 : 1);
    lines.push({ good: k, count, price: Math.round(GOOD[k].sell * mult) });
  }
  const total = lines.reduce((a, l) => a + l.count * l.price, 0);
  return { city, market: market.id, lines, total, notes };
}

/** Takes the money from the sale and moves on. */
export function finishSale(g0: Game): Game {
  const g: Game = structuredClone(g0);
  const sale = g.sale!;
  g.money += sale.total;
  g.trips[g.trips.length - 1].earned += sale.total;
  g.cargo = {};
  g.festival = false;
  const market = MARKETS.find((m) => m.id === sale.market)!;
  g.buyMult = { ...market.buy };
  g.sale = undefined;
  if (g.dir === 'out') {
    g.dir = 'back';
    g.phase = 'load';
    return g;
  }
  for (const p of ['camel', 'smith'] as PersonId[]) if (g.team.includes(p)) g.xp[p] += 2;
  g.money += SHOP_INCOME;
  g.phase = g.trip >= TRIPS ? 'end' : 'camp';
  return g;
}

export function buyPrice(g: Game, k: GoodId): number {
  return Math.round(GOOD[k].buy * (g.buyMult[k] ?? 1));
}

export const goodsHere = (g: Game) => GOODS.filter((x) => x.from === CITIES[g.pos].id);

export function setTeam(g0: Game, team: PersonId[]): Game {
  return { ...g0, team, phase: 'load', buyMult: g0.phase === 'draft' ? {} : g0.buyMult };
}

/** Leaves the camp in Chang'an for a new trip. */
export function startTrip(g0: Game): Game {
  const g: Game = structuredClone(g0);
  g.phase = 'travel';
  if (g.dir === 'out') g.trips.push({ blocked: 0, hit: 0, lostCargo: 0, earned: 0, startMoney: g.money + cargoCost(g) });
  return g;
}

function cargoCost(g: Game): number {
  return (Object.keys(g.cargo) as GoodId[]).reduce((a, k) => a + (g.cargo[k] ?? 0) * buyPrice(g, k), 0);
}

export function enterCamp(g0: Game): Game {
  const g: Game = structuredClone(g0);
  g.resting = [];
  g.hurt = {};
  return g;
}

export function canUpgrade(g: Game, p: PersonId): { ok: boolean; cost?: { xp: number; money: number } } {
  const l = g.level[p];
  if (l >= 3) return { ok: false };
  const cost = UPGRADE[l - 1];
  return { ok: g.xp[p] >= cost.xp && g.money >= cost.money, cost };
}

export function upgrade(g0: Game, p: PersonId): Game {
  const { ok, cost } = canUpgrade(g0, p);
  if (!ok || !cost) return g0;
  const g: Game = structuredClone(g0);
  g.xp[p] -= cost.xp;
  g.money -= cost.money;
  g.level[p]++;
  return g;
}

/** After the camp: next trip, buying goods in Chang'an. */
export function leaveCamp(g0: Game, team: PersonId[]): Game {
  return { ...g0, team, trip: g0.trip + 1, dir: 'out', phase: 'load', buyMult: {} };
}

export const net = (g: Game) => g.money - START_MONEY;
