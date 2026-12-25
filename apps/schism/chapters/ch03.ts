import { tx } from '../../../shared/i18n';
import type { Chapter } from '../types';
import { col } from './util';

export const ch03: Chapter = {
  id: 'ephesus',
  no: 3,
  vol: 1,
  kind: 'split',
  title: tx('以弗所：马利亚是不是“生神者”', 'Ephesus: is Mary the Mother of God?'),
  years: tx('428–489 年', '428–489'),
  place: tx('君士坦丁堡、亚历山大、以弗所', 'Constantinople, Alexandria, Ephesus'),
  intro: [
    tx('尼西亚说清了圣子是神。下一个问题来了：神成为人以后，耶稣身上的神和人是什么关系？', 'Nicaea settled that the Son is God. Now the next question: when God became man, how did the divine and the human in Jesus belong together?'),
    tx('吵架的导火索是一个称呼。君士坦丁堡的新牧首聂斯托利不肯叫马利亚“生神者”（Theotokos），说只能叫“基督之母”。', 'A title lit the fuse. Nestorius, the new patriarch of Constantinople, would not call Mary Theotokos, “God-bearer”; she was only the “mother of Christ”.'),
  ],
  background: [
    { title: tx('两个学派', 'Two schools'), text: tx('亚历山大学派重“合一”，读经爱讲寓意；安提阿学派重“区分”，读经重字面和历史。', 'Alexandria stressed unity and read the Bible for hidden meanings. Antioch stressed the distinction and read it literally and historically.'), tag: 'gist' },
    { title: tx('两座城的面子', 'Two proud cities'), text: tx('381 年起君士坦丁堡排在罗马之后、位居第二，老牌的亚历山大很不服气。', 'From 381 Constantinople ranked second after Rome. Old Alexandria did not like that at all.'), tag: 'gist' },
  ],
  sides: [
    { id: 'nestorius', name: tx('聂斯托利一方', 'Nestorius’ side'), who: tx('君士坦丁堡牧首聂斯托利，安提阿学派', 'Nestorius, patriarch of Constantinople; the school of Antioch'), color: col('east') },
    { id: 'cyril', name: tx('西里尔一方', 'Cyril’s side'), who: tx('亚历山大牧首西里尔，亚历山大学派', 'Cyril, patriarch of Alexandria; the school of Alexandria'), color: col('trunk') },
  ],
  speeches: [
    { name: tx('聂斯托利', 'Nestorius'), title: tx('君士坦丁堡牧首', 'Patriarch of Constantinople'), city: 'constantinople', side: 'nestorius', text: tx('神性不会被生。马利亚生的是那与神结合的人。叫她“基督之母”可以，叫“生神者”，就像说神有一个母亲。', 'The Godhead cannot be born. Mary bore the man who was joined to God. Call her “mother of Christ”, but “God-bearer” sounds as if God had a mother.'), plain: tx('神是永恒的，不可能被人生出来。马利亚生的是耶稣这个人，神住在他里面。叫她“基督的母亲”行，叫“神的母亲”就过头了。', 'God is eternal and cannot be born of a woman. Mary bore the man Jesus, in whom God dwelt. “Mother of Christ” is fine, “Mother of God” goes too far.'), tag: 'gist' },
    { name: tx('西里尔', 'Cyril'), title: tx('亚历山大牧首', 'Patriarch of Alexandria'), city: 'alexandria', side: 'cyril', text: tx('马利亚所生的若不是神，十字架上死的也就不是神，我们便没有得救。成为肉身的道，始终是同一位。', 'If the one born of Mary was not God, then the one who died on the cross was not God, and we are not saved. The Word made flesh is always one and the same.'), plain: tx('耶稣就是神本人成了人，不是神和一个人搭伙。马利亚生的若不是神，死在十字架上的也就不是神，救恩就落空了。', 'Jesus is God himself become man, not God in partnership with a man. If Mary did not bear God, then it was not God who died on the cross, and there is no salvation.'), tag: 'gist' },
    { name: tx('约翰', 'John'), title: tx('安提阿牧首', 'Patriarch of Antioch'), city: 'antioch', side: 'nestorius', text: tx('我们还在路上，你们就开会把人定了罪？那我们另开一个会，把西里尔也革掉！', 'We were still on the road, and you had already met and condemned him? Then we’ll hold our own council and depose Cyril too!'), tag: 'gist' },
    { name: tx('狄奥多西二世', 'Theodosius II'), title: tx('东罗马皇帝', 'Eastern Roman emperor'), city: 'ephesus', side: '-', text: tx('两个会议互相革职？那就把聂斯托利、西里尔都先关起来。', 'Two councils that depose each other? Then lock up both Nestorius and Cyril for now.'), tag: 'gist' },
  ],
  claims: [
    { text: tx('马利亚是“生神者”。', 'Mary is Theotokos, the “God-bearer”.'), plain: tx('马利亚可以叫“神的母亲”。', 'Mary may be called the Mother of God.'), side: 'cyril', why: tx('以弗所会议确认的称号，至今是天主教、东正教、东方正统教会共同的用语。', 'The title confirmed at Ephesus, still shared by the Catholic, Eastern Orthodox and Oriental Orthodox churches.') },
    { text: tx('神性不能被生，也不能受苦，受苦的是人性。', 'The Godhead can neither be born nor suffer. What suffered was the humanity.'), plain: tx('神不会出生也不会受苦，出生受苦的是耶稣作为人的那一面。', 'God is not born and does not suffer. It was Jesus as a man who was born and suffered.'), side: 'nestorius', why: tx('安提阿学派要保护神的不变性，所以把受苦归给人性。', 'The school of Antioch wanted to protect God’s unchanging nature, so it put the suffering on the human side.') },
    { text: tx('要把基督的神性和人性清楚分开，就像神住在一座殿里。', 'Keep Christ’s divinity and humanity clearly apart, as when God dwells in a temple.'), side: 'nestorius', why: tx('安提阿学派常用“殿”的比喻；对手说这把基督分成了两个人，聂斯托利本人否认。', 'Antioch often used the image of the temple. Opponents said it split Christ into two persons; Nestorius denied that.') },
    { text: tx('成为肉身的道是同一个主体，生下来、受苦的都是他。', 'The Word made flesh is one subject: it is he who was born and he who suffered.'), plain: tx('耶稣就是神本人，出生的、受苦的是同一位。', 'Jesus is God himself. The one who was born and the one who suffered are the same.'), side: 'cyril', why: tx('西里尔的核心：救主必须是同一位，才能把神性带给人。', 'The heart of Cyril’s case: only if the saviour is one and the same can he bring God’s life to us.') },
    { text: tx('读圣经要重视字面和历史。', 'Read the Bible for its literal and historical sense.'), plain: tx('读圣经先弄清字面意思和当时的历史。', 'First find out what the words say and what was going on at the time.'), side: 'nestorius', why: tx('安提阿学派的读经方法。', 'How the school of Antioch read the Bible.') },
    { text: tx('圣经处处有灵意，要读出寓意。', 'Everywhere in the Bible lies a spiritual sense, to be read as allegory.'), plain: tx('圣经背后处处藏着象征意义，要读出言外之意。', 'Symbols lie hidden all through the Bible. Read between the lines.'), side: 'cyril', why: tx('亚历山大学派从奥利金以来的传统。', 'The tradition of Alexandria since Origen.') },
  ],
  vote: {
    question: tx('以弗所会议革除了聂斯托利。你跟谁走？', 'The council of Ephesus has deposed Nestorius. Whom do you follow?'),
    history: tx('会议支持西里尔，聂斯托利被革职流放。波斯的东方教会后来被看作他那一派。', 'The council backed Cyril, and Nestorius was deposed and exiled. The Church of the East in Persia was later seen as his party.'),
    options: [
      { label: tx('跟西里尔：马利亚是生神者', 'Cyril: Mary is the God-bearer'), branch: 'trunk', fate: tx('你留在帝国教会。431 年后“生神者”成了正统，马利亚在东西方的地位都越来越高。', 'You stay in the empire’s church. After 431 “God-bearer” is orthodox, and Mary’s honour grows in East and West.') },
      { label: tx('跟聂斯托利的神学，去波斯的东方教会', 'Nestorius’ theology, in Persia’s Church of the East'), branch: 'east', fate: tx('你往东走进了波斯。东方教会在那里自成一体，几百年后它的传教士沿丝绸之路到了长安，781 年立下大秦景教流行中国碑。', 'You went east into Persia, where the Church of the East stood on its own. Centuries later its missionaries took the Silk Road to Chang’an, and in 781 they set up a famous stone there.') },
    ],
  },
  predictions: [
    {
      region: 'persia',
      question: tx('波斯的基督徒生活在罗马的死敌萨珊王朝治下。他们会接受以弗所的决定吗？', 'The Christians of Persia live under the Sasanians, Rome’s mortal enemies. Will they accept Ephesus?'),
      hint: tx('波斯王常怀疑境内的基督徒是罗马的内应，时有迫害。', 'Persian kings often suspected Christians of being Roman agents, and at times persecuted them.'),
      options: [tx('接受，与罗马保持一致', 'Yes, in step with Rome'), tx('不接受，走自己的路', 'No, they go their own way')],
      answer: 1,
      explain: tx('410 年塞琉西亚会议已让波斯教会独立组织；484 年前后又接受了安提阿派神学。和罗马的教会分开，也让波斯王相信他们不是“第五纵队”。', 'The synod of Seleucia in 410 had already given Persia its own church, and around 484 it took up the theology of Antioch. Being apart from Rome’s church also showed the king that they were no fifth column.'),
    },
    {
      region: 'syria',
      question: tx('埃德萨有一所培养波斯神职人员的神学院，讲安提阿神学。它后来怎样？', 'Edessa has a school that trains Persian clergy in the theology of Antioch. What will become of it?'),
      hint: tx('埃德萨在罗马境内，离波斯边境很近。', 'Edessa lies on Roman soil, close to the Persian border.'),
      options: [tx('一直开在罗马境内', 'It stays open under Rome'), tx('被皇帝关闭，师生迁往波斯', 'The emperor closes it, and it moves to Persia')],
      answer: 1,
      explain: tx('489 年芝诺皇帝关闭埃德萨的“波斯人学校”，师生到波斯境内的尼西比斯另办，东方教会的学术中心从此在波斯。', 'In 489 the emperor Zeno closed the “School of the Persians” at Edessa. Its teachers and students went to Nisibis in Persia, which became the centre of learning of the Church of the East.'),
    },
  ],
  reveal: [
    tx('431 年，西里尔趁安提阿一方还没到，就在以弗所开会革除了聂斯托利。以弗所居民举着火把游行，庆祝“生神者”。', 'In 431, before the party from Antioch had arrived, Cyril opened the council at Ephesus and deposed Nestorius. The people marched with torches to celebrate the “God-bearer”.'),
    tx('433 年西里尔与安提阿的约翰和解。聂斯托利被流放到埃及沙漠，死在那里。', 'In 433 Cyril and John of Antioch made peace. Nestorius was exiled to the Egyptian desert and died there.'),
    tx('东方教会在波斯扎根，后来沿丝绸之路一路向东：635 年传教士阿罗本到达长安，唐朝称之为“景教”，781 年立了《大秦景教流行中国碑》。', 'The Church of the East took root in Persia and later moved east along the Silk Road. In 635 the missionary Alopen reached Chang’an. In Tang China it was called the Luminous Religion, and in 781 it set up the Xi’an Stele.'),
    tx('东方教会不接受“聂斯托利派”这个外号，自称“东方的使徒教会”。', 'The Church of the East rejects the nickname “Nestorian” and calls itself the Apostolic Church of the East.'),
  ],
  newBranches: ['east'],
  gossip: [
    { title: tx('景教碑', 'The Xi’an Stele'), text: tx('《大秦景教流行中国碑》明朝天启年间在西安附近出土，耶稣会士见了把拓本寄回欧洲，轰动一时。碑上有汉文和叙利亚文。', 'The stone of 781 was dug up near Xi’an in the 1620s. Jesuits sent rubbings to Europe, where it caused a sensation. It bears Chinese and Syriac writing.'), tag: 'gist' },
    { title: tx('希帕提娅之死', 'The death of Hypatia'), text: tx('415 年，女哲学家希帕提娅在亚历山大被基督徒暴民杀害。西里尔对此要负多大责任，至今有争议。', 'In 415 a Christian mob in Alexandria murdered the philosopher Hypatia. How far Cyril was to blame is still disputed.'), tag: 'disputed' },
  ],
  mapEnd: { persia: 'east' },
  focus: ['ephesus', 'alexandria', 'antioch', 'constantinople'],
  inset: 'china',
  revealPins: ['ctesiphon', 'changan'],
};
