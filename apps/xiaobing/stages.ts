// Battle stages. Each map is 7 columns × 8 rows; the player starts near the bottom.
// Legend: . plain, f forest, h hill, r rock (blocked), w water (blocked), b bridge, v village.

export type Kind = 'spear' | 'bow' | 'horse' | 'general';

export interface Foe {
  kind: Kind;
  x: number;
  y: number;
}

export interface Stage {
  name: string;
  intro: string;
  map: string[];
  start: { x: number; y: number };
  foes: Foe[];
  /** Enemy stat bonus in percent, so later stages hit harder. */
  power: number;
}

export const STAGES: Stage[] = [
  {
    name: '初阵',
    intro: '两名黄巾小卒拦路。先熟悉一下：点亮着的格子移动，靠近后按「攻击」。',
    map: [
      '.......',
      '..f....',
      '.......',
      '...h...',
      '.f.....',
      '.......',
      '....f..',
      '.......',
    ],
    start: { x: 3, y: 7 },
    foes: [
      { kind: 'spear', x: 2, y: 0 },
      { kind: 'spear', x: 5, y: 1 },
    ],
    power: 0,
  },
  {
    name: '林间伏兵',
    intro: '树林里藏着弓手。站在树林、山丘上能少受伤害。',
    map: [
      '.ff..f.',
      '.f...ff',
      '...h...',
      'f......',
      '..f.f..',
      '.......',
      'ff...f.',
      '.......',
    ],
    start: { x: 3, y: 7 },
    foes: [
      { kind: 'bow', x: 5, y: 0 },
      { kind: 'spear', x: 1, y: 1 },
      { kind: 'spear', x: 4, y: 2 },
    ],
    power: 5,
  },
  {
    name: '断桥',
    intro: '河上只有一座桥。弓手隔河放箭，别在对岸发呆。',
    map: [
      '..f..h.',
      '.......',
      'f..h...',
      'wwwbwww',
      'wwwbwww',
      '.......',
      '.f...v.',
      '.......',
    ],
    start: { x: 1, y: 7 },
    foes: [
      { kind: 'bow', x: 1, y: 2 },
      { kind: 'bow', x: 5, y: 2 },
      { kind: 'spear', x: 3, y: 1 },
    ],
    power: 10,
  },
  {
    name: '骑兵来袭',
    intro: '骑兵跑得快。守在村子里能回血，按「防御」挡住冲锋。',
    map: [
      '.......',
      '.......',
      '..h....',
      '.......',
      '.r...r.',
      '.......',
      '...v...',
      '.f...f.',
    ],
    start: { x: 3, y: 7 },
    foes: [
      { kind: 'horse', x: 0, y: 0 },
      { kind: 'horse', x: 6, y: 0 },
      { kind: 'spear', x: 3, y: 0 },
    ],
    power: 0,
  },
  {
    name: '山道',
    intro: '狭窄的山道，一次只放一个敌人过来。',
    map: [
      'r..f..r',
      'r.....r',
      'rr.h.rr',
      'rr...rr',
      'r..r..r',
      '.......',
      '.h...h.',
      '..v....',
    ],
    start: { x: 3, y: 7 },
    foes: [
      { kind: 'bow', x: 2, y: 0 },
      { kind: 'bow', x: 4, y: 0 },
      { kind: 'spear', x: 3, y: 1 },
      { kind: 'spear', x: 2, y: 3 },
    ],
    power: 15,
  },
  {
    name: '斩将',
    intro: '敌将亲自上阵。打倒他就能扬名立万。',
    map: [
      '.h.v.h.',
      '.......',
      'f..r..f',
      '.......',
      '..w.w..',
      '.f...f.',
      '.......',
      '...v...',
    ],
    start: { x: 3, y: 7 },
    foes: [
      { kind: 'general', x: 3, y: 0 },
      { kind: 'spear', x: 2, y: 1 },
      { kind: 'bow', x: 0, y: 0 },
      { kind: 'horse', x: 6, y: 1 },
    ],
    power: 10,
  },
];
