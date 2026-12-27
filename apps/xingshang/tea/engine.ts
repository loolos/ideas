import {
  CHEAP, CHEAP_FROM, DUAN_FROM, ERAS, HARVEST, LAST, LEFTOVER, MANAGER_IDS, MANAGERS, PRICE_DROP, RELIEF, SEASONS, START_MONEY, STRETCHES, TEAS, TEA_COST, TEA_IDS, WAGE, WAR,
  type ManagerId, type Season, type TeaId,
} from './data';

export type Load = Record<TeaId, number>;
export interface Trouble {
  at: number;
  /** Which of the stretch's troubles. */
  kind: number;
}
/** What one season brought. */
export interface Report {
  season: number;
  moved: Load[];
  lost: Load[];
  sold: Load;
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
  /** Tea waiting at the start of each stretch, without what is bought this season. */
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
export const team = (season: number) => MANAGER_IDS.filter((m) => m !== 'duan' || season >= DUAN_FROM);

/** A number from 0 to 1 that depends only on the game and what it is for, so a reload changes nothing. */
function luck(seed: number, season: number, n: number) {
  let t = (seed + season * 7919 + n * 104729) | 0;
  t = Math.imul(t ^ (t >>> 15), t | 1);
  t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
}

function drawTroubles(seed: number, season: number, stock: Load[]): Trouble[] {
  const n = season < 3 ? 0 : season < 6 ? 1 : 2;
  const free = STRETCHES.map((_, i) => i).filter((i) => !closed(season, i));
  const out: Trouble[] = [];
  for (let k = 0; k < n; k++) {
    // The first one ever falls where the most tea is, so that it matters.
    const i = season === 3 ? free.reduce((a, b) => (size(stock[b]) > size(stock[a]) ? b : a)) : free[Math.floor(luck(seed, season, k) * free.length)];
    free.splice(free.indexOf(i), 1);
    out.push({ at: i, kind: Math.floor(luck(seed, season, 10 + k) * STRETCHES[i].troubles.length) });
  }
  return out;
}

export function newGame(seed: number): Game {
  const stock = STRETCHES.map(none);
  return { seed, season: 1, money: START_MONEY, stock, buy: none(), posts: {}, was: {}, troubles: drawTroubles(seed, 1, stock), era: 1, reports: [], leftover: 0 };
}

/** Sent more than one stretch away: on the road all season. */
export const travelling = (g: Game, m: ManagerId) => {
  const [a, b] = [g.was[m], g.posts[m]];
  return a !== undefined && b !== undefined && Math.abs(a - b) > 1;
};
/** Who is posted on a stretch, travelling or not. */
export const postedAt = (g: Game, at: number) => team(g.season).find((m) => g.posts[m] === at);
/** Who is there and working this season. */
export const workingAt = (g: Game, at: number) => {
  const m = postedAt(g, at);
  return m && !travelling(g, m) ? m : undefined;
};

/** Loads a stretch can carry this season. */
export function capacity(g: Game, at: number) {
  if (closed(g.season, at)) return 0;
  const m = workingAt(g, at);
  return STRETCHES[at].cap[seasonOf(g.season)] + (m ? MANAGERS[m].plus[at] : 0);
}

/** Tea waiting on a stretch, with what is being bought now. */
export function waiting(g: Game, at: number): Load {
  const l = { ...g.stock[at] };
  for (const t of TEA_IDS) if (TEAS[t].from === at) l[t] += g.buy[t];
  return l;
}

/** What will set off this season: the dearer tea first. */
export function moving(g: Game, at: number): Load {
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

/** The stretch where the most tea will be left behind, if any. */
export function worst(g: Game) {
  let at = -1;
  let most = 0;
  STRETCHES.forEach((_, i) => {
    const left = size(waiting(g, i)) - capacity(g, i);
    if (left > most && !closed(g.season, i)) [at, most] = [i, left];
  });
  return at;
}

/** Whether tea bought now could still reach Kyakhta. */
export const inTime = (season: number, t: TeaId) => season + LAST - TEAS[t].from <= SEASONS;
export const onSale = (season: number, t: TeaId) => HARVEST[seasonOf(season)] > 0 && inTime(season, t) && (t === 'wuyi' ? !closed(season, 0) : season >= WAR.from);
/** How many more loads of this tea can be bought this season. */
export function canBuy(g: Game, t: TeaId) {
  if (!onSale(g.season, t)) return 0;
  return Math.max(0, Math.min(HARVEST[seasonOf(g.season)] - size(g.buy), Math.floor(g.money / TEA_COST) - size(g.buy)));
}
export function buy(g: Game, t: TeaId, n: 1 | -1): Game {
  if (n > 0 ? canBuy(g, t) < 1 : g.buy[t] < 1) return g;
  return { ...g, buy: { ...g.buy, [t]: g.buy[t] + n } };
}

/** Sends a manager to a stretch; whoever was meant to go there takes the other's place. */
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

export const priceOf = (season: number, t: TeaId) => Math.round(TEAS[t].price * (season >= CHEAP_FROM ? CHEAP : 1));

/** Runs the season: all five stretches move at once, then the tea in Kyakhta is sold. */
export function run(g: Game): Game {
  const at = STRETCHES.map((_, i) => i);
  const moved = at.map((i) => moving(g, i));
  const lost = at.map((i) => losing(g, i));
  const stock = at.map((i) => {
    const l = waiting(g, i);
    for (const t of TEA_IDS) l[t] += (i ? moved[i - 1][t] - lost[i - 1][t] : 0) - moved[i][t];
    return l;
  });
  const sold: Load = { wuyi: moved[LAST].wuyi - lost[LAST].wuyi, hu: moved[LAST].hu - lost[LAST].hu };
  let n = 0;
  let income = 0;
  for (const t of TEA_IDS) for (let k = 0; k < sold[t]; k++) income += Math.round(priceOf(g.season, t) * Math.max(0.2, 1 - PRICE_DROP * n++));
  const bought = size(g.buy) * TEA_COST;
  let money = g.money - bought + income;
  const wages = Math.min(money, WAGE * team(g.season).length);
  money -= wages;
  const season = g.season + 1;
  const ended = season > SEASONS;
  const tea = stock.reduce((a, l) => a + size(l), 0);
  const relief = !ended && !tea && money < TEA_COST && TEA_IDS.some((t) => inTime(season, t)) ? RELIEF : 0;
  const leftover = ended ? tea * LEFTOVER : 0;
  return {
    ...g,
    season,
    money: money + relief + leftover,
    stock,
    buy: none(),
    was: { ...g.posts },
    troubles: ended ? [] : drawTroubles(g.seed, season, stock),
    reports: [...g.reports, { season: g.season, moved, lost, sold, income, bought, wages, relief }],
    leftover,
  };
}
