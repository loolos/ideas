// Level 1 「开元驼队」: Chang'an <-> Samarkand, about 732 AD.
// Facts used on cards are tagged 史实 in the UI; people, lines and outcomes are 架空.

export type PersonId = 'camel' | 'smith' | 'guard' | 'interp' | 'guide' | 'doctor' | 'archer' | 'jade';
export type Category = 'bandit' | 'official' | 'weather' | 'disease' | 'good' | 'trait';

export interface Person {
  id: PersonId;
  name: string;
  role: string;
  /** One character drawn on the portrait. */
  color: string;
  bio: string;
  languages: string;
  culture: string;
  ride: string;
  /** Disaster kinds this person can block at level 1. Upgrades may add more; all kinds share one pool of slots. */
  blocks: BlockCategory[];
  /** Skill slots at level 1: each slot blocks one card, refilled at the end of a one-way journey. */
  slots: number;
  /** Other level-1 abilities. */
  cargo?: number;
  sell?: number;
  /** Weather costs half the cargo. */
  weatherHalf?: boolean;
  /** Level-1 ability in words, if any besides blocking. */
  perk?: string;
  /** Met on the road on this round trip; not in the first draft. */
  joinTrip?: number;
  /** Where the recruit is met, as a short pitch. */
  pitch?: string;
  /** Two choices for each of levels 2, 3 and 4. */
  upgrades: [[Upgrade, Upgrade], [Upgrade, Upgrade], [Upgrade, Upgrade], [Upgrade, Upgrade]];
}

/** One upgrade choice. Every field adds to the person's level-1 numbers. */
export interface Upgrade {
  id: string;
  name: string;
  text: string;
  slots?: number;
  blocks?: BlockCategory;
  cargo?: number;
  sell?: number;
  /** Silver gained each time this person blocks a card. */
  loot?: number;
  /** First cargo loss on each one-way journey: get up to this many loads back. */
  recover?: number;
  /** First loss to bandits on each one-way journey: all of it chased down and taken back. */
  chase?: boolean;
  /** Every other member on the road gains this much extra 阅历 per round trip. */
  teach?: number;
  /** Once per one-way journey, someone who would fall sick is only hurt. */
  rescue?: boolean;
  /** Buying price falls by this share. */
  discount?: number;
  /** Silver earned on every leg. */
  perLeg?: number;
  /** Dangerous legs of the times draw no extra card. */
  avoidPeril?: boolean;
  /** Good cards come this many times as often. */
  luck?: number;
  /** On the falcon legs, once per one-way journey, the first bad card is redrawn. */
  falcon?: boolean;
  /** After this person blocks bandits, no bandit cards on the next two legs. */
  awe?: boolean;
  /** The first hard leg of each one-way journey draws one card fewer. */
  shortcut?: boolean;
  /** Once per round trip, kinsmen answer a whistling arrow and stop a card nobody else can. */
  kin?: boolean;
  /** Luxury goods catch half as many eyes. */
  escort?: boolean;
  /** Officials' money demands are halved. */
  halfFine?: boolean;
  /** While on the road: hurt people lose no slot and pay no medicine. */
  medic?: boolean;
  /** Weather costs no cargo. */
  weatherSafe?: boolean;
}

const slot = (id: string): Upgrade => ({ id, name: '熟手', text: '技能格 +1', slots: 1 });

export type BlockCategory = Exclude<Category, 'good' | 'trait'>;

export const LEADER = {
  name: '康拂耽延',
  role: '萨宝',
  color: '#8a5a12',
  bio: '撒马尔罕康国人，跟着师傅学做买卖，接下了他在长安西市的铺子和驼队。萨宝是唐人对粟特商队首领的称呼。',
};

export const MASTER = { name: '史伏延', color: '#6d5a7a' };

export const PEOPLE: Person[] = [
  {
    id: 'camel',
    name: '骨咄禄',
    role: '驼夫',
    color: '#a0672c',
    bio: '伊州一带的突厥牧人，带着头驼「白额」。驼群跟他比跟谁都亲。',
    languages: '突厥语、几句粟特语',
    culture: '突厥，拜腾格里',
    ride: '双峰驼',
    blocks: [],
    slots: 0,
    cargo: 3,
    perk: '驮位 +3',
    upgrades: [
      [
        { id: 'camel-a', name: '添驼', text: '驮位 +2', cargo: 2 },
        { id: 'camel-b', name: '驼知风', text: '能挡天气，技能格 +1（老驼伏地埋口鼻，就是风沙要来）', blocks: 'weather', slots: 1 },
      ],
      [
        { id: 'camel-c', name: '再添驼', text: '驮位 +2', cargo: 2 },
        { id: 'camel-d', name: '老驼识途', text: '每个单程第一次丢货，走散的骆驼自己找回来，最多找回 2 驮', recover: 2 },
      ],
      [
        { id: 'camel-e', name: '驼群', text: '驮位 +3（族里借来一群骆驼）', cargo: 3 },
        { id: 'camel-f', name: '牧人亲友', text: '好事多见一半（沿途的突厥牧人常来做买卖、报消息）', luck: 1.5 },
      ],
      [
        { id: 'camel-g', name: '部落接应', text: '能挡盗匪，技能格 +1（沿途的突厥族人出来接应）', blocks: 'bandit', slots: 1 },
        { id: 'camel-h', name: '驼毛生意', text: '卖价 +10%（路上剪驼毛捎着卖）', sell: 0.1 },
      ],
    ],
  },
  {
    id: 'smith',
    name: '何十三娘',
    role: '工匠',
    color: '#9a4f7a',
    bio: '何国人，长安西市的银匠兼鞍匠。丈夫死在路上后，她自己接着跑商。',
    languages: '粟特语、汉语',
    culture: '祆教',
    ride: '骑驴',
    blocks: [],
    slots: 0,
    cargo: 2,
    weatherHalf: true,
    perk: '驮位 +2，天气丢货减半',
    upgrades: [
      [
        { id: 'smith-a', name: '油布裹货', text: '驮位 +1，天气不丢货', cargo: 1, weatherSafe: true },
        { id: 'smith-b', name: '银匠手艺', text: '卖价 +10%（自己打磨的银器更好卖）', sell: 0.1 },
      ],
      [
        { id: 'smith-c', name: '加宽鞍架', text: '驮位 +2', cargo: 2 },
        { id: 'smith-d', name: '修鞍补车', text: '能挡天气，技能格 +1', blocks: 'weather', slots: 1 },
      ],
      [
        { id: 'smith-e', name: '金银作坊', text: '卖价 +15%（路上就把粗货打成细货）', sell: 0.15 },
        { id: 'smith-f', name: '行家进货', text: '驮位 +2，进货价 −10%（看得出货的成色，会压价）', cargo: 2, discount: 0.1 },
      ],
      [
        { id: 'smith-g', name: '官府匠籍', text: '能挡官府，技能格 +1（替都护府打过器物，关吏认得他）', blocks: 'official', slots: 1 },
        { id: 'smith-h', name: '再加鞍架', text: '驮位 +3', cargo: 3 },
      ],
    ],
  },
  {
    id: 'guard',
    name: '张怀义',
    role: '护卫',
    color: '#b3412e',
    bio: '凉州人，在安西当过十年镇兵，左手少两根指头，去过碎叶。',
    languages: '汉语、军中突厥语',
    culture: '汉人，信佛',
    ride: '骑马',
    blocks: ['bandit'],
    slots: 2,
    upgrades: [
      [slot('guard-a'), { id: 'guard-b', name: '教头', text: '同行的伙伴每个来回各多 +1 阅历（路上教他们使刀骑射）', teach: 1 }],
      [{ id: 'guard-c', name: '押镖', text: '带着名贵货时，招眼牌少来一半（贵货由他贴身押着，外人看不出来）', escort: true }, slot('guard-d')],
      [
        { id: 'guard-e', name: '百战', text: '技能格 +2', slots: 2 },
        { id: 'guard-f', name: '军中旧识', text: '能挡官府（关上的守卒多是旧日袍泽，打个招呼就放行）', blocks: 'official' },
      ],
      [
        { id: 'guard-g', name: '陌刀手', text: '技能格 +3', slots: 3 },
        { id: 'guard-h', name: '金疮药', text: '能挡疾病（军中的伤药方子）', blocks: 'disease' },
      ],
    ],
  },
  {
    id: 'interp',
    name: '米娑匐',
    role: '译语人',
    color: '#3b6fb6',
    bio: '米国人，生在西州，少年时给市上牙郎跑腿，记得住每座城的税和规矩。',
    languages: '粟特语、汉语、突厥语、龟兹语',
    culture: '祆教',
    ride: '骑马',
    blocks: ['official'],
    slots: 2,
    sell: 0.1,
    perk: '卖价 +10%',
    upgrades: [
      [slot('interp-a'), { id: 'interp-b', name: '牙郎门路', text: '卖价再 +10%', sell: 0.1 }],
      [{ id: 'interp-c', name: '揽货', text: '驮位 +2（替人捎带货物）', cargo: 2 }, slot('interp-d')],
      [
        { id: 'interp-e', name: '胡汉通事', text: '技能格 +2', slots: 2 },
        { id: 'interp-f', name: '识药名', text: '能挡疾病（读得懂胡汉两种药方）', blocks: 'disease' },
      ],
      [
        { id: 'interp-g', name: '大通事', text: '卖价 +15%', sell: 0.15 },
        { id: 'interp-h', name: '问路', text: '能挡天气（会说沿途各地的话，问得到避风的路）', blocks: 'weather' },
      ],
    ],
  },
  {
    id: 'guide',
    name: '白苏伐',
    role: '向导',
    color: '#2a8a6a',
    bio: '龟兹人，白姓是龟兹王族之姓。家里供养过克孜尔的石窟，翻过三次葱岭。',
    languages: '龟兹语、汉语、粟特语',
    culture: '龟兹佛教',
    ride: '牵驴步行',
    blocks: ['weather'],
    slots: 2,
    upgrades: [
      [slot('guide-a'), { id: 'guide-b', name: '认得小路', text: '能挡盗匪（绕开马贼常守的谷口）', blocks: 'bandit' }],
      [{ id: 'guide-c', name: '走旧道', text: '时局险段不再多抽灾难牌（认得绕开乱兵的旧路）', avoidPeril: true }, slot('guide-d')],
      [
        { id: 'guide-e', name: '三翻葱岭', text: '技能格 +2', slots: 2 },
        { id: 'guide-f', name: '抄近路', text: '每个单程第一段难走的路（大沙碛或翻葱岭）少抽一张牌', shortcut: true },
      ],
      [
        { id: 'guide-g', name: '葱岭老马', text: '技能格 +3', slots: 3 },
        { id: 'guide-h', name: '识草药', text: '能挡疾病（认得山里治病的草）', blocks: 'disease' },
      ],
    ],
  },
  {
    id: 'doctor',
    name: '安诺娑',
    role: '医者',
    color: '#6a55a8',
    bio: '波斯景教徒，长安波斯寺的医僧，随身带着底也伽（解毒药）。',
    languages: '叙利亚语、波斯语、汉语',
    culture: '景教',
    ride: '骑驴',
    blocks: ['disease'],
    slots: 2,
    upgrades: [
      [slot('doctor-a'), { id: 'doctor-b', name: '包扎', text: '队里受伤不掉技能格、不花药钱', medic: true }],
      [{ id: 'doctor-c', name: '观天候', text: '能挡天气（医书里有看云气、辨风候的法子，提前避开风雪）', blocks: 'weather' }, slot('doctor-d')],
      [
        { id: 'doctor-e', name: '名医', text: '技能格 +2', slots: 2 },
        { id: 'doctor-f', name: '妙手回春', text: '每个单程一次：有人本该病倒离队，救回来只算受伤；卖价 +5%', rescue: true, sell: 0.05 },
      ],
      [
        { id: 'doctor-g', name: '神医', text: '技能格 +3', slots: 3 },
        { id: 'doctor-h', name: '胡药生意', text: '卖价 +10%，驮位 +1', sell: 0.1, cargo: 1 },
      ],
    ],
  },
  {
    id: 'archer',
    name: '炽俟啜',
    role: '弓手',
    color: '#8a5a2a',
    bio: '葛逻禄炽俟部的射手。部落在北庭以西的草原游牧，他替过路的驼队放哨挣钱。',
    languages: '突厥语、粟特语',
    culture: '草原游牧，拜天神',
    ride: '骑马',
    blocks: ['bandit', 'disease'],
    slots: 2,
    joinTrip: 4,
    pitch: '在龟兹城外的马市上，一个葛逻禄射手拦住驼队：「路上的马贼我认得一半，草原上治病的偏方我也会几个。」',
    upgrades: [
      [slot('archer-a'), { id: 'archer-b', name: '呼朋引类', text: '在天山南道、塔里木北缘（葛逻禄牧地附近），每个单程一次：没人能挡的坏事来时，他射响箭召来族人挡下；怛罗斯之后叫不来了', kin: true }],
      [slot('archer-c'), { id: 'archer-d', name: '追回', text: '每个单程第一次被盗匪抢走的货，他带人追回来', chase: true }],
      [
        { id: 'archer-e', name: '神射', text: '技能格 +2', slots: 2 },
        { id: 'archer-f', name: '猎鹰探路', text: '在河西走廊、莫贺延碛，每个单程一次：抽到坏事时放鹰探路，换一张重抽', falcon: true },
      ],
      [
        { id: 'archer-g', name: '百步穿杨', text: '技能格 +3', slots: 3 },
        { id: 'archer-h', name: '鸣镝立威', text: '他挡下一张盗匪牌后，马贼认得这支响箭，接下来两段路不再有盗匪牌', awe: true },
      ],
    ],
  },
  {
    id: 'jade',
    name: '尉迟苏罗',
    role: '玉匠',
    color: '#3a7a8a',
    bio: '于阗人，尉迟是于阗王族之姓。在龟兹替安西都护府的官人琢玉，想跟驼队去长安见见世面。',
    languages: '于阗语、汉语、粟特语',
    culture: '于阗佛教',
    ride: '骑驴，自带两峰驮玉的骆驼',
    blocks: ['official'],
    slots: 1,
    cargo: 2,
    perk: '自带骆驼，多装 2 驮',
    joinTrip: 4,
    pitch: '龟兹的玉作坊里，一个于阗玉匠收拾好了行囊：「我带着两峰骆驼，都护府的官人也认得我。」',
    upgrades: [
      [slot('jade-a'), { id: 'jade-b', name: '再添两峰', text: '再多装 2 驮', cargo: 2 }],
      [{ id: 'jade-c', name: '识玉', text: '卖价 +10%', sell: 0.1 }, { id: 'jade-d', name: '王府文书', text: '能挡疾病（于阗王府的通行文书，沿途寺院收留）', blocks: 'disease' }],
      [
        { id: 'jade-e', name: '都护府熟人', text: '技能格 +2', slots: 2 },
        { id: 'jade-f', name: '玉作坊', text: '驮位 +2，卖价 +5%', cargo: 2, sell: 0.05 },
      ],
      [
        { id: 'jade-g', name: '于阗王府', text: '技能格 +3', slots: 3 },
        { id: 'jade-h', name: '玉换平安', text: '官府要钱一律减半，卖价 +10%（拿小块玉打点）', halfFine: true, sell: 0.1 },
      ],
    ],
  },
];

/** The two people met on the road, and when. */
export const RECRUITS: PersonId[] = ['archer', 'jade'];
export const RECRUIT_TRIP = 4;
/** City index where they are met on the outbound journey (龟兹). */
export const RECRUIT_CITY = 4;

export const PERSON = Object.fromEntries(PEOPLE.map((p) => [p.id, p])) as Record<PersonId, Person>;


export const CATEGORY_NAME: Record<Category, string> = {
  bandit: '盗匪',
  official: '官府',
  weather: '天气',
  disease: '疾病',
  good: '好事',
  trait: '特质',
};

export interface City {
  id: string;
  name: string;
  /** Old name and modern place. */
  sub: string;
  lon: number;
  lat: number;
  note: string;
}

export const CITIES: City[] = [
  { id: 'changan', name: '长安', sub: '今西安', lon: 108.94, lat: 34.27, note: '唐都。西市胡商云集，粟特人在这里开铺、立祆祠。' },
  { id: 'liangzhou', name: '凉州', sub: '今武威', lon: 102.64, lat: 37.93, note: '河西第一大城，粟特聚落很多，以马市出名。' },
  { id: 'shazhou', name: '沙州', sub: '敦煌', lon: 94.66, lat: 40.14, note: '有粟特人聚居的从化乡，莫高窟香火正盛。' },
  { id: 'xizhou', name: '西州', sub: '高昌，今吐鲁番', lon: 89.53, lat: 42.85, note: '盛产葡萄酒和棉布（叠布）。夏天极热，古称火州。' },
  { id: 'qiuci', name: '龟兹', sub: '今库车', lon: 82.96, lat: 41.72, note: '安西都护府所在。龟兹乐舞名动长安。' },
  { id: 'shule', name: '疏勒', sub: '今喀什', lon: 75.99, lat: 39.47, note: '安西四镇之一，翻葱岭前最后的大绿洲。' },
  { id: 'samarkand', name: '撒马尔罕', sub: '康国', lon: 66.96, lat: 39.65, note: '粟特第一大城，712 年起被大食占据，城里城外战事不断。' },
];

/** Extra points so each leg follows the real road, not a straight line. Index i = leg from city i to i+1. */
export const LEG_VIA: [number, number][][] = [
  [
    [106.7, 34.9],
    [104.6, 35.6],
    [103.8, 36.06],
  ],
  [
    [100.45, 38.93],
    [98.5, 39.74],
    [95.8, 40.5],
  ],
  [
    [93.5, 42.83],
    [91.5, 43.0],
  ],
  [
    [86.57, 42.06],
    [84.5, 41.9],
  ],
  [
    [80.26, 41.17],
    [78.0, 40.0],
  ],
  [
    [74.3, 40.0],
    [72.8, 40.5],
    [69.6, 40.28],
  ],
];

export const LEG_NAME = ['陇山道', '河西走廊', '莫贺延碛（qì）', '天山南道', '塔里木北缘', '葱岭'];

/** Legs (1..6) that draw two cards instead of one. */
export const HARD_LEGS = [3, 6];

export interface EventCard {
  id: string;
  name: string;
  cat: Category;
  /** Legs 1..6 where the card can be drawn; empty = any leg. */
  legs: number[];
  text: string;
  /** Loss when nobody blocks it. */
  loss?: { cargo?: number; money?: number; hurt?: number; lux?: number };
  /** Only drawn, as an extra card, while the caravan carries luxury goods. */
  lux?: boolean;
  /** Set on a copy drawn as a dangerous leg's extra card: why the leg is dangerous. */
  peril?: string;
  /** Set on a copy drawn after the falcon scouted: the card it replaced. */
  scouted?: string;
  /** Good card effect. */
  good?: 'convoy' | 'heal' | 'festival' | 'buyer' | 'money' | 'barter' | 'recruit' | 'xp' | 'charge' | 'feud' | 'duel';
  /** Only drawn from this round trip on. */
  fromTrip?: number;
  /** A famous event of one round trip's era: only drawn on that round trip. */
  onTrip?: number;
  /** Only on the two trips with the master, which name their cards. */
  practice?: boolean;
  /** Barter cards: the road good offered. */
  offers?: GoodId;
  amount?: number;
  /** Trait cards: only drawn when one of these people is in the caravan. */
  who?: PersonId[];
  /** Only drawn when all of `who` are on the road together. */
  whoAll?: boolean;
  /** 'xp' cards: who gains 阅历 (default: everyone in `who` who is there). */
  xpTo?: PersonId[];
  why?: string;
  goodText?: string;
  history: string;
}

export const EVENTS: EventCard[] = [
  // What there is to see on the two trips with the master.
  {
    id: 'l-kaiyuan',
    name: '开远门外的石堠（hòu）',
    cat: 'good',
    legs: [1],
    practice: true,
    text: '长安城西的开远门外立着一座石堠，写着西去安西九千九百里。师傅拍拍石头：「一万里还差一百，不算远。」',
    goodText: '卖胡饼的老汉塞给你两张热饼，祝你头一回出门顺利',
    history: '唐代开远门外立有里程堠，题西去安西九千九百里，意思是告诉远行的人，此去不到万里。',
  },
  {
    id: 'l-weicheng',
    name: '渭城折柳',
    cat: 'good',
    legs: [1],
    practice: true,
    text: '快到长安了，渭城的客舍外，有人折了柳枝送朋友西去。师傅看了一会儿，说自己老了，往后这条路该你带着他们走。',
    goodText: '回到长安，师傅就把铺子和驼队交给你',
    history: '唐人送人西行，常送到渭城，折柳赠别。王维诗：「渭城朝雨浥轻尘，客舍青青柳色新。」',
  },
  {
    id: 'l-ancheng',
    name: '安城赛祆（xiān）',
    cat: 'good',
    legs: [2],
    practice: true,
    text: '沙州城东的安城里住着粟特同乡，今天正好赛祆神，鼓声响了一夜。师傅带你认了几位买家。',
    good: 'festival',
    history: '敦煌文书记载，沙州城东有粟特人聚居的从化乡，安城里有祆祠，赛祆时要供酒食、燃灯。',
  },
  {
    id: 'jiuyuan',
    name: '旧怨',
    cat: 'trait',
    legs: [],
    fromTrip: 3,
    who: ['guard', 'archer'],
    whoAll: true,
    why: '张怀义和炽俟啜同在一队',
    text: '篝火边说起北庭旧事，张怀义当年守过的烽燧，正是葛逻禄人来抢过的。两人越吵越凶，谁也不肯听谁的。',
    good: 'feud',
    goodText: '两人这一程各少一格技能；下一趟再一起带上，也许能和解',
    history: '开元年间葛逻禄诸部时附时叛，北庭一带唐军与之多有交兵。',
  },
  {
    id: 'bijian',
    name: '比箭',
    cat: 'trait',
    legs: [],
    fromTrip: 3,
    who: ['guard', 'archer'],
    whoAll: true,
    why: '张怀义和炽俟啜又被带到一起',
    text: '歇脚时炽俟啜要比箭，张怀义应了。三箭下来不分高低，两人对着大笑，从此以兄弟相称。',
    good: 'duel',
    goodText: '两人各 +1 阅历，下一张坏事两人并肩挡住',
    history: '唐军中多有蕃将蕃兵，汉蕃将士同营共事是常事。',
  },
  {
    id: 'tongxiang',
    name: '同乡',
    cat: 'trait',
    legs: [],
    fromTrip: 3,
    who: ['smith', 'interp'],
    whoAll: true,
    why: '何十三娘和米娑匐都是粟特人',
    text: '何家和米家在长安是邻居，两人一路用粟特话说家常，到了市上一个讲价、一个验货，配合得极好。',
    good: 'festival',
    goodText: '这一趟终点卖价 +10%',
    history: '长安、洛阳的粟特人多聚居在西市一带，同乡相互扶持。',
  },
  {
    id: 'jiebai',
    name: '结拜',
    cat: 'trait',
    legs: [],
    fromTrip: 3,
    who: ['guide', 'jade'],
    whoAll: true,
    why: '白苏伐和尉迟苏罗都信佛',
    text: '路过一座佛寺，两人一起礼佛，在佛前结拜为兄弟。',
    good: 'charge',
    goodText: '两人各补回一格技能',
    history: '龟兹、于阗都是西域佛教重镇，两地僧俗往来频繁。',
  },
  {
    id: 'jiaolu',
    name: '互教',
    cat: 'trait',
    legs: [],
    fromTrip: 3,
    who: ['guide', 'camel'],
    whoAll: true,
    why: '白苏伐和骨咄禄同在一队',
    text: '白苏伐教骨咄禄认路上的烽燧和水井，骨咄禄教白苏伐看骆驼的脸色辨天气。',
    good: 'xp',
    amount: 2,
    goodText: '两人各 +2 阅历',
    history: '驼夫和向导是商队里最懂路的人，经验多靠口耳相传。',
  },
  {
    id: 'shiyao',
    name: '识药',
    cat: 'trait',
    legs: [],
    fromTrip: 3,
    who: ['doctor', 'interp'],
    whoAll: true,
    why: '安诺娑和米娑匐同在一队',
    text: '安诺娑一路教米娑匐认胡药和汉药的名字，米娑匐教他怎么跟药商讲价。',
    good: 'xp',
    amount: 2,
    xpTo: ['interp'],
    goodText: '米娑匐 +2 阅历',
    history: '唐代胡药大量输入，《海药本草》等书记载了许多外来药物。',
  },
  {
    id: 'qiangsheng',
    name: '抢生意',
    cat: 'trait',
    legs: [],
    fromTrip: 3,
    who: ['interp', 'jade'],
    whoAll: true,
    why: '米娑匐和尉迟苏罗都想当中人',
    text: '路上遇到一笔买卖，两人都想做中人，当着买主的面争了起来，买主趁机压价。',
    good: 'money',
    amount: -40,
    goodText: '白白让出 40 银钱',
    history: '唐代交易常由牙人（中间人）撮合，牙人收取佣钱。',
  },
  {
    id: 'zuren',
    name: '族人赶羊',
    cat: 'trait',
    legs: [],
    fromTrip: 5,
    who: ['camel'],
    why: '骨咄禄的族人在附近游牧',
    text: '骨咄禄的族人正赶着羊群去市上，请他帮忙。卖完了羊，族人分了他一份。',
    good: 'money',
    amount: 80,
    goodText: '得 80 银钱',
    history: '突厥诸部常把牛羊马匹赶到边州互市交易。',
  },
  {
    id: 'xiuyin',
    name: '修银器',
    cat: 'trait',
    legs: [],
    fromTrip: 5,
    who: ['smith'],
    why: '何十三娘是银匠',
    text: '驿站里一位官人的银酒杯摔扁了，何十三娘当场敲平打亮，官人很满意。',
    good: 'money',
    amount: 70,
    goodText: '得 70 银钱',
    history: '唐代粟特工匠擅长金银器，许多唐代金银器带有粟特风格。',
  },
  {
    id: 'jiuzhang',
    name: '旧日伙长',
    cat: 'trait',
    legs: [],
    fromTrip: 5,
    who: ['guard'],
    why: '张怀义当年的伙长升了镇将',
    text: '张怀义当年的伙长如今已是一镇之将，派了一队骑兵护送驼队过最险的一段。',
    good: 'convoy',
    goodText: '下一张坏事自动挡住',
    history: '唐代边镇将领多由行伍出身，安西、北庭军中尤其如此。',
  },
  {
    id: 'husi',
    name: '胡使缺人',
    cat: 'trait',
    legs: [],
    fromTrip: 5,
    who: ['interp'],
    why: '米娑匐会说好几种话',
    text: '一队西来的胡使在驿站里语言不通，馆驿官吏请米娑匐去译了一整天。',
    good: 'money',
    amount: 90,
    goodText: '得 90 银钱',
    history: '唐代各国使节往来不绝，沿途馆驿需要译语人。',
  },
  {
    id: 'fosi',
    name: '寺院借宿',
    cat: 'trait',
    legs: [],
    fromTrip: 5,
    who: ['guide'],
    why: '白苏伐认得沿途的寺院',
    text: '白苏伐带驼队住进一座他熟识的佛寺，僧人给伤者敷药，又给大家备好了干粮。',
    good: 'heal',
    goodText: '受伤的人都好了，每人补一半技能格',
    history: '西域佛寺常接待往来商旅，兼有驿站的功能。',
  },
  {
    id: 'shiyao2',
    name: '疫中施药',
    cat: 'trait',
    legs: [],
    fromTrip: 5,
    who: ['doctor'],
    why: '安诺娑是医者',
    text: '路过的村子正闹疫病，安诺娑留下来施药三天，学到不少当地的偏方。',
    good: 'xp',
    amount: 3,
    goodText: '安诺娑 +3 阅历',
    history: '景教徒行医施药，在唐代颇有名声。',
  },
  {
    id: 'huangyang',
    name: '射黄羊',
    cat: 'trait',
    legs: [],
    fromTrip: 5,
    who: ['archer'],
    why: '炽俟啜是神射手',
    text: '炽俟啜一早骑马出去，射回两只黄羊。肉给大家吃，皮子卖给了路过的商人。',
    good: 'money',
    amount: 50,
    goodText: '得 50 银钱',
    history: '黄羊是西北草原和戈壁常见的猎物。',
  },
  {
    id: 'yushi',
    name: '玉石行家',
    cat: 'trait',
    legs: [],
    fromTrip: 5,
    who: ['jade'],
    why: '尉迟苏罗是于阗玉匠',
    text: '一个识货的玉石行家听说驼队里有于阗玉匠，非要买下一驮最好的货。',
    good: 'buyer',
    goodText: '当场卖掉 1 驮，出价比终点还高一点',
    history: '于阗玉在唐代名重一时，长安有专门的玉作坊和玉商。',
  },
  {
    // Never drawn: added on arriving at 龟兹 on the outbound journey of round trip 4.
    id: 'recruit',
    name: '有人想入伙',
    cat: 'good',
    legs: [],
    good: 'recruit',
    text: '驼队在龟兹歇脚。安西都护府驻在这里，城里胡汉杂处，有两个人都想跟着驼队走。只能带一个。',
    history: '龟兹是安西都护府治所，四镇的兵、商、僧人和各族百姓在此往来，驼队常在这里补充人手。',
  },
  {
    id: 'yushang',
    name: '于阗玉商',
    cat: 'good',
    legs: [4, 5],
    fromTrip: 4,
    good: 'barter',
    offers: 'yu',
    text: '一个从于阗来的玉商在驿站摊开一包璞玉。他不要钱，只要货。',
    history: '于阗（今和田）产玉，自汉代起就经丝路东运中原；唐代于阗玉仍是西域贡品和商货。',
  },
  {
    id: 'naosha',
    name: '龟兹硇砂',
    cat: 'good',
    legs: [3, 4],
    fromTrip: 4,
    good: 'barter',
    offers: 'nao',
    text: '龟兹城外的山民背来几袋硇砂，想换些路上用得着的东西。',
    history: '龟兹一带的山中出产硇砂；吐鲁番出土的天宝二年（743）交河郡市估案里列有硇砂的市价。',
  },
  {
    id: 'luxiang',
    name: '财露了白',
    cat: 'bandit',
    legs: [],
    lux: true,
    text: '客栈里有人瞧见了驮子里的贵货。第二天，几个骑马的人远远地跟了上来。',
    loss: { lux: 1, hurt: 1 },
    history: '吐鲁番出土的曹禄山诉李绍谨案卷（约 670 年）：粟特商人曹炎延带着二百七十五匹绢去弓月城，从此在路上没了音信。',
  },
  {
    id: 'yanhuo',
    name: '关吏验货',
    cat: 'official',
    legs: [],
    lux: true,
    text: '守捉的官吏打开驮子，一眼看见贵货，说这得另外抽分。',
    loss: { money: 80 },
    history: '唐代过所要写明随行的人、牲口和货物，沿途关津、守捉逐一勘验，石染典过所上就留着各地官吏的签押。',
  },
  {
    id: 'mazei',
    name: '碛（qì）中马贼',
    cat: 'bandit',
    legs: [3, 5],
    text: '沙梁后面冲出一伙骑马的人，脸蒙着布，直奔驮子。',
    loss: { cargo: 2, money: 30 },
    history: '敦煌莫高窟第 420 窟壁画画有商队遇盗的场面。',
  },
  {
    id: 'tubo',
    name: '吐蕃游骑',
    cat: 'bandit',
    legs: [2],
    text: '祁连山口下来一队吐蕃游骑，在河西道上截住了驼队。',
    loss: { cargo: 2, hurt: 1 },
    history: '727 年吐蕃攻陷瓜州，此后常从祁连山南侵扰河西。',
  },
  {
    id: 'tuqishi',
    name: '突骑施抄掠',
    cat: 'bandit',
    legs: [4, 6],
    text: '突骑施的骑兵从天山北面过来，见商队就要「借」货。',
    loss: { cargo: 2, money: 40 },
    history: '突骑施可汗苏禄在 720—730 年代多次抄掠安西四镇。',
  },
  {
    id: 'dashi',
    name: '大食兵乱',
    cat: 'bandit',
    legs: [6],
    text: '撒马尔罕城外大食兵和粟特人又打起来了，溃兵在路上见什么抢什么。',
    loss: { cargo: 2, hurt: 1 },
    history: '撒马尔罕 712 年被大食占据；731 年突骑施与大食在城外隘口激战。',
  },
  {
    id: 'guosuo',
    name: '关津勘过所',
    cat: 'official',
    legs: [1, 2, 3, 4],
    text: '关上的守捉官一页页翻过所，说人数、驮数和文书对不上。',
    loss: { money: 30 },
    history: '吐鲁番出土开元二十年（732）石染典过所，沿途各关逐一查验盖印。',
  },
  {
    id: 'zhengdiao',
    name: '镇戍征调',
    cat: 'official',
    legs: [4, 5],
    text: '镇上军粮不够，镇将要征用驮畜运粮。',
    loss: { cargo: 2 },
    history: '安西驻军常就地征用商旅的牲畜和物资。',
  },
  {
    id: 'shabao',
    name: '黑风沙暴',
    cat: 'weather',
    legs: [2, 3, 5],
    text: '天边一道黄墙压过来，骆驼先伏地埋下了鼻子。',
    loss: { cargo: 2, hurt: 1 },
    history: '《北史·西域传》说大碛中热风将至，只有老驼知道，会鸣叫聚立、把口鼻埋进沙里。',
  },
  {
    id: 'milu',
    name: '迷路蜃景',
    cat: 'weather',
    legs: [3],
    text: '远处明明有水有树，走了一天还是沙。路标的骨堆也找不到了。',
    loss: { money: 30 },
    history: '玄奘过莫贺延碛时失手打翻水囊，又迷了路，四天五夜没有水。',
  },
  {
    id: 'refeng',
    name: '火州热风',
    cat: 'weather',
    legs: [4],
    text: '高昌城外热得像炉子，正午走不了路，有人中了暑。',
    loss: { hurt: 1 },
    history: '高昌（西州）夏天极热，古称火州。',
  },
  {
    id: 'chunhong',
    name: '雪水春洪',
    cat: 'weather',
    legs: [1, 2],
    text: '祁连山的雪化了，河水一夜暴涨，桥被冲断，只能等。',
    loss: { money: 20 },
    history: '河西诸河都靠祁连雪水，春夏常暴涨。',
  },
  {
    id: 'daxue',
    name: '大雪封山',
    cat: 'weather',
    legs: [6],
    text: '葱岭上的雪一夜没过膝盖，有骆驼滑下了山崖。',
    loss: { cargo: 3, hurt: 1 },
    history: '葱岭终年积雪，玄奘说这里「冰雪所聚」。',
  },
  {
    id: 'toutong',
    name: '头痛山',
    cat: 'disease',
    legs: [6],
    text: '越往上走人越喘，头痛欲裂，有人吐得站不起来。',
    loss: { hurt: 2 },
    history: '《汉书·西域传》记葱岭路上有大头痛、小头痛之山，就是高山病。',
  },
  {
    id: 'liji',
    name: '痢疾',
    cat: 'disease',
    legs: [4, 5],
    text: '喝了绿洲边上的死水，好几个人拉得脱了形。',
    loss: { hurt: 2 },
    history: '沿途绿洲水源不洁，行旅多病。',
  },
  {
    id: 'tuojie',
    name: '驼疥',
    cat: 'disease',
    legs: [2, 5],
    text: '几峰骆驼掉毛生疮，驮子压上去就跪下不起。',
    loss: { cargo: 2 },
    history: '骆驼疥癣是商队常见的畜病。',
  },
  {
    id: 'jieban',
    name: '结伴同行',
    cat: 'good',
    legs: [],
    text: '路上遇见一支同去的胡商驼队，两队合成一队走。',
    good: 'convoy',
    goodText: '下一张坏事自动挡住',
    history: '商队常结伴过碛，人多才敢走。',
  },
  {
    id: 'qiuci-home',
    name: '龟兹故里',
    cat: 'trait',
    legs: [4, 5],
    who: ['guide'],
    why: '白苏伐是龟兹人，家里供养过石窟',
    text: '白苏伐带驼队住进他家供养的石窟寺，僧人煎了药汤，还帮着补好了鞍子。',
    good: 'heal',
    goodText: '受伤的人都好了，每人补一半技能格',
    history: '白（帛）是龟兹王族之姓；克孜尔等石窟多由当地贵族供养。',
  },
  {
    id: 'saixian',
    name: '赛祆（xiān）神',
    cat: 'trait',
    legs: [2, 3, 6],
    who: ['smith', 'interp'],
    why: '队里有祆教徒，被请进祆祠',
    text: '粟特聚落正在祆祠赛神，烧火、奏乐、跳胡旋。同乡拉着你们入席，席上谈好了几笔买卖。',
    good: 'festival',
    goodText: '这一趟终点卖价 +10%',
    history: '敦煌、西州等地的粟特聚落都有祆祠，定期赛神。',
  },
  {
    id: 'tujue-yu',
    name: '帐篷里的生意',
    cat: 'trait',
    legs: [3, 4, 6],
    who: ['camel', 'interp'],
    why: '队里有人会说突厥话',
    text: '路边是突厥牧民的帐篷。用突厥话一攀谈，牧民拿马和皮子换了你一驮货，价钱公道。',
    good: 'buyer',
    goodText: '当场卖掉 1 驮，出价比终点还高一点',
    history: '突厥语是草原和西域通行的语言，粟特商人多兼通。',
  },
  {
    id: 'jiubu',
    name: '安西旧部',
    cat: 'trait',
    legs: [4, 5],
    who: ['guard'],
    why: '张怀义在安西当过兵',
    text: '镇上的戍卒认出了张怀义，是他当年的伙长。几个老兵答应护送一程。',
    good: 'convoy',
    goodText: '下一张坏事自动挡住',
    history: '开元年间安西四镇常驻数万唐军。',
  },
  {
    id: 'zhenjin',
    name: '景医诊金',
    cat: 'trait',
    legs: [1, 2, 6],
    who: ['doctor'],
    why: '安诺娑是有名的景教医者',
    text: '城里一位贵人久病不愈，听说驼队里有波斯来的医僧，派人来请。',
    good: 'money',
    amount: 60,
    goodText: '诊金 60 银钱',
    history: '唐代长安有波斯寺（景教寺院），景教徒中多有以医术闻名者。',
  },
  {
    id: 'baie',
    name: '白额认路',
    cat: 'trait',
    legs: [3],
    who: ['camel'],
    why: '骨咄禄的头驼白额走过这片碛',
    text: '风沙把路标埋了，头驼白额却自己拐向一条旧道，半天后找到了水井。',
    good: 'convoy',
    goodText: '下一张坏事自动挡住',
    history: '老驼识途、能嗅到水源，是行碛的经验。',
  },
  {
    id: 'junji',
    name: '军籍旧案',
    cat: 'trait',
    legs: [1, 2],
    who: ['guard'],
    why: '张怀义是退伍的镇兵',
    text: '关吏翻出张怀义的军籍，说他的放还文书少一个印，要罚钱才放行。',
    good: 'money',
    amount: -25,
    goodText: '罚 25 银钱',
    history: '唐代士兵退役要有放还文书，过关时要查验。',
  },
  {
    id: 'langqun',
    name: '狼群夜袭',
    cat: 'bandit',
    legs: [2, 6],
    fromTrip: 4,
    text: '半夜狼群摸进营地，咬伤了守夜的人，惊散的骆驼跑丢了驮子。',
    loss: { cargo: 1, hurt: 1 },
    history: '河西走廊和天山、葱岭一带自古多狼，行旅夜宿要轮流守夜。',
  },
  {
    id: 'tutun',
    name: '吐屯收税',
    cat: 'official',
    legs: [4, 6],
    fromTrip: 4,
    text: '路过突厥部落的牧地，可汗派驻的「吐屯」拦住驼队，按驮收过路税。',
    loss: { money: 50 },
    history: '西突厥在所控的绿洲城邦设「吐屯」监督征税，唐初玄奘西行时就见过。',
  },
  {
    id: 'fengsui',
    name: '烽燧盘问',
    cat: 'official',
    legs: [2, 3],
    fromTrip: 4,
    text: '天黑走近烽燧，被戍卒当成贼人，扣下盘问了一夜，还得打点。',
    loss: { money: 30 },
    history: '唐代河西、伊西一带烽燧相望，烽卒负责盘查过往行人。',
  },
  {
    id: 'ganquan',
    name: '泉眼干了',
    cat: 'weather',
    legs: [3],
    text: '碛中的泉眼干了，只好绕远路找水，有人渴得昏了过去。',
    loss: { hurt: 1, money: 20 },
    history: '莫贺延碛「上无飞鸟，下无走兽，复无水草」，玄奘过此几乎渴死。',
  },
  {
    id: 'douchuang',
    name: '豌豆疮',
    cat: 'disease',
    legs: [1, 2],
    text: '凉州城里正闹豌豆疮，驼队里有人发起高热，身上起了疹子。',
    loss: { hurt: 2 },
    history: '天花在晋唐医书里叫「豌豆疮」，常随商旅和军队传开。',
  },
  {
    id: 'shiguo',
    name: '石国兵乱',
    cat: 'bandit',
    legs: [6],
    fromTrip: 7,
    text: '石国和拔汗那打了起来，溃兵沿着商路抢劫过往驼队。',
    loss: { cargo: 2 },
    history: '天宝年间石国与拔汗那交恶，唐朝站在拔汗那一边，后来高仙芝出兵讨伐石国。',
  },
  {
    id: 'guanyi',
    name: '馆驿歇脚',
    cat: 'good',
    legs: [1, 2],
    text: '过所齐全，驿长让驼队在馆驿歇了两天，伤者也养好了。',
    good: 'heal',
    goodText: '受伤的人都好了，每人补一半技能格',
    history: '唐代大约三十里设一驿，持公验、过所的行人可以投宿。',
  },
  {
    id: 'putaojiu',
    name: '高昌葡萄酒',
    cat: 'good',
    legs: [4],
    text: '西州的葡萄熟了，主人家请喝新酿的葡萄酒，又托你捎几坛去龟兹，付了脚钱。',
    good: 'money',
    amount: 60,
    goodText: '得 60 银钱',
    history: '唐太宗平高昌后，从那里得了马乳葡萄和酿酒法，长安才有了葡萄酒。',
  },
  {
    id: 'huxuan',
    name: '胡旋舞',
    cat: 'good',
    legs: [6],
    text: '撒马尔罕城外有人跳起胡旋舞，围看的商人兴致正高，谈起生意格外大方。',
    good: 'festival',
    goodText: '这一程到站卖价 +10%',
    history: '康国、史国等粟特城邦多次向唐朝进献胡旋女，胡旋舞在长安风靡一时。',
  },
  {
    id: 'chiling',
    name: '赤岭互市',
    cat: 'good',
    legs: [1, 2],
    onTrip: 1,
    text: '唐蕃在赤岭开了互市，吐蕃商人拿麝香、牦牛来换丝绢，路上就有人抢着买你的货。',
    good: 'buyer',
    goodText: '当场卖掉 1 驮，出价比终点还高一点',
    history: '开元二十一年（733）唐蕃在赤岭立碑分界，随后在赤岭、甘松岭开设互市。',
  },
  {
    id: 'kuisan',
    name: '粟特溃兵',
    cat: 'bandit',
    legs: [6],
    onTrip: 6,
    text: '撒马尔罕城外到处是大食和突骑施打仗留下的溃兵，三五成群拦路。',
    loss: { cargo: 2 },
    history: '开元十九年（731）大食与突骑施在撒马尔罕附近的隘口激战，双方死伤惨重。',
  },
  {
    id: 'beiting',
    name: '北庭被围',
    cat: 'bandit',
    legs: [3, 4],
    onTrip: 4,
    text: '突骑施骑兵围了北庭，往西州的路上到处是抄掠的游骑。',
    loss: { cargo: 2, hurt: 1 },
    history: '开元二十三年（735）突骑施进攻北庭，被唐军击退。',
  },
  {
    id: 'chishu',
    name: '敕书西去',
    cat: 'good',
    legs: [1, 2],
    onTrip: 4,
    text: '朝廷发敕书责问突骑施，驿骑一路西去，驼队跟着官差走了一程。',
    good: 'convoy',
    goodText: '下一张坏事有官差护着',
    history: '张九龄为玄宗起草的《敕突骑施毗伽可汗书》至今收在《曲江集》里。',
  },
  {
    id: 'cuixiyi',
    name: '吐蕃报复',
    cat: 'bandit',
    legs: [2],
    onTrip: 5,
    text: '河西唐军偷袭了青海的吐蕃营，吐蕃骑兵出来报复，正撞上驼队。',
    loss: { cargo: 2, hurt: 1 },
    history: '开元二十五年（737）河西节度使崔希逸袭破吐蕃于青海西，唐蕃和约破裂。',
  },
  {
    id: 'jieyan',
    name: '河西戒严',
    cat: 'official',
    legs: [1, 2, 3],
    onTrip: 5,
    text: '河西戒严，每过一关都要重验过所，耽搁的日子全得花钱打点。',
    loss: { money: 60 },
    history: '唐蕃开战后，河西诸关对往来商旅盘查极严。',
  },
  {
    id: 'gaijiayun',
    name: '随军西进',
    cat: 'good',
    legs: [4, 5],
    onTrip: 6,
    text: '碛西节度使盖嘉运的大军西进碎叶，驼队跟在军队后面，一路太平。',
    good: 'convoy',
    goodText: '下一张坏事有大军挡着',
    history: '开元二十七年（739）盖嘉运攻破碎叶，擒突骑施可汗吐火仙。',
  },
  {
    id: 'huanghei',
    name: '黄黑二姓',
    cat: 'bandit',
    legs: [4, 5, 6],
    onTrip: 6,
    text: '突骑施黄姓、黑姓两部互相攻杀，散兵见了驼队就抢。',
    loss: { cargo: 2 },
    history: '苏禄死后，突骑施分裂为黄姓、黑姓两部，互相攻战多年。',
  },
  {
    id: 'jincheng',
    name: '告丧使团',
    cat: 'good',
    legs: [1, 2],
    onTrip: 2,
    text: '吐蕃使者来长安报金城公主去世，驼队和使团同行，游骑不敢来犯。',
    good: 'convoy',
    goodText: '下一张坏事有使团护着',
    history: '金城公主嫁吐蕃赞普三十年，开元末年去世，吐蕃遣使来唐告丧。',
  },
  {
    id: 'shulefair',
    name: '疏勒大市',
    cat: 'good',
    legs: [5, 6],
    onTrip: 2,
    text: '碎叶平定，疏勒市上胡商云集，货一亮出来就有人抢。',
    good: 'buyer',
    goodText: '当场卖掉 1 驮，出价比终点还高一点',
    history: '唐平碎叶后，安西四镇商路一度通畅。',
  },
  {
    id: 'guangyuntan',
    name: '广运潭盛会',
    cat: 'good',
    legs: [1, 2],
    onTrip: 3,
    text: '韦坚在长安城东开了广运潭，各地货船摆满土产，城里人人都想买新奇货。',
    good: 'festival',
    goodText: '这一程到站卖价 +10%',
    history: '天宝二载（743）韦坚开广运潭，玄宗登楼观看各郡进献的船货。',
  },
  {
    id: 'zashui',
    name: '新税名目',
    cat: 'official',
    legs: [1, 2, 3],
    onTrip: 3,
    text: '新设的税目一样接一样，关吏照单收钱。',
    loss: { money: 50 },
    history: '天宝初年朝廷用度日增，各地加征杂税。',
  },
  {
    id: 'cefeng',
    name: '册封使者',
    cat: 'good',
    legs: [5, 6],
    onTrip: 7,
    text: '唐朝册封康国王的使者也在路上，驼队跟着册使走，沿途城主都来迎接。',
    good: 'convoy',
    goodText: '下一张坏事有册使护着',
    history: '天宝三载（744）唐册封康国王咄曷为钦化王。',
  },
  {
    id: 'huihe',
    name: '回纥使团',
    cat: 'good',
    legs: [3, 4],
    onTrip: 7,
    text: '新立的回纥可汗派使团去长安，使团里的人看中了你的货。',
    good: 'buyer',
    goodText: '当场卖掉 1 驮，出价比终点还高一点',
    history: '天宝三载（744）回纥骨力裴罗受唐册封为怀仁可汗。',
  },
  {
    id: 'daoge',
    name: '葛逻禄倒戈',
    cat: 'bandit',
    legs: [5, 6],
    onTrip: 8,
    text: '消息传来：葛逻禄临阵倒戈，唐军在怛罗斯大败。葛逻禄骑兵顺路劫掠。',
    loss: { cargo: 2, hurt: 1 },
    history: '天宝十载（751）怛罗斯之战，葛逻禄部临阵倒戈，唐军大败。',
  },
  {
    id: 'zhifang',
    name: '撒马尔罕纸坊',
    cat: 'good',
    legs: [6],
    onTrip: 8,
    text: '撒马尔罕新开了纸坊，听说是唐军俘虏教的手艺，纸价便宜，捎一些路上就能转手。',
    good: 'money',
    amount: 80,
    goodText: '得 80 银钱',
    history: '传说怛罗斯之战后被俘的唐朝工匠把造纸术带到撒马尔罕（此说有争议）；被俘的杜环后来写了《经行记》。',
  },
  {
    id: 'hushang',
    name: '胡商问价',
    cat: 'good',
    legs: [],
    text: '一位赶路的胡商看中了你的货，当场出了个好价。',
    good: 'buyer',
    goodText: '当场卖掉 1 驮，出价比终点还高一点',
    history: '路上互市，见货就买卖。',
  },
];

export type GoodId = 'juan' | 'jin' | 'she' | 'pao' | 'yin' | 'boli' | 'jiao' | 'sese' | 'yu' | 'nao' | 'ci' | 'jing' | 'ma' | 'di' | 'gong';

export interface Good {
  id: GoodId;
  /** Shown before the name wherever goods are listed. */
  emoji: string;
  name: string;
  /** Where it is bought. */
  /** Where it is bought; 'road' goods are only got by barter on the way and sell at either end. */
  from: 'changan' | 'samarkand' | 'road';
  buy: number;
  sell: number;
  note: string;
  /** Luxury: high profit per load, but carrying it can draw extra 招眼 cards. */
  lux?: boolean;
  /** When nobody blocks a card of this kind, one load of this good is spent instead. */
  use?: BlockCategory;
  useText?: string;
  /** On sale only from this round trip on. */
  fromTrip?: number;
  /** Breaks first: any lost load is taken from this good before others. */
  fragile?: boolean;
  /** Carried for someone else: not sold in shops, not for sale or barter, lost first. */
  tribute?: boolean;
  /** Sells for more when a Buddhist is in the caravan. */
  buddhist?: number;
  /** Walks by itself: takes no load slot, at most this many, and one dies on each unblocked weather or disease card. */
  horse?: number;
  /** Special rule in words, for the load page. */
  special?: string;
}

/** Buddhists in the caravan, for scriptures. */
export const BUDDHISTS: PersonId[] = ['guide', 'jade'];

export const GOODS: Good[] = [
  {
    id: 'juan',
    emoji: '🧵',
    name: '绢',
    from: 'changan',
    buy: 30,
    sell: 75,
    use: 'official',
    useText: '没人挡官府时，交 1 驮绢抵掉',
    note: '平纹素绢，唐人也拿它当钱用，交税、付工钱都行。',
  },
  {
    id: 'she',
    emoji: '🦌',
    name: '麝香',
    from: 'changan',
    buy: 70,
    sell: 160,
    use: 'disease',
    useText: '没人挡疾病时，用 1 驮当药，没人受伤',
    note: '轻而贵，远销波斯、大食，本身也是一味药。',
  },
  { id: 'jin', emoji: '🧣', name: '蜀锦', from: 'changan', buy: 110, sell: 230, note: '成都织的彩锦，西方贵人最爱。' },
  { id: 'pao', emoji: '👘', name: '织成锦袍', from: 'changan', buy: 300, sell: 600, lux: true, note: '整幅织出花样的锦袍，一件抵几十匹绢，只有王公穿得起。' },
  {
    id: 'jiao',
    emoji: '🧂',
    name: '胡椒',
    from: 'samarkand',
    buy: 35,
    sell: 85,
    use: 'disease',
    useText: '没人挡疾病时，用 1 驮入药，没人受伤',
    note: '从天竺转来，长安贵人厨房必备，医书里也拿它治寒症。',
  },
  { id: 'boli', emoji: '🥃', name: '玻璃器', from: 'samarkand', buy: 60, sell: 135, note: '萨珊风格的玻璃碗，唐人叫琉璃。' },
  {
    id: 'yin',
    emoji: '🥄',
    name: '银器',
    from: 'samarkand',
    buy: 100,
    sell: 210,
    use: 'official',
    useText: '没人挡官府时，送 1 驮给官吏了事',
    note: '粟特银匠打的杯盘，长安贵人宴席上常见，也是送礼的硬通货。',
  },
  { id: 'sese', emoji: '💎', name: '瑟瑟', from: 'samarkand', buy: 260, sell: 540, lux: true, note: '青金石一类的蓝宝石，唐人叫瑟瑟，贵人拿来镶带銙和发簪。' },
  { id: 'yu', emoji: '🟢', name: '于阗玉', from: 'road', buy: 0, sell: 220, note: '于阗河里捞出的璞玉，长安、撒马尔罕都抢着要。' },
  { id: 'nao', emoji: '🧪', name: '硇砂', from: 'road', buy: 0, sell: 110, note: '龟兹山里采的硇砂，能入药，也是银匠焊接用的药粉。' },
  {
    id: 'ci',
    emoji: '🥣',
    name: '邢窑白瓷',
    from: 'changan',
    buy: 360,
    sell: 760,
    fromTrip: 6,
    lux: true,
    fragile: true,
    special: '易碎：路上丢货时先碎瓷器',
    note: '河北邢窑的白瓷，类银类雪，唐人说「天下无贵贱通用之」。',
  },
  {
    id: 'jing',
    emoji: '📜',
    name: '写经',
    from: 'changan',
    buy: 140,
    sell: 250,
    fromTrip: 6,
    buddhist: 0.3,
    special: '队里有佛教徒（白苏伐、尉迟苏罗）时卖价 +30%',
    note: '长安寺院抄写的佛经卷子，西域的寺院和施主肯出高价。',
  },
  {
    id: 'ma',
    emoji: '🐎',
    name: '拔汗那马',
    from: 'samarkand',
    buy: 400,
    sell: 900,
    fromTrip: 6,
    lux: true,
    horse: 2,
    special: '自己走，不占驮位，最多 2 匹；没挡住的天气或疾病牌会死一匹（骨咄禄在队里时不会）',
    note: '拔汗那（今费尔干纳）的好马，唐人视为汗血马的后代，长安贵人争相购买。',
  },
  {
    // id 'di' kept so saves from the 底也伽 days still load.
    id: 'di',
    emoji: '🪙',
    name: '拂菻金钱',
    from: 'samarkand',
    buy: 170,
    sell: 320,
    fromTrip: 6,
    use: 'bandit',
    useText: '没人挡盗匪时，拿 1 袋金钱当买路钱',
    note: '拂菻（东罗马）的金币，在西域辗转流通。唐墓里常出土这种金币，长安人当宝贝收藏。',
  },
  {
    id: 'gong',
    emoji: '🎁',
    name: '康国贡品',
    from: 'samarkand',
    buy: 0,
    sell: 0,
    lux: true,
    tribute: true,
    special: '替康国王押送，不能卖、不能换，丢货时先丢它',
    note: '骏马的金鞍、锁子甲、金桃种子，装在贴了封条的驮箱里，送到长安鸿胪寺。',
  },
];

export const GOOD = Object.fromEntries(GOODS.map((g) => [g.id, g])) as Record<GoodId, Good>;

export interface MarketCard {
  id: string;
  name: string;
  city: 'changan' | 'samarkand';
  text: string;
  sell?: Partial<Record<GoodId, number>>;
  buy?: Partial<Record<GoodId, number>>;
  history?: string;
}

export const MARKETS: MarketCard[] = [
  {
    id: 'junzi',
    name: '军资练西运',
    city: 'samarkand',
    text: '唐军发军饷的绢帛大批流到西边，绢价被压低了。',
    sell: { juan: 0.6 },
    history: '唐朝每年向安西、北庭输送大量绢帛作军费。',
  },
  {
    id: 'zhanluan',
    name: '战乱物价飞涨',
    city: 'samarkand',
    text: '城外又在打仗，银匠和琉璃作坊都关了门，西货买价涨了三成。',
    buy: { yin: 1.3, boli: 1.3, jiao: 1.3 },
    history: '730 年代粟特人多次起兵反抗大食。',
  },
  { id: 'pingchang-s', name: '平常年景', city: 'samarkand', text: '市面平稳，价钱照旧。' },
  {
    id: 'hufeng',
    name: '长安胡风正盛',
    city: 'changan',
    text: '贵人宴席流行胡食胡器，银器和琉璃抢着要。',
    sell: { yin: 1.3, boli: 1.3 },
    history: '盛唐长安流行胡服、胡食、胡乐。',
  },
  {
    id: 'chuandao',
    name: '胡椒船到',
    city: 'changan',
    text: '广州来的海船运到一大批胡椒，长安胡椒价跌了。',
    sell: { jiao: 0.7 },
    history: '唐代海路贸易经广州进来大量香料。',
  },
  { id: 'pingchang-c', name: '平常年景', city: 'changan', text: '市面平稳，价钱照旧。' },
];

export const START_MONEY = 600;

export type Mode = 'peace' | 'chaos';
/** Difficulty, picked when a game starts. `bad` multiplies how often bad cards come. */
export const MODES: Record<Mode, { name: string; text: string; start: number; bad: number; /** Starts with the two trips with the master. */ practice: boolean }> = {
  peace: { name: '太平年景', text: '开元盛世，路上太平些。先用师傅的钱学两趟，可以跳过。', start: 900, bad: 0.75, practice: true },
  chaos: { name: '乱世', text: '马贼、风沙、官吏一个比一个狠，本钱也少。没有学艺，直接上路。', start: 500, bad: 1.3, practice: false },
};
/** Earned by the shop in Chang'an's West Market while the caravan is away. */
export const SHOP_INCOME = 200;
export const BASE_CAPACITY = 8;

/** Trip 7: the king of Kang (Samarkand) asks you to carry his tribute home to Chang'an. */
export const TRIBUTE = {
  trip: 7,
  loads: 4,
  reward: 3000,
  penalty: 1000,
  title: '康国王托你押送贡品',
  text: '康国王咄曷刚受了唐朝「钦化王」的册封，要遣使谢恩。使者把贡品托给你的驼队：4 驮，贴着封条，不能卖也不能换。全数送到长安，鸿胪寺重赏 3000 银钱，下一趟还发文书，沿途官吏不敢刁难；少一驮少一分赏；一驮都没送到，要罚 1000。',
  history: '天宝三载（744）唐玄宗册封康国王咄曷为钦化王；天宝年间康国屡次遣使入贡。',
};

/** Trip 8: the Anxi protectorate levies caravans for the army. Choose in camp before leaving. */
export const LEVY = {
  trip: 8,
  slots: 3,
  title: '安西都护府征调',
  text: '高仙芝要领兵西征，四镇征发人马粮草。驼队要么在去程让出 3 驮位替官军把粮运到安西（回程驮位就空出来了），要么派一个人随军当差，这一趟来回都少带一人。',
  history: '天宝年间高仙芝几次西征（小勃律、石国、怛罗斯），安西四镇每次都大举征发。',
};
export const TRIPS = 8;
/** One more seat in the caravan: bought once in camp, from the camp after this round trip on. */
export const SEAT_COST = 4500;
/** The bought camel also carries this many loads. */
export const SEAT_CARGO = 2;
export const SEAT_FROM_TRIP = 3;
/** Silver spent on food and water per leg. */
export const FOOD = 5;
/** Skill slots of a blocker at level 1..3: each slot stops one bad card per one-way journey. */
/** Silver for medicine each time someone is hurt. */
export const HURT_COST = 25;

export const RATINGS: { min: number; name: string; text: string }[] = [
  { min: 35000, name: '萨宝之首', text: '你的名字传遍了从长安到撒马尔罕的每一座祆祠。' },
  { min: 15000, name: '大贾', text: '西市的人都知道你的铺子，长安胡商以你为首。' },
  { min: 0, name: '行商', text: '八趟走下来，有赚，够一家人过日子。' },
  { min: -Infinity, name: '折本客', text: '这条路太难走了，八趟下来连本都没保住。' },
];

/** 阅历 needed for level 2 and level 3. Paid from the person's own 阅历 first, then from the shared pool. */
export const UPGRADE_XP = [4, 7, 11, 16];
/** Shared 阅历 the caravan gains each round trip, free to spend on anyone. */
export const POOL_PER_TRIP = 6;
/** 阅历 every member who went on the round trip gains. */
export const MEMBER_XP = 1;
/** People who carry instead of block get 1 阅历 per this many loads delivered on each one-way journey. */
export const CARRY_XP_LOADS = 5;
export interface Situation {
  years: string;
  title: string;
  text: string;
  history: string;
  /** Card weight multipliers for this round trip. */
  weight: Record<string, number>;
  /** Kinds of trouble to expect, for the team screen. */
  expect: Category[];
  /** Card weights on the way home, replacing `weight` (missing: same as the way out). */
  backWeight?: Record<string, number>;
  backText?: string;
  /** Extra fine for officials this trip. */
  fine?: number;
  /** Chance per leg of one extra bad card of any kind: the later trips are rougher everywhere. */
  rough?: number;
  /** Dangerous legs this round trip: each draws one extra card of a kind of trouble. */
  perils?: Peril[];
}

/** A leg made worse by the times: one extra card of `cat` there. */
export interface Peril {
  /** Legs 1..6. */
  legs: number[];
  /** Only one way (missing: both ways). */
  dir?: 'out' | 'back';
  cat: Category;
  why: string;
}

/** One per round trip, following what happened in those years. */
export const SITUATIONS: Situation[] = [
  {
    years: '开元中',
    title: '唐蕃议和，河西太平',
    text: '唐和吐蕃正在议和，河西道上难得太平，赤岭还开了互市。头一趟出门，正是好时候。',
    history: '开元十七年（729）起唐蕃重开和议，二十一年（733）在赤岭立碑分界，并开互市。',
    weight: { tubo: 0.2, jieban: 1.5, hushang: 1.5 },
    expect: ['weather'],
  },
  {
    years: '开元中',
    title: '开元盛世，胡商云集',
    text: '四海升平，西域诸国的商人络绎于道，路上处处有人问价、结伴。只是驿路上人多，难免有人生病。',
    history: '开元年间唐朝国力鼎盛，安西四镇商路通畅，长安西市胡商云集。',
    weight: { jieban: 2, hushang: 2, liji: 1.5, mazei: 0.5, tuqishi: 0.4 },
    expect: ['disease'],
  },
  {
    years: '开元末',
    title: '长安胡风正盛',
    text: '长安城里胡服、胡食、胡乐正时兴，贵人们争着买西域的新奇货。关上的税钱倒是一年比一年多。',
    history: '唐人记开元、天宝年间「太常乐尚胡曲，贵人御馔尽供胡食，士女皆竟衣胡服」。',
    weight: { hushang: 1.5, guosuo: 1.5, mazei: 0.6 },
    expect: ['official'],
  },
  {
    years: '734—735',
    title: '突骑施寇北庭',
    text: '突骑施可汗苏禄和唐翻了脸，骑兵南下抄掠，安西各镇都在调兵征粮，关上盘查也紧了。',
    history: '735 年突骑施进攻北庭，被唐军击退；安西四镇随之戒备。',
    weight: { tuqishi: 3, zhengdiao: 3, guosuo: 1.5, mazei: 1.5 },
    expect: ['bandit', 'official'],
    fine: 20,
    perils: [{ legs: [4], cat: 'bandit', why: '突骑施骑兵越天山南下抄掠' }],
  },
  {
    years: '736—737',
    title: '唐蕃再战，河西戒严',
    text: '唐军偷袭吐蕃，和约破裂，河西又成了战场。关津层层勘验过所、加征税钱，吐蕃游骑出没祁连山口。这一年冬天又格外冷。',
    history: '737 年河西节度使崔希逸袭击吐蕃，赤岭之盟破裂；同年突骑施在吐火罗被大食击败，苏禄不久被杀。',
    weight: { tubo: 4, guosuo: 2.5, daxue: 2, chunhong: 2, dashi: 0.5 },
    rough: 0.3,
    expect: ['official', 'bandit', 'weather'],
    fine: 30,
    perils: [{ legs: [2], cat: 'bandit', why: '吐蕃游骑出没祁连山口' }],
  },
  {
    years: '738—739',
    title: '苏禄被杀，突骑施大乱',
    text: '突骑施可汗苏禄被部将杀死，各部互相攻杀，散兵游勇满碛西都是。唐军趁乱西进。',
    history: '738 年苏禄被突骑施大首领所杀，部落分裂；739 年碛西节度使盖嘉运攻破碎叶，擒突骑施可汗吐火仙。',
    weight: { mazei: 3, tuqishi: 2, dashi: 1 },
    rough: 0.4,
    expect: ['bandit'],
    perils: [{ legs: [5], cat: 'bandit', why: '突骑施散兵游勇满碛西都是' }],
  },
  {
    years: '744—745',
    title: '回纥代突厥，草原大乱',
    text: '回纥联合葛逻禄、拔悉密灭了后突厥，漠北换了主人。溃散的突厥部众四处抄掠，商路上马贼骤增。天宝三载起，年也改叫「载」了。',
    history: '744 年回纥骨力裴罗自立为可汗，745 年杀后突厥最后一位可汗，后突厥汗国亡；天宝三载（744）改「年」为「载」。',
    weight: { mazei: 2.5, tuqishi: 2, jieban: 0.6 },
    rough: 0.5,
    expect: ['bandit', 'weather'],
    perils: [{ legs: [4], cat: 'bandit', why: '溃散的突厥部众越天山南下' }],
  },
  {
    years: '天宝末',
    title: '高仙芝西征，怛罗斯兵败',
    text: '高仙芝灭了石国，又领安西兵马和拔汗那、葛逻禄的援军西进，到怛罗斯迎战大食。四镇大举征发人马粮草，关津盘查极严。',
    history: '天宝六载（747）高仙芝远征小勃律；九载（750）讨石国；十载（751）在怛罗斯与大食交战，葛逻禄临阵倒戈，唐军大败。',
    weight: { zhengdiao: 3, guosuo: 2, tubo: 0.4, daxue: 1.5 },
    backWeight: { mazei: 3, tuqishi: 2.5, dashi: 2.5, shiguo: 2, tubo: 1, zhengdiao: 1, jieban: 0.5 },
    backText: '回程：唐军在怛罗斯大败，溃兵和马贼四出抄掠，盗匪比去程多得多。',
    rough: 0.6,
    expect: ['official', 'weather', 'bandit'],
    fine: 40,
    perils: [{ legs: [6, 5], dir: 'back', cat: 'bandit', why: '怛罗斯溃兵四出抄掠' }],
  },
];

/** Why someone from the last caravan cannot come on the next round trip. One is drawn at each camp. */
export const AWAY: Record<PersonId, { title: string; text: string; history: string }> = {
  camel: {
    title: '部落转场',
    text: '伊州草场的雪下得早，族里要赶着畜群往南转场，头人捎信叫骨咄禄回去帮忙。',
    history: '突厥等游牧部落随季节在冬夏牧场之间迁徙，伊州（今哈密）一带是唐与突厥诸部交错之地。',
  },
  smith: {
    title: '女儿出嫁',
    text: '何十三娘的女儿许给了西市一户康姓人家，婚事要她亲自操办，这一趟走不开。',
    history: '长安、洛阳的粟特人多在本族之间通婚，出土墓志里常见何、康、安、史等姓互相嫁娶。',
  },
  guard: {
    title: '被征防秋',
    text: '凉州来了文书：吐蕃秋高马肥，旧日的镇兵都要回营防秋，张怀义推不掉。',
    history: '唐代每到秋天就从各地调兵到西北边境防备吐蕃入寇，叫作「防秋」。',
  },
  interp: {
    title: '官府借调',
    text: '西州都督府来了胡使，缺会说龟兹话的人，把米娑匐借去当译语人。',
    history: '唐代鸿胪寺和边州官府都设有「译语人」，吐鲁番文书里能见到官府雇用胡人译语人的记录。',
  },
  guide: {
    title: '回乡供养',
    text: '白家在克孜尔新开了一个石窟，族中长辈要他回龟兹，一起请画匠、供养僧人。',
    history: '龟兹王族和豪族出资开凿、供养克孜尔等石窟，壁画上常画有供养人像。',
  },
  doctor: {
    title: '入宫侍疾',
    text: '宫里有位亲王病了，太医署束手，派人到波斯寺请安诺娑去诊治。',
    history: '开元二十九年（741），景教僧崇一为玄宗之兄宁王李宪治病，得到厚赏，可见当时景教医僧出入宫廷。',
  },
  archer: {
    title: '部落迁牧',
    text: '炽俟部要往西边的草场迁，族里的青壮都得回去护着帐篷和羊群。',
    history: '葛逻禄分谋落、炽俟、踏实力三姓，原在金山（阿尔泰山）以西、北庭一带游牧，八世纪中叶逐渐西迁。',
  },
  jade: {
    title: '随使入贡',
    text: '于阗王遣使来长安进贡美玉，使团缺懂行的人，尉迟苏罗被叫去帮着点验贡玉。',
    history: '于阗是安西四镇之一，王族姓尉迟，唐代多次遣使入朝进贡玉石。',
  },
};
