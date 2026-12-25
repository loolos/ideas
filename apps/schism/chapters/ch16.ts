import { tx } from '../../../shared/i18n';
import type { Chapter } from '../types';
import { col } from './util';

export const ch16: Chapter = {
  id: 'england',
  no: 16,
  vol: 4,
  kind: 'split',
  title: tx('英格兰国教会', 'The Church of England'),
  years: tx('1527–1559 年', '1527–1559'),
  place: tx('伦敦、坎特伯雷、罗马', 'London, Canterbury, Rome'),
  intro: [
    tx('英格兰的宗教改革，从一桩婚姻开始。亨利八世要和阿拉贡的凯瑟琳离婚，教宗不批。', 'England’s Reformation began with a marriage. Henry VIII wanted to be rid of Catherine of Aragon, and the pope would not agree.'),
    tx('于是国王说：英格兰的教会，由英格兰国王做主。三十年里，英格兰的官方信仰改了四次。', 'So the king said that the king of England would rule the church of England. In thirty years the official religion changed four times.'),
  ],
  background: [
    { title: tx('要一个儿子', 'He wanted a son'), text: tx('亨利与凯瑟琳只有一个女儿玛丽。他怕没有男性继承人，会重演刚结束不久的玫瑰战争。', 'Henry and Catherine had only a daughter, Mary. Without a male heir he feared a new Wars of the Roses, which had ended not long before.'), tag: 'gist' },
    { title: tx('剑桥的酒馆', 'A tavern in Cambridge'), text: tx('剑桥有个“白马酒馆”小圈子读路德的书；丁道尔 1526 年在海外印出了英文新约。', 'A circle at the White Horse tavern in Cambridge read Luther’s books. In 1526 Tyndale printed the New Testament in English abroad.'), tag: 'gist' },
  ],
  sides: [
    { id: 'crown', name: tx('王权与改革派', 'Crown and reformers'), who: tx('亨利八世、克兰麦大主教、伊丽莎白一世', 'Henry VIII, Archbishop Cranmer, Elizabeth I'), color: col('anglican') },
    { id: 'rome', name: tx('罗马一方', 'Rome’s side'), who: tx('教宗、托马斯·莫尔、玛丽一世', 'The pope, Thomas More, Mary I'), color: col('trunk') },
  ],
  speeches: [
    { name: tx('亨利八世', 'Henry VIII'), title: tx('英格兰国王', 'King of England'), city: 'london', side: 'crown', text: tx('我娶了兄长的遗孀，违背了《利未记》，所以神不给我儿子。教宗必须宣布这桩婚姻无效。', 'I married my brother’s widow against the law of Leviticus, and so God gives me no son. The pope must declare this marriage void.'), plain: tx('我娶了哥哥的遗孀，犯了圣经的禁忌，所以神不给我儿子。教宗得宣布这婚不算数。', 'I married my brother’s widow, which the Bible forbids, so God gives me no son. The pope has to say it doesn’t count.'), tag: 'gist' },
    { name: tx('克雷芒七世', 'Clement VII'), title: tx('罗马教宗', 'Pope in Rome'), city: 'rome', side: 'rome', text: tx('他迟迟不批：凯瑟琳的外甥查理五世皇帝，1527 年刚让军队洗劫了罗马。', 'He kept putting it off. Catherine’s nephew was the emperor Charles V, whose army had sacked Rome in 1527.'), tag: 'gist' },
    { name: tx('托马斯·莫尔', 'Thomas More'), title: tx('前大法官', 'Former lord chancellor'), city: 'london', side: 'rome', text: tx('我死时是国王的好仆人，但首先是神的仆人。（1535 年临刑前）', 'I die the king’s good servant, but God’s first. (Before his execution, 1535)'), plain: tx('我忠于国王，但神排在国王前面。（他因为不肯认国王为教会首脑被砍了头）', 'I am loyal to the king, but God comes before him. (He was beheaded for refusing to accept the king as head of the church)'), tag: 'quote' },
    { name: tx('克兰麦', 'Cranmer'), title: tx('坎特伯雷大主教', 'Archbishop of Canterbury'), city: 'canterbury', side: 'crown', text: tx('教会的祈祷要用百姓听得懂的英语，全国用同一本《公祷书》。', 'The church’s prayers should be in English that people understand, with one Book of Common Prayer for the whole country.'), tag: 'gist' },
    { name: tx('玛丽一世', 'Mary I'), title: tx('英格兰女王', 'Queen of England'), city: 'london', side: 'rome', text: tx('1553 年即位，恢复天主教，约 280 名新教徒被烧死，后世叫她“血腥玛丽”。', 'She came to the throne in 1553 and restored Catholicism. About 280 Protestants were burned, and later ages called her “Bloody Mary”.'), tag: 'gist' },
    { name: tx('伊丽莎白一世', 'Elizabeth I'), title: tx('英格兰女王', 'Queen of England'), city: 'westminster', side: 'crown', text: tx('我不想在人的灵魂上开窗户。（据培根转述）', 'I would not open windows into men’s souls. (As reported by Francis Bacon)'), plain: tx('女王只要大家表面上守国教的规矩，心里信什么她不去追查。', 'The queen wants people to follow the national church outwardly. What they believe inside she won’t ask.'), tag: 'gist' },
  ],
  claims: [
    { text: tx('国王是英格兰教会在地上的最高元首。', 'The king is supreme head on earth of the Church of England.'), side: 'crown', why: tx('1534 年《至尊法案》。伊丽莎白改称“最高管理者”，措辞更谦和。', 'The Act of Supremacy, 1534. Elizabeth took the more modest title “supreme governor”.') },
    { text: tx('教会的首领是罗马教宗，国王无权过问。', 'The head of the church is the pope in Rome, and it is not the king’s business.'), side: 'rome', why: tx('莫尔和费舍尔主教为此掉了脑袋。', 'More and Bishop Fisher lost their heads for this.') },
    { text: tx('礼拜和圣经要用英语。', 'Services and the Bible should be in English.'), side: 'crown', why: tx('1538 年起每个教堂都要放一本英文圣经，1549 年有了英文《公祷书》。', 'From 1538 every church had to have an English Bible, and in 1549 came the English Prayer Book.') },
    { text: tx('宁可死，也不宣誓承认国王是教会元首。', 'Better die than swear that the king is head of the church.'), side: 'rome', why: tx('拒绝宣誓的加尔都西会修士也被处死。', 'Carthusian monks who refused the oath were put to death too.') },
    { text: tx('弥撒是真实的献祭，用拉丁语举行。', 'The mass is a true sacrifice, celebrated in Latin.'), side: 'rome', why: tx('玛丽一世时期恢复了拉丁弥撒。', 'Under Mary I the Latin mass returned.') },
    { text: tx('保留主教和古老的礼服，信条却偏向新教。', 'Keep bishops and old vestments, but lean to Protestant doctrine.'), plain: tx('保留主教和传统礼服，教义却向新教靠拢，走“中间道路”。', 'Keep bishops and traditional robes, but move doctrine towards the Protestants: a middle way.'), side: 'crown', why: tx('1559 年伊丽莎白宗教和解的“中间路线”，后来圣公会的特色。', 'The “middle way” of Elizabeth’s settlement in 1559, later the mark of Anglicanism.') },
  ],
  vote: {
    question: tx('1559 年，伊丽莎白一世的宗教和解。你怎么选？', 'It is 1559, and Elizabeth I settles religion. What do you choose?'),
    history: tx('英格兰多数人随国家接受了国教会，少数天主教家庭坚持了下来。', 'Most of England accepted the national church along with the state. A minority of Catholic families held on.'),
    options: [
      { label: tx('国教会：英语公祷书，女王为最高管理者', 'The national church: English prayers, the queen as governor'), branch: 'anglican', fate: tx('你接受了国教会，用英语祈祷，女王是教会的最高管理者。1570 年教宗绝罚了伊丽莎白。', 'You accepted the national church, prayed in English, and the queen was its supreme governor. In 1570 the pope excommunicated Elizabeth.') },
      { label: tx('留在罗马', 'Stay with Rome'), branch: 'trunk', fate: tx('你成了“拒绝出席者”，留在天主教。不去国教会礼拜要交罚款，家里藏神父可能被判死刑，直到 1829 年天主教徒才完全解禁。', 'You became a “recusant” and stayed Catholic. You were fined for missing services, and hiding a priest could mean death. Only in 1829 were most of the bans on Catholics lifted.') },
    ],
  },
  predictions: [
    {
      region: 'ireland',
      question: tx('爱尔兰也归英格兰国王统治。爱尔兰人会跟着成为新教徒吗？', 'The English king rules Ireland too. Will the Irish turn Protestant with him?'),
      hint: tx('大部分爱尔兰人说爱尔兰语，对英格兰统治本来就有怨气。', 'Most Irish people spoke Irish, and already resented English rule.'),
      options: [tx('会', 'Yes'), tx('大多数人仍是天主教徒', 'Most stay Catholic')],
      answer: 1,
      explain: tx('都铎王朝在爱尔兰推行国教会，但绝大多数爱尔兰人留在天主教，宗教从此和民族问题缠在一起。', 'The Tudors imposed their church in Ireland, but the great majority stayed Catholic. From then on religion and nation were tied together.'),
    },
    {
      region: 'england',
      question: tx('玛丽一世恢复了天主教。这会延续下去吗？', 'Mary I has restored Catholicism. Will it last?'),
      hint: tx('玛丽嫁给了西班牙的腓力二世，没有孩子，身体不好。', 'Mary was married to Philip II of Spain, had no children, and was in poor health.'),
      options: [tx('会', 'Yes'), tx('不会，五年后她去世，伊丽莎白回到新教', 'No, she dies after five years and Elizabeth turns back')],
      answer: 1,
      explain: tx('玛丽 1558 年去世，同父异母的妹妹伊丽莎白即位，统治了 45 年。', 'Mary died in 1558. Her half-sister Elizabeth came to the throne and ruled for 45 years.'),
    },
  ],
  reveal: [
    tx('1534 年《至尊法案》宣布国王为英格兰教会最高元首。1536–1541 年关闭全部修院，土地卖给了贵族和乡绅。', 'The Act of Supremacy made the king supreme head of the Church of England in 1534. All monasteries were closed between 1536 and 1541, and their land sold to nobles and gentry.'),
    tx('亨利本人神学上相当保守。真正的新教改革在他儿子爱德华六世时期：1549 年和 1552 年两版《公祷书》。', 'Henry himself was quite conservative in theology. The real Protestant Reformation came under his son Edward VI, with the Prayer Books of 1549 and 1552.'),
    tx('玛丽一世（1553–1558）恢复天主教，克兰麦也被烧死。', 'Mary I (1553–1558) restored Catholicism, and Cranmer too was burned.'),
    tx('1559 年伊丽莎白一世的宗教和解：女王为“最高管理者”，保留主教和礼服，信条偏向新教，这就是英格兰的“中间路线”。', 'Elizabeth’s settlement of 1559 made the queen “supreme governor”, kept bishops and vestments, and leaned to Protestant doctrine: England’s “middle way”.'),
  ],
  newBranches: ['anglican'],
  gossip: [
    { title: tx('信仰的捍卫者', 'Defender of the Faith'), text: tx('1521 年亨利写书驳斥路德，教宗利奥十世封他为“信仰的捍卫者”。英国硬币上至今印着这个头衔的缩写 F D。', 'In 1521 Henry wrote a book against Luther, and Pope Leo X named him Defender of the Faith. British coins still carry the letters F D.'), tag: 'gist' },
    { title: tx('克兰麦的右手', 'Cranmer’s right hand'), text: tx('克兰麦被烧前签过悔改书，临刑时却当众撤回，先把签字的右手伸进火里。', 'Cranmer had signed recantations before he was burned. At the stake he took them back, and first held the hand that had signed into the fire.'), tag: 'gist' },
  ],
  mapEnd: { england: 'anglican' },
  focus: ['london', 'canterbury', 'rome'],
};
