import type { Chapter } from '../types';
import { col } from './util';

export const ch17: Chapter = {
  id: 'puritans',
  no: 17,
  vol: 5,
  kind: 'split',
  title: '清教徒与不从国教者',
  years: '1570–1689 年',
  place: '伦敦、坎特伯雷、爱丁堡',
  intro: [
    '伊丽莎白的“中间路线”两头不讨好。一批人觉得国教会改得太少，还留着主教、法衣、跪领圣餐这些“天主教的残余”，要把教会“洁净”，人称清教徒。',
    '接下来的一百年，宗教吵到了战场上，一位国王掉了脑袋。',
  ],
  background: [
    { title: '日内瓦圣经', text: '玛丽一世时流亡日内瓦的英格兰人带回了《日内瓦圣经》，页边注满是加尔文主义，詹姆斯一世很讨厌，于是另组人马译了钦定本。', tag: 'gist' },
    { title: '大陆的战争', text: '同一时期，欧洲大陆打了三十年战争（1618–1648），德意志一些地区人口减少了三分之一以上。', tag: 'gist' },
  ],
  sides: [
    { id: 'puritan', name: '清教徒与不从国教者', who: '长老派、独立派（公理会）、浸信会', color: col('nonconformist') },
    { id: 'church', name: '国教会', who: '国王詹姆斯一世、查理一世，劳德大主教', color: col('anglican') },
  ],
  speeches: [
    { name: '卡特赖特', title: '剑桥神学教授', city: 'cambridge', side: 'puritan', text: '教会应当照新约的样式由长老治理。主教制，圣经里找不到。', plain: '教会应该由信徒选出的长老一起管，像新约里那样；主教这一级，圣经里没有。', tag: 'gist' },
    { name: '詹姆斯一世', title: '英格兰国王', city: 'london', side: 'church', text: '没有主教，就没有国王！（1604 年汉普顿宫会议）', plain: '主教听国王的，国王靠主教撑腰。废了主教，下一个就轮到国王。', tag: 'quote' },
    { name: '劳德', title: '坎特伯雷大主教', city: 'canterbury', side: 'church', text: '祭坛要移回东墙、围上栏杆，神父要穿法衣。敬拜要有“圣洁之美”。', plain: '教堂要布置得庄重讲究：祭坛摆回东头围起来，神父穿法衣。', tag: 'gist' },
    {
      name: '克伦威尔',
      title: '议会军将领',
      city: 'westminster',
      side: 'puritan',
      text: '我以基督的心肠恳求你们，想一想你们也可能是错的。（1650 年致苏格兰教会）',
      tag: 'quote',
    },
    { name: '巴克斯特', title: '不从国教的牧师', city: 'london', side: 'puritan', text: '1662 年圣巴多罗买日，我们约两千名不肯接受新《公祷书》的牧师，被一起逐出了教会。', tag: 'gist' },
    { name: '班扬', title: '补锅匠、讲道者', city: 'bedford', side: 'puritan', text: '因为无照讲道，他在贝德福德坐了十二年牢，在狱中构思了《天路历程》。', tag: 'gist' },
  ],
  claims: [
    { text: '教会应当由长老治理，主教制圣经里没有。', side: 'puritan', why: '长老派的核心主张，在苏格兰实现了。' },
    { text: '没有主教，就没有国王。', side: 'church', why: '詹姆斯一世明白：主教制和君主制互相撑腰。' },
    { text: '法衣、跪领圣餐、婚戒都是天主教的残余，要除掉。', plain: '牧师的法衣、跪着领圣餐、结婚戴戒指，都是天主教留下的，该去掉。', side: 'puritan', why: '清教徒“洁净”教会的具体清单。' },
    { text: '祭坛要围上栏杆，敬拜要有圣洁之美。', plain: '教堂要布置得庄重，礼拜要讲究。', side: 'church', why: '劳德的改革被清教徒看作偷偷回到罗马。' },
    { text: '每个会众自己管理自己，不受上级管辖。', side: 'puritan', why: '独立派、公理会的立场，克伦威尔的军队里很流行。' },
    { text: '全国人都应当用同一本《公祷书》。', side: 'church', why: '1662 年统一法案的要求。' },
  ],
  vote: {
    question: '1662 年，统一法案要求所有牧师接受《公祷书》。你呢？',
    history: '约两千名牧师离开了国教会，多数人留下。',
    from: ['anglican'],
    options: [
      { label: '离开国教会，做不从国教者', branch: 'nonconformist', fate: '你成了不从国教者：不能进牛津剑桥、不能当官，有时还要坐牢。1689 年宽容法案之后，你总算能在自己的礼拜堂里公开敬拜。' },
      { label: '留在国教会', branch: 'anglican', fate: '你留在国教会，用统一的《公祷书》。约两千位同工离开后，留下的人更看重礼仪和秩序。' },
    ],
  },
  predictions: [
    {
      region: 'scotland',
      question: '1637 年查理一世要苏格兰使用英格兰式的祈祷书。苏格兰人会接受吗？',
      hint: '苏格兰教会是长老制，一向讨厌主教。',
      options: ['接受', '起来反抗'],
      answer: 1,
      explain: '传说在爱丁堡圣吉尔斯大教堂，卖菜妇人珍妮·格迪斯把凳子扔向念祈祷书的牧师。苏格兰人签署《民族圣约》，引发主教战争，也点燃了英国内战。',
    },
    {
      region: 'england',
      question: '内战打到 1649 年，结局如何？',
      hint: '议会军有一支纪律严明的“新模范军”，军中清教徒很多。',
      options: ['国王打败了议会', '议会处死了国王'],
      answer: 1,
      explain: '1649 年查理一世被斩首，英格兰短暂成为共和国，主教制一度废除；1660 年王政复辟。',
    },
  ],
  reveal: [
    '1620 年，一批分离派清教徒乘“五月花号”去了北美，新英格兰从此是公理会的天下。',
    '1642–1651 年英国内战，1649 年查理一世被斩首。1660 年王政复辟，1662 年统一法案把约两千名牧师逐出国教会。',
    '“不从国教者”从此成为一个固定的群体：长老会、公理会、浸信会、贵格会。',
    '1689 年《宽容法》允许他们合法聚会，但直到 19 世纪，他们仍不能在牛津、剑桥拿学位。',
  ],
  newBranches: ['nonconformist'],
  gossip: [
    { title: '颤抖的人', text: '贵格会创始人福克斯说人应在神的话语前颤抖，一位法官便嘲笑他们是“颤抖的人”，Quakers 这个名字就这么来了。', tag: 'gist' },
    { title: '取消圣诞节', text: '1640–1650 年代，清教徒主导的议会一度禁止庆祝圣诞节，理由是圣经里没有这个节日。', tag: 'gist' },
  ],
  mapEnd: {},
  focus: ['london', 'canterbury', 'edinburgh'],
};
