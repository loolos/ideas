// Level 2 「圣马可商船」: ports, goods, crew, posts and numbers. Years stay out of the UI.

import { tx } from '../../../shared/i18n';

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
    name: tx('加高货舱', 'Raise the hold'), from: 4, cost: 150,
    what: tx('把船舷接高一截，舱里再搭一层隔板，下面放桶和铜锭，上面放怕压的布包和香料。', 'Build the sides higher and add a second floor in the hold: barrels and copper below, cloth and spices that can’t bear weight above.'),
    why: tx('圆帆船靠肚子大赚钱，多装一层货，水手却不用多雇。威尼斯怕船主贪心，早就规定商船两侧要画十字记号，水没过记号就是超载，要受罚。所以想多装，得先把船改好。', 'A round ship earned with its belly: one more layer of cargo needed no more sailors. Venice feared greedy owners and long ago required a cross painted on each side; if water covered it, the ship was overloaded and fined. So to carry more, the ship must be altered first.'),
  },
  {
    name: tx('甲板搭货棚', 'Deck shelter'), from: 8, cost: 400,
    what: tx('在甲板后半截搭一座木棚，蒙上涂过沥青的帆布，轻的货可以堆在里面。', 'Build a wooden shelter on the after deck and cover it with tarred canvas; light goods can be stacked inside.'),
    why: tx('当时的大商船越造越高，船头船尾都有好几层木楼，既能放货住人，打起来也能居高临下。国营船厂主要造桨帆船，圆帆船多半由城里的私人船坞修造，船主自己出钱，想怎么改就跟工匠商量。', 'Large merchant ships grew ever taller, with several storeys at bow and stern for cargo, quarters and fighting from above. The state shipyard mostly built galleys. Round ships were usually built and mended in private yards, where the owner paid and settled the changes with the shipwrights.'),
  },
];
/** How many times the stat of the person at the post counts against the trouble that post guards against. */
export const POST_TIMES = 3;
/** Trips at one post that each further point of its stat takes. */
export const SKILL_STEPS = [3, 3, 4];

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

/** What a trouble costs when it is not warded off. */
export interface Penalty {
  fee?: number;
  /** Damaged places on the ship. */
  damage?: number;
  /** Units of cargo lost. */
  lose?: number;
  /** People laid low. */
  sick?: number;
  /** The person at the post is hurt. */
  hurt?: boolean;
  /** Share taken off every sale price at the next port. */
  late?: number;
}
/** Points short per step: 1-2 is the first step, 9 or more the last. */
export const GAP_STEP = 2;
export const GAP_NAME = [tx('轻微', 'Slight'), tx('较轻', 'Light'), tx('中等', 'Medium'), tx('较重', 'Heavy'), tx('惨重', 'Severe')];
/** Five steps each, from slight to severe. People are laid low only from the third step, and never more than two at once: losing hands also spoils the next trip. */
export const PENALTIES: Record<Kind | 'draft', Penalty[]> = {
  nav: [{ fee: 30 }, { damage: 1 }, { damage: 1, lose: 1 }, { damage: 2, lose: 1 }, { damage: 2, lose: 2 }],
  bos: [{ fee: 30 }, { lose: 1 }, { sick: 1 }, { sick: 1, lose: 1 }, { sick: 2, lose: 1 }],
  gun: [{ fee: 40 }, { lose: 1 }, { lose: 2 }, { lose: 3 }, { lose: 3, hurt: true }],
  scr: [{ fee: 40 }, { fee: 80 }, { fee: 120 }, { fee: 180 }, { fee: 240 }],
  doc: [{ fee: 30 }, { fee: 60 }, { sick: 1, fee: 60 }, { sick: 1, fee: 120 }, { sick: 2, fee: 120 }],
  calm: [{ late: 0.04 }, { late: 0.08 }, { late: 0.12 }, { late: 0.15 }, { late: 0.15, lose: 1 }],
  draft: [{ fee: 30 }, { fee: 60 }, { fee: 60, damage: 1 }, { fee: 60, damage: 1, lose: 1 }, { fee: 60, damage: 2, lose: 2 }],
};
export const SHOALS: Partial<Record<PortId, Shoal>> = {
  V: {
    stats: ['mind', 'body'], need: 49, title: tx('潟湖口的沙洲', 'Sandbars at the lagoon'),
    text: tx('船装得太沉，龙骨几乎蹭着沙子。得有人认准水道，还得有人把重货搬上小船，减一减分量。', 'The ship is so heavy the keel almost scrapes sand. Someone must know the channel, and others must shift heavy goods into boats.'),
    history: tx('史实：威尼斯的潟湖很浅，能走大船的水道只有几条，沙洲还会移动，进港要靠熟悉水道的领港人。', 'History: the lagoon of Venice is shallow with only a few deep channels, and the sandbars move. Ships relied on pilots who knew them.'),
    ok: tx('认准了水道，又卸了几桶到小船上，稳稳进了潟湖', 'You found the channel, shifted a few barrels into a boat, and slid safely into the lagoon'),
  },
  A: {
    stats: ['mind', 'nerve'], need: 51, title: tx('东港的礁石', 'Rocks in the eastern harbour'),
    text: tx('基督徒的船只准停东边的港口，那里水浅礁多。船吃水太深，每一道浪都像要把你按到石头上。', 'Christian ships may use only the eastern harbour, shallow and full of rocks. This deep in the water, every wave seems to press you onto them.'),
    history: tx('史实：当时亚历山大港有东西两个港口，西边更好的那个不让基督徒的船进。', 'History: Alexandria had two harbours, and Christian ships were not allowed into the better, western one.'),
    ok: tx('看准浪头，一口气从礁石中间穿了过去', 'You picked your wave and shot through between the rocks'),
  },
  T: {
    stats: ['body', 'tongue'], need: 48, title: tx('浅湖外的驳船', 'Barges on the shallow lake'),
    text: tx('城和大海之间隔着一片浅湖，沉甸甸的大船靠不过去。得跟船夫讲好价钱，再把货一包包搬上驳船。', 'A shallow lake lies between city and sea, and a heavy ship can’t cross. Agree a price with the boatmen, then move the bales one by one.'),
    history: tx('史实：突尼斯城在浅湖里侧，大船要停在湖口外面，货物靠小船转运。', 'History: Tunis lies on the inner shore of a shallow lake. Large ships stopped outside and small boats carried the goods.'),
    ok: tx('价钱讲得公道，货也搬得快，一包没湿', 'A fair price and quick hands: not one bale got wet'),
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
export const STAT_NAME: Record<Stat, string> = { body: tx('体力', 'Strength'), mind: tx('知识', 'Knowledge'), nerve: tx('胆识', 'Nerve'), tongue: tx('口才', 'Speech') };

export const POSTS: { id: Post; name: string; stat: Stat; from: number; guards: string }[] = [
  { id: 'nav', name: tx('领航', 'Pilot'), stat: 'mind', from: 1, guards: tx('暗礁、迷航', 'reefs, losing the way') },
  { id: 'bos', name: tx('水手长', 'Bosun'), stat: 'body', from: 1, guards: tx('风暴', 'storms') },
  { id: 'gun', name: tx('弩手长', 'Bowmaster'), stat: 'nerve', from: 3, guards: tx('海盗', 'pirates') },
  { id: 'scr', name: tx('书记', 'Scribe'), stat: 'tongue', from: 4, guards: tx('海关', 'customs') },
  { id: 'doc', name: tx('船医', 'Surgeon'), stat: 'mind', from: 4, guards: tx('疫病', 'disease') },
];
export const KIND_STAT: Record<Kind, Stat> = { nav: 'mind', bos: 'body', gun: 'nerve', scr: 'tongue', doc: 'mind', calm: 'body' };
export const KIND_NAME: Record<Kind, string> = { nav: tx('暗礁', 'reefs'), bos: tx('风暴', 'storms'), gun: tx('海盗', 'pirates'), scr: tx('海关', 'customs'), doc: tx('疫病', 'disease'), calm: tx('无风漏水', 'calms & leaks') };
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
  V: { id: 'V', emoji: '🛶', name: tx('威尼斯', 'Venice'), lon: 12.35, lat: 45.43, goods: ['cloth', 'copper'], note: tx('母港，香料和生丝的大买家', 'Home port; big buyer of spices and raw silk') },
  C: { id: 'C', emoji: '🏰', name: tx('坎迪亚', 'Candia'), lon: 25.13, lat: 35.33, goods: ['wine', 'cheese'], note: tx('克里特岛上的威尼斯属地，靠岸免费修船，伤病全好', 'Venetian possession on Crete; free repairs and everyone healed') },
  A: { id: 'A', emoji: '🌴', name: tx('亚历山大港', 'Alexandria'), lon: 29.9, lat: 31.18, goods: ['pepper', 'incense'], note: tx('香料最便宜，海关也最难缠', 'Cheapest spices, hardest customs') },
  K: { id: 'K', emoji: '⛪', name: tx('君士坦丁堡', 'Constantinople'), lon: 28.98, lat: 41.03, goods: ['silk', 'fur'], note: tx('丝和毛皮的集散地，沿途海盗多', 'Market for silk and furs; many pirates on the way') },
  T: { id: 'T', emoji: '🐪', name: tx('突尼斯', 'Tunis'), lon: 10.2, lat: 36.8, goods: ['gold', 'leather'], note: tx('沙漠商队把金砂带到这里', 'Desert caravans bring gold dust here') },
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
/** A light ship is easier to tow and to bail out: every empty unit in the hold lowers 无风漏水 by this much. */
export const CALM_EASE = 3;
export const RISKY_STEP = 2;
/** Risky goods come in small lots. */
export const MAX_RISKY = 3;
export const GOODS: Record<GoodId, Good> = {
  cloth: { id: 'cloth', emoji: '🧶', name: tx('呢绒', 'Woollens'), from: 'V', buy: 40, sell: { C: 62, A: 70, K: 60, T: 76 } },
  copper: { id: 'copper', emoji: '🟧', name: tx('铜锭', 'Copper'), from: 'V', buy: 70, sell: { C: 96, A: 112, K: 110, T: 112 } },
  wine: { id: 'wine', emoji: '🍷', name: tx('甜酒', 'Sweet wine'), from: 'C', buy: 30, sell: { V: 62, A: 56, K: 72, T: 60 } },
  cheese: { id: 'cheese', emoji: '🧀', name: tx('奶酪', 'Cheese'), from: 'C', buy: 15, sell: { V: 30, A: 44, K: 36, T: 36 } },
  pepper: { id: 'pepper', emoji: '🧂', name: tx('胡椒', 'Pepper'), from: 'A', buy: 80, sell: { V: 130, C: 110, K: 116, T: 132 } },
  incense: { id: 'incense', emoji: '🕯️', name: tx('乳香', 'Frankincense'), from: 'A', buy: 35, sell: { V: 60, C: 50, K: 50, T: 54 } },
  silk: { id: 'silk', emoji: '🧵', name: tx('生丝', 'Raw silk'), from: 'K', buy: 90, sell: { V: 132, C: 120, A: 130, T: 140 } },
  fur: { id: 'fur', emoji: '🦊', name: tx('毛皮', 'Furs'), from: 'K', buy: 35, sell: { V: 56, C: 50, A: 62, T: 50 } },
  gold: { id: 'gold', emoji: '✨', name: tx('金砂', 'Gold dust'), from: 'T', buy: 100, sell: { V: 146, C: 132, A: 150, K: 140 } },
  leather: { id: 'leather', emoji: '👢', name: tx('皮革', 'Leather'), from: 'T', buy: 45, sell: { V: 62, C: 60, A: 84, K: 74 } },
  glass: { id: 'glass', emoji: '🔮', name: tx('水晶玻璃', 'Crystal glass'), from: 'V', buy: 130, sell: { C: 195, A: 235, K: 225, T: 230 }, rare: true },
  icon: { id: 'icon', emoji: '🖼️', name: tx('圣像画', 'Icons'), from: 'C', buy: 110, sell: { V: 200, K: 180 }, rare: true },
  porcelain: { id: 'porcelain', emoji: '🥣', name: tx('中国瓷器', 'China ware'), from: 'A', buy: 150, sell: { V: 265, C: 210, K: 245, T: 220 }, rare: true },
  book: { id: 'book', emoji: '📖', name: tx('希腊手稿', 'Greek books'), from: 'K', buy: 140, sell: { V: 270, C: 215 }, rare: true },
  feather: { id: 'feather', emoji: '🪶', name: tx('鸵鸟羽毛', 'Ostrich plumes'), from: 'T', buy: 120, sell: { V: 220, C: 175, K: 205 }, rare: true },
  arms: {
    id: 'arms', emoji: '⚔️', name: tx('盔甲刀剑', 'Arms & armour'), from: 'V', buy: 130, sell: { C: 205, A: 240, T: 232 },
    risky: { since: 10, kind: 'scr', need: 26, ease: 'gun', why: tx('教会禁止卖兵器给穆斯林，要瞒着官员。碰上海盗，水手也能披挂起来。', 'The Church forbids selling arms to Muslims, so hide them from officials. If pirates come, your sailors can put them on.') },
  },
  alum: {
    id: 'alum', emoji: '🧊', name: tx('明矾', 'Alum'), from: 'K', buy: 100, sell: { V: 195, C: 168, A: 174, T: 178 },
    risky: { since: 11, kind: 'nav', need: 26, ease: 'bos', why: tx('一袋袋像石头，船沉，容易碰礁。可是压得住舱，风浪里不晃。', 'Sacks as heavy as stone: the ship sits low and may hit reefs. But the weight steadies it in a storm.') },
  },
  ladanum: {
    id: 'ladanum', emoji: '🌿', name: tx('劳丹脂', 'Labdanum'), from: 'C', buy: 75, sell: { V: 152, A: 148, K: 160, T: 145 },
    risky: { since: 12, kind: 'calm', need: 22, ease: 'doc', why: tx('树脂遇热就化，会糊住水泵。烧一点熏船舱，据说能防疫病。', 'A resin that melts in heat and clogs the pump. Burned in the cabin, it is said to keep disease away.') },
  },
  gems: {
    id: 'gems', emoji: '💎', name: tx('珍珠宝石', 'Jewels'), from: 'A', buy: 180, sell: { V: 340, C: 295, K: 328, T: 310 },
    risky: { since: 13, kind: 'gun', need: 27, ease: 'scr', why: tx('风声一走漏，海盗就跟上来。不过塞一颗珠子，官员好说话。', 'Once word is out, pirates follow. But slip an official a pearl and customs are easier.') },
  },
  horse: {
    id: 'horse', emoji: '🐎', name: tx('北非骏马', 'Barbary horse'), from: 'T', buy: 160, sell: { V: 300, C: 262, A: 272, K: 288 },
    risky: { since: 14, kind: 'doc', need: 26, ease: 'calm', why: tx('马和人挤在一起，容易闹病。可是能帮着绞水泵、拉缆绳。', 'Horses and men crammed together breed disease. But horses can work the pump and pull ropes.') },
  },
};
export const GOOD_IDS = Object.keys(GOODS) as GoodId[];

export interface Route {
  /** Cards drawn from trip 4 on. */
  cards: number;
  length: string;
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
  VC: { cards: 3, length: tx('短途', 'short'), weight: w(3, 3, 1, 1, 1, 1), via: [...ADRIATIC, ...IONIAN, [22.6, 35.75], [24.1, 35.76], [25.1, 35.55]] },
  VA: { cards: 4, length: tx('远航', 'long'), weight: w(2, 3, 2, 4, 3, 2), via: [...ADRIATIC, ...IONIAN, [22.4, 35.5], [23.6, 34.5], [26.5, 33.1], [29.5, 31.4]] },
  VK: { cards: 4, length: tx('远航', 'long'), weight: w(3, 1, 3, 3, 1, 2), via: [...ADRIATIC, ...IONIAN, [22.5, 36.3], [23.25, 36.32], [23.7, 36.9], [24.2, 37.6], [24.66, 37.98], [25.3, 38.8], ...DARDANELLES] },
  CA: { cards: 3, length: tx('短途', 'short'), weight: w(1, 3, 2, 3, 2, 2), via: [[25.3, 35.55], [26.4, 35.45], [26.6, 35], [28.4, 32.8], [29.75, 31.4]] },
  CK: { cards: 3, length: tx('短途', 'short'), weight: w(4, 2, 3, 2, 0, 1), via: [[25.2, 35.6], [25.75, 36.2], [26.15, 36.8], [25.75, 37.4], [25.75, 38.4], [25.7, 39.1], ...DARDANELLES] },
  AK: { cards: 4, length: tx('远航', 'long'), weight: w(2, 1, 5, 3, 2, 1), via: [[29.7, 31.5], [28.6, 34], [27.5, 35.8], [26.7, 36.7], [25.85, 37.25], [25.75, 38.4], [25.7, 39.1], ...DARDANELLES] },
  VT: { cards: 3, length: tx('中途', 'medium'), weight: w(1, 4, 3, 1, 1, 2), via: [...ADRIATIC, [18.6, 39.4], [17.4, 37.8], ...SICILY] },
  CT: { cards: 3, length: tx('中途', 'medium'), weight: w(1, 4, 3, 0, 2, 2), via: [[25.1, 35.55], [24.1, 35.76], [22.6, 35.75], [19, 35.9], ...SICILY] },
  AT: { cards: 4, length: tx('远航', 'long'), weight: w(4, 2, 3, 3, 2, 1), via: [[29.5, 31.5], [25, 32.6], [20, 33.6], [15.5, 34.8], [13, 36], [11.5, 37.1], [10.9, 37.2], [10.5, 37], [10.36, 36.83]] },
  KT: { cards: 4, length: tx('远航', 'long'), weight: w(2, 3, 5, 2, 1, 1), via: [...[...DARDANELLES].reverse(), [25.3, 38.8], [24.66, 37.98], [24.2, 37.6], [23.7, 36.9], [23.25, 36.32], [22.5, 36.3], [20, 36.1], ...SICILY] },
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
  /** Where they come from, who ruled it then, and which country it is in today. */
  home: string;
  bio: string;
  pitch?: string;
}
const s = (body: number, mind: number, nerve: number, tongue: number) => ({ body, mind, nerve, tongue });
export const CREW: Record<CrewId, Person> = {
  luka: { id: 'luka', name: tx('卢卡', 'Luka'), role: tx('老水手', 'Old sailor'), color: '#2f6f8f', stats: s(5, 1, 3, 1), home: tx('扎达尔，威尼斯管的港口，今属克罗地亚', 'Zadar, a port under Venice, today in Croatia'), bio: tx('扎达尔渔民的儿子，十四岁上船。弟弟和他同船，在一场风暴里落了海，从此每逢起风他都第一个上甲板。挣的钱大半寄给母亲。', 'A fisherman’s son from Zadar, at sea since fourteen. His brother sailed with him and was lost overboard in a storm; ever since, when the wind rises, he is first on deck. Most of his pay goes to his mother.') },
  manoli: { id: 'manoli', name: tx('马诺利', 'Manoli'), role: tx('希腊领航员', 'Greek pilot'), color: '#4b7a4a', stats: s(2, 4, 2, 3), home: tx('坎迪亚，威尼斯管的克里特岛首府，今属希腊（伊拉克利翁）', 'Candia, capital of Venetian Crete, today Heraklion in Greece'), bio: tx('坎迪亚人，妻子和女儿守着城外一小片葡萄园。他认得爱琴海每一处浅滩，却常说自己认不得女儿又长高了多少。', 'From Candia, where his wife and daughter keep a small vineyard outside the walls. He knows every shoal in the Aegean, and says he no longer knows how tall his daughter is.') },
  stefan: { id: 'stefan', name: tx('斯特凡', 'Stefan'), role: tx('山民弩手', 'Mountain archer'), color: '#a0432f', stats: s(2, 1, 4, 4), home: tx('克鲁亚附近的山村，今属阿尔巴尼亚', 'a mountain village near Krujë, today in Albania'), bio: tx('家乡在阿尔巴尼亚的克鲁亚附近，奥斯曼大军围城那年，他的村子烧了。他领着一群难民走到威尼斯的属地，一路上跟哨兵讨价还价，练出了一张好嘴。', 'From near Krujë in Albania. The year the Ottomans besieged it, his village burned. He led refugees to Venetian land, bargaining with every guard on the way, and learned to talk.') },
  jacob: { id: 'jacob', name: tx('雅各布', 'Jacob'), role: tx('犹太医生', 'Jewish doctor'), color: '#6a55a8', stats: s(3, 4, 1, 2), home: tx('坎迪亚的犹太区，今属希腊克里特岛', 'the Jewish quarter of Candia, on Crete, today in Greece'), bio: tx('坎迪亚犹太区的医生，话不多，背着药箱走遍了岛上的山村，腿脚比水手还硬。年轻时在亚历山大港跟一位埃及医生学过几年。上船是为了攒钱，把老师的医书译出来。', 'A doctor from Candia’s Jewish quarter, a man of few words who has carried his medicine box to every mountain village, on legs tougher than a sailor’s. In his youth he studied under an Egyptian doctor in Alexandria. He sails to earn enough to translate his teacher’s book.') },
  bene: { id: 'bene', name: tx('贝内代托', 'Benedetto'), role: tx('破落贵族', 'Fallen noble'), color: '#a87818', stats: s(2, 2, 3, 3), home: tx('威尼斯，当时是独立的共和国，今属意大利', 'Venice, then a republic of its own, today in Italy'), bio: tx('贵族家的小儿子，在赌桌上输掉了自己那份家产。家里替他还了一次债，条件是他出海，别再回来丢人。', 'The youngest son of a noble family, who gambled away his inheritance. His family paid his debts once, on condition that he go to sea and shame them no more.') },
  sofia: { id: 'sofia', name: tx('索菲亚', 'Sofia'), role: tx('学者之女', 'Scholar’s daughter'), color: '#a34a78', stats: s(2, 5, 4, 2), home: tx('君士坦丁堡，当时是拜占庭帝国的都城，今天土耳其的伊斯坦布尔', 'Constantinople, then the Byzantine capital, today Istanbul in Turkey'), bio: tx('父亲是君士坦丁堡的抄书人兼学者，把最值钱的一箱抄本交给她，让她先走，自己留在了城里。她一个人守着箱子，半夜混上了出港的船。', 'Her father, a scribe and scholar in Constantinople, gave her his most precious chest of manuscripts, sent her ahead and stayed behind. She guarded it alone and slipped aboard a departing ship at midnight.'), pitch: tx(`能领航、看病，也敢当弩手长。坎迪亚和君士坦丁堡有她父亲的熟人，那里卖价 +${Math.round(KIN_PAY * 100)}%。`, `Can pilot, heal, and dares to be Bowmaster. Her father had friends in Candia and Constantinople: sale prices there +${Math.round(KIN_PAY * 100)}%.`) },
  joao: { id: 'joao', name: tx('若昂', 'João'), role: tx('葡萄牙水手', 'Portuguese sailor'), color: '#2f7d6e', stats: s(5, 2, 2, 4), home: tx('葡萄牙的海边小镇', 'a small town on the coast of Portugal'), bio: tx('跟船去过西非海岸，语言不通也能比画着换到东西。他总说海岸一直往南延伸，没人见过尽头。别人都当他吹牛，可又爱听。', 'He has sailed to the West African coast and can trade by signs where he has no words. He says the coast runs on south and no one has seen its end. They all think he is boasting, and love to listen.'), pitch: tx('能顶水手长或书记，货舱还能多装 1 份。', 'Can be Bosun or Scribe, and the hold takes 1 more.') },
};
export const LEADER = { name: tx('马林·丰塔纳', 'Marin Fontana'), color: '#7a2f2a' };
export const STARTERS: CrewId[] = ['luka', 'manoli', 'stefan', 'jacob', 'bene'];
export const RECRUITS: CrewId[] = ['sofia', 'joao'];

/** How much harder than usual a kind is on some route: 1 a little, 2 a lot, 3 extremely (only on the last five trips), -1 easier. See HARD. */
export type Hard = -1 | 1 | 2 | 3;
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
  title: tx('风平浪静', 'Calm seas'),
  text: tx('威尼斯的商船在东地中海来来往往，海上难得太平。', 'Venetian ships come and go in the eastern Mediterranean, and for once the sea is at peace.'),
  tip: tx('领航和水手长都派上合适的人，就不会有损失。', 'With the right Pilot and Bosun you will lose nothing.'),
  history: tx('威尼斯在爱琴海沿岸有一串属地和商站，克里特岛是其中最大的一块。', 'Venice held a chain of possessions and trading posts along the Aegean, of which Crete was the largest.'),
};
export const ERAS: Era[] = [
  QUIET,
  { ...QUIET, text: tx('第一趟顺利，码头上的人开始记住你的船。', 'A smooth first trip, and people on the quay begin to remember your ship.') },
  { title: tx('爱琴海有海盗', 'Pirates in the Aegean'), text: tx('几条船在岛屿之间被劫，各家商船都在找会使弩的人。', 'Several ships were robbed among the islands, and every merchant wants men who can use a crossbow.'), tip: tx('新岗位：弩手长。三个岗位都派上人。', 'New post: Bowmaster. Fill all three posts.'), history: tx('爱琴海岛屿多、水道窄，中世纪一直是海盗出没的地方。', 'With its many islands and narrow channels, the Aegean was pirate country throughout the Middle Ages.') },
  { title: tx('苏丹的海关', 'The sultan’s customs'), text: tx('埃及的税吏查得更细，港口之间也开始流传热病。', 'Egyptian customs search harder, and fever begins to spread between ports.'), tip: tx('书记和船医开放。五个岗位最多派三个人，要决定这趟不防什么。威尼斯的船厂也能改装货舱了。', 'Scribe and Surgeon open. Only three of five posts can be filled, so choose what to leave unguarded. Venice’s shipyard can now refit your hold.'), history: tx('统治埃及的马穆鲁克苏丹从香料过境贸易里抽重税，还一度把胡椒收归官营。', 'The Mamluk sultans of Egypt taxed the spice trade heavily, and for a time made pepper a state monopoly.'), more: [{ kind: 'scr', mult: 1.4, port: 'A' }], rough: { A: { kinds: { scr: 2 }, why: tx('埃及税吏层层盘查，别家船都绕着走。', 'Egyptian customs check at every turn, and other ships stay away.') }, C: { kinds: { doc: 1 }, why: tx('坎迪亚一带传热病，来船少了一半。', 'Fever around Candia has halved the ships that come.') } } },
  { title: tx('割喉堡', 'The Throat-Cutter'), text: tx('年轻的苏丹在博斯普鲁斯海峡边修起堡垒，炮口对着过往的船。', 'The young sultan has built a fortress on the Bosphorus, its guns trained on passing ships.'), tip: tx('去君士坦丁堡的航线，海盗和海关更凶。', 'On the way to Constantinople, pirates and customs are worse.'), history: tx('堡垒建成后，威尼斯船长安东尼奥·里佐的运粮船没有停船，被大炮击沉。', 'Once the fortress was finished, the Venetian Antonio Rizzo’s grain ship failed to stop and was sunk by its cannon.'), more: [{ kind: 'gun', mult: 1.6, port: 'K' }, { kind: 'scr', mult: 1.6, port: 'K' }], rough: { K: { kinds: { gun: 2, scr: 1 }, why: tx('海峡边的炮口对着过往的船，停船还要交钱。', 'Guns by the strait point at passing ships, and stopping costs money.') }, A: { kinds: { scr: 1 }, why: tx('税吏还在加码，好些船改了道。', 'Customs keep adding fees, and many ships have changed course.') } } },
  { title: tx('君士坦丁堡陷落', 'Constantinople falls'), text: tx('大炮轰开了城墙，拜占庭的千年都城易主。那边的港口暂时去不了。', 'Cannon broke the walls, and the thousand-year capital of Byzantium has a new master. Its port is closed for now.'), tip: tx('君士坦丁堡封港一趟。往西的突尼斯开放了。', 'Constantinople is closed for one trip. Tunis, in the west, is open.'), history: tx('围城持续了五十多天。城破那天，几条威尼斯船冲开金角湾逃了出来。', 'The siege lasted more than fifty days. On the last, a few Venetian ships broke out of the Golden Horn.'), rough: { A: { kinds: { gun: 2 }, why: tx('逃难的船和劫船都挤在东边海上。', 'Refugee ships and raiders crowd the eastern sea.') }, T: { kinds: { nav: 1 }, why: tx('往西的航线刚开，水手们还没走熟。', 'The route west is new and your sailors don’t know it well.') } } },
  { title: tx('与苏丹议和', 'Peace with the sultan'), text: tx('威尼斯和新主人签了约，商船又能进君士坦丁堡，只是海关换了一批人。', 'Venice has signed with the new master. Ships may enter Constantinople again, but with new men at customs.'), tip: tx('君士坦丁堡重开，那边海关更严。', 'Constantinople reopens, with stricter customs.'), history: tx('城陷第二年，威尼斯就和穆罕默德二世订约，恢复了贸易。', 'The year after the city fell, Venice made a treaty with Mehmed II and trade resumed.'), more: [{ kind: 'scr', mult: 1.6, port: 'K' }], rough: { K: { kinds: { scr: 1 }, why: tx('海关换了一批人，规矩没人说得清。', 'New men at customs, and nobody can explain the rules.') }, T: { kinds: { gun: 2 }, why: tx('海盗挪到了西边，见船就追。', 'The pirates have moved west and chase every ship they see.') } } },
  { title: tx('瘟疫又起', 'Plague again'), text: tx('好几个港口报告有人发烧、起肿块。威尼斯要求来船先停在检疫岛。', 'Several ports report fever and swellings. Venice makes arriving ships stop at the quarantine island first.'), tip: tx('各条航线疫病更多，船医变得要紧。威尼斯的船厂多了第二种改装。', 'More disease on all routes, so the Surgeon matters. Venice’s shipyard has a second refit.'), history: tx('威尼斯早在三十年前就把潟湖里的一座小岛改成了检疫站。', 'Venice had turned an island in its lagoon into a quarantine station thirty years earlier.'), more: [{ kind: 'doc', mult: 2.5 }], rough: { A: { kinds: { doc: 2 }, why: tx('那边疫情最重，码头几乎空了。', 'It is worst there, and the quays are almost empty.') }, V: { kinds: { doc: 1 }, why: tx('有人发热的船都挤在检疫岛外面。', 'Ships with fever aboard crowd outside the quarantine island.') } } },
  { title: tx('瘟疫未退', 'The plague lingers'), text: tx('疫情还没过去，水手的工钱涨了，敢出海的船少了。', 'The plague isn’t over. Sailors’ wages have risen, and fewer ships dare go out.'), tip: tx('各条航线疫病仍然多。', 'Still more disease on all routes.'), history: tx('黑死病之后的一百多年里，瘟疫隔些年就会在地中海港口重来一次。', 'For over a hundred years after the Black Death, plague returned to Mediterranean ports every few years.'), more: [{ kind: 'doc', mult: 2.5 }], rough: { A: { kinds: { doc: 1 }, why: tx('疫情还没过去，敢去的船很少。', 'The plague isn’t over, and few ships dare go there.') }, C: { kinds: { doc: 2 }, why: tx('有疫船漂到了克里特附近。', 'A plague ship has drifted near Crete.') } } },
  { title: tx('彗星拖着长尾', 'A comet with a long tail'), text: tx('一颗大彗星挂在夜空里好几个晚上，水手们说这是坏兆头，谁也不愿值夜班。', 'A great comet hangs in the sky for many nights. The sailors call it a bad omen, and no one wants the night watch.'), tip: tx('各条航线风暴更多。', 'More storms on all routes.'), history: tx('这颗彗星就是后来说的哈雷彗星。那年夏天，苏丹的大军正在攻打贝尔格莱德，没有打下来。', 'It was the comet later named after Halley. That summer the sultan’s army attacked Belgrade and failed to take it.'), more: [{ kind: 'bos', mult: 1.6 }], rough: { T: { kinds: { bos: 2 }, why: tx('西边的风暴一场接一场。', 'One storm after another in the west.') }, A: { kinds: { bos: 1 }, why: tx('南边海面开阔，起风了没处躲。', 'Open sea to the south, and nowhere to shelter from the wind.') } } },
  { title: tx('希腊南部易主', 'Southern Greece changes hands'), text: tx('苏丹的军队进了摩里亚半岛，岛屿之间到处是逃难的船，也混着趁火打劫的船。', 'The sultan’s army has entered the Morea. Among the islands are refugee ships, and others that prey on them.'), tip: tx('各条航线海盗更多。', 'More pirates on all routes.'), history: tx('拜占庭皇室最后一块像样的领地就是摩里亚。威尼斯还守着半岛南端的科罗尼和莫东两座港口，人称「共和国的双眼」。', 'The Morea was the last real possession of the Byzantine royal family. Venice still held Coron and Modon at its southern tip, “the two eyes of the Republic”.'), more: [{ kind: 'gun', mult: 1.6 }], rough: { K: { kinds: { gun: 2 }, why: tx('一路要穿过逃难船和劫船。', 'All the way you pass through refugees and raiders.') }, C: { kinds: { gun: 1 }, why: tx('劫船跟着难民到了克里特附近。', 'Raiders have followed the refugees to Crete.') } } },
  { title: tx('黑海也关上了门', 'The Black Sea closes'), text: tx('黑海边的小帝国特拉布宗投降了，从波斯来的商队只剩苏丹的关口可走。', 'Trebizond, the small empire on the Black Sea, has surrendered. Caravans from Persia now have only the sultan’s customs to go through.'), tip: tx('去君士坦丁堡的航线，海关更严。', 'On the way to Constantinople, customs are stricter.'), history: tx('特拉布宗是拜占庭皇族另立的小国，比君士坦丁堡多撑了八年。', 'Trebizond was a small state founded by a branch of the Byzantine imperial family. It outlasted Constantinople by eight years.'), more: [{ kind: 'scr', mult: 1.6, port: 'K' }], rough: { K: { kinds: { scr: 2 }, why: tx('东边的货都卡在苏丹的关口。', 'All goods from the east are stuck at the sultan’s customs.') }, A: { kinds: { gun: 1 }, why: tx('商队改走埃及，海盗也跟了过去。', 'Caravans now go by Egypt, and the pirates have followed.') } } },
  { title: tx('教皇的明矾', 'The Pope’s alum'), text: tx('罗马附近挖出了大矿脉。染布少不了明矾，从前大半要向苏丹的地盘买。', 'A great vein has been found near Rome. Dyers need alum, and most of it used to come from the sultan’s lands.'), tip: tx('海上难得平静。两国关系越来越僵，想去君士坦丁堡就趁现在，下一趟起封港两趟。', 'The sea is calm for once. Relations are getting worse: go to Constantinople now, for from next trip it closes for two.'), history: tx('发现矿脉的人向教皇报喜，说这是对土耳其人的一场大胜。教廷后来禁止信徒买土耳其明矾。', 'The man who found the vein told the Pope it was a great victory over the Turks. Later the Church forbade buying Turkish alum.'), rough: { K: { kinds: { scr: 1 }, why: tx('两国越来越僵，那边处处刁难。', 'Relations are tense, and they make trouble for you at every step.') } } },
  { title: tx('威尼斯对苏丹开战', 'Venice at war with the sultan'), text: tx('元老院投票开战。君士坦丁堡的威尼斯人匆匆装船，那边的港口又去不了了。', 'The Senate has voted for war. Venetians in Constantinople load in haste, and the port is closed again.'), tip: tx('君士坦丁堡封港两趟，各条航线海盗更多。', 'Constantinople is closed for two trips; more pirates on all routes.'), history: tx('开战的由头之一，是一个奴隶带着主人的钱逃进威尼斯的要塞，威尼斯不肯交人。这一仗打了十六年。', 'One cause of the war was a slave who fled with his master’s money into a Venetian fortress, and Venice would not give him up. The war lasted sixteen years.'), more: [{ kind: 'gun', mult: 1.5 }], rough: { A: { kinds: { gun: 2 }, why: tx('苏丹的战船在东边海上拦船。', 'The sultan’s warships stop ships in the eastern sea.') }, C: { kinds: { nav: 1 }, why: tx('怕招来战船，沿岸的灯火夜里全熄了。', 'For fear of warships, every light on the coast is out at night.') } } },
  { title: tx('没有出发的十字军', 'The crusade that never sailed'), text: tx('教皇在安科纳等船，要亲自带兵东征。码头上挤满了人，热病也跟着来了。', 'The Pope waits for ships in Ancona to lead a crusade himself. The quays are packed, and fever has come with the crowds.'), tip: tx('君士坦丁堡仍然封港。各条航线疫病更多。', 'Constantinople is still closed. More disease on all routes.'), history: tx('教皇庇护二世带病赶到安科纳，不久就死在那里，东征也散了。', 'Pope Pius II came to Ancona already ill and soon died there, and the crusade broke up.'), more: [{ kind: 'doc', mult: 1.8 }], rough: { V: { kinds: { doc: 1 }, why: tx('亚得里亚海挤满东征的船，热病也跟着来了。', 'The Adriatic is full of crusaders’ ships, and fever came with them.') }, A: { kinds: { gun: 2 }, why: tx('苏丹的战船还在东边拦船。', 'The sultan’s warships still stop ships in the east.') } } },
  { title: tx('换一面旗进港', 'Into port under another flag'), text: tx('仗还在打，生意人先想出了办法：借一面中立的旗，托一位中间人，又能进君士坦丁堡了。', 'The war goes on, but merchants found a way: borrow a neutral flag, find a go-between, and Constantinople is open again.'), tip: tx('君士坦丁堡重开，那边海盗和海关都很凶。', 'Constantinople reopens, but pirates and customs are fierce there.'), history: tx('史实：打仗时改走中立商人的门路，是各国商人常用的办法。', 'History: in wartime, merchants of all countries traded through neutral ones.'), more: [{ kind: 'gun', mult: 1.6, port: 'K' }, { kind: 'scr', mult: 1.8, port: 'K' }], rough: { K: { kinds: { gun: 1, scr: 3 }, why: tx('那是敌国的港口，全靠一面借来的旗。', 'It is an enemy port, and all you have is a borrowed flag.') }, T: { kinds: { gun: 1 }, why: tx('海盗趁着打仗，守在西边。', 'Pirates use the war to lie in wait in the west.') } } },
  { title: tx('印出来的书', 'Books from a press'), text: tx('一位德意志匠人在威尼斯架起印刷机，几个月就印完了从前要抄好几年的书。', 'A German craftsman has set up a printing press in Venice, and in months it prints books that took years to copy.'), tip: tx('去君士坦丁堡的航线，海盗和海关仍然凶。', 'On the way to Constantinople, pirates and customs are still fierce.'), history: tx('施派尔的约翰在威尼斯印出了第一批书，元老院给了他五年专营权，他却第二年就去世了。', 'John of Speyer printed the first books in Venice, and the Senate gave him a five-year monopoly. He died the next year.'), more: [{ kind: 'gun', mult: 1.6, port: 'K' }, { kind: 'scr', mult: 1.6, port: 'K' }], rough: { K: { kinds: { gun: 3, scr: 1 }, why: tx('仗还没打完，借来的旗越来越不管用。', 'The war isn’t over, and borrowed flags work less and less.') }, C: { kinds: { gun: 1 }, why: tx('两边的战船在爱琴海来回追逐。', 'Warships of both sides chase each other across the Aegean.') } } },
  { title: tx('内格罗蓬特陷落', 'Negroponte falls'), text: tx('苏丹带着大军和舰队夺走了威尼斯在爱琴海的大岛，海上全是战船。', 'The sultan has come with a great army and fleet and taken Venice’s large island in the Aegean. Warships are everywhere.'), tip: tx('各条航线海盗更多，去君士坦丁堡尤其凶。', 'More pirates on all routes, worst on the way to Constantinople.'), history: tx('内格罗蓬特就是今天希腊的埃维亚岛。守了不到一个月，岛城失守，威尼斯举城震动。', 'Negroponte is today’s Greek island of Euboea. Its city fell in less than a month, and Venice was shaken.'), more: [{ kind: 'gun', mult: 1.6 }, { kind: 'gun', mult: 1.3, port: 'K' }], rough: { K: { kinds: { gun: 3 }, why: tx('大岛刚丢，沿路全是战船。', 'The great island has just been lost, and warships are all along the way.') }, C: { kinds: { doc: 1 }, why: tx('难民挤满了坎迪亚，热病跟着来了。', 'Refugees fill Candia, and fever has come with them.') } } },
  { title: tx('终于讲和', 'Peace at last'), text: tx('两边都打累了。威尼斯交出几座城，每年再付一笔钱，换回做生意的权利。', 'Both sides are worn out. Venice gives up several towns and pays a sum each year for the right to trade.'), tip: tx('去君士坦丁堡不再特别凶险。下一趟是最后一趟，进货时想好最后停在哪里。', 'The way to Constantinople is no longer so dangerous. The next trip is the last: buy with your final port in mind.'), history: tx('和约规定威尼斯每年付一万杜卡特。同一年，画家真蒂莱·贝利尼被派去君士坦丁堡，后来给苏丹画了像。', 'By the treaty Venice paid ten thousand ducats a year. The same year the painter Gentile Bellini was sent to Constantinople, where he painted the sultan’s portrait.'), rough: { T: { kinds: { gun: 3 }, why: tx('仗打完了，没活干的水兵当起海盗，守在西边。', 'The war is over, and jobless sailors have turned pirate in the west.') }, A: { kinds: { scr: 1 }, why: tx('生意都回来了，埃及海关趁机加派人手。', 'Trade is back, and Egyptian customs have hired more men.') } } },
  { title: tx('最后一趟', 'The last trip'), text: tx('你打算跑完这一趟就上岸，把船交给年轻人。', 'After this trip you mean to go ashore and leave the ship to the young.'), tip: tx(`到港后舱里的货全部卖掉。停在威尼斯，另有 ${HOME_BONUS} 杜卡特贺礼。`, `All cargo is sold on arrival. End in Venice for a gift of ${HOME_BONUS} more ducats.`), history: tx('许多威尼斯商人年轻时随船奔走，中年以后留在里亚尔托桥边，靠代理人做海外生意。', 'Many Venetian merchants sailed in their youth, then settled by the Rialto in middle age and traded overseas through agents.'), rough: { T: { kinds: { bos: 3 }, why: tx('季节晚了，西边风浪一天比一天大。', 'It is late in the season, and the seas in the west grow by the day.') }, A: { kinds: { gun: 1 }, why: tx('香料船最招人惦记，南边不太平。', 'Everyone wants a spice ship, and the south isn’t safe.') } } },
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
export type Mode = 'normal' | 'hard';
/** Picked when a game starts. `raise` lifts only the highest difficulty every risk may have; the lowest stays. */
export const MODES: Record<Mode, { name: string; text: string; raise: (trip: number) => number }> = {
  normal: { name: tx('普通', 'Normal'), text: tx('派对了人，多半能过关。', 'With the right people at their posts you will mostly come through.'), raise: () => 0 },
  hard: { name: tx('困难', 'Hard'), text: tx('各种风险最难的时候更难，后十趟更凶。', 'Every risk can turn out harder, and more so on the last ten trips.'), raise: (trip) => (trip <= 10 ? 4 : 6) },
};
/**
 * Routes the times make rough (`rough` in ERAS, from trip 4): the kinds named there are harder by `up` and the hardest
 * one turns up, and as few ships dare to go, everything sells for `pay` more, by the hardest kind. Other kinds and routes
 * stay as usual. Port news with a `risk` makes that kind a little harder, or a lot when the times do so already.
 * On top of that every route drifts a little each trip, see `rollDrift`.
 */
export const HARD: Record<Hard, { name: string; up: number; pay: number }> = {
  [-1]: { name: tx('容易些', 'easier'), up: -2, pay: 0 },
  1: { name: tx('有些难', 'harder'), up: 2, pay: 0.1 },
  2: { name: tx('很难', 'very hard'), up: 4, pay: 0.25 },
  3: { name: tx('极难', 'extreme'), up: 6, pay: 0.35 },
};
/**
 * On the last trips chance also makes the way to some ports harder as a whole: every risk there by `up`, on top of HARD.
 * Prices stay the same. Other ports each trip; one easy destination is always left. See `rollSurge`.
 */
export const SURGE = { from: 16, most: 2, up: 4, name: tx('处处难', 'all harder') };
/** A voyage with this many events or more is called a busy one. */
export const MANY_CARDS = 4;

export const RATINGS = [
  { min: 9000, name: tx('里亚尔托的大商人', 'Great merchant of the Rialto'), text: tx('桥头的人都认得你的船旗，银行家见你先摘帽子。', 'Everyone at the bridge knows your flag, and bankers take off their hats first.') },
  { min: 6000, name: tx('殷实船东', 'Wealthy shipowner'), text: tx('你换了一条更大的船，还清了所有的账。', 'You bought a larger ship and paid off every debt.') },
  { min: 3000, name: tx('老练船长', 'Seasoned captain'), text: tx('没有发大财，但船在，人也在。', 'No great fortune, but the ship is still here, and so are the people.') },
  { min: 0, name: tx('勉强靠岸', 'Barely ashore'), text: tx('一路跑下来，钱袋和出发时差不多轻。海总是有下一次的。', 'After all that, your purse is about as light as when you left. With the sea there is always a next time.') },
];
