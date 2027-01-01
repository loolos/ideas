import { bopomofo } from './bopomofo';
import { hiragana, katakana } from './kana';
import type { Deck } from './types';

/** Every deck the app offers. Add new ones here. */
export const decks: Deck[] = [hiragana, katakana, bopomofo];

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
      sound: card.text[back.key].split(' (')[0],
      lookalikes: new Set(deck.lookalikes.filter((s) => s.includes(symbol)).flat()),
    };
  });
}

export const allItems: Item[] = decks.flatMap(flatten);

export const itemsIn = (groups: string[]) => allItems.filter((i) => groups.includes(i.group));
