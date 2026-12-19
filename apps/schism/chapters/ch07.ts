import type { Chapter } from '../types';
import { col } from './util';

export const ch07: Chapter = {
  id: 'great-schism',
  no: 7,
  vol: 2,
  kind: 'split',
  title: '东西大分裂',
  years: '1054–1204 年',
  place: '罗马、君士坦丁堡',
  intro: [
    '说拉丁语的西方和说希腊语的东方，几百年来越走越远：语言不通、皇帝不同、习惯不同，还有一个加进信经里的拉丁词 filioque，“和子”。',
    '1054 年夏天，教宗的使节走进君士坦丁堡的圣索菲亚大教堂。',
  ],
  background: [
    { title: '语言', text: '8 世纪以后，西方的学者大多不懂希腊语，东方的学者大多不懂拉丁语，几乎读不了对方的书。', tag: 'gist' },
    { title: '查理曼', text: '800 年教宗为查理曼加冕“罗马人的皇帝”，君士坦丁堡视为僭越。“和子”也是在法兰克人那里先流行起来的。', tag: 'gist' },
  ],
  sides: [
    { id: 'latin', name: '拉丁一方', who: '罗马教宗利奥九世、枢机洪贝尔', color: col('trunk') },
    { id: 'greek', name: '希腊一方', who: '君士坦丁堡牧首米海尔·色路拉里乌', color: col('orthodox') },
  ],
  speeches: [
    { name: '利奥九世', title: '罗马教宗', city: 'rome', side: 'latin', text: '罗马教会从未在信仰上犯错，它是众教会之母、之首。（1053 年致色路拉里乌）', plain: '罗马教会的信仰从没错过，别的教会都得听它的。', tag: 'gist' },
    { name: '色路拉里乌', title: '君士坦丁堡牧首', city: 'constantinople', side: 'greek', text: '拉丁人用无酵饼行圣餐，像犹太人；他们的神父剃胡子；他们还擅自在信经里加了“和子”。', plain: '拉丁人的做法处处不对，最要命的是在大家共同的信经里私自加了一句“和子”，说圣灵也从圣子而来。', tag: 'gist' },
    { name: '彼得三世', title: '安提阿牧首', city: 'antioch', side: 'greek', text: '拉丁人是我们的弟兄。饼和胡子这些事不值得分裂，只有“和子”才是真正的问题。', plain: '别为面包和胡子吵架。唯一要紧的是信经被改了一个词。', tag: 'gist' },
    {
      name: '洪贝尔',
      title: '枢机、教宗使节',
      city: 'constantinople',
      side: 'latin',
      text: '1054 年 7 月 16 日，他把绝罚诏书放在圣索菲亚大教堂的祭坛上，转身出门，留下一句：“愿神看着，审判！”', plain: '罗马使节把开除教籍的文书往祭坛上一放就走，意思是：让神来判谁对。',
      tag: 'quote',
    },
    {
      name: '尼基塔斯·侯尼阿忒斯',
      title: '拜占庭史家',
      city: 'constantinople',
      side: 'greek',
      text: '1204 年城破后他写道：就连穆斯林攻下耶路撒冷时，也比这些肩上背着十字架的人仁慈。',
      tag: 'gist',
    },
  ],
  claims: [
    { text: '圣灵出于父和子。', plain: '圣灵是从圣父和圣子两位那里来的（西方信经加了“和子”这一句）。', side: 'latin', why: '“和子句”，西方 6 世纪起在西班牙加入信经，11 世纪初罗马也采用。' },
    { text: '圣灵出于父；大公会议定的信经，谁也不能擅自加字。', plain: '圣灵只从圣父来。信经是大家一起定的，一方不能自己改。', side: 'greek', why: '东方认为加“和子”既改了神学，也违反了以弗所会议不许改信经的规定。' },
    { text: '罗马主教对全教会有最高管辖权。', plain: '全世界的教会都归罗马主教管。', side: 'latin', why: '格里高利改革以来西方的教宗观。' },
    { text: '罗马主教是“同侪之首”，有荣誉上的首位，不是统治者。', plain: '罗马主教地位最高、最受尊重，但不能管别的教会。', side: 'greek', why: '东方的五大牧首区观念：罗马、君士坦丁堡、亚历山大、安提阿、耶路撒冷。' },
    { text: '圣餐用无酵饼。', side: 'latin', why: '西方沿用逾越节无酵饼的传统。' },
    { text: '圣餐用有酵饼，神父可以在祝圣前结婚。', side: 'greek', why: '东方至今如此，西方则在格里高利改革后严格要求独身。' },
  ],
  vote: {
    question: '两边互相绝罚。你跟谁走？',
    from: ['trunk'],
    options: [
      { label: '跟罗马走', branch: 'trunk' },
      { label: '跟君士坦丁堡走', branch: 'orthodox' },
    ],
  },
  predictions: [
    {
      region: 'rus',
      question: '988 年受洗的基辅罗斯，会跟谁走？',
      hint: '基辅大公弗拉基米尔娶了拜占庭皇帝的妹妹安娜。',
      options: ['罗马', '君士坦丁堡'],
      answer: 1,
      explain: '罗斯的都主教由君士坦丁堡任命，礼仪用西里尔字母写的教会斯拉夫语。',
    },
    {
      region: 'hungary',
      question: '差不多同时受洗的匈牙利呢？',
      hint: '匈牙利第一位国王史蒂芬娶的是巴伐利亚公主。',
      options: ['罗马', '君士坦丁堡'],
      answer: 0,
      explain: '相传圣史蒂芬 1000 年从教宗那里得到王冠，匈牙利从此属于拉丁西方。',
    },
  ],
  reveal: [
    '1054 年 7 月 16 日，洪贝尔绝罚色路拉里乌，色路拉里乌随即绝罚使节。当时很多人并不觉得这就是永久分裂，何况绝罚时教宗利奥九世已经去世，使节的权限都成问题。',
    '真正的伤口是 1204 年：第四次十字军改道攻陷君士坦丁堡，洗劫三天，在那里立了拉丁皇帝和拉丁牧首。',
    '1274 年里昂、1439 年佛罗伦萨两次签了合一协议，都被东方的教会和百姓拒绝。',
    '1965 年，教宗保禄六世与牧首雅典纳哥拉同时撤销了 1054 年的绝罚。两个教会至今仍未恢复共融。',
  ],
  newBranches: ['orthodox'],
  gossip: [
    { title: '弗拉基米尔挑宗教', text: '《往年纪事》说，他派使者考察各宗教。使者回报：在君士坦丁堡的圣索菲亚，“我们不知道自己是在天上还是在人间”。', tag: 'legend' },
    { title: '圣马可的马', text: '威尼斯圣马可大教堂的四匹青铜马，就是 1204 年从君士坦丁堡竞技场搬走的。', tag: 'gist' },
  ],
  mapEnd: { greece: 'orthodox', anatolia: 'orthodox', balkans: 'orthodox', rus: 'orthodox', georgia: 'orthodox' },
  focus: ['rome', 'constantinople'],
};
