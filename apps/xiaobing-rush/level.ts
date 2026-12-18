// Level data. A level is a list of events placed along the road (y grows forward);
// each one is a row of gates, an enemy squad, or the boss at the end.

export type Effect =
  | { kind: 'inf' | 'arc'; op: '+' | 'x' | '-'; n: number }
  | { kind: 'arrow'; n: number };

export interface LevelEvent {
  y: number;
  gates?: Array<{ x: number; w: number; fx: Effect }>;
  /** wide: a line squad stretched across the road, that many units wide. hp: hits per soldier. */
  /** cav: a troop of riders that charge you when you come close. */
  squad?: { x: number; n: number; banner?: boolean; hp?: number; wide?: number; cav?: boolean };
  boss?: { x: number; hp: number };
}

export interface Level {
  name: string;
  year: string;
  intro: string[];
  start: { inf: number; arc: number };
  /** A banner squad's flag calls up recruitCount soldiers every recruitEvery seconds. */
  recruitEvery: number;
  recruitCount: number;
  /** Spearmen you get for cutting down a banner bearer. */
  bannerBonus: number;
  /** Soldiers left for 2 and 3 stars. */
  stars: [number, number];
  events: LevelEvent[];
}

const inf = (op: '+' | 'x' | '-', n: number): Effect => ({ kind: 'inf', op, n });
const arc = (op: '+' | 'x' | '-', n: number): Effect => ({ kind: 'arc', op, n });
const arrow: Effect = { kind: 'arrow', n: 1 };

/** Two gates side by side, with a gap in the middle you can slip through. */
const pair = (y: number, left: Effect, right: Effect): LevelEvent => ({
  y,
  gates: [
    { x: 95, w: 120, fx: left },
    { x: 265, w: 120, fx: right },
  ],
});

export const LEVEL: Level = {
  name: '黄巾之乱',
  year: '中平元年（184）',
  intro: [
    '阿牛刚进曹营就被塞了一杆枪，跟着一队新兵去剿黄巾。',
    '点屏幕或按住拖动，队伍就往那儿走，前后左右都行。穿过蓝色的门加人，红色的门扣人。弓兵会自己放箭，步兵撞上敌人就拼命。',
    '举着黄旗的敌阵会不停招兵，人越来越多。要趁早冲进去砍倒旗手：步兵在敌阵里厮杀时它招不了兵，旗手一倒还能收编降兵。',
    '躲开的敌人不会消失，会从背后追上来，专砍后排的弓兵。横着排开的敌阵绕不过去，只能硬冲。',
    '路边的敌骑兵身边有一圈红色虚线，你一进圈它们就冲过来，比你跑得快，每个要挨三下才倒。趁它们冲到前先放箭，再让前排步兵顶住。',
    '最后打倒黄巾渠帅就赢了。',
  ],
  start: { inf: 5, arc: 3 },
  recruitEvery: 3.5,
  recruitCount: 3,
  bannerBonus: 3,
  stars: [20, 35],
  events: [
    pair(200, inf('+', 4), arc('+', 3)),
    { y: 420, squad: { x: 130, n: 6 } },
    { y: 470, squad: { x: 260, n: 4 } },
    pair(620, arc('+', 4), inf('+', 6)),
    { y: 820, squad: { x: 180, n: 16, wide: 300 } },
    { y: 980, squad: { x: 60, n: 4, cav: true } },
    pair(1120, arrow, inf('x', 2)),
    { y: 1320, squad: { x: 180, n: 14, banner: true } },
    { y: 1380, squad: { x: 300, n: 10, hp: 2 } },
    pair(1560, inf('-', 5), arc('+', 3)),
    { y: 1740, squad: { x: 80, n: 16, hp: 2 } },
    { y: 1780, squad: { x: 280, n: 14, banner: true } },
    { y: 1900, squad: { x: 180, n: 6, cav: true } },
    pair(2080, inf('+', 10), arc('+', 3)),
    { y: 2260, squad: { x: 180, n: 36, wide: 300 } },
    pair(2460, inf('+', 12), arc('+', 3)),
    { y: 2620, squad: { x: 300, n: 6, cav: true } },
    { y: 2700, squad: { x: 150, n: 18, banner: true, hp: 2 } },
    { y: 2860, boss: { x: 180, hp: 25 } },
  ],
};
