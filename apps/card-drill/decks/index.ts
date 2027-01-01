import { bopomofo } from './bopomofo';
import { hiragana, katakana } from './kana';
import { spanish } from './spanish';
import type { Deck, VerbForm } from './types';

/** Every deck the app offers. Add new ones here. */
export const decks: Deck[] = [hiragana, katakana, bopomofo, spanish];

/** A card flattened to the two faces being drilled. */
export interface Item {
  id: string;
  deck: string;
  group: string;
  row: string;
  front: string;
  back: string;
  frontLang: string;
  backLang: string;
  /** Items with the same key have the same reading and never share a question or a board. */
  sound: string;
  lookalikes: Set<string>;
  form?: VerbForm;
}

function flatten(deck: Deck): Item[] {
  const [front, back] = deck.faces;
  return deck.cards.map((card) => {
    const symbol = card.text[front.key];
    return {
      id: card.id,
      deck: deck.id,
      group: `${deck.id}/${card.group}`,
      row: card.row,
      front: symbol,
      back: card.text[back.key],
      frontLang: front.lang,
      backLang: back.lang,
      sound: card.sound ?? card.text[back.key].split(' (')[0],
      lookalikes: new Set(deck.lookalikes.filter((s) => s.includes(symbol)).flat()),
      form: card.form,
    };
  });
}

export const allItems: Item[] = decks.flatMap(flatten);

export const itemsIn = (groups: string[]) => allItems.filter((i) => groups.includes(i.group));

export interface WordItem {
  text: string;
  meaning: string;
  items: Item[];
}

/** Cuts a word into the deck's symbols, longest first (しゃ is one card, not two). */
function spell(text: string, items: Item[]): Item[] | undefined {
  const out: Item[] = [];
  for (let at = 0; at < text.length; ) {
    const fits = items.filter((i) => text.startsWith(i.front, at));
    if (!fits.length) return undefined;
    const longest = fits.reduce((a, b) => (b.front.length > a.front.length ? b : a));
    out.push(longest);
    at += longest.front.length;
  }
  return out;
}

const allWords: WordItem[] = decks.flatMap((deck) =>
  (deck.words ?? []).flatMap(({ text, meaning }) => {
    const items = spell(text, allItems.filter((i) => i.deck === deck.id));
    return items ? [{ text, meaning, items }] : [];
  }),
);

/** Words written only with cards of `pool`. */
export function wordsIn(pool: Item[]): WordItem[] {
  const ids = new Set(pool.map((i) => i.id));
  return allWords.filter((w) => w.items.every((i) => ids.has(i.id)));
}
