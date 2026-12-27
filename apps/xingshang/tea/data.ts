import { tx } from '../../../shared/i18n';

/*
 * Level 3 「万里茶道」: a Shanxi tea house posts its managers along five stretches of road that
 * all carry tea at the same time. Money is in taels (两), tea in loads (担, a counting unit only).
 */

export const SEASONS = 16;
export const START_MONEY = 320;
export const TEA_COST = 20;
/** Each further load sold in the same season brings this much less. */
export const PRICE_DROP = 0.04;
export const WAGE = 6;
/** What a load still on the road is worth when the game ends. */
export const LEFTOVER = 10;
/** Sent from home when there is neither money nor tea left. */
export const RELIEF = 80;

export type Season = 0 | 1 | 2 | 3;
export const SEASON_NAME = [tx('春', 'spring'), tx('夏', 'summer'), tx('秋', 'autumn'), tx('冬', 'winter')];
export const SEASON_ICON = ['🌱', '☀️', '🍂', '❄️'];
/** The most tea on sale in each season. */
export const HARVEST = [8, 6, 4, 0];

export type TeaId = 'wuyi' | 'hu';
export const TEAS: Record<TeaId, { name: string; emoji: string; price: number; /** The stretch it starts on. */ from: number; story: string; history: string }> = {
  wuyi: {
    name: tx('武夷茶', 'Wuyi tea'),
    emoji: '🍵',
    price: 80,
    from: 0,
    story: tx('福建武夷山的茶，要走完全部五段路，卖价最高。', 'Tea from the Wuyi mountains in Fujian. It travels all five stretches and fetches the best price.'),
    history: tx('史实：武夷山下梅村的邹家和山西茶商做了一百多年生意。茶先装竹筏或小船，沿梅溪送到赤石渡口。', 'History: the Zou family of Xiamei village traded with Shanxi tea merchants for over a hundred years. The tea first went down Plum Creek to the Chishi ferry.'),
  },
  hu: {
    name: tx('两湖砖茶', 'Hunan-Hubei brick tea'),
    emoji: '🧱',
    price: 52,
    from: 1,
    story: tx('湖南、湖北的茶，压成砖，直接在汉口上船，少走一段路，卖价也低一些。', 'Tea from Hunan and Hubei, pressed into bricks. It boards at Hankou, one stretch closer, and sells for less.'),
    history: tx('史实：砖茶结实、好装，在蒙古和西伯利亚，有些地方还拿它当钱用。', 'History: brick tea was sturdy and easy to pack. In parts of Mongolia and Siberia people even used it as money.'),
  },
};
export const TEA_IDS: TeaId[] = ['wuyi', 'hu'];

export interface Stretch {
  from: string;
  to: string;
  icon: string;
  way: string;
  /** Loads carried per season with nobody posted: spring, summer, autumn, winter. */
  cap: [number, number, number, number];
  troubles: { name: string; text: string }[];
  about: string;
  history: string;
}

/** From south to north. */
export const STRETCHES: Stretch[] = [
  {
    from: tx('武夷山', 'Wuyi'), to: tx('汉口', 'Hankou'), icon: '⛵', way: tx('船', 'Boats'), cap: [2, 3, 3, 1],
    troubles: [
      { name: tx('险滩', 'Rapids'), text: tx('水急石头多，没有老手带路，船容易撞翻。', 'Fast water and rocks. Without an old hand, boats capsize.') },
      { name: tx('暴雨', 'Downpour'), text: tx('山里下了几天大雨，茶包泡水就坏。', 'Days of rain in the hills. Tea that gets soaked is ruined.') },
    ],
    about: tx('从福建武夷山翻过山到江西，再坐船进长江，到湖北汉口。冬天水浅，船走得慢。', 'Over the hills from Fujian to Jiangxi, then by boat to the Yangtze and Hankou in Hubei. Low water slows the boats in winter.'),
    history: tx('史实：茶从赤石上岸，用车马运到江西河口镇，再换船去汉口。', 'History: from Chishi the tea went by cart and horse to Hekou in Jiangxi, then by boat to Hankou.'),
  },
  {
    from: tx('汉口', 'Hankou'), to: tx('赊旗', 'Sheqi'), icon: '⛵', way: tx('船', 'Boats'), cap: [3, 3, 2, 1],
    troubles: [
      { name: tx('水匪', 'River pirates'), text: tx('芦苇荡里藏着小船，专等落单的货船。', 'Small boats hide in the reeds, waiting for a lone cargo boat.') },
      { name: tx('浅滩', 'Shallows'), text: tx('船搁在沙上，得卸了货才拖得动。', 'The boat is stuck on a sandbar and must be unloaded to move.') },
    ],
    about: tx('沿汉水、唐河往北，到赊旗镇（今河南社旗）。水路到这里就完了。', 'North along the Han and Tang rivers to Sheqi, in today’s Henan. The water road ends here.'),
    history: tx('史实：赊旗镇的山陕会馆是山西、陕西商人凑钱盖的，今天还在。', 'History: the guildhall in Sheqi, paid for by merchants from Shanxi and Shaanxi, still stands.'),
  },
  {
    from: tx('赊旗', 'Sheqi'), to: tx('祁县', 'Qixian'), icon: '🐴', way: tx('骡马', 'Pack mules'), cap: [3, 3, 3, 3],
    troubles: [
      { name: tx('劫匪', 'Bandits'), text: tx('太行山的山口有人拦路，要货不要命。', 'Men block a pass in the Taihang mountains. They want your goods, not your life.') },
      { name: tx('山路塌了', 'Landslide'), text: tx('一段山路塌了，骡子只能一匹一匹地过。', 'Part of the mountain path is gone. The mules must cross one by one.') },
    ],
    about: tx('骡马驮着茶过洛阳、渡黄河、翻太行山，回到山西老家祁县。', 'Mules carry the tea past Luoyang, over the Yellow River and the Taihang mountains, home to Qixian in Shanxi.'),
    history: tx('史实：祁县是晋商的老家之一，好几家大茶庄的总号都在这一带。', 'History: Qixian was one of the home towns of the Shanxi merchants, and several big tea houses had their head office nearby.'),
  },
  {
    from: tx('祁县', 'Qixian'), to: tx('张家口', 'Zhangjiakou'), icon: '🛒', way: tx('大车', 'Carts'), cap: [3, 3, 3, 3],
    troubles: [
      { name: tx('关卡刁难', 'Checkpoint'), text: tx('关上的人翻来翻去，不打点就不放行。', 'The guards search everything and won’t let you pass without a gift.') },
      { name: tx('车轴断了', 'Broken axles'), text: tx('路烂，几辆大车趴在半道，货没人看。', 'On a bad road several carts have broken down, and nobody is watching the goods.') },
    ],
    about: tx('换成大车，经太原、大同，到长城脚下的张家口（今河北）。', 'By cart through Taiyuan and Datong to Zhangjiakou, at the Great Wall in today’s Hebei.'),
    history: tx('史实：张家口的大境门，是去库伦那条商道的起点。', 'History: the Dajingmen gate in Zhangjiakou was where the trade road to Urga began.'),
  },
  {
    from: tx('张家口', 'Zhangjiakou'), to: tx('恰克图', 'Kyakhta'), icon: '🐫', way: tx('骆驼', 'Camels'), cap: [3, 1, 4, 4],
    troubles: [
      { name: tx('暴风雪', 'Blizzard'), text: tx('风雪里看不见路，骆驼走散了就找不回来。', 'You can’t see the road in the snow. Camels that stray are lost.') },
      { name: tx('狼群', 'Wolves'), text: tx('夜里狼围着驼队转，骆驼一惊就乱跑。', 'Wolves circle the caravan at night, and a frightened camel bolts.') },
    ],
    about: tx('骆驼穿过草原和戈壁，经库伦（今蒙古国乌兰巴托），到俄国边上的恰克图（今属俄罗斯）。夏天骆驼要歇着长膘。', 'Camels cross steppe and Gobi by way of Urga, today’s Ulaanbaatar in Mongolia, to Kyakhta on the Russian border. In summer the camels rest and fatten.'),
    history: tx('史实：驼队常在下午三四点上路，一直走到天快亮，再放骆驼吃草。', 'History: caravans often set out at three or four in the afternoon, walked until nearly dawn, then let the camels graze.'),
  },
];
export const LAST = STRETCHES.length - 1;

export type ManagerId = 'cheng' | 'guo' | 'bater' | 'duan';
export interface Manager {
  id: ManagerId;
  name: string;
  /** Loads a season they add on each stretch. */
  plus: number[];
  skill: string;
  bio: string;
  history: string;
}
export const DUAN_FROM = 5;
export const MANAGERS: Record<ManagerId, Manager> = {
  cheng: {
    id: 'cheng', name: tx('程水生', 'Cheng Shuisheng'), plus: [3, 3, 1, 1, 1], skill: tx('⛵ +3', '⛵ +3'),
    bio: tx('江西河口镇的船工，从小在水上长大，认得每一处浅滩。', 'A boatman from Hekou in Jiangxi. He grew up on the water and knows every shoal.'),
    history: tx('史实：河口镇是茶叶换船的大码头，江边挤满了货栈和船。', 'History: Hekou was a great port where tea changed boats, its bank packed with warehouses.'),
  },
  guo: {
    id: 'guo', name: tx('郭铁锁', 'Guo Tiesuo'), plus: [1, 1, 3, 3, 1], skill: tx('🐴🛒 +3', '🐴🛒 +3'),
    bio: tx('山西祁县人，赶了二十年大车，一听声音就知道哪根车轴要断。', 'From Qixian in Shanxi. After twenty years of driving carts he can hear which axle is about to go.'),
    history: tx('史实：晋商外派的伙计按规矩不带家眷，要好几年才能回一次家。', 'History: Shanxi merchants’ staff were sent out without their families and went home only once in several years.'),
  },
  bater: {
    id: 'bater', name: tx('巴特尔', 'Bater'), plus: [1, 1, 1, 1, 4], skill: tx('🐫 +4', '🐫 +4'),
    bio: tx('蒙古驼队的领队，在库伦（今乌兰巴托）长大，闻得出要变天。', 'A Mongol caravan leader raised in Urga, today’s Ulaanbaatar. He can smell a change of weather.'),
    history: tx('史实：茶叶生意最旺的时候，每年有几十万峰骆驼在张家口和库伦之间来往。', 'History: at the height of the tea trade, hundreds of thousands of camels went between Zhangjiakou and Urga each year.'),
  },
  duan: {
    id: 'duan', name: tx('段明远', 'Duan Mingyuan'), plus: [2, 2, 2, 2, 2], skill: tx('哪段都 +2', '+2 anywhere'),
    bio: tx('山西太谷票号的账房，会算账也会说话，到哪儿都能搭上手。', 'A bookkeeper from a Taigu remittance house in Shanxi. Good with numbers and people, he is useful anywhere.'),
    history: tx('史实：票号替商人汇银子，路上不用再押送现银。', 'History: remittance houses moved merchants’ money on paper, so silver no longer had to travel under guard.'),
  },
};
export const MANAGER_IDS: ManagerId[] = ['cheng', 'guo', 'bater', 'duan'];

export interface Era {
  from: number;
  icon: string;
  title: string;
  /** One line that stays on the screen. */
  line: string;
  /** What changes, in the pop-up when it begins. */
  body: string;
  /** Said in the season before it begins. */
  rumour?: string;
  history: string;
}
export const ERAS: Era[] = [
  {
    from: 1, icon: '🍃', title: tx('太平年头', 'Quiet years'),
    line: tx('路上安稳，正好多运茶。', 'The road is calm. Move plenty of tea.'),
    body: '',
    history: tx('史实：十九世纪中叶，恰克图从中国买进的货里，九成半是茶。', 'History: in the mid-19th century, tea made up 95% of the goods Kyakhta bought from China.'),
  },
  {
    from: 5, icon: '⚔️', title: tx('茶路断了', 'The tea road is cut'),
    line: tx('武夷山的茶出不来，可以买两湖砖茶。', 'Wuyi tea can’t get out. You can buy brick tea.'),
    body: tx('太平军打到长江，第一段路停运。可以改买两湖砖茶，从汉口上船。', 'The Taiping army has reached the Yangtze and the first stretch is closed. Buy brick tea instead, loaded at Hankou.'),
    rumour: tx('听说太平军往长江来了，武夷山的茶下一季怕是出不来。', 'Word is the Taiping army is nearing the Yangtze. Next season Wuyi tea may not get out.'),
    history: tx('史实：太平军控制长江中下游后，福建茶北上的路断了，晋商改到湖南、湖北买茶，还出钱种茶、加工。', 'History: when the Taiping army held the middle and lower Yangtze, Fujian tea could not go north. Shanxi merchants turned to Hunan and Hubei and paid for planting and processing there.'),
  },
  {
    from: 9, icon: '🛶', title: tx('茶路重开', 'The road reopens'),
    line: tx('两种茶都能买：一种贵，一种近。', 'Both teas are on sale: one dearer, one closer.'),
    body: tx('第一段路又通了。武夷茶卖得贵，两湖砖茶少走一段，两种都能买。', 'The first stretch is open again. Wuyi tea sells for more, brick tea has one stretch less to go. Buy either.'),
    rumour: tx('南边传来消息，武夷山的路下一季能通。', 'News from the south: the Wuyi road should open next season.'),
    history: tx('史实：恰克图原先只许以货换货，商人拿茶换毛皮和呢绒。这几年俄国才放开用银钱买茶。', 'History: Kyakhta had been a barter market where tea was swapped for furs and woollens. Only in these years did Russia allow tea to be bought with money.'),
  },
  {
    from: 13, icon: '🏭', title: tx('俄商到汉口', 'Russians in Hankou'),
    line: tx('恰克图茶价跌了 15%。赶紧把路上的茶卖掉。', 'Tea in Kyakhta is down 15%. Sell what is on the road.'),
    body: tx('俄国商人自己到汉口办茶，恰克图茶价跌 15%。把路上的茶赶紧运到。', 'Russian merchants now buy tea in Hankou themselves. Prices in Kyakhta fall 15%. Get your tea there.'),
    rumour: tx('俄国商人自己去汉口了，下一季恰克图茶价要跌。', 'Russian merchants have gone to Hankou. Next season tea prices in Kyakhta will fall.'),
    history: tx('史实：俄国商人在汉口开了砖茶厂，后来用上蒸汽机。茶从长江走海路去俄国，草原上的老路慢慢冷清。', 'History: Russian merchants opened brick tea factories in Hankou and later ran them on steam. Tea went to Russia by river and sea, and the old road over the steppe grew quiet.'),
  },
];
export const WAR = { from: 5, until: 8 };
export const CHEAP_FROM = 13;
export const CHEAP = 0.85;

export const RATINGS = [
  { min: 1500, name: tx('茶路大东家', 'Master of the Tea Road'), text: tx('从武夷山到恰克图，提起你的字号，人人都知道。', 'From Wuyi to Kyakhta, everyone knows the name of your house.') },
  { min: 1000, name: tx('殷实茶庄', 'Solid tea house'), text: tx('几位掌柜分到了红利，都说明年还跟着你干。', 'Your managers got their share of the profit and want to stay on.') },
  { min: 600, name: tx('小有赚头', 'A small profit'), text: tx('账上有盈余。要是早点看出哪段最堵，还能多赚些。', 'The books are in the black. Spot the worst jam sooner and there is more to earn.') },
  { min: 0, name: tx('白忙一场', 'All for little'), text: tx('茶堵在路上，银子也堵在路上。换个派法再试试。', 'The tea got stuck, and so did the money. Try posting people differently.') },
];
