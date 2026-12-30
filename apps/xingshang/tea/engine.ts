import {
  ERAS, FIRST_COST, HARVEST, LEFTOVER, MANAGER_IDS, MANAGERS, MARKET_IDS, MARKETS, POINTS, RELIEF, SEASONS, START_MONEY, SHIFTS, SHORT, SHORT_SEASONS, TEAS, TEA_IDS, TRIP, WAGE, WAR,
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
  /** Set since a game lasts 24 seasons; it used to be 16. */
  long?: true;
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
  /** Where two roads leave a town: what the player sends down the second one this season, by that road. Without it the tea is shared out by itself. */
  split: Partial<Record<number, Load>>;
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
  return { seed, season: 1, long: true, money: START_MONEY, open, stock, buy: none(), posts: {}, split: {}, was: {}, troubles: drawTroubles(seed, 1, stock, open), era: 1, reports: [], leftover: 0 };
}

/** Games saved by older versions. One that had ended after 16 seasons is over, one still going gets the longer road. Before there were three markets, Guihua was where Urga is now, and nothing led to Fuzhou. */
export function upgrade(g: Game): Game | null {
  if (!g.long && g.season > 16) return null;
  if (g.split) return { ...g, long: true };
  const nil = { load: none(), income: 0 };
  const all = <T>(l: T[], fresh: () => T) => POINTS.map((_, i) => l[i] ?? fresh());
  return {
    ...g,
    long: true,
    split: {},
    stock: all(g.stock, none),
    reports: g.reports.map((r) => {
      const old = r.sold as Partial<Record<string, Report['sold'][MarketId]>>;
      return { ...r, moved: all(r.moved, none), lost: all(r.lost, none), sold: { kyakhta: old.kyakhta ?? nil, urga: old.guihua ?? nil, fuzhou: nil } };
    }),
  };
}

/** Two roads meet when one leads into the other, or both start or end in the same town. */
export const townOf = (i: number) => POINTS[i].shares ?? i;
/** The second road out of a town, once it is open. */
export const secondOf = (g: Pick<Game, 'open'>, town: number) => g.open.find((i) => POINTS[i].shares === town);
const near = (a: number, b: number) => {
  const [p, q] = [townOf(a), townOf(b)];
  return p === q || POINTS[p].next === q || POINTS[q].next === p || POINTS[p].next === POINTS[q].next;
};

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
    return minus(waiting(g, first), moving(g, first));
  }
  const l = { ...g.stock[at] };
  for (const t of TEA_IDS) if (TEAS[t].from === at) l[t] += g.buy[t];
  return l;
}

/** Each further load sold in a market brings less. */
const fall = (k: MarketId, n: number) => Math.max(0.2, 1 - MARKETS[k].drop * n);
/** What these loads bring in one market this season. */
export function incomeOf(g: Game, k: MarketId, load: Load) {
  let n = 0;
  let sum = 0;
  for (const t of TEA_IDS) for (let i = 0; i < load[t]; i++) sum += Math.round(sellPrice(g, t, k) * fall(k, n++));
  return sum;
}

/** As much as fits, one tea after the other. */
function fill(from: Load, cap: number, order: TeaId[] = TEA_IDS): Load {
  const out = none();
  for (const t of order) out[t] = Math.min(from[t], cap - size(out));
  return out;
}
const minus = (a: Load, b: Load): Load => ({ wuyi: a.wuyi - b.wuyi, hu: a.hu - b.hu });

/** What goes down each of two roads out of a town. */
function share(g: Game, at: number, second: number): Record<number, Load> {
  const all = waiting(g, at);
  const own = g.split[second];
  if (own) {
    const there = fill({ wuyi: Math.min(own.wuyi, all.wuyi), hu: Math.min(own.hu, all.hu) }, capacity(g, second));
    return { [at]: fill(minus(all, there), capacity(g, at)), [second]: there };
  }
  if (typeof POINTS[at].next === 'string') return shareByPrice(g, at, second);
  // The long road pays best, as long as the tea still arrives; the other one takes what is left.
  const [a, b] = inTime(g.season) ? [at, second] : [second, at];
  const first = fill(all, capacity(g, a));
  return { [a]: first, [b]: fill(minus(all, first), capacity(g, b)) } as Record<number, Load>;
}

/** Two roads to market: load after load takes the one that pays more. A road with unguarded trouble counts half. */
function shareByPrice(g: Game, at: number, second: number): Record<number, Load> {
  const rest = waiting(g, at);
  const out = { [at]: none(), [second]: none() };
  const roads = MARKET_IDS.filter((k) => MARKETS[k].via === at || MARKETS[k].via === second).map((k) => {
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
        const pay = rest[t] > 0 ? sellPrice(g, t, r.k) * fall(r.k, n) * r.part : 0;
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
  const second = secondOf(g, town);
  if (second !== undefined) return share(g, town, second)[at];
  return POINTS[at].shares === undefined ? fill(waiting(g, at), capacity(g, at)) : none();
}

/** Moves one load at a fork to the second road, or back to the first. */
export function divert(g: Game, second: number, t: TeaId, n: 1 | -1): Game {
  const now = moving(g, second);
  if (n > 0 ? now[t] >= waiting(g, townOf(second))[t] || size(now) >= capacity(g, second) : now[t] < 1) return g;
  return { ...g, split: { ...g.split, [second]: { ...now, [t]: now[t] + n } } };
}
export function autoSplit(g: Game, second: number): Game {
  const split = { ...g.split };
  delete split[second];
  return { ...g, split };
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
  const second = secondOf(g, at);
  return size(waiting(g, at)) - size(moving(g, at)) - (second === undefined ? 0 : size(moving(g, second)));
}

/** The point where the most tea will be left behind, if any. */
export function worst(g: Game) {
  let at = -1;
  let most = 0;
  for (const i of g.open) {
    const n = left(g, i);
    if (n > most && (!closed(g.season, i) || secondOf(g, i) !== undefined) && POINTS[i].shares === undefined) [at, most] = [i, n];
  }
  return at;
}

/** Whether tea bought now could still be sold at the end of the long road. */
export const inTime = (season: number) => season + TRIP - 1 <= SEASONS;
/** Whether tea bought at a place can get out and be sold: north, or down the Min river. */
const wayOut = (g: Game, at: number) => (inTime(g.season) && !closed(g.season, at)) || secondOf(g, at) !== undefined;
export const onSale = (g: Game, t: TeaId) => HARVEST[t][seasonOf(g.season)] > 0 && g.open.includes(TEAS[t].from) && wayOut(g, TEAS[t].from) && (shortOf(g.seed, g.season) !== t || (t === 'hu' && g.fresh === g.season));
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

export const priceOf = (season: number, t: TeaId, market: MarketId) =>
  Math.round((MARKETS[market].price[t] ?? 0) * (MARKETS[market].seasons?.[seasonOf(season)] ?? 1) * (SHIFTS.findLast((s) => s.market === market && season >= s.from)?.by ?? 1));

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
    const load = minus(moved[from], lost[from]);
    sold[k] = { load, income: incomeOf(g, k, load) };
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
  const need = TEAS.wuyi.cost[1] + (closed(season, 0) && !g.open.includes(3) && !g.open.includes(5) ? POINTS[3].open!.cost : 0);
  const relief = !ended && !tea && money < need && inTime(season) ? RELIEF : 0;
  const leftover = ended ? tea * LEFTOVER : 0;
  return {
    ...g,
    season,
    money: money + relief + leftover,
    stock,
    buy: none(),
    split: {},
    was: { ...g.posts },
    troubles: ended ? [] : drawTroubles(g.seed, season, stock, g.open),
    reports: [...g.reports, { season: g.season, moved, lost, sold, income, bought, wages, relief }],
    leftover,
  };
}
