// Pure rules of the game: no React, no DOM. Every function returns new state.
import { DISHES, DISH_IDS, isPair, type DishId, type Taste } from './dishes';

export const SIZE = 4;
export const CELLS = SIZE * SIZE;

/** Guests seated and new dishes for each round. */
export const ROUNDS: ReadonlyArray<{ guests: number; dishes: number }> = [
  { guests: 3, dishes: 2 },
  { guests: 4, dishes: 2 },
  { guests: 4, dishes: 3 },
  { guests: 5, dishes: 3 },
  { guests: 5, dishes: 3 },
  { guests: 6, dishes: 3 },
  { guests: 6, dishes: 3 },
  { guests: 7, dishes: 3 },
];

/** Rounds a guest waits before leaving hungry (without paying). */
export const PATIENCE = 3;
export const PRICE_PER_DISH = 3;
export const TIP_PER_HEART = 3;
/** Extra tip for the nth guest satisfied by the same serving. */
export const CHAIN_TIP = 2;
/** Total income for one, two and three stars. */
export const STARS = [120, 200, 280] as const;

export interface Guest {
  id: number;
  taste: Taste;
  /** Dishes needed to be full, and eaten so far. Any dish next to the guest counts. */
  need: number;
  eaten: number;
  /** Satisfaction so far; becomes the tip. */
  hearts: number;
  /** Servings this guest will still wait for. */
  patience: number;
  look: number;
}

/** A plate that is already served and stays on the table for `left` more servings. */
export interface Plate {
  id: number;
  dish: DishId;
  left: number;
}

/** A new dish of this round; `cell` is where the player has put it. */
export interface TrayDish extends Plate {
  cell: number | null;
}

export interface Game {
  v: 2;
  round: number;
  bills: number;
  tips: number;
  happy: number;
  left: number;
  bestChain: number;
  nextId: number;
  guests: (Guest | null)[];
  plates: (Plate | null)[];
  tray: TrayDish[];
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

export interface Bite {
  cell: number;
  /** The guest's favourite taste. */
  loved: boolean;
  hearts: number;
}

export type Step =
  | { kind: 'eat'; cell: number; paired: boolean; bites: Bite[] }
  | { kind: 'pay'; cell: number; chain: number; bill: number; tip: number };

export interface Serving {
  steps: Step[];
  /** Pairs of neighbouring cells whose dishes go together. */
  links: [number, number][];
  bills: number;
  tips: number;
  chain: number;
}

/** All plates on the table: the ones left from before plus the newly placed ones. */
export function tableOf(game: Game, tray: TrayDish[] = game.tray): (Plate | null)[] {
  const table = [...game.plates];
  for (const d of tray) if (d.cell !== null) table[d.cell] = d;
  return table;
}

/** Works out one serving: what every guest eats, who is full, and what they pay. */
export function serve(guests: Game['guests'], table: (Plate | null)[]): Serving {
  const eaten = guests.map((g) => g?.eaten ?? 0);
  const hearts = guests.map((g) => g?.hearts ?? 0);
  const paid = new Set<number>();
  const out: Serving = { steps: [], links: [], bills: 0, tips: 0, chain: 0 };

  table.forEach((plate, cell) => {
    if (!plate) return;
    const around = neighbours(cell);
    const partners = around.filter((n) => table[n] && isPair(plate.dish, table[n].dish));
    for (const n of partners) if (n > cell) out.links.push([cell, n]);
    const paired = partners.length > 0;
    const bites: Bite[] = [];
    for (const n of around) {
      const guest = guests[n];
      if (!guest) continue;
      const match = guest.taste === DISHES[plate.dish].taste;
      bites.push({ cell: n, loved: match, hearts: (match ? 1 : 0) + (paired ? 1 : 0) });
    }
    if (bites.length) out.steps.push({ kind: 'eat', cell, paired, bites });
    for (const b of bites) {
      eaten[b.cell]++;
      hearts[b.cell] += b.hearts;
    }
  });

  // Everybody eats first, then the full guests pay one after another.
  guests.forEach((guest, cell) => {
    if (!guest || paid.has(cell) || eaten[cell] < guest.need) return;
    paid.add(cell);
    out.chain++;
    const bill = guest.need * PRICE_PER_DISH;
    const tip = hearts[cell] * TIP_PER_HEART + (out.chain - 1) * CHAIN_TIP;
    out.bills += bill;
    out.tips += tip;
    out.steps.push({ kind: 'pay', cell, chain: out.chain, bill, tip });
  });
  return out;
}

const TASTE_IDS: Taste[] = ['sea', 'meat', 'veg', 'drink'];
const pick = <T,>(list: readonly T[], rng: Rng): T => list[Math.floor(rng() * list.length)];

/** Every guest needs at least one neighbouring cell without a guest, or nobody could feed them. */
function canSit(guests: Game['guests'], cell: number): boolean {
  const reachable = (c: number) => neighbours(c).some((n) => n !== cell && !guests[n]);
  return reachable(cell) && neighbours(cell).every((n) => !guests[n] || reachable(n));
}

/** Seats new guests and draws the dishes of `round`. */
function deal(game: Game, rng: Rng): Game {
  const plan = ROUNDS[game.round];
  const guests = [...game.guests];
  let nextId = game.nextId;
  for (;;) {
    const free = guests.flatMap((g, i) => (g || game.plates[i] ? [] : [i]));
    // Always leave room for the new dishes and one spare cell.
    if (guests.filter(Boolean).length >= plan.guests || free.length <= plan.dishes + 1) break;
    const seats = free.filter((c) => canSit(guests, c));
    if (!seats.length) break;
    const need = game.round === 0 ? 1 : pick([1, 2, 2, 3], rng);
    guests[pick(seats, rng)] = {
      id: nextId,
      taste: pick(TASTE_IDS, rng),
      need,
      eaten: 0,
      hearts: 0,
      patience: PATIENCE,
      look: nextId,
    };
    nextId++;
  }

  const wanted = guests.flatMap((g) => (g ? [g.taste] : []));
  const onTable = game.plates.flatMap((p) => (p ? [p.dish] : []));
  const tray: TrayDish[] = [];
  while (tray.length < plan.dishes) {
    // Most dishes suit someone at the table, so no round is hopeless.
    const taste = game.round === 0 || rng() < 0.7 ? pick(wanted, rng) : pick(TASTE_IDS, rng);
    const options = DISH_IDS.filter(
      (d) => DISHES[d].taste === taste && !onTable.includes(d) && !tray.some((t) => t.dish === d),
    );
    if (!options.length) {
      const any = DISH_IDS.filter((d) => !onTable.includes(d) && !tray.some((t) => t.dish === d));
      options.push(pick(any, rng));
    }
    const dish = pick(options, rng);
    tray.push({ id: nextId++, dish, left: DISHES[dish].rounds, cell: null });
  }
  return { ...game, guests, tray, nextId };
}

export function newGame(rng: Rng = Math.random): Game {
  const none = () => Array.from({ length: CELLS }, () => null);
  return deal(
    {
      v: 2,
      round: 0,
      bills: 0,
      tips: 0,
      happy: 0,
      left: 0,
      bestChain: 0,
      nextId: 1,
      guests: none(),
      plates: none(),
      tray: [],
      over: false,
    },
    rng,
  );
}

/** Applies a serving and moves on to the next round, or ends the game. */
export function advance(game: Game, serving: Serving, rng: Rng = Math.random): Game {
  const guests = game.guests.map((g) => (g ? { ...g, patience: g.patience - 1 } : null));
  for (const step of serving.steps) {
    if (step.kind === 'eat') {
      for (const b of step.bites) {
        const g = guests[b.cell]!;
        g.eaten++;
        g.hearts += b.hearts;
      }
    }
  }
  for (const step of serving.steps) if (step.kind === 'pay') guests[step.cell] = null;
  const left = guests.filter((g) => g && g.patience <= 0).length;
  const plates = tableOf(game).map((p) =>
    p && p.left > 1 ? { id: p.id, dish: p.dish, left: p.left - 1 } : null,
  );
  const next: Game = {
    ...game,
    bills: game.bills + serving.bills,
    tips: game.tips + serving.tips,
    happy: game.happy + serving.chain,
    left: game.left + left,
    bestChain: Math.max(game.bestChain, serving.chain),
    guests: guests.map((g) => (g && g.patience > 0 ? g : null)),
    plates,
    tray: [],
  };
  if (game.round === ROUNDS.length - 1) return { ...next, over: true };
  return deal({ ...next, round: game.round + 1 }, rng);
}

export const starsFor = (total: number) => STARS.filter((s) => total >= s).length;
