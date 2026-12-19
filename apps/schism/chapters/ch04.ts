import type { Chapter } from '../types';
import { col } from './util';

export const ch04: Chapter = {
  id: 'chalcedon',
  no: 4,
  vol: 1,
  kind: 'split',
  title: '迦克墩：一性还是两性',
  years: '449–约 600 年',
  place: '迦克墩、亚历山大、罗马',
  intro: [
    '以弗所之后，钟摆往另一边荡。有人强调基督的合一，强调到像是人性被神性吞掉了。',
    '451 年，新皇帝马尔西安在君士坦丁堡对岸的迦克墩召开大公会议，要一劳永逸地说清楚。结果造成了基督教史上最持久的分裂之一。',
  ],
  background: [
    { title: '“强盗会议”', text: '449 年亚历山大牧首狄奥斯库若主持第二次以弗所会议，场面失控，君士坦丁堡牧首弗拉维安受伤后死去。教宗利奥称之为“强盗会议”。', tag: 'gist' },
    { title: '语言与认同', text: '埃及讲科普特语，叙利亚讲叙利亚语，对讲希腊语的帝国首都早有怨气。神学分歧和地方认同叠在一起，但这种“民族主义”解释有多重要，学者有争议。', tag: 'disputed' },
  ],
  sides: [
    { id: 'chalcedon', name: '迦克墩派', who: '教宗利奥一世、皇帝马尔西安、君士坦丁堡', color: col('trunk') },
    { id: 'miaphysite', name: '合一性派', who: '亚历山大牧首狄奥斯库若，埃及与叙利亚的修士们', color: col('oriental') },
  ],
  speeches: [
    { name: '狄奥斯库若', title: '亚历山大牧首', city: 'alexandria', side: 'miaphysite', text: '我们照西里尔说的：“神圣道成肉身的一个本性”。说“两性”，就是回到聂斯托利。', plain: '耶稣成了人以后，神性和人性合成了一个本性。非说他有“两个本性”，就是把他拆成两半。', tag: 'gist' },
    { name: '利奥一世', title: '罗马教宗', city: 'rome', side: 'chalcedon', text: '两性各保其特性，在一个位格里相遇：神性行神迹，人性受苦难，彼此相通。（《大卷》）', plain: '耶稣完全是神，也完全是人，两样都不打折扣，但他只是一位。行神迹的是神的那一面，挨饿受苦的是人的那一面。', tag: 'gist' },
    { name: '众主教', title: '迦克墩会议', city: 'chalcedon', side: 'chalcedon', text: '彼得借着利奥说话了！', plain: '意思是：教宗利奥说得和使徒彼得一样对，大家服了。', tag: 'quote' },
    { name: '埃及主教们', title: '迦克墩会议', city: 'chalcedon', side: 'miaphysite', text: '求你们怜悯！我们若不等新牧首就签字，回到埃及会被杀的。', tag: 'gist' },
    {
      name: '迦克墩定义',
      title: '会议决议',
      city: 'chalcedon',
      side: 'chalcedon',
      text: '同一位基督……在两性之中，不相混、不改变、不分开、不离散。', plain: '耶稣是一位，有神和人两种本性：两样不混成一锅，也不拆成两个。',
      tag: 'quote',
    },
  ],
  claims: [
    { text: '基督在两性之中，不相混、不改变、不分开、不离散。', plain: '耶稣是一位，有神和人两种本性，不混在一起，也不拆开。', side: 'chalcedon', why: '迦克墩定义的原文，四个否定词至今被反复引用。' },
    { text: '“神圣道成肉身的一个本性。”', plain: '耶稣成了人以后，只有一个合起来的本性。', side: 'miaphysite', why: '这是西里尔的原话。合一性派认为自己才是忠于西里尔的一方。' },
    { text: '教宗利奥的《大卷》表达了正统信仰。', plain: '教宗利奥写的那封长信说对了。', side: 'chalcedon', why: '迦克墩会议接受了利奥的书信，东方许多人却觉得它太像聂斯托利。' },
    { text: '说“两性”就是把基督分开，等于聂斯托利。', side: 'miaphysite', why: '合一性派对迦克墩的主要指控。' },
    { text: '449 年的以弗所会议是“强盗会议”，必须推翻。', plain: '449 年那次会议是靠威胁硬通过的，不算数。', side: 'chalcedon', why: '利奥的说法；迦克墩会议因此革除了狄奥斯库若。' },
    { text: '皇帝在迦克墩把我们的牧首革职流放，这是迫害。', side: 'miaphysite', why: '埃及人至今把狄奥斯库若尊为圣人和认信者。' },
  ],
  vote: {
    question: '迦克墩会议要你签字。你怎么做？',
    history: '会议上多数主教签了字，但埃及、叙利亚、亚美尼亚的大多数信徒拒绝接受。',
    from: ['trunk'],
    options: [
      { label: '签：两性一位格', branch: 'trunk', fate: '你签了字，和罗马、君士坦丁堡站在一起。但在埃及和叙利亚，你成了少数派，被当地人叫作“御用派”。' },
      { label: '拒绝：守亚历山大和西里尔的传统', branch: 'oriental', fate: '你和埃及、叙利亚、亚美尼亚、埃塞俄比亚的大多数信徒站在一起。皇帝的军队和你们的牧首互相驱逐了一百多年，你们的教会今天仍有约 6000 万人。' },
    ],
  },
  predictions: [
    {
      region: 'egypt',
      question: '埃及会站在哪一边？',
      hint: '埃及的牧首刚被迦克墩会议革职流放。',
      options: ['迦克墩', '合一性派'],
      answer: 1,
      explain: '埃及大多数修士和百姓认定迦克墩背叛了西里尔。帝国派来的迦克墩派牧首被称为“御用派”，本地的科普特教会另立系统。',
    },
    {
      region: 'armenia',
      question: '451 年亚美尼亚人正在和波斯血战，没派人去迦克墩。他们后来怎么选？',
      hint: '亚美尼亚刚在阿瓦雷尔战役中为保卫信仰与波斯作战。',
      options: ['接受迦克墩', '拒绝迦克墩'],
      answer: 1,
      explain: '6 世纪初的德温会议上，亚美尼亚教会正式拒绝迦克墩。',
    },
    {
      region: 'georgia',
      question: '格鲁吉亚是亚美尼亚的邻居，教会关系一向密切。它会跟着亚美尼亚走吗？',
      hint: '格鲁吉亚和君士坦丁堡的往来也很多。',
      options: ['会', '不会，最后接受了迦克墩'],
      answer: 1,
      explain: '7 世纪初格鲁吉亚教会与亚美尼亚教会决裂，转向君士坦丁堡，今天属于东正教。',
    },
  ],
  reveal: [
    '约 520 位主教（传统说 630 位）通过了“两性一位格”的定义，革除了狄奥斯库若。',
    '东方各地拒绝接受。皇帝们来回摇摆：482 年芝诺颁布《合一诏》想回避两性问题，结果罗马和君士坦丁堡断交了 35 年。',
    '6 世纪，主教雅各·巴拉达乌斯四处祝圣神职人员，让叙利亚的合一性派有了自己的教会体系，因此也被叫作“雅各派”。',
    '20 世纪以来，东方正统教会与天主教、东正教对话，不少神学家认为双方说的是同一信仰的不同说法，但至今没有恢复共融。',
  ],
  newBranches: ['oriental'],
  gossip: [
    { title: '住在柱子上的人', text: '叙利亚的西蒙在柱子顶上住了 37 年，皇帝也写信请教他。他支持迦克墩。', tag: 'gist' },
    { title: '九圣徒', text: '传说 5 世纪末有九位修士从叙利亚来到埃塞俄比亚，建修院、把圣经译成吉兹语。', tag: 'legend' },
  ],
  mapEnd: { egypt: 'oriental', armenia: 'oriental', ethiopia: 'oriental', syria: 'oriental' },
  focus: ['chalcedon', 'alexandria', 'rome', 'constantinople'],
};
