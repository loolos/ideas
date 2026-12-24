import type { GoodId, Kind, PortId } from './data';

/** What a port is going through; prices and risks follow from the fields, and so does the wording of the effect. */
export interface News {
  id: string;
  port: PortId;
  text: string;
  /** Selling price of one good there. */
  sell?: [GoodId, number];
  /** Buying price of one good there. */
  buy?: [GoodId, number];
  /** Selling price of everything there. */
  all?: number;
  /** One more card of this kind on the way there. */
  risk?: Kind;
  /** Something seldom seen, on sale there. */
  rare?: GoodId;
  /** Trips on which it can be heard. */
  from?: number;
  until?: number;
}

export const NEWS_FROM = 3;
/** Why a kind is a little harder (`up`) or easier on some route this trip. Pure chance, so it fits any port. */
export const DRIFTS: Record<Kind, { up: string[]; down: string[] }> = {
  nav: { up: ['航标被风浪打走了几处。', '海流偏了，老海图对不上。'], down: ['有熟路的船在前面引着。', '灯塔新添了油，夜里也看得清。'] },
  bos: { up: ['老水手说，云脚不对。', '一连几天起大浪。'], down: ['这几天风顺浪平。', '天色稳，回来的船都说好走。'] },
  gun: { up: ['有人看见陌生的快船在转悠。', '一条商船刚在路上被劫。'], down: ['护航的战船刚巡过这一带。', '海盗头目被抓，余党散了。'] },
  scr: { up: ['新来的税吏急着立威。', '海关在查走私，挨船翻货。'], down: ['税吏忙着过节，查得松。', '相熟的中间人正好在港里。'] },
  doc: { up: ['有水手下船后发热。', '天热，存水容易坏。'], down: ['港里新到了一批药材。', '近来各船都没人病倒。'] },
  calm: { up: ['好几条船在半路没了风。', '天干，船板缝容易松。'], down: ['风正好，帆都吃得满。', '刚补过船缝，滴水不漏。'] },
};
export const NEWS_CHANCE = 0.5;

const TAX = 0.85;
const SHORT = 1.2;

export const NEWS: News[] = [
  { id: 'v-feast', port: 'V', text: '一位显贵嫁女儿，运河边连摆几天宴席。', sell: ['wine', 1.45] },
  { id: 'v-german', port: 'V', text: '德意志商人提早翻过雪山，在商馆里等着装货。', sell: ['pepper', 1.35] },
  { id: 'v-loom', port: 'V', text: '丝织作坊接了大单，织机却等着丝线。', sell: ['silk', 1.35] },
  { id: 'v-tax', port: 'V', text: '国库吃紧，进港的货都要多交一笔税。', all: TAX },
  { id: 'v-fog', port: 'V', text: '潟湖口连日大雾，好些船不敢进港，市面缺货。', risk: 'nav', all: SHORT },
  { id: 'v-stock', port: 'V', text: '织呢作坊压了一仓库的货，急着出手。', buy: ['cloth', 0.65] },
  { id: 'v-glass', port: 'V', text: '穆拉诺岛的匠人烧出了像水晶一样透亮的玻璃。', rare: 'glass' },

  { id: 'c-grape', port: 'C', text: '葡萄大丰收，酒桶都不够用了。', buy: ['wine', 0.6] },
  { id: 'c-bell', port: 'C', text: '城里要铸一口新钟，到处收铜。', sell: ['copper', 1.4] },
  { id: 'c-cold', port: 'C', text: '山上早早下了雪，人人都想添件厚衣服。', sell: ['cloth', 1.4] },
  { id: 'c-tax', port: 'C', text: '公爵要修城墙，码头加收一道税。', all: TAX },
  { id: 'c-corsair', port: 'C', text: '海盗在附近的小岛后面守着，来的船少了，市面缺货。', risk: 'gun', all: SHORT },
  { id: 'c-icon', port: 'C', text: '一位有名的画师赶完了一批订货，还多出几幅圣像。', rare: 'icon' },

  { id: 'a-redsea', port: 'A', text: '红海的船队到了，香料堆满了库房。', buy: ['pepper', 0.7] },
  { id: 'a-mint', port: 'A', text: '铸币厂缺铜，铜价一天一个样。', sell: ['copper', 1.4] },
  { id: 'a-robe', port: 'A', text: '新总督上任，官员们抢着做新袍子。', sell: ['fur', 1.5] },
  { id: 'a-tax', port: 'A', text: '开罗派来一位新税官，见货就要抽一成半。', all: TAX },
  { id: 'a-fever', port: 'A', text: '码头上有人发热，别家的船绕着走，市面缺货。', risk: 'doc', all: SHORT },
  { id: 'a-porcelain', port: 'A', text: '有商人从红海那边带来几件中国瓷器。', rare: 'porcelain' },

  { id: 'k-tavern', port: 'K', text: '对岸加拉塔的酒馆断了货，水手们怨声载道。', sell: ['wine', 1.45] },
  { id: 'k-bursa', port: 'K', text: '波斯的商队到了，生丝一下子多了起来。', buy: ['silk', 0.7] },
  { id: 'k-cannon', port: 'K', text: '苏丹的铸炮坊正在大量收铜。', sell: ['copper', 1.45], from: 7 },
  { id: 'k-tax-old', port: 'K', text: '皇帝的金库见了底，码头加收关税。', all: TAX, until: 5 },
  { id: 'k-tax-new', port: 'K', text: '新来的海关官员重定了税率，比说好的高。', all: TAX, from: 7 },
  { id: 'k-strait', port: 'K', text: '海峡外有几条海盗船出没，来的船少了，市面缺货。', risk: 'gun', all: SHORT },
  { id: 'k-book', port: 'K', text: '有人悄悄出手几卷古希腊文的手稿。', rare: 'book' },

  { id: 't-caravan', port: 'T', text: '穿过沙漠的大商队到了，带来不少金砂。', buy: ['gold', 0.75] },
  { id: 't-wedding', port: 'T', text: '王子大婚，城里的裁缝到处找好呢料。', sell: ['cloth', 1.4] },
  { id: 't-palace', port: 'T', text: '宫里的织坊要赶一批新衣，高价收生丝。', sell: ['silk', 1.35] },
  { id: 't-tax', port: 'T', text: '港口换了包税人，抽得比从前狠。', all: TAX },
  { id: 't-wind', port: 'T', text: '北风刮个不停，好些船躲在别处，市面缺货。', risk: 'bos', all: SHORT },
  { id: 't-feather', port: 'T', text: '商队带来了几捆又长又白的鸵鸟羽毛。', rare: 'feather' },
];
export const NEWS_BY_ID: Record<string, News> = Object.fromEntries(NEWS.map((n) => [n.id, n]));
