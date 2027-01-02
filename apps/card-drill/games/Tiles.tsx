import { useState } from 'react';
import { tx } from '../../../shared/i18n';
import type { Item } from '../decks';
import { Engine, useEngine, type GameProps } from '../engine';
import { storage, type Dir } from '../mastery';
import { Face, press, Status } from '../parts';
import { shuffle } from '../picker';
import { sounds } from '../sounds';

const PAIRS = 8;

interface Tile {
  item: Item;
  side: Dir;
  state: '' | 'hit' | 'bad' | 'gone';
}

class TilesEngine extends Engine {
  tiles: Tile[];
  selected: Tile | undefined;
  /** Two wrong tiles lie open (face-down mode). */
  private waiting = false;

  constructor(
    props: GameProps,
    readonly hidden: boolean,
  ) {
    super(props);
    const items = this.picker.board(PAIRS, this.picker.dir());
    this.tiles = shuffle(items.flatMap((item) => (['f', 'b'] as const).map((side): Tile => ({ item, side, state: '' }))));
  }

  get pairsLeft() {
    return this.tiles.filter((t) => t.state === '' || t.state === 'bad').length / 2;
  }

  start() {
    super.start();
    sounds.deal();
  }

  protected step() {}

  tap(tile: Tile) {
    if (tile.state === 'gone' || tile.state === 'hit' || this.waiting || this.done) return;
    const first = this.selected;
    if (!first || first === tile || (first.side === tile.side && !this.hidden)) {
      // In face-down mode a tile that was turned stays turned until the second one.
      this.selected = first === tile && !this.hidden ? undefined : tile;
      sounds.flip();
      this.changed();
      return;
    }
    this.selected = undefined;
    const pair = [first, tile];
    if (first.side !== tile.side && first.item === tile.item) {
      // The last two pairs can be found by elimination, and face down is mostly memory.
      const counts = !this.hidden && this.pairsLeft > 2;
      pair.forEach((t) => (t.state = 'hit'));
      this.hit(first.item, first.side, String(this.tiles.indexOf(tile)), counts ? 'half' : undefined);
      this.later(260, () => pair.forEach((t) => (t.state = 'gone')));
      if (this.pairsLeft === 0) this.finish();
    } else {
      pair.forEach((t) => (t.state = 'bad'));
      this.miss(first.item, first.side, !this.hidden);
      this.waiting = this.hidden;
      this.later(this.hidden ? 900 : 350, () => {
        if (this.hidden) sounds.flipBack();
        pair.forEach((t) => (t.state = t.state === 'bad' ? '' : t.state));
        this.waiting = false;
      });
    }
    this.changed();
  }
}

function Board({ hidden, ...props }: GameProps & { hidden: boolean }) {
  const g = useEngine(() => new TilesEngine(props, hidden));
  return (
    <>
      <Status left={tx(`还剩 ${g.pairsLeft} 对`, `${g.pairsLeft} pairs left`)} time={g.timeLeft} combo={g.combo} />
      <div className="cd-board">
        {g.tiles.map((t, i) => {
          if (t.state === 'gone') return <div key={i} className="cd-gap" />;
          const open = !hidden || t === g.selected || t.state !== '';
          return (
            <button
              type="button"
              key={i}
              data-fx={i}
              className={`cd-tile${t === g.selected ? ' is-on' : ''}${t.state ? ` is-${t.state}` : ''}${open ? '' : ' is-down'}`}
              aria-label={open ? undefined : tx(`第 ${i + 1} 张，盖着`, `Tile ${i + 1}, face down`)}
              {...press(() => g.tap(t))}
            >
              {open && <Face item={t.item} side={t.side} />}
            </button>
          );
        })}
      </div>
    </>
  );
}

export function Tiles(props: GameProps) {
  const [hidden, setHidden] = useState<boolean>(() => storage.get('faceDown', false));
  const choose = (value: boolean) => {
    storage.set('faceDown', value);
    setHidden(value);
  };
  return (
    <div className="cd-game">
      <Board key={String(hidden)} {...props} hidden={hidden} />
      <div className="cd-segment">
        <button type="button" aria-pressed={!hidden} onClick={() => choose(false)}>{tx('全部朝上', 'Face up')}</button>
        <button type="button" aria-pressed={hidden} onClick={() => choose(true)}>{tx('盖牌记忆', 'Face down')}</button>
      </div>
    </div>
  );
}
