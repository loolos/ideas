import { allItems, type Item } from './decks';
import { recOf, WEAK, type Dir, type DirSetting } from './mastery';

/** Share of questions that go to cards never asked before, while there are any. */
const NEW_SHARE = 0.4;
/** Share of the other questions that go to weak cards; the rest is review. */
const WEAK_SHARE = 0.7;
/** New cards come in deck order: the next few of every chosen deck are candidates. */
const NEW_PER_DECK = 3;
const MIN_ACTIVE = 8;
/** How often a card joins because it looks like one that is already on the screen. */
const LOOKALIKE_SHARE = 0.45;
/** A card stays away for this many questions after it was asked. */
const GAP = 3;
/** A missed card comes back this many times in the same round; another miss starts over. */
const REPEATS = 2;
/** With this many misses among the last answers, the round gets easier for a while. */
const HARD_MISSES = 3;
const HARD_WINDOW = 6;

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
  private again: { item: Item; due: number; left: number }[] = [];
  private turn = 0;
  private answers: boolean[] = [];
  private easyNext = true;

  constructor(
    readonly pool: Item[],
    private readonly setting: DirSetting,
  ) {}

  dir(): Dir {
    if (this.setting !== 'mixed') return this.setting;
    return Math.random() < 0.5 ? 'f' : 'b';
  }

  /** Every answer, so that the picker notices when it is too hard. */
  note(right: boolean) {
    this.answers = [...this.answers, right].slice(-HARD_WINDOW);
  }

  private get hard() {
    return this.answers.filter((right) => !right).length >= HARD_MISSES;
  }

  /** One of the best known cards, to get back on track. Not one that was missed in this round. */
  private easy(list: Item[], dir: Dir): Item | undefined {
    const met = list.filter((i) => recOf(i.id, dir) && !this.again.some((a) => a.item === i));
    const known = met.filter((i) => recOf(i.id, dir)!.e < WEAK);
    if (known.length) return weighted(known, () => 1);
    return met.sort((a, b) => recOf(a.id, dir)!.e - recOf(b.id, dir)!.e)[0];
  }

  /** Cards in play: everything met so far plus the next few new ones of each deck. */
  private active(dir: Dir): Item[] {
    const seen = this.pool.filter((i) => recOf(i.id, dir));
    const decks = [...new Set(this.pool.map((i) => i.deck))];
    const each = Math.max(NEW_PER_DECK, Math.ceil((MIN_ACTIVE - seen.length) / decks.length));
    const fresh = decks.flatMap((deck) => this.pool.filter((i) => i.deck === deck && !recOf(i.id, dir)).slice(0, each));
    return [...seen, ...fresh];
  }

  /** The next card. `busy` are readings already on the screen, `near` the cards there. */
  next(dir: Dir, busy: Set<string> = new Set(), near: Item[] = []): Item | undefined {
    this.turn++;
    const free = (i: Item) => !busy.has(i.sound);
    const rests = (i: Item) => !this.recent.includes(i.id);
    if (this.hard) {
      // Every other card is one the player knows; between them come the missed ones.
      this.easyNext = !this.easyNext;
      const easy = this.easyNext ? undefined : this.easy(this.pool.filter((i) => free(i) && rests(i)), dir);
      if (easy) return this.take(easy);
    }
    const waiting = this.again.filter((a) => free(a.item) && rests(a.item) && (this.hard || a.due <= this.turn));
    if (waiting.length) {
      const due = waiting.reduce((a, b) => (b.due < a.due ? b : a));
      due.left--;
      due.due = this.turn + 5 + Math.floor(Math.random() * 2);
      if (due.left <= 0) this.again = this.again.filter((a) => a !== due);
      return this.take(due.item);
    }
    let list = this.active(dir).filter(free);
    if (!list.length) list = this.pool.filter(free);
    if (!list.length) return undefined;
    const rested = list.filter(rests);
    if (rested.length) list = rested;
    else list = [list.reduce((a, b) => (this.recent.indexOf(a.id) < this.recent.indexOf(b.id) ? a : b))];

    // シ beside ツ: telling them apart is the hard part, so they often come together.
    const twins = list.filter((i) => near.some((n) => n.deck === i.deck && n.lookalikes.has(i.front)));
    if (twins.length && Math.random() < LOOKALIKE_SHARE) return this.take(weighted(twins, () => 1));

    const fresh = list.filter((i) => !recOf(i.id, dir));
    const met = list.filter((i) => recOf(i.id, dir));
    // No new cards while the ones at hand are too much already.
    if (fresh.length && (!met.length || (!this.hard && Math.random() < NEW_SHARE))) return this.take(weighted(fresh, () => 1));

    const e = (i: Item) => recOf(i.id, dir)!.e;
    const weak = met.filter((i) => e(i) >= WEAK);
    const rest = met.filter((i) => e(i) < WEAK);
    const useWeak = weak.length > 0 && (rest.length === 0 || Math.random() < WEAK_SHARE);
    const now = Date.now();
    return this.take(
      useWeak
        ? weighted(weak, e)
        : weighted(rest, (i) => 1 + Math.min(200, (now - recOf(i.id, dir)!.t) / 3_600_000)),
    );
  }

  private take(item: Item): Item {
    this.recent = [...this.recent, item.id].slice(-GAP);
    return item;
  }

  /** Ask a missed card again a few questions later, and once more after that. */
  missed(item: Item) {
    this.again = this.again.filter((a) => a.item.id !== item.id);
    this.again.push({ item, left: REPEATS, due: this.turn + 3 + Math.floor(Math.random() * 2) });
  }

  /** Up to `count` cards with different readings, for a board. */
  board(count: number, dir: Dir, busy: Set<string> = new Set(), near: Item[] = []): Item[] {
    const out: Item[] = [];
    const sounds = new Set(busy);
    while (out.length < count) {
      const item = this.next(dir, sounds, [...near, ...out]);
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
  add(same.filter((i) => item.lookalikes.has(i.front)), count);
  add(same.filter((i) => i.row === item.row), count - 1);
  add(same, count);
  add(allItems.filter((i) => i.deck === item.deck), count);
  return out;
}
