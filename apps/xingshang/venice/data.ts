// Level 2 「圣马可商船」: ports, goods, crew, posts and numbers. Years stay out of the UI.

export type PortId = 'V' | 'C' | 'A' | 'K' | 'T';
export type Stat = 'body' | 'mind' | 'nerve' | 'tongue';
export type CrewId = 'luka' | 'manoli' | 'stefan' | 'jacob' | 'bene' | 'sofia' | 'joao';
export type Post = 'nav' | 'bos' | 'gun' | 'scr' | 'doc';
/** What a card threatens. 'calm' (no wind, leaks) has no post of its own. */
export type Kind = Post | 'calm';
export type GoodId = 'cloth' | 'copper' | 'wine' | 'cheese' | 'pepper' | 'incense' | 'silk' | 'fur' | 'gold' | 'leather' | 'glass' | 'icon' | 'porcelain' | 'book' | 'feather' | 'arms' | 'ladanum' | 'gems' | 'alum' | 'horse';

export const TRIPS = 20;
export const START_MONEY = 300;
export const SHOP_INCOME = 20;
export const MAX_BUY = 4;
/** Work the Venice yard can do on the hold, in order, one per stay. Each adds room and lets the ship buy one more of every ordinary good. */
export const REFITS: { name: string; from: number; cost: number; what: string; why: string }[] = [
  {
    name: '加高货舱', from: 4, cost: 150,
    what: '把船舷接高一截，舱里再搭一层隔板，下面放桶和铜锭，上面放怕压的布包和香料。',
    why: '圆帆船靠肚子大赚钱，多装一层货，水手却不用多雇。威尼斯怕船主贪心，早就规定商船两侧要画十字记号，水没过记号就是超载，要受罚。所以想多装，得先把船改好。',
  },
  {
    name: '甲板搭货棚', from: 8, cost: 400,
    what: '在甲板后半截搭一座木棚，蒙上涂过沥青的帆布，轻的货可以堆在里面。',
    why: '当时的大商船越造越高，船头船尾都有好几层木楼，既能放货住人，打起来也能居高临下。国营船厂主要造桨帆船，圆帆船多半由城里的私人船坞修造，船主自己出钱，想怎么改就跟工匠商量。',
  },
];
/** How many times the stat of the person at the post counts against the trouble that post guards against. */
export const POST_TIMES = 3;

/** Units the ship holds before any refit; it grows only in the yard. */
export const HOLD = 6;
export const REFIT_ROOM = 3;

/** After the second refit a full ship sits deep: with this many units or more, some harbours put it through one more test on arrival. */
export const DEEP_HOLD = 2;
export const DEEP_LOAD = 10;
export interface Shoal {
  /** Both count, summed over the crew; the person at the post for either stat counts POST_TIMES in it. */
  stats: [Stat, Stat];
  /** Middle of the difficulty at DEEP_LOAD; every further unit adds DEEP_STEP. */
  need: number;
  title: string;
  text: string;
  history: string;
  ok: string;
}
export const DEEP_STEP = 2;
export const DEEP_SPREAD = 3;
export const DEEP_FEE = 60;
export const SHOALS: Partial<Record<PortId, Shoal>> = {
  V: {
    stats: ['mind', 'body'], need: 49, title: '潟湖口的沙洲',
    text: '船装得太沉，龙骨几乎蹭着沙子。得有人认准水道，还得有人把重货搬上小船，减一减分量。',
    history: '史实：威尼斯的潟湖很浅，能走大船的水道只有几条，沙洲还会移动，进港要靠熟悉水道的领港人。',
    ok: '认准了水道，又卸了几桶到小船上，稳稳进了潟湖',
  },
  A: {
    stats: ['mind', 'nerve'], need: 51, title: '东港的礁石',
    text: '基督徒的船只准停东边的港口，那里水浅礁多。船吃水太深，每一道浪都像要把你按到石头上。',
    history: '史实：当时亚历山大港有东西两个港口，西边更好的那个不让基督徒的船进。',
    ok: '看准浪头，一口气从礁石中间穿了过去',
  },
  T: {
    stats: ['body', 'tongue'], need: 48, title: '浅湖外的驳船',
    text: '城和大海之间隔着一片浅湖，沉甸甸的大船靠不过去。得跟船夫讲好价钱，再把货一包包搬上驳船。',
    history: '史实：突尼斯城在浅湖里侧，大船要停在湖口外面，货物靠小船转运。',
    ok: '价钱讲得公道，货也搬得快，一包没湿',
  },
};
export const STAT_POST: Record<Stat, Post> = { mind: 'nav', body: 'bos', nerve: 'gun', tongue: 'scr' };
/** Rare goods come in ones and twos. */
export const MAX_RARE = 2;
export const REPAIR_COST = 40;
export const MAX_DAMAGE = 3;
export const MAX_POSTED = 3;
/** After this many trips in a row on any post a person must sit one out; counted from trip REST_FROM. */
export const REST_AFTER = 2;
export const REST_FROM = 3;
export const HOME_BONUS = 150;
export const LOAN = 100;
export const LOAN_BACK = 120;
/** Loans the guild will grant in one game. */
export const LOANS = 3;
/** Each unit sold lowers that price here by DROP; it climbs back by RECOVER per trip. */
export const DROP = 0.07;
export const RECOVER = 0.09;
export const MIN_GLUT = 0.3;
export const SWING = 0.25;
/** A port left alone runs short: selling prices rise by SCARCE per trip after the first SCARCE_AFTER trips without a stop, up to SCARCE_MAX. */
export const SCARCE = 0.08;
export const SCARCE_AFTER = 2;
export const SCARCE_MAX = 0.4;

export const STATS: Stat[] = ['body', 'mind', 'nerve', 'tongue'];
export const STAT_NAME: Record<Stat, string> = { body: '体力', mind: '知识', nerve: '胆识', tongue: '口才' };

export const POSTS: { id: Post; name: string; stat: Stat; from: number; guards: string }[] = [
  { id: 'nav', name: '领航', stat: 'mind', from: 1, guards: '暗礁、迷航' },
  { id: 'bos', name: '水手长', stat: 'body', from: 1, guards: '风暴' },
  { id: 'gun', name: '弩手长', stat: 'nerve', from: 3, guards: '海盗' },
  { id: 'scr', name: '书记', stat: 'tongue', from: 4, guards: '海关' },
  { id: 'doc', name: '船医', stat: 'mind', from: 4, guards: '疫病' },
];
export const KIND_STAT: Record<Kind, Stat> = { nav: 'mind', bos: 'body', gun: 'nerve', scr: 'tongue', doc: 'mind', calm: 'body' };
export const KIND_NAME: Record<Kind, string> = { nav: '暗礁', bos: '风暴', gun: '海盗', scr: '海关', doc: '疫病', calm: '无风漏水' };
export const KINDS: Kind[] = ['nav', 'bos', 'gun', 'scr', 'doc', 'calm'];

export interface Port {
  id: PortId;
  emoji: string;
  name: string;
  lon: number;
  lat: number;
  goods: [GoodId, GoodId];
  note: string;
}
export const PORTS: Record<PortId, Port> = {
  V: { id: 'V', emoji: '🛶', name: '威尼斯', lon: 12.35, lat: 45.43, goods: ['cloth', 'copper'], note: '母港，香料和生丝的大买家' },
  C: { id: 'C', emoji: '🏰', name: '坎迪亚', lon: 25.13, lat: 35.33, goods: ['wine', 'cheese'], note: '克里特岛上的威尼斯属地，靠岸免费修船，伤病全好' },
  A: { id: 'A', emoji: '🌴', name: '亚历山大港', lon: 29.9, lat: 31.18, goods: ['pepper', 'incense'], note: '香料最便宜，海关也最难缠' },
  K: { id: 'K', emoji: '⛪', name: '君士坦丁堡', lon: 28.98, lat: 41.03, goods: ['silk', 'fur'], note: '丝和毛皮的集散地，沿途海盗多' },
  T: { id: 'T', emoji: '🐪', name: '突尼斯', lon: 10.2, lat: 36.8, goods: ['gold', 'leather'], note: '沙漠商队把金砂带到这里' },
};
/** The great church of Constantinople becomes a mosque after the city falls. */
export const portEmoji = (p: PortId, trip: number) => (p === 'K' && trip > 6 ? '🕌' : PORTS[p].emoji);
export const PORT_IDS: PortId[] = ['V', 'C', 'A', 'K', 'T'];

export interface Good {
  id: GoodId;
  /** Shown before the name wherever goods are listed. */
  emoji: string;
  name: string;
  from: PortId;
  buy: number;
  sell: Partial<Record<PortId, number>>;
  /** Only on sale when the port's news says so. */
  rare?: boolean;
  /** Late goods with a high margin that change the voyage while any is aboard. */
  risky?: Risky;
}
export interface Risky {
  /** Always on sale at the port of origin from this trip on. */
  since: number;
  /** One more event on the way, of this kind. Difficulty around this for one unit, RISKY_STEP more for each further one; failing it loses all of the good. */
  kind: Kind;
  need: number;
  /** What it is good for: this kind is easier by RISKY_EASE. */
  ease: Kind;
  why: string;
}
export const RISKY_EASE = 3;
export const RISKY_STEP = 2;
/** Risky goods come in small lots. */
export const MAX_RISKY = 3;
export const GOODS: Record<GoodId, Good> = {
  cloth: { id: 'cloth', emoji: '🧶', name: '呢绒', from: 'V', buy: 40, sell: { C: 62, A: 70, K: 60, T: 76 } },
  copper: { id: 'copper', emoji: '🟧', name: '铜锭', from: 'V', buy: 70, sell: { C: 96, A: 112, K: 110, T: 112 } },
  wine: { id: 'wine', emoji: '🍷', name: '甜酒', from: 'C', buy: 30, sell: { V: 62, A: 56, K: 72, T: 60 } },
  cheese: { id: 'cheese', emoji: '🧀', name: '奶酪', from: 'C', buy: 15, sell: { V: 30, A: 44, K: 36, T: 36 } },
  pepper: { id: 'pepper', emoji: '🧂', name: '胡椒', from: 'A', buy: 80, sell: { V: 130, C: 110, K: 116, T: 132 } },
  incense: { id: 'incense', emoji: '🕯️', name: '乳香', from: 'A', buy: 35, sell: { V: 60, C: 50, K: 50, T: 54 } },
  silk: { id: 'silk', emoji: '🧵', name: '生丝', from: 'K', buy: 90, sell: { V: 132, C: 120, A: 130, T: 140 } },
  fur: { id: 'fur', emoji: '🦊', name: '毛皮', from: 'K', buy: 35, sell: { V: 56, C: 50, A: 62, T: 50 } },
  gold: { id: 'gold', emoji: '✨', name: '金砂', from: 'T', buy: 100, sell: { V: 146, C: 132, A: 150, K: 140 } },
  leather: { id: 'leather', emoji: '👢', name: '皮革', from: 'T', buy: 45, sell: { V: 62, C: 60, A: 84, K: 74 } },
  glass: { id: 'glass', emoji: '🔮', name: '水晶玻璃', from: 'V', buy: 130, sell: { C: 195, A: 235, K: 225, T: 230 }, rare: true },
  icon: { id: 'icon', emoji: '🖼️', name: '圣像画', from: 'C', buy: 110, sell: { V: 200, K: 180 }, rare: true },
  porcelain: { id: 'porcelain', emoji: '🥣', name: '中国瓷器', from: 'A', buy: 150, sell: { V: 265, C: 210, K: 245, T: 220 }, rare: true },
  book: { id: 'book', emoji: '📖', name: '希腊手稿', from: 'K', buy: 140, sell: { V: 270, C: 215 }, rare: true },
  feather: { id: 'feather', emoji: '🪶', name: '鸵鸟羽毛', from: 'T', buy: 120, sell: { V: 220, C: 175, K: 205 }, rare: true },
  arms: {
    id: 'arms', emoji: '⚔️', name: '盔甲刀剑', from: 'V', buy: 130, sell: { C: 205, A: 240, T: 232 },
    risky: { since: 10, kind: 'scr', need: 26, ease: 'gun', why: '教会禁止卖兵器给穆斯林，要瞒着官员。碰上海盗，水手也能披挂起来。' },
  },
  alum: {
    id: 'alum', emoji: '🧊', name: '明矾', from: 'K', buy: 100, sell: { V: 195, C: 168, A: 174, T: 178 },
    risky: { since: 11, kind: 'nav', need: 26, ease: 'bos', why: '一袋袋像石头，船沉，容易碰礁。可是压得住舱，风浪里不晃。' },
  },
  ladanum: {
    id: 'ladanum', emoji: '🌿', name: '劳丹脂', from: 'C', buy: 75, sell: { V: 152, A: 148, K: 160, T: 145 },
    risky: { since: 12, kind: 'calm', need: 22, ease: 'doc', why: '树脂遇热就化，会糊住水泵。烧一点熏船舱，据说能防疫病。' },
  },
  gems: {
    id: 'gems', emoji: '💎', name: '珍珠宝石', from: 'A', buy: 180, sell: { V: 340, C: 295, K: 328, T: 310 },
    risky: { since: 13, kind: 'gun', need: 27, ease: 'scr', why: '风声一走漏，海盗就跟上来。不过塞一颗珠子，官员好说话。' },
  },
  horse: {
    id: 'horse', emoji: '🐎', name: '北非骏马', from: 'T', buy: 160, sell: { V: 300, C: 262, A: 272, K: 288 },
    risky: { since: 14, kind: 'doc', need: 26, ease: 'calm', why: '马和人挤在一起，容易闹病。可是能帮着绞水泵、拉缆绳。' },
  },
};
export const GOOD_IDS = Object.keys(GOODS) as GoodId[];

export interface Route {
  /** Cards drawn from trip 4 on. */
  cards: number;
  length: '短途' | '中途' | '远航';
  weight: Record<Kind, number>;
  /** Sea lane from the first port of the key to the second. */
  via: [number, number][];
}
const w = (nav: number, bos: number, gun: number, scr: number, doc: number, calm: number): Record<Kind, number> => ({ nav, bos, gun, scr, doc, calm });
const ADRIATIC: [number, number][] = [[12.75, 45.2], [13.4, 44.6], [15.2, 43.3], [17.2, 42.3], [18.7, 41], [18.9, 40.2]];
const IONIAN: [number, number][] = [[19.1, 39.3], [20, 37.9], [21, 36.7]];
const DARDANELLES: [number, number][] = [[25.7, 39.6], [26.1, 40], [26.4, 40.17], [26.75, 40.42], [27.4, 40.72], [28.3, 40.88], [28.93, 40.96]];
const SICILY: [number, number][] = [[15.3, 36.3], [13.4, 36.8], [11.5, 37.2], [10.9, 37.2], [10.5, 37], [10.36, 36.83]];
/** Keyed by the two ports in PORT_IDS order. */
export const ROUTES: Record<string, Route> = {
  VC: { cards: 3, length: '短途', weight: w(3, 3, 1, 1, 1, 1), via: [...ADRIATIC, ...IONIAN, [22.6, 35.75], [24.1, 35.76], [25.1, 35.55]] },
  VA: { cards: 4, length: '远航', weight: w(2, 3, 2, 4, 3, 2), via: [...ADRIATIC, ...IONIAN, [22.4, 35.5], [23.6, 34.5], [26.5, 33.1], [29.5, 31.4]] },
  VK: { cards: 4, length: '远航', weight: w(3, 1, 3, 3, 1, 2), via: [...ADRIATIC, ...IONIAN, [22.5, 36.3], [23.25, 36.32], [23.7, 36.9], [24.2, 37.6], [24.66, 37.98], [25.3, 38.8], ...DARDANELLES] },
  CA: { cards: 3, length: '短途', weight: w(1, 3, 2, 3, 2, 2), via: [[25.3, 35.55], [26.4, 35.45], [26.6, 35], [28.4, 32.8], [29.75, 31.4]] },
  CK: { cards: 3, length: '短途', weight: w(4, 2, 3, 2, 0, 1), via: [[25.2, 35.6], [25.75, 36.2], [26.15, 36.8], [25.75, 37.4], [25.75, 38.4], [25.7, 39.1], ...DARDANELLES] },
  AK: { cards: 4, length: '远航', weight: w(2, 1, 5, 3, 2, 1), via: [[29.7, 31.5], [28.6, 34], [27.5, 35.8], [26.7, 36.7], [25.85, 37.25], [25.75, 38.4], [25.7, 39.1], ...DARDANELLES] },
  VT: { cards: 3, length: '中途', weight: w(1, 4, 3, 1, 1, 2), via: [...ADRIATIC, [18.6, 39.4], [17.4, 37.8], ...SICILY] },
  CT: { cards: 3, length: '中途', weight: w(1, 4, 3, 0, 2, 2), via: [[25.1, 35.55], [24.1, 35.76], [22.6, 35.75], [19, 35.9], ...SICILY] },
  AT: { cards: 4, length: '远航', weight: w(4, 2, 3, 3, 2, 1), via: [[29.5, 31.5], [25, 32.6], [20, 33.6], [15.5, 34.8], [13, 36], [11.5, 37.1], [10.9, 37.2], [10.5, 37], [10.36, 36.83]] },
  KT: { cards: 4, length: '远航', weight: w(2, 3, 5, 2, 1, 1), via: [...[...DARDANELLES].reverse(), [25.3, 38.8], [24.66, 37.98], [24.2, 37.6], [23.7, 36.9], [23.25, 36.32], [22.5, 36.3], [20, 36.1], ...SICILY] },
};
export const routeKey = (a: PortId, b: PortId) => (PORT_IDS.indexOf(a) < PORT_IDS.indexOf(b) ? a + b : b + a);

/** 索菲亚's father had friends among the Greeks of these ports: with her aboard everything sells for KIN_PAY more there. */
export const KIN_PORTS: PortId[] = ['C', 'K'];
export const KIN_PAY = 0.1;

export interface Person {
  id: CrewId;
  name: string;
  role: string;
  color: string;
  stats: Record<Stat, number>;
  bio: string;
  pitch?: string;
}
const s = (body: number, mind: number, nerve: number, tongue: number) => ({ body, mind, nerve, tongue });
export const CREW: Record<CrewId, Person> = {
  luka: { id: 'luka', name: '卢卡', role: '老水手', color: '#2f6f8f', stats: s(5, 1, 3, 1), bio: '扎达尔渔民的儿子，十四岁上船。弟弟和他同船，在一场风暴里落了海，从此每逢起风他都第一个上甲板。挣的钱大半寄给母亲。' },
  manoli: { id: 'manoli', name: '马诺利', role: '希腊领航员', color: '#4b7a4a', stats: s(2, 4, 2, 3), bio: '坎迪亚人，妻子和女儿守着城外一小片葡萄园。他认得爱琴海每一处浅滩，却常说自己认不得女儿又长高了多少。' },
  stefan: { id: 'stefan', name: '斯特凡', role: '山民弩手', color: '#a0432f', stats: s(2, 1, 4, 4), bio: '家乡在阿尔巴尼亚的克鲁亚附近，奥斯曼大军围城那年，他的村子烧了。他领着一群难民走到威尼斯的属地，一路上跟哨兵讨价还价，练出了一张好嘴。' },
  jacob: { id: 'jacob', name: '雅各布', role: '犹太医生', color: '#6a55a8', stats: s(3, 4, 1, 2), bio: '坎迪亚犹太区的医生，话不多，背着药箱走遍了岛上的山村，腿脚比水手还硬。年轻时在亚历山大港跟一位埃及医生学过几年。上船是为了攒钱，把老师的医书译出来。' },
  bene: { id: 'bene', name: '贝内代托', role: '破落贵族', color: '#a87818', stats: s(2, 2, 3, 3), bio: '贵族家的小儿子，在赌桌上输掉了自己那份家产。家里替他还了一次债，条件是他出海，别再回来丢人。' },
  sofia: { id: 'sofia', name: '索菲亚', role: '学者之女', color: '#a34a78', stats: s(2, 5, 4, 2), bio: '父亲是君士坦丁堡的抄书人兼学者，把最值钱的一箱抄本交给她，让她先走，自己留在了城里。她一个人守着箱子，半夜混上了出港的船。', pitch: `能领航、看病，也敢当弩手长。坎迪亚和君士坦丁堡有她父亲的熟人，那里卖价 +${KIN_PAY * 100}%。` },
  joao: { id: 'joao', name: '若昂', role: '葡萄牙水手', color: '#2f7d6e', stats: s(5, 2, 2, 4), bio: '跟船去过西非海岸，语言不通也能比画着换到东西。他总说海岸一直往南延伸，没人见过尽头。别人都当他吹牛，可又爱听。', pitch: '能顶水手长或书记，货舱还能多装 1 份。' },
};
export const LEADER = { name: '马林·丰塔纳', color: '#7a2f2a' };
export const STARTERS: CrewId[] = ['luka', 'manoli', 'stefan', 'jacob', 'bene'];
export const RECRUITS: CrewId[] = ['sofia', 'joao'];

/** How much harder than usual a kind is on some route: 1 a little, 2 a lot, -1 easier. See HARD. */
export type Hard = -1 | 1 | 2;
export interface Era {
  title: string;
  text: string;
  tip: string;
  history: string;
  /** A kind comes up more often, on every route or only on routes touching `port`. */
  more?: { kind: Kind; mult: number; port?: PortId }[];
  /** Voyages to these ports are rough in these times: which kinds are harder, by how much, and why. At most two ports, so a route with nothing very hard is always left. */
  rough?: Partial<Record<PortId, { kinds: Partial<Record<Kind, Hard>>; why: string }>>;
}
const QUIET: Era = {
  title: '风平浪静',
  text: '威尼斯的商船在东地中海来来往往，海上难得太平。',
  tip: '领航和水手长都派上合适的人，就不会有损失。',
  history: '威尼斯在爱琴海沿岸有一串属地和商站，克里特岛是其中最大的一块。',
};
export const ERAS: Era[] = [
  QUIET,
  { ...QUIET, text: '第一趟顺利，码头上的人开始记住你的船。' },
  { title: '爱琴海有海盗', text: '几条船在岛屿之间被劫，各家商船都在找会使弩的人。', tip: '新岗位：弩手长。三个岗位都派上人。', history: '爱琴海岛屿多、水道窄，中世纪一直是海盗出没的地方。' },
  { title: '苏丹的海关', text: '埃及的税吏查得更细，港口之间也开始流传热病。', tip: '书记和船医开放。五个岗位最多派三个人，要决定这趟不防什么。威尼斯的船厂也能改装货舱了。', history: '统治埃及的马穆鲁克苏丹从香料过境贸易里抽重税，还一度把胡椒收归官营。', more: [{ kind: 'scr', mult: 1.4, port: 'A' }], rough: { A: { kinds: { scr: 2 }, why: '埃及税吏层层盘查，别家船都绕着走。' }, C: { kinds: { doc: 1 }, why: '坎迪亚一带传热病，来船少了一半。' } } },
  { title: '割喉堡', text: '年轻的苏丹在博斯普鲁斯海峡边修起堡垒，炮口对着过往的船。', tip: '去君士坦丁堡的航线，海盗和海关更凶。', history: '堡垒建成后，威尼斯船长安东尼奥·里佐的运粮船没有停船，被大炮击沉。', more: [{ kind: 'gun', mult: 1.6, port: 'K' }, { kind: 'scr', mult: 1.6, port: 'K' }], rough: { K: { kinds: { gun: 2, scr: 1 }, why: '海峡边的炮口对着过往的船，停船还要交钱。' }, A: { kinds: { scr: 1 }, why: '税吏还在加码，好些船改了道。' } } },
  { title: '君士坦丁堡陷落', text: '大炮轰开了城墙，拜占庭的千年都城易主。那边的港口暂时去不了。', tip: '君士坦丁堡封港一趟。往西的突尼斯开放了。', history: '围城持续了五十多天。城破那天，几条威尼斯船冲开金角湾逃了出来。', rough: { A: { kinds: { gun: 2 }, why: '逃难的船和劫船都挤在东边海上。' }, T: { kinds: { nav: 1 }, why: '往西的航线刚开，水手们还没走熟。' } } },
  { title: '与苏丹议和', text: '威尼斯和新主人签了约，商船又能进君士坦丁堡，只是海关换了一批人。', tip: '君士坦丁堡重开，那边海关更严。', history: '城陷第二年，威尼斯就和穆罕默德二世订约，恢复了贸易。', more: [{ kind: 'scr', mult: 1.6, port: 'K' }], rough: { K: { kinds: { scr: 1 }, why: '海关换了一批人，规矩没人说得清。' }, T: { kinds: { gun: 2 }, why: '海盗挪到了西边，见船就追。' } } },
  { title: '瘟疫又起', text: '好几个港口报告有人发烧、起肿块。威尼斯要求来船先停在检疫岛。', tip: '各条航线疫病更多，船医变得要紧。威尼斯的船厂多了第二种改装。', history: '威尼斯早在三十年前就把潟湖里的一座小岛改成了检疫站。', more: [{ kind: 'doc', mult: 2.5 }], rough: { A: { kinds: { doc: 2 }, why: '那边疫情最重，码头几乎空了。' }, V: { kinds: { doc: 1 }, why: '有人发热的船都挤在检疫岛外面。' } } },
  { title: '瘟疫未退', text: '疫情还没过去，水手的工钱涨了，敢出海的船少了。', tip: '各条航线疫病仍然多。', history: '黑死病之后的一百多年里，瘟疫隔些年就会在地中海港口重来一次。', more: [{ kind: 'doc', mult: 2.5 }], rough: { A: { kinds: { doc: 1 }, why: '疫情还没过去，敢去的船很少。' }, C: { kinds: { doc: 2 }, why: '有疫船漂到了克里特附近。' } } },
  { title: '彗星拖着长尾', text: '一颗大彗星挂在夜空里好几个晚上，水手们说这是坏兆头，谁也不愿值夜班。', tip: '各条航线风暴更多。', history: '这颗彗星就是后来说的哈雷彗星。那年夏天，苏丹的大军正在攻打贝尔格莱德，没有打下来。', more: [{ kind: 'bos', mult: 1.6 }], rough: { T: { kinds: { bos: 2 }, why: '西边的风暴一场接一场。' }, A: { kinds: { bos: 1 }, why: '南边海面开阔，起风了没处躲。' } } },
  { title: '希腊南部易主', text: '苏丹的军队进了摩里亚半岛，岛屿之间到处是逃难的船，也混着趁火打劫的船。', tip: '各条航线海盗更多。', history: '拜占庭皇室最后一块像样的领地就是摩里亚。威尼斯还守着半岛南端的科罗尼和莫东两座港口，人称「共和国的双眼」。', more: [{ kind: 'gun', mult: 1.6 }], rough: { K: { kinds: { gun: 2 }, why: '一路要穿过逃难船和劫船。' }, C: { kinds: { gun: 1 }, why: '劫船跟着难民到了克里特附近。' } } },
  { title: '黑海也关上了门', text: '黑海边的小帝国特拉布宗投降了，从波斯来的商队只剩苏丹的关口可走。', tip: '去君士坦丁堡的航线，海关更严。', history: '特拉布宗是拜占庭皇族另立的小国，比君士坦丁堡多撑了八年。', more: [{ kind: 'scr', mult: 1.6, port: 'K' }], rough: { K: { kinds: { scr: 2 }, why: '东边的货都卡在苏丹的关口。' }, A: { kinds: { gun: 1 }, why: '商队改走埃及，海盗也跟了过去。' } } },
  { title: '教皇的明矾', text: '罗马附近挖出了大矿脉。染布少不了明矾，从前大半要向苏丹的地盘买。', tip: '海上难得平静。两国关系越来越僵，想去君士坦丁堡就趁现在，下一趟起封港两趟。', history: '发现矿脉的人向教皇报喜，说这是对土耳其人的一场大胜。教廷后来禁止信徒买土耳其明矾。', rough: { K: { kinds: { scr: 1 }, why: '两国越来越僵，那边处处刁难。' } } },
  { title: '威尼斯对苏丹开战', text: '元老院投票开战。君士坦丁堡的威尼斯人匆匆装船，那边的港口又去不了了。', tip: '君士坦丁堡封港两趟，各条航线海盗更多。', history: '开战的由头之一，是一个奴隶带着主人的钱逃进威尼斯的要塞，威尼斯不肯交人。这一仗打了十六年。', more: [{ kind: 'gun', mult: 1.5 }], rough: { A: { kinds: { gun: 2 }, why: '苏丹的战船在东边海上拦船。' }, C: { kinds: { nav: 1 }, why: '怕招来战船，沿岸的灯火夜里全熄了。' } } },
  { title: '没有出发的十字军', text: '教皇在安科纳等船，要亲自带兵东征。码头上挤满了人，热病也跟着来了。', tip: '君士坦丁堡仍然封港。各条航线疫病更多。', history: '教皇庇护二世带病赶到安科纳，不久就死在那里，东征也散了。', more: [{ kind: 'doc', mult: 1.8 }], rough: { V: { kinds: { doc: 1 }, why: '亚得里亚海挤满东征的船，热病也跟着来了。' }, A: { kinds: { gun: 2 }, why: '苏丹的战船还在东边拦船。' } } },
  { title: '换一面旗进港', text: '仗还在打，生意人先想出了办法：借一面中立的旗，托一位中间人，又能进君士坦丁堡了。', tip: '君士坦丁堡重开，那边海盗和海关都很凶。', history: '史实：打仗时改走中立商人的门路，是各国商人常用的办法。', more: [{ kind: 'gun', mult: 1.6, port: 'K' }, { kind: 'scr', mult: 1.8, port: 'K' }], rough: { K: { kinds: { gun: 1, scr: 2 }, why: '那是敌国的港口，全靠一面借来的旗。' }, T: { kinds: { gun: 1 }, why: '海盗趁着打仗，守在西边。' } } },
  { title: '印出来的书', text: '一位德意志匠人在威尼斯架起印刷机，几个月就印完了从前要抄好几年的书。', tip: '去君士坦丁堡的航线，海盗和海关仍然凶。', history: '施派尔的约翰在威尼斯印出了第一批书，元老院给了他五年专营权，他却第二年就去世了。', more: [{ kind: 'gun', mult: 1.6, port: 'K' }, { kind: 'scr', mult: 1.6, port: 'K' }], rough: { K: { kinds: { gun: 2, scr: 1 }, why: '仗还没打完，借来的旗越来越不管用。' }, C: { kinds: { gun: 1 }, why: '两边的战船在爱琴海来回追逐。' } } },
  { title: '内格罗蓬特陷落', text: '苏丹带着大军和舰队夺走了威尼斯在爱琴海的大岛，海上全是战船。', tip: '各条航线海盗更多，去君士坦丁堡尤其凶。', history: '内格罗蓬特就是今天希腊的埃维亚岛。守了不到一个月，岛城失守，威尼斯举城震动。', more: [{ kind: 'gun', mult: 1.6 }, { kind: 'gun', mult: 1.3, port: 'K' }], rough: { K: { kinds: { gun: 2 }, why: '大岛刚丢，沿路全是战船。' }, C: { kinds: { doc: 1 }, why: '难民挤满了坎迪亚，热病跟着来了。' } } },
  { title: '终于讲和', text: '两边都打累了。威尼斯交出几座城，每年再付一笔钱，换回做生意的权利。', tip: '去君士坦丁堡不再特别凶险。下一趟是最后一趟，进货时想好最后停在哪里。', history: '和约规定威尼斯每年付一万杜卡特。同一年，画家真蒂莱·贝利尼被派去君士坦丁堡，后来给苏丹画了像。', rough: { T: { kinds: { gun: 2 }, why: '仗打完了，没活干的水兵当起海盗，守在西边。' }, A: { kinds: { scr: 1 }, why: '生意都回来了，埃及海关趁机加派人手。' } } },
  { title: '最后一趟', text: '你打算跑完这一趟就上岸，把船交给年轻人。', tip: `到港后舱里的货全部卖掉。停在威尼斯，另有 ${HOME_BONUS} 杜卡特贺礼。`, history: '许多威尼斯商人年轻时随船奔走，中年以后留在里亚尔托桥边，靠代理人做海外生意。', rough: { T: { kinds: { bos: 2 }, why: '季节晚了，西边风浪一天比一天大。' }, A: { kinds: { gun: 1 }, why: '香料船最招人惦记，南边不太平。' } } },
];

/** The trips that teach posting: nothing is safe until someone suitable takes the post, and then it is. */
export const TEACH_UNTIL = 3;
/**
 * Forecast difficulty range and how far the real one may stray. It stays the same from trip 4 to the end; only
 * rough routes (HARD) are harder. A healthy crew with the right person at the post reaches about 25-32.
 */
export const DIFFICULTY = (trip: number, kind?: Kind): { lo: number; hi: number; spread: number } => {
  // Up to TEACH_UNTIL the forecast is set by what the crew can do instead, see `teachRange`.
  if (trip <= TEACH_UNTIL) return { lo: 11, hi: 15, spread: 1 };
  // Calms and leaks have no post that multiplies anyone, so they ask for less.
  const cut = kind === 'calm' ? 7 : 0;
  return { lo: 17 - cut, hi: 25 - cut, spread: 4 };
};
/**
 * Routes the times make rough (`rough` in ERAS, from trip 4): the kinds named there are harder by `up` and the hardest
 * one turns up, and as few ships dare to go, everything sells for `pay` more, by the hardest kind. Other kinds and routes
 * stay as usual. Port news with a `risk` makes that kind a little harder, or a lot when the times do so already.
 * On top of that every route drifts a little each trip, see `rollDrift`.
 */
export const HARD: Record<Hard, { name: string; up: number; pay: number }> = {
  [-1]: { name: '容易些', up: -2, pay: 0 },
  1: { name: '有些难', up: 2, pay: 0.1 },
  2: { name: '非常难', up: 4, pay: 0.25 },
};
/** A voyage with this many events or more is called a busy one. */
export const MANY_CARDS = 4;

export const RATINGS = [
  { min: 9000, name: '里亚尔托的大商人', text: '桥头的人都认得你的船旗，银行家见你先摘帽子。' },
  { min: 6000, name: '殷实船东', text: '你换了一条更大的船，还清了所有的账。' },
  { min: 3000, name: '老练船长', text: '没有发大财，但船在，人也在。' },
  { min: 0, name: '勉强靠岸', text: '一路跑下来，钱袋和出发时差不多轻。海总是有下一次的。' },
];
