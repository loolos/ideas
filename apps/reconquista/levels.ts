import { tx } from '../../shared/i18n';

/**
 * The two campaigns: rules, places and texts. The rules engine reads only the numbers.
 * Years are checked against the articles named in the design doc; "c." marks the ones
 * the sources disagree on.
 */
export type FrontId = 'west' | 'centre' | 'east';
export type DieKind = 'plain' | 'knight' | 'siege' | 'merchant';
export type LevelId = 'conquest' | 'reconquista';
export type LonLat = [number, number];

export interface City {
  id: string;
  name: string;
  at: LonLat;
  /** Steps of open field in front of the city. */
  road: number;
  /** Added to the garrison's dice every month of the siege. */
  wall: number;
  /** Siege points needed to take it. */
  need: number;
  reward: { die: DieKind } | { gold: number } | null;
  /** What happened there, shown when the city falls. */
  story: string;
}

export interface FrontLine {
  name: string;
  home: { name: string; at: LonLat };
  /** Bends of the road on the map between home and the first city. */
  via?: LonLat[];
  cities: [City, City, City];
}

/** Extra enemy dice from month `from` up to and including month `to`. */
export interface Wave {
  from: number;
  to: number;
  dice: number;
  name: string;
}

export interface Level {
  id: LevelId;
  name: string;
  years: string;
  goal: string;
  me: string;
  foe: string;
  months: number;
  startDice: number;
  foeDice: number;
  /** Finish by these months for three and for two stars. */
  stars: [number, number];
  /** Damage the player's own cities can take before they fall. */
  hold: number;
  /** Price of the first die, and how much each further one adds. */
  price: [number, number];
  waves: Wave[];
  /** Take every city, or only this one, whose wall grows with each city left on the other fronts. */
  prize: string | null;
  fronts: Record<FrontId, FrontLine>;
  won: string;
}

export const FRONT_IDS: FrontId[] = ['west', 'centre', 'east'];

const conquest: Level = {
  id: 'conquest',
  name: tx('渡海', 'Across the Strait'),
  years: '711–718',
  goal: tx('拿下全部九座城', 'Take all 9 cities'),
  me: tx('倭马亚军', 'Umayyads'),
  foe: tx('西哥特', 'Visigoths'),
  months: 30,
  startDice: 5,
  foeDice: 4,
  stars: [15, 21],
  hold: 20,
  price: [6, 2],
  waves: [],
  prize: null,
  fronts: {
    west: {
      name: tx('西线', 'West'),
      home: { name: tx('登陆点', 'Landing'), at: [-5.45, 36.13] },
      cities: [
        {
          id: 'sevilla', name: tx('塞维利亚', 'Seville'), at: [-5.98, 37.39], road: 2, wall: 1, need: 8, reward: { die: 'merchant' },
          story: tx('712 年，总督穆萨带来第二支大军，先取塞维利亚。', 'In 712 the governor Musa brought a second army and took Seville.'),
        },
        {
          id: 'merida', name: tx('梅里达', 'Mérida'), at: [-6.34, 38.92], road: 2, wall: 4, need: 14, reward: { die: 'siege' },
          story: tx('梅里达城墙坚固，守了好几个月，713 年才投降。', 'Behind strong walls Mérida held out for months and gave in only in 713.'),
        },
        {
          id: 'lisbon', name: tx('里斯本', 'Lisbon'), at: [-9.14, 38.72], road: 2, wall: 2, need: 10, reward: { gold: 8 },
          story: tx('约 714 年，穆萨之子阿卜杜勒-阿齐兹收服了西部各城。', 'Around 714 Musa’s son Abd al-Aziz brought the western towns under his rule.'),
        },
      ],
    },
    centre: {
      name: tx('中线', 'Centre'),
      home: { name: tx('登陆点', 'Landing'), at: [-5.45, 36.13] },
      cities: [
        {
          id: 'cordoba', name: tx('科尔多瓦', 'Córdoba'), at: [-4.78, 37.88], road: 2, wall: 1, need: 8, reward: { die: 'plain' },
          story: tx('711 年国王罗德里克战死后，一支骑兵分队就拿下了科尔多瓦。', 'After King Roderic fell in 711, a detachment of horsemen was enough for Córdoba.'),
        },
        {
          id: 'toledo', name: tx('托莱多', 'Toledo'), at: [-4.02, 39.86], road: 2, wall: 2, need: 10, reward: { die: 'knight' },
          story: tx('西哥特首都托莱多几乎没有抵抗，许多贵族早已逃走。', 'The Visigothic capital hardly resisted: many of its nobles had already fled.'),
        },
        {
          id: 'leon', name: tx('莱昂', 'León'), at: [-5.57, 42.6], road: 3, wall: 2, need: 10, reward: { gold: 8 },
          story: tx('约 714 年大军到达莱昂。再往北的山区，始终没有完全归服。', 'The army reached León around 714. The mountains further north never fully submitted.'),
        },
      ],
    },
    east: {
      name: tx('东线', 'East'),
      home: { name: tx('登陆点', 'Landing'), at: [-5.45, 36.13] },
      via: [[-3.6, 37.18]],
      cities: [
        {
          id: 'orihuela', name: tx('奥里韦拉', 'Orihuela'), at: [-0.94, 38.08], road: 3, wall: 1, need: 8, reward: { gold: 8 },
          story: tx('713 年，当地领主狄奥德米尔签约纳贡，保住了领地和信仰。', 'In 713 its lord Theodemir signed a treaty: tribute, in return for his lands and his faith.'),
        },
        {
          id: 'zaragoza', name: tx('萨拉戈萨', 'Zaragoza'), at: [-0.88, 41.65], road: 3, wall: 2, need: 10, reward: { die: 'plain' },
          story: tx('714 年，塔里克和穆萨沿埃布罗河谷进军，拿下萨拉戈萨。', 'In 714 Tariq and Musa marched up the Ebro valley and took Zaragoza.'),
        },
        {
          id: 'barcelona', name: tx('巴塞罗那', 'Barcelona'), at: [2.17, 41.39], road: 2, wall: 2, need: 10, reward: { gold: 8 },
          story: tx('约 717 年以后，东北角也归入安达卢斯。', 'Some time after 717 the north-east corner joined al-Andalus as well.'),
        },
      ],
    },
  },
  won: tx('几年之内，半岛大部归入倭马亚哈里发国，称为安达卢斯。', 'Within a few years most of the peninsula belonged to the Umayyad Caliphate, as al-Andalus.'),
};

const reconquista: Level = {
  id: 'reconquista',
  name: tx('收复失地', 'Reconquista'),
  years: '1085–1492',
  goal: tx('拿下格拉纳达', 'Take Granada'),
  me: tx('北方诸王国', 'Northern kingdoms'),
  foe: tx('安达卢斯', 'al-Andalus'),
  months: 36,
  startDice: 5,
  foeDice: 5,
  stars: [24, 30],
  hold: 12,
  price: [6, 2],
  waves: [
    { from: 8, to: 13, dice: 2, name: tx('穆拉比特援军', 'Almoravid army') },
    { from: 19, to: 25, dice: 3, name: tx('穆瓦希德援军', 'Almohad army') },
  ],
  prize: 'granada',
  fronts: {
    west: {
      name: tx('西线', 'West'),
      home: { name: tx('科英布拉', 'Coimbra'), at: [-8.43, 40.21] },
      cities: [
        {
          id: 'lisbon', name: tx('里斯本', 'Lisbon'), at: [-9.14, 38.72], road: 2, wall: 4, need: 14, reward: { die: 'merchant' },
          story: tx('1147 年，路过的十字军舰队帮葡萄牙人攻下了里斯本。', 'In 1147 a passing crusader fleet helped the Portuguese take Lisbon.'),
        },
        {
          id: 'badajoz', name: tx('巴达霍斯', 'Badajoz'), at: [-6.97, 38.88], road: 2, wall: 5, need: 17, reward: { gold: 10 },
          story: tx('1230 年，莱昂国王阿方索九世拿下巴达霍斯，同年去世。', 'Alfonso IX of León took Badajoz in 1230 and died the same year.'),
        },
        {
          id: 'sevilla', name: tx('塞维利亚', 'Seville'), at: [-5.98, 37.39], road: 2, wall: 6, need: 24, reward: { die: 'plain' },
          story: tx('围了约十六个月。舰队撞断浮桥，1248 年城里才投降。', 'It took about sixteen months. A fleet broke the pontoon bridge, and in 1248 the city gave in.'),
        },
      ],
    },
    centre: {
      name: tx('中线', 'Centre'),
      home: { name: tx('布尔戈斯', 'Burgos'), at: [-3.7, 42.34] },
      cities: [
        {
          id: 'toledo', name: tx('托莱多', 'Toledo'), at: [-4.02, 39.86], road: 3, wall: 4, need: 17, reward: { die: 'siege' },
          story: tx('1085 年，托莱多被围到断援，向阿方索六世投降。', 'Cut off from all help, Toledo surrendered to Alfonso VI in 1085.'),
        },
        {
          id: 'cordoba', name: tx('科尔多瓦', 'Córdoba'), at: [-4.78, 37.88], road: 3, wall: 6, need: 22, reward: { die: 'knight' },
          story: tx('1236 年，昔日哈里发的都城归了费尔南多三世。', 'In 1236 the old capital of the caliphs passed to Ferdinand III.'),
        },
        {
          id: 'granada', name: tx('格拉纳达', 'Granada'), at: [-3.6, 37.18], road: 2, wall: 6, need: 34, reward: null,
          story: tx('1492 年 1 月 2 日，末代埃米尔交出了阿尔罕布拉宫的钥匙。', 'On 2 January 1492 the last emir handed over the keys of the Alhambra.'),
        },
      ],
    },
    east: {
      name: tx('东线', 'East'),
      home: { name: tx('韦斯卡', 'Huesca'), at: [-0.41, 42.14] },
      cities: [
        {
          id: 'zaragoza', name: tx('萨拉戈萨', 'Zaragoza'), at: [-0.88, 41.65], road: 2, wall: 4, need: 14, reward: { die: 'knight' },
          story: tx('1118 年，"战士"阿方索一世围城七个月，拿下萨拉戈萨。', 'In 1118 Alfonso “the Battler” took Zaragoza after seven months of siege.'),
        },
        {
          id: 'valencia', name: tx('巴伦西亚', 'Valencia'), at: [-0.38, 39.47], road: 3, wall: 5, need: 17, reward: { die: 'plain' },
          story: tx('1238 年，阿拉贡的海梅一世进入巴伦西亚。', 'James I of Aragon entered Valencia in 1238.'),
        },
        {
          id: 'murcia', name: tx('穆尔西亚', 'Murcia'), at: [-1.13, 37.98], road: 2, wall: 5, need: 17, reward: { gold: 10 },
          story: tx('穆尔西亚 1243 年先向卡斯蒂利亚称臣，后来起义，1266 年再被攻下。', 'Murcia submitted to Castile in 1243, rose in revolt, and was taken again in 1266.'),
        },
      ],
    },
  },
  won: tx('历史上，这条路走了四百多年。', 'In history this road took more than four hundred years.'),
};

export const LEVELS: Record<LevelId, Level> = { conquest, reconquista };
export const LEVEL_IDS: LevelId[] = ['conquest', 'reconquista'];
