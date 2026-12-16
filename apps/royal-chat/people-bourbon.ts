import type { Person } from './types';

const BLACK = '#2b2b2b';
const DARK = '#4a3424';
const BLUE = '#2f4fa3';
const FAIR = '#d8b25a';
const GREY = '#9a9a9a';
const RED = '#8a1f2a';
const WIG = '#e8e0d0';

/** Volume 2: the Bourbons of France (more people join as the volume grows). */
export const BOURBON: Person[] = [
  {
    id: 'henry4France', name: '法王亨利四世', orig: 'Henry IV of France', sex: 'm', dynasty: 'bourbon', born: 1553, died: 1610,
    reign: '纳瓦拉国王 1572–1610；法国国王 1589–1610', father: 'antoineBourbon', mother: 'jeanneAlbret', spouses: ['margueriteValois', 'marieMedici'], epithet: '好国王亨利',
    bio: '波旁王朝的第一位法国国王。原是新教徒，为了巴黎改信天主教，据说说过「巴黎值得一场弥撒」。1610 年在巴黎街头被刺杀。',
    look: { hair: DARK, hairStyle: 'short', beard: 'full', hat: 'crown', collar: 'ruff', coat: BLUE },
  },
  {
    id: 'marieMedici', name: '玛丽·德·美第奇', orig: 'Marie de’ Medici', sex: 'f', dynasty: 'noble', born: 1575, died: 1642,
    reign: '法国王后 1600–1610；摄政 1610–1617', spouses: ['henry4France'],
    bio: '佛罗伦萨美第奇家族的女儿，亨利四世的第二任妻子。丈夫遇刺后替儿子路易十三摄政，后来和儿子翻脸，死在流亡中。',
    look: { hair: DARK, collar: 'ruff', coat: BLACK, extra: ['pearls', 'wide'] },
  },
  {
    id: 'louis13', name: '路易十三', orig: 'Louis XIII of France', sex: 'm', dynasty: 'bourbon', born: 1601, died: 1643,
    reign: '法国国王 1610–1643', father: 'henry4France', mother: 'marieMedici', spouses: ['anneAustria'], epithet: '正义者',
    bio: '8 岁即位，14 岁娶西班牙公主安娜。重用枢机主教黎塞留。结婚 23 年后才有了儿子路易十四。',
    look: { hair: DARK, hairStyle: 'long', beard: 'goatee', hat: 'crown', collar: 'plain', coat: BLUE },
  },
  {
    id: 'anneAustria', name: '奥地利的安妮', orig: 'Anne of Austria', sex: 'f', dynasty: 'habsburg', born: 1601, died: 1666,
    reign: '法国王后 1615–1643；摄政 1643–1651', father: 'philip3', mother: 'margaretStyria', spouses: ['louis13'],
    bio: '西班牙腓力三世的长女，叫「奥地利的」是因为她出身哈布斯堡家族。和路易十三同年同月出生，14 岁和他成婚。丈夫死后替 4 岁的路易十四摄政。',
    look: { hair: '#b5532a', hairStyle: 'curly', collar: 'square', coat: BLACK, extra: ['pearls'] },
  },
  {
    id: 'louis14', name: '路易十四', orig: 'Louis XIV of France', sex: 'm', dynasty: 'bourbon', born: 1638, died: 1715,
    reign: '法国国王 1643–1715', father: 'louis13', mother: 'anneAustria', spouses: ['mariaTheresaSpain'], epithet: '太阳王',
    bio: '4 岁即位，在位 72 年，欧洲史上最长。修了凡尔赛宫。母亲和妻子都是西班牙公主，所以他一直盯着西班牙王位。',
    look: { hair: '#2a1a10', hairStyle: 'curly', hat: 'crown', collar: 'fur', coat: BLUE },
  },
  // ---------- The last Valois (chapter 6) ----------
  {
    id: 'henry2France', name: '亨利二世', orig: 'Henry II of France', sex: 'm', dynasty: 'valois', born: 1519, died: 1559,
    reign: '法国国王 1547–1559', father: 'francis1', spouses: ['catherineMedici'],
    bio: '弗朗索瓦一世的儿子。宠爱比他大 20 岁的情妇黛安·德·普瓦捷。1559 年比武时被长矛碎片刺穿眼睛，十天后去世，留下四个儿子，三个先后当了国王。',
    look: { hair: DARK, hairStyle: 'short', beard: 'full', hat: 'crown', collar: 'ruff', coat: BLACK },
  },
  {
    id: 'catherineMedici', name: '凯瑟琳·德·美第奇', orig: 'Catherine de’ Medici', sex: 'f', dynasty: 'noble', born: 1519, died: 1589,
    reign: '法国王后 1547–1559；三位国王的母亲', spouses: ['henry2France'], epithet: '黑王后',
    bio: '佛罗伦萨美第奇家族的女儿。丈夫死后，三个儿子先后即位，她一直在幕后掌权。圣巴托罗缪大屠杀常被算在她头上。',
    look: { hair: DARK, hat: 'mourning', collar: 'ruff', coat: BLACK, extra: ['wide', 'stern'] },
  },
  {
    id: 'charles9', name: '查理九世', orig: 'Charles IX of France', sex: 'm', dynasty: 'valois', born: 1550, died: 1574,
    reign: '法国国王 1560–1574', father: 'henry2France', mother: 'catherineMedici',
    bio: '10 岁即位，一直被母亲左右。1572 年批准了圣巴托罗缪的屠杀，此后噩梦不断，两年后病死，年仅 23 岁。',
    look: { hair: DARK, hairStyle: 'short', beard: 'stubble', hat: 'crown', collar: 'ruff', coat: BLACK, extra: ['pale'] },
  },
  {
    id: 'henry3France', name: '亨利三世', orig: 'Henry III of France', sex: 'm', dynasty: 'valois', born: 1551, died: 1589,
    reign: '波兰国王 1573–1575；法国国王 1574–1589', father: 'henry2France', mother: 'catherineMedici',
    bio: '母亲最疼爱的儿子。先被选为波兰国王，哥哥一死就连夜逃回法国。没有子女，1589 年被一名修士刺杀，瓦卢瓦王朝就此终结。',
    look: { hair: DARK, hairStyle: 'short', beard: 'goatee', hat: 'cap', collar: 'ruff', coat: BLACK, extra: ['pearls'] },
  },
  {
    id: 'margueriteValois', name: '玛格丽特·德·瓦卢瓦', orig: 'Marguerite de Valois', sex: 'f', dynasty: 'valois', born: 1553, died: 1615,
    reign: '纳瓦拉王后；法国王后 1589–1599', father: 'henry2France', mother: 'catherineMedici', spouses: ['henry4France'], epithet: '玛戈王后',
    bio: '亨利二世和凯瑟琳的小女儿。她和新教徒亨利的婚礼几天后就发生了大屠杀。两人一直没有孩子，1599 年婚姻被宣告无效。大仲马的《玛戈王后》写的就是她。',
    look: { hair: DARK, hairStyle: 'curly', collar: 'ruff', coat: '#7a1f3d', extra: ['pearls'] },
  },
  {
    id: 'jeanneAlbret', name: '让娜·达尔布雷', orig: 'Jeanne d’Albret', sex: 'f', dynasty: 'noble', born: 1528, died: 1572,
    reign: '纳瓦拉女王 1555–1572', spouses: ['antoineBourbon'],
    bio: '弗朗索瓦一世的外甥女，法国新教徒的领袖。为儿子亨利谈成了和瓦卢瓦公主的婚事，婚礼前两个月在巴黎病逝。',
    look: { hair: DARK, hat: 'french', collar: 'ruff', coat: BLACK, extra: ['stern'] },
  },
  {
    id: 'antoineBourbon', name: '安托万·德·波旁', orig: 'Antoine de Bourbon', sex: 'm', dynasty: 'bourbon', born: 1518, died: 1562,
    reign: '纳瓦拉国王（因妻子）', spouses: ['jeanneAlbret'],
    bio: '亨利四世的父亲。在天主教和新教之间摇摆不定，1562 年围城时中弹身亡。',
    look: { hair: DARK, hairStyle: 'short', beard: 'full', collar: 'armor', coat: '#3c3c3c' },
  },
  {
    id: 'henryGuise', name: '吉斯公爵亨利', orig: 'Henry I, Duke of Guise', sex: 'm', dynasty: 'noble', born: 1550, died: 1588,
    reign: '吉斯公爵、天主教同盟首领', epithet: '刀疤脸',
    bio: '天主教同盟的首领，苏格兰玛丽女王的表哥。脸上有一道战伤，人称「刀疤脸」。在巴黎比国王还受欢迎，1588 年被亨利三世派人刺杀。',
    look: { hair: FAIR, hairStyle: 'short', beard: 'short', collar: 'ruff', coat: '#5a1a1a', extra: ['scar'] },
  },
  {
    id: 'cardinalBourbon', name: '波旁枢机主教查理', orig: 'Charles, Cardinal de Bourbon', sex: 'm', dynasty: 'bourbon', born: 1523, died: 1590,
    reign: '鲁昂大主教；天主教同盟拥立的「查理十世」',
    bio: '亨利四世的叔叔，天主教枢机主教。天主教同盟不承认新教徒亨利，拥立这位老叔叔为「查理十世」，可他当时正被侄子关着，第二年就死了。',
    look: { hair: GREY, hat: 'cap', collar: 'plain', coat: RED, extra: ['old'] },
  },
  {
    id: 'isabellaClaraEugenia', name: '伊莎贝拉·克拉拉·欧亨尼娅', orig: 'Isabella Clara Eugenia', sex: 'f', dynasty: 'habsburg', born: 1566, died: 1633,
    reign: '西属尼德兰君主 1598–1621', father: 'philip2', mother: 'elisabethValois',
    bio: '腓力二世最宠爱的女儿，亨利二世的外孙女。父亲想让她当法国女王，法国人以萨利克法为由拒绝了。后来和丈夫一起治理西属尼德兰。',
    look: { hair: FAIR, collar: 'ruff', coat: BLACK, extra: ['pearls'] },
  },
  // ---------- The Sun King's family (chapter 7) ----------
  {
    id: 'gaston', name: '奥尔良公爵加斯东', orig: 'Gaston, Duke of Orléans', sex: 'm', dynasty: 'bourbon', born: 1608, died: 1660,
    reign: '奥尔良公爵；1638 年前是王位推定继承人', father: 'henry4France', mother: 'marieMedici',
    bio: '路易十三的弟弟。哥哥结婚 23 年没有儿子，他一直是王位继承人，参与了好几次反对黎塞留的阴谋，每次都出卖同伙保住自己。',
    look: { hair: DARK, hairStyle: 'long', beard: 'goatee', collar: 'plain', coat: '#6b3fa0', extra: ['smirk'] },
  },
  {
    id: 'richelieu', name: '黎塞留', orig: 'Cardinal Richelieu', sex: 'm', dynasty: 'noble', born: 1585, died: 1642,
    reign: '首席大臣 1624–1642', epithet: '红衣主教',
    bio: '路易十三的首席大臣，压制贵族和新教徒，和哈布斯堡家族对着干。《三个火枪手》里的反派就是他。',
    look: { hair: GREY, hat: 'cap', beard: 'goatee', collar: 'plain', coat: RED, extra: ['stern'] },
  },
  {
    id: 'mazarin', name: '马扎然', orig: 'Cardinal Mazarin', sex: 'm', dynasty: 'noble', born: 1602, died: 1661,
    reign: '首席大臣 1642–1661',
    bio: '意大利人，黎塞留的接班人。安妮王太后摄政时实际治理法国，教小路易十四怎么当国王。传说他和安妮秘密结了婚。',
    look: { hair: DARK, hat: 'cap', beard: 'goatee', collar: 'plain', coat: RED, extra: ['smirk'] },
  },
  {
    id: 'philippe1Orleans', name: '「王弟」腓力', orig: 'Philippe I, Duke of Orléans', sex: 'm', dynasty: 'bourbon', born: 1640, died: 1701,
    reign: '奥尔良公爵', father: 'louis13', mother: 'anneAustria', epithet: '王弟殿下',
    bio: '路易十四唯一的弟弟，宫里人称「Monsieur」。爱打扮、爱珠宝，打仗却很勇敢。他的后代 1830 年当上了法国国王。',
    look: { hair: '#2a1a10', hairStyle: 'curly', collar: 'fur', coat: '#c06090', extra: ['pearls'] },
  },
  {
    id: 'maintenon', name: '曼特农夫人', orig: 'Madame de Maintenon', sex: 'f', dynasty: 'noble', born: 1635, died: 1719,
    reign: '国王的秘密妻子', spouses: ['louis14'],
    bio: '出身寒微，先给国王的私生子当家庭教师，王后死后秘密嫁给了路易十四。虔诚又严肃，晚年的凡尔赛因为她变得很安静。',
    look: { hair: DARK, hat: 'mourning', collar: 'plain', coat: BLACK, extra: ['stern'] },
  },
  {
    id: 'louisBurgundy', name: '勃艮第公爵路易', orig: 'Louis, Duke of Burgundy', sex: 'm', dynasty: 'bourbon', born: 1682, died: 1712,
    reign: '王太子 1711–1712', father: 'grandDauphin', mother: 'mariaTheresaSpain',
    bio: '路易十四的长孙，腓力五世的哥哥。认真好学，大家都盼着他当个好国王。1712 年他和妻子、长子在一个月内先后病死。',
    look: { hair: '#2a1a10', hairStyle: 'curly', collar: 'plain', coat: BLUE, extra: ['young', 'pale'] },
  },
  {
    id: 'louis15', name: '路易十五', orig: 'Louis XV of France', sex: 'm', dynasty: 'bourbon', born: 1710, died: 1774,
    reign: '法国国王 1715–1774', father: 'louisBurgundy', epithet: '被喜爱者',
    bio: '路易十四的曾孙。全家几乎死光，只剩他一个 2 岁的孩子。5 岁即位，在位 59 年，晚年越来越不受欢迎。据说他说过「我死后哪管洪水滔天」。',
    look: { hair: WIG, hairStyle: 'curly', hat: 'crown', collar: 'fur', coat: BLUE },
  },
  {
    id: 'philippeOrleans', name: '摄政王腓力', orig: 'Philippe II, Duke of Orléans', sex: 'm', dynasty: 'bourbon', born: 1674, died: 1723,
    reign: '法国摄政 1715–1723', father: 'philippe1Orleans', epithet: '摄政王',
    bio: '「王弟」腓力的儿子，路易十四的侄子。路易十五年幼时担任摄政。如果小国王夭折，他和西班牙的腓力五世谁继承法国，是全欧洲关心的大问题。',
    look: { hair: '#2a1a10', hairStyle: 'curly', collar: 'fur', coat: '#5a3a1a', extra: ['smirk'] },
  },
  // ---------- The Pragmatic Sanction (chapter 8) ----------
  {
    id: 'joseph1', name: '约瑟夫一世', orig: 'Joseph I, Holy Roman Emperor', sex: 'm', dynasty: 'habsburg', born: 1678, died: 1711,
    reign: '神圣罗马皇帝 1705–1711', father: 'leopold1',
    bio: '查理六世的哥哥。只有两个女儿，32 岁死于天花。他的女儿们后来都嫁给了想抢玛丽亚·特蕾莎遗产的诸侯。',
    look: { hair: WIG, hairStyle: 'curly', jaw: 1, hat: 'crown', collar: 'fur', coat: '#3c3c3c' },
  },
  {
    id: 'mariaAmalia', name: '玛丽亚·阿玛利亚', orig: 'Maria Amalia of Austria', sex: 'f', dynasty: 'habsburg', born: 1701, died: 1756,
    reign: '巴伐利亚选帝侯夫人；皇后 1742–1745', father: 'joseph1', spouses: ['charlesAlbert'],
    bio: '约瑟夫一世的小女儿。她丈夫巴伐利亚选帝侯以她的名义，和表妹玛丽亚·特蕾莎争夺哈布斯堡的遗产。',
    look: { hair: '#4a3424', hairStyle: 'curly', collar: 'square', coat: '#2c4f8c', extra: ['pearls'] },
  },
  {
    id: 'charlesAlbert', name: '查理·阿尔布雷希特', orig: 'Charles Albert of Bavaria (Emperor Charles VII)', sex: 'm', dynasty: 'noble', born: 1697, died: 1745,
    reign: '巴伐利亚选帝侯；神圣罗马皇帝查理七世 1742–1745', spouses: ['mariaAmalia'],
    bio: '娶了约瑟夫一世的女儿，不承认《国事诏书》。1742 年在法国支持下当选皇帝，可他的首都慕尼黑同一年就被奥地利军队占了。',
    look: { hair: WIG, hairStyle: 'curly', collar: 'armor', coat: '#2c4f8c' },
  },
  {
    id: 'elisabethChristine', name: '伊丽莎白·克里斯蒂娜', orig: 'Elisabeth Christine of Brunswick', sex: 'f', dynasty: 'noble', born: 1691, died: 1750,
    reign: '皇后 1711–1740', spouses: ['charles6'],
    bio: '查理六世的妻子。婚后多年只生了一个早夭的儿子和几个女儿，宫廷逼她喝各种偏方补药，想让她再生个儿子。',
    look: { hair: FAIR, hairStyle: 'curly', collar: 'square', coat: '#7a1f3d', extra: ['pearls'] },
  },
  {
    id: 'mariaTheresa', name: '玛丽亚·特蕾莎', orig: 'Maria Theresa', sex: 'f', dynasty: 'habsburg', born: 1717, died: 1780,
    reign: '奥地利女大公、匈牙利和波希米亚女王 1740–1780', father: 'charles6', mother: 'elisabethChristine', spouses: ['francisStephen'], epithet: '国母',
    bio: '哈布斯堡家族唯一的女性统治者。23 岁继承父亲的领地，四面受敌，硬是守住了。生了 16 个孩子，把女儿们嫁到了半个欧洲。',
    look: { hair: FAIR, hairStyle: 'curly', hat: 'crown', collar: 'square', coat: '#2c4f8c', extra: ['pearls'] },
  },
  {
    id: 'francisStephen', name: '弗朗茨·斯蒂芬', orig: 'Francis I, Holy Roman Emperor', sex: 'm', dynasty: 'noble', born: 1708, died: 1765,
    reign: '洛林公爵；神圣罗马皇帝弗朗茨一世 1745–1765', spouses: ['mariaTheresa'],
    bio: '洛林公爵，玛丽亚·特蕾莎从小喜欢的人。为了娶她，被迫用祖传的洛林换了托斯卡纳。妻子执政，他管钱，是个很会理财的皇帝。',
    look: { hair: WIG, hairStyle: 'curly', hat: 'crown', collar: 'fur', coat: '#5a3a1a', extra: ['smirk'] },
  },
  {
    id: 'frederick2', name: '腓特烈二世', orig: 'Frederick II of Prussia', sex: 'm', dynasty: 'noble', born: 1712, died: 1786,
    reign: '普鲁士国王 1740–1786', epithet: '腓特烈大王',
    bio: '和玛丽亚·特蕾莎同一年继位，几个月后就出兵抢走了西里西亚。玛丽亚·特蕾莎一辈子都恨他，管他叫「那个恶人」。',
    look: { hair: GREY, hairStyle: 'short', hat: 'tall', collar: 'plain', coat: '#2a3a5a', extra: ['smirk'] },
  },
  {
    id: 'joseph2', name: '约瑟夫二世', orig: 'Joseph II, Holy Roman Emperor', sex: 'm', dynasty: 'habsburg', born: 1741, died: 1790,
    reign: '神圣罗马皇帝 1765–1790', father: 'francisStephen', mother: 'mariaTheresa',
    bio: '玛丽亚·特蕾莎的长子。1741 年母亲抱着还是婴儿的他向匈牙利贵族求援。后来是个急性子的改革者，还专程去凡尔赛劝妹妹玛丽·安托瓦内特收敛点。',
    look: { hair: WIG, hairStyle: 'short', collar: 'plain', coat: '#2a3a5a' },
  },
  {
    id: 'marieAntoinette', name: '玛丽·安托瓦内特', orig: 'Marie Antoinette', sex: 'f', dynasty: 'habsburg', born: 1755, died: 1793,
    reign: '法国王后 1774–1792', father: 'francisStephen', mother: 'mariaTheresa', spouses: ['louis16'],
    bio: '玛丽亚·特蕾莎的小女儿。14 岁嫁给法国王太子，用来巩固奥地利和法国的新同盟。法国大革命中被送上断头台。「让他们吃蛋糕」这句话其实不是她说的。',
    look: { hair: WIG, hairStyle: 'curly', hat: 'crown', collar: 'square', coat: '#c06090', extra: ['pearls'] },
  },
  {
    id: 'louisFerdinand', name: '王太子路易·斐迪南', orig: 'Louis, Dauphin of France (1729–1765)', sex: 'm', dynasty: 'bourbon', born: 1729, died: 1765,
    reign: '王太子 1729–1765', father: 'louis15',
    bio: '路易十五唯一长大的儿子，比父亲先死，没能当上国王。他的三个儿子后来都当了国王：路易十六、路易十八和查理十世。',
    look: { hair: WIG, hairStyle: 'curly', collar: 'plain', coat: BLUE, extra: ['wide'] },
  },
  {
    id: 'louis16', name: '路易十六', orig: 'Louis XVI of France', sex: 'm', dynasty: 'bourbon', born: 1754, died: 1793,
    reign: '法国国王 1774–1792', father: 'louisFerdinand', spouses: ['marieAntoinette'],
    bio: '路易十五的孙子，害羞、爱打猎、爱修锁。20 岁即位，遇上财政危机和大革命。1793 年 1 月被送上断头台。',
    look: { hair: WIG, hairStyle: 'curly', hat: 'crown', collar: 'fur', coat: BLUE, extra: ['wide'] },
  },
];
