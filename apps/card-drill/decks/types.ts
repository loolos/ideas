/** One side of a card, e.g. the kana or its reading. */
export interface Face {
  key: string;
  label: string;
  /** BCP 47 tag; picks the right font and tells screen readers how to read it. */
  lang: string;
}

/** Where a conjugated form belongs. */
export interface VerbForm {
  verb: string;
  tense: string;
  /** 0–5: yo, tú, él, nosotros, vosotros, ellos. */
  person: number;
  /** Stem and ending, or the whole form when it cannot be cut. */
  pieces: string[];
  irregular: boolean;
}

export interface Card {
  /** Never change it: progress is saved under this id. */
  id: string;
  group: string;
  /** Cards of one row sound related, so they make good wrong answers. */
  row: string;
  /** Text per face key. "o (wo)" means: reads o, sometimes written wo. */
  text: Record<string, string>;
  /** Cards with the same key never meet on a board. Left out: the second face. */
  sound?: string;
  form?: VerbForm;
}

/** A word written with the deck's symbols, for games that read several in a row. */
export interface Word {
  text: string;
  meaning: string;
}

/**
 * A set of cards. To add one, write a file like `bopomofo.ts` and list it in `index.ts`;
 * the games need no change. Cards are learned in the order they are listed. A group needs
 * at least 10 cards with different readings to fill the boards.
 */
export interface Deck {
  id: string;
  name: string;
  /** The games drill the first two faces against each other. */
  faces: [Face, Face, ...Face[]];
  groups: { id: string; name: string }[];
  cards: Card[];
  /** Strings of symbols that are easy to mix up; used first as wrong answers. */
  lookalikes: string[][];
  words?: Word[];
  /**
   * Conjugated verbs: long texts, so they cannot be mixed with other decks, and only the
   * games with room for them are offered. Every card needs a `form`.
   */
  verbs?: boolean;
}
