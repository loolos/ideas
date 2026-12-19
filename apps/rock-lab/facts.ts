import type { Localized } from '../../shared/i18n';

/** A real place for each level, shown on the win card. Keyed by level id. */
export const FACTS: Record<string, { place: Localized; text: Localized }> = {
  sand: {
    place: { zh: '澳大利亚 乌鲁鲁', en: 'Uluru, Australia' },
    text: {
      zh: '这块巨岩是长石砂岩：周围山脉风化出的砂砾被冲到低处沉积，埋深成岩后又被抬升，再经风化才露出今天的样子。',
      en: 'Uluru is arkose, a sandstone made of sand and grit worn off ancient mountains, buried into rock, then lifted and laid bare by weathering.',
    },
  },
  shale: {
    place: { zh: '加拿大 伯吉斯页岩', en: 'Burgess Shale, Canada' },
    text: {
      zh: '约 5 亿年前的海底泥浆迅速掩埋了寒武纪动物，连软体都保存成化石，成为研究「寒武纪生命大爆发」的宝库。',
      en: 'About 500 million years ago, sea-floor mud buried Cambrian animals so fast that even soft bodies fossilised: a key window on the Cambrian explosion.',
    },
  },
  limestone: {
    place: { zh: '英国 多佛白崖', en: 'White Cliffs of Dover, UK' },
    text: {
      zh: '白垩是一种石灰岩，几乎全由微小浮游藻类（颗石藻）的钙质外壳堆积而成，白崖高达 100 多米。',
      en: 'Chalk is a limestone built almost entirely from the tiny calcite plates of plankton (coccoliths); the cliffs stand over 100 m tall.',
    },
  },
  volcano: {
    place: { zh: '英国北爱尔兰 巨人之路', en: "Giant's Causeway, Northern Ireland" },
    text: {
      zh: '约 4 万根多边形石柱，是玄武岩熔岩冷却收缩时裂开形成的柱状节理。',
      en: 'About 40,000 interlocking columns formed as a thick basalt lava flow cooled, shrank and cracked.',
    },
  },
  intrusion: {
    place: { zh: '中国 黄山', en: 'Huangshan, China' },
    text: {
      zh: '黄山的奇峰是一亿多年前侵入地下的花岗岩，后来上覆岩层被剥蚀，花岗岩才露出地表。',
      en: "Huangshan's peaks are granite that intruded underground over 100 million years ago and was exposed once the rock above wore away.",
    },
  },
  superposition: {
    place: { zh: '意大利 托斯卡纳', en: 'Tuscany, Italy' },
    text: {
      zh: '1669 年，丹麦学者斯泰诺在这里研究岩层，提出「下老上新」的地层叠覆律，这是地质学最基本的原理之一。',
      en: 'In 1669 Nicolas Steno, studying rock layers here, stated the law of superposition: lower layers are older. It is still a founding rule of geology.',
    },
  },
  fossil: {
    place: { zh: '中国辽宁 热河生物群', en: 'Jehol Biota, Liaoning, China' },
    text: {
      zh: '火山灰快速掩埋了湖边的生物，连带羽毛的恐龙和早期鸟类都完整保存了下来。',
      en: 'Volcanic ash buried lakeside life so quickly that feathered dinosaurs and early birds were preserved whole.',
    },
  },
  coal: {
    place: { zh: '中国 山西', en: 'Shanxi, China' },
    text: {
      zh: '山西的大量煤层主要形成于约 3 亿年前的石炭纪和二叠纪，那时这里是遍布蕨类森林的沼泽。',
      en: "Much of Shanxi's coal formed about 300 million years ago, in Carboniferous and Permian swamps full of fern forests.",
    },
  },
  mountain: {
    place: { zh: '喜马拉雅山 珠穆朗玛峰', en: 'Mount Everest, Himalaya' },
    text: {
      zh: '印度板块撞上欧亚板块后挤压成山。珠峰峰顶是奥陶纪的海相石灰岩，里面有海洋生物化石。',
      en: 'India crashing into Asia squeezed up the Himalaya. The summit of Everest is Ordovician marine limestone with sea-creature fossils.',
    },
  },
  'two-kinds': {
    place: { zh: '意大利 卡拉拉', en: 'Carrara, Italy' },
    text: {
      zh: '卡拉拉大理岩是阿尔卑斯造山运动中石灰岩受挤压变质而成，米开朗基罗的《大卫》就用它雕成。',
      en: "Carrara marble is limestone changed by pressure as the Alps rose. Michelangelo's David is carved from it.",
    },
  },
  cave: {
    place: { zh: '中国广西 桂林', en: 'Guilin, Guangxi, China' },
    text: {
      zh: '厚厚的石灰岩被雨水和地下水溶蚀，形成峰林和芦笛岩等溶洞，洞里长满钟乳石、石笋和石柱。',
      en: 'Rain and groundwater dissolved thick limestone into tower karst and caves like Reed Flute Cave, full of stalactites, stalagmites and columns.',
    },
  },
  rift: {
    place: { zh: '东非大裂谷', en: 'East African Rift' },
    text: {
      zh: '非洲大陆正在被慢慢撕开，裂谷里有长长的湖泊和玄武岩火山。几百万年后这里可能变成新的海洋。',
      en: 'Africa is slowly splitting apart: the rift holds long lakes and basalt volcanoes, and may become a new ocean in a few million years.',
    },
  },
  arc: {
    place: { zh: '南美 安第斯山脉', en: 'Andes, South America' },
    text: {
      zh: '太平洋板块俯冲到南美洲之下，形成高山和一串火山。安山岩（andesite）就是以安第斯山（Andes）命名的。',
      en: 'The Pacific plate sinks under South America, raising mountains and a chain of volcanoes. Andesite is named after the Andes.',
    },
  },
  gneiss: {
    place: { zh: '加拿大 阿卡斯塔片麻岩', en: 'Acasta Gneiss, Canada' },
    text: {
      zh: '约 40 亿年前形成，是地球上已知最古老的完整岩石之一，经历了多次深埋和变质。',
      en: 'About 4 billion years old, among the oldest known intact rocks on Earth, buried and changed again and again.',
    },
  },
  salt: {
    place: { zh: '中国青海 察尔汗盐湖', en: 'Qarhan Salt Lake, Qinghai, China' },
    text: {
      zh: '柴达木盆地干旱少雨，湖水不断蒸发，留下厚厚的盐层，连公路都可以直接修在盐盖上。',
      en: 'In the dry Qaidam Basin the lake keeps evaporating, leaving salt so thick that a road is built straight across the crust.',
    },
  },
  desert: {
    place: { zh: '美国 锡安国家公园', en: 'Zion National Park, USA' },
    text: {
      zh: '高大的纳瓦霍砂岩是约 1.9 亿年前一片巨大沙漠的沙丘变成的，岩壁上还能看到倾斜的交错层理。',
      en: 'The towering Navajo Sandstone is a vast desert of dunes about 190 million years old; the cliffs still show their sloping cross-beds.',
    },
  },
  glacier: {
    place: { zh: '南非 德维卡冰碛岩', en: 'Dwyka tillite, South Africa' },
    text: {
      zh: '约 3 亿年前的冰川沉积。如今在南美、印度、澳洲也有同样的冰碛岩，魏格纳用它证明大陆曾经连在一起。',
      en: 'Glacial deposits about 300 million years old. Matching tillites in South America, India and Australia helped Wegener argue the continents were once joined.',
    },
  },
  fault: {
    place: { zh: '中国四川 映秀—北川断裂', en: 'Yingxiu–Beichuan fault, Sichuan, China' },
    text: {
      zh: '2008 年汶川地震时，这条断层突然错动，地表出现长约 200 多公里的破裂，局部抬升了好几米。',
      en: 'In the 2008 Wenchuan earthquake this fault slipped suddenly, tearing the ground for over 200 km and lifting it several metres in places.',
    },
  },
  'core-1': {
    place: { zh: '美国 大峡谷', en: 'Grand Canyon, USA' },
    text: {
      zh: '大峡谷的塔皮茨砂岩、光明天使页岩、穆夫石灰岩自下而上排列，记录了海水慢慢漫上大陆（海侵）的过程。',
      en: 'In the Grand Canyon, Tapeats Sandstone, Bright Angel Shale and Muav Limestone stack up in that order, recording the sea slowly flooding the land.',
    },
  },
  'core-2': {
    place: { zh: '煤层里的火山灰', en: 'Ash beds in coal' },
    text: {
      zh: '很多煤层里夹着薄薄的火山灰层（tonstein），里面的矿物可以精确测年，帮地质学家给煤层定年代。',
      en: 'Many coal seams hold thin volcanic ash bands (tonsteins) whose crystals can be dated precisely, giving the coal its age.',
    },
  },
  'core-3': {
    place: { zh: '日本列岛', en: 'Japan' },
    text: {
      zh: '日本是典型的岛弧：深处是挤压变质的古老岩石，上面是板块俯冲形成的火山，很多喷出的是安山岩。',
      en: 'Japan is a classic island arc: deep, squeezed metamorphic rock below and, on top, volcanoes fed by a sinking plate, many of them erupting andesite.',
    },
  },
  'core-4': {
    place: { zh: '地中海', en: 'Mediterranean Sea' },
    text: {
      zh: '约 600 万年前，地中海与大西洋在直布罗陀一带的通道被切断，地中海几乎干涸，海底留下了上千米厚的石膏和盐层（墨西拿盐度危机）。',
      en: 'About 6 million years ago the seaways to the Atlantic near Gibraltar closed and the Mediterranean nearly dried out, leaving gypsum and salt over a kilometre thick (the Messinian salinity crisis).',
    },
  },
};
