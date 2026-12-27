import { tx } from '../../../shared/i18n';

/*
 * Level 3 「万里茶道」: a Shanxi tea house posts its managers at the points of a trade road.
 * Every point sends its tea on at the same time. The road starts with three points; more can be opened. Money is in taels (两), tea in loads (担, a counting unit only).
 */

export const SEASONS = 16;
export const START_MONEY = 320;
/** In the first season Wuyi tea always costs this. */
export const FIRST_COST = 20;
/** Each further load sold in the same season brings this much less. */
export const PRICE_DROP = 0.07;
export const WAGE = 6;
/** What a load still on the road is worth when the game ends. */
export const LEFTOVER = 10;
/** Sent from home when there is neither money nor tea left. */
export const RELIEF = 80;

export type Season = 0 | 1 | 2 | 3;
export const SEASON_NAME = [tx('春', 'spring'), tx('夏', 'summer'), tx('秋', 'autumn'), tx('冬', 'winter')];
export const SEASON_ICON = ['🌱', '☀️', '🍂', '❄️'];
export type TeaId = 'wuyi' | 'hu';
export const TEAS: Record<TeaId, { name: string; emoji: string; /** The point it starts from. */ from: number; /** The lowest and highest price it is bought at. */ cost: [number, number]; story: string; history: string }> = {
  wuyi: {
    name: tx('武夷茶', 'Wuyi tea'),
    emoji: '🍵',
    from: 0,
    cost: [12, 36],
    story: tx('福建武夷山的茶，卖价最高。', 'Tea from the Wuyi mountains in Fujian. It fetches the best price.'),
    history: tx('史实：武夷山下梅村的邹家和山西茶商做了一百多年生意。茶先装竹筏或小船，沿梅溪送到赤石渡口。', 'History: the Zou family of Xiamei village traded with Shanxi tea merchants for over a hundred years. The tea first went down the Mei stream by raft or small boat to the Chishi landing.'),
  },
  hu: {
    name: tx('安化黑茶', 'Anhua dark tea'),
    emoji: '🧱',
    from: 3,
    cost: [8, 32],
    story: tx('湖南安化的黑茶，压成砖好装运，冬天也买得到。卖价比武夷茶低。', 'Dark tea from Anhua in Hunan, pressed into bricks that pack well, on sale in winter too. It sells for less than Wuyi tea.'),
    history: tx('史实：砖茶结实、好装，在蒙古和西伯利亚，有些地方还拿它当钱用。', 'History: brick tea was sturdy and easy to pack. In parts of Mongolia and Siberia people even used it as money.'),
  },
};
export const TEA_IDS: TeaId[] = ['wuyi', 'hu'];
/** The most tea on sale in each season. Bricks keep, so Anhua also sells in winter. */
export const HARVEST: Record<TeaId, [number, number, number, number]> = { wuyi: [6, 5, 4, 0], hu: [6, 5, 4, 3] };

/** Once both can be open, one place or the other has nothing to sell now and then: how many seasons each, out of these. */
export const SHORT_SEASONS = [9, 10, 11, 13, 14];
export const SHORT: Record<TeaId, { times: number; now: string; next: string }> = {
  wuyi: { times: 2, now: tx('武夷山雨水太多，这季没茶可买。', 'Too much rain in Wuyi: no tea to buy this season.'), next: tx('武夷山连着下雨，下一季怕是没茶可买。', 'It keeps raining in Wuyi. Next season there may be no tea to buy.') },
  hu: { times: 1, now: tx('安化闹虫，这季没茶可买。', 'Insects in Anhua: no tea to buy this season.'), next: tx('安化的茶园闹虫，下一季怕是没茶可买。', 'Insects are in the Anhua gardens. Next season there may be no tea to buy.') },
};

export type MarketId = 'kyakhta' | 'guihua';
export const MARKETS: Record<MarketId, { name: string; price: Record<TeaId, number>; /** The point that sends tea there. */ via: number }> = {
  kyakhta: { name: tx('恰克图', 'Kyakhta'), price: { wuyi: 80, hu: 56 }, via: 2 },
  guihua: { name: tx('归化城', 'Guihua'), price: { wuyi: 74, hu: 60 }, via: 4 },
};
export const MARKET_IDS: MarketId[] = ['kyakhta', 'guihua'];

/** On the map: degrees east and north. */
export type Spot = [number, number];

export interface Point {
  at: Spot;
  /** The road onward, up to its end. */
  way: Spot[];
  name: string;
  to: string;
  icon: string;
  /** Where its tea goes: another point or a market. */
  next: number | MarketId;
  /** The point whose tea it sends on, when it is a second road out of the same town. */
  shares?: number;
  /** A road that has to be opened: from which season, for how many taels. */
  open?: { from: number; cost: number; text: string };
  /** Loads carried per season with nobody posted: spring, summer, autumn, winter. */
  cap: [number, number, number, number];
  troubles: { name: string; text: string }[];
  about: string;
  history: string;
}

/** The points where tea waits, each with its road onward. The first three are open from the start. */
export const POINTS: Point[] = [
  {
    at: [118, 27.7], way: [[117.7, 28.3], [116.6, 28.9], [116.1, 29.7], [115.2, 30], [114.3, 30.6]],
    name: tx('武夷山', 'Wuyi'), to: tx('汉口', 'Hankou'), icon: '⛵', next: 1, cap: [2, 3, 2, 1],
    troubles: [
      { name: tx('险滩', 'Rapids'), text: tx('水急石头多，没有老手带路，船容易撞翻。', 'Fast water and rocks. Without an old hand, boats capsize.') },
      { name: tx('暴雨', 'Downpour'), text: tx('山里下了几天大雨，茶包泡水就坏。', 'Days of rain in the hills. Tea that gets soaked is ruined.') },
    ],
    about: tx('从福建武夷山翻过山到江西，再坐船进长江，到湖北汉口。冬天水浅，船走得慢。', 'Over the hills from Fujian to Jiangxi, then by boat to the Yangtze and Hankou in Hubei. Low water slows the boats in winter.'),
    history: tx('史实：茶从赤石上岸，用车马运到江西河口镇，再换船去汉口。', 'History: from Chishi the tea went by cart and horse to Hekou in Jiangxi, then by boat to Hankou.'),
  },
  {
    at: [114.3, 30.6], way: [[112.7, 31.1], [112.1, 32], [112.9, 33], [112.5, 34.6], [112.8, 35.5], [112.3, 37.3]],
    name: tx('汉口', 'Hankou'), to: tx('祁县', 'Qixian'), icon: '🐴', next: 2, cap: [2, 2, 2, 2],
    troubles: [
      { name: tx('劫匪', 'Bandits'), text: tx('太行山的山口有人拦路，要货不要命。', 'Men block a pass in the Taihang mountains. They want your goods, not your life.') },
      { name: tx('山路塌了', 'Landslide'), text: tx('一段山路塌了，骡子只能一匹一匹地过。', 'Part of the mountain path is gone. The mules must cross one by one.') },
    ],
    about: tx('沿汉水坐船到赊旗（今河南社旗），换骡马过洛阳、渡黄河、翻太行山，到山西祁县。', 'Up the Han river to Sheqi in today’s Henan, then by mule past Luoyang, over the Yellow River and the Taihang mountains to Qixian in Shanxi.'),
    history: tx('史实：赊旗镇的山陕会馆是山西、陕西商人凑钱盖的，今天还在。', 'History: the guildhall in Sheqi, paid for by merchants from Shanxi and Shaanxi, still stands.'),
  },
  {
    at: [112.3, 37.3], way: [[112.6, 37.9], [113.3, 40.1], [114.9, 40.8], [113.5, 43], [110.5, 45.3], [106.9, 47.9], [106.5, 50.3]],
    name: tx('祁县', 'Qixian'), to: tx('恰克图', 'Kyakhta'), icon: '🐫', next: 'kyakhta', cap: [2, 0, 3, 3],
    troubles: [
      { name: tx('暴风雪', 'Blizzard'), text: tx('风雪里看不见路，骆驼走散了就找不回来。', 'You can’t see the road in the snow. Camels that stray are lost.') },
      { name: tx('狼群', 'Wolves'), text: tx('夜里狼围着驼队转，骆驼一惊就乱跑。', 'Wolves circle the caravan at night, and a frightened camel bolts.') },
    ],
    about: tx('大车到张家口换骆驼，穿过戈壁，经库伦（今蒙古国乌兰巴托）到恰克图（今属俄罗斯）。夏天骆驼要歇着长膘。', 'By cart to Zhangjiakou, then by camel over the Gobi and through Urga, today’s Ulaanbaatar in Mongolia, to Kyakhta, now in Russia. In summer the camels rest and fatten.'),
    history: tx('史实：驼队常在下午三四点上路，一直走到天快亮，再放骆驼吃草。', 'History: caravans often set out at three or four in the afternoon, walked until nearly dawn, then let the camels graze.'),
  },
  {
    at: [111.2, 28.4], way: [[112.3, 28.6], [113.1, 29.4], [113.6, 30], [114.3, 30.6]],
    name: tx('安化', 'Anhua'), to: tx('汉口', 'Hankou'), icon: '⛵', next: 1, cap: [2, 2, 2, 1],
    open: { from: 4, cost: 60, text: tx('多一个进货的地方，太平军也挡不住。', 'A second place to buy tea, out of the army’s reach.') },
    troubles: [
      { name: tx('水匪', 'River pirates'), text: tx('芦苇荡里藏着小船，专等落单的货船。', 'Small boats hide in the reeds, waiting for a lone cargo boat.') },
      { name: tx('大风浪', 'High waves'), text: tx('洞庭湖上起了风，小船装得满，一晃就进水。', 'A gale on Dongting Lake. Small, full boats take on water.') },
    ],
    about: tx('湖南安化的茶坐船顺资江而下，过洞庭湖，进长江到汉口。', 'Tea from Anhua in Hunan goes down the Zi river by boat, across Dongting Lake and along the Yangtze to Hankou.'),
    history: tx('史实：太平军断了福建的茶路，晋商改到湖南、湖北买茶，还出钱种茶、加工。安化黑茶是当时重要的外销茶。', 'History: when the Taiping army cut the road from Fujian, Shanxi merchants turned to Hunan and Hubei and paid for planting and processing there. Anhua dark tea was a major export.'),
  },
  {
    at: [112.3, 37.3], way: [[112.4, 39.3], [112.3, 40.2], [111.7, 40.8]],
    name: tx('祁县西口', 'West road'), to: tx('归化城', 'Guihua'), icon: '🛒', next: 'guihua', shares: 2, cap: [2, 2, 2, 2],
    open: { from: 7, cost: 70, text: tx('多一个卖茶的地方，两边分开卖，价钱跌得慢。', 'A second market. Selling in two places keeps prices up.') },
    troubles: [
      { name: tx('关卡刁难', 'Checkpoint'), text: tx('杀虎口的守军翻来翻去，不打点就不放行。', 'The guards at Shahukou search everything and won’t let you pass without a gift.') },
      { name: tx('车轴断了', 'Broken axles'), text: tx('路烂，几辆大车趴在半道，货没人看。', 'On a bad road several carts have broken down, and nobody is watching the goods.') },
    ],
    about: tx('从祁县往北过大同，出长城的杀虎口，到归化城（今内蒙古呼和浩特）。茶在那里卖给走草原的商队。', 'North from Qixian past Datong, through the Great Wall at Shahukou, to Guihua, today’s Hohhot in Inner Mongolia. Traders there take the tea out to the steppe.'),
    history: tx('史实：归化城的大商号大盛魁拿砖茶、布匹去草原换牲口。有记载说，一块砖茶能抵一只小羊。', 'History: Dashengkui, the great trading house of Guihua, took brick tea and cloth to the steppe and came back with livestock. By one account a brick of tea was worth a lamb.'),
  },
];
/** Seasons from buying a load to selling it: every tea passes three points. */
export const TRIP = 3;

export type ManagerId = 'cheng' | 'guo' | 'bater' | 'duan';
export interface Manager {
  id: ManagerId;
  name: string;
  /** The season they join. */
  from: number;
  /** Loads a season they add at each point. */
  plus: number[];
  /** Shown on their button: icons and numbers only. */
  skills: string[];
  /** The same in words. */
  good: string[];
  /** Tea sells for this much more where they are posted at a point that sends to a market. */
  sells?: number;
  bio: string;
  history: string;
}
export const MANAGERS: Record<ManagerId, Manager> = {
  cheng: {
    id: 'cheng', from: 1, name: tx('程水生', 'Cheng Shuisheng'), plus: [4, 3, 1, 4, 1], skills: ['⛵ +4', '🐴 +3'],
    good: [tx('⛵ 武夷山、安化的船运：每季多运 4 担。', '⛵ Boats from Wuyi and Anhua: 4 more loads a season.'), tx('🐴 汉口：先走汉水，他也熟，多运 3 担。', '🐴 Hankou: the road starts on the Han river, which he knows. 3 more loads.')],
    bio: tx('江西河口镇的船工，从小在水上长大，认得每一处浅滩。', 'A boatman from Hekou in Jiangxi. He grew up on the water and knows every shoal.'),
    history: tx('史实：河口镇是茶叶换船的大码头，江边挤满了货栈和船。', 'History: Hekou was a great port where tea changed boats, its bank packed with warehouses.'),
  },
  guo: {
    id: 'guo', from: 1, name: tx('郭铁锁', 'Guo Tiesuo'), plus: [1, 4, 3, 1, 4], skills: ['🐴🛒 +4', '🐫 +3'],
    good: [tx('🐴🛒 汉口的骡马、西口的大车：每季多运 4 担。', '🐴🛒 Mules from Hankou and carts on the west road: 4 more loads a season.'), tx('🐫 祁县：到张家口那段要用大车，多运 3 担。', '🐫 Qixian: the stretch to Zhangjiakou goes by cart. 3 more loads.')],
    bio: tx('山西祁县人，赶了二十年大车，一听声音就知道哪根车轴要断。', 'From Qixian in Shanxi. After twenty years of driving carts he can hear which axle is about to go.'),
    history: tx('史实：晋商外派的伙计按规矩不带家眷，要好几年才能回一次家。', 'History: Shanxi merchants’ staff were sent out without their families and went home only once in several years.'),
  },
  bater: {
    id: 'bater', from: 9, name: tx('巴特尔', 'Bater'), plus: [1, 1, 5, 1, 4], skills: ['🐫 +5', '🛒 +4'],
    good: [tx('🐫 祁县的驼队：每季多运 5 担。', '🐫 Camels from Qixian: 5 more loads a season.'), tx('🛒 西口：归化城的路他常走，多运 4 担。', '🛒 West road: he often goes to Guihua. 4 more loads.')],
    bio: tx('蒙古驼队的领队，在库伦（今乌兰巴托）长大，闻得出要变天。', 'A Mongol caravan leader raised in Urga, today’s Ulaanbaatar. He can smell a change of weather.'),
    history: tx('史实：茶叶生意最旺的时候，每年有几十万峰骆驼在张家口和库伦之间来往。', 'History: at the height of the tea trade, hundreds of thousands of camels went between Zhangjiakou and Urga each year.'),
  },
  duan: {
    id: 'duan', from: 13, name: tx('段明远', 'Duan Mingyuan'), plus: [3, 3, 3, 3, 3], skills: [tx('都 +3', 'all +3'), '💰 +10%'], sells: 0.1,
    good: [tx('不管派到哪里：每季多运 3 担。', 'Anywhere: 3 more loads a season.'), tx('💰 在祁县或西口：会谈价，从那里运去卖的茶，卖价高 10%。', '💰 At Qixian or on the west road: he bargains well, and tea sent to market from there sells for 10% more.')],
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
    line: tx('武夷山的茶出不来。安化的茶还能走。', 'Wuyi tea can’t get out. Anhua tea still can.'),
    body: tx('太平军打到长江，武夷山这条路停运。要接着买茶，就得开安化那条路。', 'The Taiping army has reached the Yangtze and the Wuyi road is closed. To go on buying tea, open the road to Anhua.'),
    rumour: tx('听说太平军往长江来了，武夷山的茶下一季怕是出不来。可以先开安化的路。', 'Word is the Taiping army is nearing the Yangtze. Next season Wuyi tea may not get out. You could open the Anhua road first.'),
    history: tx('史实：太平军控制长江中下游后，福建茶北上的路断了，晋商改到湖南、湖北买茶，还出钱种茶、加工。', 'History: when the Taiping army held the middle and lower Yangtze, Fujian tea could not go north. Shanxi merchants turned to Hunan and Hubei and paid for planting and processing there.'),
  },
  {
    from: 9, icon: '🛶', title: tx('茶路重开', 'The road reopens'),
    line: tx('武夷山的路又通了，两边都能进货。', 'The Wuyi road is open again. Buy from both places.'),
    body: tx('武夷山的路又通了，武夷茶卖得最贵。货多了，留心别堵在汉口和祁县。', 'The Wuyi road is open again, and its tea sells for the most. With more tea coming, watch for jams at Hankou and Qixian.'),
    rumour: tx('南边传来消息，武夷山的路下一季能通。', 'News from the south: the Wuyi road should open next season.'),
    history: tx('史实：恰克图原先只许以货换货，商人拿茶换毛皮和呢绒。这几年俄国才放开用银钱买茶。', 'History: Kyakhta had been a barter market where tea was swapped for furs and woollens. Only in these years did Russia allow tea to be bought with money.'),
  },
  {
    from: 13, icon: '🏭', title: tx('俄商到汉口', 'Russians in Hankou'),
    line: tx('恰克图茶价跌了 25%，归化城没跌。', 'Tea in Kyakhta is down 25%. Guihua has not fallen.'),
    body: tx('俄国商人自己到汉口办茶，恰克图茶价跌 25%。归化城的价钱没变。', 'Russian merchants now buy tea in Hankou themselves. Prices in Kyakhta fall 25%. Guihua still pays the same.'),
    rumour: tx('俄国商人自己去汉口了，下一季恰克图茶价要跌。', 'Russian merchants have gone to Hankou. Next season tea prices in Kyakhta will fall.'),
    history: tx('史实：俄国商人在汉口开了砖茶厂，后来用上蒸汽机。茶从长江走海路去俄国，草原上的老路慢慢冷清。', 'History: Russian merchants opened brick tea factories in Hankou and later ran them on steam. Tea went to Russia by river and sea, and the old road over the steppe grew quiet.'),
  },
];
export const WAR = { from: 5, until: 8 };
export const CHEAP_FROM = 13;
export const CHEAP = 0.75;

export const RATINGS = [
  { min: 1750, name: tx('茶路大东家', 'Master of the Tea Road'), text: tx('从武夷山到恰克图，提起你的字号，人人都知道。', 'From Wuyi to Kyakhta, everyone knows the name of your house.') },
  { min: 1250, name: tx('殷实茶庄', 'Solid tea house'), text: tx('几位掌柜分到了红利，都说明年还跟着你干。', 'Your managers got their share of the profit and want to stay on.') },
  { min: 700, name: tx('小有赚头', 'A small profit'), text: tx('账上有盈余。要是早点看出哪里最堵，还能多赚些。', 'The books are in the black. Spot the worst jam sooner and there is more to earn.') },
  { min: 0, name: tx('白忙一场', 'All for little'), text: tx('茶堵在路上，银子也堵在路上。换个派法再试试。', 'The tea got stuck, and so did the money. Try posting people differently.') },
];
