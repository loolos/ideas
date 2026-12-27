import type { SceneId } from './art/scenes';

/** Hidden leanings of one run, keyed by a short name. Never shown to the player. */
export type Stats = Record<string, number>;

/** What the choices so far add up to. */
export interface Tally {
  stats: Stats;
  /** Every flag and memo left so far. */
  flags: string[];
}

/** Holds when earlier choices left all of `when` and none of `not` (flags or memos). */
export interface Condition {
  when?: string[];
  not?: string[];
}

/** A sentence that depends on earlier choices. */
export interface Echo extends Condition {
  text: string;
}

/** Other words for an option after certain choices. The effects stay the same. */
export interface OptionWording extends Condition {
  label?: string;
  result?: string;
}

export interface Option {
  label: string;
  /** What happens next, shown after the choice. */
  result: string;
  effects?: Stats;
  /** Remembered for later echoes and for the ending. */
  flag?: string;
  /** Remembered for later wording only. An ending's `when` must never read it: the search for new endings leaves memos out to stay fast. */
  memo?: string;
  /** The first that applies replaces the label or the result, e.g. when the person does not own what the option needs. */
  instead?: OptionWording[];
  /** Replaces the question's fact, e.g. when a real person did just this. */
  fact?: string;
}

export interface Question {
  title: string;
  /** Shown in the top line, e.g. "1074 年春". */
  year: string;
  /** Country and city, with today's country if it changed. Only for people who move around; leave out when the place is the same all along. */
  place?: string;
  age: number;
  scene: SceneId;
  /** At most ~80 characters, only what the person knows at the time. */
  text: string;
  /** The first that applies replaces `text`. */
  instead?: Echo[];
  /** Added after the text; at most two are shown, the first in the list win. */
  echoes?: Echo[];
  options: [Option, Option, Option];
  /** The true event or the novel's setting behind the question, at most 50 characters. */
  fact: string;
}

export interface Ending {
  id: string;
  title: string;
  scene: SceneId;
  text: string;
  instead?: Echo[];
  echoes?: Echo[];
  /** Direction to look in, shown for unseen endings once two are found. */
  hint: string;
  /** The first ending in the list whose test passes is the one reached; the last always passes. */
  when: (t: Tally) => boolean;
}

export interface Life {
  id: string;
  name: string;
  /** Who and when, one short line. */
  role: string;
  era: string;
  /** One or two sentences before the first question. */
  intro: string;
  theme: 'song' | 'alley' | 'nile' | 'empire' | 'deterrence' | 'macondo' | 'mansion' | 'pirate' | 'rome' | 'wall' | 'levant' | 'mordor' | 'mexica' | 'press' | 'wildfire' | 'granada' | 'starport';
  cover: SceneId;
  /** Heading of the fact box. */
  factLabel: string;
  /** Shown on the intro page: what is real and what is made up. */
  note: string;
  questions: Question[];
  endings: Ending[];
}

/** A saved run: the choices are everything, the rest is worked out from them. */
export interface Run {
  choices: number[];
  /** True while the result of the last choice is on screen. */
  reading: boolean;
}
