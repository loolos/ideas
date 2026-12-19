import type { Chapter } from '../types';
import { col } from './util';

export const ch11: Chapter = {
  id: 'luther',
  no: 11,
  vol: 4,
  kind: 'split',
  title: '路德：唯独信心',
  years: '1517–1555 年',
  place: '维滕堡、沃尔姆斯、奥格斯堡',
  intro: [
    '1517 年，一位多明我会士在萨克森边境叫卖赎罪券，为重建罗马的圣伯多禄大殿筹款。',
    '维滕堡大学的神学教授、奥古斯丁会修士马丁·路德写了九十五条论纲。他想要的是一场辩论，得到的却是一场改变欧洲的革命。',
  ],
  background: [
    { title: '印刷机', text: '古腾堡 1450 年代发明活字印刷。路德的小册子几周就能传遍德意志，1520 年代他是全欧洲最畅销的作者。', tag: 'gist' },
    { title: '钱的去向', text: '那批赎罪券的钱一半给罗马建圣伯多禄大殿，一半给美因茨大主教还富格尔银行的债，他借钱买了大主教职位。', tag: 'gist' },
  ],
  sides: [
    { id: 'luther', name: '路德一方', who: '路德、梅兰希顿、萨克森选侯', color: col('lutheran') },
    { id: 'rome', name: '罗马一方', who: '教宗利奥十世、神学家埃克、皇帝查理五世', color: col('trunk') },
  ],
  speeches: [
    { name: '台彻尔', title: '赎罪券推销者', city: 'wittenberg', side: 'rome', text: '钱币叮当一声落进箱，灵魂就从炼狱里跳出来！', tag: 'legend' },
    {
      name: '路德',
      title: '维滕堡大学神学教授',
      city: 'wittenberg',
      side: 'luther',
      text: '我们的主和师傅耶稣基督说“你们应当悔改”，是要信徒一生都悔改。（《九十五条论纲》第 1 条）',
      tag: 'quote',
    },
    { name: '利奥十世', title: '罗马教宗', city: 'rome', side: 'rome', text: '主啊，起来，审判你自己的案件！一头野猪闯进了你的葡萄园。（1520 年诏书）', tag: 'quote' },
    {
      name: '路德',
      title: '在沃尔姆斯帝国会议上',
      city: 'worms',
      side: 'luther',
      text: '除非用圣经和明白的理由说服我，我的良心被神的话语捆住。我不能、也不愿撤回什么。愿神帮助我，阿们。（“这是我的立场”一句可能是后人加的）',
      tag: 'quote',
    },
    {
      name: '查理五世',
      title: '神圣罗马皇帝',
      city: 'worms',
      side: 'rome',
      text: '一个修士凭自己的意见，反对一千多年来整个基督教世界，他一定是错的。',
      tag: 'quote',
    },
  ],
  claims: [
    { text: '人称义唯独因着信，不是靠行为。', side: 'luther', why: '路德的核心发现，来自他读《罗马书》。' },
    { text: '信心、望德、爱德和善功一同参与称义。', side: 'rome', why: '这是后来特利腾会议明确的立场。' },
    { text: '圣经是最终权威，教宗和公会议都可能犯错。', side: 'luther', why: '1519 年莱比锡辩论中，埃克逼路德说出了“公会议也会错”。' },
    { text: '圣经要在教会的传统和训导中解释。', side: 'rome', why: '罗马认为，脱离传统各人自己解经，只会四分五裂。' },
    { text: '所有受洗的信徒都是祭司。', side: 'luther', why: '“信徒皆祭司”，出自 1520 年的《致德意志基督徒贵族书》。' },
    { text: '赎罪券是教会从基督和圣人的功德宝库中分施的恩典。', side: 'rome', why: '中世纪晚期的赎罪券神学；滥用被特利腾会议整顿，赎罪券本身至今保留。' },
  ],
  vote: {
    question: '沃尔姆斯会议之后，你跟谁走？',
    from: ['trunk'],
    options: [
      { label: '跟路德：唯独信心，唯独圣经', branch: 'lutheran' },
      { label: '留在罗马', branch: 'trunk' },
    ],
  },
  predictions: [
    {
      region: 'nordic',
      question: '瑞典和丹麦会走哪条路？',
      hint: '北欧的国王们缺钱，教会拥有大片土地。',
      options: ['留在罗马', '成为路德宗'],
      answer: 1,
      explain: '瑞典的古斯塔夫·瓦萨（1527 年起）和丹麦（1536 年）都由国王主导改信路德宗、没收教产，北欧从此是路德宗的天下。',
    },
    {
      region: 'baltic',
      question: '条顿骑士团的普鲁士呢？',
      hint: '大团长阿尔布雷希特亲自去维滕堡见过路德。',
      options: ['留在罗马', '变成路德宗'],
      answer: 1,
      explain: '1525 年阿尔布雷希特改信路德宗，把骑士团国家变成世俗的普鲁士公国。利沃尼亚也随之改宗。',
    },
    {
      region: 'germany-s',
      question: '巴伐利亚和奥地利呢？',
      hint: '统治这里的是维特尔斯巴赫家族和哈布斯堡家族。',
      options: ['路德宗', '天主教'],
      answer: 1,
      explain: '巴伐利亚公爵和奥地利的哈布斯堡家族坚定站在罗马一边，南德因此大体留在天主教。',
    },
  ],
  reveal: [
    '1517 年 10 月 31 日，路德寄出《九十五条论纲》。把论纲钉在教堂门上的场面，是后来才有的说法。',
    '1521 年沃尔姆斯会议后，路德被宣布为法外之人。萨克森选侯派人假装“绑架”，把他藏进瓦特堡，他在那里 11 周译完了德文新约。',
    '1530 年《奥格斯堡信条》成为路德宗的信仰宣言。1555 年奥格斯堡和约定下“教随国定”：每个诸侯决定自己领地的宗教，但只限天主教和路德宗两种。',
  ],
  newBranches: ['lutheran'],
  gossip: [
    { title: '鲱鱼桶里的新娘', text: '相传 1523 年 12 名修女藏在运鲱鱼的车里逃出修院，其中的卡塔琳娜·冯·博拉后来嫁给路德，管家、种地、酿啤酒。', tag: 'legend' },
    { title: '墨水瓶', text: '传说路德在瓦特堡朝魔鬼扔过墨水瓶。墙上的墨迹被游客抠掉，又被人一再“补”上。', tag: 'legend' },
  ],
  mapEnd: { 'germany-n': 'lutheran', nordic: 'lutheran', baltic: 'lutheran' },
  focus: ['wittenberg', 'worms', 'rome', 'augsburg'],
};
