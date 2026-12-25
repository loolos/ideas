import { tx } from '../../../shared/i18n';
import type { Chapter } from '../types';
import { col } from './util';

export const ch04: Chapter = {
  id: 'chalcedon',
  no: 4,
  vol: 1,
  kind: 'split',
  title: tx('迦克墩：一性还是两性', 'Chalcedon: one nature or two?'),
  years: tx('449–约 600 年', '449–c. 600'),
  place: tx('迦克墩、亚历山大、罗马', 'Chalcedon, Alexandria, Rome'),
  intro: [
    tx('以弗所之后，钟摆往另一边荡。有人强调基督的合一，强调到像是人性被神性吞掉了。', 'After Ephesus the pendulum swung the other way. Some stressed the unity of Christ so much that his humanity seemed to be swallowed up.'),
    tx('451 年，新皇帝马尔西安在君士坦丁堡对岸的迦克墩召开大公会议，要一劳永逸地说清楚。结果造成了基督教史上最持久的分裂之一。', 'In 451 the new emperor Marcian called a council at Chalcedon, across the water from Constantinople, to settle it once and for all. The result was one of the longest splits in Christian history.'),
  ],
  background: [
    { title: tx('“强盗会议”', 'The “Robber Council”'), text: tx('449 年亚历山大牧首狄奥斯库若主持第二次以弗所会议，场面失控，君士坦丁堡牧首弗拉维安受伤后死去。教宗利奥称之为“强盗会议”。', 'In 449 Dioscorus of Alexandria led a second council at Ephesus. It got out of hand, and Flavian, patriarch of Constantinople, died of his injuries. Pope Leo called it a council of robbers.'), tag: 'gist' },
    { title: tx('语言与认同', 'Language and identity'), text: tx('埃及讲科普特语，叙利亚讲叙利亚语，对讲希腊语的帝国首都早有怨气。神学分歧和地方认同叠在一起，但这种“民族主义”解释有多重要，学者有争议。', 'Egypt spoke Coptic and Syria Syriac, and both had long resented the Greek-speaking capital. Theology and local identity overlapped, though scholars dispute how much “nationalism” explains.'), tag: 'disputed' },
  ],
  sides: [
    { id: 'chalcedon', name: tx('迦克墩派', 'Chalcedonians'), who: tx('教宗利奥一世、皇帝马尔西安、君士坦丁堡', 'Pope Leo I, the emperor Marcian, Constantinople'), color: col('trunk') },
    { id: 'miaphysite', name: tx('合一性派', 'Miaphysites'), who: tx('亚历山大牧首狄奥斯库若，埃及与叙利亚的修士们', 'Dioscorus, patriarch of Alexandria, and the monks of Egypt and Syria'), color: col('oriental') },
  ],
  speeches: [
    { name: tx('狄奥斯库若', 'Dioscorus'), title: tx('亚历山大牧首', 'Patriarch of Alexandria'), city: 'alexandria', side: 'miaphysite', text: tx('我们照西里尔说的：“神圣道成肉身的一个本性”。说“两性”，就是回到聂斯托利。', 'We say with Cyril: “one incarnate nature of God the Word”. To say “two natures” is to go back to Nestorius.'), plain: tx('耶稣成了人以后，神性和人性合成了一个本性。非说他有“两个本性”，就是把他拆成两半。', 'When Jesus became man, divine and human joined in one nature. To insist on two is to tear him in half.'), tag: 'gist' },
    { name: tx('利奥一世', 'Leo I'), title: tx('罗马教宗', 'Pope in Rome'), city: 'rome', side: 'chalcedon', text: tx('两性各保其特性，在一个位格里相遇：神性行神迹，人性受苦难，彼此相通。（《大卷》）', 'Each nature keeps its own character and both meet in one person: the divine works wonders, the human suffers, each in communion with the other. (The Tome)'), plain: tx('耶稣完全是神，也完全是人，两样都不打折扣，但他只是一位。行神迹的是神的那一面，挨饿受苦的是人的那一面。', 'Jesus is wholly God and wholly man, yet only one person. As God he works miracles; as man he hungers and suffers.'), tag: 'gist' },
    { name: tx('众主教', 'The bishops'), title: tx('迦克墩会议', 'Council of Chalcedon'), city: 'chalcedon', side: 'chalcedon', text: tx('彼得借着利奥说话了！', 'Peter has spoken through Leo!'), plain: tx('意思是：教宗利奥说得和使徒彼得一样对，大家服了。', 'They mean that Pope Leo is as right as the apostle Peter, and they agree.'), tag: 'quote' },
    { name: tx('埃及主教们', 'The bishops of Egypt'), title: tx('迦克墩会议', 'Council of Chalcedon'), city: 'chalcedon', side: 'miaphysite', text: tx('求你们怜悯！我们若不等新牧首就签字，回到埃及会被杀的。', 'Have mercy! If we sign before there is a new patriarch, we’ll be killed when we get home to Egypt.'), tag: 'gist' },
    {
      name: tx('迦克墩定义', 'Definition of Chalcedon'),
      title: tx('会议决议', 'Decree of the council'),
      city: 'chalcedon',
      side: 'chalcedon',
      text: tx('同一位基督……在两性之中，不相混、不改变、不分开、不离散。', 'One and the same Christ… in two natures, without confusion, without change, without division, without separation.'), plain: tx('耶稣是一位，有神和人两种本性：两样不混成一锅，也不拆成两个。', 'Jesus is one person with two natures, divine and human, neither mixed together nor split apart.'),
      tag: 'quote',
    },
  ],
  claims: [
    { text: tx('基督在两性之中，不相混、不改变、不分开、不离散。', 'Christ is in two natures, without confusion, change, division or separation.'), plain: tx('耶稣是一位，有神和人两种本性，不混在一起，也不拆开。', 'Jesus is one, with a divine and a human nature, neither mixed nor split.'), side: 'chalcedon', why: tx('迦克墩定义的原文，四个否定词至今被反复引用。', 'From the definition of Chalcedon. Its four “withouts” are quoted to this day.') },
    { text: tx('“神圣道成肉身的一个本性。”', '“One incarnate nature of God the Word.”'), plain: tx('耶稣成了人以后，只有一个合起来的本性。', 'Once Jesus became man, he had one single, united nature.'), side: 'miaphysite', why: tx('这是西里尔的原话。合一性派认为自己才是忠于西里尔的一方。', 'Cyril’s own words. The Miaphysites saw themselves as the ones true to him.') },
    { text: tx('教宗利奥的《大卷》表达了正统信仰。', 'Pope Leo’s Tome states the true faith.'), plain: tx('教宗利奥写的那封长信说对了。', 'The long letter that Pope Leo wrote got it right.'), side: 'chalcedon', why: tx('迦克墩会议接受了利奥的书信，东方许多人却觉得它太像聂斯托利。', 'Chalcedon accepted Leo’s letter, but many in the East found it far too close to Nestorius.') },
    { text: tx('说“两性”就是把基督分开，等于聂斯托利。', 'To say “two natures” is to divide Christ, like Nestorius.'), side: 'miaphysite', why: tx('合一性派对迦克墩的主要指控。', 'The main Miaphysite charge against Chalcedon.') },
    { text: tx('449 年的以弗所会议是“强盗会议”，必须推翻。', 'Ephesus in 449 was a “Robber Council” and must be overturned.'), plain: tx('449 年那次会议是靠威胁硬通过的，不算数。', 'The council of 449 was pushed through by threats, so it doesn’t count.'), side: 'chalcedon', why: tx('利奥的说法；迦克墩会议因此革除了狄奥斯库若。', 'Leo’s view; for this the council of Chalcedon deposed Dioscorus.') },
    { text: tx('皇帝在迦克墩把我们的牧首革职流放，这是迫害。', 'At Chalcedon the emperor deposed and exiled our patriarch. That is persecution.'), side: 'miaphysite', why: tx('埃及人至今把狄奥斯库若尊为圣人和认信者。', 'Egyptians still honour Dioscorus as a saint and confessor.') },
  ],
  vote: {
    question: tx('迦克墩会议要你签字。你怎么做？', 'The council of Chalcedon wants you to sign. What do you do?'),
    history: tx('会议上多数主教签了字，但埃及、叙利亚、亚美尼亚的大多数信徒拒绝接受。', 'Most bishops there signed, but most believers in Egypt, Syria and Armenia refused to accept it.'),
    options: [
      { label: tx('签：两性一位格', 'Sign: two natures, one person'), branch: 'trunk', fate: tx('你签了字，和罗马、君士坦丁堡站在一起。但在埃及和叙利亚，你成了少数派，被当地人叫作“御用派”。', 'You signed and stand with Rome and Constantinople. But in Egypt and Syria you are now a minority, called “the emperor’s men”.') },
      { label: tx('拒绝：守亚历山大和西里尔的传统', 'Refuse: keep to Alexandria and Cyril'), branch: 'oriental', fate: tx('你和埃及、叙利亚、亚美尼亚、埃塞俄比亚的大多数信徒站在一起。皇帝的军队和你们的牧首互相驱逐了一百多年，你们的教会今天仍有约 6000 万人。', 'You stand with most believers in Egypt, Syria, Armenia and Ethiopia. For over a century emperors and your patriarchs drove each other out. Your churches still have about 60 million members.') },
    ],
  },
  predictions: [
    {
      region: 'egypt',
      question: tx('埃及会站在哪一边？', 'Which side will Egypt take?'),
      hint: tx('埃及的牧首刚被迦克墩会议革职流放。', 'Chalcedon has just deposed and exiled Egypt’s patriarch.'),
      options: [tx('迦克墩', 'Chalcedon'), tx('合一性派', 'Miaphysites')],
      answer: 1,
      explain: tx('埃及大多数修士和百姓认定迦克墩背叛了西里尔。帝国派来的迦克墩派牧首被称为“御用派”，本地的科普特教会另立系统。', 'Most monks and people in Egypt felt that Chalcedon had betrayed Cyril. The patriarchs sent by the empire were called “the emperor’s men”, and the Coptic Church set up its own line.'),
    },
    {
      region: 'armenia',
      question: tx('451 年亚美尼亚人正在和波斯血战，没派人去迦克墩。他们后来怎么选？', 'In 451 the Armenians were fighting a bloody war with Persia and sent no one to Chalcedon. How will they choose later?'),
      hint: tx('亚美尼亚刚在阿瓦雷尔战役中为保卫信仰与波斯作战。', 'Armenia had just fought Persia at Avarayr to defend its faith.'),
      options: [tx('接受迦克墩', 'Accept Chalcedon'), tx('拒绝迦克墩', 'Reject Chalcedon')],
      answer: 1,
      explain: tx('6 世纪初的德温会议上，亚美尼亚教会正式拒绝迦克墩。', 'At the councils of Dvin in the 6th century the Armenian church formally rejected Chalcedon.'),
    },
    {
      region: 'georgia',
      question: tx('格鲁吉亚是亚美尼亚的邻居，教会关系一向密切。它会跟着亚美尼亚走吗？', 'Georgia is Armenia’s neighbour, and their churches were always close. Will it follow Armenia?'),
      hint: tx('格鲁吉亚和君士坦丁堡的往来也很多。', 'Georgia also had many ties to Constantinople.'),
      options: [tx('会', 'Yes'), tx('不会，最后接受了迦克墩', 'No, in the end it accepts Chalcedon')],
      answer: 1,
      explain: tx('7 世纪初格鲁吉亚教会与亚美尼亚教会决裂，转向君士坦丁堡，今天属于东正教。', 'In the early 7th century the Georgian church broke with the Armenian and turned to Constantinople. Today it is Eastern Orthodox.'),
    },
  ],
  reveal: [
    tx('约 520 位主教（传统说 630 位）通过了“两性一位格”的定义，革除了狄奥斯库若。', 'About 520 bishops (630 by tradition) adopted “two natures, one person” and deposed Dioscorus.'),
    tx('东方各地拒绝接受。皇帝们来回摇摆：482 年芝诺颁布《合一诏》想回避两性问题，结果罗马和君士坦丁堡断交了 35 年。', 'Much of the East refused. The emperors wavered. In 482 Zeno’s Henotikon tried to avoid the question, and Rome and Constantinople broke off relations for 35 years.'),
    tx('6 世纪，主教雅各·巴拉达乌斯四处祝圣神职人员，让叙利亚的合一性派有了自己的教会体系，因此也被叫作“雅各派”。', 'In the 6th century Bishop Jacob Baradaeus travelled about ordaining clergy, and gave the Miaphysites of Syria a church of their own. Hence their name “Jacobites”.'),
    tx('20 世纪以来，东方正统教会与天主教、东正教对话，不少神学家认为双方说的是同一信仰的不同说法，但至今没有恢复共融。', 'Since the 20th century the Oriental Orthodox have talked with Catholics and Eastern Orthodox. Many theologians think both sides express one faith in different words, but communion has not been restored.'),
  ],
  newBranches: ['oriental'],
  gossip: [
    { title: tx('住在柱子上的人', 'The man on the pillar'), text: tx('叙利亚的西蒙在柱子顶上住了 37 年，皇帝也写信请教他。他支持迦克墩。', 'Simeon of Syria lived on top of a pillar for 37 years, and even emperors wrote to him for advice. He supported Chalcedon.'), tag: 'gist' },
    { title: tx('九圣徒', 'The Nine Saints'), text: tx('传说 5 世纪末有九位修士从叙利亚来到埃塞俄比亚，建修院、把圣经译成吉兹语。', 'Legend says that in the late 5th century nine monks came from Syria to Ethiopia, founded monasteries and put the Bible into Ge’ez.'), tag: 'legend' },
  ],
  mapEnd: { egypt: 'oriental', armenia: 'oriental', ethiopia: 'oriental', syria: 'oriental' },
  focus: ['chalcedon', 'alexandria', 'rome', 'constantinople'],
};
