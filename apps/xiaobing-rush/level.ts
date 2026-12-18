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

/** Two gates side by side across the whole road: you must take one of them. Pair
 * two good gates or two bad ones, so the pick is a real trade-off. */
const pair = (y: number, left: Effect, right: Effect): LevelEvent => ({
  y,
  gates: [
    { x: 90, w: 180, fx: left },
    { x: 270, w: 180, fx: right },
  ],
});

export const LEVEL: Level = {
  name: '黄巾之乱',
  year: '中平元年（184）',
  intro: [
    '阿牛刚进曹营就被塞了一杆枪，跟着一队新兵去剿黄巾。',
    '点屏幕或按住拖动，队伍就往那儿走，前后左右都行。每排门必须二选一：蓝门两扇都加人，挑更划算的；红门两扇都扣人，挑损失小的。弓兵会自己放箭；步兵撞上敌人就拼命，每个步兵能挨两下，弓兵一碰就倒。',
    '举着黄旗的敌阵会不停招兵，人越来越多。要趁早冲进去砍倒旗手：步兵在敌阵里厮杀时它招不了兵，旗手一倒还能收编降兵。',
    '躲开的敌人不会消失，会从背后追上来，专砍后排的弓兵。横着排开的敌阵绕不过去，只能硬冲。',
    '路边的敌骑兵身边有一圈红色虚线，你一进圈它们就冲过来，比你跑得快，每个要挨三下才倒。趁它们冲到前先放箭，再让前排步兵顶住。',
    '最后打倒黄巾渠帅就赢了。他铠甲厚，箭几乎射不动；他会走过来抡刀，身边一圈的人都要挨一下，还会不时召来亲兵。要靠一大群步兵围上去砍。',
  ],
  start: { inf: 6, arc: 3 },
  recruitEvery: 3.5,
  recruitCount: 3,
  bannerBonus: 3,
  stars: [15, 30],
  events: [
    pair(200, inf('+', 6), arc('+', 4)),
    { y: 330, squad: { x: 120, n: 4 } },
    { y: 380, squad: { x: 250, n: 4 } },
    { y: 500, squad: { x: 180, n: 5 } },
    pair(620, arc('+', 5), inf('+', 8)),
    { y: 750, squad: { x: 90, n: 5 } },
    { y: 790, squad: { x: 270, n: 5 } },
    { y: 900, squad: { x: 180, n: 16, wide: 300 } },
    { y: 1000, squad: { x: 60, n: 4, cav: true } },
    { y: 1060, squad: { x: 230, n: 6 } },
    pair(1160, arrow, inf('x', 2)),
    { y: 1270, squad: { x: 100, n: 6 } },
    { y: 1320, squad: { x: 220, n: 12, banner: true } },
    { y: 1440, squad: { x: 280, n: 6 } },
    pair(1560, inf('-', 4), arc('-', 2)),
    { y: 1650, squad: { x: 120, n: 6 } },
    { y: 1690, squad: { x: 260, n: 6 } },
    { y: 1780, squad: { x: 80, n: 12, hp: 2 } },
    { y: 1820, squad: { x: 280, n: 12, banner: true } },
    { y: 1940, squad: { x: 180, n: 5, cav: true } },
    pair(2060, inf('+', 12), arc('+', 5)),
    { y: 2150, squad: { x: 120, n: 7 } },
    { y: 2170, squad: { x: 260, n: 7 } },
    { y: 2270, squad: { x: 180, n: 30, wide: 300 } },
    pair(2380, inf('-', 5), arc('-', 3)),
    { y: 2450, squad: { x: 100, n: 6 } },
    { y: 2480, squad: { x: 260, n: 6 } },
    pair(2570, inf('x', 2), arc('+', 6)),
    { y: 2660, squad: { x: 300, n: 5, cav: true } },
    { y: 2730, squad: { x: 150, n: 16, banner: true, hp: 2 } },
    { y: 2890, boss: { x: 180, hp: 45 } },
  ],
};
