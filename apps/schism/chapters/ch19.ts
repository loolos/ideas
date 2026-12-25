import { tx } from '../../../shared/i18n';
import type { Chapter } from '../types';
import { col } from './util';

export const ch19: Chapter = {
  id: 'puritans',
  no: 19,
  vol: 5,
  kind: 'split',
  title: tx('清教徒与不从国教者', 'Puritans and Nonconformists'),
  years: tx('1570–1689 年', '1570–1689'),
  place: tx('伦敦、坎特伯雷、爱丁堡', 'London, Canterbury, Edinburgh'),
  intro: [
    tx('伊丽莎白的“中间路线”两头不讨好。一批人觉得国教会改得太少，还留着主教、法衣、跪领圣餐这些“天主教的残余”，要把教会“洁净”，人称清教徒。', 'Elizabeth’s “middle way” pleased neither side. Some felt too much “popery” was left: bishops, vestments, kneeling at communion. They wanted to purify the church, and were called Puritans.'),
    tx('接下来的一百年，宗教吵到了战场上，一位国王掉了脑袋。', 'Over the next hundred years the quarrel reached the battlefield, and a king lost his head.'),
  ],
  background: [
    { title: tx('日内瓦圣经', 'The Geneva Bible'), text: tx('玛丽一世时流亡日内瓦的英格兰人带回了《日内瓦圣经》，页边注满是加尔文主义，詹姆斯一世很讨厌，于是另组人马译了钦定本。', 'English exiles under Mary I brought the Geneva Bible home, its margins full of Calvinist notes. James I hated it, and had the Authorised Version made instead.'), tag: 'gist' },
    { title: tx('大陆的战争', 'War on the continent'), text: tx('同一时期，欧洲大陆打了三十年战争（1618–1648），德意志一些地区人口减少了三分之一以上。', 'At the same time the Thirty Years War (1618–1648) raged in Europe. Parts of Germany lost over a third of their people.'), tag: 'gist' },
  ],
  sides: [
    { id: 'puritan', name: tx('清教徒与不从国教者', 'Puritans and Nonconformists'), who: tx('长老派、独立派（公理会）、浸信会', 'Presbyterians, Independents (Congregationalists), Baptists'), color: col('nonconformist') },
    { id: 'church', name: tx('国教会', 'The national church'), who: tx('国王詹姆斯一世、查理一世，劳德大主教', 'James I, Charles I, Archbishop Laud'), color: col('anglican') },
  ],
  speeches: [
    { name: tx('卡特赖特', 'Cartwright'), title: tx('剑桥神学教授', 'Professor of divinity at Cambridge'), city: 'cambridge', side: 'puritan', text: tx('教会应当照新约的样式由长老治理。主教制，圣经里找不到。', 'The church should be governed by elders, as in the New Testament. Bishops of this kind are not found in scripture.'), plain: tx('教会应该由信徒选出的长老一起管，像新约里那样；主教这一级，圣经里没有。', 'Elders chosen by believers should run the church together, as in the New Testament. The rank of bishop isn’t in the Bible.'), tag: 'gist' },
    { name: tx('詹姆斯一世', 'James I'), title: tx('英格兰国王', 'King of England'), city: 'london', side: 'church', text: tx('没有主教，就没有国王！（1604 年汉普顿宫会议）', 'No bishop, no king! (Hampton Court Conference, 1604)'), plain: tx('主教听国王的，国王靠主教撑腰。废了主教，下一个就轮到国王。', 'Bishops obey the king, and the king leans on the bishops. Abolish bishops, and the king is next.'), tag: 'quote' },
    { name: tx('劳德', 'Laud'), title: tx('坎特伯雷大主教', 'Archbishop of Canterbury'), city: 'canterbury', side: 'church', text: tx('祭坛要移回东墙、围上栏杆，神父要穿法衣。敬拜要有“圣洁之美”。', 'Move the altar back to the east wall and put rails round it. Priests shall wear vestments. Worship needs the “beauty of holiness”.'), plain: tx('教堂要布置得庄重讲究：祭坛摆回东头围起来，神父穿法衣。', 'Churches should be dignified: the altar railed off at the east end, the priest in robes.'), tag: 'gist' },
    {
      name: tx('克伦威尔', 'Cromwell'),
      title: tx('议会军将领', 'General of Parliament’s army'),
      city: 'westminster',
      side: 'puritan',
      text: tx('我以基督的心肠恳求你们，想一想你们也可能是错的。（1650 年致苏格兰教会）', 'I beseech you, in the bowels of Christ, think it possible you may be mistaken. (To the Church of Scotland, 1650)'),
      tag: 'quote',
    },
    { name: tx('巴克斯特', 'Baxter'), title: tx('不从国教的牧师', 'Nonconformist minister'), city: 'london', side: 'puritan', text: tx('1662 年圣巴多罗买日，我们约两千名不肯接受新《公祷书》的牧师，被一起逐出了教会。', 'On St Bartholomew’s Day 1662 some two thousand of us ministers who would not accept the new Prayer Book were driven from the church together.'), tag: 'gist' },
    { name: tx('班扬', 'Bunyan'), title: tx('补锅匠、讲道者', 'Tinker and preacher'), city: 'bedford', side: 'puritan', text: tx('因为无照讲道，他在贝德福德坐了十二年牢，在狱中构思了《天路历程》。', 'For preaching without a licence he spent twelve years in Bedford gaol. There he conceived The Pilgrim’s Progress.'), tag: 'gist' },
  ],
  claims: [
    { text: tx('教会应当由长老治理，主教制圣经里没有。', 'Elders should govern the church. Bishops are not in the Bible.'), side: 'puritan', why: tx('长老派的核心主张，在苏格兰实现了。', 'The core Presbyterian claim, made real in Scotland.') },
    { text: tx('没有主教，就没有国王。', 'No bishop, no king.'), side: 'church', why: tx('詹姆斯一世明白：主教制和君主制互相撑腰。', 'James I understood that bishops and monarchy propped each other up.') },
    { text: tx('法衣、跪领圣餐、婚戒都是天主教的残余，要除掉。', 'Vestments, kneeling at communion and wedding rings are remains of popery and must go.'), plain: tx('牧师的法衣、跪着领圣餐、结婚戴戒指，都是天主教留下的，该去掉。', 'Priests’ robes, kneeling for communion and rings at weddings are all left over from Rome. Away with them.'), side: 'puritan', why: tx('清教徒“洁净”教会的具体清单。', 'The Puritans’ actual list for “purifying” the church.') },
    { text: tx('祭坛要围上栏杆，敬拜要有圣洁之美。', 'Put rails round the altar. Worship needs the beauty of holiness.'), plain: tx('教堂要布置得庄重，礼拜要讲究。', 'Churches should look dignified, and services be done with care.'), side: 'church', why: tx('劳德的改革被清教徒看作偷偷回到罗马。', 'To Puritans, Laud’s reforms were a secret way back to Rome.') },
    { text: tx('每个会众自己管理自己，不受上级管辖。', 'Each congregation governs itself, under no higher authority.'), side: 'puritan', why: tx('独立派、公理会的立场，克伦威尔的军队里很流行。', 'The view of the Independents or Congregationalists, popular in Cromwell’s army.') },
    { text: tx('全国人都应当用同一本《公祷书》。', 'The whole nation should use one Book of Common Prayer.'), side: 'church', why: tx('1662 年统一法案的要求。', 'Required by the Act of Uniformity of 1662.') },
  ],
  vote: {
    question: tx('1662 年，统一法案要求所有牧师接受《公祷书》。你呢？', 'In 1662 the Act of Uniformity demands that all ministers accept the Prayer Book. And you?'),
    history: tx('约两千名牧师离开了国教会，多数人留下。', 'About two thousand ministers left the national church. Most stayed.'),
    options: [
      { label: tx('离开国教会，做不从国教者', 'Leave, and become a Nonconformist'), branch: 'nonconformist', fate: tx('你成了不从国教者：不能进牛津剑桥、不能当官，有时还要坐牢。1689 年宽容法案之后，你总算能在自己的礼拜堂里公开敬拜。', 'You became a Nonconformist: no Oxford or Cambridge, no public office, sometimes prison. After the Toleration Act of 1689 you could at last worship openly in your own chapel.') },
      { label: tx('留在国教会', 'Stay in the national church'), branch: 'anglican', fate: tx('你留在国教会，用统一的《公祷书》。约两千位同工离开后，留下的人更看重礼仪和秩序。', 'You stayed, with the one Prayer Book. After some two thousand colleagues had gone, those who remained cared even more for liturgy and order.') },
    ],
  },
  predictions: [
    {
      region: 'scotland',
      question: tx('1637 年查理一世要苏格兰使用英格兰式的祈祷书。苏格兰人会接受吗？', 'In 1637 Charles I wants Scotland to use an English-style prayer book. Will the Scots accept it?'),
      hint: tx('苏格兰教会是长老制，一向讨厌主教。', 'The Scottish church was run by elders, and had never liked bishops.'),
      options: [tx('接受', 'They accept'), tx('起来反抗', 'They rebel')],
      answer: 1,
      explain: tx('传说在爱丁堡圣吉尔斯大教堂，卖菜妇人珍妮·格迪斯把凳子扔向念祈祷书的牧师。苏格兰人签署《民族圣约》，引发主教战争，也点燃了英国内战。', 'Legend says that Jenny Geddes, a market woman, threw her stool at the minister who read from it in St Giles’, Edinburgh. The Scots signed the National Covenant. The Bishops’ Wars followed, and helped to spark the English Civil War.'),
    },
    {
      region: 'england',
      question: tx('内战打到 1649 年，结局如何？', 'The civil war goes on until 1649. How does it end?'),
      hint: tx('议会军有一支纪律严明的“新模范军”，军中清教徒很多。', 'Parliament had a disciplined “New Model Army” with many Puritans in it.'),
      options: [tx('国王打败了议会', 'The king defeats Parliament'), tx('议会处死了国王', 'Parliament executes the king')],
      answer: 1,
      explain: tx('1649 年查理一世被斩首，英格兰短暂成为共和国，主教制一度废除；1660 年王政复辟。', 'Charles I was beheaded in 1649. For a short time England was a republic, and bishops were abolished. In 1660 the monarchy returned.'),
    },
  ],
  reveal: [
    tx('1620 年，一批分离派清教徒乘“五月花号”去了北美，新英格兰从此是公理会的天下。', 'In 1620 a group of separatists sailed to America in the Mayflower. New England became the land of the Congregationalists.'),
    tx('1642–1651 年英国内战，1649 年查理一世被斩首。1660 年王政复辟，1662 年统一法案把约两千名牧师逐出国教会。', 'Civil war was fought from 1642 to 1651, and Charles I was beheaded in 1649. The monarchy returned in 1660, and in 1662 the Act of Uniformity drove about two thousand ministers out of the church.'),
    tx('“不从国教者”从此成为一个固定的群体：长老会、公理会、浸信会、贵格会。', 'From then on the Nonconformists were a lasting group: Presbyterians, Congregationalists, Baptists and Quakers.'),
    tx('1689 年《宽容法》允许他们合法聚会，但直到 19 世纪，他们仍不能在牛津、剑桥拿学位。', 'The Toleration Act of 1689 let them meet legally. But until the 19th century they could not take degrees at Oxford or Cambridge.'),
  ],
  newBranches: ['nonconformist'],
  gossip: [
    { title: tx('颤抖的人', 'Those who tremble'), text: tx('贵格会创始人福克斯说人应在神的话语前颤抖，一位法官便嘲笑他们是“颤抖的人”，Quakers 这个名字就这么来了。', 'George Fox, founder of the Quakers, said people should tremble at the word of God. A judge mocked them as “quakers”, and the name stuck.'), tag: 'gist' },
    { title: tx('取消圣诞节', 'Christmas cancelled'), text: tx('1640–1650 年代，清教徒主导的议会一度禁止庆祝圣诞节，理由是圣经里没有这个节日。', 'In the 1640s and 1650s the Puritan Parliament banned Christmas for a time, because the feast is not in the Bible.'), tag: 'gist' },
  ],
  mapEnd: {},
  focus: ['london', 'canterbury', 'edinburgh'],
};
