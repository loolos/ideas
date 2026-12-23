export type Taste = 'sea' | 'meat' | 'veg' | 'drink';

export type DishId =
  | 'gambas'
  | 'pulpo'
  | 'boquerones'
  | 'jamon'
  | 'chorizo'
  | 'albondigas'
  | 'pan'
  | 'padron'
  | 'bravas'
  | 'tinto'
  | 'fino'
  | 'albarino';

export interface Dish {
  zh: string;
  es: string;
  taste: Taste;
  /** How many bites the plate holds; each guest who eats takes one. */
  portions: number;
  /** Where it comes from, and what is good to know about it. */
  from: string;
  note: string;
}

export const TASTES: Record<Taste, string> = { sea: '海鲜', meat: '肉', veg: '蔬菜', drink: '酒水' };

export const DISHES: Record<DishId, Dish> = {
  gambas: {
    zh: '蒜香虾',
    es: 'Gambas al ajillo',
    taste: 'sea',
    portions: 2,
    from: '马德里和南部的酒馆',
    note: '虾、蒜片和辣椒在陶土小锅里用橄榄油快煎，端上桌还在冒泡。剩下的蒜油要用面包蘸着吃完。',
  },
  pulpo: {
    zh: '加利西亚章鱼',
    es: 'Pulpo a la gallega',
    taste: 'sea',
    portions: 2,
    from: '加利西亚',
    note: '章鱼煮软切片，撒粗盐和红椒粉，淋橄榄油，传统上盛在木盘里。当地集市上的招牌菜。',
  },
  boquerones: {
    zh: '醋渍鳀鱼',
    es: 'Boquerones en vinagre',
    taste: 'sea',
    portions: 2,
    from: '西班牙各地',
    note: '新鲜鳀鱼用醋腌到鱼肉发白，再加蒜末、欧芹和橄榄油，冷吃。',
  },
  jamon: {
    zh: '伊比利亚火腿',
    es: 'Jamón ibérico',
    taste: 'meat',
    portions: 3,
    from: '西南部的橡树牧场',
    note: '伊比利亚猪的后腿，盐腌后慢慢风干，常要两年以上。最高一级的猪在橡树林里放养，吃橡果长大。',
  },
  chorizo: {
    zh: '红酒辣肠',
    es: 'Chorizo al vino',
    taste: 'meat',
    portions: 2,
    from: '西班牙各地',
    note: '用红椒粉调味的香肠切段，在红酒里小火煮到汤汁浓稠。',
  },
  albondigas: {
    zh: '炖肉丸',
    es: 'Albóndigas',
    taste: 'meat',
    portions: 3,
    from: '西班牙各地',
    note: '肉丸先煎再炖，常配番茄酱汁。名字来自阿拉伯语，原意是榛子大小的小球。',
  },
  pan: {
    zh: '番茄面包',
    es: 'Pan con tomate',
    taste: 'veg',
    portions: 2,
    from: '加泰罗尼亚',
    note: '烤面包抹上熟番茄，淋橄榄油，撒盐。加泰罗尼亚语叫 pa amb tomàquet。',
  },
  padron: {
    zh: '帕德龙青椒',
    es: 'Pimientos de Padrón',
    taste: 'veg',
    portions: 2,
    from: '加利西亚的帕德龙',
    note: '小青椒用油煎到起泡，撒粗盐。大多不辣，偶尔有一个很辣，吃的时候像抽签。',
  },
  bravas: {
    zh: '辣酱土豆',
    es: 'Patatas bravas',
    taste: 'veg',
    portions: 3,
    from: '马德里',
    note: '炸土豆块配微辣的红酱，有些地方再加蒜味蛋黄酱。几乎每家酒馆都有自己的酱汁配方。',
  },
  tinto: {
    zh: '红酒',
    es: 'Vino tinto',
    taste: 'drink',
    portions: 1,
    from: '里奥哈、杜罗河岸等产区',
    note: '最常见的葡萄是丹魄（Tempranillo）。年轻的红酒果味足，适合配肉。',
  },
  fino: {
    zh: '雪莉酒',
    es: 'Fino',
    taste: 'drink',
    portions: 1,
    from: '安达卢西亚的赫雷斯',
    note: '颜色很浅、完全不甜的雪莉。酿造时酒面长着一层酵母，隔开空气。冰镇后喝，芦笋、朝鲜蓟这些难配酒的蔬菜也合得来。',
  },
  albarino: {
    zh: '阿尔巴利诺',
    es: 'Albariño',
    taste: 'drink',
    portions: 1,
    from: '加利西亚的下海湾',
    note: '清爽、酸度高的白葡萄酒，产在大西洋边，和当地的章鱼、海鲜是老搭档。',
  },
};

export const DISH_IDS = Object.keys(DISHES) as DishId[];

/** Each drink goes with one kind of food. */
export const DRINK_FOR: Partial<Record<DishId, Taste>> = { tinto: 'meat', albarino: 'sea', fino: 'veg' };

/** Pairings: every drink with its kind of food, and a few classics. Neighbouring plates that pair please every guest they reach. */
export const PAIRS: ReadonlyArray<readonly [DishId, DishId]> = [
  ...DISH_IDS.flatMap((drink) => DISH_IDS.filter((d) => DISHES[d].taste === DRINK_FOR[drink]).map((d) => [d, drink] as const)),
  ['jamon', 'pan'],
  ['gambas', 'pan'],
];

export const partnersOf = (id: DishId): DishId[] =>
  PAIRS.flatMap(([a, b]) => (a === id ? [b] : b === id ? [a] : []));

export const isPair = (a: DishId, b: DishId) => partnersOf(a).includes(b);
