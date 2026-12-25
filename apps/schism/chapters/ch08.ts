import { tx } from '../../../shared/i18n';
import type { Chapter } from '../types';
import { col } from './util';

export const ch08: Chapter = {
  id: 'great-schism',
  no: 8,
  vol: 2,
  kind: 'split',
  title: tx('东西大分裂', 'The Great Schism of East and West'),
  years: tx('1054–1204 年', '1054–1204'),
  place: tx('罗马、君士坦丁堡', 'Rome, Constantinople'),
  intro: [
    tx('说拉丁语的西方和说希腊语的东方，几百年来越走越远：语言不通、皇帝不同、习惯不同，还有一个加进信经里的拉丁词 filioque，“和子”。', 'For centuries the Latin West and the Greek East had drifted apart: different languages, emperors and customs, and one Latin word added to the creed, filioque, “and the Son”.'),
    tx('1054 年夏天，教宗的使节走进君士坦丁堡的圣索菲亚大教堂。', 'In the summer of 1054 the pope’s envoys walked into Hagia Sophia in Constantinople.'),
  ],
  background: [
    { title: tx('语言', 'Languages'), text: tx('8 世纪以后，西方的学者大多不懂希腊语，东方的学者大多不懂拉丁语，几乎读不了对方的书。', 'After the 8th century most Western scholars knew no Greek and most Eastern ones no Latin. They could hardly read each other’s books.'), tag: 'gist' },
    { title: tx('查理曼', 'Charlemagne'), text: tx('800 年教宗为查理曼加冕“罗马人的皇帝”，君士坦丁堡视为僭越。“和子”也是在法兰克人那里先流行起来的。', 'When the pope crowned Charlemagne “emperor of the Romans” in 800, Constantinople saw a usurper. The filioque too first spread among the Franks.'), tag: 'gist' },
  ],
  sides: [
    { id: 'latin', name: tx('拉丁一方', 'The Latin side'), who: tx('罗马教宗利奥九世、枢机洪贝尔', 'Pope Leo IX and Cardinal Humbert'), color: col('trunk') },
    { id: 'greek', name: tx('希腊一方', 'The Greek side'), who: tx('君士坦丁堡牧首米海尔·色路拉里乌', 'Michael Cerularius, patriarch of Constantinople'), color: col('orthodox') },
  ],
  speeches: [
    { name: tx('利奥九世', 'Leo IX'), title: tx('罗马教宗', 'Pope in Rome'), city: 'rome', side: 'latin', text: tx('罗马教会从未在信仰上犯错，它是众教会之母、之首。（1053 年致色路拉里乌）', 'The Roman church has never erred in the faith. It is the mother and head of all churches. (To Cerularius, 1053)'), plain: tx('罗马教会的信仰从没错过，别的教会都得听它的。', 'Rome’s faith has never gone wrong, and all other churches must follow it.'), tag: 'gist' },
    { name: tx('色路拉里乌', 'Cerularius'), title: tx('君士坦丁堡牧首', 'Patriarch of Constantinople'), city: 'constantinople', side: 'greek', text: tx('拉丁人用无酵饼行圣餐，像犹太人；他们的神父剃胡子；他们还擅自在信经里加了“和子”。', 'The Latins use unleavened bread, like the Jews. Their priests shave. And on their own authority they have added “and the Son” to the creed.'), plain: tx('拉丁人的做法处处不对，最要命的是在大家共同的信经里私自加了一句“和子”，说圣灵也从圣子而来。', 'Everything the Latins do is wrong. Worst of all, they changed our common creed to say that the Spirit comes from the Son too.'), tag: 'gist' },
    { name: tx('彼得三世', 'Peter III'), title: tx('安提阿牧首', 'Patriarch of Antioch'), city: 'antioch', side: 'greek', text: tx('拉丁人是我们的弟兄。饼和胡子这些事不值得分裂，只有“和子”才是真正的问题。', 'The Latins are our brothers. Bread and beards are not worth a split. Only “and the Son” is a real problem.'), plain: tx('别为面包和胡子吵架。唯一要紧的是信经被改了一个词。', 'Don’t quarrel over bread and beards. The one thing that matters is the word added to the creed.'), tag: 'gist' },
    {
      name: tx('洪贝尔', 'Humbert'),
      title: tx('枢机、教宗使节', 'Cardinal and papal envoy'),
      city: 'constantinople',
      side: 'latin',
      text: tx('1054 年 7 月 16 日，他把绝罚诏书放在圣索菲亚大教堂的祭坛上，转身出门，留下一句：“愿神看着，审判！”', 'On 16 July 1054 he laid the bull of excommunication on the altar of Hagia Sophia, turned and left, saying: “Let God see and judge!”'), plain: tx('罗马使节把开除教籍的文书往祭坛上一放就走，意思是：让神来判谁对。', 'Rome’s envoy puts the expulsion on the altar and walks out. Let God decide who is right, he says.'),
      tag: 'quote',
    },
    {
      name: tx('尼基塔斯·侯尼阿忒斯', 'Niketas Choniates'),
      title: tx('拜占庭史家', 'Byzantine historian'),
      city: 'constantinople',
      side: 'greek',
      text: tx('1204 年城破后他写道：就连穆斯林攻下耶路撒冷时，也比这些肩上背着十字架的人仁慈。', 'After the city fell in 1204 he wrote: even the Muslims who took Jerusalem were kinder than these men with the cross on their shoulders.'),
      tag: 'gist',
    },
  ],
  claims: [
    { text: tx('圣灵出于父和子。', 'The Holy Spirit proceeds from the Father and the Son.'), plain: tx('圣灵是从圣父和圣子两位那里来的（西方信经加了“和子”这一句）。', 'The Spirit comes from both Father and Son (the West added “and the Son” to the creed).'), side: 'latin', why: tx('“和子句”，西方 6 世纪起在西班牙加入信经，11 世纪初罗马也采用。', 'The filioque: added in Spain from the 6th century, and in Rome in the early 11th.') },
    { text: tx('圣灵出于父；大公会议定的信经，谁也不能擅自加字。', 'The Spirit proceeds from the Father. No one may add words to a creed set by the councils.'), plain: tx('圣灵只从圣父来。信经是大家一起定的，一方不能自己改。', 'The Spirit comes from the Father alone. We made the creed together, so one side can’t change it.'), side: 'greek', why: tx('东方认为加“和子”既改了神学，也违反了以弗所会议不许改信经的规定。', 'For the East, “and the Son” changed the theology and also broke the rule of Ephesus against altering the creed.') },
    { text: tx('罗马主教对全教会有最高管辖权。', 'The bishop of Rome has supreme authority over the whole church.'), plain: tx('全世界的教会都归罗马主教管。', 'All churches in the world are under the bishop of Rome.'), side: 'latin', why: tx('格里高利改革以来西方的教宗观。', 'The Western view of the pope since Gregory’s reform.') },
    { text: tx('罗马主教是“同侪之首”，有荣誉上的首位，不是统治者。', 'The bishop of Rome is “first among equals”: first in honour, not a ruler.'), plain: tx('罗马主教地位最高、最受尊重，但不能管别的教会。', 'Rome’s bishop is the most honoured, but he can’t rule other churches.'), side: 'greek', why: tx('东方的五大牧首区观念：罗马、君士坦丁堡、亚历山大、安提阿、耶路撒冷。', 'The Eastern idea of five patriarchates: Rome, Constantinople, Alexandria, Antioch, Jerusalem.') },
    { text: tx('圣餐用无酵饼。', 'Communion uses unleavened bread.'), side: 'latin', why: tx('西方沿用逾越节无酵饼的传统。', 'The West kept the Passover tradition of unleavened bread.') },
    { text: tx('圣餐用有酵饼，神父可以在祝圣前结婚。', 'Communion uses leavened bread, and men may marry before they are ordained priests.'), side: 'greek', why: tx('东方至今如此，西方则在格里高利改革后严格要求独身。', 'So it still is in the East. The West strictly required celibacy after Gregory’s reform.') },
  ],
  vote: {
    question: tx('两边互相绝罚。你跟谁走？', 'Both sides have excommunicated each other. Whom do you follow?'),
    history: tx('西欧跟了罗马，希腊、巴尔干和罗斯跟了君士坦丁堡。', 'Western Europe followed Rome. Greece, the Balkans and Rus followed Constantinople.'),
    options: [
      { label: tx('跟罗马走', 'Rome'), branch: 'trunk', fate: tx('你跟罗马走。西方教会从此在教宗之下越来越统一，拉丁语成了整个西欧的教会语言。', 'You followed Rome. The Western church grew ever more united under the pope, with Latin as its language everywhere.') },
      { label: tx('跟君士坦丁堡走', 'Constantinople'), branch: 'orthodox', fate: tx('你跟君士坦丁堡走。1204 年十字军洗劫了你的城市，东方信徒对“拉丁人”的戒心延续了几百年。直到 1965 年，双方才撤销了 1054 年的互相绝罚。', 'You followed Constantinople. In 1204 crusaders sacked your city, and distrust of “the Latins” lasted for centuries. Only in 1965 did both sides lift the excommunications of 1054.') },
    ],
  },
  predictions: [
    {
      region: 'rus',
      question: tx('988 年受洗的基辅罗斯，会跟谁走？', 'Kievan Rus was baptised in 988. Whom will it follow?'),
      hint: tx('基辅大公弗拉基米尔娶了拜占庭皇帝的妹妹安娜。', 'Vladimir, prince of Kyiv, had married Anna, the Byzantine emperor’s sister.'),
      options: [tx('罗马', 'Rome'), tx('君士坦丁堡', 'Constantinople')],
      answer: 1,
      explain: tx('罗斯的都主教由君士坦丁堡任命，礼仪用西里尔字母写的教会斯拉夫语。', 'Constantinople appointed the metropolitan of Rus, and the liturgy was in Church Slavonic, written in Cyrillic.'),
    },
    {
      region: 'hungary',
      question: tx('差不多同时受洗的匈牙利呢？', 'And Hungary, baptised at about the same time?'),
      hint: tx('匈牙利第一位国王史蒂芬娶的是巴伐利亚公主。', 'Hungary’s first king, Stephen, had married a Bavarian princess.'),
      options: [tx('罗马', 'Rome'), tx('君士坦丁堡', 'Constantinople')],
      answer: 0,
      explain: tx('相传圣史蒂芬 1000 年从教宗那里得到王冠，匈牙利从此属于拉丁西方。', 'Tradition says that St Stephen received his crown from the pope in 1000. Hungary belonged to the Latin West from then on.'),
    },
  ],
  reveal: [
    tx('1054 年 7 月 16 日，洪贝尔绝罚色路拉里乌，色路拉里乌随即绝罚使节。当时很多人并不觉得这就是永久分裂，何况绝罚时教宗利奥九世已经去世，使节的权限都成问题。', 'On 16 July 1054 Humbert excommunicated Cerularius, who then excommunicated the envoys. Many did not see a permanent split at the time. Pope Leo IX was already dead, so even the envoys’ authority was in doubt.'),
    tx('真正的伤口是 1204 年：第四次十字军改道攻陷君士坦丁堡，洗劫三天，在那里立了拉丁皇帝和拉丁牧首。', 'The real wound came in 1204. The Fourth Crusade turned aside, took Constantinople, sacked it for three days, and set up a Latin emperor and patriarch.'),
    tx('1274 年里昂、1439 年佛罗伦萨两次签了合一协议，都被东方的教会和百姓拒绝。', 'Unions were signed at Lyon in 1274 and Florence in 1439. The clergy and people of the East rejected both.'),
    tx('1965 年，教宗保禄六世与牧首雅典纳哥拉同时撤销了 1054 年的绝罚。两个教会至今仍未恢复共融。', 'In 1965 Pope Paul VI and Patriarch Athenagoras together lifted the excommunications of 1054. The two churches are still not in communion.'),
  ],
  newBranches: ['orthodox'],
  gossip: [
    { title: tx('弗拉基米尔挑宗教', 'Vladimir shops for a religion'), text: tx('《往年纪事》说，他派使者考察各宗教。使者回报：在君士坦丁堡的圣索菲亚，“我们不知道自己是在天上还是在人间”。', 'The Primary Chronicle says he sent envoys to examine the religions. In Hagia Sophia, they reported, “we knew not whether we were in heaven or on earth”.'), tag: 'legend' },
    { title: tx('圣马可的马', 'The horses of St Mark’s'), text: tx('威尼斯圣马可大教堂的四匹青铜马，就是 1204 年从君士坦丁堡竞技场搬走的。', 'The four bronze horses of St Mark’s in Venice were taken from Constantinople’s hippodrome in 1204.'), tag: 'gist' },
  ],
  mapEnd: { greece: 'orthodox', anatolia: 'orthodox', balkans: 'orthodox', rus: 'orthodox', georgia: 'orthodox' },
  focus: ['rome', 'constantinople'],
};
