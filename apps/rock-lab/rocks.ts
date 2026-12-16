import type { Localized } from '../../shared/i18n';

/** Every kind of cell in the cross-section. */
export type Mat =
  | 'magma'
  | 'lava'
  // loose sediment
  | 'sand'
  | 'mud'
  | 'gravel'
  | 'shells'
  | 'peat'
  | 'ash'
  | 'dune'
  | 'till'
  // igneous
  | 'basalt'
  | 'pillow'
  | 'andesite'
  | 'granite'
  | 'gabbro'
  | 'tuff'
  // sedimentary
  | 'sandstone'
  | 'shale'
  | 'conglomerate'
  | 'limestone'
  | 'coal'
  | 'gypsum'
  | 'halite'
  | 'aeolian'
  | 'tillite'
  // metamorphic
  | 'slate'
  | 'schist'
  | 'gneiss'
  | 'quartzite'
  | 'marble'
  | 'hornfels'
  | 'greenschist'
  | 'metaconglomerate'
  | 'anthracite'
  // caves
  | 'cave'
  | 'dripcave';

export type Kind = 'melt' | 'loose' | 'igneous' | 'sedimentary' | 'metamorphic' | 'cave';

/** How a cell is drawn: base colour plus a texture. */
export type Pattern =
  | 'glow'
  | 'crust'
  | 'dots'
  | 'dashes'
  | 'pebbles'
  | 'shells'
  | 'streaks'
  | 'specks'
  | 'columns'
  | 'pillows'
  | 'crystals'
  | 'crosses'
  | 'bricks'
  | 'diagonal'
  | 'waves'
  | 'bands'
  | 'veins'
  | 'stretched'
  | 'hollow'
  | 'cubes'
  | 'crossbeds'
  | 'jumble'
  | 'drips'
  | 'plain';

export interface RockInfo {
  name: Localized;
  kind: Kind;
  color: string;
  ink: string;
  pattern: Pattern;
  /** How it forms in nature. */
  about: Localized;
  /** How to make it in this game. */
  recipe: Localized;
}

export const KIND_NAME: Record<Kind, Localized> = {
  melt: { en: 'Molten rock', zh: '熔融岩石' },
  loose: { en: 'Loose sediment', zh: '松散沉积物' },
  igneous: { en: 'Igneous rock', zh: '火成岩' },
  sedimentary: { en: 'Sedimentary rock', zh: '沉积岩' },
  metamorphic: { en: 'Metamorphic rock', zh: '变质岩' },
  cave: { en: 'Caves', zh: '洞穴' },
};

export const ROCKS: Record<Mat, RockInfo> = {
  magma: {
    name: { en: 'Magma', zh: '岩浆' },
    kind: 'melt',
    color: '#e8541c',
    ink: '#ffd166',
    pattern: 'glow',
    about: {
      en: 'Molten rock below the surface. It cools slowly underground into coarse-grained rock.',
      zh: '地下的熔融岩石。在地下慢慢冷却，结晶成颗粒粗大的岩石。',
    },
    recipe: { en: 'Volcano on a buried cell (an intrusion).', zh: '对地下深处的格子使用火山（岩浆侵入）。' },
  },
  lava: {
    name: { en: 'Lava', zh: '熔岩' },
    kind: 'melt',
    color: '#c0321a',
    ink: '#ff9f43',
    pattern: 'crust',
    about: {
      en: 'Magma that has reached the surface. It cools fast into fine-grained rock.',
      zh: '喷出地表的岩浆。冷却很快，形成颗粒细小的岩石。',
    },
    recipe: { en: 'Volcano on the surface.', zh: '对地表使用火山。' },
  },
  sand: {
    name: { en: 'Sand', zh: '砂' },
    kind: 'loose',
    color: '#ecd59a',
    ink: '#b0904a',
    pattern: 'dots',
    about: {
      en: 'Grains of quartz and feldspar left when rocks like granite break down.',
      zh: '花岗岩等岩石风化后留下的石英、长石颗粒。',
    },
    recipe: { en: 'Weather granite, sandstone or quartzite.', zh: '风化花岗岩、砂岩或石英岩。' },
  },
  mud: {
    name: { en: 'Mud', zh: '泥' },
    kind: 'loose',
    color: '#a98f72',
    ink: '#6e5a44',
    pattern: 'dashes',
    about: {
      en: 'Very fine clay particles, mostly from weathered basalt and shale. It settles in quiet water.',
      zh: '极细的黏土颗粒，多来自风化的玄武岩和页岩，在平静的水中沉淀。',
    },
    recipe: { en: 'Weather basalt, shale or slate.', zh: '风化玄武岩、页岩或板岩。' },
  },
  gravel: {
    name: { en: 'Gravel', zh: '砾石' },
    kind: 'loose',
    color: '#b9aea0',
    ink: '#6f655a',
    pattern: 'pebbles',
    about: {
      en: 'Rounded pebbles carried by fast mountain streams. Only steep, high land makes it.',
      zh: '湍急的山间溪流搬运来的圆滑卵石，只有高耸陡峭的山地才会产生。',
    },
    recipe: { en: 'Weather rock high up in the mountains (top 3 rows).', zh: '风化高山上的岩石（最上面 3 行）。' },
  },
  shells: {
    name: { en: 'Shell debris', zh: '贝壳碎屑' },
    kind: 'loose',
    color: '#f1ecdd',
    ink: '#9d9480',
    pattern: 'shells',
    about: {
      en: 'Shells and skeletons of sea creatures, made of calcium carbonate, piling up on the sea floor.',
      zh: '海洋生物的贝壳和骨骼，成分是碳酸钙，堆积在海底。',
    },
    recipe: { en: 'Life in water at least 3 cells deep.', zh: '在 3 格以上的深水中放置生物。' },
  },
  peat: {
    name: { en: 'Peat', zh: '泥炭' },
    kind: 'loose',
    color: '#5a4630',
    ink: '#2f2418',
    pattern: 'streaks',
    about: {
      en: 'Half-rotted plants piled up in a swamp, where too little oxygen lets them decay.',
      zh: '沼泽里堆积的半腐烂植物。水中缺氧，植物不能完全分解。',
    },
    recipe: { en: 'Life in shallow water (1 or 2 cells deep).', zh: '在 1～2 格深的浅水中放置生物。' },
  },
  ash: {
    name: { en: 'Volcanic ash', zh: '火山灰' },
    kind: 'loose',
    color: '#9a9a9a',
    ink: '#5c5c5c',
    pattern: 'specks',
    about: {
      en: 'Tiny bits of shattered glass and rock blown out by an eruption, falling around the volcano.',
      zh: '火山喷发时炸碎的玻璃和岩屑，落在火山周围。',
    },
    recipe: { en: 'Falls next to an eruption.', zh: '火山喷发时落在两旁。' },
  },
  dune: {
    name: { en: 'Dune sand', zh: '沙丘砂' },
    kind: 'loose',
    color: '#e9b872',
    ink: '#b07a35',
    pattern: 'crossbeds',
    about: {
      en: 'In a desert with no water, wind sorts sand into dunes of well-rounded, frosted grains.',
      zh: '没有水的沙漠里，风把砂吹成沙丘，砂粒被磨得圆润、表面像毛玻璃。',
    },
    recipe: { en: 'Sand on land when there is no water anywhere, then time.', zh: '整片地层都没有水时，陆地上的砂经过时间流逝。' },
  },
  till: {
    name: { en: 'Glacial till', zh: '冰碛物' },
    kind: 'loose',
    color: '#a7a39a',
    ink: '#5b574f',
    pattern: 'jumble',
    about: {
      en: 'A jumble of boulders, gravel and clay pushed along by a glacier, never sorted by water.',
      zh: '冰川推挤搬运来的乱石、砾石和黏土混在一起，大小混杂、没有分选。',
    },
    recipe: { en: 'Glacier on a high mountain.', zh: '在高山上使用冰川。' },
  },
  gypsum: {
    name: { en: 'Gypsum', zh: '石膏' },
    kind: 'sedimentary',
    color: '#f3eef4',
    ink: '#b9aec4',
    pattern: 'diagonal',
    about: {
      en: 'Calcium sulfate left behind as salty water evaporates. It comes out before rock salt.',
      zh: '咸水蒸发时析出的硫酸钙，比岩盐更早析出。',
    },
    recipe: { en: 'Evaporate a lake while plenty of water is left.', zh: '让湖水蒸发（剩下的水还比较多时）。' },
  },
  halite: {
    name: { en: 'Rock salt', zh: '岩盐' },
    kind: 'sedimentary',
    color: '#f6d9d9',
    ink: '#c99393',
    pattern: 'cubes',
    about: {
      en: 'Sodium chloride: table salt. It crystallises last, when a salt lake is nearly dry.',
      zh: '氯化钠，也就是食盐。盐湖快干时最后析出。',
    },
    recipe: { en: 'Keep evaporating until the lake is almost dry.', zh: '一直蒸发，直到湖快干。' },
  },
  aeolian: {
    name: { en: 'Aeolian sandstone', zh: '风成砂岩' },
    kind: 'sedimentary',
    color: '#d9824f',
    ink: '#8f4a26',
    pattern: 'crossbeds',
    about: {
      en: 'Buried dunes turned to rock. Big sloping cross-beds show which way the ancient wind blew.',
      zh: '被掩埋的沙丘变成的岩石，大型斜交层理记录了古代的风向。',
    },
    recipe: { en: 'Bury dune sand, then time.', zh: '掩埋沙丘砂，再让时间流逝。' },
  },
  tillite: {
    name: { en: 'Tillite', zh: '冰碛岩' },
    kind: 'sedimentary',
    color: '#8d8a83',
    ink: '#3f3c36',
    pattern: 'jumble',
    about: {
      en: 'Glacial till turned to rock. Finding it on a warm continent proves ice ages long ago.',
      zh: '冰碛物固结成的岩石。在温暖地区发现它，说明那里曾有过冰期。',
    },
    recipe: { en: 'Bury till (or drop it in water), then time.', zh: '掩埋冰碛物（或让它落进水里），再让时间流逝。' },
  },
  basalt: {
    name: { en: 'Basalt', zh: '玄武岩' },
    kind: 'igneous',
    color: '#3d3f46',
    ink: '#6b6f7a',
    pattern: 'columns',
    about: {
      en: 'Dark, fine-grained volcanic rock from runny lava. It often cracks into columns as it cools.',
      zh: '流动性强的熔岩快速冷却形成的深色细粒火山岩，冷却时常裂成柱状节理。',
    },
    recipe: { en: 'Lava cools in the air (rift or calm crust).', zh: '熔岩在空气中冷却（裂谷或平静地壳）。' },
  },
  pillow: {
    name: { en: 'Pillow basalt', zh: '枕状玄武岩' },
    kind: 'igneous',
    color: '#34444a',
    ink: '#7e9aa3',
    pattern: 'pillows',
    about: {
      en: 'Lava that erupts under water is quenched into round pillow shapes.',
      zh: '熔岩在水下喷发，被水急速冷却，形成一个个枕头状的岩团。',
    },
    recipe: { en: 'Erupt a volcano under water, then let time pass.', zh: '在水下喷发火山，再让时间流逝。' },
  },
  andesite: {
    name: { en: 'Andesite', zh: '安山岩' },
    kind: 'igneous',
    color: '#7a7470',
    ink: '#d8d2cb',
    pattern: 'crystals',
    about: {
      en: 'Grey volcanic rock of squeezed plate edges, like the Andes. Sticky lava, explosive volcanoes.',
      zh: '板块挤压带（如安第斯山脉）的灰色火山岩，熔岩黏稠，火山多爆发式喷发。',
    },
    recipe: { en: 'Erupt where the crust was compressed.', zh: '在挤压过的地方喷发火山。' },
  },
  granite: {
    name: { en: 'Granite', zh: '花岗岩' },
    kind: 'igneous',
    color: '#d9b8a8',
    ink: '#7d5a4e',
    pattern: 'crosses',
    about: {
      en: 'Pale, coarse-grained rock. Magma cooled slowly deep underground, so big crystals grew.',
      zh: '浅色粗粒岩石。岩浆在地下深处慢慢冷却，晶体有时间长大。',
    },
    recipe: { en: 'Magma intrusion cools underground.', zh: '侵入地下的岩浆冷却。' },
  },
  gabbro: {
    name: { en: 'Gabbro', zh: '辉长岩' },
    kind: 'igneous',
    color: '#2f3a33',
    ink: '#8aa596',
    pattern: 'crosses',
    about: {
      en: 'Dark, coarse-grained twin of basalt. Forms when basaltic magma cools slowly under a rift.',
      zh: '玄武岩的"粗粒兄弟"，玄武质岩浆在裂谷下方慢慢冷却而成。',
    },
    recipe: { en: 'Magma intrusion cools under a rift.', zh: '在裂谷下方侵入岩浆并冷却。' },
  },
  tuff: {
    name: { en: 'Tuff', zh: '凝灰岩' },
    kind: 'igneous',
    color: '#b7aca0',
    ink: '#706458',
    pattern: 'specks',
    about: {
      en: 'Volcanic ash pressed and cemented into rock.',
      zh: '火山灰被压实、胶结形成的岩石。',
    },
    recipe: { en: 'Bury volcanic ash, then let time pass.', zh: '掩埋火山灰，再让时间流逝。' },
  },
  sandstone: {
    name: { en: 'Sandstone', zh: '砂岩' },
    kind: 'sedimentary',
    color: '#d9a86c',
    ink: '#9a6c35',
    pattern: 'dots',
    about: {
      en: 'Sand grains buried and cemented together.',
      zh: '砂粒被掩埋后压实、胶结在一起。',
    },
    recipe: { en: 'Sand settles in water, then time.', zh: '砂在水中沉积，再让时间流逝。' },
  },
  shale: {
    name: { en: 'Shale', zh: '页岩' },
    kind: 'sedimentary',
    color: '#7f8a8f',
    ink: '#4b5458',
    pattern: 'dashes',
    about: {
      en: 'Compacted mud that splits into thin layers. Often holds fossils.',
      zh: '泥被压实而成，能剥成薄片，常含化石。',
    },
    recipe: { en: 'Mud settles in water, then time.', zh: '泥在水中沉积，再让时间流逝。' },
  },
  conglomerate: {
    name: { en: 'Conglomerate', zh: '砾岩' },
    kind: 'sedimentary',
    color: '#a69279',
    ink: '#5d4d3b',
    pattern: 'pebbles',
    about: {
      en: 'Rounded pebbles cemented together: a sign of fast rivers near mountains.',
      zh: '圆滑的卵石胶结在一起，说明当时附近有高山和急流。',
    },
    recipe: { en: 'Gravel settles in water, then time.', zh: '砾石在水中沉积，再让时间流逝。' },
  },
  limestone: {
    name: { en: 'Limestone', zh: '石灰岩' },
    kind: 'sedimentary',
    color: '#e6e1cf',
    ink: '#a39d86',
    pattern: 'bricks',
    about: {
      en: 'Rock made of calcium carbonate, mostly shells of sea life. Rain slowly dissolves it.',
      zh: '主要由海洋生物贝壳形成的碳酸钙岩石，会被雨水慢慢溶蚀（喀斯特）。',
    },
    recipe: { en: 'Shell debris on the sea floor, then time.', zh: '贝壳碎屑沉在海底，再让时间流逝。' },
  },
  coal: {
    name: { en: 'Coal', zh: '煤' },
    kind: 'sedimentary',
    color: '#1f1c1a',
    ink: '#4a4440',
    pattern: 'streaks',
    about: {
      en: 'Buried swamp plants turned to carbon-rich rock over millions of years.',
      zh: '沼泽植物被掩埋，经过数百万年变成富含碳的岩石。',
    },
    recipe: { en: 'Bury peat under sediment, then time.', zh: '用沉积物盖住泥炭，再让时间流逝。' },
  },
  slate: {
    name: { en: 'Slate', zh: '板岩' },
    kind: 'metamorphic',
    color: '#4d5560',
    ink: '#7a8591',
    pattern: 'diagonal',
    about: {
      en: 'Shale squeezed a little: it splits into flat sheets, once used for roofs and blackboards.',
      zh: '页岩受到轻度挤压变质，能劈成平整的石板，曾用作屋瓦和黑板。',
    },
    recipe: { en: 'Compress buried shale once.', zh: '挤压埋藏的页岩一次。' },
  },
  schist: {
    name: { en: 'Schist', zh: '片岩' },
    kind: 'metamorphic',
    color: '#6f7a6a',
    ink: '#c9d1b8',
    pattern: 'waves',
    about: {
      en: 'Stronger heat and pressure grow shiny mica flakes, so the rock glitters.',
      zh: '更强的温度压力让云母片长大，岩石闪闪发亮。',
    },
    recipe: { en: 'Compress slate again.', zh: '再挤压板岩。' },
  },
  gneiss: {
    name: { en: 'Gneiss', zh: '片麻岩' },
    kind: 'metamorphic',
    color: '#9b8c86',
    ink: '#3e3532',
    pattern: 'bands',
    about: {
      en: 'High-grade metamorphic rock with light and dark bands, from deep in mountain roots.',
      zh: '高级变质岩，有深浅相间的条带，来自造山带深处。',
    },
    recipe: { en: 'Compress schist or granite.', zh: '挤压片岩或花岗岩。' },
  },
  quartzite: {
    name: { en: 'Quartzite', zh: '石英岩' },
    kind: 'metamorphic',
    color: '#efe6dc',
    ink: '#c2b0a0',
    pattern: 'dots',
    about: {
      en: 'Sandstone whose quartz grains fused together. Very hard.',
      zh: '砂岩中的石英颗粒重新结晶、熔接在一起，非常坚硬。',
    },
    recipe: { en: 'Compress or heat sandstone.', zh: '挤压或加热砂岩。' },
  },
  marble: {
    name: { en: 'Marble', zh: '大理岩' },
    kind: 'metamorphic',
    color: '#f4f2f0',
    ink: '#9fb0c0',
    pattern: 'veins',
    about: {
      en: 'Limestone recrystallised by heat or pressure. A favourite of sculptors.',
      zh: '石灰岩在高温或高压下重结晶而成，常用于雕塑（俗称大理石）。',
    },
    recipe: { en: 'Compress or heat limestone.', zh: '挤压或加热石灰岩。' },
  },
  hornfels: {
    name: { en: 'Hornfels', zh: '角岩' },
    kind: 'metamorphic',
    color: '#4a3b3f',
    ink: '#8a7378',
    pattern: 'specks',
    about: {
      en: 'Shale baked by nearby magma, without squeezing: hard and fine-grained.',
      zh: '页岩被旁边的岩浆"烤"过（没有挤压），坚硬细密。',
    },
    recipe: { en: 'Shale next to cooling magma.', zh: '紧挨着冷却岩浆的页岩。' },
  },
  greenschist: {
    name: { en: 'Greenschist', zh: '绿片岩' },
    kind: 'metamorphic',
    color: '#4f7a5a',
    ink: '#a5d0a8',
    pattern: 'waves',
    about: {
      en: 'Basalt or other volcanic rock squeezed until green minerals (chlorite) grow.',
      zh: '玄武岩等火山岩受挤压变质，长出绿泥石等绿色矿物。',
    },
    recipe: { en: 'Compress buried basalt, andesite, gabbro or tuff.', zh: '挤压埋藏的玄武岩、安山岩、辉长岩或凝灰岩。' },
  },
  metaconglomerate: {
    name: { en: 'Metaconglomerate', zh: '变质砾岩' },
    kind: 'metamorphic',
    color: '#8f8576',
    ink: '#d8cbb8',
    pattern: 'stretched',
    about: {
      en: 'Conglomerate squeezed so hard that its pebbles are stretched flat.',
      zh: '砾岩被强烈挤压，里面的卵石被压扁拉长。',
    },
    recipe: { en: 'Compress buried conglomerate.', zh: '挤压埋藏的砾岩。' },
  },
  anthracite: {
    name: { en: 'Anthracite', zh: '无烟煤' },
    kind: 'metamorphic',
    color: '#111316',
    ink: '#8c96a8',
    pattern: 'veins',
    about: {
      en: 'Coal cooked by heat and pressure into hard, shiny, almost pure carbon.',
      zh: '煤经过高温高压变成坚硬发亮、几乎是纯碳的无烟煤。',
    },
    recipe: { en: 'Compress or heat coal.', zh: '挤压或加热煤。' },
  },
  cave: {
    name: { en: 'Solution cave', zh: '溶洞' },
    kind: 'cave',
    color: '#2a211c',
    ink: '#5a4a3e',
    pattern: 'hollow',
    about: {
      en: 'Rainwater picks up carbon dioxide and becomes a weak acid. Below the water table it slowly dissolves limestone into caves (karst).',
      zh: '雨水溶入二氧化碳成为弱酸。在地下水面以下，它慢慢溶蚀石灰岩，掏出洞穴（喀斯特地貌）。',
    },
    recipe: {
      en: 'Buried limestone below the water level, then time.',
      zh: '埋在水面高度以下的石灰岩，再让时间流逝。',
    },
  },
  dripcave: {
    name: { en: 'Stalactites and stalagmites', zh: '钟乳石' },
    kind: 'cave',
    color: '#2a211c',
    ink: '#f0e2c4',
    pattern: 'drips',
    about: {
      en: 'Once a cave is above the water table, water dripping from the roof leaves calcite behind: stalactites hang down, stalagmites grow up.',
      zh: '溶洞升到地下水面以上后，洞顶滴下的水留下碳酸钙：向下长的是钟乳石，向上长的是石笋，连起来就成了石柱。',
    },
    recipe: {
      en: 'Lift a cave above the water level (squeeze), then time.',
      zh: '把溶洞抬升到水面以上（挤压），再让时间流逝。',
    },
  },
};

export const ALL_MATS = Object.keys(ROCKS) as Mat[];

export const isLoose = (m: Mat) => ROCKS[m].kind === 'loose';
export const isMelt = (m: Mat) => ROCKS[m].kind === 'melt';
