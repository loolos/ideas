import type { Person } from './types';

// Colours repeated from people.ts so this file has no import cycle.
const BLACK = '#2b2b2b';
const DARK = '#4a3424';

const AUBURN = '#b5532a';
const FAIR = '#d8b25a';
const GREY = '#9a9a9a';
const WIG = '#3a2a1e';

/** Volume 1: Burgundy, the Catholic Monarchs' children, Charles V and the Spanish Habsburgs. */
export const HABSBURG: Person[] = [
  // ---------- Burgundy ----------
  {
    id: 'charlesBold', name: '大胆查理', orig: 'Charles the Bold, Duke of Burgundy', sex: 'm', dynasty: 'valois', born: 1433, died: 1477,
    reign: '勃艮第公爵 1467–1477', spouses: ['margaretYork'], epithet: '最后一位勃艮第公爵',
    bio: '统治着从荷兰到勃艮第的富庶领地，一心想当国王。1477 年在南锡战死，尸体几天后才在冰冻的池塘边被认出来。唯一的继承人是女儿玛丽。',
    look: { hair: BLACK, hairStyle: 'page', collar: 'armor', coat: '#3c3c3c', extra: ['stern'] },
  },
  {
    id: 'margaretYork', name: '约克的玛格丽特', orig: 'Margaret of York', sex: 'f', dynasty: 'york', born: 1446, died: 1503,
    reign: '勃艮第公爵夫人', father: 'richardYork', mother: 'cecily', epithet: '爱德华四世的妹妹',
    bio: '爱德华四世和理查三世的妹妹，大胆查理的第三任妻子。自己没有孩子，却把继女玛丽和外孙辈当亲生的照顾。后来还资助过冒充约克王子的珀金·沃贝克。',
    look: { hair: FAIR, hat: 'hennin', collar: 'plain', coat: '#7a1f3d' },
  },
  {
    id: 'maryBurgundy', name: '勃艮第的玛丽', orig: 'Mary of Burgundy', sex: 'f', dynasty: 'valois', born: 1457, died: 1482,
    reign: '勃艮第女公爵 1477–1482', father: 'charlesBold', spouses: ['maximilian1'], epithet: '全欧洲最富有的女继承人',
    bio: '20 岁继承父亲的领地，拒绝了法王给她安排的 7 岁新郎，嫁给哈布斯堡的马克西米利安。25 岁打猎时坠马身亡。她的嫁妆让哈布斯堡家族发了家。',
    look: { hair: FAIR, hat: 'hennin', collar: 'plain', coat: '#2c4f8c', extra: ['young'] },
  },
  {
    id: 'frederick3', name: '腓特烈三世', orig: 'Frederick III, Holy Roman Emperor', sex: 'm', dynasty: 'habsburg', born: 1415, died: 1493,
    reign: '神圣罗马皇帝 1452–1493',
    bio: '又穷又慢、却特别长寿的皇帝。他的座右铭 AEIOU 常被解释成「奥地利注定统治全世界」。为儿子谈成了勃艮第这门亲事。',
    look: { hair: GREY, hairStyle: 'page', hat: 'crown', collar: 'fur', coat: '#5a3a1a', extra: ['old'] },
  },
  {
    id: 'maximilian1', name: '马克西米利安一世', orig: 'Maximilian I', sex: 'm', dynasty: 'habsburg', born: 1459, died: 1519,
    reign: '神圣罗马皇帝 1508–1519', father: 'frederick3', spouses: ['maryBurgundy'], epithet: '最后的骑士',
    bio: '靠婚姻发家的典范：自己娶了勃艮第，又让儿子娶西班牙、孙子孙女娶匈牙利和波希米亚。总是缺钱，打仗靠借贷。',
    look: { hair: AUBURN, hairStyle: 'page', jaw: 1, hat: 'crown', collar: 'fur', coat: '#3c3c3c' },
  },
  {
    id: 'louis11', name: '路易十一', orig: 'Louis XI of France', sex: 'm', dynasty: 'valois', born: 1423, died: 1483,
    reign: '法国国王 1461–1483', epithet: '蜘蛛国王',
    bio: '精于算计，人称「万能的蜘蛛」。大胆查理一死就出兵占了勃艮第，还想让女继承人嫁给自己的儿子。',
    look: { hair: GREY, hairStyle: 'short', hat: 'cap', collar: 'plain', coat: '#4a4a4a', extra: ['smirk'] },
  },
  {
    id: 'philipHandsome', name: '美男子腓力', orig: 'Philip the Handsome', sex: 'm', dynasty: 'habsburg', born: 1478, died: 1506,
    reign: '卡斯蒂利亚国王 1506', father: 'maximilian1', mother: 'maryBurgundy', spouses: ['juana'], epithet: '美男子',
    bio: '4 岁继承母亲的低地领地，18 岁娶西班牙公主胡安娜。妻子意外成了卡斯蒂利亚女王，他跟着当了国王，只当了两个多月就病死了。',
    look: { hair: FAIR, hairStyle: 'page', collar: 'fur', coat: '#2c4f8c', extra: ['young'] },
  },
  {
    id: 'margaretAustria', name: '奥地利的玛格丽特', orig: 'Margaret of Austria', sex: 'f', dynasty: 'habsburg', born: 1480, died: 1530,
    reign: '尼德兰总督 1507–1530', father: 'maximilian1', mother: 'maryBurgundy', spouses: ['johnAsturias'],
    bio: '3 岁被送去法国当未来王后，11 岁被退婚送回；嫁西班牙王子，半年守寡；再嫁萨伏依公爵，又守寡。后来替侄子查理五世管理尼德兰，把他带大。',
    look: { hair: AUBURN, hat: 'wimple', collar: 'plain', coat: BLACK },
  },
  // ---------- The Catholic Monarchs' children ----------
  {
    id: 'johnAsturias', name: '胡安王子', orig: 'John, Prince of Asturias', sex: 'm', dynasty: 'trastamara', born: 1478, died: 1497,
    reign: '阿斯图里亚斯亲王', father: 'ferdinand2', mother: 'isabella1', spouses: ['margaretAustria'],
    bio: '天主教双王唯一的儿子，西班牙全部希望所在。婚后半年就病死了，年仅 19 岁。',
    look: { hair: FAIR, hairStyle: 'page', collar: 'plain', coat: '#8a5a1a', extra: ['young', 'pale'] },
  },
  {
    id: 'isabellaElder', name: '大公主伊莎贝拉', orig: 'Isabella of Aragon, Queen of Portugal', sex: 'f', dynasty: 'trastamara', born: 1470, died: 1498,
    reign: '葡萄牙王后', father: 'ferdinand2', mother: 'isabella1', spouses: ['manuel1'],
    bio: '天主教双王的长女。弟弟死后成了西班牙的继承人，一年后生下儿子米格尔时去世。',
    look: { hair: AUBURN, hat: 'veil', collar: 'plain', coat: '#5a2a1a' },
  },
  {
    id: 'manuel1', name: '曼努埃尔一世', orig: 'Manuel I of Portugal', sex: 'm', dynasty: 'noble', born: 1469, died: 1521,
    reign: '葡萄牙国王 1495–1521', spouses: ['isabellaElder', 'mariaAragon', 'eleanor'], epithet: '幸运王',
    bio: '先后娶了天主教双王的两个女儿，最后又娶了她们的外孙女。达·伽马就是他派去印度的。',
    look: { hair: DARK, hairStyle: 'page', hat: 'crown', collar: 'fur', coat: '#1f5a3a' },
  },
  {
    id: 'miguel', name: '米格尔王子', orig: 'Miguel da Paz', sex: 'm', dynasty: 'trastamara', born: 1498, died: 1500,
    reign: '葡萄牙、卡斯蒂利亚和阿拉贡的继承人', father: 'manuel1', mother: 'isabellaElder',
    bio: '他要是活下来，西班牙和葡萄牙就会合成一国。两岁时夭折。',
    look: { hairStyle: 'bald', collar: 'plain', coat: '#f0e6d0', extra: ['baby'] },
  },
  {
    id: 'mariaAragon', name: '阿拉贡的玛丽亚', orig: 'Maria of Aragon, Queen of Portugal', sex: 'f', dynasty: 'trastamara', born: 1482, died: 1517,
    reign: '葡萄牙王后 1500–1517', father: 'ferdinand2', mother: 'isabella1', spouses: ['manuel1'],
    bio: '天主教双王的三女儿。姐姐伊莎贝拉死后，她嫁给了姐夫曼努埃尔一世，生了十个孩子。女儿葡萄牙的伊莎贝拉后来嫁给了表哥查理五世。',
    look: { hair: AUBURN, hat: 'veil', collar: 'plain', coat: '#1f5a3a' },
  },
  // ---------- Charles V's family ----------
  {
    id: 'ferdinand1', name: '斐迪南一世', orig: 'Ferdinand I, Holy Roman Emperor', sex: 'm', dynasty: 'habsburg', born: 1503, died: 1564,
    reign: '奥地利大公；神圣罗马皇帝 1556–1564', father: 'philipHandsome', mother: 'juana', spouses: ['annaHungary'],
    bio: '查理五世的弟弟，在西班牙长大，却被哥哥派去管奥地利。娶了匈牙利公主，1526 年大舅子战死后继承了匈牙利和波希米亚。奥地利哈布斯堡一支的始祖。',
    look: { hair: DARK, hairStyle: 'bob', beard: 'short', jaw: 1, hat: 'crown', collar: 'fur', coat: '#3c3c3c' },
  },
  {
    id: 'annaHungary', name: '匈牙利的安娜', orig: 'Anna of Bohemia and Hungary', sex: 'f', dynasty: 'noble', born: 1503, died: 1547,
    reign: '罗马人民的王后', spouses: ['ferdinand1'],
    bio: '1515 年维也纳双重婚约的一方：她嫁斐迪南，她哥哥路易娶斐迪南的妹妹玛丽。哥哥战死后，匈牙利和波希米亚就落到了哈布斯堡手里。',
    look: { hair: FAIR, hat: 'french', collar: 'plain', coat: '#7a1f3d' },
  },
  {
    id: 'maryHungary', name: '匈牙利的玛丽', orig: 'Mary of Hungary', sex: 'f', dynasty: 'habsburg', born: 1505, died: 1558,
    reign: '匈牙利王后；尼德兰总督 1531–1555', father: 'philipHandsome', mother: 'juana',
    bio: '查理五世的妹妹。丈夫匈牙利国王路易二世 1526 年在莫哈奇战死，她守寡后替哥哥管了 24 年尼德兰，比许多男人都能干。',
    look: { hair: FAIR, hat: 'wimple', jaw: 1, collar: 'plain', coat: BLACK },
  },
  {
    id: 'eleanor', name: '奥地利的埃莉诺', orig: 'Eleanor of Austria', sex: 'f', dynasty: 'habsburg', born: 1498, died: 1558,
    reign: '葡萄牙王后，后为法国王后', father: 'philipHandsome', mother: 'juana', spouses: ['manuel1', 'francis1'],
    bio: '查理五世的姐姐。先嫁给比她大 29 岁的葡萄牙国王曼努埃尔（她姨妈们的丈夫），后来作为和约的一部分嫁给哥哥的死对头法王弗朗索瓦一世。',
    look: { hair: AUBURN, hat: 'french', collar: 'square', coat: '#3a5ba0' },
  },
  {
    id: 'francis1', name: '弗朗索瓦一世', orig: 'Francis I of France', sex: 'm', dynasty: 'valois', born: 1494, died: 1547,
    reign: '法国国王 1515–1547', spouses: ['eleanor'], epithet: '大鼻子国王',
    bio: '文艺复兴国王，把达·芬奇请到法国养老。和查理五世争了一辈子：竞选皇帝输了，帕维亚之战还当了俘虏。',
    look: { hair: DARK, hairStyle: 'short', beard: 'full', hat: 'cap', collar: 'fur', coat: '#2b3f8c', extra: ['smirk'] },
  },
  {
    id: 'isabellaPortugal', name: '葡萄牙的伊莎贝拉', orig: 'Isabella of Portugal', sex: 'f', dynasty: 'noble', born: 1503, died: 1539,
    reign: '皇后、西班牙王后', father: 'manuel1', mother: 'mariaAragon', spouses: ['charles5'],
    bio: '查理五世的表妹和妻子，提香画过她。丈夫常年在外，她替他治理西班牙。36 岁死于难产，查理从此一直穿黑衣。',
    look: { hair: AUBURN, hat: 'french', collar: 'square', coat: '#5a1a2a', extra: ['pearls'] },
  },
  // ---------- Spanish Habsburgs ----------
  {
    id: 'mariaManuela', name: '玛丽亚·曼努埃拉', orig: 'Maria Manuela of Portugal', sex: 'f', dynasty: 'noble', born: 1527, died: 1545,
    reign: '阿斯图里亚斯王妃', spouses: ['philip2'],
    bio: '腓力二世的第一任妻子，也是他的双重表妹。16 岁结婚，生下唐·卡洛斯四天后去世。',
    look: { hair: DARK, hat: 'french', collar: 'square', coat: '#3a3a5a', extra: ['young'] },
  },
  {
    id: 'donCarlos', name: '唐·卡洛斯', orig: 'Carlos, Prince of Asturias', sex: 'm', dynasty: 'habsburg', born: 1545, died: 1568,
    reign: '阿斯图里亚斯亲王', father: 'philip2', mother: 'mariaManuela',
    bio: '腓力二世的长子。祖先近亲结婚太多，他只有四位曾祖父母（正常人有八位）。性情暴躁，摔伤头后更加失控，被父亲关押，半年后死在囚室里。',
    look: { hair: FAIR, hairStyle: 'short', jaw: 1, collar: 'ruff', coat: BLACK, extra: ['hunch', 'pale'] },
  },
  {
    id: 'elisabethValois', name: '瓦卢瓦的伊丽莎白', orig: 'Elisabeth of Valois', sex: 'f', dynasty: 'valois', born: 1545, died: 1568,
    reign: '西班牙王后 1559–1568', father: 'henry2France', mother: 'catherineMedici', spouses: ['philip2'],
    bio: '法王亨利二世的女儿，原本许配给唐·卡洛斯，结果嫁给了他父亲腓力二世。腓力对她很好，她 23 岁死于流产。',
    look: { hair: DARK, hat: 'french', collar: 'ruff', coat: '#2b3f8c', extra: ['pearls', 'young'] },
  },
  {
    id: 'maximilian2', name: '马克西米利安二世', orig: 'Maximilian II', sex: 'm', dynasty: 'habsburg', born: 1527, died: 1576,
    reign: '神圣罗马皇帝 1564–1576', father: 'ferdinand1', mother: 'annaHungary', spouses: ['mariaSpain'],
    bio: '斐迪南一世的儿子，娶了堂妹，也就是查理五世的女儿玛丽亚。他们的女儿安娜嫁给了舅舅腓力二世。',
    look: { hair: DARK, hairStyle: 'short', beard: 'full', jaw: 1, hat: 'crown', collar: 'ruff', coat: BLACK },
  },
  {
    id: 'mariaSpain', name: '西班牙的玛丽亚', orig: 'Maria of Austria, Holy Roman Empress', sex: 'f', dynasty: 'habsburg', born: 1528, died: 1603,
    reign: '皇后', father: 'charles5', mother: 'isabellaPortugal', spouses: ['maximilian2'],
    bio: '查理五世的女儿，腓力二世的妹妹。嫁给堂兄马克西米利安二世，生了 16 个孩子。',
    look: { hair: FAIR, hat: 'french', jaw: 1, collar: 'ruff', coat: BLACK, extra: ['pearls'] },
  },
  {
    id: 'annaAustria', name: '奥地利的安娜', orig: 'Anna of Austria, Queen of Spain', sex: 'f', dynasty: 'habsburg', born: 1549, died: 1580,
    reign: '西班牙王后 1570–1580', father: 'maximilian2', mother: 'mariaSpain', spouses: ['philip2'],
    bio: '腓力二世的第四任妻子，也是他的亲外甥女。生了五个孩子，只有腓力三世活到成年。',
    look: { hair: FAIR, hat: 'french', jaw: 1, collar: 'ruff', coat: '#3a3a5a', extra: ['pearls'] },
  },
  {
    id: 'philip3', name: '腓力三世', orig: 'Philip III of Spain', sex: 'm', dynasty: 'habsburg', born: 1578, died: 1621,
    reign: '西班牙国王 1598–1621', father: 'philip2', mother: 'annaAustria', spouses: ['margaretStyria'], epithet: '虔诚者',
    bio: '腓力二世和外甥女安娜的儿子。不爱理政，把国事交给宠臣莱尔马公爵。娶了另一位奥地利表妹。',
    look: { hair: FAIR, hairStyle: 'short', beard: 'goatee', jaw: 2, hat: 'crown', collar: 'ruff', coat: BLACK },
  },
  {
    id: 'margaretStyria', name: '施蒂里亚的玛格丽特', orig: 'Margaret of Austria, Queen of Spain', sex: 'f', dynasty: 'habsburg', born: 1584, died: 1611,
    reign: '西班牙王后 1599–1611', spouses: ['philip3'],
    bio: '奥地利一支的公主，腓力三世的表妹。她的儿子是腓力四世，女儿安娜嫁给了法王路易十三。',
    look: { hair: AUBURN, hat: 'french', jaw: 1, collar: 'ruff', coat: BLACK, extra: ['pearls'] },
  },
  {
    id: 'philip4', name: '腓力四世', orig: 'Philip IV of Spain', sex: 'm', dynasty: 'habsburg', born: 1605, died: 1665,
    reign: '西班牙国王 1621–1665', father: 'philip3', mother: 'margaretStyria', spouses: ['elisabethFrance', 'mariana'], epithet: '星球之王',
    bio: '委拉斯开兹的老板。第一任妻子是法国公主，死后他娶了自己的外甥女玛丽安娜。前后生了十几个合法子女，长大成人的只有两个女儿和一个病弱的儿子。',
    look: { hair: FAIR, hairStyle: 'page', beard: 'goatee', jaw: 2, collar: 'plain', coat: BLACK, extra: ['stern'] },
  },
  {
    id: 'mariaAnnaSpain', name: '西班牙的玛丽亚·安娜', orig: 'Maria Anna of Spain', sex: 'f', dynasty: 'habsburg', born: 1606, died: 1646,
    reign: '皇后', father: 'philip3', mother: 'margaretStyria', spouses: ['ferdinand3'],
    bio: '腓力四世的妹妹，嫁给奥地利的表哥斐迪南三世。她的女儿玛丽安娜后来嫁给了舅舅腓力四世，儿子利奥波德娶了外甥女。',
    look: { hair: FAIR, hat: 'french', jaw: 1, collar: 'ruff', coat: '#3a3a5a' },
  },
  {
    id: 'ferdinand3', name: '斐迪南三世', orig: 'Ferdinand III, Holy Roman Emperor', sex: 'm', dynasty: 'habsburg', born: 1608, died: 1657,
    reign: '神圣罗马皇帝 1637–1657', spouses: ['mariaAnnaSpain'],
    bio: '奥地利一支的皇帝，签了结束三十年战争的《威斯特伐利亚和约》。娶了西班牙表妹。',
    look: { hair: DARK, hairStyle: 'page', beard: 'goatee', jaw: 1, hat: 'crown', collar: 'plain', coat: BLACK },
  },
  {
    id: 'elisabethFrance', name: '法国的伊丽莎白', orig: 'Elisabeth of France', sex: 'f', dynasty: 'bourbon', born: 1602, died: 1644,
    reign: '西班牙王后 1621–1644', father: 'henry4France', mother: 'marieMedici', spouses: ['philip4'],
    bio: '法王亨利四世的女儿，路易十三的妹妹。1615 年和哥哥一起参加「交换新娘」：她嫁去西班牙，西班牙公主安娜嫁来法国。她的女儿玛丽亚·特蕾莎嫁给了路易十四。',
    look: { hair: DARK, hat: 'french', collar: 'ruff', coat: '#2b3f8c', extra: ['pearls'] },
  },
  {
    id: 'mariana', name: '奥地利的玛丽安娜', orig: 'Mariana of Austria', sex: 'f', dynasty: 'habsburg', born: 1634, died: 1696,
    reign: '西班牙王后 1649–1665；摄政 1665–1675', father: 'ferdinand3', mother: 'mariaAnnaSpain', spouses: ['philip4'],
    bio: '原本要嫁给表哥巴尔塔萨·卡洛斯王子，王子死后，14 岁的她嫁给了 44 岁的舅舅腓力四世。丈夫死后替病弱的儿子卡洛斯二世摄政。',
    look: { hair: FAIR, hat: 'veil', jaw: 1, collar: 'plain', coat: BLACK },
  },
  {
    id: 'margaretTheresa', name: '玛格丽特·特蕾莎', orig: 'Margaret Theresa of Spain', sex: 'f', dynasty: 'habsburg', born: 1651, died: 1673,
    reign: '皇后 1666–1673', father: 'philip4', mother: 'mariana', spouses: ['leopold1'],
    bio: '委拉斯开兹名画《宫娥》正中间那个金发小公主。15 岁嫁给舅舅利奥波德一世，21 岁死于第六次怀孕。',
    look: { hair: FAIR, hairStyle: 'long', jaw: 1, collar: 'plain', coat: '#e0c8b0', extra: ['young'] },
  },
  {
    id: 'leopold1', name: '利奥波德一世', orig: 'Leopold I, Holy Roman Emperor', sex: 'm', dynasty: 'habsburg', born: 1640, died: 1705,
    reign: '神圣罗马皇帝 1658–1705', father: 'ferdinand3', mother: 'mariaAnnaSpain', spouses: ['margaretTheresa'],
    bio: '哈布斯堡下巴最突出的皇帝之一。娶了外甥女玛格丽特·特蕾莎。她死后又娶了两任，第三任妻子生的小儿子查理后来跟法国争西班牙王位。',
    look: { hair: WIG, hairStyle: 'curly', beard: 'stubble', jaw: 2, hat: 'crown', collar: 'plain', coat: '#7b1e1e' },
  },
  {
    id: 'charles2', name: '卡洛斯二世', orig: 'Charles II of Spain', sex: 'm', dynasty: 'habsburg', born: 1661, died: 1700,
    reign: '西班牙国王 1665–1700', father: 'philip4', mother: 'mariana', epithet: '中了魔法的人',
    bio: '舅舅和外甥女的儿子，近亲繁殖的极端例子。下巴大到咀嚼困难，4 岁才会说话，8 岁才会走路。娶过两任妻子，没有子女。他死后，西班牙哈布斯堡一支断绝。',
    look: { hair: FAIR, hairStyle: 'long', jaw: 2, collar: 'plain', coat: BLACK, extra: ['dazed', 'pale'] },
  },
  {
    id: 'mariaAntonia', name: '玛丽亚·安东尼娅', orig: 'Maria Antonia of Austria', sex: 'f', dynasty: 'habsburg', born: 1669, died: 1692,
    reign: '巴伐利亚选帝侯夫人', father: 'leopold1', mother: 'margaretTheresa',
    bio: '利奥波德一世和玛格丽特·特蕾莎唯一长大的孩子，嫁给巴伐利亚选帝侯，生下约瑟夫·斐迪南后去世。',
    look: { hair: FAIR, hat: 'french', jaw: 1, collar: 'plain', coat: '#3a5ba0' },
  },
  {
    id: 'josephFerdinand', name: '约瑟夫·斐迪南', orig: 'Joseph Ferdinand of Bavaria', sex: 'm', dynasty: 'noble', born: 1692, died: 1699,
    reign: '西班牙王位的指定继承人', mother: 'mariaAntonia',
    bio: '玛格丽特·特蕾莎的外孙。卡洛斯二世 1698 年立他为继承人，各国都能接受。第二年他 6 岁就病死了，欧洲失去了最后一个和平解决方案。',
    look: { hair: FAIR, hairStyle: 'curly', collar: 'plain', coat: '#3a5ba0', extra: ['child'] },
  },
  {
    id: 'charles6', name: '查理六世', orig: 'Charles VI, Holy Roman Emperor', sex: 'm', dynasty: 'habsburg', born: 1685, died: 1740,
    reign: '神圣罗马皇帝 1711–1740；自称西班牙国王「卡洛斯三世」', father: 'leopold1', spouses: ['elisabethChristine'],
    bio: '利奥波德一世和第三任妻子的小儿子。为争西班牙王位打了十几年仗。没有儿子，晚年一心让欧洲各国承认女儿玛丽亚·特蕾莎的继承权。',
    look: { hair: WIG, hairStyle: 'curly', jaw: 1, hat: 'crown', collar: 'plain', coat: '#7b1e1e' },
  },
  // ---------- Bourbon claimants to Spain (more in volume 2) ----------
  {
    id: 'mariaTheresaSpain', name: '西班牙的玛丽亚·特蕾莎', orig: 'Maria Theresa of Spain', sex: 'f', dynasty: 'habsburg', born: 1638, died: 1683,
    reign: '法国王后 1660–1683', father: 'philip4', mother: 'elisabethFrance', spouses: ['louis14'],
    bio: '腓力四世的长女，嫁给双重表哥路易十四。婚约里她放弃西班牙继承权，条件是西班牙付 50 万埃居嫁妆。西班牙一直没付，法国就说放弃无效。',
    look: { hair: FAIR, hairStyle: 'long', jaw: 1, collar: 'plain', coat: '#2b3f8c', extra: ['pearls'] },
  },
  {
    id: 'grandDauphin', name: '大王太子路易', orig: 'Louis, Grand Dauphin', sex: 'm', dynasty: 'bourbon', born: 1661, died: 1711,
    reign: '法国王太子', father: 'louis14', mother: 'mariaTheresaSpain',
    bio: '路易十四唯一长大的合法儿子，当了 49 年王太子，比父亲早死四年。传说他说过：「国王的父亲，国王的儿子，从来不是国王。」',
    look: { hair: WIG, hairStyle: 'curly', collar: 'plain', coat: '#2b3f8c', extra: ['wide'] },
  },
  {
    id: 'philip5', name: '腓力五世', orig: 'Philip V of Spain', sex: 'm', dynasty: 'bourbon', born: 1683, died: 1746,
    reign: '西班牙国王 1700–1746', father: 'grandDauphin', epithet: '西班牙第一位波旁国王',
    bio: '路易十四的孙子，原本是安茹公爵。17 岁按卡洛斯二世的遗嘱继承西班牙，为此打了 13 年仗。今天的西班牙国王就是他的后代。',
    look: { hair: WIG, hairStyle: 'curly', hat: 'crown', collar: 'plain', coat: '#2b3f8c', extra: ['young'] },
  },
];
