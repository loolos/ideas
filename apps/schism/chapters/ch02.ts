import { tx } from '../../../shared/i18n';
import type { Chapter } from '../types';
import { col } from './util';

export const ch02: Chapter = {
  id: 'nicaea',
  no: 2,
  vol: 1,
  kind: 'split',
  title: tx('尼西亚：圣子是不是被造的', 'Nicaea: was the Son created?'),
  years: tx('318–381 年', '318–381'),
  place: tx('亚历山大、尼西亚', 'Alexandria, Nicaea'),
  intro: [
    tx('迫害刚结束，基督徒就为一个问题吵翻了天：圣子和圣父是一样永恒的神，还是神所造的第一个、最高贵的受造物？', 'The persecution was hardly over when one question set Christians at each other’s throats. Is the Son God, as eternal as the Father? Or the first and noblest being that God made?'),
    tx('325 年，君士坦丁皇帝自己出钱，把帝国各地的主教请到尼西亚开会。这是第一次大公会议。', 'In 325 the emperor Constantine invited bishops from all over the empire to Nicaea, at his own cost. It was the first ecumenical council.'),
  ],
  background: [
    { title: tx('一个帝国，一个信仰', 'One empire, one faith'), text: tx('313 年米兰敕令让基督教合法。君士坦丁希望帝国统一，教会吵架让他头疼。', 'In 313 the Edict of Milan had made Christianity legal. Constantine wanted a united empire, and a quarrelling church gave him a headache.'), tag: 'gist' },
    { title: tx('希腊哲学的词', 'Words from Greek philosophy'), text: tx('“本质”“位格”这些词都来自希腊哲学，译成拉丁语时常常对不上，东西方因此误会了好几百年。', '“Essence” and “person” came from Greek philosophy and often had no exact match in Latin. East and West misunderstood each other for centuries.'), tag: 'gist' },
  ],
  sides: [
    { id: 'arius', name: tx('阿里乌一方', 'The Arian side'), who: tx('亚历山大的长老阿里乌，尼科米底亚主教优西比乌', 'Arius, a priest in Alexandria, and Eusebius, bishop of Nicomedia'), color: col('arian') },
    { id: 'nicene', name: tx('尼西亚一方', 'The Nicene side'), who: tx('亚历山大主教亚历山大和他的执事亚他那修', 'Alexander, bishop of Alexandria, and his deacon Athanasius'), color: col('trunk') },
  ],
  speeches: [
    { name: tx('阿里乌', 'Arius'), title: tx('亚历山大的长老', 'Priest in Alexandria'), city: 'alexandria', side: 'arius', text: tx('曾有一时，圣子并不存在。父是独一的、无始的；子是父所生，也就是被造的。', 'There was a time when the Son was not. The Father alone is without beginning; the Son was begotten by the Father, and so was made.'), plain: tx('圣子不是一直都有的，是父后来生出来、也就是造出来的，所以比父低一级。', 'The Son was not always there. The Father brought him forth, that is, made him, so he ranks below the Father.'), tag: 'gist' },
    { name: tx('亚历山大', 'Alexander'), title: tx('亚历山大主教', 'Bishop of Alexandria'), city: 'alexandria', side: 'nicene', text: tx('说圣子曾不存在，就等于说神曾经没有他的道、没有他的智慧。这是亵渎。', 'To say that the Son once was not is to say that God was once without his Word and without his Wisdom. That is blasphemy.'), plain: tx('圣子就是神的“道”和“智慧”。说圣子曾经不存在，就等于说神曾经没有智慧，这说不通。', 'The Son is God’s Word and Wisdom. If he once did not exist, God once had no wisdom, and that makes no sense.'), tag: 'gist' },
    {
      name: tx('君士坦丁', 'Constantine'),
      title: tx('罗马皇帝', 'Roman emperor'),
      city: 'nicaea',
      side: '-',
      text: tx('你们为这样细小、无关紧要的问题争吵，实在不合适……把平静的白天和安宁的夜晚还给我吧。（致亚历山大与阿里乌的信）', 'It is not fitting that you quarrel over such small and trifling questions… Give me back my quiet days and peaceful nights. (Letter to Alexander and Arius)'), plain: tx('皇帝嫌他们为抠字眼吵个没完，求他们别吵了，让他睡个安稳觉。', 'The emperor is tired of their hair-splitting. Please stop, he says, and let me sleep in peace.'),
      tag: 'quote',
    },
    { name: tx('优西比乌', 'Eusebius'), title: tx('尼科米底亚主教', 'Bishop of Nicomedia'), city: 'nicaea', side: 'arius', text: tx('“同质”（homoousios）这个词，圣经里根本没有。为什么要用哲学家的话来定信仰？', 'The word homoousios, “of one substance”, is nowhere in the Bible. Why define the faith with the words of philosophers?'), plain: tx('“同质”是哲学术语，不是圣经原话，凭什么拿它当信仰的标准？', '“Of one substance” is a term from philosophy, not scripture. Why should it be the test of faith?'), tag: 'gist' },
    { name: tx('亚他那修', 'Athanasius'), title: tx('亚历山大的执事', 'Deacon in Alexandria'), city: 'nicaea', side: 'nicene', text: tx('他成为人，是为了使我们成为神（的儿女）。他若只是受造物，就救不了受造物。（《论道成肉身》）', 'He became man so that we might become (children of) God. Were he only a creature, he could not save creatures. (On the Incarnation)'), plain: tx('圣子成了人，是为了把人提升到神那里。他要是自己也是被造的，就没本事救同样被造的人。', 'The Son became human to lift humans up to God. If he were made himself, he would have no power to save others who were made.'), tag: 'quote' },
  ],
  claims: [
    { text: tx('圣子与圣父“同质”。', 'The Son is “of one substance” with the Father.'), plain: tx('圣子和圣父是同一种神，不是低一级。', 'The Son and the Father are God in the same way; the Son is no lower.'), side: 'nicene', why: tx('尼西亚信经的核心词 homoousios。', 'The key word of the Nicene Creed: homoousios.') },
    { text: tx('曾有一时，圣子并不存在。', 'There was a time when the Son was not.'), side: 'arius', why: tx('阿里乌派最有名的口号，被尼西亚信经点名谴责。', 'The most famous Arian slogan, condemned by name in the Nicene Creed.') },
    { text: tx('只有不是被造的，才能拯救被造的。', 'Only one who is not a creature can save creatures.'), side: 'nicene', why: tx('亚他那修的核心论证：救赎要求救主本身是神。', 'The core of Athanasius’ case: salvation needs a saviour who is God himself.') },
    { text: tx('圣经里没有“同质”这个词。', 'The words “of one substance” are not in the Bible.'), side: 'arius', why: tx('许多主教，包括并非阿里乌派的，起初都对这个非圣经用语不放心。', 'Many bishops, Arian or not, were at first uneasy about a word from outside scripture.') },
    { text: tx('圣子是神所造的第一个、最高贵的受造物。', 'The Son is the first and noblest being that God made.'), side: 'arius', why: tx('阿里乌派尊崇圣子，但认为他在等级上低于父。', 'Arians honoured the Son, but ranked him below the Father.') },
    { text: tx('圣子是“出于神的神，出于光的光，出于真神的真神”。', 'The Son is “God from God, Light from Light, true God from true God”.'), plain: tx('圣子和圣父一样，是不折不扣的真神。', 'The Son is fully and truly God, just like the Father.'), side: 'nicene', why: tx('尼西亚信经原文，今天许多教会每周还在念。', 'Words of the Nicene Creed, still said in many churches every week.') },
  ],
  vote: {
    question: tx('主教们要在信经上签字。你签不签？', 'The bishops are asked to sign the creed. Do you?'),
    history: tx('约 300 位主教签了字，只有两位拒签。', 'About 300 bishops signed. Only two refused.'),
    options: [
      { label: tx('签：圣子与圣父同质', 'Sign: the Son is of one substance with the Father'), branch: 'trunk', fate: tx('你签了字。尼西亚信经后来成了几乎所有教会共同的信条，今天还有很多人每周在念。不过在 4 世纪中叶，皇帝一度站到另一边，签了字的人被流放的也不少。', 'You signed. The Nicene Creed became common to nearly all churches, and many people still say it every week. Yet in the mid-4th century emperors took the other side, and many who had signed were exiled.') },
      { label: tx('不签：跟阿里乌走', 'Refuse: go with Arius'), branch: 'arian', fate: tx('你跟着阿里乌派走，几十年里一度占上风，好几位皇帝都支持你们。381 年后你们在帝国里失势，却在哥特人、汪达尔人那里又兴盛了两百年。', 'You went with the Arians. For decades you had the upper hand, with several emperors behind you. After 381 you lost the empire, but lived on among Goths and Vandals for two hundred years.') },
    ],
  },
  predictions: [
    {
      region: 'balkans',
      question: tx('多瑙河边的哥特人正在接受基督教。他们会接受哪一种？', 'The Goths on the Danube are turning Christian. Which kind will they take?'),
      hint: tx('给哥特人传教、把圣经译成哥特文的乌斐拉，是 340 年前后由一位亲阿里乌派的主教祝圣的。', 'Ulfilas, who preached to the Goths and put the Bible into Gothic, was made bishop around 340 by a bishop friendly to the Arians.'),
      options: [tx('尼西亚派', 'Nicene'), tx('阿里乌派', 'Arians')],
      answer: 1,
      explain: tx('哥特人、汪达尔人、伦巴第人大多成了阿里乌派。他们后来建立的王国里，统治者是阿里乌派，百姓是尼西亚派。', 'Goths, Vandals and Lombards mostly became Arian. In their later kingdoms the rulers were Arian and the people Nicene.'),
    },
    {
      region: 'egypt',
      question: tx('亚他那修 328 年当上亚历山大主教。他会安稳下去吗？', 'Athanasius became bishop of Alexandria in 328. Will he be left in peace?'),
      hint: tx('君士坦丁晚年和他的儿子们越来越倾向调和派、亲阿里乌派。', 'In his last years Constantine, and then his sons, leaned more and more to compromise and to the Arians.'),
      options: [tx('会', 'Yes'), tx('会被流放好几次', 'No, he’ll be exiled several times')],
      answer: 1,
      explain: tx('亚他那修一生被流放五次，有人说他是“亚他那修对抗全世界”。', 'Athanasius was exiled five times. People said it was “Athanasius against the world”.'),
    },
  ],
  reveal: [
    tx('约 300 位主教（传统说 318 位）通过了尼西亚信经，只有两位主教拒签，与阿里乌一起被流放。', 'About 300 bishops (318 by tradition) adopted the Nicene Creed. Only two refused, and were exiled with Arius.'),
    tx('但事情远没结束。君士坦丁晚年召回阿里乌，他的儿子君士坦提乌斯二世偏向反尼西亚派。哲罗姆后来说，整个世界醒来，惊讶地发现自己成了阿里乌派。', 'It was far from over. Constantine later recalled Arius, and his son Constantius II favoured the anti-Nicene side. The whole world, Jerome later wrote, woke up amazed to find itself Arian.'),
    tx('381 年君士坦丁堡公会议重申并扩充了尼西亚信经，帝国境内的阿里乌派从此衰落。在哥特、汪达尔、伦巴第王国里它又延续了两百多年，589 年西哥特国王雷卡雷德改宗后才渐渐消失。', 'In 381 the Council of Constantinople confirmed and extended the creed, and the Arians in the empire declined. Among Goths, Vandals and Lombards they lasted two hundred years more, fading after the Visigothic king Reccared converted in 589.'),
  ],
  newBranches: ['arian'],
  gossip: [
    { title: tx('圣诞老人的耳光', 'A slap from Santa Claus'), text: tx('传说尼西亚会上，米拉主教尼古拉（圣诞老人的原型）气得打了阿里乌一记耳光，因此被关了一夜。', 'Legend says that Nicholas, bishop of Myra and the model for Santa Claus, grew so angry at Nicaea that he slapped Arius, and was locked up for the night.'), tag: 'legend' },
    { title: tx('神学流行歌', 'A theological hit song'), text: tx('阿里乌把自己的神学写成通俗诗歌《塔利亚》，据说在亚历山大的码头工人和水手中传唱。', 'Arius put his theology into popular verse, the Thalia. Dockers and sailors in Alexandria are said to have sung it.'), tag: 'gist' },
  ],
  mapStart: { palestine: 'trunk', africa: 'trunk', gaul: 'trunk', iberia: 'trunk', armenia: 'trunk', georgia: 'trunk', persia: 'trunk' },
  mapEnd: { balkans: 'arian', ethiopia: 'trunk' },
  focus: ['alexandria', 'nicaea', 'constantinople'],
};
