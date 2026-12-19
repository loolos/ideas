import type { Chapter } from '../types';
import { col } from './util';

export const ch03: Chapter = {
  id: 'ephesus',
  no: 3,
  vol: 1,
  kind: 'split',
  title: '以弗所：马利亚是不是“生神者”',
  years: '428–489 年',
  place: '君士坦丁堡、亚历山大、以弗所',
  intro: [
    '尼西亚说清了圣子是神。下一个问题来了：神成为人以后，耶稣身上的神和人是什么关系？',
    '吵架的导火索是一个称呼。君士坦丁堡的新牧首聂斯托利不肯叫马利亚“生神者”（Theotokos），说只能叫“基督之母”。',
  ],
  background: [
    { title: '两个学派', text: '亚历山大学派重“合一”，读经爱讲寓意；安提阿学派重“区分”，读经重字面和历史。', tag: 'gist' },
    { title: '两座城的面子', text: '381 年起君士坦丁堡排在罗马之后、位居第二，老牌的亚历山大很不服气。', tag: 'gist' },
  ],
  sides: [
    { id: 'nestorius', name: '聂斯托利一方', who: '君士坦丁堡牧首聂斯托利，安提阿学派', color: col('east') },
    { id: 'cyril', name: '西里尔一方', who: '亚历山大牧首西里尔，亚历山大学派', color: col('trunk') },
  ],
  speeches: [
    { name: '聂斯托利', title: '君士坦丁堡牧首', city: 'constantinople', side: 'nestorius', text: '神性不会被生。马利亚生的是那与神结合的人。叫她“基督之母”可以，叫“生神者”，就像说神有一个母亲。', tag: 'gist' },
    { name: '西里尔', title: '亚历山大牧首', city: 'alexandria', side: 'cyril', text: '马利亚所生的若不是神，十字架上死的也就不是神，我们便没有得救。成为肉身的道，始终是同一位。', tag: 'gist' },
    { name: '约翰', title: '安提阿牧首', city: 'antioch', side: 'nestorius', text: '我们还在路上，你们就开会把人定了罪？那我们另开一个会，把西里尔也革掉！', tag: 'gist' },
    { name: '狄奥多西二世', title: '东罗马皇帝', city: 'ephesus', side: '-', text: '两个会议互相革职？那就把聂斯托利、西里尔都先关起来。', tag: 'gist' },
  ],
  claims: [
    { text: '马利亚是“生神者”。', side: 'cyril', why: '以弗所会议确认的称号，至今是天主教、东正教、东方正统教会共同的用语。' },
    { text: '神性不能被生，也不能受苦，受苦的是人性。', side: 'nestorius', why: '安提阿学派要保护神的不变性，所以把受苦归给人性。' },
    { text: '要把基督的神性和人性清楚分开，就像神住在一座殿里。', side: 'nestorius', why: '安提阿学派常用“殿”的比喻；对手说这把基督分成了两个人，聂斯托利本人否认。' },
    { text: '成为肉身的道是同一个主体，生下来、受苦的都是他。', side: 'cyril', why: '西里尔的核心：救主必须是同一位，才能把神性带给人。' },
    { text: '读圣经要重视字面和历史。', side: 'nestorius', why: '安提阿学派的读经方法。' },
    { text: '圣经处处有灵意，要读出寓意。', side: 'cyril', why: '亚历山大学派从奥利金以来的传统。' },
  ],
  vote: {
    question: '以弗所会议革除了聂斯托利。你跟谁走？',
    from: ['trunk'],
    options: [
      { label: '跟西里尔：马利亚是生神者', branch: 'trunk' },
      { label: '跟聂斯托利的神学，去波斯的东方教会', branch: 'east' },
    ],
  },
  predictions: [
    {
      region: 'persia',
      question: '波斯的基督徒生活在罗马的死敌萨珊王朝治下。他们会接受以弗所的决定吗？',
      hint: '波斯王常怀疑境内的基督徒是罗马的内应，时有迫害。',
      options: ['接受，与罗马保持一致', '不接受，走自己的路'],
      answer: 1,
      explain: '410 年塞琉西亚会议已让波斯教会独立组织；484 年前后又接受了安提阿派神学。和罗马的教会分开，也让波斯王相信他们不是“第五纵队”。',
    },
    {
      region: 'syria',
      question: '埃德萨有一所培养波斯神职人员的神学院，讲安提阿神学。它后来怎样？',
      hint: '埃德萨在罗马境内，离波斯边境很近。',
      options: ['一直开在罗马境内', '被皇帝关闭，师生迁往波斯'],
      answer: 1,
      explain: '489 年芝诺皇帝关闭埃德萨的“波斯人学校”，师生到波斯境内的尼西比斯另办，东方教会的学术中心从此在波斯。',
    },
  ],
  reveal: [
    '431 年，西里尔趁安提阿一方还没到，就在以弗所开会革除了聂斯托利。以弗所居民举着火把游行，庆祝“生神者”。',
    '433 年西里尔与安提阿的约翰和解。聂斯托利被流放到埃及沙漠，死在那里。',
    '东方教会在波斯扎根，后来沿丝绸之路一路向东：635 年传教士阿罗本到达长安，唐朝称之为“景教”，781 年立了《大秦景教流行中国碑》。',
    '东方教会不接受“聂斯托利派”这个外号，自称“东方的使徒教会”。',
  ],
  newBranches: ['east'],
  gossip: [
    { title: '景教碑', text: '《大秦景教流行中国碑》明朝天启年间在西安附近出土，耶稣会士见了把拓本寄回欧洲，轰动一时。碑上有汉文和叙利亚文。', tag: 'gist' },
    { title: '希帕提娅之死', text: '415 年，女哲学家希帕提娅在亚历山大被基督徒暴民杀害。西里尔对此要负多大责任，至今有争议。', tag: 'disputed' },
  ],
  mapEnd: { persia: 'east' },
  focus: ['ephesus', 'alexandria', 'antioch', 'constantinople'],
  china: true,
  revealPins: ['ctesiphon', 'changan'],
};
