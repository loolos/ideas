import type { ComponentType } from 'react';

/** Numeric stats of one run, keyed by StatDef.key. */
export type Stats = Record<string, number>;

export interface StatDef {
  key: string;
  label: string;
  max: number;
  /** Hidden stats are tracked but never shown to the player. */
  hidden?: boolean;
  /** Set false to leave a visible stat out of the top bar (its changes are still shown). */
  bar?: boolean;
  /** Which end of the bar is bad, for colouring. */
  bad?: 'high' | 'low';
}

export interface EventOption {
  label: string;
  /** What the character does in the novel. */
  canon?: boolean;
  /** Text shown after the choice. */
  result: string;
  effects?: Stats;
  /** A flag remembered for later branches and endings. */
  flag?: string;
}

export interface EventCard {
  id: string;
  title: string;
  /** Where it happens in the novel, e.g. "第二十七回". */
  chapter: string;
  text: string;
  options: EventOption[];
  /** Skip the character's mini game after this event (used for the last one). */
  noMini?: boolean;
  /** Marks an event whose mini game is different, e.g. a draw from the rumour bag. */
  special?: string;
}

export type EndingSource = '程高本' | '判词·脂批' | '原著' | '架空';

export interface Ending {
  id: string;
  title: string;
  source: EndingSource;
  /** Chapters or the basis of the guess, shown under the title. */
  basis: string;
  text: string;
  /** A short closing verse in the style of the 判词. */
  verse: string;
}

export interface RunState {
  charId: string;
  turn: number;
  stats: Stats;
  flags: string[];
  phase: 'event' | 'result' | 'mini' | 'ending';
  /** Index of the option chosen this turn. */
  choice?: number;
  /** Changes from the last step, shown to the player. */
  lastDelta?: Stats;
  lastNote?: string;
  endingId?: string;
}

export interface MiniProps {
  run: RunState;
  /** The event of this turn, for mini games that change on special events. */
  event: EventCard;
  /** Called once with the stat changes the mini game produced. */
  onDone: (effects: Stats, note: string) => void;
}

export interface CharacterDef {
  id: string;
  name: string;
  /** Short epithet shown on the cabinet. */
  epithet: string;
  mechanic: string;
  /** How to play, two or three sentences. */
  howTo: string;
  stats: StatDef[];
  initial: Stats;
  events: EventCard[];
  endings: Ending[];
  Mini: ComponentType<MiniProps>;
  /** Drift applied at the end of every turn. */
  perTurn?: Stats;
  /** An optional hint shown before an event, e.g. about a hidden stat. */
  whisper?: (run: RunState) => string | null;
  /** Returns an ending id to end the run early, or null. */
  earlyEnd?: (run: RunState) => string | null;
  resolveEnding: (run: RunState) => string;
}
