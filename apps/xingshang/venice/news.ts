import { tx } from '../../../shared/i18n';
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
  nav: { up: [tx('航标被风浪打走了几处。', 'Waves have carried off several sea marks.'), tx('海流偏了，老海图对不上。', 'The current has shifted, and old charts are wrong.')], down: [tx('有熟路的船在前面引着。', 'A ship that knows the way is leading.'), tx('灯塔新添了油，夜里也看得清。', 'Fresh oil in the lighthouse: easy to see at night.')] },
  bos: { up: [tx('老水手说，云脚不对。', 'Old sailors don’t like the look of the clouds.'), tx('一连几天起大浪。', 'High seas for days on end.')], down: [tx('这几天风顺浪平。', 'Calm wind and flat sea these days.'), tx('天色稳，回来的船都说好走。', 'Steady weather; every ship says it was easy.')] },
  gun: { up: [tx('有人看见陌生的快船在转悠。', 'Strange fast boats have been seen about.'), tx('一条商船刚在路上被劫。', 'A merchant ship was just robbed on the way.')], down: [tx('护航的战船刚巡过这一带。', 'Warships have just patrolled here.'), tx('海盗头目被抓，余党散了。', 'The pirate chief is caught and his men scattered.')] },
  scr: { up: [tx('新来的税吏急着立威。', 'New customs men are eager to show their power.'), tx('海关在查走私，挨船翻货。', 'Customs are hunting smugglers and searching every ship.')], down: [tx('税吏忙着过节，查得松。', 'Customs men are busy with a feast and look less closely.'), tx('相熟的中间人正好在港里。', 'A go-between you know is in port.')] },
  doc: { up: [tx('有水手下船后发热。', 'Sailors have had fever after landing.'), tx('天热，存水容易坏。', 'In this heat, stored water goes bad.')], down: [tx('港里新到了一批药材。', 'Fresh medicines have reached port.'), tx('近来各船都没人病倒。', 'No ship has had sickness lately.')] },
  calm: { up: [tx('好几条船在半路没了风。', 'Several ships lost the wind halfway.'), tx('天干，船板缝容易松。', 'Dry air opens up the planks.')], down: [tx('风正好，帆都吃得满。', 'A fine wind, and every sail full.'), tx('刚补过船缝，滴水不漏。', 'Seams freshly caulked, not a drop gets in.')] },
};
export const NEWS_CHANCE = 0.5;

const TAX = 0.85;
const SHORT = 1.2;

export const NEWS: News[] = [
  { id: 'v-feast', port: 'V', text: tx('一位显贵嫁女儿，运河边连摆几天宴席。', 'A great family is marrying off a daughter: days of feasting by the canal.'), sell: ['wine', 1.45] },
  { id: 'v-german', port: 'V', text: tx('德意志商人提早翻过雪山，在商馆里等着装货。', 'German merchants crossed the snowy mountains early and are waiting for goods.'), sell: ['pepper', 1.35] },
  { id: 'v-loom', port: 'V', text: tx('丝织作坊接了大单，织机却等着丝线。', 'The silk workshops have a large order, and looms wait for thread.'), sell: ['silk', 1.35] },
  { id: 'v-tax', port: 'V', text: tx('国库吃紧，进港的货都要多交一笔税。', 'The treasury is short, and all incoming goods pay an extra tax.'), all: TAX },
  { id: 'v-fog', port: 'V', text: tx('潟湖口连日大雾，好些船不敢进港，市面缺货。', 'Days of fog at the lagoon: many ships dare not enter, and goods are scarce.'), risk: 'nav', all: SHORT },
  { id: 'v-stock', port: 'V', text: tx('织呢作坊压了一仓库的货，急着出手。', 'The weavers have a warehouse full of cloth and want to sell.'), buy: ['cloth', 0.65] },
  { id: 'v-glass', port: 'V', text: tx('穆拉诺岛的匠人烧出了像水晶一样透亮的玻璃。', 'Craftsmen on Murano have made glass as clear as crystal.'), rare: 'glass' },

  { id: 'c-grape', port: 'C', text: tx('葡萄大丰收，酒桶都不够用了。', 'A great grape harvest: there aren’t enough barrels.'), buy: ['wine', 0.6] },
  { id: 'c-bell', port: 'C', text: tx('城里要铸一口新钟，到处收铜。', 'The city is casting a new bell and buys copper everywhere.'), sell: ['copper', 1.4] },
  { id: 'c-cold', port: 'C', text: tx('山上早早下了雪，人人都想添件厚衣服。', 'Early snow in the hills, and everyone wants something warm.'), sell: ['cloth', 1.4] },
  { id: 'c-tax', port: 'C', text: tx('公爵要修城墙，码头加收一道税。', 'The duke is repairing the walls, and the port adds a tax.'), all: TAX },
  { id: 'c-corsair', port: 'C', text: tx('海盗在附近的小岛后面守着，来的船少了，市面缺货。', 'Pirates lie behind the islands nearby: few ships come, and goods are scarce.'), risk: 'gun', all: SHORT },
  { id: 'c-icon', port: 'C', text: tx('一位有名的画师赶完了一批订货，还多出几幅圣像。', 'A famous painter has finished an order, with a few icons to spare.'), rare: 'icon' },

  { id: 'a-redsea', port: 'A', text: tx('红海的船队到了，香料堆满了库房。', 'The Red Sea fleet is in, and the stores are full of spices.'), buy: ['pepper', 0.7] },
  { id: 'a-mint', port: 'A', text: tx('铸币厂缺铜，铜价一天一个样。', 'The mint is short of copper, and its price changes daily.'), sell: ['copper', 1.4] },
  { id: 'a-robe', port: 'A', text: tx('新总督上任，官员们抢着做新袍子。', 'A new governor has taken office, and officials rush to order new robes.'), sell: ['fur', 1.5] },
  { id: 'a-tax', port: 'A', text: tx('开罗派来一位新税官，见货就要抽一成半。', 'A new tax officer from Cairo takes 15% of everything.'), all: TAX },
  { id: 'a-fever', port: 'A', text: tx('码头上有人发热，别家的船绕着走，市面缺货。', 'There is fever on the quays: other ships stay away, and goods are scarce.'), risk: 'doc', all: SHORT },
  { id: 'a-porcelain', port: 'A', text: tx('有商人从红海那边带来几件中国瓷器。', 'A merchant has brought some Chinese porcelain from the Red Sea.'), rare: 'porcelain' },

  { id: 'k-tavern', port: 'K', text: tx('对岸加拉塔的酒馆断了货，水手们怨声载道。', 'Taverns across the water in Galata have run dry, and the sailors complain.'), sell: ['wine', 1.45] },
  { id: 'k-bursa', port: 'K', text: tx('波斯的商队到了，生丝一下子多了起来。', 'The Persian caravan is in, and there is plenty of raw silk.'), buy: ['silk', 0.7] },
  { id: 'k-cannon', port: 'K', text: tx('苏丹的铸炮坊正在大量收铜。', 'The sultan’s gun foundry is buying a lot of copper.'), sell: ['copper', 1.45], from: 7 },
  { id: 'k-tax-old', port: 'K', text: tx('皇帝的金库见了底，码头加收关税。', 'The emperor’s treasury is empty, and the port raises its duties.'), all: TAX, until: 5 },
  { id: 'k-tax-new', port: 'K', text: tx('新来的海关官员重定了税率，比说好的高。', 'New customs officers have set new rates, higher than agreed.'), all: TAX, from: 7 },
  { id: 'k-strait', port: 'K', text: tx('海峡外有几条海盗船出没，来的船少了，市面缺货。', 'Pirates outside the strait: few ships come, and goods are scarce.'), risk: 'gun', all: SHORT },
  { id: 'k-book', port: 'K', text: tx('有人悄悄出手几卷古希腊文的手稿。', 'Someone is quietly selling ancient Greek manuscripts.'), rare: 'book' },

  { id: 't-caravan', port: 'T', text: tx('穿过沙漠的大商队到了，带来不少金砂。', 'The great desert caravan is in, with plenty of gold dust.'), buy: ['gold', 0.75] },
  { id: 't-wedding', port: 'T', text: tx('王子大婚，城里的裁缝到处找好呢料。', 'A prince is marrying, and every tailor wants good cloth.'), sell: ['cloth', 1.4] },
  { id: 't-palace', port: 'T', text: tx('宫里的织坊要赶一批新衣，高价收生丝。', 'The palace weavers need new robes in a hurry and pay well for raw silk.'), sell: ['silk', 1.35] },
  { id: 't-tax', port: 'T', text: tx('港口换了包税人，抽得比从前狠。', 'The port has a new tax farmer, harsher than the last.'), all: TAX },
  { id: 't-wind', port: 'T', text: tx('北风刮个不停，好些船躲在别处，市面缺货。', 'The north wind won’t stop: ships shelter elsewhere, and goods are scarce.'), risk: 'bos', all: SHORT },
  { id: 't-feather', port: 'T', text: tx('商队带来了几捆又长又白的鸵鸟羽毛。', 'A caravan has brought bundles of long white ostrich plumes.'), rare: 'feather' },
];
export const NEWS_BY_ID: Record<string, News> = Object.fromEntries(NEWS.map((n) => [n.id, n]));
