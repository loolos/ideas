// Level data. A level is a list of events placed along the road (y grows forward);
// each one is a row of gates, an enemy squad, or the boss at the end.

export type Effect =
  | { kind: 'inf' | 'arc'; op: '+' | 'x' | '-'; n: number }
  | { kind: 'arrow'; n: number };

export interface LevelEvent {
  y: number;
  gates?: Array<{ x: number; w: number; fx: Effect }>;
  /** wide: a line squad stretched across the road, that many units wide. hp: hits per soldier. */
  squad?: { x: number; n: number; banner?: boolean; hp?: number; wide?: number };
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
    '最后打倒黄巾渠帅就赢了。',
  ],
  start: { inf: 5, arc: 3 },
  recruitEvery: 3.5,
  recruitCount: 3,
  bannerBonus: 3,
  stars: [10, 20],
  events: [
    pair(220, inf('+', 4), arc('+', 2)),
    { y: 430, squad: { x: 180, n: 5 } },
    pair(640, arc('+', 3), inf('+', 5)),
    { y: 860, squad: { x: 180, n: 14, wide: 300 } },
    pair(1080, arrow, inf('x', 2)),
    { y: 1300, squad: { x: 180, n: 8, banner: true } },
    pair(1520, inf('-', 5), arc('x', 2)),
    { y: 1720, squad: { x: 90, n: 10 } },
    { y: 1760, squad: { x: 280, n: 8, banner: true } },
    pair(1980, inf('+', 8), arrow),
    { y: 2180, squad: { x: 180, n: 20, wide: 300 } },
    pair(2400, inf('+', 10), arc('+', 4)),
    { y: 2620, squad: { x: 180, n: 10, banner: true } },
    { y: 2780, boss: { x: 180, hp: 20 } },
  ],
};
