// Battle stages. Each map is 7 columns × 8 rows; the player starts near the bottom.
// Legend: . plain, f forest, h hill, r rock (blocked), w water (blocked), b bridge, v village.

export type Kind = 'spear' | 'bow' | 'horse' | 'general';

export interface Foe {
  kind: Kind;
  x: number;
  y: number;
}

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
  /** First line in the battle log: the situation plus a play hint. */
  intro: string;
  map: string[];
  start: { x: number; y: number };
  foes: Foe[];
  /** Enemy stat bonus in percent, so later stages hit harder. */
  power: number;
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
    intro: '两个黄巾兵冲着粥锅来了！点亮着的格子移动，靠近后按「攻击」。',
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
    intro: '西凉兵在林中搜人。站在树林、山丘上能少受伤害。',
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
    intro: '张绣的弓手守着河对岸。桥只有一座，别在对岸发呆。',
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
    intro: '袁军骑兵跑得快。守在村子里能回血，按「防御」挡住冲锋。',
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
    intro: '埋伏的弓手堵住了山道。道窄，一次只能放一个敌人过来。',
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
    year: '建安十六年（211）',
    event: '潼关 · 割须弃袍',
    name: '红袍',
    faction: '西凉',
    story: [
      '潼关。马超带着西凉铁骑杀来，边追边喊：「穿红袍的是曹操！」',
      '曹公扔了红袍；又听见「长胡子的是曹操！」，干脆拔刀割了胡子。',
      '这些你都没看见。你只看见一件红袍从天上飘下来，正好落在你怀里。一员西凉部将带人追了过来：他把你当成了曹操。',
    ],
    ending: [
      '西凉部将被你打下了马，红袍还在你怀里。',
      '你把袍子送回中军。曹公摸着剪短的胡子大笑：「此袍随孤多年，赏！」赏了你一匹布。',
      '你用那匹布做了一双新鞋。很多年后你回到谯县种地，孙子问你打仗时立过什么功。你想了想：「护过一口锅。」',
    ],
    intro: '西凉部将把你当成了曹操！打倒他就能扬名立万。',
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
