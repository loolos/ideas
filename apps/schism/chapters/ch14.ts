import { tx } from '../../../shared/i18n';
import type { Chapter } from '../types';
import { col } from './util';

export const ch14: Chapter = {
  id: 'luther',
  no: 14,
  vol: 4,
  kind: 'split',
  title: tx('路德：唯独信心', 'Luther: by faith alone'),
  years: tx('1517–1555 年', '1517–1555'),
  place: tx('维滕堡、沃尔姆斯、奥格斯堡', 'Wittenberg, Worms, Augsburg'),
  intro: [
    tx('1517 年，一位多明我会士在萨克森边境叫卖赎罪券，为重建罗马的圣伯多禄大殿筹款。', 'In 1517 a Dominican sold indulgences on the borders of Saxony, to raise money for the new St Peter’s in Rome.'),
    tx('维滕堡大学的神学教授、奥古斯丁会修士马丁·路德写了九十五条论纲。他想要的是一场辩论，得到的却是一场改变欧洲的革命。', 'Martin Luther, an Augustinian friar and professor at Wittenberg, wrote ninety-five theses. He wanted a debate. He got a revolution that changed Europe.'),
  ],
  background: [
    { title: tx('印刷机', 'The printing press'), text: tx('古腾堡 1450 年代发明活字印刷。路德的小册子几周就能传遍德意志，1520 年代他是全欧洲最畅销的作者。', 'Gutenberg had invented movable type in Europe in the 1450s. Luther’s pamphlets crossed Germany in weeks, and in the 1520s he was the best-selling author in Europe.'), tag: 'gist' },
    { title: tx('钱的去向', 'Where the money went'), text: tx('那批赎罪券的钱一半给罗马建圣伯多禄大殿，一半给美因茨大主教还富格尔银行的债，他借钱买了大主教职位。', 'Half paid for St Peter’s in Rome. The other half went to the Fugger bank, from which the archbishop of Mainz had borrowed to buy his office.'), tag: 'gist' },
  ],
  sides: [
    { id: 'luther', name: tx('路德一方', 'Luther’s side'), who: tx('路德、梅兰希顿、萨克森选侯', 'Luther, Melanchthon, the elector of Saxony'), color: col('lutheran') },
    { id: 'rome', name: tx('罗马一方', 'Rome’s side'), who: tx('教宗利奥十世、神学家埃克、皇帝查理五世', 'Pope Leo X, the theologian Eck, the emperor Charles V'), color: col('trunk') },
  ],
  speeches: [
    { name: tx('台彻尔', 'Tetzel'), title: tx('赎罪券推销者', 'Seller of indulgences'), city: 'wittenberg', side: 'rome', text: tx('钱币叮当一声落进箱，灵魂就从炼狱里跳出来！', 'As soon as the coin in the coffer rings, the soul from purgatory springs!'), tag: 'legend' },
    {
      name: tx('路德', 'Luther'),
      title: tx('维滕堡大学神学教授', 'Professor of theology at Wittenberg'),
      city: 'wittenberg',
      side: 'luther',
      text: tx('我们的主和师傅耶稣基督说“你们应当悔改”，是要信徒一生都悔改。（《九十五条论纲》第 1 条）', 'When our Lord and Master Jesus Christ said “Repent”, he willed the entire life of believers to be one of repentance. (Ninety-five Theses, no. 1)'), plain: tx('悔改不是去神父那里做一次补赎就完事，而是一辈子天天改过。', 'Repentance isn’t one penance and done. It means changing every day, all your life.'),
      tag: 'quote',
    },
    { name: tx('利奥十世', 'Leo X'), title: tx('罗马教宗', 'Pope in Rome'), city: 'rome', side: 'rome', text: tx('主啊，起来，审判你自己的案件！一头野猪闯进了你的葡萄园。（1520 年诏书）', 'Arise, O Lord, and judge your own cause! A wild boar has broken into your vineyard. (Bull of 1520)'), plain: tx('教宗把路德比作闯进葡萄园乱拱的野猪，求神出手收拾他。', 'The pope compares Luther to a boar rooting up a vineyard, and asks God to deal with him.'), tag: 'quote' },
    {
      name: tx('路德', 'Luther'),
      title: tx('在沃尔姆斯帝国会议上', 'At the Diet of Worms'),
      city: 'worms',
      side: 'luther',
      text: tx('除非用圣经和明白的理由说服我，我的良心被神的话语捆住。我不能、也不愿撤回什么。愿神帮助我，阿们。（“这是我的立场”一句可能是后人加的）', 'Unless I am convinced by scripture and plain reason, my conscience is captive to the Word of God. I cannot and will not recant anything. God help me. Amen. (“Here I stand” was probably added later)'), plain: tx('你们拿圣经说服我，我就认错；拿不出来，我的良心只听神的话，一个字也不收回。', 'Show me from the Bible and I’ll admit I’m wrong. If you can’t, my conscience obeys God alone, and I take back nothing.'),
      tag: 'quote',
    },
    {
      name: tx('查理五世', 'Charles V'),
      title: tx('神圣罗马皇帝', 'Holy Roman emperor'),
      city: 'worms',
      side: 'rome',
      text: tx('一个修士凭自己的意见，反对一千多年来整个基督教世界，他一定是错的。', 'A single friar who goes against all Christendom for a thousand years must be wrong.'), plain: tx('一个修士一个人说的，怎么可能比一千年来所有基督徒都对？', 'How can one friar be more right than every Christian for a thousand years?'),
      tag: 'quote',
    },
  ],
  claims: [
    { text: tx('人称义唯独因着信，不是靠行为。', 'A person is justified by faith alone, not by works.'), plain: tx('人得救靠的是相信，不是靠做好事攒功劳。', 'You are saved by believing, not by earning merit with good deeds.'), side: 'luther', why: tx('路德的核心发现，来自他读《罗马书》。', 'Luther’s central discovery, from reading the Letter to the Romans.') },
    { text: tx('信心、望德、爱德和善功一同参与称义。', 'Faith, hope, love and good works all have a part in justification.'), plain: tx('得救要靠信，也要靠爱和善行一起配合。', 'To be saved you need faith, together with love and good deeds.'), side: 'rome', why: tx('这是后来特利腾会议明确的立场。', 'Later the clear position of the Council of Trent.') },
    { text: tx('圣经是最终权威，教宗和公会议都可能犯错。', 'The Bible is the final authority. Popes and councils can err.'), side: 'luther', why: tx('1519 年莱比锡辩论中，埃克逼路德说出了“公会议也会错”。', 'In the Leipzig debate of 1519 Eck drove Luther to say that councils too can err.') },
    { text: tx('圣经要在教会的传统和训导中解释。', 'The Bible must be read within the church’s tradition and teaching.'), plain: tx('圣经怎么解释，要听教会和传统的。', 'What the Bible means is for the church and its tradition to say.'), side: 'rome', why: tx('罗马认为，脱离传统各人自己解经，只会四分五裂。', 'Rome held that if everyone reads alone, without tradition, all will fall apart.') },
    { text: tx('所有受洗的信徒都是祭司。', 'All baptised believers are priests.'), plain: tx('普通信徒和神父一样，能直接到神面前，不需要神职人员当中间人。', 'Ordinary believers can come straight to God as a priest does, with no clergy in between.'), side: 'luther', why: tx('“信徒皆祭司”，出自 1520 年的《致德意志基督徒贵族书》。', 'The “priesthood of all believers”, from To the Christian Nobility (1520).') },
    { text: tx('赎罪券是教会从基督和圣人的功德宝库中分施的恩典。', 'Indulgences are grace that the church hands out from the treasury of merits of Christ and the saints.'), plain: tx('教会有基督和圣人攒下的“功德库”，可以分给你抵罪。', 'Christ and the saints have built up a store of merit. The church can give you a share against your penalties.'), side: 'rome', why: tx('中世纪晚期的赎罪券神学；滥用被特利腾会议整顿，赎罪券本身至今保留。', 'The late medieval theology of indulgences. Trent dealt with the abuses; indulgences themselves still exist.') },
  ],
  vote: {
    question: tx('沃尔姆斯会议之后，你跟谁走？', 'After the Diet of Worms, whom do you follow?'),
    history: tx('北德意志和北欧大多改信路德宗，南德和奥地利留在罗马。', 'Most of northern Germany and the North became Lutheran. Southern Germany and Austria mostly stayed with Rome.'),
    options: [
      { label: tx('跟路德：唯独信心，唯独圣经', 'Luther: faith alone, scripture alone'), branch: 'lutheran', fate: tx('你成了路德宗。1555 年奥格斯堡和约承认了路德宗，但规定“教随国定”：你信什么，要看你的诸侯信什么。', 'You became a Lutheran. The Peace of Augsburg in 1555 recognised you, but the ruler’s faith was the land’s faith: what you believe depends on your prince.') },
      { label: tx('留在罗马', 'Stay with Rome'), branch: 'trunk', fate: tx('你留在罗马。几十年后的特利腾会议回应了路德，天主教会从内部开始改革。', 'You stayed with Rome. Decades later the Council of Trent answered Luther, and the Catholic Church began to reform from within.') },
    ],
  },
  predictions: [
    {
      region: 'nordic',
      question: tx('瑞典和丹麦会走哪条路？', 'Which way will Sweden and Denmark go?'),
      hint: tx('北欧的国王们缺钱，教会拥有大片土地。', 'The kings of the North needed money, and the church had a lot of land.'),
      options: [tx('留在罗马', 'Stay with Rome'), tx('成为路德宗', 'They become Lutheran')],
      answer: 1,
      explain: tx('瑞典的古斯塔夫·瓦萨（1527 年起）和丹麦（1536 年）都由国王主导改信路德宗、没收教产，北欧从此是路德宗的天下。', 'In Sweden (from 1527 under Gustav Vasa) and Denmark (1536) the kings led the change and took the church’s land. The North has been Lutheran ever since.'),
    },
    {
      region: 'baltic',
      question: tx('条顿骑士团的普鲁士呢？', 'And Prussia, the state of the Teutonic Knights?'),
      hint: tx('大团长阿尔布雷希特亲自去维滕堡见过路德。', 'Grand Master Albrecht had gone to Wittenberg himself to see Luther.'),
      options: [tx('留在罗马', 'Stay with Rome'), tx('变成路德宗', 'It becomes Lutheran')],
      answer: 1,
      explain: tx('1525 年阿尔布雷希特改信路德宗，把骑士团国家变成世俗的普鲁士公国。利沃尼亚也随之改宗。', 'In 1525 Albrecht became a Lutheran and turned the knights’ state into the secular duchy of Prussia. Livonia followed.'),
    },
    {
      region: 'germany-s',
      question: tx('巴伐利亚和奥地利呢？', 'And Bavaria and Austria?'),
      hint: tx('统治这里的是维特尔斯巴赫家族和哈布斯堡家族。', 'The Wittelsbachs and the Habsburgs ruled here.'),
      options: [tx('路德宗', 'Lutherans'), tx('天主教', 'Catholic')],
      answer: 1,
      explain: tx('巴伐利亚公爵和奥地利的哈布斯堡家族坚定站在罗马一边，南德因此大体留在天主教。', 'The dukes of Bavaria and the Habsburgs stood firmly by Rome, so southern Germany largely stayed Catholic.'),
    },
  ],
  reveal: [
    tx('1517 年 10 月 31 日，路德寄出《九十五条论纲》。把论纲钉在教堂门上的场面，是后来才有的说法。', 'On 31 October 1517 Luther sent out his Ninety-five Theses. The story that he nailed them to the church door was told only later.'),
    tx('1521 年沃尔姆斯会议后，路德被宣布为法外之人。萨克森选侯派人假装“绑架”，把他藏进瓦特堡，他在那里 11 周译完了德文新约。', 'After the Diet of Worms in 1521 Luther was an outlaw. The elector of Saxony staged a “kidnapping” and hid him in the Wartburg, where he put the New Testament into German in 11 weeks.'),
    tx('1530 年《奥格斯堡信条》成为路德宗的信仰宣言。1555 年奥格斯堡和约定下“教随国定”：每个诸侯决定自己领地的宗教，但只限天主教和路德宗两种。', 'The Augsburg Confession of 1530 became the Lutheran statement of faith. The Peace of Augsburg in 1555 let each prince decide the religion of his land, but only between Catholic and Lutheran.'),
  ],
  newBranches: ['lutheran'],
  gossip: [
    { title: tx('鲱鱼桶里的新娘', 'A bride among herring barrels'), text: tx('相传 1523 年 12 名修女藏在运鲱鱼的车里逃出修院，其中的卡塔琳娜·冯·博拉后来嫁给路德，管家、种地、酿啤酒。', 'It is said that in 1523 twelve nuns escaped from their convent in a herring wagon. One of them, Katharina von Bora, married Luther. She ran the house, farmed and brewed beer.'), tag: 'legend' },
    { title: tx('墨水瓶', 'The inkwell'), text: tx('传说路德在瓦特堡朝魔鬼扔过墨水瓶。墙上的墨迹被游客抠掉，又被人一再“补”上。', 'Legend says that Luther threw an inkwell at the devil in the Wartburg. Visitors scraped off the stain, and it was painted on again and again.'), tag: 'legend' },
  ],
  mapEnd: { 'germany-n': 'lutheran', nordic: 'lutheran', baltic: 'lutheran' },
  focus: ['wittenberg', 'worms', 'rome', 'augsburg'],
};
