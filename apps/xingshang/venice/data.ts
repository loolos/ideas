// Level 2 「圣马可商船」: ports, goods, crew, posts and numbers. Years stay out of the UI.

export type PortId = 'V' | 'C' | 'A' | 'K' | 'T';
export type Stat = 'body' | 'mind' | 'nerve' | 'tongue';
export type CrewId = 'luka' | 'manoli' | 'stefan' | 'jacob' | 'bene' | 'sofia' | 'joao';
export type Post = 'nav' | 'bos' | 'gun' | 'scr' | 'doc';
/** What a card threatens. 'calm' (no wind, leaks) has no post of its own. */
export type Kind = Post | 'calm';
export type GoodId = 'cloth' | 'copper' | 'wine' | 'cheese' | 'pepper' | 'incense' | 'silk' | 'fur' | 'gold' | 'leather' | 'glass' | 'icon' | 'porcelain' | 'book' | 'feather';

export const TRIPS = 10;
export const START_MONEY = 300;
export const SHOP_INCOME = 20;
export const MAX_BUY = 4;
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
  name: string;
  lon: number;
  lat: number;
  goods: [GoodId, GoodId];
  note: string;
}
export const PORTS: Record<PortId, Port> = {
  V: { id: 'V', name: '威尼斯', lon: 12.35, lat: 45.43, goods: ['cloth', 'copper'], note: '母港，香料和生丝的大买家' },
  C: { id: 'C', name: '坎迪亚', lon: 25.13, lat: 35.33, goods: ['wine', 'cheese'], note: '克里特岛上的威尼斯属地，靠岸免费修船，伤病全好' },
  A: { id: 'A', name: '亚历山大港', lon: 29.9, lat: 31.18, goods: ['pepper', 'incense'], note: '香料最便宜，海关也最难缠' },
  K: { id: 'K', name: '君士坦丁堡', lon: 28.98, lat: 41.03, goods: ['silk', 'fur'], note: '丝和毛皮的集散地，沿途海盗多' },
  T: { id: 'T', name: '突尼斯', lon: 10.2, lat: 36.8, goods: ['gold', 'leather'], note: '沙漠商队把金砂带到这里' },
};
export const PORT_IDS: PortId[] = ['V', 'C', 'A', 'K', 'T'];

export interface Good {
  id: GoodId;
  name: string;
  from: PortId;
  buy: number;
  sell: Partial<Record<PortId, number>>;
  /** Only on sale when the port's news says so. */
  rare?: boolean;
}
export const GOODS: Record<GoodId, Good> = {
  cloth: { id: 'cloth', name: '呢绒', from: 'V', buy: 40, sell: { C: 62, A: 70, K: 60, T: 76 } },
  copper: { id: 'copper', name: '铜锭', from: 'V', buy: 70, sell: { C: 96, A: 112, K: 110, T: 112 } },
  wine: { id: 'wine', name: '甜酒', from: 'C', buy: 30, sell: { V: 62, A: 56, K: 72, T: 60 } },
  cheese: { id: 'cheese', name: '奶酪', from: 'C', buy: 15, sell: { V: 30, A: 44, K: 36, T: 36 } },
  pepper: { id: 'pepper', name: '胡椒', from: 'A', buy: 80, sell: { V: 130, C: 110, K: 116, T: 132 } },
  incense: { id: 'incense', name: '乳香', from: 'A', buy: 35, sell: { V: 60, C: 50, K: 50, T: 54 } },
  silk: { id: 'silk', name: '生丝', from: 'K', buy: 90, sell: { V: 132, C: 120, A: 130, T: 140 } },
  fur: { id: 'fur', name: '毛皮', from: 'K', buy: 35, sell: { V: 56, C: 50, A: 62, T: 50 } },
  gold: { id: 'gold', name: '金砂', from: 'T', buy: 100, sell: { V: 146, C: 132, A: 150, K: 140 } },
  leather: { id: 'leather', name: '皮革', from: 'T', buy: 45, sell: { V: 62, C: 60, A: 84, K: 74 } },
  glass: { id: 'glass', name: '水晶玻璃', from: 'V', buy: 130, sell: { C: 195, A: 235, K: 225, T: 230 }, rare: true },
  icon: { id: 'icon', name: '圣像画', from: 'C', buy: 110, sell: { V: 200, K: 180 }, rare: true },
  porcelain: { id: 'porcelain', name: '中国瓷器', from: 'A', buy: 150, sell: { V: 265, C: 210, K: 245, T: 220 }, rare: true },
  book: { id: 'book', name: '希腊手稿', from: 'K', buy: 140, sell: { V: 270, C: 215 }, rare: true },
  feather: { id: 'feather', name: '鸵鸟羽毛', from: 'T', buy: 120, sell: { V: 220, C: 175, K: 205 }, rare: true },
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

export interface Person {
  id: CrewId;
  name: string;
  role: string;
  glyph: string;
  color: string;
  stats: Record<Stat, number>;
  bio: string;
  pitch?: string;
}
const s = (body: number, mind: number, nerve: number, tongue: number) => ({ body, mind, nerve, tongue });
export const CREW: Record<CrewId, Person> = {
  luka: { id: 'luka', name: '卢卡', role: '老水手', glyph: '卢', color: '#2f6f8f', stats: s(5, 1, 3, 1), bio: '扎达尔渔民的儿子，十四岁上船。弟弟和他同船，在一场风暴里落了海，从此每逢起风他都第一个上甲板。挣的钱大半寄给母亲。' },
  manoli: { id: 'manoli', name: '马诺利', role: '希腊领航员', glyph: '马', color: '#4b7a4a', stats: s(2, 4, 2, 3), bio: '坎迪亚人，妻子和女儿守着城外一小片葡萄园。他认得爱琴海每一处浅滩，却常说自己认不得女儿又长高了多少。' },
  stefan: { id: 'stefan', name: '斯特凡', role: '山民弩手', glyph: '斯', color: '#a0432f', stats: s(3, 1, 5, 1), bio: '家乡在阿尔巴尼亚的克鲁亚附近，奥斯曼大军围城那年，他的村子烧了。他随难民到了威尼斯的属地，靠一手好弩法找到差事。' },
  jacob: { id: 'jacob', name: '雅各布', role: '犹太医生', glyph: '雅', color: '#6a55a8', stats: s(1, 4, 1, 4), bio: '坎迪亚犹太区的医生，年轻时在亚历山大港跟一位埃及医生学过几年，阿拉伯语就是那时学的。上船是为了攒钱，把老师的医书译出来。' },
  bene: { id: 'bene', name: '贝内代托', role: '破落贵族', glyph: '贝', color: '#a87818', stats: s(2, 2, 3, 3), bio: '贵族家的小儿子，在赌桌上输掉了自己那份家产。家里替他还了一次债，条件是他出海，别再回来丢人。' },
  sofia: { id: 'sofia', name: '索菲亚', role: '学者之女', glyph: '索', color: '#a34a78', stats: s(1, 5, 2, 4), bio: '父亲是君士坦丁堡的抄书人兼学者。父亲把最值钱的一箱抄本交给她，让她先走，自己留在了城里。', pitch: '能领航，能看病，也能当书记。' },
  joao: { id: 'joao', name: '若昂', role: '葡萄牙水手', glyph: '若', color: '#2f7d6e', stats: s(5, 2, 4, 2), bio: '跟船去过西非海岸。他总说海岸一直往南延伸，没人见过尽头，别人都当他吹牛。', pitch: '能顶水手长或弩手长，货舱还能多装 1 份。' },
};
export const LEADER = { name: '马林·丰塔纳', glyph: '马', color: '#7a2f2a' };
export const STARTERS: CrewId[] = ['luka', 'manoli', 'stefan', 'jacob', 'bene'];
export const RECRUITS: CrewId[] = ['sofia', 'joao'];

export interface Era {
  title: string;
  text: string;
  tip: string;
  history: string;
  /** Extra weight for a kind, on every route or only on routes touching `port`. */
  more?: { kind: Kind; mult: number; port?: PortId }[];
}
const QUIET: Era = {
  title: '风平浪静',
  text: '威尼斯的商船在东地中海来来往往，海上难得太平。',
  tip: '领航和水手长都派上人，就不会有损失。',
  history: '威尼斯在爱琴海沿岸有一串属地和商站，克里特岛是其中最大的一块。',
};
export const ERAS: Era[] = [
  QUIET,
  { ...QUIET, text: '第一趟顺利，码头上的人开始记住你的船。' },
  { title: '爱琴海有海盗', text: '几条船在岛屿之间被劫，各家商船都在找会使弩的人。', tip: '新岗位：弩手长。三个岗位都派上人。', history: '爱琴海岛屿多、水道窄，中世纪一直是海盗出没的地方。' },
  { title: '苏丹的海关', text: '埃及的税吏查得更细，港口之间也开始流传热病。', tip: '书记和船医开放。五个岗位最多派三个人，要决定这趟不防什么。', history: '统治埃及的马穆鲁克苏丹从香料过境贸易里抽重税，还一度把胡椒收归官营。', more: [{ kind: 'scr', mult: 1.4, port: 'A' }] },
  { title: '割喉堡', text: '年轻的苏丹在博斯普鲁斯海峡边修起堡垒，炮口对着过往的船。', tip: '去君士坦丁堡的航线，海盗和海关更凶。', history: '堡垒建成后，威尼斯船长安东尼奥·里佐的运粮船没有停船，被大炮击沉。', more: [{ kind: 'gun', mult: 1.6, port: 'K' }, { kind: 'scr', mult: 1.6, port: 'K' }] },
  { title: '君士坦丁堡陷落', text: '大炮轰开了城墙，拜占庭的千年都城易主。那边的港口暂时去不了。', tip: '君士坦丁堡封港一趟。往西的突尼斯开放了。', history: '围城持续了五十多天。城破那天，几条威尼斯船冲开金角湾逃了出来。' },
  { title: '与苏丹议和', text: '威尼斯和新主人签了约，商船又能进君士坦丁堡，只是海关换了一批人。', tip: '君士坦丁堡重开，那边海关更严。风险整体变难。', history: '城陷第二年，威尼斯就和穆罕默德二世订约，恢复了贸易。', more: [{ kind: 'scr', mult: 1.6, port: 'K' }] },
  { title: '瘟疫又起', text: '好几个港口报告有人发烧、起肿块。威尼斯要求来船先停在检疫岛。', tip: '各条航线疫病更多，船医变得要紧。', history: '威尼斯早在三十年前就把潟湖里的一座小岛改成了检疫站。这一场瘟疫是虚构的。', more: [{ kind: 'doc', mult: 2.5 }] },
  { title: '瘟疫未退', text: '疫情还没过去，水手的工钱涨了，敢出海的船少了。', tip: '各条航线疫病仍然多。', history: '黑死病之后的一百多年里，瘟疫隔些年就会在地中海港口重来一次。', more: [{ kind: 'doc', mult: 2.5 }] },
  { title: '最后一趟', text: '你打算跑完这一趟就上岸，把船交给年轻人。', tip: `到港后舱里的货全部卖掉。停在威尼斯，另有 ${HOME_BONUS} 杜卡特贺礼。`, history: '许多威尼斯商人年轻时随船奔走，中年以后留在里亚尔托桥边，靠代理人做海外生意。' },
];

/** Forecast difficulty range and how far the real one may stray, by trip. */
export const DIFFICULTY = (trip: number): { lo: number; hi: number; spread: number } =>
  trip <= 3 ? { lo: 11, hi: 15, spread: 1 } : trip <= 6 ? { lo: 15, hi: 22, spread: 2 } : { lo: 18, hi: 26, spread: 2 };

export const RATINGS = [
  { min: 2700, name: '里亚尔托的大商人', text: '桥头的人都认得你的船旗，银行家见你先摘帽子。' },
  { min: 1800, name: '殷实船东', text: '你换了一条更大的船，还清了所有的账。' },
  { min: 850, name: '老练船长', text: '没有发大财，但船在，人也在。' },
  { min: 0, name: '勉强靠岸', text: '十趟下来，钱袋和出发时差不多轻。海总是有下一次的。' },
];
