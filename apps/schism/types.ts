/** Ids of the branches on the tree (see branches.ts). */
export type BranchId =
  | 'judaism'
  | 'islam'
  | 'trunk'
  | 'arian'
  | 'east'
  | 'oriental'
  | 'orthodox'
  | 'waldensian'
  | 'hussite'
  | 'lutheran'
  | 'reformed'
  | 'anabaptist'
  | 'anglican'
  | 'nonconformist'
  | 'methodist';

/** What a region on the map is coloured with: a branch, or a non-branch state. */
export type Fill = BranchId | 'none' | 'rome' | 'avignon';

/** 原话 = a documented quote; 大意 = a faithful paraphrase of a source. */
export type Tag = 'quote' | 'gist' | 'legend' | 'disputed';

export type ChapterKind = 'split' | 'movement' | 'interlude' | 'mixed';

export interface Card {
  title: string;
  text: string;
  tag?: Tag;
}

export interface Side {
  id: string;
  name: string;
  /** One line on who they are. */
  who: string;
  /** CSS colour; use col() from chapters/util.ts for a branch colour. */
  color: string;
}

export interface Speech {
  name: string;
  /** Title at that moment, e.g. 亚历山大主教. */
  title: string;
  city: string;
  side: string;
  text: string;
  /** Everyday-language retelling, shown under a hard quote. */
  plain?: string;
  tag: Tag;
}

export interface Claim {
  text: string;
  /** Everyday-language retelling of the claim. */
  plain?: string;
  side: string;
  why: string;
}

export interface VoteOption {
  label: string;
  /** Branch the player moves to; null keeps them where they are. */
  branch: BranchId | null;
  /** What became of people who made this choice, told to the player. */
  fate: string;
}

export interface Prediction {
  region: string;
  question: string;
  hint: string;
  options: string[];
  answer: number;
  explain: string;
}

export type MapDiff = Partial<Record<string, Fill>>;

export interface Chapter {
  id: string;
  no: number;
  vol: number;
  kind: ChapterKind;
  title: string;
  years: string;
  place: string;
  intro: string[];
  background: Card[];
  sides: Side[];
  speeches: Speech[];
  claims: Claim[];
  vote: {
    question: string;
    /** What most people actually did, shown at the reveal. */
    history: string;
    /** The vote moves the player only if they are on one of these branches. */
    from: BranchId[];
    options: VoteOption[];
  };
  predictions: Prediction[];
  reveal: string[];
  /** Branches that appear on the tree at this chapter. */
  newBranches: BranchId[];
  gossip: Card[];
  /** Applied when the chapter opens (what changed since the last chapter). */
  mapStart?: MapDiff;
  /** Applied at the reveal. */
  mapEnd: MapDiff;
  /** Shown only during this chapter's reveal (e.g. which pope a kingdom backed). */
  overlay?: MapDiff;
  /** Cities to frame on the map. */
  focus: string[];
  /** Show the China inset. */
  china?: boolean;
  /** Cities to pin at the reveal. */
  revealPins?: string[];
}
