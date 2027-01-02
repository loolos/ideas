import { tx } from '../../../shared/i18n';
import type { Item } from '../decks';
import { Engine, useEngine, type GameProps } from '../engine';
import type { Dir } from '../mastery';
import { rise } from '../fx';
import { Face, other, press, Status } from '../parts';
import { shuffle } from '../picker';
import { sounds } from '../sounds';

const ROWS = 5;
const START_SECONDS = 30;
/**
 * From the second pair in a row on, every pair adds time, each time a tenth less than
 * before. All bonuses together stay below 3 / 0.1 = 30 s, so a round never reaches 60 s.
 */
const FIRST_BONUS = 3;
const SHRINK = 0.9;
/** A pair passed over this many times is not known well: it lights up and counts twice. */
const PASSED = 8;

interface Slot {
  key: number;
  item: Item;
  state: '' | 'hit' | 'bad';
  /** Other pairs made while this one was on the board. */
  passed: number;
}
type Column = (Slot | null)[];

export class MatchEngine extends Engine {
  protected limit = START_SECONDS;
  private bonus = FIRST_BONUS;
  /** Direction of the left column. */
  dir: Dir = this.picker.dir();
  columns: [Column, Column] = [Array(ROWS).fill(null), Array(ROWS).fill(null)];
  selected: { col: number; row: number } | undefined;
  private keys = 0;

  constructor(props: GameProps) {
    super(props);
    this.refill();
  }

  protected step() {}

  side(col: number): Dir {
    return col === 0 ? this.dir : other(this.dir);
  }

  /** New pairs arrive two at a time in mixed order, so a gap never gives the answer away. */
  private refill() {
    const gaps = this.columns.map((c) => shuffle(c.flatMap((s, i) => (s ? [] : [i]))));
    if (gaps[0].length < 2) return;
    const near = this.columns[0].flatMap((s) => (s ? [s.item] : []));
    this.picker.board(gaps[0].length, this.dir, new Set(near.map((i) => i.sound)), near).forEach((item, n) => {
      this.columns.forEach((c, col) => {
        c[gaps[col][n]] = { key: this.keys++, item, state: '', passed: 0 };
      });
    });
  }

  isStale(slot: Slot) {
    return slot.passed >= PASSED;
  }

  tap(col: number, row: number) {
    const slot = this.columns[col][row];
    if (!slot || slot.state === 'hit' || this.done) return;
    const first = this.selected;
    if (!first || first.col === col) {
      this.selected = first?.row === row ? undefined : { col, row };
      sounds.pick(col);
      this.changed();
      return;
    }
    this.selected = undefined;
    const start = this.columns[first.col][first.row]!;
    const pair = [start, slot];
    if (start.item.sound === slot.item.sound) {
      pair.forEach((s) => (s.state = 'hit'));
      const stale = this.isStale(start);
      // Found only after so long: no sign of knowing it, so it stays due for practice.
      this.hit(start.item, this.side(first.col), String(slot.key), stale ? undefined : 'half', stale ? 2 : 1);
      sounds.join();
      if (stale) sounds.gift();
      // A pair that counts twice also earns the time of two.
      let extra = 0;
      for (let n = stale ? 2 : 1; n > 0; n--) {
        if (this.combo - n + 1 < 2) continue;
        extra += this.bonus;
        this.bonus *= SHRINK;
      }
      if (extra) {
        this.limit += extra;
        rise('time', `+${extra.toFixed(1)}`);
        sounds.bonus();
      }
      for (const s of this.columns.flat()) if (s && s.state !== 'hit') s.passed++;
      this.later(260, () => {
        this.columns = this.columns.map((c) => c.map((s) => (s && pair.includes(s) ? null : s))) as [Column, Column];
        this.refill();
      });
    } else {
      pair.forEach((s) => (s.state = 'bad'));
      this.miss(start.item, this.side(first.col));
      this.later(350, () => pair.forEach((s) => (s.state = s.state === 'bad' ? '' : s.state)));
    }
    this.changed();
  }
}

export function Match(props: GameProps) {
  const g = useEngine(() => new MatchEngine(props));
  return (
    <div className="cd-game">
      <Status left={tx(`${g.right} 对`, `${g.right} pairs`)} time={g.timeLeft} full={START_SECONDS} combo={g.combo} />
      <div className="cd-columns">
        {g.columns.map((column, col) => (
          <div key={col} className="cd-column">
            {column.map((slot, row) =>
              slot ? (
                <button
                  type="button"
                  key={slot.key}
                  data-fx={slot.key}
                  className={`cd-tile cd-in${g.selected?.col === col && g.selected.row === row ? ' is-on' : ''}${slot.state ? ` is-${slot.state}` : ''}${col === 0 && g.isStale(slot) ? ' is-stale' : ''}`}
                  {...press(() => g.tap(col, row))}
                >
                  <Face item={slot.item} side={g.side(col)} />
                  {col === 0 && g.isStale(slot) && <span className="cd-twice">×2</span>}
                </button>
              ) : (
                <div key={`gap${row}`} className="cd-gap" />
              ),
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
