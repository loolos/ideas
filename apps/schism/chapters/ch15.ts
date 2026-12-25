import { tx } from '../../../shared/i18n';
import type { Chapter } from '../types';
import { col } from './util';

export const ch15: Chapter = {
  id: 'reformed',
  no: 15,
  vol: 4,
  kind: 'split',
  title: tx('改革宗与再洗礼派', 'Reformed and Anabaptists'),
  years: tx('1522–1566 年', '1522–1566'),
  place: tx('苏黎世、马尔堡、日内瓦', 'Zurich, Marburg, Geneva'),
  intro: [
    tx('路德在维滕堡，另一位改革者茨温利在苏黎世。两人都说“唯独圣经”，读同一句“这是我的身体”，却读出了两种意思。', 'Luther was in Wittenberg, another reformer, Zwingli, in Zurich. Both said “scripture alone”. Both read “This is my body”, and found two different meanings.'),
    tx('茨温利的学生里还有更激进的一群人：婴儿洗礼圣经里没有，那就重新洗。', 'Some of Zwingli’s pupils went further. Infant baptism isn’t in the Bible, they said, so let us be baptised again.'),
  ],
  background: [
    { title: tx('城市共和国', 'City republics'), text: tx('瑞士城市由市议会治理，改不改教是市议会投票决定的，不像德意志靠诸侯。', 'Councils governed the Swiss cities and voted on the Reformation. In Germany the princes decided.'), tag: 'gist' },
    { title: tx('雇佣兵', 'Mercenaries'), text: tx('茨温利当过随军牧师，见过瑞士雇佣兵为外国打仗死在意大利，他坚决反对雇佣兵买卖。', 'As an army chaplain Zwingli had seen Swiss mercenaries die in Italy in other people’s wars. He fiercely opposed the trade.'), tag: 'gist' },
  ],
  sides: [
    { id: 'reformed', name: tx('苏黎世与日内瓦', 'Zurich and Geneva'), who: tx('茨温利、布林格、加尔文', 'Zwingli, Bullinger, Calvin'), color: col('reformed') },
    { id: 'luther', name: tx('维滕堡', 'Wittenberg'), who: tx('路德、梅兰希顿', 'Luther, Melanchthon'), color: col('lutheran') },
    { id: 'anabaptist', name: tx('再洗礼派', 'Anabaptists'), who: tx('格列伯、萨特勒，后来的门诺·西门斯', 'Grebel, Sattler, and later Menno Simons'), color: col('anabaptist') },
  ],
  speeches: [
    { name: tx('茨温利', 'Zwingli'), title: tx('苏黎世大教堂牧师', 'Pastor at the Grossmünster, Zurich'), city: 'zurich', side: 'reformed', text: tx('“这是我的身体”里的“是”，意思是“代表”。基督的身体在天上，不在饼里。', 'In “This is my body”, “is” means “signifies”. Christ’s body is in heaven, not in the bread.'), plain: tx('耶稣说“这是我的身体”，意思是“这代表我的身体”。面包只是记号，耶稣的身体在天上。', 'Jesus meant “this stands for my body”. The bread is only a sign; his body is in heaven.'), tag: 'gist' },
    { name: tx('路德', 'Luther'), title: tx('在马尔堡会谈上', 'At the Marburg Colloquy'), city: 'marburg', side: 'luther', text: tx('他用粉笔在桌上写下“Hoc est corpus meum”（这是我的身体），掀开桌布说：经上写的是“是”！', 'He chalked “Hoc est corpus meum” (This is my body) on the table, pulled back the cloth and said: it says “is”!'), plain: tx('路德坚持：经上写的是“是”，不是“代表”，面包里真有基督。', 'Luther insists: the text says “is”, not “stands for”. Christ really is in the bread.'), tag: 'gist' },
    { name: tx('格列伯', 'Grebel'), title: tx('苏黎世的年轻人文学者', 'A young humanist in Zurich'), city: 'zurich', side: 'anabaptist', text: tx('婴儿不会认信，圣经里都是信了才受洗。1525 年 1 月 21 日晚上，我们在一户人家里彼此施洗。', 'Infants cannot profess faith, and in the Bible people believe first and are then baptised. On the evening of 21 January 1525 we baptised one another in a private house.'), tag: 'gist' },
    { name: tx('萨特勒', 'Sattler'), title: tx('前本笃会修士', 'Former Benedictine monk'), city: 'zurich', side: 'anabaptist', text: tx('信徒不拿剑、不起誓、不当官，要从世界中分别出来。（《施莱特海姆信条》，1527 年）', 'Believers bear no sword, swear no oath, hold no office, and are separated from the world. (Schleitheim Confession, 1527)'), plain: tx('信徒不当兵、不发誓、不做官，跟外面的世界划清界限。', 'Believers don’t fight, swear oaths or take public office. They keep apart from the world.'), tag: 'gist' },
    { name: tx('苏黎世市议会', 'Zurich city council'), title: tx('1527 年判决', 'Verdict of 1527'), city: 'zurich', side: 'reformed', text: tx('再洗礼者曼茨被判溺死在利马特河，他成了第一个被新教当局处死的再洗礼派。', 'The rebaptiser Felix Manz was sentenced to be drowned in the Limmat. He was the first Anabaptist put to death by Protestant authorities.'), tag: 'gist' },
    { name: tx('加尔文', 'Calvin'), title: tx('日内瓦牧师', 'Pastor in Geneva'), city: 'geneva', side: 'reformed', text: tx('神在永恒里预定了一些人得救，这是他隐秘而公义的旨意，不是人可以质问的。（《基督教要义》）', 'God predestined some to salvation from eternity. It is his hidden and just will, not for man to question. (Institutes)'), plain: tx('谁得救、谁不得救，神早就定好了；这是神的事，人没资格质问。', 'God decided long ago who is saved and who is not. That is his business, and people have no right to question it.'), tag: 'gist' },
  ],
  claims: [
    { text: tx('基督的身体真实地“在饼中、与饼同在”。', 'Christ’s body is truly present “in and with the bread”.'), plain: tx('基督的身体真的就在面包里、和面包在一起。', 'Christ’s body really is there, in and with the bread.'), side: 'luther', why: tx('路德坚持“是”就是“是”，基督的身体真实临在。', 'Luther insisted that “is” means “is”: Christ’s body is truly present.') },
    { text: tx('圣餐是纪念，饼代表基督的身体。', 'Communion is a memorial, and the bread signifies Christ’s body.'), plain: tx('圣餐是纪念，面包只是象征。', 'Communion is remembrance; the bread is only a symbol.'), side: 'reformed', why: tx('茨温利的立场；加尔文后来说基督“属灵地”临在，介于两者之间。', 'Zwingli’s position. Calvin later taught a “spiritual” presence, between the two.') },
    { text: tx('只有能认信的成年人才能受洗。', 'Only adults who can profess faith may be baptised.'), side: 'anabaptist', why: tx('“再洗礼派”是对手起的名字，他们自己认为婴儿洗礼根本不算洗礼。', '“Anabaptist” (rebaptiser) was their opponents’ name for them. To them infant baptism was no baptism at all.') },
    { text: tx('基督徒不拿剑、不起誓、不当官。', 'Christians bear no sword, swear no oath and hold no office.'), side: 'anabaptist', why: tx('这让他们被所有当局视为危险分子，今天门诺会仍是和平主义教会。', 'This made them dangerous in the eyes of every government. Mennonites are still a peace church.') },
    { text: tx('教堂里的圣像和管风琴都要拆掉，敬拜只用圣经里有的。', 'Take images and organs out of the churches. Worship only with what is in the Bible.'), side: 'reformed', why: tx('苏黎世 1524 年清除圣像，大教堂的管风琴也拆了。', 'Zurich removed its images in 1524, and the Grossmünster’s organ went too.') },
    { text: tx('圣像和音乐可以保留，只要不违背圣经。', 'Images and music may stay, as long as they don’t go against the Bible.'), side: 'luther', why: tx('路德宗教堂保留了祭坛画和音乐，后来出了巴赫。', 'Lutheran churches kept altarpieces and music. Later they produced Bach.') },
  ],
  vote: {
    question: tx('马尔堡会谈破裂，苏黎世出现了再洗礼。你站哪边？', 'The Marburg talks have failed, and Zurich has seen rebaptism. Where do you stand?'),
    history: tx('瑞士城市和荷兰、苏格兰走向改革宗，路德宗守住北德，再洗礼派是被追捕的少数，南欧留在罗马。', 'Swiss cities, the Netherlands and Scotland went Reformed. Lutherans held northern Germany, Anabaptists were a hunted minority, and southern Europe stayed with Rome.'),
    options: [
      { label: tx('苏黎世和日内瓦的改革宗', 'The Reformed of Zurich and Geneva'), branch: 'reformed', fate: tx('你成了改革宗。从日内瓦出发，你的教会传到了法国（胡格诺派）、荷兰、苏格兰（长老会），后来又跟着清教徒到了新英格兰。', 'You became Reformed. From Geneva your church spread to France (the Huguenots), the Netherlands and Scotland (the Presbyterians), and later with the Puritans to New England.') },
      { label: tx('维滕堡的路德宗', 'The Lutherans of Wittenberg'), branch: 'lutheran', fate: tx('你站在路德宗一边。马尔堡会谈没谈拢，路德宗和改革宗几百年各走各的，直到 1973 年《洛伊恩贝格协议》才互认圣餐。', 'You stood with the Lutherans. After Marburg, Lutherans and Reformed went separate ways for centuries. Only in 1973, in the Leuenberg Agreement, did they accept each other’s communion.') },
      { label: tx('再洗礼派', 'Anabaptists'), branch: 'anabaptist', fate: tx('你成了再洗礼派，被天主教和新教两边追捕。你的同道后来分成门诺会、阿米什、胡特尔派，很多人一路迁到了北美。', 'You became an Anabaptist, hunted by Catholics and Protestants alike. Your people later became Mennonites, Amish and Hutterites, and many moved all the way to North America.') },
      { label: tx('还是留在罗马', 'Still with Rome'), branch: 'trunk', fate: tx('你留在罗马。新教这边自己吵成了好几派，在天主教一方看来，这正说明离开教会就会四分五裂。', 'You stayed with Rome. The Protestants quarrelled themselves into several groups. To Catholics this proved that whoever leaves the church falls apart.') },
    ],
  },
  predictions: [
    {
      region: 'scotland',
      question: tx('苏格兰的宗教改革会走哪条路？', 'Which way will the Scottish Reformation go?'),
      hint: tx('苏格兰改革家诺克斯流亡时在日内瓦待了好几年。', 'The Scottish reformer Knox spent several years of exile in Geneva.'),
      options: [tx('路德宗', 'Lutherans'), tx('改革宗（长老会）', 'Reformed (Presbyterian)')],
      answer: 1,
      explain: tx('1560 年苏格兰议会通过改革宗信条，苏格兰教会由长老治理，不设主教，这就是长老会。', 'In 1560 the Scottish parliament adopted a Reformed confession. Elders (“presbyters”) run the church, without bishops.'),
    },
    {
      region: 'lowlands',
      question: tx('尼德兰北部会怎样？', 'What will happen in the northern Netherlands?'),
      hint: tx('尼德兰的统治者是西班牙的天主教国王腓力二世。', 'Their ruler was the Catholic king of Spain, Philip II.'),
      options: [tx('留在天主教', 'They stay Catholic'), tx('改革宗', 'Reformed')],
      answer: 1,
      explain: tx('北方反抗西班牙，加尔文宗成了独立运动的旗帜；南部（今比利时）留在天主教。', 'The north rebelled against Spain, and Calvinism became the banner of independence. The south, now Belgium, stayed Catholic.'),
    },
    {
      region: 'gaul',
      question: tx('法国会变成新教国家吗？', 'Will France become Protestant?'),
      hint: tx('加尔文是法国人，许多法国贵族改信了他的教导。', 'Calvin was French, and many French nobles took up his teaching.'),
      options: [tx('会', 'Yes'), tx('不会，但留下大批胡格诺派', 'No, but many Huguenots remain')],
      answer: 1,
      explain: tx('1572 年圣巴托罗缪大屠杀；1598 年南特敕令给胡格诺派有限宽容，1685 年又被路易十四废除。', 'In 1572 came the St Bartholomew’s Day massacre. The Edict of Nantes in 1598 gave Huguenots limited toleration, and Louis XIV revoked it in 1685.'),
    },
  ],
  reveal: [
    tx('1529 年马尔堡会谈，路德与茨温利在 15 条里谈拢了 14 条，唯独圣餐谈崩。新教从此分成路德宗与改革宗两大家。', 'At Marburg in 1529 Luther and Zwingli agreed on 14 points out of 15. Only communion failed. Protestants were now two families, Lutheran and Reformed.'),
    tx('1531 年茨温利随军战死。日内瓦的加尔文接过旗帜，1549 年与苏黎世的布林格签订苏黎世协议，瑞士改革宗统一。日内瓦成了“新教的罗马”。', 'Zwingli died in battle in 1531. Calvin in Geneva took up the banner, and in 1549 agreed with Bullinger of Zurich, uniting the Swiss Reformed. Geneva became the “Protestant Rome”.'),
    tx('再洗礼派被天主教、路德宗、改革宗一起迫害，数千人殉道。1534–1535 年明斯特的激进派建立“新耶路撒冷”，被围剿后，弗里斯兰的门诺·西门斯把余众带回和平主义，这就是门诺会。', 'Catholics, Lutherans and Reformed all persecuted the Anabaptists, and thousands died. In 1534–1535 radicals set up a “New Jerusalem” in Münster. After it was crushed, Menno Simons of Friesland led the rest back to peace. They are the Mennonites.'),
  ],
  newBranches: ['reformed', 'anabaptist'],
  gossip: [
    { title: tx('一根香肠', 'A sausage'), text: tx('1522 年大斋期，苏黎世一位印刷商请工人吃香肠。茨温利在场没吃，却讲道为他们辩护，瑞士宗教改革由此开始。', 'In Lent 1522 a Zurich printer gave his workers sausages. Zwingli was there and ate none, but defended them in a sermon. So the Swiss Reformation began.'), tag: 'gist' },
    { title: tx('二十六岁', 'Twenty-six'), text: tx('加尔文是法国人，本名 Jean Cauvin。1536 年《基督教要义》初版问世时，他才 26 岁。', 'Calvin was French, born Jean Cauvin. When the first edition of his Institutes came out in 1536 he was only 26.'), tag: 'gist' },
  ],
  mapEnd: { swiss: 'reformed', scotland: 'reformed', lowlands: 'reformed' },
  focus: ['zurich', 'marburg', 'geneva', 'wittenberg'],
};
