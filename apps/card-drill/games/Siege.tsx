import type { ReactNode } from 'react';
import { tx } from '../../../shared/i18n';
import { wordsIn, type Item, type WordItem } from '../decks';
import { Engine, useEngine, useKeys, type GameProps } from '../engine';
import { burst, rise, shake, shout } from '../fx';
import { unfamiliarity, type Dir, type Outcome } from '../mastery';
import { Face, other, Status } from '../parts';
import { distractors, shuffle } from '../picker';
import { sounds } from '../sounds';

const LIVES = 5;
/** Eight buttons: two rows of four, and room for every sound on the field. */
export const BUTTONS = 8;
/** How many of the lowest enemies can be hit: 2 at first, one more every 30 s, up to 4. */
const liveAt = (seconds: number) => Math.min(4, 2 + Math.floor(seconds / 30));
const START_SECONDS = 90;
const MAX_SECONDS = 180;
const TIME_BONUS = 15;
/** Seconds that "slow" and "weaken" last. */
const SPELL = 8;
const SLOW = 0.35;
const FIRST_GIFT = 12;
const GIFT_EVERY = 12;
/** Enemies in the same column keep this distance (share of the field's height). */
const ROOM = 0.27;
/** Width of a 320px phone's field; wider fields only spread the enemies out. */
const FIELD = 288;

export type Gift = 'time' | 'slow' | 'clear' | 'weaken';
export type Kind = 'soldier' | 'squad' | 'word' | 'ghost' | Gift;

export interface Enemy {
  key: number;
  kind: Kind;
  signs: Item[];
  /** How many signs are already read. */
  done: number;
  /** How many of them were read from the start. */
  given: number;
  word?: WordItem;
  /** 0 = left edge, 1 = right edge. */
  x: number;
  width: number;
  y: number;
  /** Low enough to be hit; gifts always are. The sounds of the others are not on the buttons yet. */
  live: boolean;
  /** Ghosts: seconds the signs stay visible. */
  visible: number;
  /** The sign that is due was tapped wrongly. */
  hurt: boolean;
  /** Any sign was. */
  spoiled: boolean;
}

export interface Wave {
  kind: Kind;
  signs: Item[];
  word?: WordItem;
}

export const isGift = (kind: Kind): kind is Gift => ['time', 'slow', 'clear', 'weaken'].includes(kind);
/** Sounds that arrive per second: this is what makes it hard. */
const soundRate = (t: number) => 0.5 + Math.min(1, t / 130);
const fallSeconds = (t: number, signs: number) => Math.max(6.5, 12 - t / 22) + 1.3 * (signs - 1);
const pointsFor = (combo: number) => Math.min(30, 10 + 2 * Math.floor(combo / 5));

const giftName: Record<Gift, string> = {
  time: tx(`+${TIME_BONUS} 秒`, `+${TIME_BONUS} s`),
  slow: tx('减速！', 'Slow!'),
  clear: tx('清屏！', 'Cleared!'),
  weaken: tx('弱化！', 'Weakened!'),
};

export class SiegeEngine extends Engine {
  protected limit = START_SECONDS;
  points = 0;
  enemies: Enemy[] = [];
  buttons: Item[] = [];
  lives = LIVES;
  /** One direction for the whole round, so all buttons look alike. */
  dir: Dir = this.picker.dir();
  locked: Enemy | undefined;
  bad = -1;
  slow = 0;
  weak = 0;
  /** The word just beaten, with its meaning. */
  lesson: WordItem | undefined;
  private lessons = 0;
  private words = wordsIn(this.props.pool);
  private recentWords: string[] = [];
  private gifts: Gift[] = [];
  private nextGift = FIRST_GIFT;
  protected wait = 0;
  private keys = 0;

  constructor(props: GameProps) {
    super(props);
    this.begin();
  }

  /** Fills the buttons and sends the first enemy. */
  protected begin() {
    const first = this.picker.next(this.dir)!;
    this.buttons = shuffle([first, ...distractors(first, this.props.around, BUTTONS - 1)]);
    this.add('soldier', [first]);
    this.wait = 1.5;
  }

  get full() {
    return START_SECONDS;
  }

  /** Distance between enemies in one column, as a share of the field's height. */
  protected get room() {
    return ROOM;
  }

  /** Below 1: fewer enemies, and they walk slower. */
  protected get pace() {
    return 1;
  }

  protected rest(e: Enemy) {
    return e.signs.slice(e.done);
  }

  /** Every sound still to be read on the field. New enemies only come while these fit on the buttons. */
  protected needed(from = this.enemies): Set<string> {
    return new Set(from.flatMap((e) => this.rest(e).map((i) => i.sound)));
  }

  protected widthOf(signs: Item[]) {
    const letters = signs.reduce((n, i) => n + (this.dir === 'f' ? [...i.front].length * 27 : i.sound.length * 12 + 9), 0);
    return Math.max(58, letters + 20);
  }

  /** Seconds the signs of a ghost can be seen. */
  protected glimpse(signs: Item[]) {
    return 1.2 + signs.length * 0.6;
  }

  /** How many signs an enemy arrives with already read. */
  protected given(_kind: Kind, _signs: Item[]) {
    return 0;
  }

  private overlaps(a: { x: number; width: number }, b: { x: number; width: number }) {
    const left = (e: { x: number; width: number }) => e.x * (FIELD - e.width);
    return left(a) < left(b) + b.width + 4 && left(b) < left(a) + a.width + 4;
  }

  /** False when there is no free spot at the top. */
  protected add(kind: Kind, signs: Item[], word?: WordItem): boolean {
    const width = this.widthOf(signs);
    const near = this.enemies.filter((e) => e.y < this.room);
    for (let i = 0; i < 14; i++) {
      const spot = { x: Math.random(), width };
      if (near.some((e) => this.overlaps(e, spot))) continue;
      const given = this.given(kind, signs);
      this.enemies.push({
        ...spot, key: this.keys++, kind, signs, word, given, done: given, y: 0, hurt: false, spoiled: false, live: false,
        visible: kind === 'ghost' ? this.glimpse(signs) : Infinity,
      });
      this.promote();
      this.hide(this.enemies[this.enemies.length - 1]);
      return true;
    }
    return false;
  }

  /** Makes gifts and the lowest enemies live and puts their sounds on the buttons. */
  private promote() {
    const low = this.enemies.filter((e) => !isGift(e.kind)).sort((a, b) => b.y - a.y).slice(0, liveAt(this.seconds));
    for (const e of this.enemies) {
      if (e.live || !(isGift(e.kind) || low.includes(e))) continue;
      e.live = true;
      const needed = this.needed(this.enemies.filter((x) => x.live));
      for (const item of this.rest(e)) this.offer(item, needed);
    }
  }

  /** The sounds of an enemy that is still too high should not be on the buttons. */
  private hide(e: Enemy) {
    if (e.live) return;
    const needed = this.needed(this.enemies.filter((x) => x.live));
    for (const item of this.rest(e)) {
      const at = this.buttons.findIndex((b) => b.sound === item.sound);
      const trap = at >= 0 && !needed.has(item.sound) && this.trap(item);
      if (trap) this.buttons[at] = trap;
    }
  }

  /** A wrong answer that is neither on a button nor needed by anyone on the field. */
  protected trap(item: Item): Item | undefined {
    const taken = new Set([...this.needed(), ...this.buttons.map((b) => b.sound)]);
    return distractors(item, this.props.around, 1, taken)[0];
  }

  /** Puts `item` on a button nobody needs; all others keep their place. */
  protected offer(item: Item, needed: Set<string>) {
    const same = this.buttons.findIndex((b) => b.sound === item.sound);
    if (same >= 0) return;
    const free = this.buttons.flatMap((b, i) => (needed.has(b.sound) ? [] : [i]));
    this.buttons[free[Math.floor(Math.random() * free.length)]] = item;
  }

  private nextKind(): Kind {
    if (this.seconds >= this.nextGift) {
      if (!this.gifts.length) this.gifts = ['time', ...shuffle<Gift>(['slow', 'time', 'clear', 'weaken'])];
      return this.gifts[0];
    }
    if (this.weak > 0 || this.seconds < 12) return 'soldier';
    const r = Math.random();
    const hard = Math.min(0.6, this.seconds / 150);
    if (r < hard * 0.35) return 'ghost';
    if (r < hard) return 'word';
    return r < hard + 0.25 ? 'squad' : 'soldier';
  }

  private chooseWord(room: number, needed: Set<string>): WordItem | undefined {
    const unknown = (w: WordItem) => w.items.filter((i) => unfamiliarity(i.id, this.dir) === undefined).length;
    const fits = this.words.filter(
      (w) =>
        !this.recentWords.includes(w.text) &&
        // Words are for signs the player has met; one new sign is fine.
        unknown(w) <= 1 &&
        new Set(w.items.map((i) => i.sound).filter((s) => !needed.has(s))).size <= room,
    );
    const score = (w: WordItem) => w.items.reduce((n, i) => n + (unfamiliarity(i.id, this.dir) ?? 0.6), 0) / w.items.length;
    return shuffle(fits).slice(0, 3).sort((a, b) => score(b) - score(a))[0];
  }

  /** The enemy to send, or nothing while there are not enough free buttons. */
  protected wave(wanted: Kind): Wave | undefined {
    let kind = wanted;
    const needed = this.needed();
    const room = BUTTONS - needed.size;
    let signs: Item[] = [];
    let word: WordItem | undefined;
    if (kind === 'word') {
      word = this.chooseWord(room, needed);
      if (word) signs = word.items;
      else kind = 'squad';
    }
    if (!word) {
      const count = kind === 'soldier' ? 1
        : kind === 'clear' || kind === 'weaken' ? 3
        : kind === 'ghost' ? (this.seconds > 60 ? 3 : 2)
        : kind === 'squad' && this.seconds > 45 && Math.random() < 0.5 ? 3 : 2;
      if (room < count) return undefined;
      signs = this.picker.board(count, this.dir, needed, this.enemies.flatMap((e) => this.rest(e)));
    }
    return { kind, signs, word };
  }

  private spawn() {
    const wave = this.wave(this.nextKind());
    if (!wave?.signs.length || !this.add(wave.kind, wave.signs, wave.word)) return;
    const { kind, signs, word } = wave;
    if (word) this.recentWords = [...this.recentWords, word.text].slice(-8);
    if (isGift(kind)) {
      this.gifts.shift();
      this.nextGift = this.seconds + GIFT_EVERY;
    }
    this.wait = (signs.length - this.given(kind, signs)) / soundRate(this.seconds) / this.pace;
  }

  protected step(dt: number) {
    this.slow = Math.max(0, this.slow - dt);
    this.weak = Math.max(0, this.weak - dt);
    const pace = this.slow > 0 ? SLOW : 1;
    // From the lowest up, so that nobody runs into the one in front.
    const order = [...this.enemies].sort((a, b) => b.y - a.y);
    order.forEach((e, n) => {
      if (e.live) e.visible -= dt;
      const old = e.y;
      e.y += (dt * pace * this.pace) / fallSeconds(this.seconds, e.signs.length);
      for (const front of order.slice(0, n)) {
        if (this.overlaps(front, e)) e.y = Math.max(old, Math.min(e.y, front.y - this.room));
      }
    });
    for (const e of order.filter((x) => x.y >= 1)) {
      this.remove(e);
      // A gift that gets away costs nothing.
      if (isGift(e.kind)) continue;
      this.lives--;
      if (!e.hurt) this.miss(this.rest(e)[0], this.dir, e.kind !== 'ghost');
      this.combo = 0;
      sounds.land();
      shake();
      if (this.lives === 0) {
        this.finish(false);
        break;
      }
    }
    this.wait -= dt * pace;
    if (!this.enemies.length) this.wait = Math.min(this.wait, 0.4);
    if (!this.done && this.wait <= 0) this.spawn();
    this.promote();
    this.changed();
  }

  /** The time is over and the walls still stand: that is a win. */
  protected timeUp() {
    this.finish(true);
  }

  private remove(e: Enemy) {
    this.enemies = this.enemies.filter((x) => x !== e);
    if (this.locked === e) this.locked = undefined;
  }

  lock(e: Enemy) {
    if (this.done || !e.live || !this.enemies.includes(e)) return;
    this.locked = e;
    sounds.select();
    this.changed();
  }

  tap(index: number) {
    const sound = this.buttons[index]?.sound;
    if (sound === undefined || this.done || !this.enemies.length) return;
    const byHeight = this.enemies.filter((e) => e.live).sort((a, b) => b.y - a.y);
    if (!byHeight.length) return;
    const due = (e: Enemy) => this.rest(e)[0].sound === sound;
    // Half-way through one enemy, the start of another one means: that one first.
    const target = this.locked && due(this.locked) ? this.locked : this.twin(sound, byHeight) ?? byHeight.find(due);
    const next = target && this.rest(target)[0];
    if (target && next!.sound === sound) this.strike(target, next!);
    else {
      const aimed = this.locked ?? byHeight[0];
      this.miss(this.rest(aimed)[0], this.dir, !aimed.hurt && aimed.kind !== 'ghost');
      aimed.hurt = true;
      aimed.spoiled = true;
      // A ghost shows itself again for a moment.
      if (aimed.kind === 'ghost') aimed.visible = 1;
      this.bad = index;
      this.later(300, () => (this.bad = -1));
    }
    this.changed();
  }

  /**
   * Two enemies may begin alike, and the taps so far went to the wrong one. If the next
   * sound fits the other, it takes over what was read.
   */
  private twin(sound: string, enemies: Enemy[]): Enemy | undefined {
    const from = this.locked;
    if (!from || from.done === from.given) return undefined;
    const read = [...from.signs.slice(from.given, from.done).map((i) => i.sound), sound];
    const to = enemies.find((e) => e !== from && e.done === e.given && read.every((s, i) => this.rest(e)[i]?.sound === s));
    if (!to) return undefined;
    to.done += read.length - 1;
    from.done = from.given;
    return to;
  }

  /** What the sign that was just read tells about knowing the card. */
  protected outcome(e: Enemy): Outcome | undefined {
    if (e.hurt) return undefined;
    return e.kind === 'ghost' ? 'half' : 'right';
  }

  private strike(e: Enemy, item: Item) {
    const fx = `enemy${e.key}`;
    this.hit(item, this.dir, fx, this.outcome(e));
    this.points += pointsFor(this.combo);
    e.done++;
    e.hurt = false;
    if (e.done < e.signs.length) {
      this.locked = e;
      return;
    }
    this.defeat(e);
    if (e.word) this.teach(e.word);
    if (isGift(e.kind)) this.open(e.kind);
  }

  private defeat(e: Enemy) {
    const read = e.signs.length - e.given;
    const extra = read > 1 ? read * 10 : 0;
    this.points += extra;
    if (extra) {
      burst(`enemy${e.key}`, 20);
      rise(`enemy${e.key}`, `+${extra}`);
    }
    this.remove(e);
    this.promote();
  }

  private teach(word: WordItem) {
    this.lesson = word;
    const id = ++this.lessons;
    this.later(2400, () => {
      if (id === this.lessons) this.lesson = undefined;
    });
  }

  private open(gift: Gift) {
    shout(giftName[gift]);
    sounds.gift();
    if (gift === 'time') this.limit = Math.min(MAX_SECONDS, this.limit + TIME_BONUS);
    if (gift === 'slow') this.slow = SPELL;
    if (gift === 'clear') {
      // Other gifts stay: clearing them away would be a loss.
      for (const e of this.enemies.filter((x) => !isGift(x.kind))) {
        burst(`enemy${e.key}`, 20);
        this.points += 10;
        this.remove(e);
      }
    }
    if (gift === 'weaken') {
      this.weak = SPELL;
      for (const e of this.enemies.filter((x) => !isGift(x.kind) && x !== this.locked)) this.soften(e);
    }
  }

  /** Makes it a soldier with a single sound. */
  protected soften(e: Enemy) {
    e.signs = this.rest(e).slice(0, 1);
    e.done = 0;
    e.given = 0;
    e.word = undefined;
    e.kind = 'soldier';
    e.visible = Infinity;
    // Its middle stays where it was.
    const middle = e.x * (FIELD - e.width) + e.width / 2;
    e.width = this.widthOf(e.signs);
    e.x = Math.max(0, Math.min(1, (middle - e.width / 2) / (FIELD - e.width)));
  }
}

/** The little figure on top of the signs. */
export function Figure({ kind }: { kind: Kind }) {
  const eyes = <path d="M15 17h.01M25 17h.01" stroke="#1d2730" strokeWidth="4" strokeLinecap="round" />;
  const body = {
    soldier: <><path d="M8 24V16a12 12 0 0 1 24 0v8z" fill="#8fa3b0" /><path d="M6 13a14 11 0 0 1 28 0z" fill="#566b79" />{eyes}</>,
    squad: <><path d="M7 24V15a13 12 0 0 1 26 0v9z" fill="#d98a6a" /><path d="M5 12a15 10 0 0 1 30 0zM20 2v-2" fill="#a9492f" /><path d="M20 0q7 1 5 5h-5z" fill="#a9492f" />{eyes}</>,
    word: <><path d="M5 24V13a15 12 0 0 1 30 0v11z" fill="#9b86c9" /><path d="M6 9 2 1l9 4zM34 9l4-8-9 4z" fill="#5f4a91" />{eyes}<path d="M15 22l5-2 5 2" stroke="#1d2730" strokeWidth="2" fill="none" /></>,
    ghost: <><path d="M7 25V14a13 13 0 0 1 26 0v11l-4-3-4 3-5-3-5 3-4-3z" fill="#c9e2e6" stroke="#6fa7af" />{eyes}</>,
    time: <><circle cx="20" cy="13" r="11" fill="#f2b632" /><path d="M20 6v7l5 3" stroke="#5b3d00" strokeWidth="2.5" fill="none" strokeLinecap="round" /></>,
    slow: <><circle cx="20" cy="13" r="11" fill="#f2b632" /><path d="M20 5v16M13 9l14 8M27 9l-14 8" stroke="#1c5f8a" strokeWidth="2.5" strokeLinecap="round" /></>,
    clear: <><circle cx="19" cy="15" r="9.5" fill="#3b4650" /><path d="M25 8l4-4" stroke="#3b4650" strokeWidth="3" /><path d="M31 0v6M28 3h6" stroke="#f2b632" strokeWidth="2.5" strokeLinecap="round" /></>,
    weaken: <><circle cx="20" cy="13" r="11" fill="#f2b632" /><path d="M20 6v13M14.5 14l5.5 5.5 5.5-5.5" stroke="#7b2d1a" strokeWidth="3" fill="none" strokeLinecap="round" strokeLinejoin="round" /></>,
  }[kind];
  return <svg viewBox="0 0 40 25" width="40" height="25" aria-hidden="true">{body}</svg>;
}

/** What comes down, for the fold under the hint. */
export function SiegeHelp() {
  const rows: [Kind, string][] = [
    ['soldier', tx('小兵：一个音', 'Soldier: one sound')],
    ['squad', tx('头目：两三个音', 'Captain: two or three sounds')],
    ['word', tx('大将：一个完整的单词', 'General: a whole word')],
    ['ghost', tx('幽灵：字闪一下就藏起来，凭记忆点', 'Ghost: its signs hide, tap from memory')],
    ['time', tx(`加 ${TIME_BONUS} 秒，一局最长 3 分钟`, `${TIME_BONUS} s more, up to 3 minutes a round`)],
    ['slow', tx(`敌人减速 ${SPELL} 秒`, `Enemies slow down for ${SPELL} s`)],
    ['clear', tx('清掉全部敌人', 'Clears all enemies')],
    ['weaken', tx(`敌人都变成一个音，持续 ${SPELL} 秒`, `All enemies have one sound for ${SPELL} s`)],
  ];
  return (
    <details className="cd-range cd-help">
      <summary>{tx('敌人和增益', 'Enemies and gifts')}</summary>
      <ul>
        {rows.map(([kind, text]) => <li key={kind}><Figure kind={kind} />{text}</li>)}
      </ul>
      <p>{tx('灰色的太高，还打不到；开始能打最下面 2 个，慢慢加到 4 个，增益随时能打。点错连击归零。打到一半也能改打别的，点它的开头就行。增益跑掉不扣命。', 'Grey ones are still too high: you can hit the lowest 2, later up to 4, and gifts at any time. A wrong tap ends the combo. Tap the start of another enemy to switch to it at any time. Missed gifts cost no life.')}</p>
    </details>
  );
}

export function Siege(props: GameProps) {
  const g = useEngine(() => new SiegeEngine(props));
  return (
    <SiegeField
      g={g}
      signs={(e) => e.signs.map((item, i) => (
        <span key={i} className={i < e.done ? 'is-read' : i === e.done && e === g.locked ? 'is-next' : ''}>
          {i >= e.done && e.visible <= 0 ? '?' : g.dir === 'f' ? <Face item={item} side="f" /> : item.sound}
        </span>
      ))}
      button={(b) => <Face item={b} side={other(g.dir)} />}
    />
  );
}

interface FieldProps {
  g: SiegeEngine;
  /** What an enemy carries. */
  signs: (e: Enemy) => ReactNode;
  button: (b: Item) => ReactNode;
  /** Height of an enemy in px, if not 60. */
  height?: number;
}

export function SiegeField({ g, signs, button, height = 60 }: FieldProps) {
  useKeys((key) => g.tap(Number(key) - 1));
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
        full={g.full}
        combo={g.combo}
      />
      <div className={`cd-sky cd-field${g.slow > 0 ? ' is-slow' : ''}`}>
        <div className="cd-points">{g.points}{tx(' 分', ' pts')}</div>
        {(g.slow > 0 || g.weak > 0) && (
          <div className="cd-speed">
            {g.slow > 0 && tx(`减速 ${Math.ceil(g.slow)}`, `Slow ${Math.ceil(g.slow)}`)}{' '}
            {g.weak > 0 && tx(`弱化 ${Math.ceil(g.weak)}`, `Weak ${Math.ceil(g.weak)}`)}
          </div>
        )}
        {g.enemies.map((e) => (
          <button
            type="button"
            key={e.key}
            data-fx={`enemy${e.key}`}
            tabIndex={-1}
            className={`cd-enemy is-${isGift(e.kind) ? 'gift' : e.kind}${e === g.locked ? ' is-aimed' : ''}${e.hurt ? ' is-bad' : ''}${e.live ? '' : ' is-far'}`}
            style={{ width: e.width, height, left: `calc(${e.x} * (100% - ${e.width}px))`, top: `calc(${e.y} * (100% - ${height + 2}px))` }}
            onPointerDown={() => g.lock(e)}
          >
            <Figure kind={e.kind} />
            <span className="cd-signs">{signs(e)}</span>
          </button>
        ))}
        {g.lesson && (
          <div className="cd-lesson cd-lesson--word" role="status">{g.lesson.text} = {g.lesson.meaning}</div>
        )}
      </div>
      <div className="cd-answers cd-answers--8">
        {g.buttons.map((b, i) => (
          <button type="button" key={i} className={`cd-tile${g.bad === i ? ' is-wrong' : ''}`} onPointerDown={() => g.tap(i)} onKeyDown={(e) => e.key === 'Enter' && g.tap(i)}>
            {button(b)}
          </button>
        ))}
      </div>
    </div>
  );
}
