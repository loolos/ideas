import type { Chapter } from '../types';
import { col } from './util';

export const ch15: Chapter = {
  id: 'trent',
  no: 15,
  vol: 4,
  kind: 'movement',
  title: '耶稣会与特利腾会议',
  years: '1540–1620 年',
  place: '罗马、特利腾、果阿',
  intro: [
    '罗马不是只会挨打。一位受伤的西班牙军官、一场开了十八年的公会议，让天主教重新站稳了脚。',
    '这一章没有分枝，是天主教主干上的一圈年轮。它也划清了天主教和新教之间的界线。',
  ],
  background: [
    { title: '一颗炮弹', text: '罗耀拉本是军官，1521 年在潘普洛纳被炮弹打伤腿。养伤时无书可读，只能读圣人传记，从此转变。', tag: 'gist' },
    { title: '新世界', text: '同一时代，西班牙和葡萄牙的船到了美洲、印度和东亚。新教在欧洲夺走的人口，传教士在海外找补。', tag: 'gist' },
  ],
  sides: [
    { id: 'trent', name: '特利腾会议', who: '罗耀拉、沙勿略、改革派主教博罗梅奥', color: col('trunk') },
    { id: 'protestant', name: '新教各派', who: '路德宗、改革宗的神学家', color: col('lutheran') },
  ],
  speeches: [
    { name: '罗耀拉', title: '耶稣会创立者', city: 'rome', side: 'trent', text: '我所看见的白，若教会判定它是黑，我就相信它是黑的。（《神操》）', plain: '我自己的眼睛和判断，比不上教会的判断。教会说是什么，我就信什么。', tag: 'quote' },
    { name: '沙勿略', title: '耶稣会传教士', city: 'rome', side: 'trent', text: '从果阿写信回欧洲：告诉大学里的学者们，他们的学问应该用在这里。', plain: '欧洲的学者别光在大学里做学问，来亚洲传教才是用武之地。', tag: 'gist' },
    {
      name: '特利腾会议',
      title: '第六次会议，1547 年',
      city: 'trent',
      side: 'trent',
      text: '若有人说，罪人单凭信心称义……让他受绝罚。', plain: '谁说罪人光靠信就能得救，就开除他的教籍。',
      tag: 'quote',
    },
    { name: '加尔文', title: '日内瓦牧师', city: 'geneva', side: 'protestant', text: '他写了一本《特利腾会议决议及解毒剂》，逐条反驳。', plain: '加尔文把会议决议当“毒药”，写书逐条反驳，自称“解药”。', tag: 'gist' },
    { name: '博罗梅奥', title: '米兰大主教', city: 'trent', side: 'trent', text: '主教必须住在自己的教区；每个教区都要办神学院，好好培养神父。', tag: 'gist' },
  ],
  claims: [
    { text: '称义需要信心与善功配合，人也可能拒绝恩典。', plain: '得救要信，也要行善；人也可能拒绝神的恩典。', side: 'trent', why: '特利腾第六次会议《称义法令》。' },
    { text: '唯独信心称义。', side: 'protestant', why: '路德宗和改革宗共同的立场。' },
    { text: '圣事有七件。', plain: '洗礼、坚振、圣餐、告解、终傅、圣秩、婚配，一共七件圣礼。', side: 'trent', why: '洗礼、坚振、圣体、告解、终傅、圣秩、婚配。' },
    { text: '圣事只有两件：洗礼与圣餐。', side: 'protestant', why: '新教认为只有基督亲自设立的才算圣事。' },
    { text: '圣经与圣传同受尊崇，拉丁通俗译本是权威文本。', plain: '圣经和教会传下来的传统一样有权威；官方圣经是那本拉丁文译本。', side: 'trent', why: '特利腾第四次会议。' },
    { text: '每个教区要办神学院，主教必须驻在教区。', side: 'trent', why: '会议的纪律改革，很多正是新教批评过的弊病。' },
  ],
  vote: {
    question: '特利腾会议结束了。你觉得罗马改得够不够？',
    from: ['trunk'],
    options: [
      { label: '够了：这是真正的改革', branch: 'trunk' },
      { label: '不够：根本问题没改，但我还是留下', branch: 'trunk' },
    ],
  },
  predictions: [
    {
      region: 'poland',
      question: '16 世纪中叶，许多波兰贵族改信了加尔文宗。波兰会成为新教国家吗？',
      hint: '耶稣会在波兰办了许多学校，贵族子弟都去读。',
      options: ['会', '不会，重新以天主教为主'],
      answer: 1,
      explain: '波兰以宗教宽容闻名（1573 年华沙联盟），但在耶稣会和国王推动下，到 17 世纪重新成为天主教国家。',
    },
    {
      region: 'bohemia',
      question: '胡斯派的波希米亚呢？',
      hint: '1618 年布拉格又发生了一次“掷出窗外”，三十年战争开始。',
      options: ['一直是新教', '被强制改回天主教'],
      answer: 1,
      explain: '1620 年白山战役后，哈布斯堡在波希米亚强制天主教化，新教贵族流亡。合一弟兄会的夸美纽斯就是其中之一。',
    },
  ],
  reveal: [
    '1540 年教宗批准耶稣会。罗耀拉 1556 年去世时已有上千名会士，他们的学校遍布欧洲，笛卡尔就是耶稣会学校的学生。',
    '特利腾会议断断续续开了 18 年（1545–1563）：教义上逐条回应新教，纪律上整顿神职。1570 年颁布统一的《罗马弥撒经书》，这种“特利腾弥撒”沿用了 400 年。',
    '天主教在波兰、南德、奥地利、波希米亚、匈牙利大部分地区重新占了上风。',
  ],
  newBranches: [],
  gossip: [
    { title: '禁书目录', text: '1559 年教廷颁布《禁书目录》，几经修订，直到 1966 年才废止。', tag: 'gist' },
    { title: '耶稣会教宗', text: '耶稣会士对教宗额外宣誓服从，但会规不鼓励会士当主教。第一位耶稣会士教宗方济各 2013 年才出现。', tag: 'gist' },
  ],
  mapEnd: { bohemia: 'trunk' },
  focus: ['rome', 'trent', 'geneva'],
};
