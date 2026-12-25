import { tx } from '../../../shared/i18n';
import type { Chapter } from '../types';
import { col } from './util';

export const ch17: Chapter = {
  id: 'trent',
  no: 17,
  vol: 4,
  kind: 'movement',
  title: tx('耶稣会与特利腾会议', 'Jesuits and the Council of Trent'),
  years: tx('1540–1620 年', '1540–1620'),
  place: tx('罗马、特利腾、果阿', 'Rome, Trent, Goa'),
  intro: [
    tx('罗马不是只会挨打。一位受伤的西班牙军官、一场开了十八年的公会议，让天主教重新站稳了脚。', 'Rome did not only take blows. A wounded Spanish officer and a council spread over eighteen years put the Catholic Church back on its feet.'),
    tx('这一章没有分枝，是天主教主干上的一圈年轮。它也划清了天主教和新教之间的界线。', 'There is no new branch here, but a ring in the Catholic trunk. It also drew the line between Catholic and Protestant.'),
  ],
  background: [
    { title: tx('一颗炮弹', 'A cannonball'), text: tx('罗耀拉本是军官，1521 年在潘普洛纳被炮弹打伤腿。养伤时无书可读，只能读圣人传记，从此转变。', 'Loyola was an officer. In 1521 at Pamplona a cannonball smashed his leg. In bed he had nothing to read but lives of Christ and the saints, and they changed him.'), tag: 'gist' },
    { title: tx('新世界', 'The New World'), text: tx('同一时代，西班牙和葡萄牙的船到了美洲、印度和东亚。新教在欧洲夺走的人口，传教士在海外找补。', 'At the same time Spanish and Portuguese ships reached the Americas, India and East Asia. What Rome lost in Europe, missionaries tried to win back overseas.'), tag: 'gist' },
  ],
  sides: [
    { id: 'trent', name: tx('特利腾会议', 'Council of Trent'), who: tx('罗耀拉、沙勿略、改革派主教博罗梅奥', 'Loyola, Xavier, the reforming bishop Borromeo'), color: col('trunk') },
    { id: 'protestant', name: tx('新教各派', 'Protestants'), who: tx('路德宗、改革宗的神学家', 'Lutheran and Reformed theologians'), color: col('lutheran') },
  ],
  speeches: [
    { name: tx('罗耀拉', 'Loyola'), title: tx('耶稣会创立者', 'Founder of the Jesuits'), city: 'rome', side: 'trent', text: tx('我所看见的白，若教会判定它是黑，我就相信它是黑的。（《神操》）', 'What seems to me white, I will believe black if the church so defines. (Spiritual Exercises)'), plain: tx('我自己的眼睛和判断，比不上教会的判断。教会说是什么，我就信什么。', 'My own eyes and judgement count less than the church’s. What the church says, I believe.'), tag: 'quote' },
    { name: tx('沙勿略', 'Xavier'), title: tx('耶稣会传教士', 'Jesuit missionary'), city: 'rome', side: 'trent', text: tx('从果阿写信回欧洲：告诉大学里的学者们，他们的学问应该用在这里。', 'He wrote home from Goa: tell the scholars in the universities that their learning is needed here.'), plain: tx('欧洲的学者别光在大学里做学问，来亚洲传教才是用武之地。', 'Europe’s scholars shouldn’t just sit in their universities. Asia is where they are needed.'), tag: 'gist' },
    {
      name: tx('特利腾会议', 'Council of Trent'),
      title: tx('第六次会议，1547 年', 'Sixth session, 1547'),
      city: 'trent',
      side: 'trent',
      text: tx('若有人说，罪人单凭信心称义……让他受绝罚。', 'If anyone says that the sinner is justified by faith alone… let him be anathema.'), plain: tx('谁说罪人光靠信就能得救，就开除他的教籍。', 'Whoever says that faith alone saves a sinner is shut out of the church.'),
      tag: 'quote',
    },
    { name: tx('加尔文', 'Calvin'), title: tx('日内瓦牧师', 'Pastor in Geneva'), city: 'geneva', side: 'protestant', text: tx('他写了一本《特利腾会议决议及解毒剂》，逐条反驳。', 'He wrote the “Acts of the Council of Trent, with the Antidote”, answering it point by point.'), plain: tx('加尔文把会议决议当“毒药”，写书逐条反驳，自称“解药”。', 'Calvin treated the council’s decrees as poison, and called his replies the antidote.'), tag: 'gist' },
    { name: tx('博罗梅奥', 'Borromeo'), title: tx('米兰大主教', 'Archbishop of Milan'), city: 'trent', side: 'trent', text: tx('主教必须住在自己的教区；每个教区都要办神学院，好好培养神父。', 'Bishops must live in their dioceses, and every diocese needs a seminary to train priests well.'), tag: 'gist' },
  ],
  claims: [
    { text: tx('称义需要信心与善功配合，人也可能拒绝恩典。', 'Justification needs faith and works together, and a person can refuse grace.'), plain: tx('得救要信，也要行善；人也可能拒绝神的恩典。', 'To be saved you must believe and do good. And people can say no to God’s grace.'), side: 'trent', why: tx('特利腾第六次会议《称义法令》。', 'Trent, sixth session, Decree on Justification.') },
    { text: tx('唯独信心称义。', 'Justified by faith alone.'), side: 'protestant', why: tx('路德宗和改革宗共同的立场。', 'The shared position of Lutherans and Reformed.') },
    { text: tx('圣事有七件。', 'There are seven sacraments.'), plain: tx('洗礼、坚振、圣餐、告解、终傅、圣秩、婚配，一共七件圣礼。', 'Baptism, confirmation, communion, confession, last anointing, ordination and marriage: seven in all.'), side: 'trent', why: tx('洗礼、坚振、圣体、告解、终傅、圣秩、婚配。', 'Baptism, confirmation, Eucharist, penance, anointing, holy orders and matrimony.') },
    { text: tx('圣事只有两件：洗礼与圣餐。', 'There are only two sacraments, baptism and communion.'), side: 'protestant', why: tx('新教认为只有基督亲自设立的才算圣事。', 'For Protestants only those founded by Christ himself count.') },
    { text: tx('圣经与圣传同受尊崇，拉丁通俗译本是权威文本。', 'Scripture and tradition are honoured alike, and the Latin Vulgate is the authentic text.'), plain: tx('圣经和教会传下来的传统一样有权威；官方圣经是那本拉丁文译本。', 'The church’s tradition has the same authority as the Bible. The official Bible is the Latin translation.'), side: 'trent', why: tx('特利腾第四次会议。', 'Trent, fourth session.') },
    { text: tx('每个教区要办神学院，主教必须驻在教区。', 'Every diocese needs a seminary, and bishops must live there.'), side: 'trent', why: tx('会议的纪律改革，很多正是新教批评过的弊病。', 'The council’s practical reforms. They dealt with many abuses that Protestants had criticised.') },
  ],
  vote: {
    question: tx('特利腾会议结束了。你觉得罗马改得够不够？', 'The Council of Trent is over. Has Rome changed enough?'),
    history: tx('天主教会照着特利腾的决定走了三百多年。', 'The Catholic Church followed the decisions of Trent for more than three hundred years.'),
    options: [
      { label: tx('够了：这是真正的改革', 'Enough: this is real reform'), branch: 'trunk', fate: tx('你觉得特利腾改得够了。天主教会接下来办神学院、派传教士去美洲和亚洲，这套体制一直用到 1960 年代的梵二会议。', 'You thought it was enough. The Catholic Church built seminaries and sent missionaries to the Americas and Asia. This system lasted until the Second Vatican Council in the 1960s.') },
      { label: tx('不够：根本问题没改，但我还是留下', 'Not enough: the root is untouched, but I stay'), branch: 'trunk', fate: tx('你觉得没改到根上，但还是留下了。后来的詹森派和梵二会议的改革者，在某种程度上和你想的一样。', 'You thought the root was untouched, but stayed. The Jansenists, and the reformers of the Second Vatican Council, felt to some degree the same.') },
    ],
  },
  predictions: [
    {
      region: 'poland',
      question: tx('16 世纪中叶，许多波兰贵族改信了加尔文宗。波兰会成为新教国家吗？', 'In the mid-16th century many Polish nobles became Calvinists. Will Poland turn Protestant?'),
      hint: tx('耶稣会在波兰办了许多学校，贵族子弟都去读。', 'The Jesuits ran many schools in Poland, and nobles sent their sons there.'),
      options: [tx('会', 'Yes'), tx('不会，重新以天主教为主', 'No, it becomes mainly Catholic again')],
      answer: 1,
      explain: tx('波兰以宗教宽容闻名（1573 年华沙联盟），但在耶稣会和国王推动下，到 17 世纪重新成为天主教国家。', 'Poland was famous for toleration (the Warsaw Confederation of 1573). But with Jesuits and kings at work it was a Catholic country again by the 17th century.'),
    },
    {
      region: 'bohemia',
      question: tx('胡斯派的波希米亚呢？', 'And Hussite Bohemia?'),
      hint: tx('1618 年布拉格又发生了一次“掷出窗外”，三十年战争开始。', 'In 1618 people were thrown out of a window in Prague once more, and the Thirty Years War began.'),
      options: [tx('一直是新教', 'It stays Protestant'), tx('被强制改回天主教', 'It is made Catholic by force')],
      answer: 1,
      explain: tx('1620 年白山战役后，哈布斯堡在波希米亚强制天主教化，新教贵族流亡。合一弟兄会的夸美纽斯就是其中之一。', 'After the battle of White Mountain in 1620 the Habsburgs forced Bohemia back to Catholicism, and Protestant nobles went into exile. So did Comenius of the Unity of the Brethren.'),
    },
  ],
  reveal: [
    tx('1540 年教宗批准耶稣会。罗耀拉 1556 年去世时已有上千名会士，他们的学校遍布欧洲，笛卡尔就是耶稣会学校的学生。', 'The pope approved the Jesuits in 1540. When Loyola died in 1556 there were about a thousand. Their schools covered Europe; Descartes went to one.'),
    tx('特利腾会议断断续续开了 18 年（1545–1563）：教义上逐条回应新教，纪律上整顿神职。1570 年颁布统一的《罗马弥撒经书》，这种“特利腾弥撒”沿用了 400 年。', 'The Council of Trent met on and off for 18 years (1545–1563). It answered the Protestants point by point and put the clergy in order. The Roman Missal of 1570 gave one form of mass, used for 400 years.'),
    tx('天主教在波兰、南德、奥地利、波希米亚、匈牙利大部分地区重新占了上风。', 'Catholicism regained the upper hand in Poland, southern Germany, Austria, Bohemia and much of Hungary.'),
  ],
  newBranches: [],
  gossip: [
    { title: tx('禁书目录', 'The Index of forbidden books'), text: tx('1559 年教廷颁布《禁书目录》，几经修订，直到 1966 年才废止。', 'Rome issued the Index in 1559, revised it several times, and abolished it only in 1966.'), tag: 'gist' },
    { title: tx('耶稣会教宗', 'A Jesuit pope'), text: tx('耶稣会士对教宗额外宣誓服从，但会规不鼓励会士当主教。第一位耶稣会士教宗方济各 2013 年才出现。', 'Jesuits take a special vow of obedience to the pope, but their rule discourages them from becoming bishops. The first Jesuit pope, Francis, came only in 2013.'), tag: 'gist' },
  ],
  mapEnd: { bohemia: 'trunk' },
  focus: ['rome', 'trent', 'geneva'],
};
