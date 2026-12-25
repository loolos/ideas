import { tx } from '../../../shared/i18n';
import type { Chapter } from '../types';
import { col } from './util';

export const ch20: Chapter = {
  id: 'methodists',
  no: 20,
  vol: 5,
  kind: 'mixed',
  title: tx('卫理宗与高低教会', 'Methodists, High Church and Low Church'),
  years: tx('1738–1845 年', '1738–1845'),
  place: tx('伦敦、布里斯托尔、牛津', 'London, Bristol, Oxford'),
  intro: [
    tx('18 世纪的英国国教会四平八稳，讲道是冷静的道德劝勉，“热情”是个贬义词。可新的工业城市里挤满了没人管的矿工和工人。', 'The Church of England in the 18th century was calm and even. Sermons gave sober moral advice, and “enthusiasm” was a dirty word. But the new industrial towns were full of miners and workers nobody cared for.'),
    tx('国教会内部先后冒出两股力量：一股往外走，走到田野里讲道；一股往回走，找回古老的礼仪和使徒传统。', 'Two forces rose inside the church. One went outwards, to preach in the fields. One went back, to recover the old liturgy and the tradition of the apostles.'),
  ],
  background: [
    { title: tx('工业革命', 'The Industrial Revolution'), text: tx('曼彻斯特、伯明翰这些新城市人口暴增，教区却还是中世纪划的，很多工人一辈子没进过教堂。', 'New cities such as Manchester and Birmingham exploded, while parishes still followed medieval lines. Many workers never set foot in a church.'), tag: 'gist' },
    { title: tx('高、低、广', 'High, Low, Broad'), text: tx('“高教会”重主教、礼仪、圣事；“低教会”重个人信仰与讲道；后来又有讲理性、宽容的“广教会”。', '“High Church” stressed bishops, liturgy and sacraments, “Low Church” personal faith and preaching. Later came a “Broad Church” of reason and tolerance.'), tag: 'gist' },
  ],
  sides: [
    { id: 'low', name: tx('低教会与卫理会', 'Low Church and Methodists'), who: tx('约翰·卫斯理、怀特菲尔德、福音派', 'John Wesley, Whitefield, the evangelicals'), color: col('methodist') },
    { id: 'high', name: tx('高教会与国教建制', 'High Church and establishment'), who: tx('基布尔、纽曼、蒲赛，以及国教会的主教们', 'Keble, Newman, Pusey, and the bishops of the national church'), color: col('anglican') },
  ],
  speeches: [
    { name: tx('约翰·卫斯理', 'John Wesley'), title: tx('国教会牧师', 'Church of England clergyman'), city: 'london', side: 'low', text: tx('1738 年 5 月 24 日晚上，在奥尔德斯门街的聚会上，我觉得我的心奇妙地温暖起来。', 'On the evening of 24 May 1738, at a meeting in Aldersgate Street, I felt my heart strangely warmed.'), plain: tx('那天晚上，他突然真切地感到神赦免了他，从此像变了一个人。', 'That night he suddenly felt for certain that God had forgiven him. It changed him for good.'), tag: 'quote' },
    { name: tx('约翰·卫斯理', 'John Wesley'), title: tx('露天讲道者', 'Open-air preacher'), city: 'bristol', side: 'low', text: tx('我把全世界看作我的教区。', 'I look upon all the world as my parish.'), plain: tx('不管哪个教区，哪里有人我就去哪里讲道。', 'Whatever the parish, wherever there are people, I’ll go and preach.'), tag: 'quote' },
    {
      name: tx('巴特勒', 'Butler'),
      title: tx('布里斯托尔主教', 'Bishop of Bristol'),
      city: 'bristol',
      side: 'high',
      text: tx('先生，自称得了圣灵的特别启示和恩赐，是一件可怕的事，非常可怕的事。（对卫斯理说）', 'Sir, the pretending to extraordinary revelations and gifts of the Holy Ghost is a horrid thing, a very horrid thing. (To Wesley)'), plain: tx('主教警告卫斯理：自称有圣灵的特别启示，是很危险的狂热。', 'The bishop warns Wesley that claiming special messages from the Holy Spirit is dangerous fanaticism.'),
      tag: 'quote',
    },
    { name: tx('基布尔', 'Keble'), title: tx('牛津诗人、牧师', 'Oxford poet and priest'), city: 'oxford', side: 'high', text: tx('1833 年讲道《全国叛教》：国会无权随意撤并主教区，教会的权柄来自使徒，不来自国家。', 'His sermon “National Apostasy”, 1833: Parliament has no right to abolish bishoprics as it likes. The church’s authority comes from the apostles, not the state.'), plain: tx('国会凭什么随便撤掉主教区？教会的权力是使徒一代代传下来的，不是政府给的。', 'Who is Parliament to scrap bishoprics? The church has its power from the apostles, handed down, not from the government.'), tag: 'gist' },
    { name: tx('纽曼', 'Newman'), title: tx('牛津圣玛利亚堂牧师', 'Vicar of St Mary’s, Oxford'), city: 'oxford', side: 'high', text: tx('《三十九条信纲》并不反对古老的大公信仰，可以按大公的意思来读。（《时代书册》第 90 号，1841 年）', 'The Thirty-nine Articles do not oppose the ancient catholic faith, and can be read in a catholic sense. (Tract 90, 1841)'), plain: tx('英国国教的信条，其实可以按天主教的意思来理解。', 'The articles of the English church can in fact be understood in a Catholic way.'), tag: 'gist' },
  ],
  claims: [
    { text: tx('人要有亲身的悔改和得救的确据，心被温暖。', 'People need their own conversion and assurance of salvation, a heart that is warmed.'), plain: tx('人要亲身经历悔改，心里确信自己得救了。', 'You must live through conversion yourself, and know in your heart that you are saved.'), side: 'low', why: tx('卫斯理的“奥尔德斯门经验”成了福音派的典范。', 'Wesley’s “Aldersgate experience” became the model for evangelicals.') },
    { text: tx('主教的权柄来自使徒统绪，不来自国家。', 'Bishops have their authority from the apostolic succession, not the state.'), plain: tx('主教是从使徒那里一代代按立下来的，权柄不靠国家。', 'Bishops were ordained one after another since the apostles. They don’t need the state for their authority.'), side: 'high', why: tx('牛津运动的出发点。', 'The starting point of the Oxford Movement.') },
    { text: tx('到田野、矿场去露天讲道，哪里有人就去哪里。', 'Preach in fields and mines, wherever the people are.'), side: 'low', why: tx('1739 年卫斯理跟着怀特菲尔德在布里斯托尔郊外的矿区第一次露天讲道。', 'In 1739, following Whitefield, Wesley first preached outdoors, near the mines outside Bristol.') },
    { text: tx('恢复蜡烛、法衣、每周圣餐和古老的礼仪。', 'Bring back candles, vestments, weekly communion and the old liturgy.'), side: 'high', why: tx('牛津运动的第二代把这些带回了许多教区，被反对者骂作“偷偷回罗马”。', 'The second generation of the Oxford Movement took these into many parishes. Opponents called it creeping back to Rome.') },
    { text: tx('平信徒也可以讲道，组成小组互相督促。', 'Lay people may preach too, and meet in small groups to keep each other on track.'), side: 'low', why: tx('卫理会的“班会”和平信徒讲道者，是它能迅速扩张的秘诀。', '“Class meetings” and lay preachers were the secret of Methodism’s fast growth.') },
    { text: tx('圣公会是大公教会的一枝，和罗马、东正教同根。', 'Anglicanism is a branch of the catholic church, from one root with Rome and Orthodoxy.'), plain: tx('英国国教和天主教、东正教是同一棵树上的枝子。', 'The English church, the Catholics and the Orthodox are branches of one tree.'), side: 'high', why: tx('高教会的“分枝论”，和这棵树的画法颇有几分相似。', 'The High Church “branch theory”, rather like the way this tree is drawn.') },
  ],
  vote: {
    question: tx('你是 1840 年代英格兰国教会的信徒。你偏向哪边？', 'You belong to the Church of England in the 1840s. Which way do you lean?'),
    history: tx('三股力量都留了下来：卫理会自立门户，高教会和低教会在圣公会里并存到今天。', 'All three lasted. The Methodists went their own way, and High and Low Church still live side by side in Anglicanism.'),
    options: [
      { label: tx('卫理会：心被温暖，到外面去讲道', 'Methodists: a warmed heart, and preaching outdoors'), branch: 'methodist', fate: tx('你跟着卫斯理走进田野和矿场。卫斯理到死都说自己是国教会的人，但他死后不久，卫理会就自立成了一个宗派。', 'You followed Wesley into the fields and mines. To his dying day he called himself a Church of England man. Soon after his death the Methodists became a church of their own.') },
      { label: tx('高教会：古老礼仪与使徒统绪', 'High Church: old liturgy and apostolic succession'), branch: 'anglican', fate: tx('你成了高教会派。你的教堂又点起了蜡烛、穿起了法衣，有人骂你们“天主教化”；纽曼本人 1845 年就改宗了天主教。', 'You became High Church. Candles and vestments returned to your church, and some called you papists. Newman himself became a Catholic in 1845.') },
      { label: tx('低教会：留在国教会里做福音派', 'Low Church: an evangelical inside the national church'), branch: 'anglican', fate: tx('你留在国教会里做福音派。你的前辈威伯福斯那一群人，曾在国会里为废除奴隶贸易奔走了几十年。', 'You stayed as an evangelical. Wilberforce and his friends before you had worked in Parliament for decades to end the slave trade.') },
    ],
  },
  predictions: [
    {
      region: 'england',
      question: tx('卫斯理生前一直要追随者留在国教会。他死后，卫理会会怎样？', 'All his life Wesley wanted his followers to stay in the national church. What will happen after his death?'),
      hint: tx('主教们不肯为卫理会的讲道者按立圣职，卫斯理 1784 年自己为美国按立了监督。', 'The bishops would not ordain Methodist preachers. In 1784 Wesley himself ordained a superintendent for America.'),
      options: [tx('一直留在国教会', 'They stay in the national church'), tx('脱离国教会', 'They leave the national church')],
      answer: 1,
      explain: tx('卫斯理 1791 年去世，1795 年英国卫理会正式脱离国教会。', 'Wesley died in 1791. In 1795 the British Methodists formally separated.'),
    },
    {
      region: 'italy',
      question: tx('牛津运动的领袖纽曼，最后去了哪里？', 'Where did Newman, leader of the Oxford Movement, end up?'),
      hint: tx('他越读早期教父，越觉得罗马才是古代教会的延续。', 'The more he read the early fathers, the more he felt that Rome was the heir of the ancient church.'),
      options: [tx('留在圣公会', 'He stayed Anglican'), tx('加入天主教', 'He became a Catholic')],
      answer: 1,
      explain: tx('1845 年纽曼加入天主教，1879 年被封为枢机，2019 年被教宗方济各封为圣人。', 'Newman became a Catholic in 1845 and a cardinal in 1879. Pope Francis made him a saint in 2019.'),
    },
  ],
  reveal: [
    tx('卫斯理一生骑马约 25 万英里、讲道四万多次，听众主要是矿工和工人。卫理会在北美随移民爆发式成长，1784 年美国卫理圣公会成立；英国卫理会 1795 年脱离国教会。', 'Wesley rode about 250,000 miles and preached over 40,000 sermons, mostly to miners and workers. Methodism exploded in America with the settlers. The Methodist Episcopal Church was founded there in 1784, and the British Methodists separated in 1795.'),
    tx('1833 年基布尔讲道揭开牛津运动。高教会派恢复了礼仪，也重建了修会；福音派则推动了废奴，福音派议员威尔伯福斯奋斗几十年，1807 年英国废除奴隶贸易。', 'Keble’s sermon opened the Oxford Movement in 1833. High Church people restored the liturgy and religious orders. Evangelicals drove the fight against slavery. After decades of work by the MP Wilberforce, Britain ended its slave trade in 1807.'),
    tx('高、低、广三派今天仍并存于普世圣公宗之内。', 'High, Low and Broad still live side by side in the Anglican Communion.'),
    tx('树长到这里，这个游戏就结束了。但它今天还在长：五旬节运动、非洲和亚洲的独立教会……那是另一个故事。', 'The tree goes on growing: Pentecostals, independent churches in Africa and Asia… That is another story.'),
  ],
  newBranches: ['methodist'],
  gossip: [
    { title: tx('循规蹈矩的人', 'Men of method'), text: tx('牛津“圣社”的同学嘲笑卫斯理兄弟生活处处讲方法，叫他们 Methodists，“循道者”，后来成了正式名称。', 'Fellow students mocked the Wesleys’ “Holy Club” at Oxford for doing everything by method, and called them Methodists. It became the official name.'), tag: 'gist' },
    { title: tx('六千首圣诗', 'Six thousand hymns'), text: tx('约翰的弟弟查理·卫斯理写了六千多首圣诗，圣诞歌《听啊，天使高声唱》就是他写的。', 'John’s brother Charles Wesley wrote over six thousand hymns, among them the carol Hark! The Herald Angels Sing.'), tag: 'gist' },
  ],
  mapEnd: {},
  focus: ['london', 'bristol', 'oxford'],
};
