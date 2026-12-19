import type { Chapter } from '../types';
import { col } from './util';

export const ch02: Chapter = {
  id: 'nicaea',
  no: 2,
  vol: 1,
  kind: 'split',
  title: '尼西亚：圣子是不是被造的',
  years: '318–381 年',
  place: '亚历山大、尼西亚',
  intro: [
    '迫害刚结束，基督徒就为一个问题吵翻了天：圣子和圣父是一样永恒的神，还是神所造的第一个、最高贵的受造物？',
    '325 年，君士坦丁皇帝自己出钱，把帝国各地的主教请到尼西亚开会。这是第一次大公会议。',
  ],
  background: [
    { title: '一个帝国，一个信仰', text: '313 年米兰敕令让基督教合法。君士坦丁希望帝国统一，教会吵架让他头疼。', tag: 'gist' },
    { title: '希腊哲学的词', text: '“本质”“位格”这些词都来自希腊哲学，译成拉丁语时常常对不上，东西方因此误会了好几百年。', tag: 'gist' },
  ],
  sides: [
    { id: 'arius', name: '阿里乌一方', who: '亚历山大的长老阿里乌，尼科米底亚主教优西比乌', color: col('arian') },
    { id: 'nicene', name: '尼西亚一方', who: '亚历山大主教亚历山大和他的执事亚他那修', color: col('trunk') },
  ],
  speeches: [
    { name: '阿里乌', title: '亚历山大的长老', city: 'alexandria', side: 'arius', text: '曾有一时，圣子并不存在。父是独一的、无始的；子是父所生，也就是被造的。', plain: '圣子不是一直都有的，是父后来生出来、也就是造出来的，所以比父低一级。', tag: 'gist' },
    { name: '亚历山大', title: '亚历山大主教', city: 'alexandria', side: 'nicene', text: '说圣子曾不存在，就等于说神曾经没有他的道、没有他的智慧。这是亵渎。', plain: '圣子就是神的“道”和“智慧”。说圣子曾经不存在，就等于说神曾经没有智慧，这说不通。', tag: 'gist' },
    {
      name: '君士坦丁',
      title: '罗马皇帝',
      city: 'nicaea',
      side: '-',
      text: '你们为这样细小、无关紧要的问题争吵，实在不合适……把平静的白天和安宁的夜晚还给我吧。（致亚历山大与阿里乌的信）', plain: '皇帝嫌他们为抠字眼吵个没完，求他们别吵了，让他睡个安稳觉。',
      tag: 'quote',
    },
    { name: '优西比乌', title: '尼科米底亚主教', city: 'nicaea', side: 'arius', text: '“同质”（homoousios）这个词，圣经里根本没有。为什么要用哲学家的话来定信仰？', plain: '“同质”是哲学术语，不是圣经原话，凭什么拿它当信仰的标准？', tag: 'gist' },
    { name: '亚他那修', title: '亚历山大的执事', city: 'nicaea', side: 'nicene', text: '他成为人，是为了使我们成为神（的儿女）。他若只是受造物，就救不了受造物。（《论道成肉身》）', plain: '圣子成了人，是为了把人提升到神那里。他要是自己也是被造的，就没本事救同样被造的人。', tag: 'quote' },
  ],
  claims: [
    { text: '圣子与圣父“同质”。', plain: '圣子和圣父是同一种神，不是低一级。', side: 'nicene', why: '尼西亚信经的核心词 homoousios。' },
    { text: '曾有一时，圣子并不存在。', side: 'arius', why: '阿里乌派最有名的口号，被尼西亚信经点名谴责。' },
    { text: '只有不是被造的，才能拯救被造的。', side: 'nicene', why: '亚他那修的核心论证：救赎要求救主本身是神。' },
    { text: '圣经里没有“同质”这个词。', side: 'arius', why: '许多主教，包括并非阿里乌派的，起初都对这个非圣经用语不放心。' },
    { text: '圣子是神所造的第一个、最高贵的受造物。', side: 'arius', why: '阿里乌派尊崇圣子，但认为他在等级上低于父。' },
    { text: '圣子是“出于神的神，出于光的光，出于真神的真神”。', plain: '圣子和圣父一样，是不折不扣的真神。', side: 'nicene', why: '尼西亚信经原文，今天许多教会每周还在念。' },
  ],
  vote: {
    question: '主教们要在信经上签字。你签不签？',
    history: '约 300 位主教签了字，只有两位拒签。',
    from: ['trunk'],
    options: [
      { label: '签：圣子与圣父同质', branch: 'trunk', fate: '你签了字。尼西亚信经后来成了几乎所有教会共同的信条，今天还有很多人每周在念。不过在 4 世纪中叶，皇帝一度站到另一边，签了字的人被流放的也不少。' },
      { label: '不签：跟阿里乌走', branch: 'arian', fate: '你跟着阿里乌派走，几十年里一度占上风，好几位皇帝都支持你们。381 年后你们在帝国里失势，却在哥特人、汪达尔人那里又兴盛了两百年。' },
    ],
  },
  predictions: [
    {
      region: 'balkans',
      question: '多瑙河边的哥特人正在接受基督教。他们会接受哪一种？',
      hint: '给哥特人传教、把圣经译成哥特文的乌斐拉，是 340 年前后由一位亲阿里乌派的主教祝圣的。',
      options: ['尼西亚派', '阿里乌派'],
      answer: 1,
      explain: '哥特人、汪达尔人、伦巴第人大多成了阿里乌派。他们后来建立的王国里，统治者是阿里乌派，百姓是尼西亚派。',
    },
    {
      region: 'egypt',
      question: '亚他那修 328 年当上亚历山大主教。他会安稳下去吗？',
      hint: '君士坦丁晚年和他的儿子们越来越倾向调和派、亲阿里乌派。',
      options: ['会', '会被流放好几次'],
      answer: 1,
      explain: '亚他那修一生被流放五次，有人说他是“亚他那修对抗全世界”。',
    },
  ],
  reveal: [
    '约 300 位主教（传统说 318 位）通过了尼西亚信经，只有两位主教拒签，与阿里乌一起被流放。',
    '但事情远没结束。君士坦丁晚年召回阿里乌，他的儿子君士坦提乌斯二世偏向反尼西亚派。哲罗姆后来说，整个世界醒来，惊讶地发现自己成了阿里乌派。',
    '381 年君士坦丁堡公会议重申并扩充了尼西亚信经，帝国境内的阿里乌派从此衰落。在哥特、汪达尔、伦巴第王国里它又延续了两百多年，589 年西哥特国王雷卡雷德改宗后才渐渐消失。',
  ],
  newBranches: ['arian'],
  gossip: [
    { title: '圣诞老人的耳光', text: '传说尼西亚会上，米拉主教尼古拉（圣诞老人的原型）气得打了阿里乌一记耳光，因此被关了一夜。', tag: 'legend' },
    { title: '神学流行歌', text: '阿里乌把自己的神学写成通俗诗歌《塔利亚》，据说在亚历山大的码头工人和水手中传唱。', tag: 'gist' },
  ],
  mapStart: { palestine: 'trunk', africa: 'trunk', gaul: 'trunk', iberia: 'trunk', armenia: 'trunk', georgia: 'trunk', persia: 'trunk' },
  mapEnd: { balkans: 'arian', ethiopia: 'trunk' },
  focus: ['alexandria', 'nicaea', 'constantinople'],
};
