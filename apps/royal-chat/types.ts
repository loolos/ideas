/** Dynasty keys; each has a colour in royal.css and a label in people.ts. */
export type Dynasty =
  | 'plantagenet'
  | 'lancaster'
  | 'york'
  | 'tudor'
  | 'stuart'
  | 'valois'
  | 'trastamara'
  | 'habsburg'
  | 'bourbon'
  | 'bonaparte'
  | 'noble';

export type Sex = 'm' | 'f';

/** What the hand-drawn avatar shows. Every field is optional. */
export interface Look {
  /** Hair colour, CSS. */
  hair?: string;
  hairStyle?: 'short' | 'long' | 'bob' | 'curly' | 'bald' | 'page';
  beard?: 'full' | 'short' | 'goatee' | 'stubble';
  /** The Habsburg jaw and lip. 1 = visible, 2 = extreme. */
  jaw?: 1 | 2;
  hat?:
    | 'crown'
    | 'cap'
    | 'gable'
    | 'french'
    | 'veil'
    | 'wimple'
    | 'hennin'
    | 'coif'
    | 'tall'
    | 'helmet'
    | 'mourning'
    | 'bicorne';
  collar?: 'ruff' | 'fur' | 'armor' | 'plain' | 'square';
  /** Clothing colour, CSS. */
  coat?: string;
  /** Small extras that make the person recognisable. */
  extra?: Array<'pearls' | 'b-pendant' | 'scar' | 'pale' | 'young' | 'old' | 'wide' | 'hunch' | 'dazed' | 'child' | 'baby' | 'halo' | 'stern' | 'smirk' | 'tear'>;
}

export interface Person {
  id: string;
  /** Chinese name as shown in chat. */
  name: string;
  /** Original name. */
  orig: string;
  sex: Sex;
  dynasty: Dynasty;
  born: number;
  died: number;
  /** Reign(s) or main title, free text. */
  reign?: string;
  /** Nickname or epithet. */
  epithet?: string;
  /** One or two sentences. */
  bio: string;
  father?: string;
  mother?: string;
  spouses?: string[];
  look: Look;
}

/** English text for a person; the original name is in Person.orig. */
export interface PersonEn {
  /** Short name as used in chat, e.g. "Henry VIII". */
  name: string;
  reign?: string;
  epithet?: string;
  bio: string;
}

/**
 * Tags on chat lines. Untagged speech is dramatised chat (演绎) that only voices
 * documented attitudes.
 */
export type Tag = '史实' | '原话' | '传说' | '争议';

export interface Note {
  tag?: Tag;
  /** Text shown when the tag is tapped. */
  note?: string;
}

export type Msg =
  | { k: 'date'; text: string; en?: { text?: string } }
  /** `to`: who this line is said to; shown as a tappable "@name" chip before the text. */
  | ({ k: 'say'; who: string; text: string; to?: string; en?: { text?: string; note?: string } } & Note)
  | ({ k: 'sys'; text: string; en?: { text?: string; note?: string } } & Note)
  | ({ k: 'join'; who: string; why?: string; en?: { why?: string; note?: string } } & Note)
  | ({ k: 'leave'; who: string; why?: string; en?: { why?: string; note?: string } } & Note)
  | ({ k: 'owner'; who: string; en?: { note?: string } } & Note)
  | { k: 'rename'; name: string; en?: { name?: string } }
  /** `who` takes the name they hold from date `at` (YYYY-MM-DD) on; see names.ts. */
  | { k: 'nick'; who: string; at: string }
  /** A fun fact or bit of court gossip, shown as its own card. */
  | ({ k: 'gossip'; text: string; en?: { text?: string; note?: string } } & Note)
  /** Strikes `who`'s latest earlier line: it shows as recalled, tap to read. */
  | { k: 'recall'; who: string; why: string; en?: { why?: string } }
  | ChoiceMsg
  | QuizMsg
  | SpeakMsg
  | ForwardMsg
  | DowryMsg;

/** The player speaks for a character: pick one of three lines; one is what they really said. */
export interface SpeakMsg {
  k: 'speak';
  who: string;
  to?: string;
  /** The situation, shown as a card before the options. */
  prompt: string;
  options: Array<{ text: string; real?: boolean; en?: { text?: string } }>;
  /** Where the real line comes from. */
  note: string;
  en?: { prompt?: string; note?: string };
}

/** A letter is posted; the player decides where it really went. */
export interface ForwardMsg {
  k: 'forward';
  /** Who posts the letter in the chat. */
  from: string;
  letter: { title: string; text: string };
  prompt: string;
  options: Array<{ name: string; who?: string; correct?: boolean; en?: { name?: string } }>;
  /** What really happened to the letter, shown after any pick. */
  history: string;
  en?: { prompt?: string; history?: string; letter?: { title?: string; text?: string } };
}

/** A red envelope with a dowry or a wedding gift; opening it shows lands changing hands. */
export interface DowryMsg {
  k: 'dowry';
  from: string;
  title: string;
  items: Array<{ name: string; from?: Dynasty; to?: Dynasty; detail?: string; en?: { name?: string; detail?: string } }>;
  note: string;
  /** Who took the envelope, and why it went to them. */
  taker: string;
  takerWhy: string;
  en?: { title?: string; note?: string; takerWhy?: string };
}

/** The crown choice: pick the next group owner. */
export interface ChoiceMsg {
  k: 'choice';
  prompt: string;
  options: Array<{
    who: string;
    /** Why this person could claim the crown. */
    claim: string;
    /** True for what really happened. */
    fact?: boolean;
    /** For alternatives: a short, grounded what-if. */
    whatIf?: string;
    en?: { claim?: string; whatIf?: string };
  }>;
  /** Shown after any pick: what happened and why. */
  history: string;
  en?: { prompt?: string; history?: string };
}

/** A question to the player, asked by a member with @. */
export interface QuizMsg {
  k: 'quiz';
  asker: string;
  prompt: string;
  options: Array<{ text: string; correct?: boolean; en?: { text?: string } }>;
  /** The asker's reply after the pick, explaining the answer. */
  explain: string;
  en?: { prompt?: string; explain?: string };
}

export interface Chapter {
  id: string;
  /** Number in the full design (volumes 1-5, chapters 1-15). */
  no: number;
  volume: string;
  title: string;
  years: string;
  /** Group name at the start. */
  group: string;
  owner: string;
  members: string[];
  /** One line for the chat list. */
  blurb: string;
  en?: { volume?: string; title?: string; group?: string; blurb?: string };
  msgs: Msg[];
}
