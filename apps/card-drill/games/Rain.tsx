import { useState } from 'react';
import { tx } from '../../../shared/i18n';
import type { Item } from '../decks';
import { Engine, useEngine, useKeys, type GameProps } from '../engine';
import type { Dir } from '../mastery';
import { shake } from '../fx';
import { Face, other, Pair, Status } from '../parts';
import { distractors } from '../picker';
import { sounds } from '../sounds';

const LIVES = 3;
const LANES = 4;
const MAX_DROPS = 4;
const BUTTONS = 6;

/** Seconds a card takes to fall: 12% less per level, one level every 5 in a row. */
const fallTime = (level: number) => Math.max(3, 7 * 0.88 ** level);
const TOP_LEVEL = 7;

interface Drop {
  key: number;
  item: Item;
  dir: Dir;
  lane: number;
  /** 0 at the top, 1 on the ground. */
  y: number;
  /** Already answered wrongly: clearing it later proves nothing. */
  missed: boolean;
}
interface Answer {
  item: Item;
  side: Dir;
}

class RainEngine extends Engine {
  drops: Drop[] = [];
  answers: Answer[] = [];
  lives = LIVES;
  level = 0;
  /** Button that was just tapped wrongly. */
  bad = -1;
  lesson: Item | undefined;
  private wait = 0;
  private keys = 0;
  private lessons = 0;

  constructor(props: GameProps) {
    super(props);
    this.spawn();
  }

  get lowest(): Drop | undefined {
    return this.drops.reduce<Drop | undefined>((a, b) => (!a || b.y > a.y ? b : a), undefined);
  }

  private spawn() {
    const dir = this.picker.dir();
    const busy = new Set(this.drops.map((d) => d.item.sound));
    const item = this.picker.next(dir, busy);
    if (!item) return;
    const used = this.drops.map((d) => d.lane);
    const lanes = [...Array(LANES).keys()].filter((l) => !used.includes(l));
    const lane = lanes[Math.floor(Math.random() * lanes.length)];
    this.drops.push({ key: this.keys++, item, dir, lane, y: 0, missed: false });
    this.offer({ item, side: other(dir) }, busy);
    this.wait = fallTime(this.level) / 3;
  }

  /** Puts the answer on a button. All other buttons stay where they are. */
  private offer(answer: Answer, needed: Set<string>) {
    if (!this.answers.length) {
      const rest = distractors(answer.item, this.props.around, BUTTONS - 1);
      this.answers = [answer, ...rest.map((item) => ({ item, side: answer.side }))];
      const at = Math.floor(Math.random() * BUTTONS);
      [this.answers[0], this.answers[at]] = [this.answers[at], this.answers[0]];
      return;
    }
    const same = this.answers.findIndex((a) => a.item.sound === answer.item.sound);
    if (same >= 0) {
      this.answers[same] = answer;
      return;
    }
    const free = this.answers.flatMap((a, i) => (needed.has(a.item.sound) ? [] : [i]));
    this.answers[free[Math.floor(Math.random() * free.length)]] = answer;
    // Turn one unused button into something easy to mix up with the new card.
    const spare = free.filter((i) => this.answers[i] !== answer);
    const shown = new Set(this.answers.map((a) => a.item.sound));
    const [trap] = distractors(answer.item, this.props.around, 1, shown);
    if (spare.length && trap) {
      this.answers[spare[Math.floor(Math.random() * spare.length)]] = { item: trap, side: answer.side };
    }
  }

  private slowDown() {
    this.level = Math.max(0, this.level - 2);
  }

  private teach(item: Item) {
    this.lesson = item;
    const id = ++this.lessons;
    this.later(2200, () => {
      if (id === this.lessons) this.lesson = undefined;
    });
  }

  protected step(dt: number) {
    for (const d of this.drops) d.y += dt / fallTime(this.level);
    for (const d of this.drops.filter((x) => x.y >= 1)) {
      this.drops = this.drops.filter((x) => x !== d);
      this.lives--;
      if (!d.missed) this.miss(d.item, d.dir);
      sounds.land();
      shake();
      this.combo = 0;
      this.slowDown();
      this.teach(d.item);
      if (!this.drops.length) this.wait = Math.min(this.wait, 0.3);
      if (this.lives === 0) {
        this.finish(false);
        break;
      }
    }
    this.wait -= dt;
    if (!this.done && this.wait <= 0 && this.drops.length < MAX_DROPS) this.spawn();
    this.changed();
  }

  tap(index: number) {
    const answer = this.answers[index];
    if (!answer || this.done) return;
    const target = this.drops.find((d) => d.item.sound === answer.item.sound);
    if (target) {
      this.drops = this.drops.filter((d) => d !== target);
      this.hit(target.item, target.dir, `drop${target.key}`, target.missed ? undefined : 'right');
      if (this.combo % 5 === 0) this.level = Math.min(TOP_LEVEL, this.level + 1);
      // An empty sky refills at once, with a short breath.
      if (!this.drops.length) this.wait = Math.min(this.wait, 0.3);
    } else if (this.lowest) {
      const low = this.lowest;
      if (low.missed) {
        this.combo = 0;
        sounds.miss();
      }
      else this.miss(low.item, low.dir);
      low.missed = true;
      this.slowDown();
      this.bad = index;
      this.later(300, () => (this.bad = -1));
    }
    this.changed();
  }
}

export function Rain(props: GameProps) {
  const g = useEngine(() => new RainEngine(props));
  const [still] = useState(() => matchMedia('(prefers-reduced-motion: reduce)').matches);
  useKeys((key) => g.tap(Number(key) - 1));
  const low = g.lowest;
  return (
    <div className="cd-game">
      <Status
        left={
          <span role="img" aria-label={tx(`还有 ${g.lives} 条命`, `${g.lives} lives left`)} className="cd-lives">
            {'♥'.repeat(g.lives)}
            {'♡'.repeat(LIVES - g.lives)}
          </span>
        }
        time={g.timeLeft}
        combo={g.combo}
      />
      <div className="cd-sky">
        {g.level > 0 && <div className="cd-speed">{tx('速度', 'Speed')} {g.level + 1}</div>}
        {g.drops.map((d) => (
          <div
            key={d.key}
            data-fx={`drop${d.key}`}
            className={`cd-drop${d === low ? ' is-on' : ''}${d.missed ? ' is-bad' : ''}`}
            style={{
              left: `${(d.lane * 100) / LANES}%`,
              // Without motion the card stays put and a bar shows the time left.
              top: still ? '30%' : `calc(${d.y} * (100% - 60px))`,
            }}
          >
            <Face item={d.item} side={d.dir} />
            {still && <i style={{ width: `${(1 - d.y) * 100}%` }} />}
          </div>
        ))}
        {g.lesson && (
          <div className="cd-lesson" role="status">
            <Pair item={g.lesson} />
          </div>
        )}
      </div>
      <div className="cd-answers">
        {g.answers.map((a, i) => (
          <button type="button" key={i} className={`cd-tile${g.bad === i ? ' is-wrong' : ''}`} onClick={() => g.tap(i)}>
            <Face item={a.item} side={a.side} />
          </button>
        ))}
      </div>
    </div>
  );
}
