import { tx } from '../../../shared/i18n';
import { allItems, type Item } from '../decks';
import { useEngine, type GameProps } from '../engine';
import type { Dir, Outcome } from '../mastery';
import { shuffle } from '../picker';
import { BUTTONS, Figure, isGift, SiegeEngine, SiegeField, type Enemy, type Kind, type Wave } from './Siege';

/** A stem (row 0) or an ending (row 1) of the card it belongs to. */
interface Piece extends Item {
  card: Item;
  slot: 0 | 1;
}

const ROW = BUTTONS / 2;
/** Height of an enemy: the figure and two lines of text. */
const TALL = 76;

const cut = (card: Item): Piece[] =>
  card.form!.pieces.map((front, i) => {
    const slot = i === 0 ? 0 : 1;
    return { ...card, card, slot, front, sound: `${slot} ${front}` };
  });

/** "they had (preterite)" in its two parts. */
const english = (card: Item) => {
  const at = card.back.indexOf(' (');
  return { text: card.back.slice(0, at), tense: card.back.slice(at + 2, -1) };
};

/** Pieces easy to mix up with `piece`, best first. */
function traps(piece: Piece, pool: Item[], taken: Set<string>, count: number): Piece[] {
  const form = piece.card.form!;
  const near = (p: Piece) => {
    const f = p.card.form!;
    const other = piece.slot === 0
      ? [f.verb === form.verb, f.tense === form.tense]
      : [f.verb === form.verb && (f.tense === form.tense || f.person === form.person), f.person === form.person];
    return (other[0] ? 2 : 0) + (other[1] ? 1 : 0);
  };
  const out: Piece[] = [];
  const used = new Set([...taken, piece.sound]);
  // A short list of chosen cards may have too few pieces; then the whole deck helps out.
  for (const from of [pool, allItems.filter((i) => i.form)]) {
    const list = shuffle(from.flatMap(cut).filter((p) => p.slot === piece.slot));
    for (const p of list.sort((a, b) => near(b) - near(a))) {
      if (out.length >= count) return out;
      if (used.has(p.sound)) continue;
      used.add(p.sound);
      out.push(p);
    }
  }
  return out;
}

/** Enemies carry English; the player builds the Spanish form from a stem and an ending. */
export class VerbSiegeEngine extends SiegeEngine {
  protected get room() {
    // Enough for the height of an enemy, also on a short screen: 346px is everything but the way down.
    return Math.max(0.28, Math.min(0.5, (TALL + 4) / (innerHeight - 346)));
  }

  protected get pace() {
    return 0.7;
  }

  protected begin() {
    const pieces = cut(this.picker.next(this.dir)!);
    // Two rows of buttons: stems above, endings below.
    const [stem, ending] = pieces;
    const end = ending ?? cut(allItems.find((i) => i.form && i.form.pieces.length > 1)!)[1];
    const row = (p: Piece) => shuffle([p, ...traps(p, this.props.around, new Set(), ROW - 1)]);
    this.buttons = [...row(stem), ...row(end)];
    this.add('soldier', pieces);
    this.wait = 2.5;
  }

  protected widthOf(signs: Item[]) {
    const { text, tense } = english(signs[0]);
    // The second line holds the tense and, once it is there, the stem.
    const stem = signs.length > 1 ? signs[0].front.length * 8.6 + 22 : 0;
    return Math.max(92, text.length * 8.6 + 20, tense.length * 6.8 + stem + 20);
  }

  protected glimpse() {
    return 3;
  }

  /** A soldier brings its stem along: only the ending is missing. */
  protected given(kind: Kind, signs: Item[]) {
    return kind === 'soldier' ? signs.length - 1 : 0;
  }

  protected offer(item: Item, needed: Set<string>) {
    const piece = item as Piece;
    const free = () =>
      this.buttons.flatMap((b, i) => ((b as Piece).slot !== piece.slot || needed.has(b.sound) ? [] : [i]));
    const put = (p: Piece) => {
      const spots = free();
      if (spots.length) this.buttons[spots[Math.floor(Math.random() * spots.length)]] = p;
    };
    if (!this.buttons.some((b) => b.sound === piece.sound)) put(piece);
    const trap = this.trap(piece);
    if (trap) put(trap);
  }

  protected trap(item: Item): Piece | undefined {
    const taken = new Set([...this.needed(), ...this.buttons.map((b) => b.sound)]);
    return traps(item as Piece, this.props.around, taken, 1)[0];
  }

  protected wave(wanted: Kind): Wave | undefined {
    const needed = [...this.needed()];
    // One more card needs at most one button in each row.
    if ([0, 1].some((row) => needed.filter((s) => s.startsWith(String(row))).length >= ROW)) return undefined;
    const cards = this.enemies.map((e) => (e.signs[0] as Piece).card);
    const card = this.picker.next(this.dir, new Set(cards.map((c) => c.sound)), cards);
    if (!card) return undefined;
    let kind = wanted;
    if (kind === 'squad' || kind === 'word') kind = card.form!.irregular ? 'word' : 'squad';
    const { text, tense } = english(card);
    return { kind, signs: cut(card), word: { text: card.front, meaning: `${text} (${tense})`, items: [] } };
  }

  protected outcome(e: Enemy): Outcome | undefined {
    // Only the whole form counts, and only when every piece was right at once.
    if (e.spoiled || e.done < e.signs.length - 1) return undefined;
    return e.kind === 'ghost' || e.given > 0 ? 'half' : 'right';
  }

  protected soften(e: Enemy) {
    e.done = e.given = e.signs.length - 1;
    e.hurt = false;
    e.kind = 'soldier';
    e.visible = Infinity;
  }

  protected hit(item: Item, dir: Dir, fx: string, outcome?: Outcome) {
    super.hit((item as Piece).card, dir, fx, outcome);
  }

  protected miss(item: Item, dir: Dir, learn?: boolean) {
    super.miss((item as Piece).card, dir, learn);
  }
}

export function VerbSiegeHelp() {
  const rows: [Kind, string][] = [
    ['soldier', tx('小兵：词干已有，只点词尾', 'Soldier: the stem is there, tap the ending')],
    ['squad', tx('头目：先点词干，再点词尾', 'Captain: tap the stem, then the ending')],
    ['word', tx('大将：不规则变位', 'General: an irregular form')],
    ['ghost', tx('幽灵：英文 3 秒后藏起来', 'Ghost: its English hides after 3 s')],
    ['time', tx('加 15 秒，一局最长 3 分钟', '15 s more, up to 3 minutes a round')],
    ['slow', tx('敌人减速 8 秒', 'Enemies slow down for 8 s')],
    ['clear', tx('清掉全部敌人', 'Clears all enemies')],
    ['weaken', tx('敌人都只差词尾', 'Every enemy only lacks its ending')],
  ];
  return (
    <details className="cd-range cd-help">
      <summary>{tx('敌人和增益', 'Enemies and gifts')}</summary>
      <ul>
        {rows.map(([kind, text]) => <li key={kind}><Figure kind={kind} />{text}</li>)}
      </ul>
      <p>{tx('灰色的太高，还打不到；开始能打最下面 2 个，慢慢加到 4 个，增益随时能打。es、sé 这样的短词只点一下。打到一半也能改打别的，点它的词干就行。', 'Grey ones are still too high: you can hit the lowest 2, later up to 4, and gifts at any time. Short forms such as es or sé take one tap. Tap the stem of another enemy to switch to it at any time.')}</p>
    </details>
  );
}

export function VerbSiege(props: GameProps) {
  // Building a form only works from English to Spanish.
  const g = useEngine(() => new VerbSiegeEngine({ ...props, dir: 'b' }));
  return (
    <SiegeField
      g={g}
      height={TALL}
      signs={(e) => {
        const { text, tense } = english(e.signs[0]);
        const hidden = e.visible <= 0 && !isGift(e.kind);
        return (
          <>
            <span lang="en">{hidden ? '?' : text}</span>
            <small>
              {e.done > 0 ? <b lang="es">{e.signs.slice(0, e.done).map((s) => s.front).join('')}__</b> : !hidden && <span lang="en">{tense}</span>}
              {e.done > 0 && !hidden && <span lang="en"> {tense}</span>}
            </small>
          </>
        );
      }}
      button={(b) => <span lang="es">{(b as Piece).slot === 1 ? `-${b.front}` : b.front}</span>}
    />
  );
}
