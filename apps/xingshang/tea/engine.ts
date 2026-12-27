import {
  CHEAP, CHEAP_FROM, ERAS, FIRST_COST, HARVEST, LEFTOVER, MANAGER_IDS, MANAGERS, MARKET_IDS, MARKETS, POINTS, PRICE_DROP, RELIEF, SEASONS, START_MONEY, SHORT, SHORT_SEASONS, TEAS, TEA_IDS, TRIP, WAGE, WAR,
  type ManagerId, type MarketId, type Season, type TeaId,
} from './data';

export type Load = Record<TeaId, number>;
export interface Trouble {
  at: number;
  /** Which of the point's troubles. */
  kind: number;
}
/** What one season brought. */
export interface Report {
  season: number;
  moved: Load[];
  lost: Load[];
  sold: Record<MarketId, { load: Load; income: number }>;
  income: number;
  bought: number;
  wages: number;
  relief: number;
}
export interface Game {
  seed: number;
  /** 1 to SEASONS; one more once the game is over. */
  season: number;
  money: number;
  /** Points whose road is open. */
  open: number[];
  /** The season Anhua was opened: there is always tea in it. */
  fresh?: number;
  /** Tea waiting at each point, without what is bought this season. */
  stock: Load[];
  buy: Load;
  /** Where each manager is meant to work this season. */
  posts: Partial<Record<ManagerId, number>>;
  /** Where they were last season; nobody travels to a first post. */
  was: Partial<Record<ManagerId, number>>;
  troubles: Trouble[];
  /** The last era whose news was read. */
  era: number;
  reports: Report[];
  /** What the tea left on the road fetched at the end. */
  leftover: number;
}

const none = (): Load => ({ wuyi: 0, hu: 0 });
export const size = (l: Load) => l.wuyi + l.hu;
export const seasonOf = (n: number): Season => ((n - 1) % 4) as Season;
export const eraOf = (n: number) => ERAS.findLast((e) => n >= e.from)!;
export const closed = (season: number, at: number) => at === 0 && season >= WAR.from && season <= WAR.until;
export const over = (g: Game) => g.season > SEASONS;
export const team = (season: number) => MANAGER_IDS.filter((m) => season >= MANAGERS[m].from);

/** A number from 0 to 1 that depends only on the game and what it is for, so a reload changes nothing. */
function luck(seed: number, season: number, n: number) {
  let t = (seed + season * 7919 + n * 104729) | 0;
  t = Math.imul(t ^ (t >>> 15), t | 1);
  t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
}

function drawTroubles(seed: number, season: number, stock: Load[], open: number[]): Trouble[] {
  const n = season < 3 ? 0 : season < 6 ? 1 : 2;
  const free = open.filter((i) => !closed(season, i));
  const out: Trouble[] = [];
  for (let k = 0; k < n && free.length; k++) {
    // The first one ever falls where the most tea is, so that it matters.
    const i = season === 3 ? free.reduce((a, b) => (size(stock[b]) > size(stock[a]) ? b : a)) : free[Math.floor(luck(seed, season, k) * free.length)];
    free.splice(free.indexOf(i), 1);
    out.push({ at: i, kind: Math.floor(luck(seed, season, 10 + k) * POINTS[i].troubles.length) });
  }
  return out;
}

export function newGame(seed: number): Game {
  const stock = POINTS.map(none);
  const open = POINTS.map((_, i) => i).filter((i) => !POINTS[i].open);
  return { seed, season: 1, money: START_MONEY, open, stock, buy: none(), posts: {}, was: {}, troubles: drawTroubles(seed, 1, stock, open), era: 1, reports: [], leftover: 0 };
}

/** Two roads meet when one leads into the other, or both start or end in the same town. */
const townOf = (i: number) => POINTS[i].shares ?? i;
const near = (a: number, b: number) => townOf(a) === townOf(b) || POINTS[a].next === townOf(b) || POINTS[b].next === townOf(a) || POINTS[a].next === POINTS[b].next;

/** What a load of this tea costs to buy this season, in steps of 2. */
export function costOf(g: Game, t: TeaId, season = g.season) {
  if (season === 1) return FIRST_COST;
  const [low, high] = TEAS[t].cost;
  return low + 2 * Math.floor(luck(g.seed, season, 20 + TEAS[t].from) * ((high - low) / 2 + 1));
}
/** Dearer or cheaper than usual, by at least 6. */
export function dearness(g: Game, t: TeaId) {
  const off = costOf(g, t) - (TEAS[t].cost[0] + TEAS[t].cost[1]) / 2;
  return off >= 6 ? 1 : off <= -6 ? -1 : 0;
}
const spent = (g: Game) => TEA_IDS.reduce((a, t) => a + g.buy[t] * costOf(g, t), 0);

/** The tea that nobody can buy in a season, if any. Tea already waiting still moves. */
export function shortOf(seed: number, season: number): TeaId | undefined {
  const free = [...SHORT_SEASONS];
  let n = 40;
  for (const t of TEA_IDS)
    for (let k = 0; k < SHORT[t].times; k++) if (free.splice(Math.floor(luck(seed, 0, n++) * free.length), 1)[0] === season) return t;
  return undefined;
}

/** Roads that can be opened now, or could with more money. */
export const offered = (g: Game) => POINTS.map((_, i) => i).filter((i) => !g.open.includes(i) && g.season >= POINTS[i].open!.from);
export const spare = (g: Game) => g.money - spent(g);
export function openRoad(g: Game, at: number): Game {
  const cost = POINTS[at].open?.cost ?? 0;
  if (!offered(g).includes(at) || spare(g) < cost) return g;
  return { ...g, money: g.money - cost, open: [...g.open, at], ...(at === TEAS.hu.from && { fresh: g.season }) };
}

/** Sent somewhere that is not next door: on the road all season. */
export const travelling = (g: Game, m: ManagerId) => {
  const [a, b] = [g.was[m], g.posts[m]];
  return a !== undefined && b !== undefined && !near(a, b);
};
/** Who is posted on a point, travelling or not. */
export const postedAt = (g: Game, at: number) => team(g.season).find((m) => g.posts[m] === at);
/** Who is there and working this season. */
export const workingAt = (g: Game, at: number) => {
  const m = postedAt(g, at);
  return m && !travelling(g, m) ? m : undefined;
};

/** Loads a point can send on this season. */
export function capacity(g: Game, at: number) {
  if (closed(g.season, at) || !g.open.includes(at)) return 0;
  const m = workingAt(g, at);
  return POINTS[at].cap[seasonOf(g.season)] + (m ? MANAGERS[m].plus[at] : 0);
}

/** Tea waiting at a point, with what is being bought now. A second road out of a town gets what the first leaves. */
export function waiting(g: Game, at: number): Load {
  const first = POINTS[at].shares;
  if (first !== undefined) {
    const [w, m] = [waiting(g, first), moving(g, first)];
    return { wuyi: w.wuyi - m.wuyi, hu: w.hu - m.hu };
  }
  const l = { ...g.stock[at] };
  for (const t of TEA_IDS) if (TEAS[t].from === at) l[t] += g.buy[t];
  return l;
}

/** Each further load sold in a market brings less. */
const fall = (n: number) => Math.max(0.2, 1 - PRICE_DROP * n);

/** Two roads to market out of one town: load after load takes the one that pays more. A road with unguarded trouble counts half. */
function share(g: Game, at: number, second: number): Record<number, Load> {
  const rest = waiting(g, at);
  const out = { [at]: none(), [second]: none() };
  const roads = MARKET_IDS.map((k) => {
    const via = MARKETS[k].via;
    return { k, via, cap: capacity(g, via), part: g.troubles.some((t) => t.at === via) && !workingAt(g, via) ? 0.5 : 1 };
  });
  for (;;) {
    let best: { t: TeaId; via: number } | undefined;
    let most = 0;
    for (const r of roads) {
      const n = size(out[r.via]);
      if (n >= r.cap) continue;
      for (const t of TEA_IDS) {
        const pay = rest[t] > 0 ? sellPrice(g, t, r.k) * fall(n) * r.part : 0;
        if (pay > most) [best, most] = [{ t, via: r.via }, pay];
      }
    }
    if (!best) return out;
    rest[best.t]--;
    out[best.via][best.t]++;
  }
}

/** What will set off this season: the dearer tea first. */
export function moving(g: Game, at: number): Load {
  const town = townOf(at);
  const second = POINTS.findIndex((p) => p.shares === town);
  if (g.open.includes(second)) return share(g, town, second)[at];
  const w = waiting(g, at);
  const cap = capacity(g, at);
  const wuyi = Math.min(w.wuyi, cap);
  return { wuyi, hu: Math.min(w.hu, cap - wuyi) };
}

/** Half of what passes an unguarded trouble is lost, rounded up; the cheaper tea first. */
export function losing(g: Game, at: number): Load {
  if (!g.troubles.some((t) => t.at === at) || workingAt(g, at)) return none();
  const m = moving(g, at);
  const n = Math.ceil(size(m) / 2);
  const hu = Math.min(m.hu, n);
  return { hu, wuyi: n - hu };
}

/** Tea that will still be here after the season sets off, by every road out of town. */
export function left(g: Game, at: number) {
  const second = POINTS.findIndex((p) => p.shares === at);
  return size(waiting(g, at)) - size(moving(g, at)) - (second < 0 ? 0 : size(moving(g, second)));
}

/** The point where the most tea will be left behind, if any. */
export function worst(g: Game) {
  let at = -1;
  let most = 0;
  for (const i of g.open) {
    const n = left(g, i);
    if (n > most && !closed(g.season, i) && POINTS[i].shares === undefined) [at, most] = [i, n];
  }
  return at;
}

/** Whether tea bought now could still be sold. */
export const inTime = (season: number) => season + TRIP - 1 <= SEASONS;
export const onSale = (g: Game, t: TeaId) => HARVEST[t][seasonOf(g.season)] > 0 && inTime(g.season) && g.open.includes(TEAS[t].from) && !closed(g.season, TEAS[t].from) && (shortOf(g.seed, g.season) !== t || (t === 'hu' && g.fresh === g.season));
/** How many more loads of this tea can be bought this season. */
export function canBuy(g: Game, t: TeaId) {
  if (!onSale(g, t)) return 0;
  return Math.max(0, Math.min(HARVEST[t][seasonOf(g.season)] - g.buy[t], Math.floor(spare(g) / costOf(g, t))));
}
export function buy(g: Game, t: TeaId, n: 1 | -1): Game {
  if (n > 0 ? canBuy(g, t) < 1 : g.buy[t] < 1) return g;
  return { ...g, buy: { ...g.buy, [t]: g.buy[t] + n } };
}

/** Sends a manager to a point; whoever was meant to go there takes the other's place. */
export function post(g: Game, m: ManagerId, at: number): Game {
  const posts = { ...g.posts };
  const other = postedAt(g, at);
  if (other === m) return g;
  const old = posts[m];
  posts[m] = at;
  if (other) {
    if (old === undefined) delete posts[other];
    else posts[other] = old;
  }
  return { ...g, posts };
}

export const priceOf = (season: number, t: TeaId, market: MarketId) => Math.round(MARKETS[market].price[t] * (market === 'kyakhta' && season >= CHEAP_FROM ? CHEAP : 1));

/** What a load fetches this season, with whoever is posted where it sets off. */
export function sellPrice(g: Game, t: TeaId, market: MarketId) {
  const m = workingAt(g, MARKETS[market].via);
  return Math.round(priceOf(g.season, t, market) * (1 + ((m && MANAGERS[m].sells) || 0)));
}

/** Runs the season: every point sends its tea on at once, and what reaches a market is sold. */
export function run(g: Game): Game {
  const moved = POINTS.map((_, i) => moving(g, i));
  const lost = POINTS.map((_, i) => losing(g, i));
  const stock = POINTS.map((p, i) => (p.shares === undefined ? waiting(g, i) : none()));
  POINTS.forEach((p, i) => {
    for (const t of TEA_IDS) {
      stock[p.shares ?? i][t] -= moved[i][t];
      if (typeof p.next === 'number') stock[p.next][t] += moved[i][t] - lost[i][t];
    }
  });
  const sold = {} as Report['sold'];
  for (const k of MARKET_IDS) {
    const from = MARKETS[k].via;
    const load = { wuyi: moved[from].wuyi - lost[from].wuyi, hu: moved[from].hu - lost[from].hu };
    let n = 0;
    let income = 0;
    for (const t of TEA_IDS) for (let i = 0; i < load[t]; i++) income += Math.round(sellPrice(g, t, k) * fall(n++));
    sold[k] = { load, income };
  }
  const income = MARKET_IDS.reduce((a, k) => a + sold[k].income, 0);
  const bought = spent(g);
  let money = g.money - bought + income;
  const wages = Math.min(money, WAGE * team(g.season).length);
  money -= wages;
  const season = g.season + 1;
  const ended = season > SEASONS;
  const tea = stock.reduce((a, l) => a + size(l), 0);
  // Nothing on the road and too little to start again: also when only the closed road is left to buy from.
  const need = TEAS.wuyi.cost[1] + (closed(season, 0) && !g.open.includes(3) ? POINTS[3].open!.cost : 0);
  const relief = !ended && !tea && money < need && inTime(season) ? RELIEF : 0;
  const leftover = ended ? tea * LEFTOVER : 0;
  return {
    ...g,
    season,
    money: money + relief + leftover,
    stock,
    buy: none(),
    was: { ...g.posts },
    troubles: ended ? [] : drawTroubles(g.seed, season, stock, g.open),
    reports: [...g.reports, { season: g.season, moved, lost, sold, income, bought, wages, relief }],
    leftover,
  };
}
