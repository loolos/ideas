import { createStorage } from '../../shared/storage';
import type { Item } from './decks';

export const storage = createStorage('card-drill');

/** Which side is the question: the symbol (`f`) or the reading (`b`). */
export type Dir = 'f' | 'b';
export type DirSetting = Dir | 'mixed';

export interface Rec {
  /** Unfamiliarity: 0 = known, 1 = not known. */
  e: number;
  right: number;
  wrong: number;
  /** When it was last asked, ms since 1970. */
  t: number;
}

/** `half`: right, but all the answers were in view (matching games). */
export type Outcome = 'right' | 'slow' | 'half' | 'wrong';

/** At or above this a card still needs practice. */
export const WEAK = 0.3;
const START = 0.5;

const recs: Record<string, Rec> = storage.get('mastery', {});

export const recOf = (id: string, dir: Dir): Rec | undefined => recs[`${id}|${dir}`];

export function record(item: Item, dir: Dir, outcome: Outcome) {
  const old = recOf(item.id, dir);
  const e = old?.e ?? START;
  let next: number;
  if (outcome === 'wrong') next = e + 0.35 * (1 - e);
  // Right at the first meeting: probably known already, so make room for other cards.
  else if (!old && outcome !== 'slow') next = outcome === 'right' ? 0.25 : 0.35;
  else next = e * { right: 0.75, half: 0.875, slow: 0.9 }[outcome];
  recs[`${item.id}|${dir}`] = {
    e: next,
    right: (old?.right ?? 0) + (outcome === 'wrong' ? 0 : 1),
    wrong: (old?.wrong ?? 0) + (outcome === 'wrong' ? 1 : 0),
    t: Date.now(),
  };
  storage.set('mastery', recs);
}

export function markKnown(id: string) {
  for (const dir of ['f', 'b'] as const) {
    recs[`${id}|${dir}`] = { right: 0, wrong: 0, ...recOf(id, dir), e: 0.05, t: Date.now() };
  }
  storage.set('mastery', recs);
}

export function clearMastery() {
  for (const key of Object.keys(recs)) delete recs[key];
  storage.set('mastery', recs);
}

/** The worse of the directions in use, or undefined when the card was never asked. */
export function unfamiliarity(id: string, dir: DirSetting): number | undefined {
  const dirs: Dir[] = dir === 'mixed' ? ['f', 'b'] : [dir];
  const known = dirs.flatMap((d) => recOf(id, d)?.e ?? []);
  return known.length ? Math.max(...known) : undefined;
}

export function weakest(items: Item[], dir: DirSetting, count: number): Item[] {
  return items
    .map((item) => ({ item, e: unfamiliarity(item.id, dir) ?? 0 }))
    .filter((x) => x.e >= WEAK)
    .sort((a, b) => b.e - a.e)
    .slice(0, count)
    .map((x) => x.item);
}
