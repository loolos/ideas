import { useRef, useState, type KeyboardEvent, type PointerEvent } from 'react';
import { tx } from '../../../shared/i18n';
import { allItems, type Item } from '../decks';
import { sentenceFor, type Sentence } from '../decks/sentences';
import { Engine, useEngine, useKeys, type GameProps } from '../engine';
import { burst, shake, shout } from '../fx';
import type { Dir } from '../mastery';
import { press, Status } from '../parts';
import { shuffle } from '../picker';
import { sounds } from '../sounds';

const JAM_SECONDS = 1.5;
/** Fruits a spread shot takes, lowest first. */
const SPREAD = 5;
const MAX_FRUITS = 9;
const FRUITS = ['🍅', '🥕', '🍉', '🍆', '🌽', '🍋', '🍓', '🥦', '🍍', '🍐', '🥔', '🍇'];
/** Seconds between two fruits, and seconds a fruit takes to fall. */
const gapAt = (t: number) => 2.3 - t / 45;
const fallAt = (t: number) => 11 - t / 15;
/** Width of a word on the dial in px. */
const STEP = 112;

interface Fruit {
  key: number;
  look: string;
  /** 0 = left edge, 1 = right edge. */
  x: number;
  y: number;
}
interface Shot {
  key: number;
  x: number;
  y: number;
}

export class CannonEngine extends Engine {
  /** Fruits hit: the score. */
  points = 0;
  fruits: Fruit[] = [];
  shots: Shot[] = [];
  /** The different forms of the verb in this tense, in mixed order. */
  forms: string[] = [];
  /** Cards still to be asked with this verb; the first one is the question. */
  queue: Item[] = [];
  /** How each round of the magazine went. */
  rounds: ('good' | 'bad')[] = [];
  size = 0;
  sentence!: Sentence;
  /** Position of the dial; whole numbers are words, and it goes round without end. */
  turn = 0;
  jam = 0;
  /** The right form, shown in the gap after a shot and while the cannon is jammed. */
  answer = '';
  /** Time before the next question, after a shot. */
  loading = false;
  spread = false;
  private keys = 0;
  private wait = 1.2;
  private missedHere = new Set<Item>();
  readonly dir: Dir = 'b';

  constructor(props: GameProps) {
    super(props);
    this.addFruit();
    this.reload();
  }

  get card() {
    return this.queue[0];
  }

  /** The word that is in the barrel. */
  get loaded() {
    const n = this.forms.length;
    return this.forms[((Math.round(this.turn) % n) + n) % n];
  }

  get lowest(): Fruit | undefined {
    return this.fruits.reduce<Fruit | undefined>((a, b) => (!a || b.y > a.y ? b : a), undefined);
  }

  /** A new verb. The picker names the card that is most due; its whole set comes along. */
  private reload() {
    const last = new Set(this.forms);
    const first = this.picker.next(this.dir, last) ?? this.picker.next(this.dir)!;
    const { verb, tense } = first.form!;
    const set = allItems.filter((i) => i.form?.verb === verb && i.form.tense === tense);
    this.queue = [first, ...shuffle(set.filter((i) => i !== first))];
    this.forms = shuffle([...new Set(set.map((i) => i.front))]);
    this.size = set.length;
    this.rounds = [];
    this.missedHere.clear();
    this.turn = 0;
    // The first answer must not be in the barrel already.
    if (this.loaded === first.front) this.turn = 1;
    this.ask();
  }

  private ask() {
    this.sentence = sentenceFor(this.card);
    this.answer = '';
    this.loading = false;
    this.spread = false;
  }

  private addFruit() {
    const near = this.fruits.filter((f) => f.y < 0.25);
    let x = Math.random();
    for (let i = 0; i < 8 && near.some((f) => Math.abs(f.x - x) < 0.2); i++) x = Math.random();
    this.fruits.push({ key: this.keys++, look: FRUITS[Math.floor(Math.random() * FRUITS.length)], x, y: 0 });
    this.wait = gapAt(this.seconds);
  }

  protected step(dt: number) {
    for (const f of this.fruits) f.y += dt / fallAt(this.seconds);
    const landed = this.fruits.filter((f) => f.y >= 1);
    if (landed.length) {
      // No life lost: a fruit on the ground is only a point missed.
      this.fruits = this.fruits.filter((f) => f.y < 1);
      sounds.splat();
    }
    this.wait -= dt;
    // There is always something to shoot at.
    if ((this.wait <= 0 && this.fruits.length < MAX_FRUITS) || !this.fruits.length) this.addFruit();
    if (this.jam > 0) {
      this.jam = Math.max(0, this.jam - dt);
      if (this.jam === 0) this.ask();
    }
    this.changed();
  }

  /** Called while the dial is moved. */
  turnTo(turn: number) {
    const before = Math.round(this.turn);
    this.turn = turn;
    if (Math.round(turn) !== before) sounds.click();
    this.changed();
  }

  fire() {
    if (this.done || this.jam > 0 || this.loading) return;
    const card = this.card;
    if (this.loaded === card.front) this.shoot(card);
    else {
      this.miss(card, this.dir);
      sounds.jam();
      shake();
      if (!this.missedHere.has(card)) this.rounds.push('bad');
      this.missedHere.add(card);
      this.jam = JAM_SECONDS;
      this.answer = card.front;
      // Asked again after the others.
      this.queue = [...this.queue.slice(1), card];
    }
    this.changed();
  }

  private shoot(card: Item) {
    const target = this.lowest!;
    const again = this.missedHere.has(card);
    this.hit(card, this.dir, `fruit${target.key}`, again ? undefined : 'right');
    sounds.boom();
    this.take([target]);
    // A repeat fills no new place in the magazine.
    if (!again) this.rounds.push('good');
    this.queue = this.queue.slice(1);
    this.loading = true;
    this.answer = card.front;
    if (this.queue.length) this.later(330, () => this.ask());
    else if (this.missedHere.size) this.later(500, () => this.reload());
    else {
      this.later(300, () => {
        if (this.done) return;
        this.spread = true;
        shout(tx('散弹！', 'Spread shot!'));
        sounds.gift();
        sounds.boom();
        const targets = [...this.fruits].sort((a, b) => b.y - a.y).slice(0, SPREAD);
        for (const f of targets) burst(`fruit${f.key}`, 14);
        this.take(targets);
      });
      this.later(1100, () => this.reload());
    }
  }

  private take(targets: Fruit[]) {
    this.points += targets.length;
    this.fruits = this.fruits.filter((f) => !targets.includes(f));
    this.shots = targets.map((f) => ({ key: this.keys++, x: f.x, y: f.y }));
    const shots = this.shots;
    this.later(260, () => {
      if (this.shots === shots) this.shots = [];
    });
  }

  /** Where the barrel points, -1 to 1. */
  get aim() {
    return ((this.shots[0] ?? this.lowest)?.x ?? 0.5) * 2 - 1;
  }

  /** The time is over: that is the normal end. */
  protected timeUp() {
    this.finish(true);
  }
}

/** Turns with the finger and comes to rest on a word. */
function Dial({ g }: { g: CannonEngine }) {
  const drag = useRef<{ id: number; x: number; turn: number; moved: boolean; lastX: number; lastT: number; speed: number } | null>(null);
  const [held, setHeld] = useState(false);
  const n = g.forms.length;
  const middle = Math.round(g.turn);

  const down = (e: PointerEvent<HTMLDivElement>) => {
    if (drag.current || e.button !== 0) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    drag.current = { id: e.pointerId, x: e.clientX, turn: g.turn, moved: false, lastX: e.clientX, lastT: e.timeStamp, speed: 0 };
  };
  const move = (e: PointerEvent) => {
    const d = drag.current;
    if (!d || d.id !== e.pointerId) return;
    if (!d.moved && Math.abs(e.clientX - d.x) < 7) return;
    if (!d.moved) {
      d.moved = true;
      setHeld(true);
    }
    const dt = e.timeStamp - d.lastT;
    if (dt > 0) d.speed = (e.clientX - d.lastX) / dt;
    d.lastX = e.clientX;
    d.lastT = e.timeStamp;
    g.turnTo(d.turn - (e.clientX - d.x) / STEP);
  };
  const up = (e: PointerEvent<HTMLDivElement>) => {
    const d = drag.current;
    if (!d || d.id !== e.pointerId) return;
    drag.current = null;
    setHeld(false);
    if (d.moved) {
      // A flick goes on for a bit, two words at most.
      const speed = e.timeStamp - d.lastT < 80 ? d.speed : 0;
      const extra = Math.max(-2, Math.min(2, (-speed * 110) / STEP));
      g.turnTo(Math.round(g.turn + extra));
      return;
    }
    // A tap: the middle fires, a word beside it comes to the middle.
    const box = e.currentTarget.getBoundingClientRect();
    const off = Math.round((e.clientX - box.left - box.width / 2) / STEP);
    if (off === 0) g.fire();
    else g.turnTo(middle + off);
  };
  const key = (e: KeyboardEvent) => {
    if (e.key === 'ArrowLeft') g.turnTo(middle - 1);
    if (e.key === 'ArrowRight') g.turnTo(middle + 1);
  };
  return (
    <div
      className={`cd-dial${held ? ' is-held' : ''}${g.jam > 0 ? ' is-jammed' : ''}`}
      role="slider"
      tabIndex={0}
      lang="es"
      aria-label={tx('转盘', 'Dial')}
      aria-valuemin={1}
      aria-valuemax={n}
      aria-valuenow={(((middle % n) + n) % n) + 1}
      aria-valuetext={g.loaded}
      onPointerDown={down}
      onPointerMove={move}
      onPointerUp={up}
      onPointerCancel={up}
      onKeyDown={key}
    >
      <div className="cd-dial__window" />
      {[-3, -2, -1, 0, 1, 2, 3].map((d) => {
        const at = middle + d;
        return (
          <span
            key={at}
            className={d === 0 ? 'is-loaded' : ''}
            style={{ transform: `translateX(calc(-50% + ${(at - g.turn) * STEP}px))`, opacity: 1 - Math.min(0.75, Math.abs(at - g.turn) * 0.33) }}
          >
            {g.forms[((at % n) + n) % n]}
          </span>
        );
      })}
    </div>
  );
}

export function Cannon(props: GameProps) {
  const g = useEngine(() => new CannonEngine(props));
  useKeys((key) => key === 'Enter' && g.fire());
  const verb = g.card?.form?.verb;
  const low = g.lowest;
  return (
    <div className="cd-game cd-cannon">
      <Status left={tx(`打中 ${g.points}`, `${g.points} hit`)} time={g.timeLeft} combo={g.combo} />
      <div className="cd-sky">
        {g.fruits.map((f) => (
          <span
            key={f.key}
            data-fx={`fruit${f.key}`}
            className={`cd-fruit${f === low ? ' is-low' : ''}`}
            style={{ left: `calc(${f.x} * (100% - 44px))`, top: `calc(${f.y} * (100% - 44px))` }}
            aria-hidden="true"
          >
            {f.look}
          </span>
        ))}
        <svg className="cd-shots" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
          {g.shots.map((s) => (
            <line key={s.key} x1="50" y1="100" x2={6 + s.x * 88} y2={6 + s.y * 88} />
          ))}
        </svg>
      </div>
      <div className={`cd-sentence${g.jam > 0 ? ' is-jammed' : ''}`} aria-live="polite">
        {g.spread ? (
          <p>{tx('一匣全对！', 'A perfect magazine!')}</p>
        ) : (
          <>
            <p lang="es">
              {g.sentence.before} <u>{g.answer || '\u2003\u2003\u2003'}</u> {g.sentence.after}
            </p>
            <small>
              {g.jam > 0
                ? tx(`卡壳 ${g.jam.toFixed(1)} 秒，应该是 ${g.answer}`, `Jammed ${g.jam.toFixed(1)} s: it is ${g.answer}`)
                : <span lang="en">{verb && <b lang="es">{verb}</b>} · {g.sentence.english}</span>}
            </small>
          </>
        )}
      </div>
      <button type="button" className="cd-gun" aria-label={tx('开炮', 'Fire')} {...press(() => g.fire())}>
        <i className={g.shots.length ? 'is-firing' : g.jam > 0 ? 'is-jammed' : ''} style={{ rotate: `${g.aim * 16}deg` }} />
      </button>
      <Dial g={g} />
      <div className="cd-rounds" role="img" aria-label={tx(`这一匣 ${g.size} 发，已打 ${g.rounds.length} 发`, `${g.rounds.length} of ${g.size} rounds used`)}>
        {Array.from({ length: g.size }, (_, i) => <i key={i} className={g.rounds[i] ? `is-${g.rounds[i]}` : ''} />)}
      </div>
    </div>
  );
}
