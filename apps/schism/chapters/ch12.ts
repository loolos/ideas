import { tx } from '../../../shared/i18n';
import type { Chapter } from '../types';
import { col } from './util';

export const ch12: Chapter = {
  id: 'hus',
  no: 12,
  vol: 3,
  kind: 'split',
  title: tx('威克利夫与胡斯', 'Wycliffe and Hus'),
  years: tx('1378–1457 年', '1378–1457'),
  place: tx('牛津、布拉格、康斯坦茨', 'Oxford, Prague, Constance'),
  intro: [
    tx('两个教宗互相绝罚的年头，谁还信教宗？牛津的神学家威克利夫说：最高的权威不是教宗，是圣经。', 'While two popes excommunicated each other, who still trusted a pope? The Oxford theologian Wycliffe said the highest authority was not the pope but the Bible.'),
    tx('他的书顺着一桩王室婚姻传到了布拉格，点燃了一位捷克讲道者。一百年后，路德会说自己也是他的学生。', 'Through a royal marriage his books reached Prague and set a Czech preacher on fire. A hundred years later Luther would call himself his pupil too.'),
  ],
  background: [
    { title: tx('一桩婚姻', 'A marriage'), text: tx('1382 年英王理查二世娶了波希米亚的安妮，两国学生往来，威克利夫的书就这样到了布拉格。', 'In 1382 Richard II of England married Anne of Bohemia. Students travelled between the countries, and Wycliffe’s books came to Prague.'), tag: 'gist' },
    { title: tx('布拉格大学', 'Prague’s university'), text: tx('1409 年库特纳霍拉法令让捷克人在查理大学里占多数，德意志师生大批出走，大学成了胡斯派的基地。', 'In 1409 the Decree of Kutná Hora gave Czechs the majority of votes. German teachers and students left in crowds, and the university became a Hussite base.'), tag: 'gist' },
  ],
  sides: [
    { id: 'hus', name: tx('威克利夫与胡斯', 'Wycliffe and Hus'), who: tx('牛津的威克利夫，布拉格的扬·胡斯', 'Wycliffe in Oxford, Jan Hus in Prague'), color: col('hussite') },
    { id: 'council', name: tx('公会议与教廷', 'The council and the papal court'), who: tx('康斯坦茨公会议、皇帝西吉斯蒙德', 'The Council of Constance, the emperor Sigismund'), color: col('trunk') },
  ],
  speeches: [
    { name: tx('威克利夫', 'Wycliffe'), title: tx('牛津神学家', 'Oxford theologian'), city: 'oxford', side: 'hus', text: tx('圣经是唯一的最高权威。真教会是蒙神拣选的人的全体，不是教宗和他的枢机。', 'The Bible alone is the highest authority. The true church is all those chosen by God, not the pope and his cardinals.'), plain: tx('一切以圣经为准。真正的教会是神选中的那些人，不等于教宗和他手下这套机构。', 'The Bible decides everything. The real church is the people God has chosen, not the pope and his machine.'), tag: 'gist' },
    { name: tx('威克利夫', 'Wycliffe'), title: tx('牛津神学家', 'Oxford theologian'), city: 'oxford', side: 'hus', text: tx('祝圣以后，饼仍然是饼。说饼的本质变成了基督的身体，圣经里找不到。', 'After consecration the bread is still bread. That its substance turns into Christ’s body is nowhere in the Bible.'), plain: tx('弥撒里的面包祝圣以后还是面包，不会真的变成耶稣的肉；那套“变质说”圣经里找不到。', 'The bread of the mass stays bread and does not really become the flesh of Jesus. “Transubstantiation” isn’t in the Bible.'), tag: 'gist' },
    {
      name: tx('胡斯', 'Hus'),
      title: tx('布拉格伯利恒小堂讲道者', 'Preacher at Bethlehem Chapel, Prague'),
      city: 'prague',
      side: 'hus',
      text: tx('寻求真理，聆听真理，学习真理，热爱真理，说出真理，持守真理，至死捍卫真理。', 'Seek the truth, hear the truth, learn the truth, love the truth, speak the truth, hold the truth, defend the truth until death.'),
      tag: 'quote',
    },
    { name: tx('西吉斯蒙德', 'Sigismund'), title: tx('德意志国王', 'King of Germany'), city: 'constance', side: 'council', text: tx('我给胡斯的安全通行证，保证他平安到会，不保证他不受审判。', 'I gave Hus safe conduct to reach the council, not to escape judgement.'), plain: tx('皇帝答应保胡斯平安到会，结果胡斯被抓、被烧。皇帝辩称：我只保证路上安全。', 'The emperor promised Hus a safe journey, but he was arrested and burned. I only guaranteed the road, he said.'), tag: 'gist' },
    {
      name: tx('胡斯', 'Hus'),
      title: tx('在火刑柱前', 'At the stake'),
      city: 'constance',
      side: 'hus',
      text: tx('今天你们烧死一只鹅（“胡斯”在捷克语里就是鹅），一百年后会来一只你们烧不死的天鹅。', 'Today you burn a goose (“Hus” means goose in Czech). In a hundred years a swan will come that you cannot burn.'),
      tag: 'legend',
    },
  ],
  claims: [
    { text: tx('平信徒领圣餐也应该领圣杯里的酒。', 'Lay people should receive the cup at communion too.'), plain: tx('普通信徒领圣餐也该喝那杯酒（当时只有神父喝）。', 'Ordinary believers should also drink the wine at communion (then only priests did).'), side: 'hus', why: tx('“饼酒同领”成了胡斯派的标志，圣杯画在他们的旗帜上。', 'Communion “in both kinds” became the Hussites’ mark, and they painted the chalice on their banners.') },
    { text: tx('圣经要译成英语、捷克语。', 'Put the Bible into English and Czech.'), side: 'hus', why: tx('威克利夫的追随者译出了第一部完整的英文圣经。', 'Wycliffe’s followers made the first complete English Bible.') },
    { text: tx('犯了大罪的神父和教宗，就失去了权柄。', 'Priests and popes in mortal sin lose their authority.'), plain: tx('神父、教宗自己犯了大罪，就没资格管人了。', 'A priest or pope who has gravely sinned has no right to rule others.'), side: 'hus', why: tx('这是公会议定他们为异端的重要条目。', 'An important point in the council’s verdict of heresy.') },
    { text: tx('赎罪券可以减免炼狱里的罪罚。', 'Indulgences can shorten punishment in purgatory.'), plain: tx('花钱买赎罪券，死后在炼狱里能少受些罪。', 'If you pay for an indulgence, you will suffer less in purgatory.'), side: 'council', why: tx('1412 年布拉格出售赎罪券为教宗的战争筹款，胡斯公开反对。', 'In 1412 indulgences were sold in Prague to pay for the pope’s war, and Hus spoke out against it.') },
    { text: tx('教会就是以教宗为首的有形教会。', 'The church is the visible church, with the pope as its head.'), side: 'council', why: tx('公会议虽然刚宣布自己高于教宗，但对胡斯的教会观同样不能接受。', 'The council had just put itself above the pope, but it could not accept Hus’ view of the church either.') },
    { text: tx('对异端，安全通行证可以不算数。', 'A safe conduct need not be kept for a heretic.'), plain: tx('对付异端，皇帝的保证可以不算数。', 'With heretics, the emperor’s promise doesn’t have to count.'), side: 'council', why: tx('会议的辩解：通行证保护的是旅途，不是异端思想。', 'The council’s defence: the letter protected the journey, not the heresy.') },
  ],
  vote: {
    question: tx('1415 年 7 月 6 日胡斯被烧死，波希米亚愤怒了。你站在哪边？', 'On 6 July 1415 Hus was burned, and Bohemia is furious. Where do you stand?'),
    history: tx('波希米亚多数人站在胡斯派一边，帝国其他地方服从公会议。', 'Most of Bohemia sided with the Hussites. The rest of the empire obeyed the council.'),
    options: [
      { label: tx('与胡斯派同在，饼酒同领', 'With the Hussites: bread and wine for all'), branch: 'hussite', fate: tx('你成了胡斯派。教宗前后五次派十字军来打，都被杰士卡的战车阵打退。1436 年你们争取到了饼酒同领的权利。', 'You became a Hussite. The pope sent five crusades, and Žižka’s war wagons and his heirs beat them all. In 1436 you won the right to bread and wine.') },
      { label: tx('服从公会议', 'Obey the council'), branch: 'trunk', fate: tx('你服从了公会议。可你在波希米亚的大多数邻居都站到了胡斯一边，接下来二十年战火不断。', 'You obeyed the council. But most of your neighbours in Bohemia sided with Hus, and the next twenty years were full of war.') },
    ],
  },
  predictions: [
    {
      region: 'bohemia',
      question: tx('胡斯死后，波希米亚会被十字军压服吗？', 'Will crusaders subdue Bohemia after Hus’ death?'),
      hint: tx('胡斯派有一位独眼将军杰士卡，善用农民的大车结阵。', 'The Hussites have a one-eyed general, Žižka, who makes forts of farm wagons.'),
      options: [tx('会，很快投降', 'Yes, it soon surrenders'), tx('不会，胡斯派连续打败十字军', 'No, the Hussites beat crusade after crusade')],
      answer: 1,
      explain: tx('1420–1431 年教宗发动五次十字军讨伐胡斯派，全被打败。', 'Between 1420 and 1431 five crusades were sent against the Hussites. All were defeated.'),
    },
    {
      region: 'england',
      question: tx('威克利夫的追随者“罗拉德派”在英格兰会怎样？', 'What will become of Wycliffe’s followers in England, the Lollards?'),
      hint: tx('1381 年英格兰刚发生过一场大规模农民起义，贵族很紧张。', 'In 1381 England had seen a great peasants’ revolt, and the nobles were nervous.'),
      options: [tx('成为主流', 'They become the mainstream'), tx('被压到地下', 'They are driven underground')],
      answer: 1,
      explain: tx('1401 年英格兰通过《烧死异端法》，罗拉德派转入地下，但他们的英文圣经手抄本一直流传到宗教改革。', 'In 1401 England passed a law for burning heretics. The Lollards went underground, but their handwritten English Bibles circulated until the Reformation.'),
    },
  ],
  reveal: [
    tx('威克利夫 1384 年死于中风，没有受审。1415 年康斯坦茨会议判他为异端，1428 年遗骨被挖出焚烧，骨灰撒进斯威夫特河。', 'Wycliffe died of a stroke in 1384 and was never tried. Constance declared him a heretic in 1415. In 1428 his bones were dug up and burned, and the ashes thrown into the River Swift.'),
    tx('胡斯带着安全通行证赴会，1415 年 7 月 6 日仍被烧死。四百多位波希米亚和摩拉维亚贵族联名抗议。', 'Hus came with a safe conduct, and was burned on 6 July 1415 all the same. Over four hundred nobles of Bohemia and Moravia signed a protest.'),
    tx('1419 年布拉格“掷出窗外”事件后胡斯战争爆发。1436 年巴塞尔协定允许波希米亚饼酒同领，这是第一个被罗马正式容许的“异色”地区。', 'The Hussite Wars broke out after the Defenestration of Prague in 1419. In 1436 the Compacts of Basel allowed Bohemia bread and wine: the first region with its own way that Rome formally tolerated.'),
    tx('1457 年，胡斯派中的一支成立合一弟兄会，后来演变为摩拉维亚弟兄会。1520 年路德写道：“我们都是胡斯派，只是自己不知道。”', 'In 1457 one Hussite group founded the Unity of the Brethren, later the Moravian Church. In 1520 Luther wrote: “We are all Hussites without knowing it.”'),
  ],
  newBranches: ['hussite'],
  gossip: [
    { title: tx('布拉格的窗户', 'The windows of Prague'), text: tx('布拉格有“掷出窗外”的传统：1419 年胡斯派把市议员从窗户扔下去；1618 年又扔了一次，引发三十年战争。', 'Prague has a habit of throwing people out of windows. Hussites threw out town councillors in 1419, and another throw in 1618 set off the Thirty Years War.'), tag: 'gist' },
    { title: tx('杰士卡的鼓', 'Žižka’s drum'), text: tx('传说杰士卡临死前要人用他的皮做一面鼓，继续带领胡斯派作战。', 'Legend says the dying Žižka asked for a drum to be made from his skin, to lead the Hussites into battle.'), tag: 'legend' },
  ],
  mapEnd: { bohemia: 'hussite' },
  focus: ['oxford', 'prague', 'constance'],
};
