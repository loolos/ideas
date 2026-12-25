import { tx } from '../../../shared/i18n';
import type { Chapter } from '../types';

export const ch18: Chapter = {
  id: 'rites',
  no: 18,
  vol: 5,
  kind: 'interlude',
  title: tx('中国礼仪之争', 'The Chinese Rites Controversy'),
  years: tx('1601–1742 年', '1601–1742'),
  place: tx('北京、福建、罗马', 'Beijing, Fujian, Rome'),
  intro: [
    tx('耶稣会士利玛窦穿上儒服，在北京结交士大夫。他认为祭祖、祭孔是礼节而不是宗教，中国古书里的“上帝”就是天主。', 'The Jesuit Matteo Ricci put on a scholar’s robe and made friends with officials in Beijing. Honouring ancestors and Confucius, he judged, was courtesy, not religion, and the “Shangdi” of the old Chinese books was God.'),
    tx('后来的多明我会、方济各会士在福建看到农民在祠堂里给牌位上香磕头，大吃一惊，一状告到了罗马。这不是一次分枝，却是天主教内部吵得最久的官司之一。', 'Dominicans and Franciscans who came later saw villagers in Fujian burn incense and bow to ancestral tablets. Shocked, they took the case to Rome. It was no split, but one of the longest quarrels within the Catholic Church.'),
  ],
  background: [
    { title: tx('徐光启', 'Xu Guangqi'), text: tx('明朝礼部尚书徐光启受洗入教，和利玛窦合译了《几何原本》前六卷，“几何”这个词就是他们定的。', 'Xu Guangqi, a minister of the Ming court, was baptised. With Ricci he translated the first six books of Euclid, and they coined the Chinese word for geometry, jihe.'), tag: 'gist' },
    { title: tx('两条路线', 'Two approaches'), text: tx('耶稣会走上层路线，托钵修会多在福建等地平民中传教。背后还有葡萄牙、西班牙、法国之间的保教权之争。', 'The Jesuits worked from the top down, the friars mostly among common people in Fujian and elsewhere. Behind it Portugal, Spain and France also competed over the missions.'), tag: 'gist' },
  ],
  sides: [
    { id: 'jesuit', name: tx('耶稣会（利玛窦路线）', 'The Jesuits (Ricci’s way)'), who: tx('利玛窦、汤若望、南怀仁', 'Matteo Ricci, Adam Schall, Ferdinand Verbiest'), color: '#b0413e' },
    { id: 'friar', name: tx('托钵修会与教廷', 'The friars and Rome'), who: tx('多明我会士黎玉范、方济各会士，教宗克雷芒十一世', 'The Dominican Juan Bautista Morales, the Franciscans, Pope Clement XI'), color: '#8b6b45' },
  ],
  speeches: [
    { name: tx('利玛窦', 'Matteo Ricci'), title: tx('耶稣会士', 'Jesuit'), city: 'beijing', side: 'jesuit', text: tx('吾天主，乃古经书所称上帝也。（《天主实义》）', 'Our Lord of Heaven is the one the ancient classics call Shangdi. (The True Meaning of the Lord of Heaven)'), plain: tx('我们拜的天主，就是你们古书里说的“上帝”。', 'The God we worship is the “Lord on High” in your own ancient books.'), tag: 'quote' },
    { name: tx('利玛窦', 'Matteo Ricci'), title: tx('耶稣会士', 'Jesuit'), city: 'beijing', side: 'jesuit', text: tx('中国人祭祖，是表达孝敬；祭孔，是尊师。这些是礼，不是拜偶像。', 'When Chinese honour their ancestors they show love to their parents; when they honour Confucius they respect a teacher. This is courtesy, not idolatry.'), tag: 'gist' },
    { name: tx('黎玉范', 'Morales'), title: tx('多明我会士', 'Dominican'), city: 'fujian', side: 'friar', text: tx('1643 年他到罗马陈情：中国教徒在祠堂里给祖先牌位上供磕头，求祖先保佑，这就是迷信。', 'In 1643 he put the case in Rome: Chinese converts lay offerings before ancestral tablets, bow down and ask for protection. That is superstition.'), tag: 'gist' },
    {
      name: tx('克雷芒十一世', 'Clement XI'),
      title: tx('罗马教宗', 'Pope in Rome'),
      city: 'rome',
      side: 'friar',
      text: tx('1704 年决定、1715 年颁谕：禁止中国教徒祭祖祭孔，不许用“上帝”“天”称呼神，只许用“天主”。', 'Decided in 1704, proclaimed in 1715: Chinese converts may not take part in rites for ancestors or Confucius. God may not be called Shangdi or Tian, only Tianzhu, “Lord of Heaven”.'),
      tag: 'gist',
    },
    {
      name: tx('康熙', 'Kangxi'),
      title: tx('清朝皇帝', 'Emperor of the Qing'),
      city: 'beijing',
      side: '-',
      text: tx('览此告示，只可说得西洋人等小人，如何言得中国之大理……以后不必西洋人在中国行教，禁止可也，免得多事。（1721 年朱批）', 'Reading this decree, I can only say that Westerners are petty men. How could they speak of China’s great principles?… From now on Westerners need not preach in China. Forbid it, and spare us trouble. (Note in red ink, 1721)'), plain: tx('看了这告示，你们西洋人根本不懂中国的道理……那以后西洋人就别在中国传教了，省得麻烦。', 'This shows that you Westerners don’t understand China at all… So stop preaching here, and save us the trouble.'),
      tag: 'quote',
    },
  ],
  claims: [
    { text: tx('祭孔祭祖是尊敬的礼节，不是宗教。', 'Rites for Confucius and ancestors are respect, not religion.'), side: 'jesuit', why: tx('利玛窦的核心判断，康熙也明确这样认为。', 'Ricci’s key judgement. The Kangxi emperor clearly agreed.') },
    { text: tx('在牌位前上香磕头、求祖先保佑，就是拜偶像。', 'To burn incense, bow to the tablets and ask ancestors for protection is idolatry.'), side: 'friar', why: tx('托钵修会士在乡村看到的，和士大夫说的“礼”并不完全一样。', 'What the friars saw in the villages was not quite what the scholars called “courtesy”.') },
    { text: tx('可以用古书里的“上帝”“天”称呼神。', 'God may be called Shangdi or Tian, as in the ancient books.'), side: 'jesuit', why: tx('利玛窦认为中国古人本来认识真神，后来才被佛道遮蔽。', 'Ricci thought the ancient Chinese had known the true God, until Buddhism and Daoism hid him.') },
    { text: tx('只能用新造的“天主”，不能用“上帝”和“天”。', 'Use only the new word Tianzhu, not Shangdi or Tian.'), side: 'friar', why: tx('1715 年的禁令正是这样规定的；“天主教”这个名字由此固定。', 'So the ban of 1715 ruled. Hence the Chinese name for Catholicism, Tianzhujiao.') },
    { text: tx('传教要先结交士大夫，从朝廷入手。', 'To spread the faith, first win the scholars and the court.'), side: 'jesuit', why: tx('汤若望、南怀仁都在钦天监任职，为清廷修历、造炮。', 'Schall and Verbiest both served in the imperial Astronomical Bureau. They reformed the calendar and cast cannon.') },
    { text: tx('礼仪必须和欧洲的天主教一样纯正，不能迁就本地习俗。', 'Rites must be as pure as in Europe, with no concessions to local custom.'), side: 'friar', why: tx('这是教廷最终的立场，直到 20 世纪才改变。', 'Rome’s final position, which changed only in the 20th century.') },
  ],
  vote: {
    question: tx('如果你是 1700 年前后一位中国天主教徒，你怎么看？', 'You are a Chinese Catholic around 1700. What do you think?'),
    history: tx('教宗下了禁令，中国天主教徒被要求放弃祭祖祭孔。', 'The pope banned the rites, and Chinese Catholics were told to give up honouring ancestors and Confucius.'),
    options: [
      { label: tx('利玛窦的路：礼仪可以保留', 'Ricci’s way: the rites may stay'), branch: 'trunk', fate: tx('你走利玛窦的路。可惜 1715 年教宗禁止了中国礼仪，康熙随后禁教。直到 1939 年，罗马才允许中国天主教徒祭祖祭孔。', 'You took Ricci’s way. But the pope banned the rites in 1715, and the emperor then banned the missions. Only in 1939 did Rome allow Chinese Catholics to honour ancestors and Confucius.') },
      { label: tx('教宗的禁令：礼仪必须放弃', 'The pope’s ban: the rites must go'), branch: 'trunk', fate: tx('你服从禁令，放弃了祭祖。你可能因此被宗族排斥，而朝廷很快把整个天主教当成了麻烦。1939 年罗马撤销了这道禁令。', 'You obeyed and gave up the rites. Your clan may have shut you out, and soon the court saw all Catholics as trouble. Rome lifted the ban in 1939.') },
    ],
  },
  predictions: [
    {
      region: 'italy',
      question: tx('罗马最后会站在哪一边？', 'Which side will Rome take in the end?'),
      hint: tx('耶稣会在欧洲树敌很多，各国都有人想整它。', 'The Jesuits had many enemies in Europe, and in every country someone wanted them brought down.'),
      options: [tx('支持耶稣会', 'The Jesuits’ side'), tx('禁止中国礼仪', 'It bans the Chinese rites')],
      answer: 1,
      explain: tx('1704、1715 年两次禁止，1742 年本笃十四世再次重申，并要求所有在华传教士宣誓遵守。', 'Bans came in 1704 and 1715. In 1742 Benedict XIV confirmed them, and every missionary in China had to swear to obey.'),
    },
    {
      region: 'gaul',
      question: tx('巴黎大学神学院怎么看耶稣会士“中国古人认识真神”的说法？', 'What does the theology faculty in Paris think of the Jesuit claim that the ancient Chinese knew the true God?'),
      hint: tx('另一边，莱布尼茨和后来的伏尔泰都对中国赞不绝口。', 'Elsewhere, Leibniz and later Voltaire were full of praise for China.'),
      options: [tx('赞同', 'It agrees'), tx('谴责', 'It condemns it')],
      answer: 1,
      explain: tx('1700 年巴黎神学院谴责了耶稣会士李明书中的这类说法。启蒙学者却借中国来批评欧洲的教会。', 'In 1700 the Paris faculty condemned such statements in the books of the Jesuit Le Comte. Enlightenment thinkers used China to criticise the church in Europe.'),
    },
  ],
  reveal: [
    tx('1601 年利玛窦获准长住北京。之后汤若望、南怀仁在钦天监任职，为清廷修历法、铸大炮。', 'In 1601 Ricci was allowed to live in Beijing. Later Schall and Verbiest worked at the Astronomical Bureau, reforming the calendar and casting cannon for the Qing.'),
    tx('1645 年起托钵修会把礼仪问题告到罗马，教廷几次反复，1704 年和 1715 年禁止中国礼仪。1705 年教宗特使铎罗到北京见康熙，谈崩后被押到澳门软禁，死在那里。', 'From the 1640s the friars took the question to Rome, which changed its mind several times and banned the rites in 1704 and 1715. The envoy Tournon met the emperor in Beijing in 1705. The talks failed, and he died under arrest in Macau.'),
    tx('1721 年康熙读了禁令，下令禁教；1724 年雍正全面禁教。1742 年本笃十四世再次重申禁令。', 'In 1721 the Kangxi emperor read the ban and ordered an end to preaching. In 1724 Yongzheng forbade Christianity altogether. In 1742 Benedict XIV confirmed Rome’s ban.'),
    tx('1773 年耶稣会被教宗解散，1814 年恢复。1939 年教廷才放宽，允许中国天主教徒祭祖祭孔。', 'The pope dissolved the Jesuits in 1773, and they were restored in 1814. Only in 1939 did Rome relent and let Chinese Catholics honour ancestors and Confucius.'),
  ],
  newBranches: [],
  gossip: [
    { title: tx('中间的中国', 'China in the middle'), text: tx('利玛窦 1602 年在北京刻印《坤舆万国全图》，特意把中国画在地图中间，好让中国人接受。', 'In 1602 Ricci printed a great world map in Beijing. He put China near the middle on purpose, so that Chinese readers would accept it.'), tag: 'gist' },
    { title: tx('玛法', 'Mafa'), text: tx('顺治皇帝称德国耶稣会士汤若望为“玛法”，满语里是爷爷的意思。', 'The Shunzhi emperor called the German Jesuit Adam Schall “mafa”, Manchu for grandfather.'), tag: 'gist' },
  ],
  mapEnd: {},
  focus: ['rome'],
  inset: 'china',
  revealPins: ['beijing', 'macau'],
};
