import { useState } from 'react';
import { tx } from '../../../shared/i18n';
import type { Item } from '../decks';
import { Engine, useEngine, useKeys, type GameProps } from '../engine';
import type { Dir } from '../mastery';
import { rise, shake } from '../fx';
import { Face, other, Pair, press, Status } from '../parts';
import { distractors } from '../picker';
import { sounds } from '../sounds';

const LIVES = 3;
/** Verbs are long and take longer to read: two wide lanes, and everything at a calmer pace. */
const SIGNS = { lanes: 4, drops: 8, pace: 1 };
const VERBS = { lanes: 2, drops: 5, pace: 0.6 };
/** How many of the lowest cards can be cleared: 2 at first, one more every 20 s, up to 4. */
const liveAt = (seconds: number) => Math.min(4, 2 + Math.floor(seconds / 20));
const BUTTONS = 6;

/** Seconds a card takes to fall: 12% less per level, one level every 5 in a row. */
const fallTime = (level: number) => Math.max(3, 7 * 0.88 ** level);
const TOP_LEVEL = 7;

/** Seconds between two cards: from 2.4 down to 0.6 after a minute. This is what ends most rounds. */
const gapAt = (seconds: number) => 2.4 * 0.25 ** (seconds / 60);
/** A lane is free again once its last card has come down this far. */
const CLEAR = 0.3;

/** 10 points a card, 5 more for every 5 in a row, at most 50. */
const pointsFor = (combo: number) => Math.min(50, 10 + 5 * Math.floor(combo / 5));

interface Drop {
  key: number;
  item: Item;
  dir: Dir;
  lane: number;
  /** 0 at the top, 1 on the ground. */
  y: number;
  /** Low enough to be cleared. The answers of the others are not on the buttons yet. */
  live: boolean;
  /** Already answered wrongly: clearing it later proves nothing. */
  missed: boolean;
}
interface Answer {
  item: Item;
  side: Dir;
}

export class RainEngine extends Engine {
  drops: Drop[] = [];
  answers: Answer[] = [];
  points = 0;
  lives = LIVES;
  level = 0;
  /** Button that was just tapped wrongly. */
  bad = -1;
  lesson: Item | undefined;
  readonly size = this.props.pool[0].form ? VERBS : SIGNS;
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
    const used = this.drops.filter((d) => d.y < CLEAR).map((d) => d.lane);
    const lanes = [...Array(this.size.lanes).keys()].filter((l) => !used.includes(l));
    if (!lanes.length) return;
    const dir = this.picker.dir();
    const busy = new Set(this.drops.map((d) => d.item.sound));
    const item = this.picker.next(dir, busy, this.drops.map((d) => d.item));
    if (!item) return;
    const lane = lanes[Math.floor(Math.random() * lanes.length)];
    this.drops.push({ key: this.keys++, item, dir, lane, y: 0, live: false, missed: false });
    this.hide(item, dir);
    this.promote();
    this.wait = gapAt(this.seconds) / this.size.pace;
  }

  /** Makes the lowest cards live and puts their answers on the buttons. */
  private promote() {
    // Drops stand in the order they came, and all fall at the same speed.
    for (const d of this.drops.slice(0, liveAt(this.seconds))) {
      if (d.live) continue;
      d.live = true;
      this.offer({ item: d.item, side: other(d.dir) });
    }
  }

  /** Buttons whose sound no live card needs. */
  private spare() {
    const needed = new Set(this.drops.filter((d) => d.live).map((d) => d.item.sound));
    return this.answers.flatMap((a, i) => (needed.has(a.item.sound) ? [] : [i]));
  }

  /** A wrong answer for `item` that is neither on a button nor the answer of a falling card. */
  private trap(item: Item) {
    const taken = [...this.answers.map((a) => a.item.sound), ...this.drops.map((d) => d.item.sound)];
    return distractors(item, this.props.around, 1, new Set(taken))[0] as Item | undefined;
  }

  /** The answer of a card that is still too high must not be among the buttons. */
  private hide(item: Item, dir: Dir) {
    const at = this.answers.findIndex((a) => a.item.sound === item.sound);
    const trap = at >= 0 && this.trap(item);
    if (trap) this.answers[at] = { item: trap, side: other(dir) };
  }

  /** Puts the answer on a button. All buttons in use stay where they are. */
  private offer(answer: Answer) {
    if (!this.answers.length) {
      const rest = distractors(answer.item, this.props.around, BUTTONS - 1);
      this.answers = [answer, ...rest.map((item) => ({ item, side: answer.side }))];
      const at = Math.floor(Math.random() * BUTTONS);
      [this.answers[0], this.answers[at]] = [this.answers[at], this.answers[0]];
      return;
    }
    const same = this.answers.findIndex((a) => a.item.sound === answer.item.sound);
    const free = this.spare();
    this.answers[same >= 0 ? same : free[Math.floor(Math.random() * free.length)]] = answer;
    // Turn one unused button into something easy to mix up with the new card.
    const left = this.spare();
    const trap = this.trap(answer.item);
    if (left.length && trap) {
      this.answers[left[Math.floor(Math.random() * left.length)]] = { item: trap, side: answer.side };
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
    for (const d of this.drops) d.y += (dt * this.size.pace) / fallTime(this.level);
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
    if (!this.done && this.wait <= 0 && this.drops.length < this.size.drops) this.spawn();
    this.promote();
    this.changed();
  }

  tap(index: number) {
    const answer = this.answers[index];
    if (!answer || this.done) return;
    const target = this.drops.find((d) => d.live && d.item.sound === answer.item.sound);
    if (target) {
      this.drops = this.drops.filter((d) => d !== target);
      this.hit(target.item, target.dir, `drop${target.key}`, target.missed ? undefined : 'right');
      const points = pointsFor(this.combo);
      this.points += points;
      rise(`drop${target.key}`, `+${points}`);
      if (this.combo % 5 === 0) this.level = Math.min(TOP_LEVEL, this.level + 1);
      this.promote();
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
        <div className="cd-points">{g.points}{tx(' 分', ' pts')}</div>
        {g.level > 0 && <div className="cd-speed">{tx('速度', 'Speed')} {g.level + 1}</div>}
        {g.drops.map((d) => (
          <div
            key={d.key}
            data-fx={`drop${d.key}`}
            className={`cd-drop${d === low ? ' is-on' : ''}${d.missed ? ' is-bad' : ''}${d.live ? '' : ' is-far'}`}
            style={{
              left: `${(d.lane * 100) / g.size.lanes}%`,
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
          <button type="button" key={i} className={`cd-tile${g.bad === i ? ' is-wrong' : ''}`} {...press(() => g.tap(i))}>
            <Face item={a.item} side={a.side} />
          </button>
        ))}
      </div>
    </div>
  );
}
