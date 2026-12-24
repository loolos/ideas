import * as alley from './alley';
import * as song from './song';

/** Picture ids used by the lives; ids starting with "e-" belong to endings. */
export const SCENES = {
  exam: song.Exam,
  notice: song.Notice,
  march: song.March,
  market: song.Market,
  gate: song.Gate,
  ledger: song.Ledger,
  poem: song.Poem,
  fivedays: song.FiveDays,
  accuse: song.Accuse,
  edict: song.Edict,
  'e-stele': song.Stele,
  'e-purple': song.Purple,
  'e-farewell': song.Farewell,
  'e-boat': song.Boat,
  'e-school': song.School,
  feast: alley.Feast,
  tolet: alley.ToLet,
  customer: alley.Customer,
  camp: alley.Camp,
  papers: alley.Papers,
  alley: alley.Alley,
  order: alley.Order,
  letter: alley.Letter,
  beggar: alley.Beggar,
  dragon: alley.Dragon,
  'e-window': alley.WindowLit,
  'e-wall': alley.Wall,
  'e-wand': alley.Wand,
  'e-court': alley.Court,
  'e-harbour': alley.Harbour,
};

export type SceneId = keyof typeof SCENES;
