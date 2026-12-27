import { tx } from '../../shared/i18n';

export type Taste = 'sea' | 'meat' | 'veg' | 'drink';

export type DishId =
  | 'gambas'
  | 'pulpo'
  | 'boquerones'
  | 'paella'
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
  name: string;
  es: string;
  taste: Taste;
  /** Where it comes from, and what is good to know about it. */
  from: string;
  note: string;
}

export const TASTES: Record<Taste, string> = { sea: tx('海鲜', 'seafood'), meat: tx('肉', 'meat'), veg: tx('蔬菜', 'vegetables'), drink: tx('酒水', 'wine') };

export const DISHES: Record<DishId, Dish> = {
  gambas: {
    name: tx('蒜香虾', 'Garlic prawns'),
    es: 'Gambas al ajillo',
    taste: 'sea',
    from: tx('马德里和南部的酒馆', 'Taverns of Madrid and the south'),
    note: tx('虾、蒜片和辣椒在陶土小锅里用橄榄油快煎，端上桌还在冒泡。剩下的蒜油要用面包蘸着吃完。', 'Prawns, sliced garlic and chilli sizzled in olive oil in a small clay dish, still bubbling when it arrives. Mop up the garlic oil with bread.'),
  },
  pulpo: {
    name: tx('加利西亚章鱼', 'Galician octopus'),
    es: 'Pulpo a la gallega',
    taste: 'sea',
    from: tx('加利西亚', 'Galicia'),
    note: tx('章鱼煮软切片，撒粗盐和红椒粉，淋橄榄油，传统上盛在木盘里。当地集市上的招牌菜。', 'Octopus boiled until tender and sliced, with coarse salt, paprika and olive oil, traditionally on a wooden plate. The star of local fairs.'),
  },
  boquerones: {
    name: tx('醋渍鳀鱼', 'Vinegar anchovies'),
    es: 'Boquerones en vinagre',
    taste: 'sea',
    from: tx('西班牙各地', 'All over Spain'),
    note: tx('新鲜鳀鱼用醋腌到鱼肉发白，再加蒜末、欧芹和橄榄油，冷吃。', 'Fresh anchovies cured in vinegar until the flesh turns white, then dressed with garlic, parsley and olive oil. Eaten cold.'),
  },
  paella: {
    name: tx('海鲜饭', 'Seafood paella'),
    es: 'Paella de marisco',
    taste: 'sea',
    from: tx('瓦伦西亚', 'Valencia'),
    note: tx('米饭在宽而浅的平底铁锅里用高汤煮干，锅底留一层焦香的锅巴，叫 socarrat。锅本身就叫 paella。传统的瓦伦西亚做法放鸡肉和兔肉，海鲜是后来流行的一种。', 'Rice cooked dry in stock in a wide, shallow pan, with a toasted crust at the bottom called socarrat. The pan itself is the paella. The traditional Valencian one has chicken and rabbit; seafood is a popular variant.'),
  },
  jamon: {
    name: tx('伊比利亚火腿', 'Iberian ham'),
    es: 'Jamón ibérico',
    taste: 'meat',
    from: tx('西南部的橡树牧场', 'Oak pastures of the southwest'),
    note: tx('伊比利亚猪的后腿，盐腌后慢慢风干，常要两年以上。最高一级的猪在橡树林里放养，吃橡果长大。', 'The hind leg of an Iberian pig, salted and slowly air-dried, often for more than two years. The best pigs roam oak woods and fatten on acorns.'),
  },
  chorizo: {
    name: tx('红酒辣肠', 'Chorizo in wine'),
    es: 'Chorizo al vino',
    taste: 'meat',
    from: tx('西班牙各地', 'All over Spain'),
    note: tx('用红椒粉调味的香肠切段，在红酒里小火煮到汤汁浓稠。', 'Paprika sausage cut in pieces and simmered in red wine until the sauce is thick.'),
  },
  albondigas: {
    name: tx('炖肉丸', 'Meatballs'),
    es: 'Albóndigas',
    taste: 'meat',
    from: tx('西班牙各地', 'All over Spain'),
    note: tx('肉丸先煎再炖，常配番茄酱汁。名字来自阿拉伯语，原意是榛子大小的小球。', 'Fried, then stewed, often in tomato sauce. The name comes from Arabic for a little ball the size of a hazelnut.'),
  },
  pan: {
    name: tx('番茄面包', 'Tomato bread'),
    es: 'Pan con tomate',
    taste: 'veg',
    from: tx('加泰罗尼亚', 'Catalonia'),
    note: tx('烤面包抹上熟番茄，淋橄榄油，撒盐。加泰罗尼亚语叫 pa amb tomàquet。', 'Toast rubbed with ripe tomato, with olive oil and salt. In Catalan: pa amb tomàquet.'),
  },
  padron: {
    name: tx('帕德龙青椒', 'Padrón peppers'),
    es: 'Pimientos de Padrón',
    taste: 'veg',
    from: tx('加利西亚的帕德龙', 'Padrón, Galicia'),
    note: tx('小青椒用油煎到起泡，撒粗盐。大多不辣，偶尔有一个很辣，吃的时候像抽签。', 'Small green peppers fried until they blister, with coarse salt. Most are mild, now and then one is very hot: every bite is a lottery.'),
  },
  bravas: {
    name: tx('辣酱土豆', 'Spicy potatoes'),
    es: 'Patatas bravas',
    taste: 'veg',
    from: tx('马德里', 'Madrid'),
    note: tx('炸土豆块配微辣的红酱，有些地方再加蒜味蛋黄酱。几乎每家酒馆都有自己的酱汁配方。', 'Fried potato chunks with a mildly hot red sauce, in some places also with garlic mayonnaise. Almost every bar has its own recipe.'),
  },
  tinto: {
    name: tx('红酒', 'Red wine'),
    es: 'Vino tinto',
    taste: 'drink',
    from: tx('里奥哈、杜罗河岸等产区', 'Rioja, Ribera del Duero and others'),
    note: tx('最常见的葡萄是丹魄（Tempranillo）。年轻的红酒果味足，适合配肉。', 'The most common grape is Tempranillo. Young reds are fruity and good with meat.'),
  },
  fino: {
    name: tx('雪莉酒', 'Fino sherry'),
    es: 'Fino',
    taste: 'drink',
    from: tx('安达卢西亚的赫雷斯', 'Jerez, Andalusia'),
    note: tx('颜色很浅、完全不甜的雪莉。酿造时酒面长着一层酵母，隔开空气。冰镇后喝，芦笋、朝鲜蓟这些难配酒的蔬菜也合得来。', 'A very pale, bone-dry sherry. It ages under a layer of yeast that keeps the air out. Served cold, it even suits asparagus and artichokes, which most wines do not.'),
  },
  albarino: {
    name: tx('阿尔巴利诺', 'Albariño'),
    es: 'Albariño',
    taste: 'drink',
    from: tx('加利西亚的下海湾', 'Rías Baixas, Galicia'),
    note: tx('清爽、酸度高的白葡萄酒，产在大西洋边，和当地的章鱼、海鲜是老搭档。', 'A fresh, crisp white from the Atlantic coast, an old companion of the local octopus and seafood.'),
  },
};

/** The pan everybody shares: it feeds all eight cells around it. */
export const BIG_DISH: DishId = 'paella';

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
