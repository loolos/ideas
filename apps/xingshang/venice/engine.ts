// Rules of level 2. Pure functions; all chance comes from `seed` inside the game, so a reload replays the same voyage.
import { tx } from '../../../shared/i18n';
import {
  CALM_EASE,
  CREW, STAT_NAME, GAP_NAME, GAP_STEP, PENALTIES, DEEP_HOLD, DEEP_LOAD, DEEP_SPREAD, DEEP_STEP, DIFFICULTY, DROP, ERAS, GOODS, GOOD_IDS, HOLD, HOME_BONUS, KINDS, KIND_STAT, KIN_PAY, KIN_PORTS, LOAN, LOANS, LOAN_BACK, MANY_CARDS, MAX_BUY, MAX_DAMAGE, MAX_RARE, MAX_RISKY, RISKY_EASE, RISKY_STEP, MAX_POSTED,
  HARD, MIN_GLUT, MODES, PORTS, PORT_IDS, POSTS, RECOVER, RECRUITS, REFITS, REFIT_ROOM, REPAIR_COST, REST_AFTER, REST_FROM, ROUTES, SCARCE, SCARCE_AFTER, SCARCE_MAX, SHOALS, SHOP_INCOME, STARTERS, START_MONEY, STAT_POST, SURGE, SWING, TEACH_UNTIL, TRIPS, routeKey,
  type CrewId, type GoodId, type Hard, type Kind, type Mode, type PortId, type Post, type Shoal, type Stat,
  POST_TIMES,
  SKILL_STEPS, STATS,
} from './data';
import { DRIFTS, NEWS, NEWS_BY_ID, NEWS_CHANCE, NEWS_FROM, type News } from './news';
import { CARGO_RISKS, GOLDEN_HORN, LUCK, PAIRS, PERSONALS, PERSONAL, RESTS, RISK, RISKS, type LuckId, type PairId, type PersonalId } from './cards';
import { TALE, TALES, gainText, type Gain, type Tale } from './tales';

export type Cargo = Partial<Record<GoodId, number>>;
export type Posting = Partial<Record<Post, CrewId>>;
type Table<T> = Record<PortId, T>;

export interface Forecast {
  card: string;
  kind: Kind;
  diff: number;
  hidden: boolean;
}

export interface TripRecord {
  from: PortId;
  to: PortId;
  posts: Posting;
  blocked: number;
  hit: number;
  lost: number;
  /** Money left on departure and after selling at the next port. */
  spent: number;
  sold: number;
}

export interface Note {
  tone: 'ok' | 'bad' | 'good' | 'note';
  text: string;
  who?: CrewId[];
}

export interface Game {
  seed: number;
  /** Missing in saves from before there was a hard mode. */
  mode?: Mode;
  /** The trip about to start or under way, 1..TRIPS. */
  trip: number;
  phase: 'recruit' | 'tale' | 'personal' | 'port' | 'choose' | 'posts' | 'travel' | 'end';
  at: PortId;
  to?: PortId;
  money: number;
  loan: number;
  cargo: Cargo;
  damage: number;
  team: CrewId[];
  stats: Record<CrewId, Record<Stat, number>>;
  /** The stats already include REMIX. */
  remixed?: boolean;
  /** Counts half on the coming trip. */
  weak: CrewId[];
  /** Raises that take effect once the coming trip is over. */
  later: { who: CrewId; stat: Stat | 'all' }[];
  exp: Partial<Record<CrewId, Partial<Record<Post, number>>>>;
  /** Practice is already part of `stats`. Missing in older saves. */
  drilled?: boolean;
  /** `exp` counts by SKILL_STEPS. Missing in saves from when the points came after 2, 5 and 8 trips. */
  paced?: boolean;
  /** Trips in a row on a post; missing in saves from before the rest rule. */
  streak?: Partial<Record<CrewId, number>>;
  posts: Posting;
  /** Price swing now, and on the next arrival. */
  market: Table<Partial<Record<GoodId, number>>>;
  nextMarket: Table<Partial<Record<GoodId, number>>>;
  glut: Table<Partial<Record<GoodId, number>>>;
  /** Changes to selling prices for this stay only. */
  here: { all: number; good?: GoodId; goodMult?: number };
  deal?: { good: GoodId; mult: number };
  /** Selling prices changed by a story, for this stay only. */
  fair?: { good?: GoodId; mult: number };
  /** News of the port the ship is in, and of the others as it will stand on the next arrival. `left` counts trips. Missing in older saves. */
  newsHere?: string;
  news?: Partial<Table<{ id: string; left: number }>>;
  newsSeen?: string[];
  /** The small change of this trip on the way to each port. Missing in older saves. */
  drift?: Partial<Record<PortId, Drift>>;
  /** Ports where every risk on the way is harder this trip, see SURGE. */
  surge?: PortId[];
  /** What everything sells for more here because the ship came by a rough route; 0 or missing when it did not. */
  roughHere?: number;
  forecast: Partial<Table<Forecast[]>>;
  /** Trade being planned; nothing is final until the ship sails. */
  sell: Cargo;
  buy: Cargo;
  repair: number;
  /** Yard jobs done on the hold, and whether the next one is ordered in this stay. Missing in older saves. */
  hold?: number;
  refit?: boolean;
  medicine: boolean;
  letter: boolean;
  consul: boolean;
  /** The story each of the three came from, for telling the player. Missing in older saves. */
  from?: Partial<Record<'medicine' | 'letter' | 'consul', string>>;
  mates: boolean;
  recipe: boolean;
  wisdom: number;
  clue: boolean;
  personal?: PersonalId;
  /** Stories of the times waiting to be read at this port, and those already told. Missing in older saves. */
  tales?: string[];
  doneTales?: string[];
  donePersonal: PersonalId[];
  donePairs: PairId[];
  /** What happened to the ship on arrival, shown at the port. */
  notes: Note[];
  log: { trip: number; from: PortId; to: PortId; items: Note[] }[];
  trips: TripRecord[];
}

/** mulberry32 over a mutable holder. */
function rng(holder: { seed: number }) {
  return () => {
    holder.seed = (holder.seed + 0x6d2b79f5) | 0;
    let t = Math.imul(holder.seed ^ (holder.seed >>> 15), 1 | holder.seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
const int = (r: () => number, lo: number, hi: number) => lo + Math.floor(r() * (hi - lo + 1));
const pickOne = <T,>(r: () => number, list: T[]): T => list[Math.floor(r() * list.length)];
const table = <T,>(make: (p: PortId) => T): Table<T> => Object.fromEntries(PORT_IDS.map((p) => [p, make(p)])) as Table<T>;
export const count = (c: Cargo) => Object.values(c).reduce((a, n) => a + (n ?? 0), 0);

function rollMarket(r: () => number): Table<Partial<Record<GoodId, number>>> {
  return table((p) => Object.fromEntries(GOOD_IDS.filter((g) => GOODS[g].sell[p]).map((g) => [g, 1 - SWING + r() * 2 * SWING])));
}

export function newGame(seed: number, mode: Mode = 'normal'): Game {
  const holder = { seed: seed | 0 };
  const r = rng(holder);
  const g: Game = {
    seed: 0, mode, trip: 1, phase: 'port', at: 'V', money: START_MONEY, loan: 0, cargo: {}, damage: 0, team: [...STARTERS],
    remixed: true,
    stats: Object.fromEntries(Object.values(CREW).map((p) => [p.id, { ...p.stats }])) as Game['stats'],
    weak: [], later: [], exp: {}, drilled: true, paced: true, posts: {}, market: rollMarket(r), nextMarket: rollMarket(r), glut: table(() => ({})),
    here: { all: 1 }, forecast: {}, sell: {}, buy: {}, repair: 0, medicine: false, letter: false, consul: false,
    mates: false, recipe: false, wisdom: 0, clue: false, donePersonal: [], donePairs: [], notes: [], log: [], trips: [],
  };
  g.forecast = makeForecasts(g, r);
  g.seed = holder.seed;
  return g;
}

/** How the starting stats changed when the crew got more varied pairs of strengths, for saves from before. */
const REMIX: Partial<Record<CrewId, Partial<Record<Stat, number>>>> = {
  stefan: { body: -1, nerve: -1, tongue: 3 },
  jacob: { body: 2, tongue: -2 },
  sofia: { nerve: 2, tongue: -2 },
  joao: { nerve: -2, tongue: 2 },
};
function remix(g: Game): Game {
  if (g.remixed) return g;
  const stats = structuredClone(g.stats);
  for (const [c, change] of Object.entries(REMIX)) for (const [s, n] of Object.entries(change)) stats[c as CrewId][s as Stat] += n;
  return { ...g, stats, remixed: true };
}

/** Points used to come after 2, 5 and 8 trips: moves the counts on, so that nobody loses a point or gets one twice. */
function repace(g: Game): Game {
  if (g.paced) return g;
  const moved = [0, 1, 3, 4, 5, 6, 7, 8, 10];
  const exp = structuredClone(g.exp);
  for (const posts of Object.values(exp)) for (const [p, n] of Object.entries(posts)) posts[p as Post] = moved[Math.min(n, 8)];
  return { ...g, exp, paced: true };
}

/** Bring a saved game up to the current rules: 索菲亚 used to start with one 体力 less, and the hurt could take posts. */
export function refresh(old: Game): Game {
  const mixed = remix(old);
  // Practice used to count only at the post itself; now it is part of the stats.
  const g0 = mixed.drilled ? repace(mixed) : { ...drill(mixed, 1), drilled: true, paced: true };
  const posted = g0.phase === 'posts' && Object.values(g0.posts).some((c) => g0.weak.includes(c)) ? { ...g0, posts: defaultPosts(g0) } : g0;
  // Every rough route used to pay the same, and saves only said whether it was one.
  const g = (posted.roughHere as unknown) === true ? { ...posted, roughHere: 0.2 } : posted;
  const { sofia } = g.stats;
  const least = CREW.sofia.stats.body;
  return sofia.body >= least ? g : { ...g, stats: { ...g.stats, sofia: { ...sofia, body: least } } };
}

// ---- Ports and routes ----

/** Tunis opens from this trip on. */
const TUNIS_FROM = 6;
/** War with the sultan shuts Constantinople to Venetians until this trip. */
const WAR = { from: 14, reopen: 16 };

export const eraOf = (trip: number) => ERAS[Math.min(trip, ERAS.length) - 1];

/** Why a port cannot be the next stop, or null when it can. */
export function closedReason(g: Game, p: PortId): string | null {
  if (p === g.at) return tx('你在这里', 'You are here');
  if (p === 'T' && g.trip < TUNIS_FROM) return tx(`第 ${TUNIS_FROM} 趟起开放`, `Opens on trip ${TUNIS_FROM}`);
  if (p === 'K' && g.trip === 6) return tx('城破封港，下一趟重开', 'Fallen and closed; reopens next trip');
  if (p === 'K' && g.trip >= WAR.from && g.trip < WAR.reopen) return tx(`两国开战，第 ${WAR.reopen} 趟起重开`, `At war; reopens on trip ${WAR.reopen}`);
  return null;
}
export const openPorts = (g: Game) => PORT_IDS.filter((p) => !closedReason(g, p));

function weights(trip: number, from: PortId, to: PortId): Record<Kind, number> {
  const base = { ...ROUTES[routeKey(from, to)].weight };
  if (trip <= 3) {
    for (const k of KINDS) if (!(k === 'nav' || k === 'bos' || (k === 'gun' && trip === 3))) base[k] = 0;
  }
  for (const m of eraOf(trip).more ?? []) if (!m.port || m.port === from || m.port === to) base[m.kind] *= m.mult;
  return base;
}

/** What makes the voyage to this port a rough, better paid one in these times, if it is. */
export const roughAt = (g: Game, to: PortId) => eraOf(g.trip).rough?.[to];
/** The harder kinds the times bring to this route, as they stand with the port's news. */
export function roughKinds(g: Game, to: PortId): Partial<Record<Kind, Hard>> {
  const out = { ...roughAt(g, to)?.kinds };
  const news = newsAt(g, to)?.risk;
  if (news && out[news]) out[news] = Math.max(2, out[news]) as Hard;
  return out;
}
/** Whether every risk on the way to this port is harder this trip. */
export const surges = (g: Game, to: PortId) => !!g.surge?.includes(to);
/** How much more everything sells for at the end of a voyage that the times or chance made harder. */
export const roughPay = (g: Game, to: PortId) =>
  Math.max(0, ...[...Object.values(roughAt(g, to)?.kinds ?? {}), ...(g.drift?.[to] ? [g.drift[to].level] : [])].map((level) => HARD[level].pay));
/** The kinds that are harder or easier than usual on the way to this port: the times, what happens there, and chance. */
export function hardness(g: Game, to: PortId): Partial<Record<Kind, Hard>> {
  const out = roughKinds(g, to);
  const news = newsAt(g, to)?.risk;
  if (news) out[news] ??= 1;
  const drift = g.drift?.[to];
  if (drift) out[drift.kind] ??= drift.level;
  return out;
}
/** The risky goods in a hold. */
export const riskyIn = (cargo: Cargo) => GOOD_IDS.filter((k) => GOODS[k].risky && cargo[k]);
/** Middle of the difficulty of the event that `n` units of a risky good bring. */
export const riskyNeed = (good: GoodId, n: number) => GOODS[good].risky!.need + (n - 1) * RISKY_STEP;
/** Everything that will happen on the way to this port: what the risky goods aboard bring, then the forecast. */
export const voyageCards = (g: Game, to: PortId): Forecast[] => [
  ...riskyIn(plan(g).cargo).map((k) => ({ card: CARGO_RISKS[k].id, kind: GOODS[k].risky!.kind, diff: riskyNeed(k, plan(g).cargo[k]!), hidden: false })),
  ...(g.forecast[to] ?? []),
];
/** A voyage with many events is worth a warning before choosing it. */
export const isBusy = (g: Game, to: PortId) => (g.forecast[to]?.length ?? 0) >= MANY_CARDS;

/** The kinds a route is known for on this trip, most likely first. */
export function mainRisks(trip: number, from: PortId, to: PortId): Kind[] {
  const wt = weights(trip, from, to);
  const ks = KINDS.filter((k) => wt[k] > 0).sort((a, b) => wt[b] - wt[a]);
  return ks.filter((k) => wt[k] >= wt[ks[0]] * 0.7).slice(0, 3);
}

/** The kinds the event nobody has scouted yet could be. Empty when everything on the way is known. */
export function hiddenKinds(g: Game, to: PortId): Kind[] {
  if (!voyageCards(g, to).some((f) => f.hidden)) return [];
  const wt = weights(g.trip, g.at, to);
  return KINDS.filter((k) => wt[k] > 0);
}

export const newsHere = (g: Game): News | undefined => NEWS_BY_ID[g.newsHere ?? ''];
export const newsAt = (g: Game, p: PortId): News | undefined => NEWS_BY_ID[g.news?.[p]?.id ?? ''];

/** Let old news run out and new news arrive, for the trip about to start. */
function rollNews(g: Game, r: () => number) {
  const old = g.news ?? {};
  g.news = {};
  g.newsSeen = [...(g.newsSeen ?? [])];
  if (g.trip < NEWS_FROM) return;
  const fits = (n: News) =>
    g.trip >= (n.from ?? 1) && g.trip <= (n.until ?? TRIPS) &&
    // Trip 3 promises no losses to a well-posted crew; after the last trip there is nothing left to buy.
    !(n.risk && g.trip <= 3) && !((n.buy || n.rare) && g.trip >= TRIPS);
  for (const p of openPorts(g)) {
    const was = old[p];
    if (was && was.left > 1 && fits(NEWS_BY_ID[was.id])) {
      g.news[p] = { ...was, left: was.left - 1 };
      continue;
    }
    if (r() >= NEWS_CHANCE) continue;
    const known = NEWS.filter((n) => n.port === p && fits(n));
    let list = known.filter((n) => !g.newsSeen!.includes(n.id));
    // Everything has been heard once: start over, but not with what was heard last.
    if (!list.length) {
      const last = g.newsSeen!.filter((id) => known.some((n) => n.id === id)).pop();
      g.newsSeen = g.newsSeen!.filter((id) => id === last || !known.some((n) => n.id === id));
      list = known.filter((n) => n.id !== last);
    }
    if (!list.length) continue;
    const { id } = pickOne(r, list);
    g.news[p] = { id, left: int(r, 1, 2) };
    g.newsSeen.push(id);
  }
}

/** Every route changes a little each trip: some kind that nothing else has touched gets harder or easier. */
function rollDrift(g: Game, r: () => number) {
  g.drift = {};
  if (g.trip <= TEACH_UNTIL) return;
  for (const to of openPorts(g)) {
    const taken = hardness(g, to);
    const wt = weights(g.trip, g.at, to);
    const kinds = KINDS.filter((k) => wt[k] > 0 && !taken[k]);
    if (!kinds.length) continue;
    const kind = pickOne(r, kinds);
    const level = r() < 0.5 ? 1 : -1;
    g.drift[to] = { kind, level, why: pickOne(r, DRIFTS[kind][level > 0 ? 'up' : 'down']) };
  }
}

/** On the last trips, some ports are harder to reach as a whole. One that nothing makes very hard is always spared. */
function rollSurge(g: Game, r: () => number) {
  g.surge = [];
  if (g.trip < SURGE.from) return;
  const open = openPorts(g);
  const spared = pickOne(r, open.filter((p) => Object.values(hardness(g, p)).every((level) => level < 2)));
  const rest = open.filter((p) => p !== spared);
  for (let n = int(r, 1, SURGE.most); n > 0 && rest.length; n--) g.surge.push(...rest.splice(int(r, 0, rest.length - 1), 1));
}

/** What awaits on each route on the trip about to start, after a voyage and after a rest alike. */
function lookAhead(g: Game, r: () => number) {
  for (const k of GOOD_IDS) if (GOODS[k].risky?.since === g.trip) g.notes.push({ tone: 'note', text: tx(`听说${PORTS[GOODS[k].from].name}开始有人卖${GOODS[k].name}，利润高，也有风险`, `They say ${PORTS[GOODS[k].from].name} now sells ${GOODS[k].name}: good profit, some risk`) });
  rollNews(g, r);
  rollDrift(g, r);
  rollSurge(g, r);
  g.forecast = makeForecasts(g, r);
}

/**
 * Difficulty for the teaching trips: out of reach for a crew with nobody posted, and safely within reach once the best one takes the post.
 */
function teachRange(g: Game, kind: Kind): { lo: number; hi: number } {
  const { spread } = DIFFICULTY(g.trip, kind);
  const lo = total(g, kind, {}) + 1;
  const best = Math.max(...g.team.filter((c) => canPost(g, c)).map((c) => total(g, kind, { [kind]: c })));
  return { lo, hi: Math.max(lo, best - spread) };
}

/** Lowest and highest usual difficulty of a kind on this trip, in the mode being played. */
function band(g: Game, kind: Kind): { lo: number; hi: number } {
  const { lo, hi } = g.trip <= TEACH_UNTIL ? teachRange(g, kind) : DIFFICULTY(g.trip, kind);
  return { lo, hi: hi + raise(g) };
}
const raise = (g: Game) => MODES[g.mode ?? 'normal'].raise(g.trip);

function makeForecasts(g: Game, r: () => number): Game['forecast'] {
  const out: Game['forecast'] = {};
  for (const to of openPorts(g)) {
    const news = newsAt(g, to)?.risk;
    const hard = hardness(g, to);
    const kinds = roughAt(g, to)?.kinds;
    const worst = kinds && (Object.keys(kinds) as Kind[]).sort((a, b) => kinds[b]! - kinds[a]!)[0];
    const drift = g.drift?.[to];
    // Troubles that are sure to come: the one in the port's news, on top of the usual number, the worst one that makes the route rough, and what chance made harder.
    const sure = [...(news ? [news] : []), ...(worst ? [worst] : []), ...(drift && drift.level > 0 ? [drift.kind] : [])];
    const n = (g.trip <= 3 ? 2 : ROUTES[routeKey(g.at, to)].cards) + (news ? 1 : 0);
    const wt = weights(g.trip, g.at, to);
    const list: Forecast[] = [];
    const used = new Set<string>();
    if (g.trip === 6 && g.at === 'K') list.push({ card: GOLDEN_HORN.id, kind: 'gun', diff: 22, hidden: false });
    while (list.length < n) {
      let kind: Kind = 'nav';
      if (sure.length) {
        kind = sure.shift()!;
      } else if (g.trip === 3 && !list.length) kind = 'gun';
      else {
        let x = r() * KINDS.reduce((a, k) => a + wt[k], 0);
        for (const k of KINDS) {
          if (wt[k] <= 0) continue;
          kind = k;
          x -= wt[k];
          if (x <= 0) break;
        }
      }
      // The same trouble twice on one voyage is possible but rarer.
      wt[kind] *= 0.4;
      const fits = RISKS.filter(
        (c) =>
          c.kind === kind && !used.has(c.id) && (!c.port || c.port === g.at || c.port === to) && (!c.to || c.to === to) &&
          g.trip >= (c.from ?? 1) && g.trip <= (c.until ?? TRIPS),
      );
      if (!fits.length) {
        wt[kind] = 0;
        continue;
      }
      // Cards tied to a place come up twice as often there.
      const card = pickOne(r, [...fits, ...fits.filter((c) => c.port || c.to || c.until)]);
      used.add(card.id);
      const { lo, hi } = band(g, kind);
      const level = hard[kind];
      list.push({ card: card.id, kind, diff: int(r, lo, hi) + (level ? HARD[level].up : 0) + (surges(g, to) ? SURGE.up : 0), hidden: false });
    }
    if (g.trip >= 4) list[list.length - 1].hidden = true;
    out[to] = list;
  }
  return out;
}

// ---- Crew and posts ----

export const postsOpen = (trip: number) => POSTS.filter((p) => trip >= p.from);
export const maxPosted = (trip: number) => Math.min(MAX_POSTED, postsOpen(trip).length);
export const postOf = (posts: Posting, c: CrewId) => (Object.keys(posts) as Post[]).find((p) => posts[p] === c);
/** Practice at one post: how much the post's stat has grown by it, the trips done towards the next point, and how many that takes (none once fully trained). */
export function skill(trips: number): { bonus: number; done: number; need?: number } {
  let done = trips;
  let bonus = 0;
  while (bonus < SKILL_STEPS.length && done >= SKILL_STEPS[bonus]) done -= SKILL_STEPS[bonus++];
  return { bonus, done, need: SKILL_STEPS[bonus] };
}
/** How much of a stat somebody owes to practice at the posts that use it. */
export const practised = (g: Pick<Game, 'exp'>, c: CrewId, stat: Stat) => POSTS.filter((p) => p.stat === stat).reduce((a, p) => a + skill(g.exp[c]?.[p.id] ?? 0).bonus, 0);
/** Adds practice to the stats, or takes it off again. */
function drill(g: Game, sign: 1 | -1): Game {
  const stats = structuredClone(g.stats);
  for (const c of Object.keys(g.exp) as CrewId[]) for (const s of STATS) stats[c][s] += sign * practised(g, c, s);
  return { ...g, stats };
}

/** Worn out by two trips in a row on duty: still sails as a sailor, but takes no post this trip. */
export const mustRest = (g: Game, c: CrewId) => (g.streak?.[c] ?? 0) >= REST_AFTER;

/** Hurt, ill or upset: takes no post this trip, and every stat counts one less. */
export const canPost = (g: Game, c: CrewId) => !mustRest(g, c) && !g.weak.includes(c);
/** A stat as it counts this trip. */
export const statNow = (g: Game, c: CrewId, stat: Stat) => Math.max(0, g.stats[c][stat] - (g.weak.includes(c) ? 1 : 0));

/** What the whole ship can muster against a kind of trouble. */
export function total(g: Game, kind: Kind, posts: Posting = g.posts): number {
  const stat = KIND_STAT[kind];
  const holder = kind === 'calm' ? undefined : posts[kind];
  let sum = 0;
  for (const c of g.team) sum += statNow(g, c, stat) * (c === holder ? POST_TIMES : 1);
  if (stat === 'mind') sum += g.wisdom;
  if (g.mates && (kind === 'nav' || kind === 'bos') && posts.nav === 'manoli' && posts.bos === 'luka') sum += 1;
  if (g.recipe && kind === 'doc') sum += 2;
  return sum;
}

/** Range the real difficulty will fall in, with the ship loaded as in `load`. */
export function range(g: Game, f: Forecast, load: Plan = plan(g)): [number, number] {
  const { hi, spread } = DIFFICULTY(g.trip, f.kind);
  const cut = (f.kind === 'scr' && g.consul ? 4 : 0) + riskyIn(load.cargo).filter((k) => GOODS[k].risky!.ease === f.kind).length * RISKY_EASE + (f.kind === 'calm' ? freeRoom(load) * CALM_EASE : 0);
  // Saves from before the difficulty was lowered may hold a higher forecast.
  const mid = Math.min(f.diff, hi + raise(g) + HARD[3].up + SURGE.up) - cut;
  return [mid - spread, mid + spread];
}
/** How likely a trouble is to be warded off, from sure to impossible. */
export type Look = 'safe' | 'likely' | 'even' | 'risky' | 'lost';
/** The real difficulty is equally likely to be any number from `lo` to `hi`. */
function lookAt(sum: number, lo: number, hi: number): Look {
  const p = (sum - lo + 1) / (hi - lo + 1);
  return p >= 1 ? 'safe' : p >= 0.6 ? 'likely' : p >= 0.4 ? 'even' : p > 0 ? 'risky' : 'lost';
}
/**
 * Medicine or a letter in store settles one trouble of its kind: the first the forecast shows, or a hidden one when
 * it shows none, so that what the player was told holds.
 */
function favour(g: Game, f: Forecast, list: Forecast[]): 'medicine' | 'letter' | undefined {
  const key = f.kind === 'doc' ? 'medicine' : f.kind === 'scr' ? 'letter' : undefined;
  if (!key || !g[key]) return undefined;
  const same = list.filter((x) => x.kind === f.kind);
  const first = same.find((x) => !x.hidden) ?? same[0];
  // The same card can come twice, so compare the entries; those for cargo are made afresh but come only once each.
  return first === f || (first?.card === f.card && f.card.startsWith('x-')) ? key : undefined;
}
const storyName = (id?: string) => (id ? (TALE[id]?.name ?? PERSONAL[id as PersonalId]?.name) : undefined);

/** A trouble that is safe thanks to something from earlier, and what that is. */
export interface Boost {
  kind: Kind;
  why: string;
  /** Nobody needs to take the post for it. */
  free: boolean;
  /** Not in the forecast; it only might come. */
  maybe?: boolean;
}
export function boosts(g: Game): Boost[] {
  const list = voyageCards(g, g.to!);
  const out: Boost[] = [];
  const said = (key: 'medicine' | 'letter') => {
    const name = storyName(g.from?.[key]);
    const what = key === 'medicine' ? tx('备好的药', 'medicine') : tx('留下的人情', 'a favour owed');
    return name ? tx(`「${name}」${what}`, `${what} from “${name}”`) : tx(`之前${what}`, `${what} from earlier`);
  };
  for (const f of list.filter((x) => !x.hidden)) {
    const key = favour(g, f, list);
    if (key) {
      out.push({ kind: f.kind, why: said(key), free: true });
      continue;
    }
    if (outlook(g, f) !== 'safe') continue;
    // Safe, but would it be without what earlier trips brought?
    const load = plan(g);
    const bare: Game = { ...drill(g, -1), consul: false, recipe: false, mates: false, wisdom: 0 };
    const [, hi] = range(bare, f, { ...load, cargo: {} });
    if (total(bare, f.kind) >= hi) continue;
    const why: string[] = [];
    const trained = g.team.filter((c) => practised(g, c, KIND_STAT[f.kind]));
    if (f.kind === 'scr' && g.consul) why.push(storyName(g.from?.consul) ? tx(`「${storyName(g.from?.consul)}」领事打过招呼`, `the consul’s word from “${storyName(g.from?.consul)}”`) : tx('领事打过招呼', 'the consul’s word'));
    if (f.kind === 'doc' && g.recipe) why.push(tx(`「${PAIRS.recipe.name}」`, `“${PAIRS.recipe.name}”`));
    if (g.mates && total(g, f.kind) > total({ ...g, mates: false }, f.kind)) why.push(tx(`「${PAIRS.mates.name}」`, `“${PAIRS.mates.name}”`));
    if (KIND_STAT[f.kind] === 'mind' && g.wisdom) why.push(tx(`全船学来的知识 +${g.wisdom}`, `the crew’s learning +${g.wisdom}`));
    if (trained.length) why.push(tx(`${names(trained)}练出来的${STAT_NAME[KIND_STAT[f.kind]]}`, `${STAT_NAME[KIND_STAT[f.kind]]} from practice (${names(trained)})`));
    for (const k of riskyIn(load.cargo)) if (GOODS[k].risky!.ease === f.kind) why.push(tx(`船上的${GOODS[k].name}`, `the ${GOODS[k].name} aboard`));
    if (why.length) out.push({ kind: f.kind, why: why.join(tx('、', ', ')), free: false });
  }
  for (const kind of hiddenKinds(g, g.to!)) {
    const key = kind === 'doc' ? 'medicine' : kind === 'scr' ? 'letter' : undefined;
    if (key && g[key] && !out.some((b) => b.kind === kind)) out.push({ kind, why: said(key), free: true, maybe: true });
  }
  return out;
}
export function outlook(g: Game, f: Forecast, posts: Posting = g.posts): Look {
  if (favour(g, f, g.to ? voyageCards(g, g.to) : [f])) return 'safe';
  const [lo, hi] = range(g, f);
  return lookAt(total(g, f.kind, posts), lo, hi);
}

/** One kind that chance makes a little harder or easier on a route for one trip. */
export interface Drift {
  kind: Kind;
  level: -1 | 1;
  why: string;
}
export interface Draft {
  shoal: Shoal;
  total: number;
  range: [number, number];
  look: Look;
}
/** Whether the ship is big enough by now for a full load to be a problem in shallow harbours. */
export const sitsDeep = (g: Game) => (g.hold ?? 0) + (g.refit ? 1 : 0) >= DEEP_HOLD;
/** The extra test for entering `to` with `load` units aboard, or null when there is none. */
export function draftTest(g: Game, to: PortId, load: number, posts: Posting = g.posts): Draft | null {
  const shoal = SHOALS[to];
  if (!shoal || !sitsDeep(g) || load < DEEP_LOAD) return null;
  const mid = shoal.need + (load - DEEP_LOAD) * DEEP_STEP;
  const sum = shoal.stats.reduce((a, s) => a + total(g, STAT_POST[s], posts), 0);
  const [lo, hi] = [mid - DEEP_SPREAD, mid + DEEP_SPREAD + raise(g)];
  return { shoal, total: sum, range: [lo, hi], look: lookAt(sum, lo, hi) };
}

/** What was set for this trip before going back a page, without anyone who cannot take a post. Arrival clears the posts. */
export function defaultPosts(g: Game): Posting {
  const open = postsOpen(g.trip).map((p) => p.id);
  const out: Posting = {};
  for (const p of open) {
    const c = g.posts[p];
    if (c && canPost(g, c)) out[p] = c;
  }
  return out;
}

// ---- Trade ----

export const capacity = (g: Game, repaired = 0) => HOLD + REFIT_ROOM * ((g.hold ?? 0) + (g.refit ? 1 : 0)) + (g.team.includes('joao') ? 1 : 0) - (g.damage - repaired);

export const buyPrice = (g: Game, good: GoodId) => Math.round(GOODS[good].buy * (g.deal?.good === good ? g.deal.mult : 1) * (newsHere(g)?.buy?.[0] === good ? newsHere(g)!.buy![1] : 1));
/** What this port has to offer now. */
export const onSale = (g: Game): GoodId[] => {
  const rare = newsHere(g)?.rare;
  const risky = GOOD_IDS.filter((k) => GOODS[k].from === g.at && g.trip >= (GOODS[k].risky?.since ?? Infinity));
  return [...(rare ? [rare] : []), ...risky, ...PORTS[g.at].goods];
};
export const maxBuy = (g: Game, good: GoodId) => (GOODS[good].rare ? MAX_RARE : GOODS[good].risky ? MAX_RISKY : MAX_BUY + (g.hold ?? 0) + (g.refit ? 1 : 0));
/** The next job the yard can do on the hold in this stay, ordered or not. */
export const refitHere = (g: Game) => {
  const job = REFITS[g.hold ?? 0];
  return g.at === 'V' && job && g.trip >= job.from ? job : undefined;
};
/** How news changes a selling price. */
const newsSell = (n: News | undefined, good: GoodId) => (n?.all ?? 1) * (n?.sell?.[0] === good ? n.sell[1] : 1);

/** Rise in selling prices at `p` for a stop at the end of trip `n`, from how long the ship has stayed away. */
function scarcity(g: Game, p: PortId, n: number): number {
  let last = p === 'T' ? TUNIS_FROM - 1 : 0;
  g.trips.slice(0, n - 1).forEach((t, i) => {
    if (t.to === p) last = i + 1;
  });
  return Math.min(SCARCE_MAX, Math.max(0, n - last - SCARCE_AFTER) * SCARCE);
}
/** Scarcity in the current stay, and on the next arrival at another port. Kept out of the UI on purpose: players find it in the prices. */
const scarceHere = (g: Game) => scarcity(g, g.at, g.trips.length);
const scarceNext = (g: Game, p: PortId) => scarcity(g, p, g.trips.length + 1);

/** Whether 索菲亚 knows people at this port, and what that does to selling prices. */
export const hasKin = (g: Game, p: PortId) => g.team.includes('sofia') && KIN_PORTS.includes(p);
const kin = (g: Game, p: PortId) => (hasKin(g, p) ? 1 + KIN_PAY : 1);
/** Price of the next unit here after `sold` units are already sold in this stay. */
export function sellPrice(g: Game, good: GoodId, sold = 0): number {
  const base = GOODS[good].sell[g.at];
  if (!base) return 0;
  const glut = Math.max(MIN_GLUT, (g.glut[g.at][good] ?? 1) - sold * DROP);
  return Math.round(base * (g.market[g.at][good] ?? 1) * glut * (1 + scarceHere(g)) * newsSell(newsHere(g), good) * (1 + (g.roughHere ?? 0)) * kin(g, g.at) * (g.fair && (!g.fair.good || g.fair.good === good) ? g.fair.mult : 1) * g.here.all * (g.here.good === good ? (g.here.goodMult ?? 1) : 1));
}
export const sellTotal = (g: Game, good: GoodId, n: number) => Array.from({ length: n }, (_, i) => sellPrice(g, good, i)).reduce((a, b) => a + b, 0);
/** First-unit price expected at another port on the next arrival. */
export function quote(g: Game, p: PortId, good: GoodId): number | null {
  const base = GOODS[good].sell[p];
  if (!base) return null;
  return Math.round(base * (g.nextMarket[p][good] ?? 1) * Math.min(1, (g.glut[p][good] ?? 1) + RECOVER) * (1 + scarceNext(g, p)) * (1 + roughPay(g, p)) * kin(g, p) * newsSell(newsAt(g, p), good));
}

export interface Plan {
  income: number;
  cost: number;
  money: number;
  cargo: Cargo;
  cap: number;
  used: number;
}
/** The hold and purse after the planned trade. */
/** Empty units in the hold; a damaged part of it is not room. */
export const freeRoom = (p: Plan) => Math.max(0, p.cap - p.used);
export function plan(g: Game): Plan {
  let income = 0;
  const cargo: Cargo = { ...g.cargo };
  for (const [k, n] of Object.entries(g.sell) as [GoodId, number][]) {
    income += sellTotal(g, k, n);
    cargo[k] = (cargo[k] ?? 0) - n;
  }
  let cost = g.repair * REPAIR_COST + (g.refit ? REFITS[g.hold ?? 0].cost : 0);
  for (const [k, n] of Object.entries(g.buy) as [GoodId, number][]) {
    cost += n * buyPrice(g, k);
    cargo[k] = (cargo[k] ?? 0) + n;
  }
  for (const k of Object.keys(cargo) as GoodId[]) if (!cargo[k]) delete cargo[k];
  return { income, cost, money: g.money + income - cost, cargo, cap: capacity(g, g.repair), used: count(cargo) };
}
export const planOk = (g: Game) => {
  const p = plan(g);
  return p.money >= 0 && p.used <= p.cap;
};
/** Change a planned amount, refusing anything that breaks stock, purse or hold. */
export function adjust(g: Game, what: 'sell' | 'buy' | 'repair' | 'refit', d: number, good?: GoodId): Game {
  const next: Game = { ...g, sell: { ...g.sell }, buy: { ...g.buy } };
  if (what === 'repair') next.repair += d;
  else if (what === 'refit') next.refit = d > 0;
  else if (good) {
    const list = what === 'sell' ? next.sell : next.buy;
    list[good] = (list[good] ?? 0) + d;
  }
  if (next.refit && !refitHere(g)) return g;
  if ((Object.entries(next.buy) as [GoodId, number][]).some(([k, n]) => n > maxBuy(next, k))) return g;
  if (next.repair < 0 || next.repair > g.damage) return g;
  if (good) {
    const n = (what === 'sell' ? next.sell : next.buy)[good] ?? 0;
    if (n < 0 || n > (what === 'sell' ? (g.cargo[good] ?? 0) : maxBuy(g, good))) return g;
    if (what === 'buy' && n > 0 && !onSale(g).includes(good)) return g;
  }
  const before = plan(g);
  const after = plan(next);
  if (after.money < 0 && after.money < before.money) return g;
  if (after.used > after.cap && after.used - after.cap > before.used - before.cap) return g;
  return next;
}
export const canBorrow = (g: Game) => g.loan < LOANS * LOAN_BACK && g.money < 100 && !count(g.cargo);
export const borrow = (g: Game): Game => (canBorrow(g) ? { ...g, money: g.money + LOAN, loan: g.loan + LOAN_BACK } : g);

// ---- Sailing ----

export interface Step {
  type: 'risk' | 'luck' | 'pair';
  id: string;
  tone: 'ok' | 'bad' | 'good';
  /** How badly it went, 0 to 4, when a trouble was not warded off. */
  tier?: number;
  title: string;
  text: string;
  history?: string;
  outcome: string;
  who?: CrewId[];
  kind?: Kind;
  /** Set on the shallow-harbour test, which sums two stats. */
  stats?: Stat[];
  total?: number;
  need?: number;
  range?: [number, number];
  wasHidden?: boolean;
  /** The two of 掰手腕 wait for the player's word. */
  ask?: [string, string];
  /** Ship state after this card, for the bar under the map. */
  now: { money: number; cargo: number; damage: number; down: CrewId[] };
}
/** Which of the five steps a shortfall falls into. */
const gapTier = (short: number) => Math.min(GAP_NAME.length - 1, Math.ceil(short / GAP_STEP) - 1);

export interface Voyage {
  steps: Step[];
  next: Game;
}

const names = (cs: CrewId[]) => cs.map((c) => CREW[c].name).join(tx('、', ', '));

function pairFor(g: Game, r: () => number): PairId | null {
  if (g.trip < 3) return null;
  const p = g.posts;
  const on = (c: CrewId) => g.team.includes(c);
  const idle = (c: CrewId) => on(c) && !postOf(p, c);
  const can: Record<PairId, boolean> = {
    mates: p.bos === 'luka' && p.nav === 'manoli',
    knots: p.bos === 'luka' && idle('bene'),
    wrestle: idle('stefan') && idle('luka'),
    speech: p.scr === 'stefan',
    herbs: false, // Checked at the end of the voyage, once someone is ill.
    stars: on('sofia') && (p.nav === 'sofia' || p.nav === 'manoli'),
    recipe: on('sofia') && (p.doc === 'sofia' || p.doc === 'jacob'),
    contest: on('joao') && (p.gun === 'joao' || p.gun === 'stefan'),
    africa: on('joao') && p.nav === 'manoli',
  };
  const list = (Object.keys(can) as PairId[]).filter((k) => can[k] && !g.donePairs.includes(k));
  return list.length ? pickOne(r, list) : null;
}

/** Stories of the times that could come up now: on arrival at `port`, or on board without one. */
const talesFor = (g: Game, port?: PortId) => TALES.filter((t) => t.port === port && g.trip >= t.from && g.trip <= t.until && t.who.every((c) => g.team.includes(c)) && !g.doneTales?.includes(t.id));

/** Chance of a story on board, on a voyage that has one to tell. */
const TALE_ABOARD = 0.7;

/** Those about to run out come first, so that a story of the times is not lost to one that can wait. */
function pickTale(r: () => number, list: Tale[]): Tale | undefined {
  if (!list.length) return undefined;
  const soonest = Math.min(...list.map((t) => t.until));
  return pickOne(r, list.filter((t) => t.until <= soonest + 1));
}

/** Apply what a story leaves behind, to a copy of the game. */
function gain(g0: Game, x: Gain, id: string): Game {
  const g: Game = { ...g0, stats: structuredClone(g0.stats), weak: [...g0.weak] };
  g.money += (x.money ?? 0) - (x.cost ?? 0);
  for (const [who, s] of x.stat ?? []) g.stats[who][s] += 1;
  if (x.wisdom) g.wisdom += 1;
  if (x.medicine) {
    if (!g.medicine) g.from = { ...g.from, medicine: id };
    g.medicine = true;
  }
  if (x.letter) {
    if (!g.letter) g.from = { ...g.from, letter: id };
    g.letter = true;
  }
  if (x.mend) {
    g.damage = 0;
    g.weak = [];
  }
  if (x.deal) g.deal = x.deal;
  if (x.fair) g.fair = x.fair;
  g.weak = [...new Set([...g.weak, ...(x.tire ?? [])])];
  return g;
}

/** What comes up first on arrival. */
const firstScene = (g: Game): Game['phase'] => (g.tales?.length ? 'tale' : g.personal ? 'personal' : 'port');

/** Commit the plan and sail: returns every card in order and the game on arrival. */
export function sail(g0: Game): Voyage {
  const to = g0.to!;
  const holder = { seed: g0.seed };
  const r = rng(holder);
  const p = plan(g0);
  let g: Game = {
    ...g0, money: p.money, cargo: p.cargo, damage: g0.damage - g0.repair, hold: (g0.hold ?? 0) + (g0.refit ? 1 : 0), refit: false, sell: {}, buy: {}, repair: 0,
    stats: structuredClone(g0.stats), glut: structuredClone(g0.glut), exp: structuredClone(g0.exp),
    donePairs: [...g0.donePairs], donePersonal: [...g0.donePersonal], later: [], notes: [],
  };
  for (const [k, n] of Object.entries(g0.sell) as [GoodId, number][]) g.glut[g.at][k] = Math.max(MIN_GLUT, (g.glut[g.at][k] ?? 1) - n * DROP);
  const rec: TripRecord = { from: g.at, to, posts: { ...g.posts }, blocked: 0, hit: 0, lost: 0, spent: p.cost, sold: p.income };

  // Everyone's state below is about the next trip; this trip runs on g.weak as it was at departure.
  const down = new Set<CrewId>();
  const ill = new Set<CrewId>();
  const here: Game['here'] = { all: 1 };
  const steps: Step[] = [];
  const push = (s: Omit<Step, 'now'>) => steps.push({ ...s, now: { money: g.money, cargo: count(g.cargo), damage: g.damage, down: [...down] } });
  const lose = (n: number) => {
    let gone = 0;
    for (; gone < n; gone++) {
      const units = (Object.entries(g.cargo) as [GoodId, number][]).flatMap(([k, q]) => Array<GoodId>(q).fill(k));
      if (!units.length) break;
      const k = pickOne(r, units);
      g.cargo[k]! -= 1;
      if (!g.cargo[k]) delete g.cargo[k];
    }
    rec.lost += gone;
    return gone ? tx(`丢了 ${gone} 份货`, `Lost ${gone} of the cargo`) : tx('舱里没货可丢', 'No cargo to lose');
  };
  const pay = (n: number) => {
    const real = Math.min(n, g.money);
    g.money -= real;
    return real;
  };
  const strike = (n: number) => {
    const pool = g.team.filter((c) => !down.has(c));
    const out: CrewId[] = [];
    while (out.length < n && pool.length) out.push(...pool.splice(Math.floor(r() * pool.length), 1));
    out.forEach((c) => {
      down.add(c);
      ill.add(c);
    });
    return out;
  };

  const FEE_LINE: Partial<Record<Kind | 'draft', (n: number) => string>> = {
    nav: (n) => tx(`船底蹭了一下，修补花了 ${n} 杜卡特`, `A scrape: ${n} ducats to patch it`),
    bos: (n) => tx(`帆撕了口子，修补花了 ${n} 杜卡特`, `A torn sail: ${n} ducats to mend it`),
    gun: (n) => tx(`给了 ${n} 杜卡特买路钱`, `Paid the pirates ${n} ducats to leave`),
    scr: (n) => tx(`罚了 ${n} 杜卡特`, `Fined ${n} ducats`),
    doc: (n) => tx(`药费 ${n} 杜卡特`, `Medicine: ${n} ducats`),
    draft: (n) => tx(`雇小船帮忙，花了 ${n} 杜卡特`, `Hired small boats for ${n} ducats`),
  };
  // tx() evaluates both languages, so every change to the game happens before the text is built.
  const punish = (kind: Kind | 'draft', tier: number, post?: CrewId): string[] => {
    const p = PENALTIES[kind][tier];
    const parts: string[] = [];
    if (p.damage) {
      const n = Math.min(p.damage, MAX_DAMAGE - g.damage);
      g.damage += n;
      parts.push(n ? tx(`船破损 ${n} 处`, `Ship damaged: ${n}`) : tx('船已经破得不能再破', 'The ship can’t get any more broken'));
    }
    if (p.sick) {
      const sick = names(strike(p.sick)) || tx('没有别的人', 'No one else');
      parts.push(kind === 'doc' ? tx(`${sick}生病`, `${sick} fell sick`) : tx(`${sick}晕船`, `${sick} seasick`));
    }
    if (p.fee) parts.push(FEE_LINE[kind]!(pay(p.fee)));
    if (p.late) {
      here.all *= 1 - p.late;
      const pct = Math.round(p.late * 100);
      parts.push(tx(`晚到了，下一站卖价 −${pct}%`, `Late: sale prices −${pct}% at the next stop`));
    }
    if (p.lose) parts.push(lose(p.lose));
    if (p.hurt && post) {
      down.add(post);
      parts.push(tx(`${CREW[post].name}受伤`, `${CREW[post].name} was hurt`));
    }
    return parts;
  };

  const forecast = voyageCards(g0, to);
  // A story of the times and an old kind of pair event take turns when both could come.
  const aboard = pickTale(r, talesFor(g));
  const old = pairFor(g, r);
  const tale = aboard && r() < (old ? 0.5 : TALE_ABOARD) ? aboard : undefined;
  const pair = tale ? null : old;
  let navExtra = 0;
  let wrestle = false;
  const runPair = (id: PairId) => {
    const base = { type: 'pair' as const, id, tone: 'good' as const, title: PAIRS[id].name, text: PAIRS[id].text, who: PAIRS[id].who as CrewId[] };
    g.donePairs.push(id);
    const raise = (c: CrewId, s: Stat) => {
      g.stats[c][s] += 1;
    };
    switch (id) {
      case 'mates':
        g.mates = true;
        return push({ ...base, outcome: tx('以后马诺利领航、卢卡当水手长时，暗礁和风暴合计各 +1', 'From now on, with Manoli as Pilot and Luka as Bosun, reef and storm totals +1 each') });
      case 'knots':
        raise('bene', 'body');
        return push({ ...base, outcome: tx('贝内代托体力 +1', 'Benedetto’s Strength +1') });
      case 'wrestle':
        wrestle = true;
        return push({ ...base, outcome: '', ask: [tx('劝开。没有变化', 'Pull them apart. Nothing changes'), tx('让他们打一架。两人下一趟不能上岗，能力各 −1，之后体力各 +1', 'Let them fight. No post for either next trip, all abilities −1, then Strength +1 each')] });
      case 'speech':
        raise('bene', 'tongue');
        return push({ ...base, outcome: tx('贝内代托口才 +1', 'Benedetto’s Speech +1') });
      case 'stars': {
        const learner: CrewId = g.posts.nav === 'manoli' ? 'sofia' : 'manoli';
        raise(learner, 'mind');
        return push({ ...base, outcome: tx(`${CREW[learner].name}知识 +1`, `${CREW[learner].name}’s Knowledge +1`) });
      }
      case 'recipe':
        g.recipe = true;
        return push({ ...base, outcome: tx('以后疫病合计 +2', 'Disease total +2 from now on') });
      case 'contest': {
        const winner: CrewId = r() < 0.5 ? 'joao' : 'stefan';
        raise(winner, 'nerve');
        return push({ ...base, outcome: tx(`${CREW[winner].name}赢了，胆识 +1`, `${CREW[winner].name} wins: Nerve +1`) });
      }
      case 'africa':
        navExtra = 2;
        g.later.push({ who: 'joao', stat: 'mind' });
        return push({ ...base, outcome: tx('这趟暗礁更难。吵完和好，到港后若昂知识 +1', 'Reefs are harder this trip. They make up, and on arrival João’s Knowledge +1') });
      case 'herbs':
        ill.forEach((c) => down.delete(c));
        ill.clear();
        return push({ ...base, outcome: tx('生病和晕船的人都好了', 'The sick and seasick have all recovered') });
    }
  };

  const luckAt = r() < 0.45 ? int(r, 0, forecast.length) : -1;
  const runLuck = () => {
    const held = Object.keys(g.cargo).filter((k) => GOODS[k as GoodId].sell[to]) as GoodId[];
    const can: LuckId[] = ['wind', 'friend', 'letters', 'drift'];
    if (held.length) can.push('short', 'short');
    if (down.size) can.push('elmo', 'elmo');
    const id = pickOne(r, can);
    let outcome: string;
    if (id === 'wind') {
      here.all *= 1.08;
      outcome = tx('货新鲜，下一站卖价 +8%', 'Fresh goods: sale prices +8% at the next stop');
    } else if (id === 'friend' || id === 'letters') {
      const n = id === 'friend' ? 40 : 30;
      g.money += n;
      outcome = tx(`得 ${n} 杜卡特`, `Got ${n} ducats`);
    } else if (id === 'short') {
      here.good = pickOne(r, held);
      here.goodMult = 1.25;
      outcome = tx(`${PORTS[to].name}的${GOODS[here.good].name}卖价 +25%`, `${GOODS[here.good].name} sells for 25% more in ${PORTS[to].name}`);
    } else if (id === 'elmo') {
      down.clear();
      ill.clear();
      outcome = tx('船上的伤病全好了', 'Everyone aboard has recovered');
    } else if (count(g.cargo) < capacity(g)) {
      const k = pickOne(r, (['cheese', 'wine', 'fur', 'incense', 'leather'] as GoodId[]).filter((x) => GOODS[x].from !== to));
      g.cargo[k] = (g.cargo[k] ?? 0) + 1;
      outcome = tx(`捞到 1 份${GOODS[k].name}`, `Fished up 1 ${GOODS[k].name}`);
    } else {
      g.money += 25;
      outcome = tx('舱满了，就地转卖，得 25 杜卡特', 'The hold is full, so you sold it on the spot for 25 ducats');
    }
    push({ type: 'luck', id, tone: 'good', title: LUCK[id].name, text: LUCK[id].text, history: LUCK[id].history, outcome });
  };

  if (tale) {
    g = gain(g, tale.gain!, tale.id);
    g.doneTales = [...(g.doneTales ?? []), tale.id];
    push({ type: 'pair', id: tale.id, tone: 'good', title: tale.name, text: tale.text, history: tale.history, who: tale.who, outcome: gainText(tale.gain!) });
  }
  if (pair) runPair(pair);
  forecast.forEach((f, i) => {
    if (i === luckAt) runLuck();
    const card = RISK[f.card];
    const { spread } = DIFFICULTY(g.trip);
    const base = { type: 'risk' as const, id: card.id, title: card.name, text: card.text, history: card.history, kind: f.kind, wasHidden: f.hidden };
    const key = favour(g, f, forecast);
    if (key) {
      const med = key === 'medicine';
      if (med) g.medicine = false;
      else g.letter = false;
      rec.blocked += 1;
      return push({ ...base, tone: 'ok', outcome: med ? tx('早先备好的药派上了用场，挡住了', 'The medicine you had in store did its work: blocked') : tx('早先留下的人情派上了用场，直接放行', 'A favour from earlier paid off, and you were waved through') });
    }
    const extra = f.kind === 'nav' ? navExtra : 0;
    // What was loaded counts to the end, even if some of it is lost on the way.
    const [lo, hi] = range(g, f, p);
    const need = lo + int(r, 0, spread * 2) + extra;
    const t = total(g, f.kind);
    const post = f.kind === 'calm' ? undefined : g.posts[f.kind];
    const who = post ? [post] : undefined;
    const score = { total: t, need, range: [lo + extra, hi + extra] as [number, number], who };
    if (t >= need) {
      rec.blocked += 1;
      const line = post ? `${CREW[post].name}${tx('', ' ')}${GOOD_LINES[f.kind]}` : f.kind === 'calm' ? tx('大家轮流干活，没有耽误', 'Everyone took turns, and no time was lost') : tx('没人在岗，靠大家一起扛住了', 'No one at the post, but together you held out');
      return push({ ...base, ...score, tone: 'ok', outcome: tx(`挡住了。${line}`, `Blocked. ${line}`) });
    }
    rec.hit += 1;
    const tier = gapTier(need - t);
    const parts = punish(f.kind, tier, post);
    const good = GOOD_IDS.find((k) => CARGO_RISKS[k]?.id === card.id);
    if (good && g.cargo[good]) {
      parts.push(tx(`${g.cargo[good]} 份${GOODS[good].name}全没了`, `All ${g.cargo[good]} ${GOODS[good].name} lost`));
      rec.lost += g.cargo[good]!;
      delete g.cargo[good];
    }
    push({ ...base, ...score, tone: 'bad', tier, outcome: tx(`差 ${need - t}，${GAP_NAME[tier]}。${parts.join('，')}`, `${need - t} short: ${GAP_NAME[tier].toLowerCase()}. ${parts.join(', ')}`) });
  });
  // The consul's word holds for the whole voyage, as the forecast says.
  if (forecast.some((f) => f.kind === 'scr')) g.consul = false;
  if (luckAt === forecast.length) runLuck();
  if (!pair && g.trip >= 3 && ill.size && !g.donePairs.includes('herbs')) runPair('herbs');

  // Goods lost on the way lighten the ship, so the load is the one it arrives with.
  const draft = draftTest(g, to, count(g.cargo));
  if (draft) {
    const { shoal, range: span } = draft;
    const need = int(r, span[0], span[1]);
    const who = shoal.stats.flatMap((s) => g.posts[STAT_POST[s]] ?? []);
    const base = { type: 'risk' as const, id: 'draft', title: shoal.title, text: shoal.text, history: shoal.history, stats: shoal.stats, total: draft.total, need, range: span, who };
    if (draft.total >= need) {
      rec.blocked += 1;
      push({ ...base, tone: 'ok', outcome: tx(`过关了。${shoal.ok}`, `Made it. ${shoal.ok}`) });
    } else {
      rec.hit += 1;
      const short = need - draft.total;
      const tier = gapTier(short);
      const parts = punish('draft', tier);
      push({ ...base, tone: 'bad', tier, outcome: tx(`差 ${short}，${GAP_NAME[tier]}。${parts.join('，')}`, `${short} short: ${GAP_NAME[tier].toLowerCase()}. ${parts.join(', ')}`) });
    }
  }

  // Arrival.
  for (const [post, c] of Object.entries(g.posts) as [Post, CrewId][]) {
    const e = (g.exp[c] ??= {});
    const before = skill(e[post] ?? 0).bonus;
    e[post] = (e[post] ?? 0) + 1;
    if (skill(e[post]).bonus === before) continue;
    const { name, stat } = POSTS.find((x) => x.id === post)!;
    g.stats[c][stat] += 1;
    g.notes.push({ tone: 'good', who: [c], text: tx(`${CREW[c].name}当${name}练出来了：${STAT_NAME[stat]} +1`, `Serving as ${name} has made ${CREW[c].name} better: ${STAT_NAME[stat]} +1`) });
  }
  if (g.trip >= REST_FROM) {
    g.streak = Object.fromEntries(g.team.map((c) => [c, postOf(g.posts, c) ? (g0.streak?.[c] ?? 0) + 1 : 0]));
    const tired = g.team.filter((c) => mustRest(g, c));
    if (tired.length && g.trip < TRIPS) g.notes.push({ tone: 'note', who: tired, text: tx(`${names(tired)}连着上岗两趟，下一趟歇一趟，只当水手`, `${names(tired)}: on duty two trips running, rest next trip as sailors`) });
  }
  for (const l of [...g0.later, ...g.later]) {
    if (l.stat === 'all') {
      g.wisdom += 1;
      g.notes.push({ tone: 'good', who: [l.who], text: tx(`${CREW[l.who].name}缓过来了，还带着大家读那包旧纸。全船知识合计 +1`, `${CREW[l.who].name} is better and reads the old papers with everyone. The whole crew’s Knowledge total +1`) });
    } else {
      g.stats[l.who][l.stat] += 1;
      g.notes.push({ tone: 'good', who: [l.who], text: tx(`${CREW[l.who].name}缓过来了，${{ body: '体力', mind: '知识', nerve: '胆识', tongue: '口才' }[l.stat]} +1`, `${CREW[l.who].name} is better: ${{ body: 'Strength', mind: 'Knowledge', nerve: 'Nerve', tongue: 'Speech' }[l.stat]} +1`) });
    }
  }
  g.later = [];
  g.money += SHOP_INCOME;
  if (to === 'C' && (g.damage || down.size)) {
    g.notes.push({ tone: 'good', text: tx('坎迪亚的船坞免费修好了船，伤病的人也养好了', 'The yard in Candia repaired the ship for free, and the sick and hurt recovered') });
    g.damage = 0;
    down.clear();
  }
  g.weak = [...down];
  if (g.weak.length && g.trip < TRIPS) g.notes.push({ tone: 'bad', who: g.weak, text: tx(`${names(g.weak)}还没恢复，下一趟不能上岗，能力各 −1`, `${names(g.weak)} not recovered: no post next trip, all abilities −1`) });
  g.here = here;
  g.roughHere = roughPay(g, to);
  g.deal = undefined;
  g.fair = undefined;
  for (const pid of PORT_IDS) for (const k of Object.keys(g.glut[pid]) as GoodId[]) g.glut[pid][k] = Math.min(1, g.glut[pid][k]! + RECOVER);
  g.market = g.nextMarket;
  g.nextMarket = rollMarket(r);
  g.log = [...g0.log, { trip: g.trip, from: g.at, to, items: steps.map((s) => ({ tone: s.tone, text: tx(`${s.title}：${s.outcome}`, `${s.title}: ${s.outcome}`), who: s.who })) }];
  g.trips = [...g0.trips, rec];
  g.newsHere = g0.news?.[to]?.id;
  g.at = to;
  g.to = undefined;
  // Every trip the posts are filled afresh.
  g.posts = {};
  g.trip += 1;
  if (g.trip > TRIPS) finish(g);
  else {
    g.personal = undefined;
    const mine = PERSONALS.filter((e) => e.port === to && g.team.includes(e.who) && g.trip >= (e.from ?? 2) && g.trip <= (e.until ?? TRIPS) && !g.donePersonal.includes(e.id));
    // One event of the port itself, then one matter of the crew: of the times if there is one, otherwise their own.
    const here = talesFor(g, to);
    const event = pickTale(r, here.filter((t) => !t.who.length));
    const affair = pickTale(r, here.filter((t) => t.who.length));
    g.tales = [event, affair].filter((t) => t !== undefined).map((t) => t.id);
    if (mine.length && !affair) g.personal = pickOne(r, mine).id;
    lookAhead(g, r);
    g.phase = g.trip === 4 ? 'recruit' : firstScene(g);
  }
  g.seed = holder.seed;
  if (wrestle) steps.find((s) => s.id === 'wrestle')!.outcome = tx('你把两个人拉开了', 'You pulled them apart');
  return { steps, next: g };
}
const GOOD_LINES: Record<Kind, string> = {
  nav: tx('提前看出了水色不对', 'saw in time that the water had changed colour'), bos: tx('带人抢在风前收好了帆', 'got the sails in before the wind came'), gun: tx('让弩手排在船舷，对方掉头走了', 'lined up the crossbowmen, and they turned away'), scr: tx('三言两语说通了', 'talked it over in a few words'), doc: tx('早早把病人隔开了', 'kept the sick apart early on'), calm: '',
};

/** The player let 斯特凡 and 卢卡 fight it out; applied to the game on arrival. */
export function letThemFight(g: Game): Game {
  if (g.phase === 'end') return g;
  // Candia heals on arrival, but this quarrel is about the next trip.
  return {
    ...g,
    weak: [...new Set<CrewId>([...g.weak, 'stefan', 'luka'])],
    later: [...g.later, { who: 'stefan', stat: 'body' }, { who: 'luka', stat: 'body' }],
    log: g.log.map((l, i) => (i < g.log.length - 1 ? l : { ...l, items: l.items.map((n) => (n.text.startsWith(PAIRS.wrestle.name) ? { ...n, text: tx(`${PAIRS.wrestle.name}：两人打了一架`, `${PAIRS.wrestle.name}: the two had a fight`) } : n)) })),
    notes: [...g.notes, { tone: 'bad', who: ['stefan', 'luka'], text: tx('斯特凡和卢卡鼻青脸肿，下一趟不能上岗，能力各 −1，之后体力各 +1', 'Stefan and Luka are black and blue: no post next trip, all abilities −1, then Strength +1 each') }],
  };
}

function finish(g: Game) {
  let sum = 0;
  for (const [k, n] of Object.entries(g.cargo) as [GoodId, number][]) {
    // Goods sold where they come from fetch half of what they cost.
    sum += GOODS[k].sell[g.at] ? sellTotal(g, k, n) : Math.round((GOODS[k].buy * n) / 2);
  }
  g.money += sum;
  g.notes.push({ tone: 'good', text: tx(`最后一批货卖得 ${sum} 杜卡特`, `The last cargo sold for ${sum} ducats`) });
  if (g.at === 'V') {
    g.money += HOME_BONUS;
    g.notes.push({ tone: 'good', text: tx(`回到威尼斯，街坊凑了 ${HOME_BONUS} 杜卡特的贺礼`, `Back in Venice, the neighbours collected ${HOME_BONUS} ducats as a gift`) });
  }
  if (g.loan) {
    const back = Math.min(g.loan, g.money);
    g.money -= back;
    g.notes.push({ tone: 'note', text: tx(`还清行会的 ${back} 杜卡特`, `Paid back the guild’s ${back} ducats`) });
    g.loan = 0;
  }
  g.cargo = {};
  g.phase = 'end';
}

// ---- Port steps ----

export function recruit(g: Game, c: CrewId): Game {
  if (!RECRUITS.includes(c) || g.team.length > STARTERS.length) return g;
  return { ...g, team: [...g.team, c], phase: firstScene(g) };
}

/** Settle the story at hand; `option` is 0 or 1 where there is a choice. One that cannot be paid for falls to the other. */
export function settleTale(g0: Game, option = 0): Game {
  const [id, ...rest] = g0.tales ?? [];
  const t = id ? TALE[id] : undefined;
  const pick = t?.choices ? (option === 0 && g0.money >= (t.choices[0].gain.cost ?? 0) ? t.choices[0].gain : t.choices[1].gain) : t?.gain;
  const g = { ...gain(g0, pick ?? {}, id ?? ''), tales: rest, doneTales: [...(g0.doneTales ?? []), ...(id ? [id] : [])] };
  return { ...g, phase: firstScene(g) };
}

/** Settle the personal event; `option` is 0 or 1 where there is a choice. */
export function settlePersonal(g0: Game, option = 0): Game {
  const id = g0.personal;
  if (!id) return { ...g0, phase: 'port' };
  const e = PERSONAL[id];
  const g: Game = { ...g0, phase: 'port', personal: undefined, donePersonal: [...g0.donePersonal, id], stats: structuredClone(g0.stats), later: [...g0.later], weak: [...g0.weak] };
  const raise = (s: Stat) => {
    g.stats[e.who][s] += 1;
  };
  const tire = () => {
    if (!g.weak.includes(e.who)) g.weak.push(e.who);
  };
  const paid = option === 0 && g.money >= (e.cost ?? 0);
  if (e.cost && paid) g.money -= e.cost;
  switch (id) {
    case 'luka-V':
      if (g.damage) g.damage = 0;
      else raise('body');
      break;
    case 'luka-C':
      if (paid) raise('nerve');
      else tire();
      break;
    case 'manoli-C':
      g.deal = { good: 'wine', mult: 0.8 };
      break;
    case 'manoli-K':
    case 'joao-A':
      raise('mind');
      if (id === 'joao-A') g.clue = true;
      break;
    case 'stefan-V':
      if (paid) raise('nerve');
      break;
    case 'stefan-K':
      tire();
      g.later.push({ who: 'stefan', stat: 'nerve' });
      break;
    case 'jacob-A':
      g.medicine = true;
      break;
    case 'jacob-T':
      g.letter = true;
      break;
    case 'bene-V':
      if (paid) raise('tongue');
      else tire();
      break;
    case 'bene-A':
      g.consul = true;
      break;
    case 'sofia-C':
      if (option === 0) g.money += 120;
      else raise('tongue');
      break;
    case 'sofia-K':
      tire();
      g.later.push({ who: 'sofia', stat: 'all' });
      break;
    case 'luka-T':
      if (paid) {
        raise('nerve');
        raise('body');
      } else tire();
      break;
    case 'manoli-V':
      if (paid) raise('mind');
      else tire();
      break;
    case 'stefan-C':
      tire();
      g.later.push({ who: 'stefan', stat: 'nerve' });
      break;
    case 'jacob-V':
      if (option === 0) g.money += 150;
      else raise('mind');
      break;
    case 'bene-C':
      if (paid) raise('nerve');
      break;
    case 'sofia-V':
      g.wisdom += 1;
      break;
    case 'joao-V':
      raise('mind');
      break;
    case 'joao-T':
      g.deal = { good: 'gold', mult: 0.85 };
      break;
    case 'luka-R':
      if (g.damage) g.damage -= 1;
      else raise('body');
      break;
    case 'manoli-R':
      raise('mind');
      break;
    case 'stefan-R':
      raise('nerve');
      break;
    case 'jacob-R':
      g.medicine = true;
      break;
    case 'bene-R':
      if (paid) raise('tongue');
      else tire();
      break;
    case 'sofia-R':
      if (option === 0) g.money += 60;
      else raise('mind');
      break;
    case 'joao-R':
      g.wisdom += 1;
      break;
  }
  for (const key of ['medicine', 'letter', 'consul'] as const) if (g[key] && !g0[key]) g.from = { ...g.from, [key]: id };
  return g;
}

/** Chance that a stay spent resting brings one of the crew's rest stories. */
export const REST_STORY = 0.5;
/** Who cannot take a post this trip, when it is so many that a trip of rest is worth suggesting. */
export function restFor(g: Game): CrewId[] {
  const out = g.trip < TRIPS ? g.team.filter((c) => !canPost(g, c)) : [];
  return out.length >= 2 ? out : [];
}
/** Whether the ship can stay in port for a trip: not on the last one, which would end the game ashore. */
export const canRest = (g: Game) => g.phase === 'choose' && g.trip < TRIPS;
/**
 * Spend the coming trip resting in port: everyone who is ill or hurt gets well, delayed raises land, nobody is
 * worn out any more. The times, the news and the routes move on. Nothing is traded and no trip is recorded, so the other ports do not count it as time away.
 */
export function rest(g0: Game): Game {
  if (!canRest(g0)) return g0;
  const holder = { seed: g0.seed };
  const r = rng(holder);
  const g: Game = { ...g0, stats: structuredClone(g0.stats), later: [], posts: {}, streak: {}, weak: [], notes: [], to: undefined, personal: undefined, tales: undefined };
  g.notes.push({ tone: 'good', text: g0.weak.length ? tx(`在${PORTS[g.at].name}休整了一趟，${names(g0.weak)}${g0.weak.length > 1 ? '都' : ''}养好了`, `Rested a trip in ${PORTS[g.at].name}; ${names(g0.weak)}${g0.weak.length > 1 ? ' all' : ''} recovered`) : tx(`在${PORTS[g.at].name}休整了一趟，大家都歇足了`, `Rested a trip in ${PORTS[g.at].name}; everyone is fresh`) });
  g.notes.push({ tone: 'note', text: tx('这段日子海上也在变，各条航线的风险和近况都换过了', 'The sea has changed meanwhile: risks and news are new on every route') });
  for (const l of g0.later) {
    const raised = l.stat === 'all' ? null : l.stat;
    if (raised) {
      g.stats[l.who][raised] += 1;
      g.notes.push({ tone: 'good', who: [l.who], text: tx(`${CREW[l.who].name}缓过来了，${STAT_NAME[raised]} +1`, `${CREW[l.who].name} is better: ${STAT_NAME[raised]} +1`) });
    } else {
      g.wisdom += 1;
      g.notes.push({ tone: 'good', who: [l.who], text: tx(`${CREW[l.who].name}缓过来了，还带着大家读那包旧纸。全船知识合计 +1`, `${CREW[l.who].name} is better and reads the old papers with everyone. The whole crew’s Knowledge total +1`) });
    }
  }
  g.money += SHOP_INCOME;
  g.trip += 1;
  const stories = RESTS.filter((e) => g.team.includes(e.who) && !g.donePersonal.includes(e.id));
  if (stories.length && r() < REST_STORY) g.personal = pickOne(r, stories).id;
  const event = pickTale(r, talesFor(g, g.at).filter((t) => !t.who.length));
  if (event) g.tales = [event.id];
  lookAhead(g, r);
  g.seed = holder.seed;
  g.phase = g.trip === 4 && g.team.length === STARTERS.length ? 'recruit' : firstScene(g);
  return g;
}

export function chooseNext(g: Game, to: PortId): Game {
  const next: Game = { ...g, to, posts: defaultPosts(g), phase: 'posts' };
  if (g.trip > TEACH_UNTIL) return next;
  // Someone may have fallen out or grown since the forecast was made; keep the teaching trips fair.
  const list = (g.forecast[to] ?? []).map((f) => {
    const { lo, hi } = teachRange(g, f.kind);
    return { ...f, diff: Math.min(hi, Math.max(lo, f.diff)) };
  });
  return { ...next, forecast: { ...g.forecast, [to]: list } };
}

/** Put someone on a post, moving or swapping as needed; null when they cannot take one or all places are taken. */
export function assign(g: Game, post: Post, c: CrewId): Posting | null {
  if (!canPost(g, c)) return null;
  const posts = { ...g.posts };
  const old = postOf(posts, c);
  if (old) delete posts[old];
  if (!posts[post] && Object.keys(posts).length >= maxPosted(g.trip)) return null;
  if (old && posts[post]) posts[old] = posts[post];
  posts[post] = c;
  return posts;
}
