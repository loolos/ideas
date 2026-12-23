// Level data. A level is a list of events placed along the road (y grows forward);
// each one is a row of gates, an enemy squad, or the boss at the end.

export type Effect =
  | { kind: 'inf' | 'arc'; op: '+' | 'x' | '-'; n: number }
  | { kind: 'arrow'; n: number }
  /** Fire arrows for the rest of the level: a couple per volley set the ground alight. */
  | { kind: 'fire' }
  /** A battering ram rolls in front of the army: it shields those behind it and smashes the city gate. */
  | { kind: 'ram' };

export interface LevelEvent {
  y: number;
  gates?: Array<{ x: number; w: number; fx: Effect }>;
  /** wide: a line squad stretched across the road, that many units wide. hp: hits per soldier. */
  /** cav: a troop of riders that charge you when you come close. */
  /** bow: enemy archers at the roadside that rain arrows on you after a red warning circle. */
  squad?: { x: number; n: number; banner?: boolean; hp?: number; wide?: number; cav?: boolean; bow?: boolean };
  /** Burning ground from x0 to x1, h deep: burns for on seconds, dies down for off, starting phase seconds in. */
  fire?: { x0: number; x1: number; h: number; on: number; off: number; phase?: number };
  /** kind rider: a mounted boss who charges back and forth instead of walking and sweeping. */
  /** kind gate: a city wall across the road with a gate in the middle; break the gate to win. */
  /** kind depot: a great granary to burn; once time (seconds in view) runs out, ever bigger relief waves arrive. */
  boss?: { x: number; hp: number; name: string; kind?: 'guard' | 'rider' | 'gate' | 'depot'; time?: number };
  /** A granary at the roadside: burn it (spearmen set it alight, fire burns it) and bonus prisoners join you. */
  granary?: { x: number; hp: number; bonus: number };
}

export interface Level {
  name: string;
  /** Darker ground for night battles. */
  night?: boolean;
  year: string;
  /** One or two sentences of story, shown before the battle. */
  story: string;
  /** What wins the level and what to watch out for; always visible before the battle. */
  goal: string;
  /** Full rules of what is new here, folded away in the briefing and on the pause card. */
  rules: string[];
  /** Result card title on a win, and a hint shown after a defeat. */
  winTitle: string;
  tip: string;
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
const fire: Effect = { kind: 'fire' };
const ram: Effect = { kind: 'ram' };

/** Two gates side by side across the whole road: you must take one of them. Pair
 * two good gates or two bad ones, so the pick is a real trade-off. */
const pair = (y: number, left: Effect, right: Effect): LevelEvent => ({
  y,
  gates: [
    { x: 90, w: 180, fx: left },
    { x: 270, w: 180, fx: right },
  ],
});

const HUANGJIN: Level = {
  name: '黄巾之乱',
  year: '中平元年（184）',
  winTitle: '渠帅授首！',
  tip: '黄旗敌阵会一直招兵，要早点冲进去砍倒旗手；躲开的敌人会从背后追上来。',
  story: '阿牛刚进曹营就被塞了一杆枪，跟着一队新兵去剿黄巾。',
  goal: '打倒黄巾渠帅。他铠甲厚，箭射不动，要留够步兵围上去砍。',
  rules: [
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
    { y: 2890, boss: { x: 180, hp: 45, name: '黄巾渠帅' } },
  ],
};

const PUYANG: Level = {
  name: '濮阳夜战',
  year: '兴平元年（194）',
  winTitle: '骑将败走！',
  tip: '红圈是敌人的箭雨，看见就挪开；火快烧起来时地面会闪红。并州骑将冲完会勒马喘气，那时围上去砍。',
  night: true,
  story: '曹操趁夜偷袭濮阳，城里的田氏答应开东门做内应。阿牛跟着前军摸黑进了城，身后的城门却烧了起来。',
  goal: '打倒并州骑将。他冲锋时躲开，停下喘气时围上去砍。',
  rules: [
    '城墙边和箭楼上站着敌弓兵。他们放箭前，你脚下会先亮一个红圈，赶紧挪开，或者冲过去先把弓兵砍了。',
    '城里到处着火，有的地方火烧一阵灭一阵，踩进火里每过一会儿就掉一次血，敌人也一样。看准火灭的空当再过。',
    '路上有「火箭」门：拿到以后你的箭带火，落地烧出一小片火，专烧挤成一团的敌阵。',
    '吕布的并州骑兵从城里杀出来了，领头的骑将盯上了阿牛这一队。他会瞄准你冲锋，一路撞穿队伍，冲完要勒马喘口气，只有这时才砍得动他。冲锋前躲开，他停下就围上去。',
  ],
  start: { inf: 6, arc: 3 },
  recruitEvery: 3.5,
  recruitCount: 3,
  bannerBonus: 3,
  stars: [15, 30],
  events: [
    pair(200, inf('+', 5), arc('+', 4)),
    { y: 340, squad: { x: 120, n: 5 } },
    { y: 380, squad: { x: 250, n: 5 } },
    { y: 520, squad: { x: 40, n: 3, bow: true } },
    pair(640, arc('+', 4), inf('+', 6)),
    { y: 780, fire: { x0: 0, x1: 190, h: 80, on: 4, off: 3 } },
    { y: 800, squad: { x: 270, n: 6 } },
    { y: 960, squad: { x: 120, n: 6 } },
    { y: 1000, squad: { x: 320, n: 4, bow: true } },
    pair(1120, fire, inf('x', 2)),
    { y: 1260, squad: { x: 40, n: 3, bow: true } },
    { y: 1300, squad: { x: 200, n: 14, banner: true } },
    { y: 1440, fire: { x0: 170, x1: 360, h: 80, on: 3, off: 3 } },
    pair(1680, inf('-', 4), arc('-', 2)),
    { y: 1800, squad: { x: 110, n: 7 } },
    { y: 1830, squad: { x: 260, n: 7 } },
    { y: 1940, squad: { x: 300, n: 4, cav: true } },
    pair(2060, inf('+', 10), arc('+', 4)),
    { y: 2200, squad: { x: 180, n: 24, wide: 300 } },
    { y: 2270, squad: { x: 180, n: 4, bow: true } },
    { y: 2400, fire: { x0: 110, x1: 250, h: 70, on: 3, off: 2.5 } },
    pair(2500, arrow, inf('+', 8)),
    { y: 2620, squad: { x: 150, n: 16, banner: true, hp: 2 } },
    { y: 2700, squad: { x: 320, n: 5, bow: true } },
    { y: 2900, boss: { x: 180, hp: 40, name: '并州骑将', kind: 'rider' } },
  ],
};

const XIAPI: Level = {
  name: '下邳攻城',
  year: '建安三年（198）',
  winTitle: '城门已破！',
  tip: '墙头弓兵会一直放箭，红圈里的人会死。冲车能挡箭，撞门也最狠，躲在冲车后面一起冲到城门下。',
  story: '吕布退守下邳，曹操把城围了起来。阿牛这回跟着攻城的队伍，一路打到城下。',
  goal: '砍破城门。墙头会不停放箭，冲车能挡箭、撞门也最狠。',
  rules: [
    '关底是一道城墙，挡着过不去。城门上有血条，步兵贴着城门砍，撞开城门就赢。',
    '墙头站着一排敌弓兵，会不停往下放箭雨，看见红圈就挪开。你的弓兵能射墙头，射死一个少一个，可步兵够不着他们。',
    '守军每隔一阵就从城门边冲出一队，城门越破，冲出来的人越多。',
    '路上有「冲车」门：拿到后队伍前面多一辆冲车。它撞门最狠，还能替身后的人挨箭，挨多了会被打烂。',
  ],
  start: { inf: 6, arc: 3 },
  recruitEvery: 3.5,
  recruitCount: 3,
  bannerBonus: 3,
  stars: [15, 30],
  events: [
    pair(200, inf('+', 5), arc('+', 4)),
    { y: 340, squad: { x: 110, n: 6 } },
    { y: 380, squad: { x: 260, n: 6 } },
    pair(560, arc('+', 4), inf('+', 6)),
    { y: 700, squad: { x: 320, n: 4, bow: true } },
    { y: 760, squad: { x: 150, n: 6 } },
    { y: 900, squad: { x: 240, n: 12, banner: true } },
    pair(1080, inf('x', 2), arrow),
    { y: 1220, squad: { x: 300, n: 4, cav: true } },
    { y: 1300, squad: { x: 100, n: 5 } },
    { y: 1340, squad: { x: 40, n: 3, bow: true } },
    pair(1480, ram, inf('+', 10)),
    { y: 1620, squad: { x: 180, n: 24, wide: 300 } },
    { y: 1760, squad: { x: 120, n: 7 } },
    { y: 1790, squad: { x: 270, n: 7 } },
    pair(1920, inf('-', 4), arc('-', 2)),
    { y: 2040, squad: { x: 320, n: 4, bow: true } },
    { y: 2100, squad: { x: 150, n: 16, banner: true, hp: 2 } },
    pair(2260, arc('+', 5), inf('x', 2)),
    { y: 2380, squad: { x: 60, n: 5, cav: true } },
    { y: 2450, squad: { x: 180, n: 28, wide: 300, hp: 2 } },
    pair(2600, ram, inf('+', 12)),
    { y: 2720, squad: { x: 110, n: 6 } },
    { y: 2740, squad: { x: 260, n: 6 } },
    { y: 2900, boss: { x: 180, hp: 50, name: '下邳城门', kind: 'gate' } },
    { y: 2918, squad: { x: 55, n: 3, bow: true } },
    { y: 2918, squad: { x: 305, n: 3, bow: true } },
  ],
};

const WUCHAO: Level = {
  name: '火烧乌巢',
  year: '建安五年（200）',
  winTitle: '乌巢火起！',
  tip: '路边的粮仓烧掉能收编降兵：步兵贴上去点火，拿了「火箭」门弓兵也能远远点着。关底的大粮仓要赶在援兵到之前烧掉，援兵一到就一波比一波多。',
  night: true,
  story: '官渡相持，曹军快断粮了。许攸来投，说袁绍的粮草全囤在乌巢。曹操亲率五千步骑，打着袁军旗号连夜奔袭，阿牛也在其中。',
  goal: '烧光乌巢大粮仓。要赶在倒数结束、援兵杀到之前。',
  rules: [
    '路边散着一座座粮仓。步兵贴上去就能点火，烧掉一座，看粮的兵就投降跟你走。',
    '拿到「火箭」门以后，弓兵会远远朝粮仓放火箭，落地烧起一片火。',
    '最后是乌巢大粮仓。它一出现，屏幕上方就开始倒数，袁绍的援兵正赶过来。守将淳于琼会不断派兵杀出来，要赶在倒数结束前把粮仓烧光。倒数一完，袁军援兵就从背后一波接一波杀到，一波比一波多。',
  ],
  start: { inf: 6, arc: 3 },
  recruitEvery: 3.5,
  recruitCount: 3,
  bannerBonus: 3,
  stars: [15, 30],
  events: [
    pair(200, inf('+', 5), arc('+', 4)),
    { y: 330, granary: { x: 60, hp: 6, bonus: 3 } },
    { y: 360, squad: { x: 250, n: 6 } },
    { y: 520, squad: { x: 130, n: 7 } },
    pair(640, fire, inf('x', 2)),
    { y: 760, granary: { x: 300, hp: 8, bonus: 3 } },
    { y: 800, squad: { x: 120, n: 12, banner: true } },
    { y: 900, squad: { x: 40, n: 3, bow: true } },
    pair(1060, arc('+', 5), inf('+', 8)),
    { y: 1180, squad: { x: 180, n: 22, wide: 300 } },
    { y: 1300, granary: { x: 70, hp: 8, bonus: 3 } },
    { y: 1320, granary: { x: 290, hp: 8, bonus: 3 } },
    { y: 1360, squad: { x: 180, n: 5, cav: true } },
    pair(1540, inf('+', 6), arc('+', 3)),
    { y: 1660, squad: { x: 110, n: 9, hp: 2 } },
    { y: 1690, squad: { x: 260, n: 9, hp: 2 } },
    { y: 1820, squad: { x: 320, n: 4, bow: true } },
    pair(1950, fire, arrow),
    { y: 2080, squad: { x: 150, n: 16, banner: true, hp: 2 } },
    { y: 2200, granary: { x: 300, hp: 10, bonus: 4 } },
    { y: 2320, squad: { x: 180, n: 26, wide: 300, hp: 2 } },
    pair(2460, inf('-', 6), arc('-', 3)),
    { y: 2580, squad: { x: 60, n: 5, cav: true } },
    { y: 2640, squad: { x: 260, n: 12, hp: 2 } },
    { y: 2900, boss: { x: 180, hp: 160, name: '乌巢大粮仓', kind: 'depot', time: 22 } },
  ],
};

export const LEVELS: Level[] = [HUANGJIN, PUYANG, XIAPI, WUCHAO];
