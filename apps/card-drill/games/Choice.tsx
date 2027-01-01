import { tx } from '../../../shared/i18n';
import type { Item } from '../decks';
import { Engine, useEngine, useKeys, type GameProps } from '../engine';
import { storage, type Dir } from '../mastery';
import { Face, other, Pair, Status } from '../parts';
import { distractors, shuffle } from '../picker';
import { sounds } from '../sounds';

/** Right answers needed. A miss does not count, so guessing is slower than thinking. */
const ROUND = 15;

class ChoiceEngine extends Engine {
  total = Math.min(ROUND, Math.max(6, this.props.pool.length * 3));
  dir: Dir = 'f';
  item!: Item;
  options: Item[] = [];
  picked: Item | undefined;
  private shownAt = 0;
  /** The player's usual answer time in seconds. */
  private usual: number = storage.get('usual', 3);

  constructor(props: GameProps) {
    super(props);
    this.ask();
  }

  protected step() {}

  private ask() {
    this.picked = undefined;
    this.dir = this.picker.dir();
    this.item = this.picker.next(this.dir)!;
    this.options = shuffle([this.item, ...distractors(this.item, this.props.around, 3)]);
    this.shownAt = this.seconds;
  }

  pick(option: Item | undefined) {
    if (this.picked || !option || this.done) return;
    this.picked = option;
    if (option === this.item) {
      sounds.correct();
      const took = this.seconds - this.shownAt;
      this.hit(this.item, this.dir, option.id, took > this.usual * 2 ? 'slow' : 'right');
      this.usual = this.usual * 0.9 + Math.min(took, 10) * 0.1;
      storage.set('usual', this.usual);
      // The clock stops with the last answer, not after the little pause.
      if (this.right >= this.total) this.finish();
      else this.later(350, () => this.next());
    } else {
      this.miss(this.item, this.dir);
    }
    this.changed();
  }

  next() {
    if (!this.picked) return;
    if (this.right >= this.total) this.finish();
    else {
      this.ask();
      sounds.ask();
    }
    this.changed();
  }
}

export function Choice(props: GameProps) {
  const g = useEngine(() => new ChoiceEngine(props));
  const failed = g.picked !== undefined && g.picked !== g.item;
  useKeys((key) => (key === 'Enter' ? failed && g.next() : g.pick(g.options[Number(key) - 1])));
  const look = (o: Item) => {
    if (!g.picked) return '';
    if (o === g.item) return ' is-right';
    return o === g.picked ? ' is-wrong' : '';
  };
  return (
    <div className="cd-game">
      <Status left={tx(`答对 ${g.right} / ${g.total}`, `${g.right} / ${g.total} right`)} time={g.timeLeft} combo={g.combo} />
      <div className="cd-question">
        <Face item={g.item} side={g.dir} />
      </div>
      <div className="cd-options">
        {g.options.map((o) => (
          <button type="button" key={o.id} data-fx={o.id} className={`cd-tile${look(o)}`} onClick={() => g.pick(o)}>
            <Face item={o} side={other(g.dir)} />
          </button>
        ))}
      </div>
      <div className="cd-after">
        {failed && (
          <>
            <p>
              <Pair item={g.item} />
              <Pair item={g.picked!} />
            </p>
            <button type="button" className="ui-btn ui-btn--primary cd-big" onClick={() => g.next()}>
              {tx('继续', 'Continue')}
            </button>
          </>
        )}
      </div>
    </div>
  );
}
