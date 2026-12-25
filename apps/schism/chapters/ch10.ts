import { tx } from '../../../shared/i18n';
import type { Chapter } from '../types';
import { col } from './util';

export const ch10: Chapter = {
  id: 'friars',
  no: 10,
  vol: 3,
  kind: 'mixed',
  title: tx('托钵修士与韦尔多派', 'Friars and Waldensians'),
  years: tx('1173–1323 年', '1173–1323'),
  place: tx('里昂、阿西西、图卢兹、罗马', 'Lyon, Assisi, Toulouse, Rome'),
  intro: [
    tx('12 世纪的城市越来越富，富人的良心越来越不安。“像使徒一样贫穷”成了最动人的理想。', 'In the 12th century the cities grew richer, and the consciences of the rich more uneasy. “Poor like the apostles” became the most moving ideal of all.'),
    tx('同样卖掉家产、同样赤脚讲道，里昂的商人韦尔多被绝罚，阿西西的富家子弟方济各却成了圣人。差别在哪里？', 'Two men gave away all they had and preached barefoot. Waldo, a merchant of Lyon, was excommunicated. Francis, a rich man’s son from Assisi, became a saint. What made the difference?'),
  ],
  background: [
    { title: tx('城市与金钱', 'Cities and money'), text: tx('商业和城市复兴，修院却多在乡下的庄园里。城里的新穷人和新富人都没人管。', 'Trade and towns revived, but monasteries mostly lay out on country estates. Nobody looked after the new poor and new rich of the towns.'), tag: 'gist' },
    { title: tx('卡特里派', 'The Cathars'), text: tx('朗格多克流行一种二元论信仰：物质世界是恶神所造，他们的“完人”极端苦修，让当地神职人员相形见绌。', 'In Languedoc a dualist faith was popular: an evil god had made the material world. Its strict “perfect ones” put the local clergy to shame.'), tag: 'gist' },
  ],
  sides: [
    { id: 'waldo', name: tx('韦尔多派', 'Waldensians'), who: tx('里昂商人韦尔多和“里昂穷人”', 'Waldo, a merchant of Lyon, and the “Poor of Lyon”'), color: col('waldensian') },
    { id: 'friars', name: tx('托钵修会', 'The friars'), who: tx('阿西西的方济各、西班牙人多明我', 'Francis of Assisi and Dominic of Spain'), color: col('trunk') },
  ],
  speeches: [
    { name: tx('韦尔多', 'Waldo'), title: tx('里昂商人', 'Merchant of Lyon'), city: 'lyon', side: 'waldo', text: tx('约 1173 年，他把家产分给穷人，请人把福音书译成本地方言，自己上街讲道。', 'Around 1173 he gave his wealth to the poor, had the Gospels put into the local tongue, and preached in the streets.'), tag: 'gist' },
    {
      name: tx('韦尔多的追随者', 'Waldo’s followers'),
      title: tx('被禁止讲道后', 'After preaching was forbidden'),
      city: 'lyon',
      side: 'waldo',
      text: tx('主教不许我们讲道？“顺从神，不顺从人，是应当的。”（使徒行传 5:29）', 'The bishop forbids us to preach? “We ought to obey God rather than men.” (Acts 5:29)'), plain: tx('主教不让讲我们就不讲？神要我们讲，我们听神的。', 'Should we stop because the bishop says so? God wants us to preach, and we obey God.'),
      tag: 'gist',
    },
    {
      name: tx('英诺森三世', 'Innocent III'),
      title: tx('罗马教宗', 'Pope in Rome'),
      city: 'rome',
      side: '-',
      text: tx('相传他梦见拉特兰大殿快要倒塌，一个衣衫褴褛的小个子用肩膀撑住了它。醒来后，他批准了方济各的会规。', 'He is said to have dreamed that the Lateran basilica was about to fall, and a small ragged man held it up with his shoulder. When he woke he approved Francis’ rule.'),
      tag: 'legend',
    },
    {
      name: tx('方济各', 'Francis'),
      title: tx('阿西西的“小兄弟”', '“Little Brother” of Assisi'),
      city: 'assisi',
      side: 'friars',
      text: tx('主赐给我弟兄以后，没人告诉我该做什么，是至高者亲自启示我照着福音生活。我请教宗批准了这个简单的会规。（《遗嘱》）', 'When the Lord gave me brothers, no one showed me what to do. The Most High himself revealed to me that I should live by the Gospel. The pope confirmed this simple rule. (Testament)'), plain: tx('没人教我，是神让我照福音书里那样过穷日子。我写了几条简单的规矩，请教宗批准。', 'No one taught me. God had me live in poverty, as in the Gospels. I wrote a few simple rules and asked the pope to approve them.'),
      tag: 'gist',
    },
    {
      name: tx('多明我', 'Dominic'),
      title: tx('奥斯马的司铎', 'Priest from Osma'),
      city: 'toulouse',
      side: 'friars',
      text: tx('你们骑着马、带着随从去劝异端，他们怎么会听？要赤脚走路、像使徒一样贫穷地讲道。', 'You ride up with horses and servants to win over heretics, and expect them to listen? Go barefoot, and preach poor like the apostles.'),
      tag: 'gist',
    },
    { name: tx('若望二十二世', 'John XXII'), title: tx('阿维尼翁的教宗', 'Pope at Avignon'), city: 'avignon', side: '-', text: tx('1323 年：说“基督和使徒一无所有”，是异端。', '1323: to say that Christ and the apostles owned nothing is heresy.'), plain: tx('方济各会里有人说，耶稣和门徒什么财产都没有。教宗说：这么说是异端。', 'Some Franciscans said Jesus and his disciples had no property at all. The pope calls that heresy.'), tag: 'gist' },
  ],
  claims: [
    { text: tx('平信徒，包括女性，也可以讲道。', 'Lay people may preach too, women included.'), side: 'waldo', why: tx('韦尔多派男女都讲道，这是他们被绝罚的主要原因之一。', 'Waldensian men and women both preached. It was a main reason for their excommunication.') },
    { text: tx('先得到教宗批准，再去守贫讲道。', 'First get the pope’s approval, then live poor and preach.'), side: 'friars', why: tx('方济各和多明我都先去罗马求批准，这是两条路真正的分岔点。', 'Francis and Dominic both went to Rome first. This is where the two roads really parted.') },
    { text: tx('圣经要译成百姓说的话，人人自己读。', 'Put the Bible into the people’s language, for everyone to read.'), side: 'waldo', why: tx('韦尔多派传抄方言圣经，教会担心没受过训练的人乱解经。', 'Waldensians copied out vernacular Bibles. The church feared untrained readers would misread them.') },
    { text: tx('犯了大罪的神父，他施的圣事靠不住。', 'The sacraments of a priest in grave sin are not reliable.'), plain: tx('神父自己犯了大罪，他主持的洗礼、弥撒就不算数。', 'If the priest has committed a grave sin, his baptisms and masses don’t count.'), side: 'waldo', why: tx('后来的韦尔多派越来越怀疑不配的神职人员，这一点后来和胡斯派、新教相通。', 'Later Waldensians trusted unworthy clergy less and less, a point they shared with Hussites and Protestants.') },
    { text: tx('住在城里，靠乞讨为生，也到大学里读书讲学。', 'Live in the cities by begging, and study and teach at the universities.'), side: 'friars', why: tx('托钵修会是城市和大学的修会：阿奎那、波纳文图拉都出自其中。', 'The friars were orders of the city and the university. Aquinas and Bonaventure were among them.') },
    { text: tx('到朗格多克去，用讲道和辩论把卡特里派争取回来。', 'Go to Languedoc and win back the Cathars by preaching and debate.'), side: 'friars', why: tx('多明我会正是为此成立的，正式名称就是“宣道兄弟会”。', 'The Dominicans were founded for this. Their official name is the Order of Preachers.') },
  ],
  vote: {
    question: tx('1184 年教宗绝罚了韦尔多派。你跟谁走？', 'In 1184 the pope excommunicated the Waldensians. Whom do you follow?'),
    history: tx('多数人留在教会里，托钵修会大兴；韦尔多派成了被追捕的少数。', 'Most stayed in the church, and the friars flourished. The Waldensians became a hunted minority.'),
    options: [
      { label: tx('跟韦尔多派：顺从神，不顺从人', 'The Waldensians: obey God rather than men'), branch: 'waldensian', fate: tx('你成了韦尔多派，被赶进阿尔卑斯山谷，躲过了几百年的追捕。1532 年你们加入改革宗，今天在意大利还有自己的教会。', 'You became a Waldensian, driven into the Alpine valleys, and survived centuries of persecution. In 1532 you joined the Reformed. There is still a Waldensian church in Italy.') },
      { label: tx('加入托钵修会，在教会里面守贫', 'The friars: poverty inside the church'), branch: 'trunk', fate: tx('你加入了方济各会或多明我会。托钵修士很快遍布欧洲的城市和大学，其中也有人后来当上了宗教裁判官。', 'You became a Franciscan or Dominican. Friars soon filled the cities and universities of Europe. Some later became inquisitors.') },
    ],
  },
  predictions: [
    {
      region: 'gaul',
      question: tx('朗格多克的卡特里派后来怎样？', 'What became of the Cathars of Languedoc?'),
      hint: tx('1208 年教宗使节在朗格多克被刺杀。', 'In 1208 a papal legate was murdered in Languedoc.'),
      options: [tx('被讲道说服，回到教会', 'Preaching brought them back to the church'), tx('被十字军和宗教裁判所消灭', 'Crusade and Inquisition destroyed them')],
      answer: 1,
      explain: tx('1209–1229 年阿尔比十字军；1230 年代起宗教裁判所多由多明我会士主持；1244 年蒙塞居城堡陷落，两百多名卡特里派被烧死。', 'The Albigensian Crusade lasted from 1209 to 1229. From the 1230s Dominicans ran much of the Inquisition. When Montségur fell in 1244, over two hundred Cathars were burned.'),
    },
    {
      region: 'italy',
      question: tx('方济各的“小兄弟”在意大利城市里会受欢迎吗？', 'Will Francis’ “Little Brothers” be welcome in Italy’s cities?'),
      hint: tx('方济各本人在家乡阿西西出了名地快乐，常唱歌。', 'In his home town Assisi, Francis was known for his joy and his singing.'),
      options: [tx('反应冷淡', 'A cool reception'), tx('极受欢迎，几十年内修院遍布城市', 'Very welcome; friaries fill the cities within decades')],
      answer: 1,
      explain: tx('方济各 1226 年去世时弟兄已有数千人，1228 年他就被封为圣人。', 'When Francis died in 1226 there were already thousands of brothers. In 1228 he was made a saint.'),
    },
  ],
  reveal: [
    tx('1184 年维罗纳诏书绝罚了韦尔多派。他们转入地下，在西阿尔卑斯的山谷里保存下来，1532 年在尚福朗会议上加入了改革宗。', 'A decree of Verona excommunicated the Waldensians in 1184. They went underground, survived in the western Alps, and joined the Reformed at the synod of Chanforan in 1532.'),
    tx('1209 年前后英诺森三世批准方济各，1216 年多明我会获准。两大托钵修会在城市和新兴的大学里迅速壮大。', 'Innocent III approved Francis around 1209, and the Dominicans were confirmed in 1216. Both orders grew fast in the cities and the new universities.'),
    tx('对卡特里派，教会用的是刀剑：阿尔比十字军和宗教裁判所。', 'Against the Cathars the church used the sword: the Albigensian Crusade and the Inquisition.'),
    tx('守贫的问题后来在方济各会内部吵翻：1323 年教宗判“基督和使徒一无所有”为异端，坚持绝对贫穷的“属灵派”被压制。艾柯的小说《玫瑰的名字》就以这场争论为背景。', 'Poverty later split the Franciscans. In 1323 the pope declared it heresy that Christ and the apostles owned nothing, and the strict “Spirituals” were suppressed. Umberto Eco’s novel The Name of the Rose is set amid this quarrel.'),
  ],
  newBranches: ['waldensian'],
  gossip: [
    { title: tx('“全杀了吧”', '“Kill them all”'), text: tx('1209 年攻贝济耶城时，据说教宗使节说：“全杀了吧，神认得他自己的人。”这句话是几十年后才记下的，是否真说过有争议。', 'At Béziers in 1209 the papal legate supposedly said: “Kill them all. God will know his own.” It was written down years later, and whether he said it is disputed.'), tag: 'disputed' },
    { title: tx('向鸟讲道', 'Sermon to the birds'), text: tx('传说方济各对着一群鸟讲道，鸟儿安静地听完才飞走。乔托把这一幕画在阿西西的大殿里。', 'Legend says that Francis preached to a flock of birds, and they listened quietly before they flew off. The scene is painted in the basilica at Assisi, traditionally by Giotto.'), tag: 'legend' },
  ],
  mapEnd: {},
  focus: ['lyon', 'assisi', 'toulouse', 'rome'],
};
