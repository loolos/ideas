import type { Localized } from '../../shared/i18n';
import { H, W, cell, settleWater, type Goal, type Tool, type World } from './engine';
import type { Mat } from './rocks';

/** One move of a reference solution: a tool and a cell (row from top, column). */
export type Move = [Tool, number?, number?];

export interface Level {
  id: string;
  title: Localized;
  intro: Localized;
  tools: Tool[];
  goals: Goal[];
  /** Builds the starting section. */
  start: () => World;
  /** A known solution: drawn as the target picture, and its length is par. */
  solution: Move[];
}

type Layers = Array<[Mat, number]>;

/** Builds a world from column specs: layers from the bottom up, and water on top. */
function build(spec: (col: number) => { layers: Layers; water?: number }): World {
  const w: World = { eras: 0, cols: [] };
  for (let i = 0; i < W; i++) {
    const { layers, water = 0 } = spec(i);
    const solid = layers.flatMap(([m, n]) => Array.from({ length: n }, () => cell(m, { a: 5 })));
    w.cols.push({ solid, water, regime: 'calm' });
  }
  settleWater(w);
  return w;
}

/** Row (from the top) of the cell with index `i` from the bottom. */
const row = (i: number) => H - 1 - i;

export const LEVELS: Level[] = [
  {
    id: 'sand',
    title: { zh: '风化与沉积', en: 'Weathering and sediment' },
    intro: {
      zh: '岩石露在地表，风吹日晒会碎成砂。有水的话，砂会被冲进海里，一层层沉积，经过漫长时间变成砂岩。先「风化」海边的花岗岩，再让「时间」流逝。',
      en: 'Rock at the surface breaks down into sand. Water washes the sand into the sea, where it settles and, given time, becomes sandstone. Weather the granite by the shore, then let time pass.',
    },
    tools: ['weather', 'time'],
    goals: [{ kind: 'count', m: 'sandstone', n: 2 }],
    start: () => build((c) => (c < 5 ? { layers: [['granite', 7]] } : { layers: [['granite', 3]], water: 4 })),
    solution: [['weather', 0, 4], ['weather', 0, 3], ['time'], ['time']],
  },
  {
    id: 'shale',
    title: { zh: '引水成湖', en: 'Make a lake' },
    intro: {
      zh: '这里没有水，风化出的泥无处可去。先用「水流」在低地积成湖，再风化玄武岩：玄武岩风化成细泥，泥在静水中沉积，成为页岩。',
      en: 'There is no water, so weathered mud has nowhere to go. Bring water to fill the lowland first, then weather the basalt: it turns into fine mud, which settles in still water and becomes shale.',
    },
    tools: ['water', 'weather', 'time'],
    goals: [
      { kind: 'count', m: 'shale', n: 2 },
      { kind: 'depth', n: 1 },
    ],
    start: () => build((c) => (c < 4 ? { layers: [['basalt', 8]] } : { layers: [['basalt', 4]] })),
    solution: [['water', 0, 7], ['water', 0, 7], ['weather', 0, 3], ['weather', 0, 2], ['time'], ['time']],
  },
  {
    id: 'limestone',
    title: { zh: '海底的贝壳', en: 'Shells on the sea floor' },
    intro: {
      zh: '在深海里放置「生物」，它们的贝壳沉到海底。贝壳的主要成分是碳酸钙，日积月累就成了含化石的石灰岩。',
      en: 'Put life in the deep sea: shells sink to the floor. Shells are calcium carbonate, and over time they pile up into fossil-rich limestone.',
    },
    tools: ['life', 'time'],
    goals: [
      { kind: 'count', m: 'limestone', n: 3 },
      { kind: 'fossil', m: 'limestone' },
    ],
    start: () => build((c) => (c < 2 ? { layers: [['sandstone', 8]] } : { layers: [['sandstone', 3]], water: 5 })),
    solution: [['life', 0, 5], ['life', 0, 6], ['life', 0, 7], ['time'], ['time']],
  },
  {
    id: 'volcano',
    title: { zh: '火山喷发', en: 'Eruption' },
    intro: {
      zh: '「火山」点在地表会喷发：熔岩冷却成玄武岩，两旁落下火山灰；火山灰被掩埋后成为凝灰岩。在海里喷发，熔岩被水急冷，形成枕状玄武岩。',
      en: 'A volcano on the surface erupts: lava cools into basalt and ash falls on both sides. Buried ash becomes tuff. Erupt in the sea and the lava is quenched into pillow basalt.',
    },
    tools: ['volcano', 'time'],
    goals: [
      { kind: 'surface', m: 'basalt' },
      { kind: 'count', m: 'tuff', n: 2 },
      { kind: 'count', m: 'pillow', n: 1 },
    ],
    start: () => build((c) => (c < 6 ? { layers: [['granite', 6]] } : { layers: [['granite', 3]], water: 3 })),
    solution: [['volcano', 0, 3], ['volcano', 0, 3], ['volcano', 0, 8], ['time']],
  },
  {
    id: 'intrusion',
    title: { zh: '岩浆侵入', en: 'Magma intrusion' },
    intro: {
      zh: '把「火山」点在地下深处，岩浆不会喷出，而是侵入岩层，慢慢冷却成粗粒的花岗岩。它的热量会烤变身边的岩石：石灰岩变大理岩，页岩变角岩（接触变质）。',
      en: 'Put the volcano deep underground and the magma stays there, cooling slowly into coarse granite. Its heat bakes the rock around it: limestone turns to marble, shale to hornfels (contact metamorphism).',
    },
    tools: ['volcano', 'time'],
    goals: [
      { kind: 'buried', m: 'granite' },
      { kind: 'count', m: 'marble', n: 3 },
      { kind: 'count', m: 'hornfels', n: 1 },
    ],
    start: () =>
      build(() => ({
        layers: [
          ['shale', 2],
          ['limestone', 3],
          ['sandstone', 2],
        ],
      })),
    solution: [['volcano', row(2), 4], ['time']],
  },
  {
    id: 'superposition',
    title: { zh: '地层叠覆律', en: 'Law of superposition' },
    intro: {
      zh: '先沉积的地层在下，后沉积的在上。玄武岩风化成泥，花岗岩风化成砂。请让砂岩压在页岩之上，想想先后顺序。',
      en: 'Layers laid down first lie at the bottom; later ones on top. Basalt weathers to mud, granite to sand. Get sandstone on top of shale: think about the order.',
    },
    tools: ['weather', 'time'],
    goals: [{ kind: 'above', top: 'sandstone', bottom: 'shale' }],
    start: () =>
      build((c) =>
        c < 3 ? { layers: [['granite', 7]] } : c < 6 ? { layers: [['basalt', 7]] } : { layers: [['granite', 2]], water: 5 },
      ),
    solution: [['weather', 0, 3], ['time'], ['weather', 0, 2], ['time'], ['time']],
  },
  {
    id: 'fossil',
    title: { zh: '快速掩埋', en: 'Buried in a hurry' },
    intro: {
      zh: '动物死在陆地上，骨骼必须尽快被掩埋才能保存成化石，否则会被风化、被吃掉。试试用火山灰把它盖住，就像庞贝城那样。',
      en: 'An animal that dies on land only becomes a fossil if it is buried fast, before it rots or is scattered. Try covering it with volcanic ash, as at Pompeii.',
    },
    tools: ['life', 'volcano', 'time'],
    goals: [{ kind: 'fossil', m: 'shale' }],
    start: () => build((c) => (c < 7 ? { layers: [['sandstone', 5]] } : { layers: [['sandstone', 2]], water: 3 })),
    solution: [['life', 0, 3], ['volcano', 0, 4], ['time']],
  },
  {
    id: 'coal',
    title: { zh: '沼泽变煤', en: 'From swamp to coal' },
    intro: {
      zh: '在浅水沼泽里放置「生物」，植物堆成泥炭。泥炭必须被沉积物掩埋，经过时间才能变成煤。',
      en: 'Put life in the shallow swamp and plants pile up as peat. The peat must be buried under sediment, then given time, to become coal.',
    },
    tools: ['life', 'weather', 'time'],
    goals: [
      { kind: 'count', m: 'coal', n: 1 },
      { kind: 'above', top: 'sandstone', bottom: 'coal' },
    ],
    start: () => build((c) => (c < 4 ? { layers: [['granite', 7]] } : { layers: [['sandstone', 4]], water: 2 })),
    solution: [['life', 0, 4], ['weather', 0, 3], ['time'], ['time']],
  },
  {
    id: 'mountain',
    title: { zh: '造山运动', en: 'Building mountains' },
    intro: {
      zh: '两个板块相撞，地壳被「挤压」隆起成山。埋在深处的岩石受到高压，发生区域变质：页岩 → 板岩 → 片岩 → 片麻岩。',
      en: 'When plates collide the crust is compressed and rises into mountains. Deeply buried rock is squeezed and changes (regional metamorphism): shale → slate → schist → gneiss.',
    },
    tools: ['compress', 'time'],
    goals: [
      { kind: 'peak', h: 11 },
      { kind: 'count', m: 'schist', n: 3 },
    ],
    start: () =>
      build(() => ({
        layers: [
          ['granite', 2],
          ['shale', 3],
          ['sandstone', 2],
        ],
      })),
    solution: [['compress', 0, 4], ['compress', 0, 4]],
  },
  {
    id: 'two-kinds',
    title: { zh: '两种变质', en: 'Two kinds of metamorphism' },
    intro: {
      zh: '挤压造成区域变质（页岩变板岩），岩浆的热造成接触变质（页岩变角岩）。两种都要做到。',
      en: 'Compression causes regional metamorphism (shale to slate); the heat of magma causes contact metamorphism (shale to hornfels). Do both.',
    },
    tools: ['compress', 'volcano', 'time'],
    goals: [
      { kind: 'count', m: 'quartzite', n: 2 },
      { kind: 'count', m: 'slate', n: 2 },
      { kind: 'count', m: 'marble', n: 2 },
      { kind: 'count', m: 'hornfels', n: 1 },
    ],
    start: () =>
      build(() => ({
        layers: [
          ['shale', 1],
          ['limestone', 2],
          ['sandstone', 2],
          ['shale', 2],
        ],
      })),
    solution: [['compress', 0, 2], ['volcano', row(1), 8], ['time']],
  },
  {
    id: 'cave',
    title: { zh: '溶洞与钟乳石', en: 'Caves and stalactites' },
    intro: {
      zh: '地下水带着二氧化碳，会在地下水面（和海面一样高）以下慢慢溶蚀石灰岩，形成溶洞。等溶洞被抬升到水面以上，洞顶滴水留下碳酸钙，长出钟乳石和石笋。先让时间流逝溶出洞，再挤压把它抬起来。',
      en: 'Groundwater carries carbon dioxide and slowly dissolves limestone below the water table (as high as the sea) into caves. Lift a cave above the water and dripping water leaves calcite: stalactites and stalagmites grow. Let time pass to dissolve caves, then squeeze to lift them.',
    },
    tools: ['water', 'compress', 'extend', 'time'],
    goals: [
      { kind: 'count', m: 'cave', n: 3 },
      { kind: 'count', m: 'dripcave', n: 3 },
    ],
    start: () =>
      build((c) =>
        c < 7
          ? {
              layers: [
                ['granite', 1],
                ['limestone', 6],
                ['sandstone', 1],
              ],
            }
          : { layers: [['granite', 1]], water: 5 },
      ),
    solution: [['time'], ['compress', 0, 3], ['time']],
  },
  {
    id: 'rift',
    title: { zh: '大陆裂谷', en: 'Continental rift' },
    intro: {
      zh: '地壳被「延展」拉薄，中间断陷成裂谷，积水成湖（如东非大裂谷、贝加尔湖）。裂谷下的岩浆是玄武质的：喷出成玄武岩，在地下冷却成辉长岩。',
      en: 'Stretch the crust and the middle drops into a rift that fills with water (like the East African Rift or Lake Baikal). Rift magma is basaltic: erupted it makes basalt, cooled underground it makes gabbro.',
    },
    tools: ['extend', 'water', 'volcano', 'time'],
    goals: [
      { kind: 'depth', n: 3 },
      { kind: 'count', m: 'gabbro', n: 1 },
      { kind: 'surface', m: 'basalt' },
    ],
    start: () => build(() => ({ layers: [['granite', 7]] })),
    solution: [['extend', 0, 4], ['extend', 0, 4], ['water', 0, 4], ['volcano', row(1), 4], ['volcano', 0, 8], ['time']],
  },
  {
    id: 'arc',
    title: { zh: '安第斯山', en: 'Andes' },
    intro: {
      zh: '在挤压隆起的山脉上喷发的火山，熔岩是黏稠的安山岩。高山上风化出的是粗大的砾石，被冲进海里会形成砾岩。',
      en: 'Volcanoes on squeezed, rising mountains erupt sticky andesite. High peaks weather into coarse gravel, which washes into the sea and becomes conglomerate.',
    },
    tools: ['compress', 'volcano', 'weather', 'time'],
    goals: [
      { kind: 'count', m: 'andesite', n: 1 },
      { kind: 'count', m: 'conglomerate', n: 1 },
    ],
    start: () => build((c) => (c < 6 ? { layers: [['granite', 6]] } : { layers: [['granite', 3]], water: 3 })),
    solution: [['compress', 0, 3], ['volcano', 0, 3], ['volcano', 0, 3], ['time'], ['weather', 0, 3], ['time'], ['time']],
  },
  {
    id: 'gneiss',
    title: { zh: '造山带的根', en: 'Roots of mountains' },
    intro: {
      zh: '一次挤压只能让岩石变一级。反复挤压同一个地方，让页岩一路变成片麻岩。',
      en: 'Each squeeze changes rock one grade. Compress the same place again and again to take shale all the way to gneiss.',
    },
    tools: ['compress', 'weather', 'time'],
    goals: [
      { kind: 'count', m: 'gneiss', n: 2 },
      { kind: 'count', m: 'schist', n: 2 },
      { kind: 'count', m: 'slate', n: 2 },
    ],
    start: () => build(() => ({ layers: [['shale', 6]] })),
    solution: [['compress', 0, 3], ['compress', 0, 3], ['compress', 0, 3], ['compress', 0, 7], ['compress', 0, 7], ['compress', 0, 0]],
  },
  {
    id: 'salt',
    title: { zh: '盐湖蒸发', en: 'Salt lake' },
    intro: {
      zh: '干旱地区的湖泊没有出口，烈日不断把水「蒸发」掉，水越来越咸：先析出石膏，湖快干时再析出岩盐。',
      en: 'A desert lake with no outlet: the sun keeps evaporating it and the water gets saltier. Gypsum comes out first, rock salt only when the lake is nearly dry.',
    },
    tools: ['evaporate', 'time'],
    goals: [
      { kind: 'count', m: 'gypsum', n: 2 },
      { kind: 'count', m: 'halite', n: 1 },
    ],
    start: () => build((c) => (c < 3 || c > 6 ? { layers: [['granite', 7]] } : { layers: [['granite', 4]], water: 3 })),
    solution: [['evaporate', 0, 3], ['evaporate', 0, 3], ['evaporate', 0, 4]],
  },
  {
    id: 'desert',
    title: { zh: '沙漠', en: 'Desert' },
    intro: {
      zh: '整片大地都没有水时，风化出的砂不会被冲走，而是被风堆成沙丘。沙丘被掩埋后，成为带有大型斜层理的风成砂岩。',
      en: 'With no water anywhere, weathered sand is not washed away: the wind heaps it into dunes. Buried dunes become aeolian sandstone with big sloping cross-beds.',
    },
    tools: ['weather', 'volcano', 'time'],
    goals: [{ kind: 'count', m: 'aeolian', n: 2 }],
    start: () => build(() => ({ layers: [['granite', 5]] })),
    solution: [['weather', 0, 3], ['weather', 0, 5], ['time'], ['volcano', 0, 4], ['time']],
  },
  {
    id: 'glacier',
    title: { zh: '冰川', en: 'Glacier' },
    intro: {
      zh: '冰川只在高山上形成。先挤压造山，再让冰川刨蚀山顶，把乱石推下山堆成冰碛物。冰碛物被掩埋就成了冰碛岩，它是远古冰期的证据。',
      en: 'Glaciers only form on high mountains. Squeeze up a mountain, then let a glacier scrape its top and push the rubble downhill as till. Buried till becomes tillite: proof of an ancient ice age.',
    },
    tools: ['compress', 'glacier', 'time'],
    goals: [{ kind: 'count', m: 'tillite', n: 1 }],
    start: () => build(() => ({ layers: [['granite', 6]] })),
    solution: [['compress', 0, 0], ['compress', 0, 0], ['glacier', 0, 0], ['glacier', 0, 0], ['time']],
  },
  {
    id: 'fault',
    title: { zh: '地震与断层', en: 'Earthquakes and faults' },
    intro: {
      zh: '地震时，岩层沿断层断开，一边的地块被抬升，同一层岩石在两边出现高低错位。地质学家就是靠这种错位找到断层的。',
      en: 'In an earthquake the rock breaks along a fault and one block rises, so the same layer sits at different heights on each side. Geologists find faults by this offset.',
    },
    tools: ['fault', 'weather', 'time'],
    goals: [
      { kind: 'offset', m: 'limestone', n: 3 },
      { kind: 'peak', h: 10 },
    ],
    start: () =>
      build(() => ({
        layers: [
          ['granite', 2],
          ['shale', 2],
          ['limestone', 1],
          ['sandstone', 2],
        ],
      })),
    solution: [['fault', 0, 5], ['fault', 0, 5], ['fault', 0, 5]],
  },
];

const ALL_TOOLS: Tool[] = ['volcano', 'water', 'weather', 'life', 'compress', 'extend', 'fault', 'evaporate', 'glacier', 'time'];

const coreIntro = (zh: string, en: string): Localized => ({
  zh: `地质队在这里打了一口井，取出的岩芯自下而上依次是下面这些岩石（中间可以夹别的岩层）。请推理出这里发生过什么，并重现这段地质历史。${zh}`,
  en: `Geologists drilled here. The core, from the bottom up, holds the rocks below in this order (other layers may lie between). Work out what happened and replay this history. ${en}`,
});

/** Drill-core puzzles: only the core is given; the player works out the history. */
export const BOREHOLES: Level[] = [
  {
    id: 'core-1',
    title: { zh: '钻井一：海退还是海侵？', en: 'Core 1: sea comes and goes' },
    intro: coreIntro('', ''),
    tools: ALL_TOOLS,
    goals: [{ kind: 'core', seq: ['granite', 'sandstone', 'shale', 'limestone'] }],
    start: () =>
      build((c) =>
        c < 3 ? { layers: [['granite', 7]] } : c < 5 ? { layers: [['basalt', 7]] } : { layers: [['granite', 2]], water: 5 },
      ),
    solution: [['weather', 0, 2], ['time'], ['weather', 0, 4], ['time'], ['life', 0, 5], ['time'], ['time']],
  },
  {
    id: 'core-2',
    title: { zh: '钻井二：森林与火山', en: 'Core 2: forest and fire' },
    intro: coreIntro('', ''),
    tools: ALL_TOOLS,
    goals: [{ kind: 'core', seq: ['sandstone', 'coal', 'sandstone', 'tuff'] }],
    start: () => build((c) => (c < 4 ? { layers: [['granite', 7]] } : { layers: [['sandstone', 4]], water: 2 })),
    solution: [['life', 0, 4], ['weather', 0, 3], ['time'], ['time'], ['volcano', 0, 5], ['volcano', 0, 5], ['time']],
  },
  {
    id: 'core-3',
    title: { zh: '钻井三：山的根', en: 'Core 3: roots of a mountain' },
    intro: coreIntro('', ''),
    tools: ALL_TOOLS,
    goals: [{ kind: 'core', seq: ['gneiss', 'slate', 'andesite'] }],
    start: () =>
      build(() => ({
        layers: [
          ['granite', 2],
          ['shale', 3],
          ['sandstone', 2],
        ],
      })),
    solution: [['compress', 0, 4], ['volcano', 0, 4], ['time']],
  },
  {
    id: 'core-4',
    title: { zh: '钻井四：干涸的海', en: 'Core 4: the sea that dried up' },
    intro: coreIntro('', ''),
    tools: ALL_TOOLS,
    goals: [{ kind: 'core', seq: ['limestone', 'gypsum', 'halite', 'basalt'] }],
    start: () =>
      build((c) =>
        c < 3 || c > 6
          ? { layers: [['granite', 7]] }
          : {
              layers: [
                ['granite', 2],
                ['limestone', 2],
              ],
              water: 3,
            },
      ),
    solution: [['evaporate', 0, 4], ['evaporate', 0, 4], ['evaporate', 0, 4], ['volcano', 0, 4], ['time']],
  },
];

export const SANDBOX: Level = {
  id: 'sandbox',
  title: { zh: '自由沙盒', en: 'Sandbox' },
  intro: {
    zh: '所有工具都可以用，没有目标。随便造一片大地吧。',
    en: 'Every tool, no goals. Build any landscape you like.',
  },
  tools: ['volcano', 'water', 'weather', 'life', 'compress', 'extend', 'fault', 'evaporate', 'glacier', 'time'],
  goals: [],
  start: () =>
    build((c) =>
      c < 5
        ? { layers: [['granite', 3], ['shale', 2], ['sandstone', 2]] }
        : { layers: [['granite', 3], ['shale', 1]], water: 3 },
    ),
  solution: [],
};
