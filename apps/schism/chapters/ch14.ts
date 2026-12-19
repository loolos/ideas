import type { Chapter } from '../types';
import { col } from './util';

export const ch14: Chapter = {
  id: 'england',
  no: 14,
  vol: 4,
  kind: 'split',
  title: '英格兰国教会',
  years: '1527–1559 年',
  place: '伦敦、坎特伯雷、罗马',
  intro: [
    '英格兰的宗教改革，从一桩婚姻开始。亨利八世要和阿拉贡的凯瑟琳离婚，教宗不批。',
    '于是国王说：英格兰的教会，由英格兰国王做主。三十年里，英格兰的官方信仰改了四次。',
  ],
  background: [
    { title: '要一个儿子', text: '亨利与凯瑟琳只有一个女儿玛丽。他怕没有男性继承人，会重演刚结束不久的玫瑰战争。', tag: 'gist' },
    { title: '剑桥的酒馆', text: '剑桥有个“白马酒馆”小圈子读路德的书；丁道尔 1526 年在海外印出了英文新约。', tag: 'gist' },
  ],
  sides: [
    { id: 'crown', name: '王权与改革派', who: '亨利八世、克兰麦大主教、伊丽莎白一世', color: col('anglican') },
    { id: 'rome', name: '罗马一方', who: '教宗、托马斯·莫尔、玛丽一世', color: col('trunk') },
  ],
  speeches: [
    { name: '亨利八世', title: '英格兰国王', city: 'london', side: 'crown', text: '我娶了兄长的遗孀，违背了《利未记》，所以神不给我儿子。教宗必须宣布这桩婚姻无效。', plain: '我娶了哥哥的遗孀，犯了圣经的禁忌，所以神不给我儿子。教宗得宣布这婚不算数。', tag: 'gist' },
    { name: '克雷芒七世', title: '罗马教宗', city: 'rome', side: 'rome', text: '他迟迟不批：凯瑟琳的外甥查理五世皇帝，1527 年刚让军队洗劫了罗马。', tag: 'gist' },
    { name: '托马斯·莫尔', title: '前大法官', city: 'london', side: 'rome', text: '我死时是国王的好仆人，但首先是神的仆人。（1535 年临刑前）', plain: '我忠于国王，但神排在国王前面。（他因为不肯认国王为教会首脑被砍了头）', tag: 'quote' },
    { name: '克兰麦', title: '坎特伯雷大主教', city: 'canterbury', side: 'crown', text: '教会的祈祷要用百姓听得懂的英语，全国用同一本《公祷书》。', tag: 'gist' },
    { name: '玛丽一世', title: '英格兰女王', city: 'london', side: 'rome', text: '1553 年即位，恢复天主教，约 280 名新教徒被烧死，后世叫她“血腥玛丽”。', tag: 'gist' },
    { name: '伊丽莎白一世', title: '英格兰女王', city: 'westminster', side: 'crown', text: '我不想在人的灵魂上开窗户。（据培根转述）', plain: '女王只要大家表面上守国教的规矩，心里信什么她不去追查。', tag: 'gist' },
  ],
  claims: [
    { text: '国王是英格兰教会在地上的最高元首。', side: 'crown', why: '1534 年《至尊法案》。伊丽莎白改称“最高管理者”，措辞更谦和。' },
    { text: '教会的首领是罗马教宗，国王无权过问。', side: 'rome', why: '莫尔和费舍尔主教为此掉了脑袋。' },
    { text: '礼拜和圣经要用英语。', side: 'crown', why: '1538 年起每个教堂都要放一本英文圣经，1549 年有了英文《公祷书》。' },
    { text: '宁可死，也不宣誓承认国王是教会元首。', side: 'rome', why: '拒绝宣誓的加尔都西会修士也被处死。' },
    { text: '弥撒是真实的献祭，用拉丁语举行。', side: 'rome', why: '玛丽一世时期恢复了拉丁弥撒。' },
    { text: '保留主教和古老的礼服，信条却偏向新教。', plain: '保留主教和传统礼服，教义却向新教靠拢，走“中间道路”。', side: 'crown', why: '1559 年伊丽莎白宗教和解的“中间路线”，后来圣公会的特色。' },
  ],
  vote: {
    question: '1559 年，伊丽莎白一世的宗教和解。你怎么选？',
    from: ['trunk'],
    options: [
      { label: '国教会：英语公祷书，女王为最高管理者', branch: 'anglican' },
      { label: '留在罗马', branch: 'trunk' },
    ],
  },
  predictions: [
    {
      region: 'ireland',
      question: '爱尔兰也归英格兰国王统治。爱尔兰人会跟着成为新教徒吗？',
      hint: '大部分爱尔兰人说爱尔兰语，对英格兰统治本来就有怨气。',
      options: ['会', '大多数人仍是天主教徒'],
      answer: 1,
      explain: '都铎王朝在爱尔兰推行国教会，但绝大多数爱尔兰人留在天主教，宗教从此和民族问题缠在一起。',
    },
    {
      region: 'england',
      question: '玛丽一世恢复了天主教。这会延续下去吗？',
      hint: '玛丽嫁给了西班牙的腓力二世，没有孩子，身体不好。',
      options: ['会', '不会，五年后她去世，伊丽莎白回到新教'],
      answer: 1,
      explain: '玛丽 1558 年去世，同父异母的妹妹伊丽莎白即位，统治了 45 年。',
    },
  ],
  reveal: [
    '1534 年《至尊法案》宣布国王为英格兰教会最高元首。1536–1541 年关闭全部修院，土地卖给了贵族和乡绅。',
    '亨利本人神学上相当保守。真正的新教改革在他儿子爱德华六世时期：1549 年和 1552 年两版《公祷书》。',
    '玛丽一世（1553–1558）恢复天主教，克兰麦也被烧死。',
    '1559 年伊丽莎白一世的宗教和解：女王为“最高管理者”，保留主教和礼服，信条偏向新教，这就是英格兰的“中间路线”。',
  ],
  newBranches: ['anglican'],
  gossip: [
    { title: '信仰的捍卫者', text: '1521 年亨利写书驳斥路德，教宗利奥十世封他为“信仰的捍卫者”。英国硬币上至今印着这个头衔的缩写 F D。', tag: 'gist' },
    { title: '克兰麦的右手', text: '克兰麦被烧前签过悔改书，临刑时却当众撤回，先把签字的右手伸进火里。', tag: 'gist' },
  ],
  mapEnd: { england: 'anglican' },
  focus: ['london', 'canterbury', 'rome'],
};
