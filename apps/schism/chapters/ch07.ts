import type { Chapter } from '../types';

export const ch07: Chapter = {
  id: 'crusades',
  no: 7,
  vol: 2,
  kind: 'movement',
  title: '十字军与骑士团',
  years: '1095–1312 年',
  place: '克莱蒙、耶路撒冷、阿卡、巴黎、维埃纳',
  intro: [
    '1095 年，教宗在法国克莱蒙号召西方骑士东征。两百年里，一种前所未有的人出现了：发了修道誓愿、却拿着剑的武装修士。',
    '圣殿、医院、条顿三大骑士团只听命于教宗，富可敌国。圣地丢了以后，它们还有存在的理由吗？',
  ],
  background: [
    { title: '求援', text: '1071 年塞尔柱突厥在曼齐刻尔特击败拜占庭。皇帝阿莱克修斯向西方求一些雇佣兵，等来的却是十字军。', tag: 'gist' },
    { title: '大赦', text: '参加十字军的人被许诺免去罪罚。这套观念，正是后来路德反对的赎罪券的源头之一。', tag: 'gist' },
  ],
  sides: [
    { id: 'orders', name: '骑士团及其支持者', who: '教宗乌尔班二世、克莱尔沃的伯尔纳铎、骑士团大团长们', color: '#b22222' },
    { id: 'crown', name: '法王与批评者', who: '法王腓力四世、王室法学家诺加雷', color: '#5d7fb8' },
  ],
  speeches: [
    { name: '乌尔班二世', title: '罗马教宗', city: 'clermont', side: 'orders', text: '去援助东方的弟兄，从异教徒手里夺回圣墓！人群高呼：“神意如此！”', tag: 'gist' },
    {
      name: '伯尔纳铎',
      title: '克莱尔沃修院长',
      city: 'clairvaux',
      side: 'orders',
      text: '基督的骑士杀人，不是杀人，而是除恶。为基督而死、为基督而杀，都没有罪。（《新骑士颂》）',
      tag: 'gist',
    },
    { name: '诺加雷', title: '法王的掌玺大臣', city: 'paris', side: 'crown', text: '圣殿骑士入会时唾弃十字架、否认基督、拜偶像。国王有责任清除这些异端。', tag: 'gist' },
    { name: '克雷芒五世', title: '罗马教宗', city: 'vienne', side: '-', text: '不是以判决定他们的罪，而是为了教会的益处，以宗座的权力撤销此会。（1312 年）', tag: 'gist' },
    { name: '莫莱', title: '圣殿骑士团最后一任大团长', city: 'paris', side: 'orders', text: '1314 年火刑柱上：神知道是谁错了。不幸很快会落到那些冤枉我们的人头上。', tag: 'legend' },
  ],
  claims: [
    { text: '修士也可以拿剑，保护朝圣者是圣洁的事。', side: 'orders', why: '伯尔纳铎为圣殿骑士团写的《新骑士颂》就是这个论证。' },
    { text: '骑士团只对教宗负责，不向国王交税。', side: 'orders', why: '教宗给骑士团的特权，也正是国王们眼红的地方。' },
    { text: '骑士团太富、太骄傲，成了国中之国。', side: 'crown', why: '圣殿骑士团在欧洲各地有庄园、城堡，还替国王保管金库。' },
    { text: '入会仪式上有唾弃十字架的亵渎行为。', side: 'crown', why: '这是腓力四世的指控，许多口供是酷刑逼出来的，今天多数史家认为站不住。' },
    { text: '圣地丢了，就该去守罗得岛、波罗的海这些新前线。', side: 'orders', why: '医院骑士团和条顿骑士团正是这样活下来的。' },
    { text: '王室欠骑士团的债一笔勾销，也不是坏事。', side: 'crown', why: '腓力四世财政吃紧，史家普遍认为这是他下手的动机之一。' },
  ],
  vote: {
    question: '1312 年维埃纳公会议，要决定圣殿骑士团的命运。你怎么投？',
    from: ['trunk'],
    options: [
      { label: '保留骑士团，先查清指控', branch: 'trunk' },
      { label: '解散骑士团', branch: 'trunk' },
    ],
  },
  predictions: [
    {
      region: 'baltic',
      question: '条顿骑士团在圣地站不住脚以后，去了哪里？',
      hint: '波罗的海沿岸住着还没受洗的普鲁士人和立陶宛人。',
      options: ['回德意志老家', '去波罗的海征服普鲁士和利沃尼亚'],
      answer: 1,
      explain: '13 世纪起条顿骑士团征服了普鲁士，建马林堡，成了一个骑士团国家。这里是欧洲最晚基督教化的地方，立陶宛 1387 年才受洗。',
    },
    {
      region: 'palestine',
      question: '1291 年以后，圣地还有十字军国家吗？',
      hint: '1187 年萨拉丁已经收复了耶路撒冷。',
      options: ['还有', '没有了'],
      answer: 1,
      explain: '阿卡是十字军在圣地的最后据点，1291 年被马穆鲁克攻陷。',
    },
  ],
  reveal: [
    '1099 年十字军攻下耶路撒冷，建立十字军国家；1187 年萨拉丁收复耶路撒冷；1291 年阿卡陷落，十字军在圣地的历史结束。',
    '1307 年 10 月 13 日，腓力四世在法国全境逮捕圣殿骑士。1312 年维埃纳公会议上教宗解散骑士团，财产大多转给医院骑士团；1314 年大团长莫莱在巴黎被烧死。',
    '医院骑士团 1310 年转往罗得岛，后来到马耳他；条顿骑士团在普鲁士立国。',
    '与此同时，西班牙的基督教王国一路向南，到 13 世纪中叶只剩格拉纳达还在伊斯兰手里。',
  ],
  newBranches: [],
  gossip: [
    { title: '黑色星期五？', text: '1307 年 10 月 13 日是星期五。常有人说“13 号星期五”的迷信由此而来，但史家多认为这是后人附会。', tag: 'legend' },
    { title: '儿童十字军', text: '传说 1212 年成千上万的孩子走向圣地，多半被卖为奴。到底有没有、有多少人，争议很大，可能多数是贫苦的青年和农民。', tag: 'disputed' },
  ],
  mapStart: { palestine: 'trunk' },
  mapEnd: { palestine: 'islam', baltic: 'trunk', iberia: 'trunk' },
  focus: ['clermont', 'jerusalem', 'acre', 'paris', 'marienburg'],
};
