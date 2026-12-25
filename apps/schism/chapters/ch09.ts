import { tx } from '../../../shared/i18n';
import type { Chapter } from '../types';

export const ch09: Chapter = {
  id: 'crusades',
  no: 9,
  vol: 2,
  kind: 'movement',
  title: tx('十字军与骑士团', 'Crusades and military orders'),
  years: tx('1095–1312 年', '1095–1312'),
  place: tx('克莱蒙、耶路撒冷、阿卡、巴黎、维埃纳', 'Clermont, Jerusalem, Acre, Paris, Vienne'),
  intro: [
    tx('1095 年，教宗在法国克莱蒙号召西方骑士东征。两百年里，一种前所未有的人出现了：发了修道誓愿、却拿着剑的武装修士。', 'In 1095 at Clermont in France the pope called the knights of the West to go east. In the next two centuries a new kind of man appeared: a monk under vows, with a sword.'),
    tx('圣殿、医院、条顿三大骑士团只听命于教宗，富可敌国。圣地丢了以后，它们还有存在的理由吗？', 'Templars, Hospitallers and Teutonic Knights obeyed only the pope, and grew very rich. Once the Holy Land was lost, was there still a reason for them?'),
  ],
  background: [
    { title: tx('求援', 'A call for help'), text: tx('1071 年塞尔柱突厥在曼齐刻尔特击败拜占庭。皇帝阿莱克修斯向西方求一些雇佣兵，等来的却是十字军。', 'In 1071 the Seljuk Turks beat Byzantium at Manzikert. The emperor Alexios asked the West for some mercenaries. What came was a crusade.'), tag: 'gist' },
    { title: tx('大赦', 'Indulgences'), text: tx('参加十字军的人被许诺免去罪罚。这套观念，正是后来路德反对的赎罪券的源头之一。', 'Crusaders were promised release from the penalties of sin. This idea is one of the roots of the indulgences that Luther later attacked.'), tag: 'gist' },
  ],
  sides: [
    { id: 'orders', name: tx('骑士团及其支持者', 'The orders and their friends'), who: tx('教宗乌尔班二世、克莱尔沃的伯尔纳铎、骑士团大团长们', 'Pope Urban II, Bernard of Clairvaux, the grand masters'), color: '#b22222' },
    { id: 'crown', name: tx('法王与批评者', 'The French king and the critics'), who: tx('法王腓力四世、王室法学家诺加雷', 'Philip IV of France and his lawyer Nogaret'), color: '#5d7fb8' },
  ],
  speeches: [
    { name: tx('乌尔班二世', 'Urban II'), title: tx('罗马教宗', 'Pope in Rome'), city: 'clermont', side: 'orders', text: tx('去援助东方的弟兄，从异教徒手里夺回圣墓！人群高呼：“神意如此！”', 'Go and help your brothers in the East. Take back the Holy Sepulchre from the unbelievers! The crowd shouted: “God wills it!”'), tag: 'gist' },
    {
      name: tx('伯尔纳铎', 'Bernard'),
      title: tx('克莱尔沃修院长', 'Abbot of Clairvaux'),
      city: 'clairvaux',
      side: 'orders',
      text: tx('基督的骑士杀人，不是杀人，而是除恶。为基督而死、为基督而杀，都没有罪。（《新骑士颂》）', 'When the knight of Christ kills, he kills not a man but evil. To die or to kill for Christ is no sin. (In Praise of the New Knighthood)'), plain: tx('为信仰打仗，杀的是“恶”，不是“人”，所以骑士杀敌不算犯罪。', 'In a war for the faith you kill “evil”, not “a person”, so a knight who kills commits no crime.'),
      tag: 'gist',
    },
    { name: tx('诺加雷', 'Nogaret'), title: tx('法王的掌玺大臣', 'Minister of the French king'), city: 'paris', side: 'crown', text: tx('圣殿骑士入会时唾弃十字架、否认基督、拜偶像。国王有责任清除这些异端。', 'When Templars join, they spit on the cross, deny Christ and worship an idol. The king must root out these heretics.'), plain: tx('法王的大臣指控圣殿骑士入会仪式亵渎神明，说国王必须出手清理。', 'The king’s minister says their secret rites are blasphemy, and that the king has to act.'), tag: 'gist' },
    { name: tx('克雷芒五世', 'Clement V'), title: tx('罗马教宗', 'Pope in Rome'), city: 'vienne', side: '-', text: tx('不是以判决定他们的罪，而是为了教会的益处，以宗座的权力撤销此会。（1312 年）', 'Not by a verdict of guilt, but for the good of the church and by apostolic authority, we abolish this order. (1312)'), plain: tx('教宗没判他们有罪，只是说：为了教会好，干脆把这个骑士团解散。', 'The pope doesn’t find them guilty. He simply says that dissolving the order is best for the church.'), tag: 'gist' },
    { name: tx('莫莱', 'Molay'), title: tx('圣殿骑士团最后一任大团长', 'Last grand master of the Templars'), city: 'paris', side: 'orders', text: tx('1314 年火刑柱上：神知道是谁错了。不幸很快会落到那些冤枉我们的人头上。', 'At the stake in 1314: God knows who is in the wrong. Misfortune will soon fall on those who condemned us unjustly.'), tag: 'legend' },
  ],
  claims: [
    { text: tx('修士也可以拿剑，保护朝圣者是圣洁的事。', 'A monk may bear a sword. To protect pilgrims is holy.'), side: 'orders', why: tx('伯尔纳铎为圣殿骑士团写的《新骑士颂》就是这个论证。', 'Bernard argued this for the Templars in his “Praise of the New Knighthood”.') },
    { text: tx('骑士团只对教宗负责，不向国王交税。', 'The orders answer only to the pope and pay no tax to kings.'), side: 'orders', why: tx('教宗给骑士团的特权，也正是国王们眼红的地方。', 'The pope gave them this privilege, and kings envied it.') },
    { text: tx('骑士团太富、太骄傲，成了国中之国。', 'The orders are too rich and too proud, a state within the state.'), side: 'crown', why: tx('圣殿骑士团在欧洲各地有庄园、城堡，还替国王保管金库。', 'The Templars had estates and castles across Europe, and even kept kings’ treasuries.') },
    { text: tx('入会仪式上有唾弃十字架的亵渎行为。', 'Their rite of entry includes spitting on the cross.'), side: 'crown', why: tx('这是腓力四世的指控，许多口供是酷刑逼出来的，今天多数史家认为站不住。', 'Philip IV’s charge. Many confessions were forced by torture, and most historians today reject it.') },
    { text: tx('圣地丢了，就该去守罗得岛、波罗的海这些新前线。', 'The Holy Land is lost, so hold new fronts such as Rhodes or the Baltic.'), side: 'orders', why: tx('医院骑士团和条顿骑士团正是这样活下来的。', 'That is how the Hospitallers and the Teutonic Knights survived.') },
    { text: tx('王室欠骑士团的债一笔勾销，也不是坏事。', 'If the crown’s debts to the order vanish, so much the better.'), side: 'crown', why: tx('腓力四世财政吃紧，史家普遍认为这是他下手的动机之一。', 'Philip IV was short of money. Historians widely see this as one of his motives.') },
  ],
  vote: {
    question: tx('1312 年维埃纳公会议，要决定圣殿骑士团的命运。你怎么投？', 'The Council of Vienne in 1312 must decide the fate of the Templars. How do you vote?'),
    history: tx('多数主教想先听骑士团申辩，教宗还是在 1312 年撤销了它。', 'Most bishops wanted to hear the Templars first. The pope abolished the order in 1312 all the same.'),
    options: [
      { label: tx('保留骑士团，先查清指控', 'Keep the order, and examine the charges first'), branch: 'trunk', fate: tx('你主张先查清楚，和公会议里多数主教想的一样。但教宗顶不住法国国王的压力，还是用宗座权力撤销了骑士团。', 'You wanted the facts first, as most bishops did. But the pope gave way to the French king and abolished the order by his own authority.') },
      { label: tx('解散骑士团', 'Dissolve the order'), branch: 'trunk', fate: tx('你投了解散。圣殿骑士团的财产大多转给了医院骑士团，大团长莫莱 1314 年被烧死在巴黎。', 'You voted to dissolve it. Most of the Templars’ property went to the Hospitallers. Grand Master Molay was burned in Paris in 1314.') },
    ],
  },
  predictions: [
    {
      region: 'baltic',
      question: tx('条顿骑士团在圣地站不住脚以后，去了哪里？', 'Where did the Teutonic Knights go when they lost their footing in the Holy Land?'),
      hint: tx('波罗的海沿岸住着还没受洗的普鲁士人和立陶宛人。', 'On the Baltic lived Prussians and Lithuanians who were not yet baptised.'),
      options: [tx('回德意志老家', 'Home to Germany'), tx('去波罗的海征服普鲁士和利沃尼亚', 'To the Baltic, to conquer Prussia and Livonia')],
      answer: 1,
      explain: tx('13 世纪起条顿骑士团征服了普鲁士，建马林堡，成了一个骑士团国家。这里是欧洲最晚基督教化的地方，立陶宛 1387 年才受洗。', 'From the 13th century they conquered Prussia, built Marienburg and had a state of their own. This was the last part of Europe to turn Christian; Lithuania was baptised only in 1387.'),
    },
    {
      region: 'palestine',
      question: tx('1291 年以后，圣地还有十字军国家吗？', 'Were there still crusader states in the Holy Land after 1291?'),
      hint: tx('1187 年萨拉丁已经收复了耶路撒冷。', 'Saladin had already retaken Jerusalem in 1187.'),
      options: [tx('还有', 'Yes'), tx('没有了', 'No')],
      answer: 1,
      explain: tx('阿卡是十字军在圣地的最后据点，1291 年被马穆鲁克攻陷。', 'Acre, the crusaders’ last stronghold in the Holy Land, fell to the Mamluks in 1291.'),
    },
  ],
  reveal: [
    tx('1099 年十字军攻下耶路撒冷，建立十字军国家；1187 年萨拉丁收复耶路撒冷；1291 年阿卡陷落，十字军在圣地的历史结束。', 'In 1099 crusaders took Jerusalem and founded states there. Saladin retook it in 1187, and with the fall of Acre in 1291 the crusaders’ time in the Holy Land was over.'),
    tx('1307 年 10 月 13 日，腓力四世在法国全境逮捕圣殿骑士。1312 年维埃纳公会议上教宗解散骑士团，财产大多转给医院骑士团；1314 年大团长莫莱在巴黎被烧死。', 'On 13 October 1307 Philip IV arrested the Templars all over France. At Vienne in 1312 the pope dissolved the order, and most of its property went to the Hospitallers. In 1314 Grand Master Molay was burned in Paris.'),
    tx('医院骑士团 1310 年转往罗得岛，后来到马耳他；条顿骑士团在普鲁士立国。', 'The Hospitallers moved to Rhodes around 1310 and later to Malta. The Teutonic Knights had their state in Prussia.'),
    tx('与此同时，西班牙的基督教王国一路向南，到 13 世纪中叶只剩格拉纳达还在伊斯兰手里。', 'Meanwhile Spain’s Christian kingdoms pushed south. By the mid-13th century only Granada was still Muslim.'),
  ],
  newBranches: [],
  gossip: [
    { title: tx('黑色星期五？', 'Black Friday?'), text: tx('1307 年 10 月 13 日是星期五。常有人说“13 号星期五”的迷信由此而来，但史家多认为这是后人附会。', '13 October 1307 was a Friday. People often trace the fear of “Friday the 13th” to it, but most historians think that is a later invention.'), tag: 'legend' },
    { title: tx('儿童十字军', 'The Children’s Crusade'), text: tx('传说 1212 年成千上万的孩子走向圣地，多半被卖为奴。到底有没有、有多少人，争议很大，可能多数是贫苦的青年和农民。', 'Legend says that thousands of children set out for the Holy Land in 1212 and were mostly sold as slaves. Whether and how it happened is much disputed. Many may have been poor young people and peasants.'), tag: 'disputed' },
  ],
  mapStart: { palestine: 'trunk' },
  mapEnd: { palestine: 'islam', baltic: 'trunk', iberia: 'trunk' },
  focus: ['clermont', 'jerusalem', 'acre', 'paris', 'marienburg'],
};
