// Level data. A level is a list of events placed along the road (y grows forward);
// each one is a row of gates, an enemy squad, or the boss at the end.

export type Effect =
  | { kind: 'inf' | 'arc'; op: '+' | 'x' | '-'; n: number }
  | { kind: 'arrow'; n: number };

export interface LevelEvent {
  y: number;
  gates?: Array<{ x: number; w: number; fx: Effect }>;
  squad?: { x: number; n: number; banner?: boolean; level?: number };
  boss?: { x: number; hp: number };
}

export interface Level {
  name: string;
  year: string;
  intro: string[];
  start: { inf: number; arc: number };
  /** Seconds for an untouched banner squad to fill its charge once. */
  bannerSeconds: number;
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
    '看到举着大旗的敌阵要赶紧冲进去：旗下的蓄势条涨满，敌人就补兵变强，只放箭压不住。砍倒旗手还能收编降兵。',
    '最后打倒黄巾渠帅就赢了。',
  ],
  start: { inf: 8, arc: 4 },
  bannerSeconds: 6,
  bannerBonus: 4,
  stars: [20, 35],
  events: [
    pair(260, inf('+', 5), arc('+', 3)),
    { y: 520, squad: { x: 180, n: 6 } },
    pair(760, arc('+', 4), inf('+', 6)),
    { y: 1000, squad: { x: 110, n: 8 } },
    { y: 1060, squad: { x: 270, n: 6 } },
    pair(1280, arrow, inf('x', 2)),
    { y: 1560, squad: { x: 180, n: 10, banner: true } },
    pair(1840, inf('-', 6), arc('x', 2)),
    { y: 2080, squad: { x: 90, n: 10 } },
    { y: 2120, squad: { x: 280, n: 10, banner: true } },
    pair(2400, inf('+', 10), arrow),
    { y: 2650, squad: { x: 180, n: 14 } },
    pair(2880, inf('+', 12), arc('+', 5)),
    { y: 3150, squad: { x: 180, n: 14, banner: true, level: 2 } },
    { y: 3330, boss: { x: 180, hp: 30 } },
  ],
};
