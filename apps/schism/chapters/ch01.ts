import { tx } from '../../../shared/i18n';
import type { Chapter } from '../types';
import { col } from './util';

export const ch01: Chapter = {
  id: 'judaism',
  no: 1,
  vol: 1,
  kind: 'split',
  title: tx('与犹太教分道', 'Parting from Judaism'),
  years: tx('约 30–135 年', 'c. 30–135'),
  place: tx('耶路撒冷、安提阿、雅弗内', 'Jerusalem, Antioch, Yavne'),
  intro: [
    tx('耶稣的追随者起初是一群犹太人，在圣殿里祈祷、守安息日。他们和别的犹太人只差一件事：相信被罗马人钉死的拿撒勒人耶稣就是弥赛亚。', 'The first followers of Jesus were Jews who prayed in the Temple and kept the Sabbath. One thing set them apart: they believed that Jesus of Nazareth, crucified by the Romans, was the Messiah.'),
    tx('一百年间发生了三件大事：外邦人大批加入、圣殿被毁、最后一次起义失败。等到 135 年，两条路已经分开。', 'Three great things happened within a hundred years: many Gentiles joined, the Temple was destroyed, and the last revolt failed. By 135 the two ways had parted.'),
  ],
  background: [
    { title: tx('犹太教内部本来就有很多派', 'Judaism already had many groups'), text: tx('撒都该人、法利赛人、艾赛尼人、奋锐党……耶稣的追随者起初只是其中又一派。', 'Sadducees, Pharisees, Essenes, Zealots… At first the followers of Jesus were just one more.'), tag: 'gist' },
    { title: tx('语言', 'Languages'), text: tx('耶稣讲阿拉米语，新约却用希腊文写成，这为福音走出巴勒斯坦铺了路。', 'Jesus spoke Aramaic, but the New Testament was written in Greek. That opened the road out of Palestine.'), tag: 'gist' },
  ],
  sides: [
    { id: 'rabbi', name: tx('拉比犹太教', 'Rabbinic Judaism'), who: tx('圣殿毁后，以托拉、会堂和学院重建犹太生活的贤哲', 'The sages who rebuilt Jewish life around Torah, synagogue and study after the Temple fell'), color: col('judaism') },
    { id: 'jesus', name: tx('耶稣的追随者', 'Followers of Jesus'), who: tx('相信耶稣是弥赛亚的犹太人，和越来越多的外邦人', 'Jews who believed Jesus was the Messiah, and more and more Gentiles'), color: col('trunk') },
  ],
  speeches: [
    {
      name: tx('迦玛列', 'Gamaliel'),
      title: tx('公会中的法利赛拉比', 'A Pharisee and teacher in the Sanhedrin'),
      city: 'jerusalem',
      side: 'rabbi',
      text: tx('你们不要管这些人，任凭他们吧。他们所谋所行的，若是出于人，必要败坏；若是出于神，你们就不能败坏他们。（使徒行传 5:38–39）', 'Refrain from these men, and let them alone: for if this counsel or this work be of men, it will come to nought: but if it be of God, ye cannot overthrow it. (Acts 5:38–39)'), plain: tx('别急着收拾他们。要是人自己闹的，自己会散；要是神的意思，你们拦也拦不住。', 'Don’t rush to punish them. If it’s only their own idea, it will fade. If it’s God’s will, you can’t stop it.'),
      tag: 'quote',
    },
    {
      name: tx('雅各', 'James'),
      title: tx('耶路撒冷教会领袖', 'Leader of the Jerusalem church'),
      city: 'jerusalem',
      side: 'jesus',
      text: tx('据我的意见，不可难为那归服神的外邦人；只要写信，吩咐他们禁戒偶像的污秽和奸淫，并勒死的牲畜和血。（使徒行传 15:19–20）', 'My sentence is, that we trouble not them, which from among the Gentiles are turned to God: but that we write unto them, that they abstain from pollutions of idols, and from fornication, and from things strangled, and from blood. (Acts 15:19–20)'), plain: tx('外邦人信了，就别逼他们守全套律法，割礼也免了。只守几条底线：不拜偶像、不乱来男女关系、不吃带血的肉。', 'Don’t force the whole Law or circumcision on Gentiles who believe. A few limits are enough: no idols, no sexual immorality, no meat with blood in it.'),
      tag: 'quote',
    },
    {
      name: tx('保罗', 'Paul'),
      title: tx('外邦人的使徒', 'Apostle to the Gentiles'),
      city: 'antioch',
      side: 'jesus',
      text: tx('并不分犹太人、希腊人，自主的、为奴的，或男或女，因为你们在基督耶稣里都成为一了。（加拉太书 3:28）', 'There is neither Jew nor Greek, there is neither bond nor free, there is neither male nor female: for ye are all one in Christ Jesus. (Galatians 3:28)'), plain: tx('信了基督，民族、身份、男女这些分别都不算数了，大家是一家人。', 'Once you believe in Christ, nation, rank and sex no longer count. We are one family.'),
      tag: 'quote',
    },
    {
      name: tx('约哈难·本·撒该', 'Yohanan ben Zakkai'),
      title: tx('雅弗内学院的创立者', 'Founder of the academy at Yavne'),
      city: 'yavne',
      side: 'rabbi',
      text: tx('圣殿被毁，学生痛哭。他说：别哭，我们还有一种和献祭一样有效的赎罪之道，就是行慈爱。（《拉比拿单论先贤》第 4 章）', 'The Temple was in ruins and his pupil wept. Do not grieve, he said; we have another atonement as effective as sacrifice: acts of loving-kindness. (Avot of Rabbi Natan, ch. 4)'),
      tag: 'gist',
    },
    {
      name: tx('阿基瓦', 'Akiva'),
      title: tx('拉比', 'Rabbi'),
      city: 'jerusalem',
      side: 'rabbi',
      text: tx('他指着起义领袖巴尔·科赫巴说：“这就是王弥赛亚。”另一位拉比当场反驳：“阿基瓦，草都会从你的腮帮长出来，大卫之子还没来呢。”（耶路撒冷塔木德）', 'He pointed to Bar Kokhba, leader of the revolt: “This is the King Messiah.” Another rabbi replied: “Akiva, grass will grow from your cheeks and the son of David will still not have come.” (Jerusalem Talmud)'), plain: tx('阿基瓦认定起义领袖就是救世主。另一位拉比讽刺他：等你死了、坟上长了草，救世主都还没来呢。', 'Akiva is sure the rebel leader is the saviour. Another rabbi mocks him: you’ll be dead with grass on your grave, and the saviour still won’t be here.'),
      tag: 'gist',
    },
  ],
  claims: [
    { text: tx('外邦人信了以后，不必受割礼。', 'Gentiles who believe need not be circumcised.'), side: 'jesus', why: tx('约 49 年耶路撒冷会议的决定，保罗书信反复强调这一点。', 'Decided at the council of Jerusalem around 49, and stressed again and again in Paul’s letters.') },
    { text: tx('圣殿毁了，以后就靠研读托拉、祈祷和行善来侍奉神。', 'The Temple is gone. From now on we serve God through Torah study, prayer and good deeds.'), side: 'rabbi', why: tx('这是雅弗内拉比们重建犹太生活的路，也是今天犹太教的根基。', 'This is how the rabbis of Yavne rebuilt Jewish life. It is still the foundation of Judaism.') },
    { text: tx('耶稣的身体就是新的圣殿，他的死就是最后的献祭。', 'The body of Jesus is the new Temple, and his death is the last sacrifice.'), plain: tx('以后不用在圣殿里杀牲献祭了，耶稣一次把自己献上，代替了所有祭物。', 'No more animals need to be sacrificed. Jesus gave himself once, in place of them all.'), side: 'jesus', why: tx('约翰福音 2:21 和希伯来书都这样论证，圣殿被毁后基督徒更强调这点。', 'John 2:21 and the Letter to the Hebrews argue this way. Christians stressed it more after the Temple fell.') },
    { text: tx('弥赛亚要复兴以色列、带来和平，这些还没有发生。', 'The Messiah will restore Israel and bring peace. That has not happened yet.'), side: 'rabbi', why: tx('这是大多数犹太人不接受耶稣是弥赛亚的主要理由。', 'The main reason why most Jews do not accept Jesus as the Messiah.') },
    { text: tx('大家在同一张桌上吃饭，不分犹太人和外邦人。', 'All eat at one table, Jews and Gentiles alike.'), side: 'jesus', why: tx('安提阿事件里，保罗当面批评彼得因顾忌守律法的人而离开外邦人的饭桌（加拉太书 2 章）。', 'At Antioch Paul openly rebuked Peter for leaving the Gentiles’ table out of fear of those who kept the Law (Galatians 2).') },
    { text: tx('饮食律法和安息日是神与以色列所立的约，要一直守下去。', 'The food laws and the Sabbath are God’s covenant with Israel, to be kept for ever.'), side: 'rabbi', why: tx('耶路撒冷的早期信徒其实也守，但随着外邦信徒成为多数，基督徒改在星期日“主日”聚会。', 'Early believers in Jerusalem kept them too. As Gentiles became the majority, Christians met on Sunday, the “Lord’s day”, instead.') },
  ],
  vote: {
    question: tx('公元 135 年，两条路已经分开。你走哪一条？', 'It is 135, and the two ways have parted. Which do you take?'),
    history: tx('两条路都有很多人走。到 2 世纪中叶，犹太教和基督教已经基本分开。', 'Many took each way. By the middle of the 2nd century Judaism and Christianity had largely separated.'),
    options: [
      { label: tx('留在雅弗内的拉比身边，研读托拉', 'Stay with the rabbis of Yavne and study Torah'), branch: 'judaism', fate: tx('你和拉比们一起在雅弗内重建了犹太教：会堂、祈祷和后来的《密释纳》取代了圣殿。两千年后，你的后人仍在安息日点蜡烛。', 'With the rabbis you rebuilt Judaism: synagogue, prayer and later the Mishnah took the Temple’s place. Two thousand years on, your descendants still light candles on the Sabbath.') },
      { label: tx('跟着相信耶稣是弥赛亚的人', 'Follow those who believe Jesus is the Messiah'), branch: 'trunk', fate: tx('你成了“基督徒”这个新名字下的一员。接下来近两百年，你时不时会碰上罗马的迫害，直到 313 年基督教才合法。', 'You are one of those now called “Christians”. For almost two hundred years you will meet Roman persecution from time to time, until Christianity becomes legal in 313.') },
    ],
  },
  predictions: [
    {
      region: 'egypt',
      question: tx('亚历山大有地中海最大的犹太社区之一。到 2 世纪，这里会有基督徒吗？', 'Alexandria has one of the largest Jewish communities on the Mediterranean. Will there be Christians here by the 2nd century?'),
      hint: tx('亚历山大的犹太人早在公元前就把希伯来圣经译成了希腊文（七十士译本）。', 'The Jews of Alexandria translated the Hebrew Bible into Greek (the Septuagint) long before Christ.'),
      options: [tx('会，而且会成为基督教学术重镇', 'Yes, and it will be a great centre of Christian learning'), tx('不会，基督徒只在巴勒斯坦', 'No, Christians are only in Palestine')],
      answer: 0,
      explain: tx('相传马可在亚历山大建立教会；2 世纪末这里有了著名的教理学校，克莱门和奥利金先后执教。', 'Tradition says Mark founded the church in Alexandria. By the late 2nd century it had a famous school, where Clement and then Origen taught.'),
    },
    {
      region: 'italy',
      question: tx('罗马城的基督徒，起初会被当作犹太人的一支，还是一个新宗教？', 'Will the Christians of Rome first be seen as a kind of Jews, or as a new religion?'),
      hint: tx('罗马人对犹太教很熟悉，对“基督”这个词很陌生。', 'Romans knew Judaism well. The word “Christ” was strange to them.'),
      options: [tx('起初被当作犹太人的一支', 'At first as a kind of Jews'), tx('一开始就被当作新宗教', 'As a new religion from the start')],
      answer: 0,
      explain: tx('史家苏埃托尼乌斯记载克劳狄皇帝因“克列斯图斯”引起的骚乱把犹太人逐出罗马（约 49 年）；到 64 年尼禄迫害时，塔西佗已经称他们为“基督徒”。', 'The historian Suetonius says Claudius expelled the Jews from Rome (c. 49) over riots about one “Chrestus”. When Tacitus describes Nero’s persecution of 64, he calls them “Christians”.'),
    },
  ],
  reveal: [
    tx('约 49 年，耶路撒冷会议决定外邦人不必受割礼。福音从犹太会堂走向整个地中海。', 'Around 49 the council of Jerusalem decided that Gentiles need not be circumcised. The message moved from the synagogues out to the whole Mediterranean.'),
    tx('66–70 年犹太战争，罗马军队焚毁第二圣殿。以献祭为中心的宗教结束了，法利赛传统在雅弗内重建，成为拉比犹太教。据优西比乌记载，耶路撒冷的信徒战前逃到了约旦河东的佩拉。', 'In the Jewish War of 66–70 the Roman army burned the Second Temple. The religion of sacrifice was over. The tradition of the Pharisees was rebuilt at Yavne and became rabbinic Judaism. According to Eusebius, the believers of Jerusalem had fled to Pella, across the Jordan, before the war.'),
    tx('132–135 年巴尔·科赫巴起义失败，哈德良把耶路撒冷改名埃利亚·卡皮托利纳，禁止犹太人入城。基督徒没有参加起义，两边从此分道。', 'Bar Kokhba’s revolt of 132–135 failed. Hadrian renamed Jerusalem Aelia Capitolina and banned Jews from the city. Christians had not joined the revolt, and the two sides went their own ways.'),
    tx('分道是几代人慢慢发生的。具体什么时候“完成”，学者至今争论，有人认为在一些地方一直拖到 4 世纪。', 'The parting took generations. Scholars still argue when it was “complete”; some think it lasted into the 4th century in places.'),
  ],
  newBranches: ['judaism'],
  gossip: [
    { title: tx('“基督徒”这个名字', 'The name “Christians”'), text: tx('门徒称为基督徒，是从安提阿起首。（使徒行传 11:26）起初这多半是外人给的绰号。', 'The disciples were called Christians first in Antioch (Acts 11:26). It was probably a nickname given by outsiders.'), tag: 'quote' },
    { title: tx('一本书的两种命运', 'One book, two fates'), text: tx('七十士译本是犹太人译的，后来基督徒拿它传教、引经据典，以至于 2 世纪犹太人又出了更贴近原文的新希腊文译本（亚居拉译本）。', 'Jews made the Septuagint, but Christians used it so much to preach and argue that in the 2nd century Jews made new Greek versions closer to the Hebrew, such as Aquila’s.'), tag: 'gist' },
  ],
  mapStart: { palestine: 'judaism' },
  mapEnd: { syria: 'trunk', anatolia: 'trunk', greece: 'trunk', italy: 'trunk', egypt: 'trunk' },
  focus: ['jerusalem', 'antioch', 'alexandria', 'rome'],
};
