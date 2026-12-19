import type { Chapter } from '../types';
import { col } from './util';

export const ch13: Chapter = {
  id: 'reformed',
  no: 13,
  vol: 4,
  kind: 'split',
  title: '改革宗与再洗礼派',
  years: '1522–1566 年',
  place: '苏黎世、马尔堡、日内瓦',
  intro: [
    '路德在维滕堡，另一位改革者茨温利在苏黎世。两人都说“唯独圣经”，读同一句“这是我的身体”，却读出了两种意思。',
    '茨温利的学生里还有更激进的一群人：婴儿洗礼圣经里没有，那就重新洗。',
  ],
  background: [
    { title: '城市共和国', text: '瑞士城市由市议会治理，改不改教是市议会投票决定的，不像德意志靠诸侯。', tag: 'gist' },
    { title: '雇佣兵', text: '茨温利当过随军牧师，见过瑞士雇佣兵为外国打仗死在意大利，他坚决反对雇佣兵买卖。', tag: 'gist' },
  ],
  sides: [
    { id: 'reformed', name: '苏黎世与日内瓦', who: '茨温利、布林格、加尔文', color: col('reformed') },
    { id: 'luther', name: '维滕堡', who: '路德、梅兰希顿', color: col('lutheran') },
    { id: 'anabaptist', name: '再洗礼派', who: '格列伯、萨特勒，后来的门诺·西门斯', color: col('anabaptist') },
  ],
  speeches: [
    { name: '茨温利', title: '苏黎世大教堂牧师', city: 'zurich', side: 'reformed', text: '“这是我的身体”里的“是”，意思是“代表”。基督的身体在天上，不在饼里。', plain: '耶稣说“这是我的身体”，意思是“这代表我的身体”。面包只是记号，耶稣的身体在天上。', tag: 'gist' },
    { name: '路德', title: '在马尔堡会谈上', city: 'marburg', side: 'luther', text: '他用粉笔在桌上写下“Hoc est corpus meum”（这是我的身体），掀开桌布说：经上写的是“是”！', plain: '路德坚持：经上写的是“是”，不是“代表”，面包里真有基督。', tag: 'gist' },
    { name: '格列伯', title: '苏黎世的年轻人文学者', city: 'zurich', side: 'anabaptist', text: '婴儿不会认信，圣经里都是信了才受洗。1525 年 1 月 21 日晚上，我们在一户人家里彼此施洗。', tag: 'gist' },
    { name: '萨特勒', title: '前本笃会修士', city: 'zurich', side: 'anabaptist', text: '信徒不拿剑、不起誓、不当官，要从世界中分别出来。（《施莱特海姆信条》，1527 年）', plain: '信徒不当兵、不发誓、不做官，跟外面的世界划清界限。', tag: 'gist' },
    { name: '苏黎世市议会', title: '1527 年判决', city: 'zurich', side: 'reformed', text: '再洗礼者曼茨被判溺死在利马特河，他成了第一个被新教当局处死的再洗礼派。', tag: 'gist' },
    { name: '加尔文', title: '日内瓦牧师', city: 'geneva', side: 'reformed', text: '神在永恒里预定了一些人得救，这是他隐秘而公义的旨意，不是人可以质问的。（《基督教要义》）', plain: '谁得救、谁不得救，神早就定好了；这是神的事，人没资格质问。', tag: 'gist' },
  ],
  claims: [
    { text: '基督的身体真实地“在饼中、与饼同在”。', plain: '基督的身体真的就在面包里、和面包在一起。', side: 'luther', why: '路德坚持“是”就是“是”，基督的身体真实临在。' },
    { text: '圣餐是纪念，饼代表基督的身体。', plain: '圣餐是纪念，面包只是象征。', side: 'reformed', why: '茨温利的立场；加尔文后来说基督“属灵地”临在，介于两者之间。' },
    { text: '只有能认信的成年人才能受洗。', side: 'anabaptist', why: '“再洗礼派”是对手起的名字，他们自己认为婴儿洗礼根本不算洗礼。' },
    { text: '基督徒不拿剑、不起誓、不当官。', side: 'anabaptist', why: '这让他们被所有当局视为危险分子，今天门诺会仍是和平主义教会。' },
    { text: '教堂里的圣像和管风琴都要拆掉，敬拜只用圣经里有的。', side: 'reformed', why: '苏黎世 1524 年清除圣像，大教堂的管风琴也拆了。' },
    { text: '圣像和音乐可以保留，只要不违背圣经。', side: 'luther', why: '路德宗教堂保留了祭坛画和音乐，后来出了巴赫。' },
  ],
  vote: {
    question: '马尔堡会谈破裂，苏黎世出现了再洗礼。你站哪边？',
    history: '瑞士城市和荷兰、苏格兰走向改革宗，路德宗守住北德，再洗礼派是被追捕的少数，南欧留在罗马。',
    from: ['trunk', 'lutheran'],
    options: [
      { label: '苏黎世和日内瓦的改革宗', branch: 'reformed', fate: '你成了改革宗。从日内瓦出发，你的教会传到了法国（胡格诺派）、荷兰、苏格兰（长老会），后来又跟着清教徒到了新英格兰。' },
      { label: '维滕堡的路德宗', branch: 'lutheran', fate: '你站在路德宗一边。马尔堡会谈没谈拢，路德宗和改革宗几百年各走各的，直到 1973 年《洛伊恩贝格协议》才互认圣餐。' },
      { label: '再洗礼派', branch: 'anabaptist', fate: '你成了再洗礼派，被天主教和新教两边追捕。你的同道后来分成门诺会、阿米什、胡特尔派，很多人一路迁到了北美。' },
      { label: '还是留在罗马', branch: 'trunk', fate: '你留在罗马。新教这边自己吵成了好几派，在天主教一方看来，这正说明离开教会就会四分五裂。' },
    ],
  },
  predictions: [
    {
      region: 'scotland',
      question: '苏格兰的宗教改革会走哪条路？',
      hint: '苏格兰改革家诺克斯流亡时在日内瓦待了好几年。',
      options: ['路德宗', '改革宗（长老会）'],
      answer: 1,
      explain: '1560 年苏格兰议会通过改革宗信条，苏格兰教会由长老治理，不设主教，这就是长老会。',
    },
    {
      region: 'lowlands',
      question: '尼德兰北部会怎样？',
      hint: '尼德兰的统治者是西班牙的天主教国王腓力二世。',
      options: ['留在天主教', '改革宗'],
      answer: 1,
      explain: '北方反抗西班牙，加尔文宗成了独立运动的旗帜；南部（今比利时）留在天主教。',
    },
    {
      region: 'gaul',
      question: '法国会变成新教国家吗？',
      hint: '加尔文是法国人，许多法国贵族改信了他的教导。',
      options: ['会', '不会，但留下大批胡格诺派'],
      answer: 1,
      explain: '1572 年圣巴托罗缪大屠杀；1598 年南特敕令给胡格诺派有限宽容，1685 年又被路易十四废除。',
    },
  ],
  reveal: [
    '1529 年马尔堡会谈，路德与茨温利在 15 条里谈拢了 14 条，唯独圣餐谈崩。新教从此分成路德宗与改革宗两大家。',
    '1531 年茨温利随军战死。日内瓦的加尔文接过旗帜，1549 年与苏黎世的布林格签订苏黎世协议，瑞士改革宗统一。日内瓦成了“新教的罗马”。',
    '再洗礼派被天主教、路德宗、改革宗一起迫害，数千人殉道。1534–1535 年明斯特的激进派建立“新耶路撒冷”，被围剿后，弗里斯兰的门诺·西门斯把余众带回和平主义，这就是门诺会。',
  ],
  newBranches: ['reformed', 'anabaptist'],
  gossip: [
    { title: '一根香肠', text: '1522 年大斋期，苏黎世一位印刷商请工人吃香肠。茨温利在场没吃，却讲道为他们辩护，瑞士宗教改革由此开始。', tag: 'gist' },
    { title: '二十六岁', text: '加尔文是法国人，本名 Jean Cauvin。1536 年《基督教要义》初版问世时，他才 26 岁。', tag: 'gist' },
  ],
  mapEnd: { swiss: 'reformed', scotland: 'reformed', lowlands: 'reformed' },
  focus: ['zurich', 'marburg', 'geneva', 'wittenberg'],
};
