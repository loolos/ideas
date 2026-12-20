/** Map regions, cities, minority dots and religious orders. Coordinates are [lon, lat]. */

export interface RegionPart {
  /** ISO 3166 numeric code as used by world-atlas. */
  code: string;
  /** Keep only the part north (or south) of this latitude. */
  north?: number;
  south?: number;
}

export interface Region {
  id: string;
  name: string;
  parts: RegionPart[];
  label: [number, number];
  /** Languages and key places, shown on the region card. */
  info: string;
}

export const REGIONS: Region[] = [
  { id: 'palestine', name: '巴勒斯坦', parts: [{ code: '376' }, { code: '275' }, { code: '400' }], label: [35.6, 31.3], info: '阿拉米语、希腊语、希伯来语。耶路撒冷。' },
  { id: 'syria', name: '叙利亚', parts: [{ code: '760' }, { code: '422' }], label: [38.5, 35.2], info: '叙利亚语（阿拉米语的一支）、希腊语。安提阿、大马士革、埃德萨。' },
  { id: 'egypt', name: '埃及', parts: [{ code: '818' }], label: [30, 26.5], info: '科普特语、希腊语。亚历山大是希腊化世界的学术之都。' },
  { id: 'anatolia', name: '小亚细亚', parts: [{ code: '792' }, { code: '196' }], label: [33, 39], info: '希腊语。以弗所、尼西亚、迦克墩，以及君士坦丁堡对岸。' },
  { id: 'greece', name: '希腊', parts: [{ code: '300' }, { code: '008' }, { code: '807' }], label: [22, 39.6], info: '希腊语。君士坦丁堡的腹地。' },
  { id: 'balkans', name: '巴尔干', parts: [{ code: '688' }, { code: '100' }, { code: '642' }, { code: '070' }, { code: '499' }, { code: '498' }], label: [24, 44], info: '哥特人走过的地方，后来是保加利亚、塞尔维亚、瓦拉几亚。' },
  { id: 'italy', name: '意大利', parts: [{ code: '380' }], label: [12.8, 43], info: '拉丁语。罗马、拉文纳、米兰。' },
  { id: 'gaul', name: '高卢 / 法兰西', parts: [{ code: '250' }, { code: '056' }, { code: '442' }], label: [2.5, 46.8], info: '拉丁语，后来是法语。里昂、克吕尼、巴黎、阿维尼翁。' },
  { id: 'iberia', name: '伊比利亚', parts: [{ code: '724' }, { code: '620' }], label: [-4, 40], info: '拉丁语，后来是西班牙语、葡萄牙语、阿拉伯语。托莱多、科尔多瓦。' },
  { id: 'africa', name: '北非', parts: [{ code: '788' }, { code: '012' }, { code: '434' }, { code: '504' }], label: [6, 31.5], info: '拉丁语、布匿语、柏柏尔语。迦太基、希波（奥古斯丁的城）。' },
  { id: 'armenia', name: '亚美尼亚', parts: [{ code: '051' }, { code: '031' }], label: [45.5, 40.2], info: '亚美尼亚语。301 年前后成为第一个以基督教为国教的王国。' },
  { id: 'georgia', name: '格鲁吉亚', parts: [{ code: '268' }], label: [43.5, 42.2], info: '格鲁吉亚语。4 世纪受洗。' },
  { id: 'persia', name: '美索不达米亚与波斯', parts: [{ code: '368' }, { code: '364' }], label: [50, 33], info: '叙利亚语、波斯语。萨珊王朝的首都泰西封，与罗马为世仇。' },
  { id: 'arabia', name: '阿拉伯半岛', parts: [{ code: '682' }, { code: '887' }, { code: '512' }, { code: '784' }, { code: '634' }, { code: '048' }, { code: '414' }], label: [45, 23.5], info: '阿拉伯语。麦加、麦地那。7 世纪伊斯兰教从这里兴起。' },
  { id: 'ethiopia', name: '埃塞俄比亚', parts: [{ code: '231' }, { code: '232' }], label: [39.5, 10.5], info: '吉兹语。阿克苏姆王国 4 世纪受洗，主教由亚历山大派来。' },
  { id: 'rus', name: '罗斯', parts: [{ code: '643' }, { code: '804' }, { code: '112' }], label: [34, 53], info: '斯拉夫语。基辅、诺夫哥罗德，后来是莫斯科。' },
  { id: 'germany-n', name: '北德意志', parts: [{ code: '276', north: 50.6 }], label: [10.5, 52.5], info: '德语。维滕堡、萨克森、勃兰登堡、汉萨城市。' },
  { id: 'germany-s', name: '南德与奥地利', parts: [{ code: '276', south: 50.6 }, { code: '040' }], label: [12.5, 48.2], info: '德语。沃尔姆斯、奥格斯堡、巴伐利亚、维也纳。' },
  { id: 'bohemia', name: '波希米亚', parts: [{ code: '203' }], label: [15.3, 49.8], info: '捷克语、德语。布拉格，查理大学。' },
  { id: 'swiss', name: '瑞士', parts: [{ code: '756' }], label: [8.2, 46.8], info: '德语、法语。苏黎世、日内瓦、巴塞尔。' },
  { id: 'lowlands', name: '尼德兰', parts: [{ code: '528' }], label: [5.5, 52.3], info: '荷兰语。阿姆斯特丹、莱顿。' },
  { id: 'england', name: '英格兰', parts: [{ code: '826', south: 55.3 }], label: [-1.5, 52.5], info: '英语、拉丁语。伦敦、坎特伯雷、牛津。' },
  { id: 'scotland', name: '苏格兰', parts: [{ code: '826', north: 55.3 }], label: [-4.2, 57], info: '苏格兰语、盖尔语。爱丁堡、圣安德鲁斯。' },
  { id: 'ireland', name: '爱尔兰', parts: [{ code: '372' }], label: [-8, 53.2], info: '爱尔兰语。圣帕特里克 5 世纪传教。' },
  { id: 'nordic', name: '北欧', parts: [{ code: '578' }, { code: '752' }, { code: '208' }, { code: '246' }], label: [15, 61], info: '诺尔斯语诸语言。约 1000 年前后改信基督教。' },
  { id: 'poland', name: '波兰', parts: [{ code: '616' }], label: [19.5, 52], info: '波兰语。966 年受洗。' },
  { id: 'baltic', name: '普鲁士与利沃尼亚', parts: [{ code: '440' }, { code: '428' }, { code: '233' }], label: [24.5, 56.5], info: '波罗的诸语言、德语。欧洲最后改信基督教的地方，条顿骑士团的国土。' },
  { id: 'hungary', name: '匈牙利与克罗地亚', parts: [{ code: '348' }, { code: '703' }, { code: '191' }, { code: '705' }], label: [19, 46.8], info: '匈牙利语、斯拉夫语。1000 年前后受洗。' },
];

export const REGION: Record<string, Region> = Object.fromEntries(REGIONS.map((r) => [r.id, r]));

export const CITIES: Record<string, { name: string; at: [number, number] }> = {
  jerusalem: { name: '耶路撒冷', at: [35.23, 31.78] },
  antioch: { name: '安提阿', at: [36.16, 36.2] },
  alexandria: { name: '亚历山大', at: [29.92, 31.2] },
  rome: { name: '罗马', at: [12.5, 41.9] },
  nicaea: { name: '尼西亚', at: [29.72, 40.43] },
  constantinople: { name: '君士坦丁堡', at: [28.98, 41.01] },
  ephesus: { name: '以弗所', at: [27.34, 37.94] },
  chalcedon: { name: '迦克墩', at: [29.03, 40.99] },
  ctesiphon: { name: '泰西封', at: [44.58, 33.09] },
  edessa: { name: '埃德萨', at: [38.79, 37.16] },
  aksum: { name: '阿克苏姆', at: [38.72, 14.13] },
  mecca: { name: '麦加', at: [39.83, 21.42] },
  medina: { name: '麦地那', at: [39.61, 24.47] },
  damascus: { name: '大马士革', at: [36.29, 33.51] },
  baghdad: { name: '巴格达', at: [44.37, 33.31] },
  cordoba: { name: '科尔多瓦', at: [-4.78, 37.88] },
  florence: { name: '佛罗伦萨', at: [11.25, 43.77] },
  moscow: { name: '莫斯科', at: [37.62, 55.75] },
  palmyra: { name: '帕迈拉', at: [-77.23, 43.06] },
  nauvoo: { name: '诺伍', at: [-91.38, 40.55] },
  saltlake: { name: '盐湖城', at: [-111.89, 40.76] },
  washington: { name: '华盛顿', at: [-77.04, 38.9] },
  cluny: { name: '克吕尼', at: [4.66, 46.43] },
  yavne: { name: '雅弗内', at: [34.74, 31.88] },
  clairvaux: { name: '克莱尔沃', at: [4.78, 48.15] },
  canossa: { name: '卡诺莎', at: [10.45, 44.58] },
  worms: { name: '沃尔姆斯', at: [8.36, 49.63] },
  clermont: { name: '克莱蒙', at: [3.08, 45.78] },
  acre: { name: '阿卡', at: [35.08, 32.93] },
  paris: { name: '巴黎', at: [2.35, 48.86] },
  marienburg: { name: '马林堡', at: [19.03, 54.04] },
  rhodes: { name: '罗得岛', at: [28.22, 36.43] },
  vienne: { name: '维埃纳', at: [4.87, 45.52] },
  lyon: { name: '里昂', at: [4.84, 45.76] },
  assisi: { name: '阿西西', at: [12.62, 43.07] },
  toulouse: { name: '图卢兹', at: [1.44, 43.6] },
  avignon: { name: '阿维尼翁', at: [4.81, 43.95] },
  pisa: { name: '比萨', at: [10.4, 43.72] },
  constance: { name: '康斯坦茨', at: [9.17, 47.66] },
  oxford: { name: '牛津', at: [-1.26, 51.75] },
  prague: { name: '布拉格', at: [14.42, 50.09] },
  basel: { name: '巴塞尔', at: [7.59, 47.56] },
  wittenberg: { name: '维滕堡', at: [12.65, 51.87] },
  augsburg: { name: '奥格斯堡', at: [10.9, 48.37] },
  zurich: { name: '苏黎世', at: [8.54, 47.37] },
  marburg: { name: '马尔堡', at: [8.77, 50.8] },
  geneva: { name: '日内瓦', at: [6.14, 46.2] },
  london: { name: '伦敦', at: [-0.13, 51.51] },
  canterbury: { name: '坎特伯雷', at: [1.08, 51.28] },
  trent: { name: '特利腾', at: [11.12, 46.07] },
  edinburgh: { name: '爱丁堡', at: [-3.19, 55.95] },
  westminster: { name: '威斯敏斯特', at: [-0.13, 51.5] },
  kiev: { name: '基辅', at: [30.52, 50.45] },
  beijing: { name: '北京', at: [116.4, 39.9] },
  macau: { name: '澳门', at: [113.54, 22.2] },
  changan: { name: '长安', at: [108.94, 34.34] },
  fujian: { name: '福建', at: [119.3, 26.08] },
  cambridge: { name: '剑桥', at: [0.12, 52.2] },
  bedford: { name: '贝德福德', at: [-0.47, 52.14] },
  bristol: { name: '布里斯托尔', at: [-2.59, 51.45] },
};

/** Minorities too small to colour a whole region. Shown from chapter `from` on (until `to`). */
export interface Dot {
  at: [number, number];
  label: string;
  fill: import('./types').Fill;
  from: number;
  to?: number;
}

export const DOTS: Dot[] = [
  { at: [7.2, 44.9], label: '韦尔多派山谷', fill: 'waldensian', from: 10 },
  { at: [-1.9, 52.3], label: '罗拉德派', fill: 'hussite', from: 12, to: 14 },
  { at: [0.5, 46.5], label: '胡格诺派', fill: 'reformed', from: 15 },
  { at: [5.8, 53.2], label: '门诺派', fill: 'anabaptist', from: 15 },
  { at: [21.6, 47.5], label: '匈牙利改革宗', fill: 'reformed', from: 15 },
  { at: [16.6, 49.2], label: '摩拉维亚弟兄', fill: 'hussite', from: 17 },
  { at: [-2.6, 51.5], label: '不从国教者', fill: 'nonconformist', from: 19 },
  { at: [-1.5, 53.8], label: '卫理会', fill: 'methodist', from: 20 },
  { at: [42.6, 37.3], label: '东方教会', fill: 'east', from: 5 },
  { at: [44.4, 32.5], label: '巴比伦犹太学院', fill: 'judaism', from: 2 },
  { at: [35.5, 32.9], label: '加利利犹太社区', fill: 'judaism', from: 2 },
];

/** Religious orders and military orders: badges on the map, not branches. */
export interface Order {
  id: string;
  name: string;
  founded: string;
  habit: string;
  rule: string;
  story: string;
  icon: string;
  color: string;
  /** Strongholds: shown from chapter `from` until chapter `to`. */
  places: { at: [number, number]; name: string; from: number; to?: number }[];
}

export const ORDERS: Order[] = [
  {
    id: 'cluny',
    name: '克吕尼修会',
    founded: '910 年，阿基坦公爵威廉一世创立',
    habit: '黑袍本笃会士',
    rule: '修院直属教宗，不归地方领主和主教管。',
    story: '鼎盛时克吕尼的大教堂是西方最大的教堂，直到 16 世纪罗马的新圣伯多禄大殿才超过它。',
    icon: '⛪',
    color: '#4a4a4a',
    places: [
      { at: [4.66, 46.43], name: '克吕尼', from: 7 },
      { at: [-4.4, 42.4], name: '萨阿贡', from: 7 },
      { at: [-0.04, 51.47], name: '伯蒙德西', from: 7 },
    ],
  },
  {
    id: 'hospitallers',
    name: '医院骑士团',
    founded: '约 1113 年获教宗承认',
    habit: '黑袍白十字（作战时红袍白十字）',
    rule: '照顾朝圣者与病人，后来也打仗。',
    story: '丢了圣地后先去罗得岛，1530 年转到马耳他，所以后来也叫马耳他骑士团，今天还在。',
    icon: '✚',
    color: '#202020',
    places: [
      { at: [35.23, 31.78], name: '耶路撒冷', from: 9, to: 9 },
      { at: [36.29, 34.78], name: '骑士堡', from: 9, to: 9 },
      { at: [28.22, 36.43], name: '罗得岛', from: 10, to: 16 },
      { at: [14.51, 35.9], name: '马耳他', from: 17 },
    ],
  },
  {
    id: 'templars',
    name: '圣殿骑士团',
    founded: '1119 年前后，耶路撒冷',
    habit: '白袍红十字',
    rule: '武装修士，保护朝圣路，后来经营欧洲最早的跨国银行业务。',
    story: '1307 年 10 月 13 日（星期五）法王腓力四世下令全境逮捕；1312 年被教宗解散，1314 年大团长莫莱被烧死。',
    icon: '✠',
    color: '#b22222',
    places: [
      { at: [35.23, 31.78], name: '耶路撒冷', from: 9, to: 9 },
      { at: [2.36, 48.86], name: '巴黎圣殿', from: 9, to: 9 },
    ],
  },
  {
    id: 'teutonic',
    name: '条顿骑士团',
    founded: '1190 年阿卡的德意志医院，1198 年改为骑士团',
    habit: '白袍黑十字',
    rule: '先在圣地，后来转向波罗的海征服与传教。',
    story: '1525 年大团长阿尔布雷希特改信路德宗，把骑士团领地变成世俗的普鲁士公国，这就是后来普鲁士的起点。',
    icon: '✙',
    color: '#111111',
    places: [
      { at: [35.08, 32.93], name: '阿卡', from: 9, to: 9 },
      { at: [19.03, 54.04], name: '马林堡', from: 9, to: 12 },
      { at: [24.1, 56.95], name: '里加', from: 9, to: 12 },
    ],
  },
  {
    id: 'franciscans',
    name: '方济各会',
    founded: '1209 年，阿西西的方济各',
    habit: '灰褐色粗袍，腰系三结绳',
    rule: '彻底守贫，在城市里讲道、乞食。',
    story: '方济各 1219 年随十字军到埃及，穿过战线去见苏丹卡米勒，两人谈了一场，平安回来。',
    icon: '♰',
    color: '#8b6b45',
    places: [
      { at: [12.62, 43.07], name: '阿西西', from: 10 },
      { at: [-1.26, 51.75], name: '牛津', from: 10 },
      { at: [113.54, 22.2], name: '澳门', from: 18 },
    ],
  },
  {
    id: 'dominicans',
    name: '多明我会',
    founded: '1216 年，多明我（古斯曼）',
    habit: '白袍黑斗篷',
    rule: '“宣道兄弟会”：读书、讲道、驳斥异端。',
    story: '托马斯·阿奎那是多明我会士。会名 Dominicani 被人拆成 Domini canes，“主的猎犬”，会徽里真有一只叼火把的狗。',
    icon: '☩',
    color: '#333333',
    places: [
      { at: [1.44, 43.6], name: '图卢兹', from: 10 },
      { at: [2.35, 48.86], name: '巴黎', from: 10 },
      { at: [118.1, 24.5], name: '福建', from: 18 },
    ],
  },
  {
    id: 'jesuits',
    name: '耶稣会',
    founded: '1540 年，罗耀拉',
    habit: '普通黑色教士服',
    rule: '对教宗额外宣誓服从，办学校、去海外传教。',
    story: '1773 年被教宗解散，却在俄国的叶卡捷琳娜二世保护下活了下来，1814 年恢复。第一位耶稣会士教宗是方济各（2013 年当选）。',
    icon: '☀',
    color: '#1a1a1a',
    places: [
      { at: [12.48, 41.9], name: '罗马', from: 17 },
      { at: [116.4, 39.9], name: '北京', from: 18 },
      { at: [19.94, 50.06], name: '克拉科夫', from: 17 },
    ],
  },
];
