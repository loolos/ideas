import { tx } from '../../../shared/i18n';
import type { Chapter } from '../types';
import { col } from './util';

export const ch07: Chapter = {
  id: 'cluny',
  no: 7,
  vol: 2,
  kind: 'movement',
  title: tx('克吕尼与格里高利改革', 'Cluny and Gregory’s reform'),
  years: tx('910–1122 年', '910–1122'),
  place: tx('克吕尼、罗马、卡诺莎、沃尔姆斯', 'Cluny, Rome, Canossa, Worms'),
  intro: [
    tx('又过了两百多年。地中海南岸已经归了伊斯兰；西欧的蛮族王国、北欧、波兰、匈牙利、罗斯都陆续受了洗。', 'Two hundred years later the south shore of the Mediterranean was Muslim. The kingdoms of the West, the North, Poland, Hungary and Rus were baptised one by one.'),
    tx('西方教会这时病得不轻：领主自建教堂、自己任命院长和主教，职位可以买卖，神父娶妻生子。一场改革从勃艮第的一座修院开始。', 'The Western church was not well. Lords built churches and named abbots and bishops, offices were sold, priests had wives and children. A reform began in one monastery in Burgundy.'),
  ],
  background: [
    { title: tx('封建教会', 'A feudal church'), text: tx('主教和修院院长同时是大领主，管土地、管骑士。谁任命主教，就等于谁掌握一半的国家。', 'Bishops and abbots were great lords too, with land and knights. Whoever named the bishops controlled half the state.'), tag: 'gist' },
    { title: tx('皇帝与教宗', 'Emperor and pope'), text: tx('962 年奥托一世在罗马加冕，此后神圣罗马皇帝常常左右教宗人选，甚至直接废立教宗。', 'Otto I was crowned in Rome in 962. After that the Holy Roman emperors often influenced who became pope, or even made and unmade popes.'), tag: 'gist' },
  ],
  sides: [
    { id: 'reform', name: tx('改革派', 'Reformers'), who: tx('克吕尼修院、教宗格里高利七世', 'The abbey of Cluny, Pope Gregory VII'), color: col('trunk') },
    { id: 'emperor', name: tx('皇帝派', 'The king’s party'), who: tx('德意志国王亨利四世和支持他的主教们', 'Henry IV of Germany and the bishops behind him'), color: '#7a6a8a' },
  ],
  speeches: [
    {
      name: tx('威廉一世', 'William I'),
      title: tx('阿基坦公爵', 'Duke of Aquitaine'),
      city: 'cluny',
      side: 'reform',
      text: tx('从今以后，这些修士不受我、我的亲属、国王或任何世俗权力的管辖。（910 年克吕尼建院特许状）', 'From this day these monks shall be subject neither to us, nor to our kin, nor to the king, nor to any earthly power. (Cluny’s founding charter, 910)'), plain: tx('我建的这座修道院，谁也别插手，连我和我家人都不行，只归教宗管。', 'No one is to interfere in this monastery, not even I or my family. Only the pope is above it.'),
      tag: 'gist',
    },
    { name: tx('彼得·达米安', 'Peter Damian'), title: tx('枢机、改革家', 'Cardinal and reformer'), city: 'rome', side: 'reform', text: tx('买卖圣职，就是买卖圣灵。神父娶妻，是把祭坛交给了家产。', 'To buy and sell holy offices is to buy and sell the Holy Spirit. When priests marry, the altar becomes family property.'), plain: tx('花钱买教职，等于拿圣灵做买卖；神父娶妻生子，教会的财产就成了他家的私产。', 'Paying for office is trading in the Holy Spirit. And if a priest has a family, the church’s goods end up as theirs.'), tag: 'gist' },
    { name: tx('格里高利七世', 'Gregory VII'), title: tx('罗马教宗', 'Pope in Rome'), city: 'rome', side: 'reform', text: tx('唯有罗马教宗可称为普世教宗……教宗可以废黜皇帝。（《教宗训令》，1075 年）', 'Only the Roman pontiff may rightly be called universal… He may depose emperors. (Dictatus Papae, 1075)'), plain: tx('只有罗马教宗能管全天下的教会，他甚至可以把皇帝撤掉。', 'Only the pope in Rome is over the whole church. He can even remove an emperor.'), tag: 'quote' },
    {
      name: tx('亨利四世', 'Henry IV'),
      title: tx('德意志国王', 'King of Germany'),
      city: 'worms',
      side: 'emperor',
      text: tx('亨利，蒙神的命定而非篡夺而为王，致希尔德布兰——如今已不是教宗，而是假修士：下来，下来！（1076 年）', 'Henry, king not by usurpation but by God’s holy ordinance, to Hildebrand, now no pope but a false monk: come down, come down! (1076)'), plain: tx('皇帝回骂：我的王位是神给的，不是抢来的。你（他直呼教宗的本名）不配当教宗，滚下台！', 'I have my throne from God, I didn’t steal it, he answers. You (he uses the pope’s old name) aren’t fit to be pope. Step down!'),
      tag: 'quote',
    },
    { name: tx('亨利四世', 'Henry IV'), title: tx('被绝罚的国王', 'The excommunicated king'), city: 'canossa', side: 'emperor', text: tx('1077 年 1 月，他在卡诺莎城堡外的雪地里赤足站了三天，求教宗撤销绝罚。', 'In January 1077 he stood barefoot in the snow outside Canossa for three days, begging the pope to lift the ban.'), tag: 'gist' },
  ],
  claims: [
    { text: tx('修院应当直属教宗，不归地方领主。', 'Monasteries should answer to the pope, not to local lords.'), side: 'reform', why: tx('克吕尼模式的核心。', 'The heart of the Cluny model.') },
    { text: tx('主教掌管土地和军队，理应由国王授予戒指和权杖。', 'Bishops hold land and armies, so the king should give them ring and staff.'), side: 'emperor', why: tx('这就是“叙任权”：谁给新主教授职。', 'This is “investiture”: who puts a new bishop into office.') },
    { text: tx('神职人员一律不得结婚。', 'No clergy may marry.'), side: 'reform', why: tx('格里高利改革严格推行神职独身，西方教会从此成为定制。', 'Gregory’s reform strictly enforced celibacy, and it became the rule in the West.') },
    { text: tx('国王的权柄直接来自神，不经教宗之手。', 'The king’s power comes straight from God, not through the pope.'), side: 'emperor', why: tx('亨利四世信中的立场，后来的“君权神授”与此一脉相承。', 'Henry IV’s position in his letters. The later “divine right of kings” follows the same line.') },
    { text: tx('教宗可以解除臣民对君主的效忠。', 'The pope can free subjects from their oath to a ruler.'), plain: tx('教宗可以宣布：臣民不用再听这个国王的。', 'The pope can declare that people need not obey this king any more.'), side: 'reform', why: tx('格里高利 1076 年绝罚亨利时正是这样做的，德意志诸侯随即群起反叛。', 'Gregory did just that when he excommunicated Henry in 1076. The German princes promptly rebelled.') },
    { text: tx('主教由国王挑选，是几百年的老规矩。', 'That kings choose bishops is a custom centuries old.'), side: 'emperor', why: tx('从查理曼到奥托王朝，国王选主教是常态，改革派反而是“新派”。', 'From Charlemagne to the Ottonians it was normal. The reformers were the “new” party.') },
  ],
  vote: {
    question: tx('你站在卡诺莎城堡门口，雪很大。你支持谁？', 'You stand at the gate of Canossa in heavy snow. Whom do you support?'),
    history: tx('亨利四世在卡诺莎低头，教宗撤销了绝罚；几年后两人再次翻脸。', 'Henry IV bowed at Canossa and the pope lifted the ban. A few years later they fell out again.'),
    options: [
      { label: tx('教宗：教会要摆脱世俗权力', 'The pope: free the church from worldly power'), branch: 'trunk', fate: tx('你站在教宗这边。1122 年沃尔姆斯协定各让一步：主教由教会选，国王只授予世俗权力。此后两百年，教宗的权威到了顶峰。', 'You stood with the pope. In 1122 the Concordat of Worms split the difference: the church elects bishops, the king grants only worldly powers. For two centuries the popes were at their height.') },
      { label: tx('国王：他也是神膏立的', 'The king: he too is God’s anointed'), branch: 'trunk', fate: tx('你站在国王这边。亨利四世后来打回罗马、另立教宗，格里高利七世死在流亡中。但长远看，这场叙任权之争是教会赢了。', 'You stood with the king. Henry later marched on Rome and set up another pope, and Gregory VII died in exile. In the long run, though, the church won the investiture contest.') },
    ],
  },
  predictions: [
    {
      region: 'gaul',
      question: tx('克吕尼的分院会扩散到多远？', 'How far will the daughter houses of Cluny spread?'),
      hint: tx('克吕尼院长任期很长，出了好几位圣人，各地领主争相把修院交给克吕尼。', 'Cluny’s abbots ruled long, and several became saints. Lords competed to give it their monasteries.'),
      options: [tx('只在勃艮第一带', 'Only around Burgundy'), tx('遍布法兰西、西班牙、英格兰', 'All over France, Spain and England')],
      answer: 1,
      explain: tx('鼎盛时克吕尼体系有上千座修院，院长只对教宗负责。', 'At its height Cluny had a thousand houses or more, under one abbot who answered only to the pope.'),
    },
    {
      region: 'iberia',
      question: tx('1000 年前后，伊比利亚大部分在谁手里？', 'Who holds most of Iberia around the year 1000?'),
      hint: tx('711 年一支军队从北非渡过直布罗陀海峡。', 'In 711 an army crossed from North Africa at Gibraltar.'),
      options: [tx('基督教王国', 'Christian kingdoms'), tx('安达卢斯（伊斯兰）', 'Al-Andalus (Islamic)')],
      answer: 1,
      explain: tx('半岛大部分属伊斯兰的安达卢斯，北部的基督教小王国正向南推进。莱昂-卡斯蒂利亚国王阿方索六世每年给克吕尼一大笔年金。', 'Most of the peninsula was Islamic al-Andalus, and small Christian kingdoms in the north were moving south. Alfonso VI of León and Castile paid Cluny a large sum every year.'),
    },
  ],
  reveal: [
    tx('910 年克吕尼建院，修院改革从这里扩散，为一个多世纪后的格里高利改革铺了路。', 'Cluny was founded in 910. Monastic reform spread from there and paved the way for Gregory’s reform over a century later.'),
    tx('1076 年教宗绝罚亨利四世，1077 年卡诺莎之行，教宗撤销了绝罚。可后来亨利带兵攻进罗马、另立教宗，格里高利死在流亡中（1085 年）。', 'In 1076 the pope excommunicated Henry IV, and lifted it at Canossa in 1077. Later Henry took Rome and set up another pope. Gregory died in exile in 1085.'),
    tx('1122 年沃尔姆斯宗教协定：主教由教会选举，由教会授予戒指和权杖；皇帝只授予象征世俗权力的王笏。', 'The Concordat of Worms, 1122: the church elects bishops and gives ring and staff; the emperor grants only the sceptre, the sign of worldly power.'),
    tx('这场改革让教宗成为西方教会真正的首脑。这种教宗观，在东方看来恰恰是越了界，下一章就会撞上。', 'This reform made the pope the real head of the Western church. In Eastern eyes that was exactly going too far. The next chapter runs into it.'),
  ],
  newBranches: [],
  gossip: [
    { title: tx('修院手语', 'Sign language in the cloister'), text: tx('克吕尼修士一天大部分时间禁语，发展出上百个手势：比如“鱼”，是把手掌像鱼尾一样摆动。', 'Monks of Cluny kept silent most of the day and developed over a hundred signs. For “fish” you wave your hand like a tail.'), tag: 'gist' },
    { title: tx('格里高利的遗言', 'Gregory’s last words'), text: tx('“我爱公义、恨罪恶，所以死在流亡中。”', '“I have loved justice and hated iniquity; therefore I die in exile.”'), tag: 'quote' },
  ],
  mapStart: {
    balkans: 'trunk',
    'germany-n': 'trunk',
    'germany-s': 'trunk',
    england: 'trunk',
    scotland: 'trunk',
    ireland: 'trunk',
    lowlands: 'trunk',
    swiss: 'trunk',
    bohemia: 'trunk',
    poland: 'trunk',
    hungary: 'trunk',
    nordic: 'trunk',
    rus: 'trunk',
  },
  mapEnd: {},
  focus: ['cluny', 'rome', 'canossa', 'worms'],
};
