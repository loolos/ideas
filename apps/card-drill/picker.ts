import { allItems, type Item } from './decks';
import { recOf, WEAK, type Dir, type DirSetting } from './mastery';

/** Share of questions that go to weak cards; the rest is review. */
const WEAK_SHARE = 0.7;
/** How many weak cards are learned at once before new ones join. */
const LEARNING = 5;
const MIN_ACTIVE = 8;
/** A card stays away for this many questions after it was asked. */
const GAP = 3;

export function shuffle<T>(list: T[]): T[] {
  const a = [...list];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function weighted(items: Item[], weight: (i: Item) => number): Item {
  let r = Math.random() * items.reduce((sum, i) => sum + weight(i), 0);
  for (const item of items) {
    r -= weight(item);
    if (r <= 0) return item;
  }
  return items[items.length - 1];
}

/** Chooses which card comes next in a round. */
export class Picker {
  private recent: string[] = [];
  private again: { item: Item; due: number }[] = [];
  private turn = 0;

  constructor(
    readonly pool: Item[],
    private readonly setting: DirSetting,
  ) {}

  dir(): Dir {
    if (this.setting !== 'mixed') return this.setting;
    return Math.random() < 0.5 ? 'f' : 'b';
  }

  /** Cards in play: everything met so far plus the next few new ones, in deck order. */
  private active(dir: Dir): Item[] {
    const seen = this.pool.filter((i) => recOf(i.id, dir));
    const learning = seen.filter((i) => recOf(i.id, dir)!.e >= WEAK).length;
    const fresh = Math.max(LEARNING - learning, MIN_ACTIVE - seen.length, 0);
    return [...seen, ...this.pool.filter((i) => !recOf(i.id, dir)).slice(0, fresh)];
  }

  /** The next card. `busy` are readings already on the screen. */
  next(dir: Dir, busy: Set<string> = new Set()): Item | undefined {
    this.turn++;
    const free = (i: Item) => !busy.has(i.sound);
    const due = this.again.find((a) => a.due <= this.turn && free(a.item));
    if (due) {
      this.again = this.again.filter((a) => a !== due);
      return this.take(due.item);
    }
    let list = this.active(dir).filter(free);
    if (!list.length) list = this.pool.filter(free);
    if (!list.length) return undefined;
    const rested = list.filter((i) => !this.recent.includes(i.id));
    if (rested.length) list = rested;
    else list = [list.reduce((a, b) => (this.recent.indexOf(a.id) < this.recent.indexOf(b.id) ? a : b))];

    const e = (i: Item) => recOf(i.id, dir)?.e ?? 0.5;
    const weak = list.filter((i) => e(i) >= WEAK);
    const rest = list.filter((i) => e(i) < WEAK);
    const useWeak = weak.length > 0 && (rest.length === 0 || Math.random() < WEAK_SHARE);
    const now = Date.now();
    return this.take(
      useWeak
        ? weighted(weak, e)
        : weighted(rest, (i) => 1 + Math.min(200, (now - (recOf(i.id, dir)?.t ?? 0)) / 3_600_000)),
    );
  }

  private take(item: Item): Item {
    this.recent = [...this.recent, item.id].slice(-GAP);
    return item;
  }

  /** Ask a missed card again 3 to 5 questions later. */
  missed(item: Item) {
    if (this.again.some((a) => a.item.id === item.id)) return;
    this.again.push({ item, due: this.turn + 4 + Math.floor(Math.random() * 3) });
  }

  /** Up to `count` cards with different readings, for a board. */
  board(count: number, dir: Dir, busy: Set<string> = new Set()): Item[] {
    const out: Item[] = [];
    const sounds = new Set(busy);
    while (out.length < count) {
      const item = this.next(dir, sounds);
      if (!item) break;
      out.push(item);
      sounds.add(item.sound);
    }
    return out;
  }
}

/** Wrong answers for `item`: lookalikes first, then the same row, then anything. */
export function distractors(item: Item, pool: Item[], count: number, busy: Set<string> = new Set()): Item[] {
  const sounds = new Set([...busy, item.sound]);
  const out: Item[] = [];
  const add = (from: Item[], max: number) => {
    for (const i of shuffle(from)) {
      if (out.length >= max) return;
      if (sounds.has(i.sound)) continue;
      sounds.add(i.sound);
      out.push(i);
    }
  };
  const same = pool.filter((i) => i.deck === item.deck);
  add(same.filter((i) => item.lookalikes.has(i.front)), Math.ceil(count * 0.6));
  add(same.filter((i) => i.row === item.row), count - 1);
  add(same, count);
  add(allItems.filter((i) => i.deck === item.deck), count);
  return out;
}
