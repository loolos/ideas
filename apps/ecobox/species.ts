/** Species parameters. Units: cells, ticks, and "energy" (1 = one full cell of grass). */
import { tx } from '../../shared/i18n';

export type Animal = 'rabbit' | 'deer' | 'fox' | 'wolf' | 'hawk';
export type Sp = Animal | 'mushroom';
export type Kind = 'grass' | Sp;

export interface AnimalDef {
  /** Energy cap. */
  maxE: number;
  /** Energy burnt per tick while walking. */
  meta: number;
  walk: number;
  sprint: number;
  vision: number;
  /** Grass eaten per tick (herbivores). */
  bite: number;
  /** Energy a predator gets for eating one. */
  gain: number;
  /** Detritus left by a dead body. */
  body: number;
  adult: number;
  maxAge: number;
  litter: [number, number];
  /** Seasons (0 spring .. 3 winter) in which it breeds. */
  breedSeasons: number[];
  breedAt: number;
  breedCost: number;
  cooldown: number;
  /** Prey, most wanted first (predators). */
  prey: Animal[];
}

export const SEASON_TICKS = 600;
export const YEAR = SEASON_TICKS * 4;

export const ANIMALS: Record<Animal, AnimalDef> = {
  rabbit: {
    maxE: 4,
    meta: 0.0032,
    walk: 0.07,
    sprint: 0.2,
    vision: 5,
    bite: 0.05,
    gain: 3,
    body: 1.2,
    adult: 600,
    maxAge: YEAR * 4,
    litter: [2, 3],
    breedSeasons: [0, 1, 2],
    breedAt: 3,
    breedCost: 1.4,
    cooldown: 600,
    prey: [],
  },
  deer: {
    maxE: 14,
    meta: 0.011,
    walk: 0.06,
    sprint: 0.19,
    vision: 7,
    bite: 0.08,
    gain: 12,
    body: 4,
    adult: YEAR,
    maxAge: YEAR * 10,
    litter: [1, 1],
    breedSeasons: [0],
    breedAt: 10,
    breedCost: 4,
    cooldown: YEAR - 200,
    prey: [],
  },
  fox: {
    maxE: 9,
    meta: 0.0062,
    walk: 0.08,
    sprint: 0.25,
    vision: 8,
    bite: 0,
    gain: 4,
    body: 1.6,
    adult: SEASON_TICKS * 3,
    maxAge: YEAR * 6,
    litter: [1, 3],
    breedSeasons: [0],
    breedAt: 6,
    breedCost: 2.5,
    cooldown: YEAR - 200,
    prey: ['rabbit'],
  },
  wolf: {
    maxE: 22,
    meta: 0.012,
    walk: 0.08,
    sprint: 0.23,
    vision: 10,
    bite: 0,
    gain: 6,
    body: 3,
    adult: YEAR,
    maxAge: YEAR * 10,
    litter: [1, 3],
    breedSeasons: [0],
    breedAt: 18,
    breedCost: 5,
    cooldown: YEAR - 200,
    prey: ['deer', 'rabbit'],
  },
  hawk: {
    maxE: 6,
    meta: 0.0045,
    walk: 0.12,
    sprint: 0.32,
    vision: 12,
    bite: 0,
    gain: 2,
    body: 0.8,
    adult: YEAR,
    maxAge: YEAR * 8,
    litter: [1, 2],
    breedSeasons: [0],
    breedAt: 4.5,
    breedCost: 1.5,
    cooldown: YEAR - 200,
    prey: ['rabbit'],
  },
};

export const COST: Record<Kind, number> = {
  grass: 2,
  rabbit: 5,
  deer: 10,
  fox: 12,
  wolf: 20,
  hawk: 15,
  mushroom: 3,
};

export const NAME: Record<Kind, string> = {
  grass: tx('草', 'Grass'),
  rabbit: tx('兔', 'Rabbit'),
  deer: tx('鹿', 'Deer'),
  fox: tx('狐', 'Fox'),
  wolf: tx('狼', 'Wolf'),
  hawk: tx('鹰', 'Hawk'),
  mushroom: tx('蘑菇', 'Mushroom'),
};

/** Line and swatch colours, also used by the chart. */
export const COLOR: Record<Kind, string> = {
  grass: '#4caf50',
  rabbit: '#c9a27a',
  deer: '#a0662f',
  fox: '#f07a24',
  wolf: '#7d8794',
  hawk: '#5b3a8c',
  mushroom: '#d8433b',
};

export const KINDS: Kind[] = ['grass', 'rabbit', 'deer', 'fox', 'wolf', 'hawk', 'mushroom'];
export const SPECIES: Sp[] = ['rabbit', 'deer', 'fox', 'wolf', 'hawk', 'mushroom'];
