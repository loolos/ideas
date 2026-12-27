// Level data. A level is a list of events placed along the road (y grows forward);
// each one is a row of gates, an enemy squad, or the boss at the end.
import { tx } from '../../shared/i18n';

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
  /** Mud from x0 to x1, h deep: the army wades through it, slower the bigger it is. */
  mud?: { x0: number; x1: number; h: number };
  /** The way out: the army centre crossing this line wins a level without a boss. */
  finish?: boolean;
}

export interface Level {
  name: string;
  /** Darker ground for night battles. */
  night?: boolean;
  /** A retreat: a wall of fire follows along the bottom of the screen, burning stragglers. */
  blaze?: boolean;
  /** Camera speed for this level, if not the usual. */
  speed?: number;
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
  name: tx('黄巾之乱', 'Yellow Turban Revolt'),
  year: tx('中平元年（184）', '184 AD'),
  winTitle: tx('渠帅授首！', 'The chief is dead!'),
  tip: tx('黄旗敌阵会一直招兵，要早点冲进去砍倒旗手；躲开的敌人会从背后追上来。', 'Yellow-banner squads keep recruiting: charge in early and cut down the bearer. Enemies you dodge come back from behind.'),
  story: tx('阿牛刚进曹营就被塞了一杆枪，跟着一队新兵去剿黄巾。', 'Fresh in Cao Cao’s camp, Niu is handed a spear and marched off with other recruits against the Yellow Turbans.'),
  goal: tx('打倒黄巾渠帅。他铠甲厚，箭射不动，要留够步兵围上去砍。', 'Defeat the Yellow Turban chief. Arrows bounce off his thick armour, so keep enough infantry to surround him.'),
  rules: [
    tx('点屏幕或按住拖动，队伍就往那儿走，前后左右都行。每排门必须二选一：蓝门两扇都加人，挑更划算的；红门两扇都扣人，挑损失小的。弓兵会自己放箭；步兵撞上敌人就拼命，每个步兵能挨两下，弓兵一碰就倒。', 'Tap or hold and drag, and the squad goes there, in any direction. Each row of gates makes you choose one of two: blue gates both add soldiers, so take the better deal; red gates both take some away, so take the smaller loss. Archers shoot on their own. Infantry fight whatever they run into and survive two hits; archers fall at a touch.'),
    tx('举着黄旗的敌阵会不停招兵，人越来越多。要趁早冲进去砍倒旗手：步兵在敌阵里厮杀时它招不了兵，旗手一倒还能收编降兵。', 'Squads with a yellow banner keep recruiting and grow. Charge in early and cut down the bearer: they can’t recruit while your infantry is fighting among them, and when the bearer falls you take in the survivors.'),
    tx('躲开的敌人不会消失，会从背后追上来，专砍后排的弓兵。横着排开的敌阵绕不过去，只能硬冲。', 'Enemies you dodge don’t vanish. They come up from behind and go for the archers at the back. Squads stretched across the road can’t be avoided, only charged.'),
    tx('路边的敌骑兵身边有一圈红色虚线，你一进圈它们就冲过来，比你跑得快，每个要挨三下才倒。趁它们冲到前先放箭，再让前排步兵顶住。', 'Enemy riders by the road stand in a dashed red circle. Step inside and they charge, faster than you can run, and each takes three hits. Shoot them on the way in, then hold them with your front infantry.'),
    tx('最后打倒黄巾渠帅就赢了。他铠甲厚，箭几乎射不动；他会走过来抡刀，身边一圈的人都要挨一下，还会不时召来亲兵。要靠一大群步兵围上去砍。', 'Beat the Yellow Turban chief to win. Arrows hardly scratch his armour. He walks up and swings his blade, hitting everyone around him, and now and then calls his guards. You need a big crowd of infantry around him.'),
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
    { y: 2890, boss: { x: 180, hp: 45, name: tx('黄巾渠帅', 'Yellow Turban chief') } },
  ],
};

const PUYANG: Level = {
  name: tx('濮阳夜战', 'Night Raid on Puyang'),
  year: tx('兴平元年（194）', '194 AD'),
  winTitle: tx('骑将败走！', 'The rider captain flees!'),
  tip: tx('红圈是敌人的箭雨，看见就挪开；火快烧起来时地面会闪红。并州骑将冲完会勒马喘气，那时围上去砍。', 'Red circles are enemy volleys: move away. The ground flickers before it burns. The rider captain stops for breath after a charge: strike then.'),
  night: true,
  story: tx('曹操趁夜偷袭濮阳，城里的田氏答应开东门做内应。阿牛跟着前军摸黑进了城，身后的城门却烧了起来。', 'Cao Cao raids Puyang by night; the Tian family inside has promised to open the east gate. Niu slips in with the vanguard, and behind him the gate goes up in flames.'),
  goal: tx('打倒并州骑将。他冲锋时躲开，停下喘气时围上去砍。', 'Defeat the Bingzhou rider captain. Dodge his charges, and strike when he stops for breath.'),
  rules: [
    tx('城墙边和箭楼上站着敌弓兵。他们放箭前，你脚下会先亮一个红圈，赶紧挪开，或者冲过去先把弓兵砍了。', 'Enemy archers stand by the walls and on towers. Before they shoot, a red circle lights up under your feet: move away at once, or rush over and cut them down.'),
    tx('城里到处着火，有的地方火烧一阵灭一阵，踩进火里每过一会儿就掉一次血，敌人也一样。看准火灭的空当再过。', 'Fires burn all over the city, and some flare and die in turns. Standing in fire keeps costing you health, and the enemy too. Cross when the flames are down.'),
    tx('路上有「火箭」门：拿到以后你的箭带火，落地烧出一小片火，专烧挤成一团的敌阵。', 'There are “Fire arrows” gates: your arrows then burn and start small fires where they land, perfect against packed squads.'),
    tx('吕布的并州骑兵从城里杀出来了，领头的骑将盯上了阿牛这一队。他会瞄准你冲锋，一路撞穿队伍，冲完要勒马喘口气，只有这时才砍得动他。冲锋前躲开，他停下就围上去。', 'Lü Bu’s Bingzhou riders burst out of the city, and their captain has picked out Niu’s squad. He aims, charges right through your lines, and then has to stop for breath, the only time he can be hurt. Dodge the charge, then surround him.'),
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
    { y: 2900, boss: { x: 180, hp: 40, name: tx('并州骑将', 'Bingzhou rider captain'), kind: 'rider' } },
  ],
};

const XIAPI: Level = {
  name: tx('下邳攻城', 'Siege of Xiapi'),
  year: tx('建安三年（198）', '198 AD'),
  winTitle: tx('城门已破！', 'The gate is down!'),
  tip: tx('墙头弓兵会一直放箭，红圈里的人会死。冲车能挡箭，撞门也最狠，躲在冲车后面一起冲到城门下。', 'Archers on the wall never stop: anyone in a red circle dies. A ram blocks arrows and hits the gate hardest, so advance behind it.'),
  story: tx('吕布退守下邳，曹操把城围了起来。阿牛这回跟着攻城的队伍，一路打到城下。', 'Lü Bu has fallen back to Xiapi and Cao Cao surrounds the city. This time Niu marches with the siege troops, right up to the wall.'),
  goal: tx('砍破城门。墙头会不停放箭，冲车能挡箭、撞门也最狠。', 'Break down the gate. Arrows keep falling from the wall; a ram blocks them and hits the gate hardest.'),
  rules: [
    tx('关底是一道城墙，挡着过不去。城门上有血条，步兵贴着城门砍，撞开城门就赢。', 'At the end a city wall bars the way. The gate has a health bar: press your infantry against it until it breaks, and you win.'),
    tx('墙头站着一排敌弓兵，会不停往下放箭雨，看见红圈就挪开。你的弓兵能射墙头，射死一个少一个，可步兵够不着他们。', 'A row of archers on the wall keeps raining arrows, so leave the red circles. Your archers can hit the wall and thin them out; your infantry can’t reach them.'),
    tx('守军每隔一阵就从城门边冲出一队，城门越破，冲出来的人越多。', 'Every so often defenders rush out beside the gate, and the more it is damaged, the more of them come.'),
    tx('路上有「冲车」门：拿到后队伍前面多一辆冲车。它撞门最狠，还能替身后的人挨箭，挨多了会被打烂。', 'There are “Ram” gates: a ram joins the front of your squad. It hits the gate hardest and takes arrows for the men behind it, until it breaks.'),
  ],
  start: { inf: 6, arc: 3 },
  recruitEvery: 3.5,
  recruitCount: 3,
  bannerBonus: 3,
  stars: [18, 35],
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
    pair(1920, inf('+', 4), arc('+', 2)),
    { y: 2040, squad: { x: 110, n: 7 } },
    { y: 2070, squad: { x: 260, n: 7 } },
    { y: 2180, squad: { x: 30, n: 4, bow: true } },
    { y: 2200, squad: { x: 330, n: 4, bow: true } },
    { y: 2320, squad: { x: 180, n: 14, banner: true } },
    pair(2480, ram, arrow),
    { y: 2600, squad: { x: 300, n: 5, cav: true } },
    { y: 2660, squad: { x: 90, n: 8, hp: 2 } },
    { y: 2800, squad: { x: 180, n: 30, wide: 300, hp: 2 } },
    pair(2960, inf('-', 5), arc('-', 3)),
    { y: 3080, squad: { x: 60, n: 5, cav: true } },
    { y: 3140, squad: { x: 250, n: 9, hp: 2 } },
    { y: 3220, squad: { x: 320, n: 4, bow: true } },
    pair(3320, inf('-', 4), arc('-', 2)),
    { y: 3440, squad: { x: 320, n: 4, bow: true } },
    { y: 3500, squad: { x: 150, n: 16, banner: true, hp: 2 } },
    pair(3660, arc('+', 5), inf('x', 2)),
    { y: 3780, squad: { x: 60, n: 5, cav: true } },
    { y: 3850, squad: { x: 180, n: 28, wide: 300, hp: 2 } },
    pair(4000, ram, inf('+', 12)),
    { y: 4120, squad: { x: 110, n: 6 } },
    { y: 4140, squad: { x: 260, n: 6 } },
    { y: 4300, boss: { x: 180, hp: 70, name: tx('下邳城门', 'Xiapi gate'), kind: 'gate' } },
    { y: 4318, squad: { x: 55, n: 3, bow: true } },
    { y: 4318, squad: { x: 305, n: 3, bow: true } },
  ],
};

const WUCHAO: Level = {
  name: tx('火烧乌巢', 'Burning of Wuchao'),
  year: tx('建安五年（200）', '200 AD'),
  winTitle: tx('乌巢火起！', 'Wuchao is burning!'),
  tip: tx('路边的粮仓烧掉能收编降兵：步兵贴上去点火，拿了「火箭」门弓兵也能远远点着。关底的大粮仓要赶在援兵到之前烧掉，援兵一到就一波比一波多。', 'Burn roadside granaries to take in their guards: touch them with infantry, or shoot them with fire arrows. Burn the great depot before relief arrives, wave after growing wave.'),
  night: true,
  story: tx('官渡相持，曹军快断粮了。许攸来投，说袁绍的粮草全囤在乌巢。曹操亲率五千步骑，打着袁军旗号连夜奔袭，阿牛也在其中。', 'At Guandu both armies are stuck and Cao Cao’s food is running out. Xu You defects with a secret: all of Yuan Shao’s grain is at Wuchao. Cao Cao leads five thousand men there overnight under Yuan’s own banners, and Niu is among them.'),
  goal: tx('烧光乌巢大粮仓。要赶在倒数结束、援兵杀到之前。', 'Burn down the great depot at Wuchao before the countdown ends and relief arrives.'),
  rules: [
    tx('路边散着一座座粮仓。步兵贴上去就能点火，烧掉一座，看粮的兵就投降跟你走。', 'Granaries stand along the road. Infantry set them on fire by touching them, and when one burns down its guards surrender and join you.'),
    tx('拿到「火箭」门以后，弓兵会远远朝粮仓放火箭，落地烧起一片火。', 'After a “Fire arrows” gate, your archers shoot at granaries from afar and set the ground alight.'),
    tx('最后是乌巢大粮仓。它一出现，屏幕上方就开始倒数，袁绍的援兵正赶过来。守将淳于琼会不断派兵杀出来，要赶在倒数结束前把粮仓烧光。倒数一完，袁军援兵就从背后一波接一波杀到，一波比一波多。', 'At the end stands the great depot of Wuchao. When it appears, a countdown starts at the top of the screen: Yuan Shao’s relief is on its way. The commander, Chunyu Qiong, keeps sending men out. Burn the depot before time runs out, or relief troops strike from behind, each wave bigger than the last.'),
  ],
  start: { inf: 6, arc: 3 },
  recruitEvery: 3.5,
  recruitCount: 3,
  bannerBonus: 3,
  stars: [18, 35],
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
    pair(1950, inf('+', 4), arc('+', 2)),
    { y: 2060, granary: { x: 60, hp: 8, bonus: 3 } },
    { y: 2090, squad: { x: 250, n: 8 } },
    { y: 2220, squad: { x: 320, n: 4, bow: true } },
    { y: 2340, squad: { x: 130, n: 14, banner: true } },
    pair(2500, inf('x', 2), arrow),
    { y: 2620, squad: { x: 300, n: 5, cav: true } },
    { y: 2700, granary: { x: 300, hp: 10, bonus: 4 } },
    { y: 2720, squad: { x: 90, n: 9, hp: 2 } },
    { y: 2860, squad: { x: 180, n: 30, wide: 300, hp: 2 } },
    pair(3000, inf('-', 6), arc('-', 3)),
    { y: 3120, squad: { x: 40, n: 3, bow: true } },
    { y: 3140, squad: { x: 320, n: 3, bow: true } },
    { y: 3240, squad: { x: 60, n: 5, cav: true } },
    pair(3350, fire, arrow),
    { y: 3480, squad: { x: 150, n: 16, banner: true, hp: 2 } },
    { y: 3600, granary: { x: 300, hp: 10, bonus: 4 } },
    { y: 3720, squad: { x: 180, n: 26, wide: 300, hp: 2 } },
    pair(3860, inf('-', 6), arc('-', 3)),
    { y: 3980, squad: { x: 60, n: 5, cav: true } },
    { y: 4040, squad: { x: 260, n: 12, hp: 2 } },
    { y: 4300, boss: { x: 180, hp: 200, name: tx('乌巢大粮仓', 'Great depot of Wuchao'), kind: 'depot', time: 22 } },
  ],
};

const CHIBI: Level = {
  name: tx('赤壁败退', 'Retreat from Red Cliffs'),
  year: tx('建安十三年（208）', '208 AD'),
  winTitle: tx('逃出华容道！', 'Out of Huarong!'),
  tip: tx('别落在屏幕最下面，后面的火会烧到掉队的人。泥沼里人越多走得越慢，能绕就绕，绕不开就快点穿过去。', 'Don’t fall to the bottom of the screen: the fire behind burns stragglers. In mud, the bigger the army the slower it goes: go round if you can, and cross fast if you can’t.'),
  blaze: true,
  speed: 49,
  story: tx('赤壁一把大火，曹军的战船全烧了。曹操带着残兵从华容道往回逃，阿牛也在里面。背后火光冲天，前面的路全是烂泥。', 'At Red Cliffs fire has burned Cao Cao’s whole fleet. He flees back through Huarong with what is left of his army, and Niu is among them. Behind them the sky is on fire; ahead the road is all mud.'),
  goal: tx('逃到终点就赢，剩下的人越多星越多。', 'Reach the end of the road to win. The more soldiers are left, the more stars.'),
  rules: [
    tx('屏幕最下面是追着烧过来的大火，落在那里的人每过一会儿就会被烧死。', 'Fire follows along the bottom of the screen. Anyone left down there burns.'),
    tx('路上有泥沼。队伍走进泥里会变慢，人越多越慢，掉在后面的人就会被火吞掉。所以这一关人多不一定好。', 'Mud slows the army down, and the bigger the army the slower it goes, so men fall back into the fire. Here a big army is not always better.'),
    tx('孙刘联军在路上设了伏兵，弓兵和骑兵都有。', 'Sun Quan’s and Liu Bei’s men lie in wait along the road, archers and riders among them.'),
    tx('这一关没有敌将，逃到终点就赢。', 'There is no enemy commander here: reach the end and you win.'),
  ],
  start: { inf: 6, arc: 3 },
  recruitEvery: 3.5,
  recruitCount: 3,
  bannerBonus: 3,
  stars: [15, 30],
  events: [
    pair(200, inf('+', 6), arc('+', 4)),
    { y: 330, squad: { x: 110, n: 6 } },
    { y: 360, squad: { x: 260, n: 6 } },
    { y: 480, mud: { x0: 0, x1: 220, h: 120 } },
    pair(700, inf('x', 2), arc('+', 5)),
    { y: 820, squad: { x: 320, n: 4, bow: true } },
    { y: 860, mud: { x0: 0, x1: 360, h: 90 } },
    { y: 1040, squad: { x: 180, n: 10, hp: 2 } },
    { y: 1120, squad: { x: 60, n: 5, cav: true } },
    pair(1260, inf('-', 6), arc('-', 3)),
    { y: 1380, mud: { x0: 140, x1: 360, h: 140 } },
    { y: 1420, squad: { x: 60, n: 10, banner: true } },
    { y: 1600, squad: { x: 180, n: 20, wide: 300 } },
    pair(1760, inf('+', 6), arc('+', 3)),
    { y: 1880, squad: { x: 120, n: 7 } },
    { y: 1900, squad: { x: 260, n: 7 } },
    { y: 2000, mud: { x0: 0, x1: 200, h: 120 } },
    { y: 2060, squad: { x: 320, n: 4, bow: true } },
    { y: 2200, squad: { x: 180, n: 12, banner: true } },
    pair(2380, inf('x', 2), arrow),
    { y: 2480, mud: { x0: 160, x1: 360, h: 130 } },
    { y: 2520, squad: { x: 60, n: 5, cav: true } },
    { y: 2680, squad: { x: 180, n: 16, wide: 300 } },
    { y: 2800, mud: { x0: 0, x1: 360, h: 90 } },
    pair(2960, inf('+', 6), arc('+', 3)),
    { y: 3080, squad: { x: 110, n: 7 } },
    { y: 3100, squad: { x: 260, n: 7 } },
    { y: 3220, squad: { x: 300, n: 5, cav: true } },
    pair(3160, inf('+', 8), arrow),
    { y: 3280, mud: { x0: 0, x1: 360, h: 110 } },
    { y: 3300, squad: { x: 40, n: 3, bow: true } },
    { y: 3320, squad: { x: 320, n: 3, bow: true } },
    { y: 3520, squad: { x: 120, n: 9, hp: 2 } },
    { y: 3550, squad: { x: 260, n: 9, hp: 2 } },
    pair(3680, inf('x', 2), arc('x', 2)),
    { y: 3800, mud: { x0: 0, x1: 150, h: 130 } },
    { y: 3820, mud: { x0: 210, x1: 360, h: 130 } },
    { y: 3880, squad: { x: 300, n: 5, cav: true } },
    { y: 4040, squad: { x: 180, n: 24, wide: 300, hp: 2 } },
    pair(4180, inf('-', 5), arc('-', 2)),
    { y: 4260, mud: { x0: 0, x1: 360, h: 100 } },
    { y: 4450, finish: true },
  ],
};

export const LEVELS: Level[] = [HUANGJIN, PUYANG, XIAPI, WUCHAO, CHIBI];
