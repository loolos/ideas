/** Map regions, cities, minority dots and religious orders. Coordinates are [lon, lat]. */

import { tx } from '../../shared/i18n';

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
  { id: 'palestine', name: tx('巴勒斯坦', 'Palestine'), parts: [{ code: '376' }, { code: '275' }, { code: '400' }], label: [35.6, 31.3], info: tx('阿拉米语、希腊语、希伯来语。耶路撒冷。', 'Aramaic, Greek, Hebrew. Jerusalem.') },
  { id: 'syria', name: tx('叙利亚', 'Syria'), parts: [{ code: '760' }, { code: '422' }], label: [38.5, 35.2], info: tx('叙利亚语（阿拉米语的一支）、希腊语。安提阿、大马士革、埃德萨。', 'Syriac (a form of Aramaic) and Greek. Antioch, Damascus, Edessa.') },
  { id: 'egypt', name: tx('埃及', 'Egypt'), parts: [{ code: '818' }], label: [30, 26.5], info: tx('科普特语、希腊语。亚历山大是希腊化世界的学术之都。', 'Coptic and Greek. Alexandria was a capital of learning in the Greek world.') },
  { id: 'anatolia', name: tx('小亚细亚', 'Asia Minor'), parts: [{ code: '792' }, { code: '196' }], label: [33, 39], info: tx('希腊语。以弗所、尼西亚、迦克墩，以及君士坦丁堡对岸。', 'Greek. Ephesus, Nicaea and Chalcedon, across from Constantinople.') },
  { id: 'greece', name: tx('希腊', 'Greece'), parts: [{ code: '300' }, { code: '008' }, { code: '807' }], label: [22, 39.6], info: tx('希腊语。君士坦丁堡的腹地。', 'Greek. The hinterland of Constantinople.') },
  { id: 'balkans', name: tx('巴尔干', 'Balkans'), parts: [{ code: '688' }, { code: '100' }, { code: '642' }, { code: '070' }, { code: '499' }, { code: '498' }], label: [24, 44], info: tx('哥特人走过的地方，后来是保加利亚、塞尔维亚、瓦拉几亚。', 'Where the Goths passed through; later Bulgaria, Serbia and Wallachia.') },
  { id: 'italy', name: tx('意大利', 'Italy'), parts: [{ code: '380' }], label: [12.8, 43], info: tx('拉丁语。罗马、拉文纳、米兰。', 'Latin. Rome, Ravenna, Milan.') },
  { id: 'gaul', name: tx('高卢 / 法兰西', 'Gaul / France'), parts: [{ code: '250' }, { code: '056' }, { code: '442' }], label: [2.5, 46.8], info: tx('拉丁语，后来是法语。里昂、克吕尼、巴黎、阿维尼翁。', 'Latin, later French. Lyon, Cluny, Paris, Avignon.') },
  { id: 'iberia', name: tx('伊比利亚', 'Iberia'), parts: [{ code: '724' }, { code: '620' }], label: [-4, 40], info: tx('拉丁语，后来是西班牙语、葡萄牙语、阿拉伯语。托莱多、科尔多瓦。', 'Latin, later Spanish, Portuguese and Arabic. Toledo, Córdoba.') },
  { id: 'africa', name: tx('北非', 'North Africa'), parts: [{ code: '788' }, { code: '012' }, { code: '434' }, { code: '504' }], label: [6, 31.5], info: tx('拉丁语、布匿语、柏柏尔语。迦太基、希波（奥古斯丁的城）。', 'Latin, Punic, Berber. Carthage and Hippo, Augustine’s city.') },
  { id: 'armenia', name: tx('亚美尼亚', 'Armenia'), parts: [{ code: '051' }, { code: '031' }], label: [45.5, 40.2], info: tx('亚美尼亚语。301 年前后成为第一个以基督教为国教的王国。', 'Armenian. Around 301 the first kingdom to make Christianity its religion.') },
  { id: 'georgia', name: tx('格鲁吉亚', 'Georgia'), parts: [{ code: '268' }], label: [43.5, 42.2], info: tx('格鲁吉亚语。4 世纪受洗。', 'Georgian. Baptised in the 4th century.') },
  { id: 'persia', name: tx('美索不达米亚与波斯', 'Mesopotamia and Persia'), parts: [{ code: '368' }, { code: '364' }], label: [50, 33], info: tx('叙利亚语、波斯语。萨珊王朝的首都泰西封，与罗马为世仇。', 'Syriac and Persian. Ctesiphon, capital of the Sasanians, Rome’s old enemies.') },
  { id: 'arabia', name: tx('阿拉伯半岛', 'Arabia'), parts: [{ code: '682' }, { code: '887' }, { code: '512' }, { code: '784' }, { code: '634' }, { code: '048' }, { code: '414' }], label: [45, 23.5], info: tx('阿拉伯语。麦加、麦地那。7 世纪伊斯兰教从这里兴起。', 'Arabic. Mecca, Medina. Islam arose here in the 7th century.') },
  { id: 'ethiopia', name: tx('埃塞俄比亚', 'Ethiopia'), parts: [{ code: '231' }, { code: '232' }], label: [39.5, 10.5], info: tx('吉兹语。阿克苏姆王国 4 世纪受洗，主教由亚历山大派来。', 'Ge’ez. The kingdom of Aksum was baptised in the 4th century, and its bishops came from Alexandria.') },
  { id: 'rus', name: tx('罗斯', 'Rus'), parts: [{ code: '643' }, { code: '804' }, { code: '112' }], label: [34, 53], info: tx('斯拉夫语。基辅、诺夫哥罗德，后来是莫斯科。', 'Slavic. Kyiv, Novgorod, later Moscow.') },
  { id: 'germany-n', name: tx('北德意志', 'Northern Germany'), parts: [{ code: '276', north: 50.6 }], label: [10.5, 52.5], info: tx('德语。维滕堡、萨克森、勃兰登堡、汉萨城市。', 'German. Wittenberg, Saxony, Brandenburg, the Hanseatic cities.') },
  { id: 'germany-s', name: tx('南德与奥地利', 'Southern Germany and Austria'), parts: [{ code: '276', south: 50.6 }, { code: '040' }], label: [12.5, 48.2], info: tx('德语。沃尔姆斯、奥格斯堡、巴伐利亚、维也纳。', 'German. Worms, Augsburg, Bavaria, Vienna.') },
  { id: 'bohemia', name: tx('波希米亚', 'Bohemia'), parts: [{ code: '203' }], label: [15.3, 49.8], info: tx('捷克语、德语。布拉格，查理大学。', 'Czech and German. Prague and its university.') },
  { id: 'swiss', name: tx('瑞士', 'Switzerland'), parts: [{ code: '756' }], label: [8.2, 46.8], info: tx('德语、法语。苏黎世、日内瓦、巴塞尔。', 'German and French. Zurich, Geneva, Basel.') },
  { id: 'lowlands', name: tx('尼德兰', 'Netherlands'), parts: [{ code: '528' }], label: [5.5, 52.3], info: tx('荷兰语。阿姆斯特丹、莱顿。', 'Dutch. Amsterdam, Leiden.') },
  { id: 'england', name: tx('英格兰', 'England'), parts: [{ code: '826', south: 55.3 }], label: [-1.5, 52.5], info: tx('英语、拉丁语。伦敦、坎特伯雷、牛津。', 'English, Latin. London, Canterbury, Oxford.') },
  { id: 'scotland', name: tx('苏格兰', 'Scotland'), parts: [{ code: '826', north: 55.3 }], label: [-4.2, 57], info: tx('苏格兰语、盖尔语。爱丁堡、圣安德鲁斯。', 'Scots, Gaelic. Edinburgh, St Andrews.') },
  { id: 'ireland', name: tx('爱尔兰', 'Ireland'), parts: [{ code: '372' }], label: [-8, 53.2], info: tx('爱尔兰语。圣帕特里克 5 世纪传教。', 'Irish. St Patrick preached here in the 5th century.') },
  { id: 'nordic', name: tx('北欧', 'The North'), parts: [{ code: '578' }, { code: '752' }, { code: '208' }, { code: '246' }], label: [15, 61], info: tx('诺尔斯语诸语言。约 1000 年前后改信基督教。', 'Norse languages. Turned Christian around the year 1000.') },
  { id: 'poland', name: tx('波兰', 'Poland'), parts: [{ code: '616' }], label: [19.5, 52], info: tx('波兰语。966 年受洗。', 'Polish. Baptised in 966.') },
  { id: 'baltic', name: tx('普鲁士与利沃尼亚', 'Prussia and Livonia'), parts: [{ code: '440' }, { code: '428' }, { code: '233' }], label: [24.5, 56.5], info: tx('波罗的诸语言、德语。欧洲最后改信基督教的地方，条顿骑士团的国土。', 'Baltic languages, German. The last part of Europe to turn Christian, and the land of the Teutonic Knights.') },
  { id: 'hungary', name: tx('匈牙利与克罗地亚', 'Hungary and Croatia'), parts: [{ code: '348' }, { code: '703' }, { code: '191' }, { code: '705' }], label: [19, 46.8], info: tx('匈牙利语、斯拉夫语。1000 年前后受洗。', 'Hungarian, Slavic. Baptised around the year 1000.') },
];

export const REGION: Record<string, Region> = Object.fromEntries(REGIONS.map((r) => [r.id, r]));

export const CITIES: Record<string, { name: string; at: [number, number] }> = {
  jerusalem: { name: tx('耶路撒冷', 'Jerusalem'), at: [35.23, 31.78] },
  antioch: { name: tx('安提阿', 'Antioch'), at: [36.16, 36.2] },
  alexandria: { name: tx('亚历山大', 'Alexander'), at: [29.92, 31.2] },
  rome: { name: tx('罗马', 'Rome'), at: [12.5, 41.9] },
  nicaea: { name: tx('尼西亚', 'Nicaea'), at: [29.72, 40.43] },
  constantinople: { name: tx('君士坦丁堡', 'Constantinople'), at: [28.98, 41.01] },
  ephesus: { name: tx('以弗所', 'Ephesus'), at: [27.34, 37.94] },
  chalcedon: { name: tx('迦克墩', 'Chalcedon'), at: [29.03, 40.99] },
  ctesiphon: { name: tx('泰西封', 'Ctesiphon'), at: [44.58, 33.09] },
  edessa: { name: tx('埃德萨', 'Edessa'), at: [38.79, 37.16] },
  aksum: { name: tx('阿克苏姆', 'Aksum'), at: [38.72, 14.13] },
  mecca: { name: tx('麦加', 'Mecca'), at: [39.83, 21.42] },
  medina: { name: tx('麦地那', 'Medina'), at: [39.61, 24.47] },
  damascus: { name: tx('大马士革', 'Damascus'), at: [36.29, 33.51] },
  baghdad: { name: tx('巴格达', 'Baghdad'), at: [44.37, 33.31] },
  cordoba: { name: tx('科尔多瓦', 'Córdoba'), at: [-4.78, 37.88] },
  florence: { name: tx('佛罗伦萨', 'Florence'), at: [11.25, 43.77] },
  moscow: { name: tx('莫斯科', 'Moscow'), at: [37.62, 55.75] },
  palmyra: { name: tx('帕迈拉', 'Palmyra'), at: [-77.23, 43.06] },
  nauvoo: { name: tx('诺伍', 'Nauvoo'), at: [-91.38, 40.55] },
  saltlake: { name: tx('盐湖城', 'Salt Lake City'), at: [-111.89, 40.76] },
  washington: { name: tx('华盛顿', 'Washington'), at: [-77.04, 38.9] },
  cluny: { name: tx('克吕尼', 'Cluny'), at: [4.66, 46.43] },
  yavne: { name: tx('雅弗内', 'Yavne'), at: [34.74, 31.88] },
  clairvaux: { name: tx('克莱尔沃', 'Clairvaux'), at: [4.78, 48.15] },
  canossa: { name: tx('卡诺莎', 'Canossa'), at: [10.45, 44.58] },
  worms: { name: tx('沃尔姆斯', 'Worms'), at: [8.36, 49.63] },
  clermont: { name: tx('克莱蒙', 'Clermont'), at: [3.08, 45.78] },
  acre: { name: tx('阿卡', 'Acre'), at: [35.08, 32.93] },
  paris: { name: tx('巴黎', 'Paris'), at: [2.35, 48.86] },
  marienburg: { name: tx('马林堡', 'Marienburg'), at: [19.03, 54.04] },
  rhodes: { name: tx('罗得岛', 'Rhodes'), at: [28.22, 36.43] },
  vienne: { name: tx('维埃纳', 'Vienne'), at: [4.87, 45.52] },
  lyon: { name: tx('里昂', 'Lyon'), at: [4.84, 45.76] },
  assisi: { name: tx('阿西西', 'Assisi'), at: [12.62, 43.07] },
  toulouse: { name: tx('图卢兹', 'Toulouse'), at: [1.44, 43.6] },
  avignon: { name: tx('阿维尼翁', 'Avignon'), at: [4.81, 43.95] },
  pisa: { name: tx('比萨', 'Pisa'), at: [10.4, 43.72] },
  constance: { name: tx('康斯坦茨', 'Constance'), at: [9.17, 47.66] },
  oxford: { name: tx('牛津', 'Oxford'), at: [-1.26, 51.75] },
  prague: { name: tx('布拉格', 'Prague'), at: [14.42, 50.09] },
  basel: { name: tx('巴塞尔', 'Basel'), at: [7.59, 47.56] },
  wittenberg: { name: tx('维滕堡', 'Wittenberg'), at: [12.65, 51.87] },
  augsburg: { name: tx('奥格斯堡', 'Augsburg'), at: [10.9, 48.37] },
  zurich: { name: tx('苏黎世', 'Zurich'), at: [8.54, 47.37] },
  marburg: { name: tx('马尔堡', 'Marburg'), at: [8.77, 50.8] },
  geneva: { name: tx('日内瓦', 'Geneva'), at: [6.14, 46.2] },
  london: { name: tx('伦敦', 'London'), at: [-0.13, 51.51] },
  canterbury: { name: tx('坎特伯雷', 'Canterbury'), at: [1.08, 51.28] },
  trent: { name: tx('特利腾', 'Trent'), at: [11.12, 46.07] },
  edinburgh: { name: tx('爱丁堡', 'Edinburgh'), at: [-3.19, 55.95] },
  westminster: { name: tx('威斯敏斯特', 'Westminster'), at: [-0.13, 51.5] },
  kiev: { name: tx('基辅', 'Kyiv'), at: [30.52, 50.45] },
  beijing: { name: tx('北京', 'Beijing'), at: [116.4, 39.9] },
  macau: { name: tx('澳门', 'Macau'), at: [113.54, 22.2] },
  changan: { name: tx('长安', 'Chang’an'), at: [108.94, 34.34] },
  fujian: { name: tx('福建', 'Fujian'), at: [119.3, 26.08] },
  cambridge: { name: tx('剑桥', 'Cambridge'), at: [0.12, 52.2] },
  bedford: { name: tx('贝德福德', 'Bedford'), at: [-0.47, 52.14] },
  bristol: { name: tx('布里斯托尔', 'Bristol'), at: [-2.59, 51.45] },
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
  { at: [7.2, 44.9], label: tx('韦尔多派山谷', 'Waldensian valleys'), fill: 'waldensian', from: 10 },
  { at: [-1.9, 52.3], label: tx('罗拉德派', 'Lollards'), fill: 'hussite', from: 12, to: 14 },
  { at: [0.5, 46.5], label: tx('胡格诺派', 'Huguenots'), fill: 'reformed', from: 15 },
  { at: [5.8, 53.2], label: tx('门诺派', 'Mennonites'), fill: 'anabaptist', from: 15 },
  { at: [21.6, 47.5], label: tx('匈牙利改革宗', 'Hungarian Reformed'), fill: 'reformed', from: 15 },
  { at: [16.6, 49.2], label: tx('摩拉维亚弟兄', 'Moravian Brethren'), fill: 'hussite', from: 17 },
  { at: [-2.6, 51.5], label: tx('不从国教者', 'Nonconformists'), fill: 'nonconformist', from: 19 },
  { at: [-1.5, 53.8], label: tx('卫理会', 'Methodists'), fill: 'methodist', from: 20 },
  { at: [42.6, 37.3], label: tx('东方教会', 'Church of the East'), fill: 'east', from: 5 },
  { at: [44.4, 32.5], label: tx('巴比伦犹太学院', 'Jewish academies of Babylonia'), fill: 'judaism', from: 2 },
  { at: [35.5, 32.9], label: tx('加利利犹太社区', 'Jewish communities of Galilee'), fill: 'judaism', from: 2 },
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
    name: tx('克吕尼修会', 'Order of Cluny'),
    founded: tx('910 年，阿基坦公爵威廉一世创立', 'Founded in 910 by William I, duke of Aquitaine'),
    habit: tx('黑袍本笃会士', 'Benedictines in black habits'),
    rule: tx('修院直属教宗，不归地方领主和主教管。', 'The monastery answered to the pope alone, not to local lords or bishops.'),
    story: tx('鼎盛时克吕尼的大教堂是西方最大的教堂，直到 16 世纪罗马的新圣伯多禄大殿才超过它。', 'Cluny’s abbey church was the largest in the West until the new St Peter’s in Rome overtook it in the 16th century.'),
    icon: '⛪',
    color: '#4a4a4a',
    places: [
      { at: [4.66, 46.43], name: tx('克吕尼', 'Cluny'), from: 7 },
      { at: [-4.4, 42.4], name: tx('萨阿贡', 'Sahagún'), from: 7 },
      { at: [-0.04, 51.47], name: tx('伯蒙德西', 'Bermondsey'), from: 7 },
    ],
  },
  {
    id: 'hospitallers',
    name: tx('医院骑士团', 'Knights Hospitaller'),
    founded: tx('约 1113 年获教宗承认', 'Recognised by the pope around 1113'),
    habit: tx('黑袍白十字（作战时红袍白十字）', 'White cross on black (in battle, white on red)'),
    rule: tx('照顾朝圣者与病人，后来也打仗。', 'They cared for pilgrims and the sick, and later fought as well.'),
    story: tx('丢了圣地后先去罗得岛，1530 年转到马耳他，所以后来也叫马耳他骑士团，今天还在。', 'After losing the Holy Land they went to Rhodes, and in 1530 to Malta. Hence the name Knights of Malta. They still exist.'),
    icon: '✚',
    color: '#202020',
    places: [
      { at: [35.23, 31.78], name: tx('耶路撒冷', 'Jerusalem'), from: 9, to: 9 },
      { at: [36.29, 34.78], name: tx('骑士堡', 'Krak des Chevaliers'), from: 9, to: 9 },
      { at: [28.22, 36.43], name: tx('罗得岛', 'Rhodes'), from: 10, to: 16 },
      { at: [14.51, 35.9], name: tx('马耳他', 'Malta'), from: 17 },
    ],
  },
  {
    id: 'templars',
    name: tx('圣殿骑士团', 'Knights Templar'),
    founded: tx('1119 年前后，耶路撒冷', 'Jerusalem, around 1119'),
    habit: tx('白袍红十字', 'Red cross on white'),
    rule: tx('武装修士，保护朝圣路，后来经营欧洲最早的跨国银行业务。', 'Armed monks who protected the pilgrim roads, and later ran one of Europe’s first international banks.'),
    story: tx('1307 年 10 月 13 日（星期五）法王腓力四世下令全境逮捕；1312 年被教宗解散，1314 年大团长莫莱被烧死。', 'On Friday 13 October 1307 Philip IV of France had them arrested across the country. The pope dissolved the order in 1312, and Grand Master Molay was burned in 1314.'),
    icon: '✠',
    color: '#b22222',
    places: [
      { at: [35.23, 31.78], name: tx('耶路撒冷', 'Jerusalem'), from: 9, to: 9 },
      { at: [2.36, 48.86], name: tx('巴黎圣殿', 'The Temple, Paris'), from: 9, to: 9 },
    ],
  },
  {
    id: 'teutonic',
    name: tx('条顿骑士团', 'Teutonic Knights'),
    founded: tx('1190 年阿卡的德意志医院，1198 年改为骑士团', 'A German hospital at Acre in 1190, a military order from 1198'),
    habit: tx('白袍黑十字', 'Black cross on white'),
    rule: tx('先在圣地，后来转向波罗的海征服与传教。', 'First in the Holy Land, then conquest and mission on the Baltic.'),
    story: tx('1525 年大团长阿尔布雷希特改信路德宗，把骑士团领地变成世俗的普鲁士公国，这就是后来普鲁士的起点。', 'In 1525 Grand Master Albrecht became a Lutheran and made the order’s land the secular duchy of Prussia, the seed of the later Prussian state.'),
    icon: '✙',
    color: '#111111',
    places: [
      { at: [35.08, 32.93], name: tx('阿卡', 'Acre'), from: 9, to: 9 },
      { at: [19.03, 54.04], name: tx('马林堡', 'Marienburg'), from: 9, to: 12 },
      { at: [24.1, 56.95], name: tx('里加', 'Riga'), from: 9, to: 12 },
    ],
  },
  {
    id: 'franciscans',
    name: tx('方济各会', 'Franciscans'),
    founded: tx('1209 年，阿西西的方济各', 'Francis of Assisi, 1209'),
    habit: tx('灰褐色粗袍，腰系三结绳', 'Rough grey-brown habit, a cord with three knots'),
    rule: tx('彻底守贫，在城市里讲道、乞食。', 'Complete poverty, preaching and begging in the cities.'),
    story: tx('方济各 1219 年随十字军到埃及，穿过战线去见苏丹卡米勒，两人谈了一场，平安回来。', 'In 1219 Francis went to Egypt with the crusaders, crossed the lines to see Sultan al-Kamil, talked with him, and came back safely.'),
    icon: '♰',
    color: '#8b6b45',
    places: [
      { at: [12.62, 43.07], name: tx('阿西西', 'Assisi'), from: 10 },
      { at: [-1.26, 51.75], name: tx('牛津', 'Oxford'), from: 10 },
      { at: [113.54, 22.2], name: tx('澳门', 'Macau'), from: 18 },
    ],
  },
  {
    id: 'dominicans',
    name: tx('多明我会', 'Dominicans'),
    founded: tx('1216 年，多明我（古斯曼）', 'Dominic de Guzmán, 1216'),
    habit: tx('白袍黑斗篷', 'White habit, black cloak'),
    rule: tx('“宣道兄弟会”：读书、讲道、驳斥异端。', 'The “Order of Preachers”: study, preach, refute heresy.'),
    story: tx('托马斯·阿奎那是多明我会士。会名 Dominicani 被人拆成 Domini canes，“主的猎犬”，会徽里真有一只叼火把的狗。', 'Thomas Aquinas was a Dominican. The name Dominicani was split into Domini canes, “hounds of the Lord”, and a dog with a torch appears in their emblem.'),
    icon: '☩',
    color: '#333333',
    places: [
      { at: [1.44, 43.6], name: tx('图卢兹', 'Toulouse'), from: 10 },
      { at: [2.35, 48.86], name: tx('巴黎', 'Paris'), from: 10 },
      { at: [118.1, 24.5], name: tx('福建', 'Fujian'), from: 18 },
    ],
  },
  {
    id: 'jesuits',
    name: tx('耶稣会', 'Jesuits'),
    founded: tx('1540 年，罗耀拉', 'Loyola, 1540'),
    habit: tx('普通黑色教士服', 'Plain black priest’s dress'),
    rule: tx('对教宗额外宣誓服从，办学校、去海外传教。', 'A special vow of obedience to the pope; schools, and missions overseas.'),
    story: tx('1773 年被教宗解散，却在俄国的叶卡捷琳娜二世保护下活了下来，1814 年恢复。第一位耶稣会士教宗是方济各（2013 年当选）。', 'The pope dissolved them in 1773, but they survived under Catherine the Great in Russia and were restored in 1814. The first Jesuit pope was Francis, elected in 2013.'),
    icon: '☀',
    color: '#1a1a1a',
    places: [
      { at: [12.48, 41.9], name: tx('罗马', 'Rome'), from: 17 },
      { at: [116.4, 39.9], name: tx('北京', 'Beijing'), from: 18 },
      { at: [19.94, 50.06], name: tx('克拉科夫', 'Kraków'), from: 17 },
    ],
  },
];
