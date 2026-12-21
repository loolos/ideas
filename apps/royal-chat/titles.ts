import { getLang } from './i18n';

/**
 * What each person was at a given moment, shown in chat as "安茹的玛格丽特（王后）".
 * Each entry starts on its date and lasts until the next one; null shows nothing.
 * Only offices and royal ranks the name itself does not already say.
 */
const TITLES: Record<string, Array<[string, string | null]>> = {
  henry6: [['1422-09-01', '国王'], ['1461-03-04', '被废的国王'], ['1470-10-03', '国王（复位）'], ['1471-04-11', '阶下囚']],
  margaretAnjou: [['1445-04-23', '王后'], ['1461-03-04', '流亡王后'], ['1470-10-03', '王后'], ['1471-05-04', '俘虏']],
  richardYork: [
    ['1411-01-01', null],
    ['1454-03-27', '护国公'],
    ['1455-02-25', null],
    ['1455-11-19', '护国公'],
    ['1456-02-25', null],
    ['1460-10-31', '王位继承人、护国公'],
  ],
  edward4: [['1442-01-01', '马奇伯爵'], ['1460-12-30', '约克公爵'], ['1461-03-04', '国王'], ['1470-10-02', '流亡国王'], ['1471-04-11', '国王']],
  cecily: [['1429-01-01', '约克公爵夫人'], ['1461-03-04', '国王之母']],
  salisbury: [['1454-04-02', '大法官'], ['1455-03-07', null]],
  woodville: [
    ['1437-01-01', '格雷爵士遗孀'],
    ['1464-09-14', '王后'],
    ['1483-04-09', '王太后'],
    ['1483-06-25', '前王后'],
    ['1486-01-18', '王太后'],
  ],
  edward5: [['1470-11-02', '王子'], ['1483-04-09', '国王'], ['1483-06-26', '被废的国王']],
  richard3: [['1461-11-01', '格洛斯特公爵'], ['1483-05-10', '护国公'], ['1483-06-26', '国王']],
  stanley: [['1459-01-01', '斯坦利勋爵'], ['1485-10-27', '德比伯爵']],
  henry7: [['1457-01-28', '里士满伯爵'], ['1485-08-22', '国王']],
  margaretBeaufort: [['1472-06-01', '斯坦利夫人'], ['1485-08-22', '国王之母']],
  elizabethYork: [['1466-02-11', '公主'], ['1486-01-18', '王后']],
  henry8: [['1494-11-01', '约克公爵'], ['1504-02-18', '威尔士亲王'], ['1509-04-21', '国王']],
  catherineAragon: [['1501-11-14', '威尔士王妃'], ['1502-04-02', '亲王遗孀'], ['1509-06-11', '王后'], ['1533-05-23', '亲王遗孀']],
  anneBoleyn: [['1522-01-01', '王后的侍女'], ['1532-09-01', '彭布罗克女侯爵'], ['1533-05-28', '王后'], ['1536-05-17', '被废王后']],
  catherineParr: [['1534-01-01', '拉蒂默勋爵夫人'], ['1543-07-12', '王后'], ['1544-07-11', '王后、摄政'], ['1544-09-30', '王后'], ['1547-01-28', '王太后']],
  edward6: [['1537-10-12', '王子'], ['1547-01-28', '国王']],
  janeGrey: [['1553-07-10', '女王'], ['1553-07-19', '被废女王']],
  maryI: [['1516-02-18', '公主'], ['1533-09-07', '被废公主'], ['1553-07-19', '女王']],
  elizabethI: [['1533-09-07', '公主'], ['1536-05-17', '被废公主'], ['1558-11-17', '女王']],
  philip2: [['1527-05-21', '西班牙王子'], ['1554-07-25', '英格兰共治国王'], ['1556-01-16', '西班牙国王、英格兰共治国王'], ['1558-11-17', '西班牙国王']],
  charles5: [['1506-09-25', '勃艮第公爵'], ['1516-01-23', '西班牙国王'], ['1519-06-28', '神圣罗马皇帝'], ['1556-01-16', '退位的皇帝']],
  ferdinand2: [['1479-01-20', '阿拉贡国王'], ['1507-08-21', '阿拉贡国王、卡斯蒂利亚摄政']],
  margaretTudor: [['1489-11-28', '英格兰公主'], ['1503-08-08', '苏格兰王后'], ['1513-09-09', '太后、摄政'], ['1514-09-18', '苏格兰太后']],
  maryTudor: [['1496-03-18', '英格兰公主'], ['1514-10-09', '法国王后'], ['1515-01-01', '法国王太后'], ['1515-03-03', '法国王太后、萨福克公爵夫人']],
  brandon: [['1514-02-01', null]],
  edwardSeymour: [['1537-10-18', '赫特福德伯爵'], ['1547-01-31', '护国公']],
  arran: [['1543-01-03', '摄政'], ['1554-04-12', null]],
  louis12: [['1498-04-07', '法国国王']],
  wolsey: [['1515-12-24', '大法官'], ['1529-10-18', '失宠']],
  cromwell: [['1534-04-01', '国务大臣'], ['1540-06-10', '阶下囚']],
  janeSeymour: [['1530-01-01', '王后的侍女'], ['1536-05-30', '王后']],
  anneCleves: [['1540-01-06', '王后'], ['1540-07-09', '国王的好妹妹']],
  catherineHoward: [['1539-12-01', '王后的侍女'], ['1540-07-28', '王后'], ['1541-11-23', '被废王后']],
  james4: [['1488-06-11', '苏格兰国王']],
  james5: [['1513-09-09', '苏格兰国王']],
  maryGuise: [['1538-06-12', '苏格兰王后'], ['1542-12-14', '苏格兰太后'], ['1554-04-12', '摄政']],
  maryQoS: [
    ['1542-12-14', '苏格兰女王'],
    ['1558-04-24', '苏格兰女王、法国王太子妃'],
    ['1559-07-10', '苏格兰女王、法国王后'],
    ['1560-12-05', '苏格兰女王'],
    ['1567-07-24', '被废女王'],
  ],
  francis2: [['1547-03-31', '法国王太子'], ['1559-07-10', '法国国王']],
  darnley: [['1565-07-29', '王夫，称国王']],
  bothwell: [['1567-05-15', '女王的丈夫'], ['1567-06-15', '逃亡中']],
  moray: [['1567-08-22', '摄政']],
  lennox: [['1570-07-12', '摄政']],
  margaretDouglas: [['1544-07-06', '伦诺克斯伯爵夫人']],
  james6: [['1567-07-24', '苏格兰国王'], ['1603-03-24', '英格兰及苏格兰国王']],
  robertCecil: [['1596-07-05', '国务大臣']],
  charlesBold: [['1467-06-15', '勃艮第公爵']],
  margaretYork: [['1468-07-03', '勃艮第公爵夫人'], ['1477-01-05', '公爵遗孀']],
  henry2France: [['1547-03-31', '法国国王']],
  catherineMedici: [['1547-03-31', '王后'], ['1559-07-10', '王太后']],
  charles9: [['1560-12-05', '国王']],
  henry3France: [['1566-01-01', '安茹公爵'], ['1573-05-11', '波兰国王'], ['1574-05-30', '国王']],
  margueriteValois: [['1553-05-14', '公主'], ['1572-08-18', '纳瓦拉王后'], ['1589-08-02', '王后'], ['1599-12-17', '前王后']],
  jeanneAlbret: [['1555-05-25', '纳瓦拉女王']],
  henryGuise: [['1563-02-24', '吉斯公爵'], ['1576-06-01', '天主教同盟首领']],
  cardinalBourbon: [['1550-01-01', '枢机主教'], ['1589-08-02', '同盟拥立的「查理十世」']],
  isabellaClaraEugenia: [['1566-08-12', '西班牙公主'], ['1598-05-06', '尼德兰君主']],
  gaston: [['1626-08-06', '奥尔良公爵']],
  richelieu: [['1622-09-05', '枢机主教'], ['1624-08-13', '首席大臣']],
  mazarin: [['1641-12-16', '枢机主教'], ['1642-12-04', '首席大臣']],
  philippe1Orleans: [['1640-09-21', '王子'], ['1660-02-02', '奥尔良公爵']],
  maintenon: [['1675-01-01', '曼特农侯爵夫人'], ['1683-10-09', '国王的秘密妻子'], ['1715-09-01', null]],
  louisBurgundy: [['1682-08-06', '勃艮第公爵'], ['1711-04-14', '王太子']],
  louis15: [['1710-02-15', '安茹公爵'], ['1712-03-08', '王太子'], ['1715-09-01', '国王']],
  philippeOrleans: [['1701-06-09', '奥尔良公爵'], ['1715-09-01', '摄政']],
  joseph1: [['1705-05-05', '神圣罗马皇帝']],
  charlesAlbert: [['1726-02-26', '巴伐利亚选帝侯'], ['1741-12-19', '巴伐利亚选帝侯、自封波希米亚国王'], ['1742-01-24', '神圣罗马皇帝']],
  elisabethChristine: [['1708-08-01', '皇后'], ['1740-10-20', '皇太后']],
  mariaTheresa: [['1717-05-13', '公主'], ['1736-02-12', '洛林公爵夫人'], ['1740-10-20', '奥地利女大公、匈牙利和波希米亚女王'], ['1745-09-13', '女皇']],
  francisStephen: [['1729-03-27', '洛林公爵'], ['1737-07-09', '托斯卡纳大公'], ['1745-09-13', '神圣罗马皇帝']],
  frederick2: [['1740-05-31', '普鲁士国王']],
  joseph2: [['1741-03-13', '大公'], ['1764-03-27', '罗马人民的国王'], ['1765-08-18', '神圣罗马皇帝']],
  marieAntoinette: [['1755-11-02', '奥地利公主'], ['1770-05-16', '王太子妃'], ['1774-05-10', '王后'], ['1792-09-21', '被废的王后']],
  louisFerdinand: [['1729-09-04', '王太子']],
  louis16: [['1754-08-23', '贝里公爵'], ['1765-12-20', '王太子'], ['1774-05-10', '国王'], ['1792-09-21', '被废的国王']],
  napoleon: [['1799-11-10', '第一执政'], ['1804-05-18', '皇帝'], ['1814-04-06', '厄尔巴岛君主'], ['1815-03-20', '皇帝'], ['1815-06-22', '被废的皇帝']],
  josephine: [['1804-12-02', '皇后'], ['1810-01-10', '前皇后']],
  josephBonaparte: [['1806-03-30', '那不勒斯国王'], ['1808-06-06', '西班牙国王'], ['1813-12-11', '被废的西班牙国王']],
  louisBonaparte: [['1806-06-05', '荷兰国王'], ['1810-07-01', '退位的荷兰国王']],
  hortense: [['1806-06-05', '荷兰王后'], ['1810-07-01', null]],
  jeromeBonaparte: [['1807-12-01', '威斯特伐利亚国王'], ['1813-10-26', '被废的国王']],
  murat: [['1804-05-19', '元帅'], ['1808-08-01', '那不勒斯国王'], ['1815-05-19', '被废的国王']],
  carolineBonaparte: [['1808-08-01', '那不勒斯王后'], ['1815-05-19', '被废的王后']],
  letizia: [['1804-05-18', '皇太后']],
  francis2Austria: [['1792-07-05', '神圣罗马皇帝'], ['1806-08-06', '奥地利皇帝']],
  marieLouise: [['1791-12-12', '奥地利公主'], ['1810-04-01', '皇后'], ['1814-04-11', '帕尔马女公爵']],
  napoleon2: [['1811-03-20', '罗马王']],
  bernadotte: [['1804-05-19', '元帅'], ['1810-08-21', '瑞典王储']],
  desiree: [['1810-11-01', '瑞典王储妃']],
  louis18: [['1795-06-08', '流亡的国王'], ['1814-04-06', '国王']],
  maryBurgundy: [['1457-02-13', '勃艮第公爵的女儿'], ['1477-01-05', '勃艮第女公爵']],
  frederick3: [['1452-03-19', '神圣罗马皇帝']],
  maximilian1: [['1459-03-22', '皇子'], ['1477-08-19', '勃艮第女公爵的丈夫'], ['1482-03-27', '摄政'], ['1486-04-09', '罗马人民的国王'], ['1508-02-04', '神圣罗马皇帝']],
  louis11: [['1461-07-22', '法国国王']],
  philipHandsome: [['1478-06-22', '勃艮第继承人'], ['1482-03-27', '勃艮第公爵'], ['1506-07-12', '卡斯蒂利亚国王']],
  margaretAustria: [['1480-01-10', null], ['1483-06-23', '法国的「小王后」'], ['1491-12-06', null], ['1497-04-03', '王子妃'], ['1497-10-04', '王子遗孀'], ['1501-12-02', '萨伏依公爵夫人'], ['1504-09-10', '萨伏依公爵遗孀'], ['1507-03-18', '尼德兰总督']],
  isabella1: [['1474-12-13', '女王']],
  johnAsturias: [['1478-06-30', '王子']],
  isabellaElder: [['1491-07-13', '葡萄牙王子遗孀'], ['1497-09-30', '葡萄牙王后'], ['1498-04-01', '葡萄牙王后、西班牙继承人']],
  manuel1: [['1495-10-25', '葡萄牙国王']],
  mariaAragon: [['1500-10-30', '葡萄牙王后']],
  juana: [['1479-11-06', '公主'], ['1496-10-20', '勃艮第公爵夫人'], ['1500-07-20', '王位继承人'], ['1504-11-26', '女王'], ['1509-02-14', '被幽禁的女王']],
  ferdinand1: [['1503-03-10', '王子'], ['1521-04-21', '奥地利大公'], ['1526-10-23', '波希米亚和匈牙利国王'], ['1531-01-05', '罗马人民的国王'], ['1558-03-14', '神圣罗马皇帝']],
  annaHungary: [['1521-05-26', '奥地利大公夫人'], ['1526-10-23', '波希米亚和匈牙利王后']],
  maryHungary: [['1522-01-13', '匈牙利王后'], ['1526-08-29', '匈牙利王太后'], ['1531-01-01', '尼德兰总督、王太后'], ['1555-10-25', '王太后']],
  eleanor: [['1518-07-16', '葡萄牙王后'], ['1521-12-13', '葡萄牙王太后'], ['1530-07-04', '法国王后'], ['1547-03-31', '法国王太后']],
  francis1: [['1515-01-01', '法国国王'], ['1525-02-24', '被俘的法国国王'], ['1526-03-17', '法国国王']],
  isabellaPortugal: [['1526-03-10', '皇后、西班牙王后']],
  mariaSpain: [['1548-09-13', '大公夫人'], ['1564-07-25', '皇后'], ['1576-10-12', '皇太后']],
  donCarlos: [['1545-07-08', '王子'], ['1568-01-18', '被囚的王子']],
  elisabethValois: [['1559-06-22', '王后']],
  annaAustria: [['1570-11-12', '王后']],
  philip3: [['1578-04-14', '王子'], ['1598-09-13', '国王']],
  margaretStyria: [['1599-04-18', '王后']],
  philip4: [['1605-04-08', '王子'], ['1621-03-31', '国王']],
  elisabethFrance: [['1615-11-25', '王子妃'], ['1621-03-31', '王后']],
  anneAustria: [['1601-09-22', '公主'], ['1615-11-24', '法国王后'], ['1643-05-14', '王太后、摄政'], ['1651-09-07', '王太后']],
  louis13: [['1610-05-14', '国王']],
  henry4France: [['1572-06-09', '纳瓦拉国王'], ['1589-08-02', '法国国王']],
  marieMedici: [['1600-10-05', '王后'], ['1610-05-14', '王太后、摄政'], ['1617-04-24', '王太后']],
  louis14: [['1638-09-05', '王太子'], ['1643-05-14', '国王']],
  mariaAnnaSpain: [['1631-02-20', '匈牙利王后'], ['1637-02-15', '皇后']],
  ferdinand3: [['1625-12-08', '匈牙利国王'], ['1637-02-15', '神圣罗马皇帝']],
  mariana: [['1649-10-07', '王后'], ['1665-09-17', '王太后、摄政'], ['1675-11-06', '王太后']],
  margaretTheresa: [['1651-07-12', '公主'], ['1666-12-12', '皇后']],
  leopold1: [['1655-06-27', '匈牙利国王'], ['1658-07-18', '神圣罗马皇帝']],
  charles2: [['1661-11-06', '王子'], ['1665-09-17', '国王']],
  mariaTheresaSpain: [['1638-09-10', '公主'], ['1660-06-09', '法国王后']],
  mariaAntonia: [['1685-07-15', '巴伐利亚选帝侯夫人']],
  josephFerdinand: [['1698-11-14', '指定继承人']],
  grandDauphin: [['1661-11-01', '王太子']],
  philip5: [['1683-12-19', '安茹公爵'], ['1700-11-01', '国王']],
  charles6: [['1685-10-01', '大公'], ['1703-09-12', '自称「西班牙国王」的大公'], ['1711-10-12', '神圣罗马皇帝']],
};

/** English for every title above. A missing entry falls back to the Chinese. */
const TITLE_EN: Record<string, string> = {
  '第一执政': 'First Consul',
  '厄尔巴岛君主': 'Sovereign of Elba',
  '被废的皇帝': 'Deposed Emperor',
  '前皇后': 'Former Empress',
  '那不勒斯国王': 'King of Naples',
  '被废的西班牙国王': 'Deposed King of Spain',
  '荷兰国王': 'King of Holland',
  '退位的荷兰国王': 'Abdicated King of Holland',
  '荷兰王后': 'Queen of Holland',
  '威斯特伐利亚国王': 'King of Westphalia',
  '元帅': 'Marshal',
  '那不勒斯王后': 'Queen of Naples',
  '奥地利皇帝': 'Emperor of Austria',
  '帕尔马女公爵': 'Duchess of Parma',
  '罗马王': 'King of Rome',
  '瑞典王储': 'Crown Prince of Sweden',
  '瑞典王储妃': 'Crown Princess of Sweden',
  '流亡的国王': 'King in Exile',
  '皇帝': 'Emperor',

  '波兰国王': 'King of Poland', '纳瓦拉王后': 'Queen of Navarre', '纳瓦拉女王': 'Queen of Navarre', '吉斯公爵': 'Duke of Guise', '天主教同盟首领': 'Leader of the Catholic League', '枢机主教': 'Cardinal', '同盟拥立的「查理十世」': 'The League’s “Charles X”', '西班牙公主': 'Infanta of Spain', '尼德兰君主': 'Sovereign of the Netherlands', '奥尔良公爵': 'Duke of Orléans', '首席大臣': 'Chief Minister', '曼特农侯爵夫人': 'Marquise de Maintenon', '国王的秘密妻子': 'The King’s Secret Wife', '巴伐利亚选帝侯': 'Elector of Bavaria', '巴伐利亚选帝侯、自封波希米亚国王': 'Elector of Bavaria, self-made King of Bohemia', '洛林公爵夫人': 'Duchess of Lorraine', '奥地利女大公、匈牙利和波希米亚女王': 'Archduchess of Austria, Queen of Hungary and Bohemia', '女皇': 'Empress', '洛林公爵': 'Duke of Lorraine', '托斯卡纳大公': 'Grand Duke of Tuscany', '普鲁士国王': 'King of Prussia', '奥地利公主': 'Archduchess', '王太子妃': 'Dauphine', '被废的王后': 'Deposed Queen', '贝里公爵': 'Duke of Berry',
  '勃艮第公爵': 'Duke of Burgundy', '阿拉贡国王、卡斯蒂利亚摄政': 'King of Aragon, Regent of Castile', '勃艮第公爵夫人': 'Duchess of Burgundy', '公爵遗孀': 'Dowager Duchess', '勃艮第公爵的女儿': 'Daughter of the Duke', '勃艮第女公爵': 'Duchess of Burgundy', '皇子': 'Emperor’s Son', '勃艮第女公爵的丈夫': 'Duchess’s Husband', '罗马人民的国王': 'King of the Romans', '勃艮第继承人': 'Heir of Burgundy', '卡斯蒂利亚国王': 'King of Castile', '法国的「小王后」': 'France’s “Little Queen”', '王子妃': 'Princess', '王子遗孀': 'Prince’s Widow', '萨伏依公爵夫人': 'Duchess of Savoy', '萨伏依公爵遗孀': 'Dowager Duchess of Savoy', '尼德兰总督': 'Governor of the Netherlands', '葡萄牙王子遗孀': 'Widow of the Prince of Portugal', '葡萄牙王后': 'Queen of Portugal', '葡萄牙王后、西班牙继承人': 'Queen of Portugal, Heir of Spain', '葡萄牙国王': 'King of Portugal', '王位继承人': 'Heir to the Throne', '被幽禁的女王': 'Queen in Confinement', '奥地利大公': 'Archduke of Austria', '波希米亚和匈牙利国王': 'King of Bohemia and Hungary', '奥地利大公夫人': 'Archduchess of Austria', '波希米亚和匈牙利王后': 'Queen of Bohemia and Hungary', '匈牙利王后': 'Queen of Hungary', '匈牙利王太后': 'Dowager Queen of Hungary', '尼德兰总督、王太后': 'Governor of the Netherlands', '葡萄牙王太后': 'Dowager Queen of Portugal', '被俘的法国国王': 'Captive King of France', '皇后、西班牙王后': 'Empress, Queen of Spain', '大公夫人': 'Archduchess', '皇后': 'Empress', '皇太后': 'Dowager Empress', '被囚的王子': 'Imprisoned Prince', '王太后、摄政': 'Queen Mother, Regent', '纳瓦拉国王': 'King of Navarre', '王太子': 'Dauphin', '匈牙利国王': 'King of Hungary', '巴伐利亚选帝侯夫人': 'Electress of Bavaria', '指定继承人': 'Named Heir', '安茹公爵': 'Duke of Anjou', '大公': 'Archduke', '自称「西班牙国王」的大公': 'Archduke, self-styled King of Spain',
  亲王遗孀: 'Dowager Princess', 伦诺克斯伯爵夫人: 'Countess of Lennox', 俘虏: 'Prisoner', 公主: 'Princess', 前王后: 'Former Queen',
  国务大臣: 'Secretary of State', 国王: 'King', 国王之母: 'King’s Mother', 国王的好妹妹: 'King’s Beloved Sister', '国王（复位）': 'King, restored',
  大法官: 'Lord Chancellor', '太后、摄政': 'Queen Mother, Regent', 失宠: 'Disgraced', 女王: 'Queen', 女王的丈夫: 'Queen’s Husband',
  威尔士亲王: 'Prince of Wales', 威尔士王妃: 'Princess of Wales', 彭布罗克女侯爵: 'Marquess of Pembroke', 德比伯爵: 'Earl of Derby',
  护国公: 'Lord Protector', 拉蒂默勋爵夫人: 'Lady Latimer', 摄政: 'Regent', 斯坦利勋爵: 'Lord Stanley', 斯坦利夫人: 'Lady Stanley',
  格洛斯特公爵: 'Duke of Gloucester', 格雷爵士遗孀: 'Widow of Sir John Grey', 法国国王: 'King of France', 法国王后: 'Queen of France',
  法国王太后: 'Dowager Queen of France', '法国王太后、萨福克公爵夫人': 'Dowager Queen of France, Duchess of Suffolk', 法国王太子: 'Dauphin',
  流亡国王: 'King in exile', 流亡王后: 'Queen in exile', '王位继承人、护国公': 'Heir to the throne, Lord Protector', 王后: 'Queen',
  '王后、摄政': 'Queen, Regent', 王后的侍女: 'Lady-in-waiting', 王太后: 'Queen Mother', '王夫，称国王': 'King consort', 王子: 'Prince',
  神圣罗马皇帝: 'Holy Roman Emperor', 约克公爵: 'Duke of York', 约克公爵夫人: 'Duchess of York', 苏格兰国王: 'King of Scots',
  苏格兰太后: 'Queen Mother of Scots', 苏格兰女王: 'Queen of Scots', '苏格兰女王、法国王后': 'Queen of Scots and of France',
  '苏格兰女王、法国王太子妃': 'Queen of Scots, Dauphine of France', 苏格兰王后: 'Queen of Scots', 英格兰公主: 'Princess of England',
  英格兰共治国王: 'King of England (by marriage)', 英格兰及苏格兰国王: 'King of England and Scotland', 被废公主: 'Princess, demoted',
  被废女王: 'Deposed Queen', 被废王后: 'Queen, cast off', 被废的国王: 'Deposed King', 西班牙国王: 'King of Spain',
  '西班牙国王、英格兰共治国王': 'King of Spain and of England (by marriage)', 西班牙王子: 'Prince of Spain', 赫特福德伯爵: 'Earl of Hertford',
  退位的皇帝: 'Emperor, abdicated', 逃亡中: 'On the run', 里士满伯爵: 'Earl of Richmond', 阶下囚: 'Prisoner', 阿拉贡国王: 'King of Aragon',
  马奇伯爵: 'Earl of March',
};

/** A date as a fractional year, so "1461 年 3 月 4 日" and "1461-03-04" compare. */
export function toYear(y: number, m = 1, d = 1): number {
  return y + (m - 1) / 12 + (d - 1) / 372;
}

/** Reads the year, and month and day if given, from a chat date line such as "1485 年 8 月 22 日". */
function parseChatDate(text: string): number | undefined {
  const r = /(\d{3,4}) 年(?:\s*(\d{1,2}) 月)?(?:\s*(\d{1,2}) 日)?/.exec(text);
  if (!r) return undefined;
  if (r[2]) return toYear(Number(r[1]), Number(r[2]), r[3] ? Number(r[3]) : 1);
  // Seasons and feasts written in words.
  const rest = text.slice(r.index + r[0].length);
  const words: Array<[RegExp, number, number]> = [
    [/^圣诞/, 12, 25],
    [/^春/, 4, 1],
    [/^夏/, 7, 1],
    [/^秋/, 10, 1],
    [/^冬/, 12, 1],
  ];
  for (const [re, m, d] of words) if (re.test(rest)) return toYear(Number(r[1]), m, d);
  return toYear(Number(r[1]));
}

const PARSED: Record<string, Array<[number, string | null]>> = Object.fromEntries(
  Object.entries(TITLES).map(([id, list]) => [
    id,
    list.map(([d, t]) => {
      const [y, m, day] = d.split('-').map(Number);
      return [toYear(y, m, day), t] as [number, string | null];
    }),
  ]),
);

/** The person's title at that time in the current language, or null. */
export function titleAt(id: string, when: number | undefined): string | null {
  const t = titleZh(id, when);
  return t && getLang() === 'en' ? (TITLE_EN[t] ?? t) : t;
}

function titleZh(id: string, when: number | undefined): string | null {
  if (when === undefined) return null;
  let found: string | null = null;
  for (const [from, t] of PARSED[id] ?? []) {
    if (from <= when) found = t;
    else break;
  }
  return found;
}

/** Story time at each message of a chapter: the latest date line at or before it. */
export function messageTimes(msgs: ReadonlyArray<{ k: string; text?: string }>): Array<number | undefined> {
  const out: Array<number | undefined> = [];
  // Lines before the first date belong to the chapter's opening date.
  let t: number | undefined;
  for (const m of msgs) {
    if (m.k === 'date' && m.text) t ??= parseChatDate(m.text);
  }
  for (const m of msgs) {
    if (m.k === 'date' && m.text) t = parseChatDate(m.text) ?? t;
    out.push(t);
  }
  return out;
}

/** False when the person has a dated title list and holds no crown at that time. */
export function wearsCrown(id: string, when: number | undefined): boolean {
  if (when === undefined || !PARSED[id]) return true;
  const t = titleZh(id, when);
  return !!t && /国王|女王|王后|皇帝|皇后|太后/.test(t) && !/被废|前王后|前皇后|退位|自称|小王后/.test(t);
}

/** Wedding dates, so "亲爱的" is not used before a couple is married. */
const WEDDINGS: Array<[string, string, string]> = [
  ['henry8', 'catherineAragon', '1509-06-11'],
  ['henry8', 'anneBoleyn', '1533-01-25'],
  ['henry8', 'janeSeymour', '1536-05-30'],
  ['henry8', 'anneCleves', '1540-01-06'],
  ['henry8', 'catherineHoward', '1540-07-28'],
  ['henry8', 'catherineParr', '1543-07-12'],
  ['maryTudor', 'louis12', '1514-10-09'],
  ['maryTudor', 'brandon', '1515-03-03'],
  ['edward4', 'woodville', '1464-05-01'],
  ['james4', 'margaretTudor', '1503-08-08'],
  ['angus', 'margaretTudor', '1514-08-06'],
  ['james5', 'maryGuise', '1538-06-12'],
  ['philip2', 'maryI', '1554-07-25'],
  ['maryQoS', 'francis2', '1558-04-24'],
  ['maryQoS', 'darnley', '1565-07-29'],
  ['maryQoS', 'bothwell', '1567-05-15'],
];

/** False if the two marry later than `when`. */
export function marriedBy(a: string, b: string, when: number | undefined): boolean {
  const w = WEDDINGS.find(([x, y]) => (x === a && y === b) || (x === b && y === a));
  if (!w || when === undefined) return true;
  const [y, m, d] = w[2].split('-').map(Number);
  return when >= toYear(y, m, d);
}
