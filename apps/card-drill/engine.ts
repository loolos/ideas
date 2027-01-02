import { useEffect, useState, useSyncExternalStore } from 'react';
import { tx } from '../../shared/i18n';
import type { Item } from './decks';
import { burst, shout } from './fx';
import { record, type Dir, type DirSetting, type Outcome } from './mastery';
import { Picker } from './picker';
import { sounds } from './sounds';

/** No round lasts longer than this, except in the siege, the long game. */
export const ROUND_SECONDS = 60;

export type GameId = 'choice' | 'match' | 'tiles' | 'rain' | 'siege' | 'cannon';

export interface Result {
  right: number;
  wrong: number;
  best: number;
  missed: Item[];
  seconds: number;
  /** Only games with a score of their own. */
  points?: number;
  /** Finished before the time ran out (and, in the rain, alive). */
  cleared: boolean;
}

export interface GameProps {
  /** Cards to ask. */
  pool: Item[];
  /** Cards that wrong answers may come from. */
  around: Item[];
  dir: DirSetting;
  onDone: (result: Result) => void;
}

/**
 * Base of the four games: plain objects that change themselves and tell React. It keeps
 * the score and the combo, and passes every answer on to the mastery records.
 */
export abstract class Engine {
  readonly picker: Picker;
  combo = 0;
  best = 0;
  right = 0;
  wrong = 0;
  seconds = 0;
  /** When the round ends. Games may move it. */
  protected limit = ROUND_SECONDS;
  done = false;
  private cleared = true;
  protected points: number | undefined;
  private missedItems = new Map<string, Item>();
  private listeners = new Set<() => void>();
  private version = 0;
  private timers = new Set<number>();
  private clock = 0;

  constructor(readonly props: GameProps) {
    this.picker = new Picker(props.pool, props.dir);
  }

  /** Whole seconds left in the round. */
  get timeLeft() {
    return Math.ceil(this.limit - this.seconds);
  }

  subscribe = (fn: () => void) => {
    this.listeners.add(fn);
    return () => void this.listeners.delete(fn);
  };
  snapshot = () => this.version;

  protected changed() {
    this.version++;
    this.listeners.forEach((fn) => fn());
  }

  protected later(ms: number, fn: () => void) {
    const id = window.setTimeout(() => {
      this.timers.delete(id);
      fn();
      this.changed();
    }, ms);
    this.timers.add(id);
  }

  /** Called every frame with the seconds passed. */
  protected abstract step(dt: number): void;

  start() {
    let last = performance.now();
    const frame = (now: number) => {
      // A page that was in the background must not jump ahead.
      const dt = Math.min(0.1, (now - last) / 1000);
      last = now;
      if (!this.done) {
        const before = this.timeLeft;
        this.seconds = Math.min(this.limit, this.seconds + dt);
        this.step(dt);
        if (this.timeLeft !== before) {
          if (this.timeLeft <= 5 && this.timeLeft > 0) sounds.tick();
          this.changed();
        }
        if (this.seconds >= this.limit) this.timeUp();
      }
      this.clock = requestAnimationFrame(frame);
    };
    this.clock = requestAnimationFrame(frame);
  }

  protected timeUp() {
    this.finish(false);
  }

  stop() {
    cancelAnimationFrame(this.clock);
    this.timers.forEach((id) => clearTimeout(id));
    this.timers.clear();
  }

  /**
   * `outcome` undefined: counts for the score but says nothing about knowing the card.
   * `fx` is the `data-fx` of the element that sparks. `worth`: steps the combo goes up.
   */
  protected hit(item: Item, dir: Dir, fx: string, outcome?: Outcome, worth = 1) {
    const before = this.combo;
    this.right++;
    this.combo += worth;
    this.picker.note(true);
    this.best = Math.max(this.best, this.combo);
    if (outcome) record(item, dir, outcome);
    sounds.hit(this.combo);
    burst(fx, this.combo);
    if (Math.floor(this.combo / 5) > Math.floor(before / 5)) {
      sounds.combo();
      shout(tx(`${this.combo} 连击！`, `${this.combo} in a row!`));
    }
  }

  protected miss(item: Item, dir: Dir, learn = true) {
    this.wrong++;
    this.combo = 0;
    sounds.miss();
    if (!learn) return;
    record(item, dir, 'wrong');
    this.picker.note(false);
    this.picker.missed(item);
    this.missedItems.set(item.id, item);
  }

  protected finish(cleared = true) {
    if (this.done) return;
    this.done = true;
    this.cleared = cleared;
    this.later(450, () =>
      this.props.onDone({
        right: this.right,
        wrong: this.wrong,
        best: this.best,
        missed: [...this.missedItems.values()],
        seconds: this.seconds,
        points: this.points,
        cleared: this.cleared,
      }),
    );
  }
}

/** Creates the game once, runs it while it is on the screen and re-renders on changes. */
export function useEngine<T extends Engine>(create: () => T): T {
  const [engine] = useState(create);
  useSyncExternalStore(engine.subscribe, engine.snapshot);
  useEffect(() => {
    engine.start();
    return () => engine.stop();
  }, [engine]);
  return engine;
}

/** Number keys 1–9 and Enter, for playing on a desktop. */
export function useKeys(onKey: (key: string) => void) {
  useEffect(() => {
    const handle = (e: KeyboardEvent) => {
      if (e.ctrlKey || e.metaKey || e.altKey || e.repeat) return;
      if (/^[1-9]$/.test(e.key)) onKey(e.key);
      // A focused button already reacts to Enter by itself.
      if (e.key === 'Enter' && !(e.target instanceof HTMLButtonElement)) onKey('Enter');
    };
    window.addEventListener('keydown', handle);
    return () => window.removeEventListener('keydown', handle);
  });
}
