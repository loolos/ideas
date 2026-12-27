// Pure rules of the game: no React, no DOM. Every function returns new state.
import { BIG_DISH, DISHES, DISH_IDS, isPair, type DishId, type Taste } from './dishes';

export const SIZE = 4;
export const CELLS = SIZE * SIZE;

/** The most guests seated in each round; fewer come when there is not enough food for them. */
export const ROUNDS: readonly number[] = [3, 4, 4, 5, 5, 6, 6, 7, 7, 7];
/** New dishes in every round. */
export const DISHES_PER_ROUND = 3;

/** From this round on (0-based), some guests want several different tastes. */
export const LIST_FROM = 4;
/** Rounds a guest waits before leaving hungry (without paying). */
export const PATIENCE = 3;
/** Servings after which a plate is cleared away, even if food is left. */
export const TABLE_LIFE = 2;
/** Any plate or glass holds 1 to this many portions, depending on who is in the room. */
export const MAX_PORTIONS = 3;
/** The big pan holds more, and comes every so many rounds, from the first one on. */
export const PAN_PORTIONS = 6;
const MIN_PAN = 4;
export const PAN_EVERY = 3;
/** Portions the new dishes of a round are expected to bring, when guests are invited. */
const NEW_PORTIONS = 8;
export const PRICE_PER_DISH = 3;
export const TIP_PER_HEART = 3;
/** Extra tip for the nth guest satisfied by the same serving. */
export const CHAIN_TIP = 2;
/** What a guest costs who waits until the end and leaves without a single bite. */
export const HUNGRY_FINE = 5;
/** What a dish costs that a picky guest cannot stand. */
export const BAD_FINE = 3;
/** In the level with picky guests, the share of new guests who are. */
const PICKY = 0.4;

export type LevelId = 1 | 2 | 3 | 4 | 5;

interface Level {
  drinks: boolean;
  pairs: boolean;
  picky: boolean;
  /** Now and then a big pan comes that feeds all eight cells around it. */
  pan: boolean;
  stars: readonly [number, number, number];
  perfect: number;
}

/**
 * Every level adds one thing: the first is a short menu of food, the second brings drinks, which pass
 * food on, the third pays tips for dishes that go together, with the rest of the menu, the fourth
 * has picky guests, and the fifth a big pan that also feeds the cells diagonally next to it. `stars` is the total income for one, two and three stars, and `perfect` is about
 * the best game in twenty when every dish follows the light.
 */
export const LEVELS: Record<LevelId, Level> = {
  1: { drinks: false, pairs: false, picky: false, pan: false, stars: [130, 180, 215], perfect: 355 },
  2: { drinks: true, pairs: false, picky: false, pan: false, stars: [150, 205, 250], perfect: 400 },
  3: { drinks: true, pairs: true, picky: false, pan: false, stars: [180, 250, 300], perfect: 515 },
  4: { drinks: true, pairs: true, picky: true, pan: false, stars: [170, 235, 280], perfect: 495 },
  5: { drinks: true, pairs: true, picky: true, pan: true, stars: [190, 265, 320], perfect: 540 },
};

export interface Guest {
  id: number;
  /** Favourite tastes still wanted. Each is wanted once: more of the same only fills the guest. */
  wants: Taste[];
  /** True for a guest with a shopping list of several tastes. */
  list: boolean;
  /** Dishes needed to be full, and eaten so far. Any dish next to the guest counts. */
  need: number;
  eaten: number;
  /** A taste this guest cannot stand; a dish of it next to them wastes a bite and costs money. */
  hates?: Taste;
  /** How many of the dishes eaten were of that taste. */
  bad?: number;
  /** Dishes already eaten: nobody takes a second bite of the same dish. */
  tasted: DishId[];
  /** Satisfaction so far; becomes the tip. */
  hearts: number;
  /** Servings this guest will still wait for. */
  patience: number;
  look: number;
}

/** A plate stays until it is eaten up, or for `servings` more servings at most. */
export interface Plate {
  id: number;
  dish: DishId;
  portions: number;
  servings: number;
}

/** A new dish of this round; `cell` is where the player has put it. */
export interface TrayDish extends Plate {
  cell: number | null;
}

export interface Game {
  v: 4;
  /** Missing in games saved when there was only one level; that one had everything. */
  level?: LevelId;
  round: number;
  bills: number;
  tips: number;
  happy: number;
  left: number;
  bestChain: number;
  /** Lost to guests who left without a bite; missing in older saved games. */
  fines?: number;
  nextId: number;
  guests: (Guest | null)[];
  plates: (Plate | null)[];
  tray: TrayDish[];
  /** In a guided round, the one cell each dish of the tray goes to, in order. */
  guide?: number[];
  over: boolean;
}

export type Rng = () => number;

export const neighbours = (cell: number): number[] => {
  const x = cell % SIZE;
  const out: number[] = [];
  if (cell >= SIZE) out.push(cell - SIZE);
  if (x < SIZE - 1) out.push(cell + 1);
  if (cell < CELLS - SIZE) out.push(cell + SIZE);
  if (x > 0) out.push(cell - 1);
  return out;
};

/** The cells a dish feeds: the four beside it, or all eight around the big pan. */
export const reachOf = (dish: DishId, cell: number): number[] => {
  if (dish !== BIG_DISH) return neighbours(cell);
  const [x, y] = [cell % SIZE, Math.floor(cell / SIZE)];
  return Array.from({ length: CELLS }, (_, c) => c).filter((c) => c !== cell && Math.abs((c % SIZE) - x) <= 1 && Math.abs(Math.floor(c / SIZE) - y) <= 1);
};

export const mostPortions = (dish: DishId) => (dish === BIG_DISH ? PAN_PORTIONS : MAX_PORTIONS);

export interface Bite {
  cell: number;
  taste: Taste;
  /** The guest wanted this taste. */
  loved: boolean;
  hearts: number;
  /** The guest cannot stand it: the bite is wasted and costs BAD_FINE. */
  bad?: boolean;
  /** Shares the big pan with the guest in the next cell: they chat, which is worth a heart. */
  chat?: boolean;
  /** Cell of the plate the guest reached across: a drink on the way to food, or the other way round. */
  via?: number;
}

export type Step =
  | { kind: 'eat'; cell: number; paired: boolean; bites: Bite[] }
  /** `chain` is the guest's place among those who got full; 0 for one who leaves half fed or annoyed. */
  | { kind: 'pay'; cell: number; chain: number; bill: number; tip: number }
  | { kind: 'leave'; cell: number; fine: number };

export interface Serving {
  steps: Step[];
  /** Pairs of neighbouring cells whose dishes do something for each other. */
  links: [number, number][];
  bills: number;
  tips: number;
  fines: number;
  chain: number;
}

export const levelOf = (game: Game): LevelId => game.level ?? 3;

/** Dishes that only the later levels serve; the others make do with two of each kind. */
const LATE_DISHES: DishId[] = ['boquerones', 'albondigas', 'pan'];

export const menuOf = (level: LevelId): DishId[] =>
  DISH_IDS.filter((d) => (LEVELS[level].pan || d !== BIG_DISH) && (LEVELS[level].drinks || DISHES[d].taste !== 'drink') && (LEVELS[level].pairs || !LATE_DISHES.includes(d)));

/** Do these two do anything for each other in this level? Before the third, only a drink and its food do. */
export const matches = (level: LevelId, a: DishId, b: DishId) =>
  isPair(a, b) && (LEVELS[level].pairs || (LEVELS[level].drinks && (DISHES[a].taste === 'drink') !== (DISHES[b].taste === 'drink')));

/** All plates on the table: the ones left from before plus the newly placed ones. */
export function tableOf(game: Game, tray: TrayDish[] = game.tray): (Plate | null)[] {
  const table = [...game.plates];
  for (const d of tray) if (d.cell !== null) table[d.cell] = d;
  return table;
}

/**
 * Works out one serving: what every guest eats, who is full, and what they pay.
 * A guest takes one portion of each dish that reaches them, never the same dish twice, and stops
 * when full. A drink and food that goes with it pass each other on: across a neighbouring drink,
 * a guest also reaches the food beside it, and across food the drink beside it.
 * Favourite and paired dishes are eaten first; when a plate runs short, the guest who is
 * closest to being full goes first. What a picky guest cannot stand comes last, only straight from
 * its plate, and only while they are still hungry.
 */
export function serve(game: Game, table: (Plate | null)[]): Serving {
  const { guests } = game;
  const level = levelOf(game);
  const eaten = guests.map((g) => g?.eaten ?? 0);
  const hearts = guests.map((g) => g?.hearts ?? 0);
  const bad = guests.map((g) => g?.bad ?? 0);
  const portions = table.map((p) => p?.portions ?? 0);
  const out: Serving = { steps: [], links: [], bills: 0, tips: 0, fines: 0, chain: 0 };

  const paired = table.map((plate, cell) => {
    if (!plate) return false;
    const partners = neighbours(cell).filter((n) => table[n] && matches(level, plate.dish, table[n].dish));
    for (const n of partners) if (n > cell) out.links.push([cell, n]);
    return LEVELS[level].pairs && partners.length > 0;
  });
  // Every bite somebody could take, straight from the plate or across the matching drink or food beside it.
  const isDrink = (plate: Plate) => DISHES[plate.dish].taste === 'drink';
  const offers: { from: number; cell: number; via?: number }[] = [];
  table.forEach((plate, from) => {
    if (!plate) return;
    const add = (cell: number, via?: number) => {
      if (!guests[cell] || offers.some((o) => o.from === from && o.cell === cell)) return;
      offers.push(via === undefined ? { from, cell } : { from, cell, via });
    };
    for (const n of reachOf(plate.dish, from)) add(n);
    for (const via of neighbours(from)) {
      const other = table[via];
      if (other && isDrink(other) !== isDrink(plate) && isPair(other.dish, plate.dish)) for (const n of neighbours(via)) add(n, via);
    }
  });
  const tasted = guests.map((g) => [...(g?.tasted ?? [])]);
  const wants = guests.map((g) => g?.wants ?? []);
  const bites = new Map<number, Bite[]>();
  for (;;) {
    let best: (typeof offers)[number] | null = null;
    let bestScore = -Infinity;
    for (const offer of offers) {
      const { from, cell, via } = offer;
      const { dish } = table[from]!;
      const hunger = guests[cell]!.need - eaten[cell];
      const loved = wants[cell].includes(DISHES[dish].taste);
      const hated = guests[cell]!.hates === DISHES[dish].taste;
      if (!portions[from] || hunger <= 0 || tasted[cell].includes(dish) || (hated && via !== undefined)) continue;
      // A loved dish beats a paired one, both together beat either; then the least hungry guest.
      const score = (hated ? -1000 : 0) + (loved ? 110 : 0) + (paired[from] ? 100 : 0) - hunger - (via === undefined ? 0 : 0.5);
      if (score > bestScore) [best, bestScore] = [offer, score];
    }
    if (!best) break;
    const { from, cell, via } = best;
    const { dish } = table[from]!;
    const { taste } = DISHES[dish];
    const loved = wants[cell].includes(taste);
    if (loved) wants[cell] = wants[cell].filter((t) => t !== taste);
    const hated = guests[cell]!.hates === taste;
    const bite: Bite = hated
      ? { cell, taste, loved: false, hearts: 0, bad: true }
      : { cell, taste, loved, hearts: (loved ? 1 : 0) + (paired[from] ? 1 : 0), via };
    if (hated) {
      bad[cell]++;
      out.fines += BAD_FINE;
    }
    tasted[cell].push(dish);
    portions[from]--;
    eaten[cell]++;
    hearts[cell] += bite.hearts;
    bites.set(from, [...(bites.get(from) ?? []), bite]);
  }
  // Neighbours who eat from the same big pan chat over it, and each of them is happier.
  for (const [from, list] of bites) {
    if (table[from]!.dish !== BIG_DISH) continue;
    const happy = list.filter((b) => !b.bad);
    for (const b of happy) {
      if (!happy.some((other) => neighbours(b.cell).includes(other.cell))) continue;
      b.chat = true;
      b.hearts++;
      hearts[b.cell]++;
    }
  }
  for (const [cell, list] of [...bites].sort(([a], [b]) => a - b)) {
    out.steps.push({ kind: 'eat', cell, paired: paired[cell], bites: list });
  }

  // Everybody eats first, then the full guests pay one after another.
  guests.forEach((guest, cell) => {
    if (!guest || eaten[cell] < guest.need || bad[cell]) return;
    out.chain++;
    const bill = guest.need * PRICE_PER_DISH;
    const tip = hearts[cell] * TIP_PER_HEART + (out.chain - 1) * CHAIN_TIP;
    out.bills += bill;
    out.tips += tip;
    out.steps.push({ kind: 'pay', cell, chain: out.chain, bill, tip });
  });
  // Guests who must go before they are full, or who had a dish they cannot stand, pay for what they
  // enjoyed, but leave no tip and are not part of the chain.
  const closing = game.round === ROUNDS.length - 1;
  guests.forEach((guest, cell) => {
    if (!guest) return;
    const full = eaten[cell] >= guest.need;
    if (full ? !bad[cell] : guest.patience > 1 && !closing) return;
    const bill = (eaten[cell] - bad[cell]) * PRICE_PER_DISH;
    if (!bill) return;
    out.bills += bill;
    out.steps.push({ kind: 'pay', cell, chain: 0, bill, tip: 0 });
  });
  // Whoever got nothing at all in their last round storms out, and so does whoever got only what they cannot stand.
  guests.forEach((guest, cell) => {
    if (guest && bad[cell] >= guest.need) out.steps.push({ kind: 'leave', cell, fine: 0 });
    if (!guest || eaten[cell] || guest.patience > 1) return;
    out.fines += HUNGRY_FINE;
    out.steps.push({ kind: 'leave', cell, fine: HUNGRY_FINE });
  });
  return out;
}

const TASTE_IDS: Taste[] = ['sea', 'meat', 'veg', 'drink'];
const pick = <T,>(list: readonly T[], rng: Rng): T => list[Math.floor(rng() * list.length)];

const shuffled = <T,>(list: readonly T[], rng: Rng): T[] =>
  list.map((v) => [rng(), v] as const).sort((a, b) => a[0] - b[0]).map(([, v]) => v);

/** Every guest needs at least one neighbouring cell without a guest, or nobody could feed them. */
function canSit(guests: Game['guests'], cell: number): boolean {
  const reachable = (c: number) => neighbours(c).some((n) => n !== cell && !guests[n]);
  return reachable(cell) && neighbours(cell).every((n) => !guests[n] || reachable(n));
}

const lovers = (guests: Game['guests'], dish: DishId) =>
  guests.filter((g) => g && g.wants.includes(DISHES[dish].taste) && !g.tasted.includes(dish)).length;

/**
 * The kitchen looks at the room: a dish is likelier the more guests want its taste and the less
 * of that taste is there already. When nobody is left wanting, it sends something that pairs.
 */
function chooseDish(level: LevelId, options: DishId[], guests: Game['guests'], present: Plate[], rng: Rng): DishId {
  const weights = options.map((d) => {
    const ready = present.reduce((n, p) => n + (DISHES[p.dish].taste === DISHES[d].taste ? p.portions : 0), 0);
    const missing = Math.max(0, lovers(guests, d) - ready);
    const pairs = present.some((p) => matches(level, p.dish, d));
    return missing * missing * (pairs ? 2 : 1) + (pairs ? 0.3 : 0.05);
  });
  let at = rng() * weights.reduce((a, b) => a + b, 0);
  return options.find((_, i) => (at -= weights[i]) < 0) ?? options[options.length - 1];
}

/** As many portions as the best free cell could use: one per fan there, and some for the others. */
function portionsFor(dish: DishId, guests: Game['guests'], open: number[]): number {
  const useful = open.map((cell) =>
    reachOf(dish, cell).reduce((n, c) => {
      const g = guests[c];
      if (!g || g.tasted.includes(dish) || g.hates === DISHES[dish].taste) return n;
      return n + (g.wants.includes(DISHES[dish].taste) ? 1 : 0.5);
    }, 0),
  );
  return Math.min(mostPortions(dish), Math.max(dish === BIG_DISH ? MIN_PAN : 1, Math.ceil(Math.max(0, ...useful))));
}

const hungerOf = (guests: Game['guests']) => guests.reduce((n, g) => n + (g ? g.need - g.eaten : 0), 0);

/**
 * Seats new guests and draws the dishes of `round`. Guests and food are kept in balance: guests
 * stop coming, or come less hungry, when the food would not reach, and plates are filled up
 * until there is a portion for every bite wanted.
 */
function deal(game: Game, rng: Rng): Game {
  const guests = [...game.guests];
  const level = levelOf(game);
  const { drinks, pairs, picky, pan } = LEVELS[level];
  const panNow = pan && game.round % PAN_EVERY === 0;
  const tastes = TASTE_IDS.filter((t) => drinks || t !== 'drink');
  let nextId = game.nextId;
  const leftovers = game.plates.reduce((n, p) => n + (p?.portions ?? 0), 0);
  const food = leftovers + NEW_PORTIONS + (panNow ? MAX_PORTIONS : 0);
  let arrived = 0;
  for (;;) {
    const free = guests.flatMap((g, i) => (g || game.plates[i] ? [] : [i]));
    // Always leave room for the new dishes and one spare cell.
    if (guests.filter(Boolean).length >= ROUNDS[game.round] || free.length <= DISHES_PER_ROUND + 1) break;
    const spare = food - hungerOf(guests);
    if (arrived > 0 && spare <= 0) break;
    const seats = free.filter((c) => canSit(guests, c));
    if (!seats.length) break;
    const list = game.round >= LIST_FROM && spare > 1 && rng() < 0.5;
    const wants = list ? shuffled(tastes, rng).slice(0, spare > 2 && rng() < 0.3 ? 3 : 2) : [pick(tastes, rng)];
    // The very first guest shows what is new. Three wishes leave no room for a dislike.
    const dislike = picky && wants.length < 3 && (nextId === 1 || rng() < PICKY) ? pick(tastes.filter((t) => !wants.includes(t)), rng) : undefined;
    // Nobody sits down next to what they cannot stand; without such a seat they are not picky.
    const calm = seats.filter((c) => !game.plates.some((p, n) => p && DISHES[p.dish].taste === dislike && reachOf(p.dish, n).includes(c)));
    const hates = calm.length ? dislike : undefined;
    guests[pick(calm.length ? calm : seats, rng)] = {
      id: nextId,
      wants,
      list,
      need: list ? wants.length : Math.min(pick(game.round === 0 ? [1, 2] : [1, 2, 2, 3], rng), Math.max(1, spare)),
      eaten: 0,
      tasted: [],
      hearts: 0,
      hates,
      patience: PATIENCE,
      look: nextId,
    };
    nextId++;
    arrived++;
  }

  const open = guests.flatMap((g, i) => (g || game.plates[i] ? [] : [i]));
  const present: Plate[] = game.plates.flatMap((p) => p ?? []);
  const tray: TrayDish[] = [];
  while (tray.length < DISHES_PER_ROUND) {
    const firstDrink = drinks && game.round === 0 && tray.length === (panNow ? 1 : 0);
    // Never the same dish twice in a round. The short menus may send one that is still on the table.
    const taken = pairs ? present : tray;
    const options = menuOf(level).filter((d) => d !== BIG_DISH && (!firstDrink || DISHES[d].taste === 'drink') && !taken.some((p) => p.dish === d));
    const dish = panNow && !tray.length ? BIG_DISH : chooseDish(level, options, guests, present, rng);
    const plate = { id: nextId++, dish, portions: portionsFor(dish, guests, open), servings: TABLE_LIFE };
    present.push(plate);
    tray.push({ ...plate, cell: null });
  }
  // Fill up the dishes with the most fans until there is enough for everybody.
  let short = hungerOf(guests) - leftovers - tray.reduce((n, d) => n + d.portions, 0);
  for (const d of [...tray].sort((a, b) => lovers(guests, b.dish) - lovers(guests, a.dish))) {
    const extra = Math.max(0, Math.min(short, mostPortions(d.dish) - d.portions));
    d.portions += extra;
    short -= extra;
  }
  return { ...game, guests, tray, nextId };
}

export function newGame(level: LevelId = 1, rng: Rng = Math.random): Game {
  const none = () => Array.from({ length: CELLS }, () => null);
  return deal(
    {
      v: 4,
      level,
      round: 0,
      bills: 0,
      tips: 0,
      happy: 0,
      left: 0,
      bestChain: 0,
      fines: 0,
      nextId: 1,
      guests: none(),
      plates: none(),
      tray: [],
      over: false,
    },
    rng,
  );
}

/** Portions taken from the plate on `cell` during these steps. */
export const bitesFrom = (steps: Step[], cell: number) =>
  steps.reduce((n, s) => n + (s.kind === 'eat' && s.cell === cell ? s.bites.length : 0), 0);

/** Applies a serving and moves on to the next round, or ends the game. */
export function advance(game: Game, serving: Serving, rng: Rng = Math.random): Game {
  const table = tableOf(game);
  const guests = game.guests.map((g) => (g ? { ...g, patience: g.patience - 1 } : null));
  for (const step of serving.steps) {
    if (step.kind === 'eat') {
      for (const b of step.bites) {
        const g = guests[b.cell]!;
        g.eaten++;
        g.hearts += b.hearts;
        if (b.bad) g.bad = (g.bad ?? 0) + 1;
        g.tasted = [...g.tasted, table[step.cell]!.dish];
        if (b.loved) g.wants = g.wants.filter((t) => t !== b.taste);
      }
    }
  }
  for (const step of serving.steps) if (step.kind !== 'eat') guests[step.cell] = null;
  const left = guests.filter((g) => g && g.patience <= 0).length + serving.steps.filter((s) => s.kind === 'leave' || (s.kind === 'pay' && !s.chain)).length;
  const plates = table.map((p, cell) => {
    if (!p) return null;
    const portions = p.portions - bitesFrom(serving.steps, cell);
    const servings = p.servings - 1;
    return portions > 0 && servings > 0 ? { id: p.id, dish: p.dish, portions, servings } : null;
  });
  const next: Game = {
    ...game,
    bills: game.bills + serving.bills,
    tips: game.tips + serving.tips,
    fines: (game.fines ?? 0) + serving.fines,
    happy: game.happy + serving.chain,
    left: game.left + left,
    bestChain: Math.max(game.bestChain, serving.chain),
    guests: guests.map((g) => (g && g.patience > 0 ? g : null)),
    plates,
    tray: [],
    guide: undefined,
  };
  if (game.round === ROUNDS.length - 1) return { ...next, over: true };
  return deal({ ...next, round: game.round + 1 }, rng);
}

/** What the evening has brought in so far; never less than nothing. */
export const incomeOf = (game: Game) => Math.max(0, game.bills + game.tips - (game.fines ?? 0));

export const starsFor = (total: number, level: LevelId) => LEVELS[level].stars.filter((s) => total >= s).length;

/**
 * Level 2 with a set first round to learn by doing: the wine goes beside a guest who loves meat
 * and the ham behind it, so the ham reaches them across the wine, and the guest on the other side
 * gets the wine across the ham.
 */
export function guidedGame(rng: Rng = Math.random): Game {
  const game = newGame(2, rng);
  const guest = (id: number, want: Taste, need: number): Guest => ({
    id,
    wants: [want],
    list: false,
    need,
    eaten: 0,
    tasted: [],
    hearts: 0,
    patience: PATIENCE,
    look: id,
  });
  const dish = (id: number, name: DishId, portions: number): TrayDish => ({ id, dish: name, portions, servings: TABLE_LIFE, cell: null });
  const guests: Game['guests'] = game.guests.map(() => null);
  guests[4] = guest(1, 'meat', 2);
  guests[7] = guest(2, 'drink', 2);
  guests[8] = guest(3, 'veg', 1);
  return { ...game, guests, tray: [dish(4, 'tinto', 2), dish(5, 'jamon', 2), dish(6, 'padron', 1)], guide: [5, 6, 9], nextId: 7 };
}
