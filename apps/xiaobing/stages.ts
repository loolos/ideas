// Battle stages. Each map is 7 columns × 8 rows; the player starts near the bottom.
// Legend: . plain, f forest, h hill, r rock (blocked), w water (blocked), b bridge, v village,
// s ford (shallow water: a move ends on entering it, and whoever stands in it takes more damage).

/** shield: an enemy spearman whose shield blocks most damage from the side he faces. */
export type Kind = 'spear' | 'bow' | 'horse' | 'general' | 'shield';
/** What the hero serves as in a stage. */
export type Role = 'spear' | 'bow' | 'horse';

export interface Foe {
  kind: Kind;
  x: number;
  y: number;
}

/** A friendly soldier the game moves, after the hero and before the enemies. */
export interface Ally {
  kind: Kind;
  name: string;
  x: number;
  y: number;
  /** Health as a share of a normal soldier's, e.g. 0.7 for the cook. */
  hp?: number;
}

/**
 * A marked cell that does something once when the hero steps on it.
 * heal: restores `amount`. fire/rocks: `amount` damage to enemies in `area`.
 * flood: turns `area` into river and sweeps away enemies standing there (also cuts bridges).
 * A fire with `spread` keeps burning: see Stage.wind.
 */
export interface Trigger {
  x: number;
  y: number;
  kind: 'heal' | 'fire' | 'rocks' | 'flood';
  /** Marker picture, a key of ICONS in sprites.ts. */
  icon: 'pot' | 'food' | 'oil' | 'hay' | 'rock' | 'gate' | 'blade';
  name: string;
  amount: number;
  area: [number, number][];
  /** Log line when it goes off. */
  text: string;
  /** Fire only: the area keeps burning and spreads with the wind. */
  spread?: boolean;
}

export type Wind = 'up' | 'down' | 'left' | 'right';

export interface Stage {
  /** Year as shown, e.g. '建安二年（197）'. */
  year: string;
  /** The big event happening around the soldier. */
  event: string;
  name: string;
  /** Who the enemies are; prefixed to their unit names. */
  faction: string;
  /** Story told before the battle, one paragraph per entry. */
  story: string[];
  /** Story told after winning. */
  ending: string[];
  /** What the hero serves as in this battle. */
  role: Role;
  allies?: Ally[];
  triggers?: Trigger[];
  /** First line in the battle log: the situation plus a play hint. */
  intro: string;
  map: string[];
  start: { x: number; y: number };
  foes: Foe[];
  /** Enemy stat bonus in percent, so later stages hit harder. */
  power: number;
  /**
   * Where the wind blows. Burning cells set the next cell downwind alight each round
   * (forest also spreads sideways into forest); a cell burns for 2 rounds, then is spent.
   */
  wind?: Wind;
  /** Fires that start by themselves at the end of round `turn`. */
  fires?: Array<{ x: number; y: number; turn: number }>;
}

export const STAGES: Stage[] = [
  {
    year: '中平元年（184）',
    event: '颍川 · 讨黄巾',
    name: '看锅',
    faction: '黄巾',
    story: [
      '黄巾起事，天下大乱。骑都尉曹操领兵赶赴颍川讨贼。',
      '你叫阿牛，谯县人，入伍第三天，枪还拿不稳。伍长老周派给你一件「大事」：看住伙房那口煮粥的大锅。',
      '半夜，两个饿得发慌的黄巾兵摸进营来。他们要找的不是中军大帐，是你的粥。',
    ],
    ending: [
      '黄巾兵被你赶跑了，锅没翻。',
      '第二天捷报传来：官军大破黄巾于颍川。军中人人都说曹将军用兵如神。',
      '没人提起那口锅。只有伙夫老黄给你多盛了半勺粥。',
    ],
    intro: '两个黄巾兵冲着粥锅来了！点亮着的格子移动，靠近后按「攻击」。受了伤就去喝口粥（右边那口锅）。',
    role: 'spear',
    triggers: [
      {
        x: 5,
        y: 4,
        kind: 'heal',
        icon: 'pot',
        name: '粥锅',
        amount: 20,
        area: [],
        text: '你喝了一大碗热粥，浑身有劲。',
      },
    ],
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
    year: '初平元年（190）',
    event: '汴水 · 讨董卓',
    name: '丢鞋',
    faction: '西凉',
    story: [
      '诸侯讨伐董卓。别人都在酸枣喝酒，只有曹将军领兵西进，在汴水撞上了董卓部将徐荣。',
      '一战大败。听说乱军中曹将军的马被射倒，是曹洪把自己的马让了出来。',
      '你没有马可让。你跑丢了一只草鞋，一瘸一拐躲进树林，林子里却有西凉兵在搜人。',
    ],
    ending: [
      '你在树杈上找到了那只草鞋，不知是谁挂上去的。',
      '回营后大家都在传曹洪那句「天下可无洪，不可无君」，个个感动得掉泪。',
      '你也掉了泪，因为脚底磨出了三个泡。',
    ],
    intro: '西凉兵在林中搜人。站在树林、山丘上能少受伤害。伍长老周（黄衣）跟你一起，他会自己行动。',
    role: 'spear',
    allies: [{ kind: 'spear', name: '伍长老周', x: 4, y: 7 }],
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
    power: 12,
  },
  {
    year: '兴平元年（194）',
    event: '濮阳 · 大战吕布',
    name: '捡箭',
    faction: '吕布',
    story: [
      '曹公东征徐州，吕布趁机偷袭兖州。大军回师，在濮阳和吕布死战。',
      '弓手伤亡太多。伍长老周把一张弓塞给你：「会拉吗？」你说会。其实你只拉过弹弓。',
      '吕布的兵正朝你们冲过来。',
    ],
    ending: [
      '你射出去十二支箭，中了三支，其中一支射在了自家的旗杆上。',
      '那天夜里濮阳城中起火，曹公左手被烧伤，坠马逃出，差点被吕布活捉。',
      '这些你都没看见。军需官说箭要回收，你在城下捡了一整夜的箭。',
    ],
    intro: '你这回当弓兵！能射 2–3 格远的敌人，贴身只能拔短刀。别让他们靠近。踢翻火油罐能在石墙前烧起一道火墙，等敌人走到那一排再踢。',
    role: 'bow',
    triggers: [
      {
        x: 5,
        y: 5,
        kind: 'fire',
        icon: 'oil',
        name: '火油罐',
        amount: 16,
        area: [[0, 3], [1, 3], [2, 3], [3, 3], [4, 3], [5, 3], [6, 3]],
        text: '你踢翻了火油罐，一道火墙在石墙前烧了起来！',
      },
    ],
    map: [
      '..v.v..',
      '.......',
      '.f...f.',
      '.......',
      'r.r.r.r',
      '.......',
      '...h...',
      '.......',
    ],
    start: { x: 3, y: 6 },
    foes: [
      { kind: 'spear', x: 2, y: 0 },
      { kind: 'spear', x: 4, y: 1 },
      { kind: 'horse', x: 6, y: 0 },
    ],
    power: 0,
  },
  {
    year: '建安二年（197）',
    event: '宛城 · 张绣反叛',
    name: '腊肉',
    faction: '张绣',
    story: [
      '张绣在宛城投降，曹公大喜，连日饮宴。',
      '营里都在传曹公看上了张济的遗孀。伍长老周叫大家少嚼舌头，多干活。',
      '半夜，张绣突然反了，营中火光冲天。老黄把一车腊肉往你手里一塞：「推过河去，肉在人在！」',
    ],
    ending: [
      '腊肉车过了河，一块没少。',
      '天亮才知道：典韦将军独守营门战死，大公子曹昂也没能回来。曹公在营前痛哭典韦。',
      '那天晚上没人有心思吃肉。你把最好的一块，悄悄放在了营门口。',
    ],
    intro:
      '张绣反了，追兵就在身后！推着腊肉车过桥，走到桥南头的砍刀标记上就能把桥砍断，桥上的追兵会掉进河里。之后他们只能从左边浅滩蹚水过来：在浅滩里一回合只能蹚一格，挨打也更疼。',
    role: 'spear',
    triggers: [
      {
        x: 3,
        y: 5,
        kind: 'flood',
        icon: 'blade',
        name: '砍桥',
        amount: 0,
        area: [
          [3, 3],
          [3, 4],
        ],
        text: '你抡起刀砍断了桥索，桥板哗啦啦掉进了河里！',
      },
    ],
    map: [
      '.f...f.',
      '.......',
      'f..h...',
      'swwbwww',
      'swwbwww',
      '.......',
      '.f...v.',
      '.......',
    ],
    start: { x: 3, y: 2 },
    foes: [
      { kind: 'spear', x: 1, y: 0 },
      { kind: 'spear', x: 5, y: 0 },
      { kind: 'bow', x: 3, y: 0 },
      { kind: 'spear', x: 0, y: 1 },
    ],
    power: 14,
  },
  {
    year: '建安三年（198）',
    event: '下邳 · 白门楼',
    name: '递绳',
    faction: '吕布',
    story: [
      '吕布困守下邳。曹公掘开沂水、泗水灌城，城外成了一片泽国。',
      '你又被派去当弓兵，守在大堤的缺口上。老周说：「上回你射中了旗杆，这回瞄准点。」',
      '陈宫派兵趁夜出城，想挖开大堤。',
    ],
    ending: [
      '大堤保住了。没过多久，城里的人绑了陈宫，开门投降。',
      '白门楼上，吕布被五花大绑，直喊「缚太急，小缓之」。',
      '绑他的那根绳子，是你递上去的。那天你只干了这一件事，老周说这件事够你吹一辈子。',
    ],
    intro: '堤上只有两个缺口能过人。守住缺口，趁敌人挤在一起时放箭。左边缺口下有个堤闸：敌人挤进左缺口时去拉开它。走在最前面的是个盾兵：盾牌朝着他走路的方向，正面射他只有三成伤害，等他走出缺口再从侧面射。',
    role: 'bow',
    triggers: [
      {
        x: 1,
        y: 4,
        kind: 'flood',
        icon: 'gate',
        name: '堤闸',
        amount: 0,
        area: [
          [2, 2],
          [2, 3],
        ],
        text: '你拉开堤闸，河水冲进了左边的缺口！',
      },
    ],
    map: [
      '..f.f..',
      '.......',
      'ww.w.ww',
      'ww.w.ww',
      '.......',
      '.......',
      '.h...h.',
      '.......',
    ],
    start: { x: 3, y: 6 },
    foes: [
      { kind: 'shield', x: 2, y: 0 },
      { kind: 'spear', x: 4, y: 0 },
      { kind: 'bow', x: 3, y: 1 },
      { kind: 'spear', x: 0, y: 1 },
    ],
    power: 8,
  },
  {
    year: '建安五年（200）',
    event: '官渡 · 火烧乌巢',
    name: '干草',
    faction: '袁军',
    story: [
      '官渡对峙半年，袁绍兵多粮足，曹军快断粮了，老黄的粥一天比一天稀。',
      '一个叫许攸的人从袁营跑过来，曹公连鞋都没穿就出去迎他。第二天夜里，大军打着袁军旗号奔袭乌巢。',
      '你的任务是背一大捆引火的干草跟在最后。结果你掉了队，迎面撞上袁军的巡逻骑兵。',
    ],
    ending: [
      '你背着干草赶到乌巢时，那边早烧成了一片火海，用不上了。',
      '袁绍的粮草全没了，官渡大胜，天下震动。',
      '那捆干草后来被老黄拿去烧火，煮了你入伍以来最稠的一锅粥。',
    ],
    intro: '袁军骑兵跑得快。守在村子里能回血，按「防御」挡住冲锋。你背着干草：走到草堆标记上就能放火，烧的是它前面那一片。今天刮南风，火会一回合往北烧一格，正好烧向袁军。着火的格子谁也过不去，站在火里每回合都会烧伤。',
    role: 'spear',
    triggers: [
      {
        x: 3,
        y: 5,
        kind: 'fire',
        icon: 'hay',
        name: '干草',
        amount: 18,
        area: [[2, 3], [3, 3], [4, 3], [2, 4], [3, 4], [4, 4]],
        spread: true,
        text: '你点着了背上的干草往前一扔，火借风势烧了一大片！',
      },
    ],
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
    wind: 'up',
  },
  {
    year: '建安十二年（207）',
    event: '白狼山 · 北征乌桓',
    name: '老枣红',
    faction: '乌桓',
    story: [
      '曹公北征乌桓，大军走了几百里没有人烟的山路，在白狼山迎面撞上乌桓骑兵。',
      '战马不够分。马夫牵给你一匹掉了牙的老枣红马：「它比你在军中待得还久。」',
      '张辽将军带前锋冲下山去。你和老枣红的任务，是赶跑山坡上抢辎重的乌桓兵。',
    ],
    ending: [
      '张辽将军阵斩乌桓单于蹋顿，二十多万人投降。',
      '老枣红冲了一回，就停在坡上啃了半天的草，怎么拉也不走。',
      '回师路上，郭嘉先生病得很重。你牵着老枣红，帮医官驮了一路的药。',
    ],
    intro: '你这回当骑兵！一次能走 4 格。敌人在同一行或同一列时，按「冲锋」冲过去。张辽部的骑兵（黄衣）来帮你。山丘上有滚石。',
    role: 'horse',
    allies: [{ kind: 'horse', name: '张辽部骑兵', x: 5, y: 7 }],
    triggers: [
      {
        x: 2,
        y: 5,
        kind: 'rocks',
        icon: 'rock',
        name: '滚石',
        amount: 18,
        area: [[1, 2], [2, 2], [3, 2], [1, 3], [2, 3], [3, 3], [1, 4], [2, 4], [3, 4]],
        text: '老枣红踢松了山坡上的石头，滚石轰隆隆砸了下去！',
      },
    ],
    map: [
      '.h...h.',
      '.......',
      '...r...',
      '.......',
      '.......',
      '..h....',
      '.....f.',
      '.......',
    ],
    start: { x: 3, y: 7 },
    foes: [
      { kind: 'horse', x: 1, y: 0 },
      { kind: 'horse', x: 5, y: 1 },
      { kind: 'bow', x: 3, y: 0 },
      { kind: 'spear', x: 0, y: 2 },
      { kind: 'bow', x: 6, y: 0 },
    ],
    power: 22,
  },
  {
    year: '建安十三年（208）',
    event: '赤壁 · 败走华容道',
    name: '填路',
    faction: '孙刘',
    story: [
      '赤壁。东南风一起，满江战船都烧了起来。',
      '曹公带残兵走华容道，路上全是烂泥，马陷进去拔不出来。军令传下：老弱兵卒背草填路。',
      '伍长老周咳嗽着跟在你身后。你背着草走在最前头，山道两边却冒出了埋伏的弓手。',
    ],
    ending: [
      '路填好了，大军过去了。走在后面的人说，前头遇见一员红脸长须的大将，横刀立马，不知为何又让开了路。',
      '你什么也没看见，只记得那天的晚霞特别红。',
      '老周没能走出华容道。你把他的头盔挂在了自己的枪头上。',
    ],
    intro: '埋伏的弓手堵住了山道。道窄，一次只能放一个敌人过来。老周咳得厉害，还是跟着你。左边泥地里有半袋干粮。身后赤壁的大火顺着东南风烧过来了，左边那条路很快会烧着，干粮要早点去拿。',
    role: 'spear',
    allies: [{ kind: 'spear', name: '伍长老周', x: 4, y: 7, hp: 0.6 }],
    triggers: [
      {
        x: 1,
        y: 5,
        kind: 'heal',
        icon: 'food',
        name: '干粮',
        amount: 25,
        area: [],
        text: '你在泥里捡到半袋干粮，和老周分着吃了。',
      },
    ],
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
    power: 24,
    wind: 'up',
    fires: [
      { x: 0, y: 7, turn: 2 },
      { x: 1, y: 7, turn: 2 },
    ],
  },
  {
    year: '建安十六年（211）',
    event: '潼关 · 割须弃袍',
    name: '红袍',
    faction: '西凉',
    story: [
      '潼关。马超带着西凉铁骑杀来，边追边喊：「穿红袍的是曹操！」',
      '曹公扔了红袍；又听见「长胡子的是曹操！」，干脆拔刀割了胡子。',
      '这些你都没看见。你骑着老枣红跟在后头，只看见一件红袍从天上飘下来，正好落在你怀里。一员西凉部将带人追了过来：他把你当成了曹操。',
    ],
    ending: [
      '西凉部将被你打下了马，红袍还在你怀里。',
      '你把袍子送回中军。曹公摸着剪短的胡子大笑：「此袍随孤多年，赏！」赏了你一匹布。',
      '老枣红没能活到下一个冬天。你用那匹布做了一双新鞋。很多年后你回到谯县种地，孙子问你打仗时立过什么功。你想了想：「护过一口锅。」',
    ],
    intro: '你骑着老枣红，西凉部将把你当成了曹操！看准时机「冲锋」。部将身边有个盾兵：正面冲盾牌只有三成伤害，从侧面或背后冲。',
    role: 'horse',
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
      { kind: 'shield', x: 2, y: 1 },
      { kind: 'bow', x: 0, y: 0 },
      { kind: 'horse', x: 6, y: 1 },
    ],
    power: 10,
  },
];
