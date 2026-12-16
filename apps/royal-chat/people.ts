import { getLang } from './i18n';
import { PEOPLE_EN } from './people-en';
import { BONAPARTE } from './people-bonaparte';
import { BOURBON } from './people-bourbon';
import { HABSBURG } from './people-habsburg';
import type { Dynasty, Person } from './types';

export const DYNASTY_LABEL: Record<Dynasty, string> = {
  plantagenet: '金雀花',
  lancaster: '兰开斯特',
  york: '约克',
  tudor: '都铎',
  stuart: '斯图亚特',
  valois: '瓦卢瓦',
  trastamara: '特拉斯塔马拉',
  habsburg: '哈布斯堡',
  bourbon: '波旁',
  bonaparte: '波拿巴',
  noble: '贵族',
};

const RED = '#a52a2a';
const BLACK = '#2b2b2b';
const DARK = '#4a3424';
const BROWN = '#7a4a24';
const AUBURN = '#b5532a';
const FAIR = '#d8b25a';
const GREY = '#9a9a9a';

const P: Person[] = [
  // ---------- Plantagenet roots ----------
  {
    id: 'edward3', name: '爱德华三世', orig: 'Edward III', sex: 'm', dynasty: 'plantagenet', born: 1312, died: 1377,
    reign: '英格兰国王 1327–1377', epithet: '玫瑰战争两家共同的祖宗',
    bio: '儿子太多：兰开斯特家出自他的儿子冈特的约翰，约克家出自他的儿子兰利的埃德蒙和莱昂内尔。一百年后这些曾孙们打成了一锅粥。',
    look: { hair: GREY, hairStyle: 'long', beard: 'full', hat: 'crown', collar: 'fur', coat: '#7b1e1e', extra: ['old'] },
  },
  {
    id: 'gaunt', name: '冈特的约翰', orig: 'John of Gaunt', sex: 'm', dynasty: 'lancaster', born: 1340, died: 1399,
    reign: '兰开斯特公爵', father: 'edward3', spouses: ['swynford'],
    epithet: '兰开斯特家的老祖宗',
    bio: '爱德华三世的儿子。和第一任妻子生了亨利四世，和情妇（后来的第三任妻子）凯瑟琳·斯温福德生了博福特家族，都铎家的血就从博福特这边来。',
    look: { hair: DARK, hairStyle: 'short', beard: 'full', collar: 'fur', coat: RED },
  },
  {
    id: 'swynford', name: '凯瑟琳·斯温福德', orig: 'Katherine Swynford', sex: 'f', dynasty: 'noble', born: 1350, died: 1403,
    reign: '兰开斯特公爵夫人', spouses: ['gaunt'],
    bio: '先当了冈特的约翰二十多年情妇，1396 年才正式成婚。他们的孩子姓博福特，婚后才被合法化，但被另一道诏书排除在王位之外。',
    look: { hair: FAIR, hat: 'wimple', collar: 'plain', coat: '#5a6b8c' },
  },
  {
    id: 'langley', name: '兰利的埃德蒙', orig: 'Edmund of Langley', sex: 'm', dynasty: 'york', born: 1341, died: 1402,
    reign: '第一代约克公爵', father: 'edward3', epithet: '约克家的老祖宗',
    bio: '爱德华三世的另一个儿子，约克家族的男系祖先。',
    look: { hair: BROWN, hairStyle: 'short', beard: 'short', collar: 'fur', coat: '#ddd' },
  },
  // ---------- Lancaster ----------
  {
    id: 'henry4', name: '亨利四世', orig: 'Henry IV', sex: 'm', dynasty: 'lancaster', born: 1367, died: 1413,
    reign: '英格兰国王 1399–1413', father: 'gaunt', epithet: '篡位起家',
    bio: '1399 年废黜堂兄理查二世自立，兰开斯特王朝由此开始。这次篡位给后来的约克家留下了「我们才是正统」的借口。',
    look: { hair: AUBURN, hairStyle: 'short', beard: 'full', hat: 'crown', collar: 'fur', coat: RED },
  },
  {
    id: 'henry5', name: '亨利五世', orig: 'Henry V', sex: 'm', dynasty: 'lancaster', born: 1386, died: 1422,
    reign: '英格兰国王 1413–1422', father: 'henry4', spouses: ['catherineValois'], epithet: '阿金库尔的胜利者',
    bio: '打赢阿金库尔之战，娶了法国公主，差点当上法国国王，却在 35 岁病死，留下九个月大的儿子。',
    look: { hair: BROWN, hairStyle: 'bob', hat: 'crown', collar: 'armor', coat: RED, extra: ['scar'] },
  },
  {
    id: 'catherineValois', name: '瓦卢瓦的凯瑟琳', orig: 'Catherine of Valois', sex: 'f', dynasty: 'valois', born: 1401, died: 1437,
    reign: '英格兰王后', spouses: ['henry5', 'owenTudor'], epithet: '都铎家的奶奶',
    bio: '法国公主，亨利五世的王后。丈夫死后悄悄嫁给了威尔士侍从欧文·都铎，生下的儿子埃德蒙就是亨利七世的父亲。所以亨利六世和都铎家是同母异父的兄弟。',
    look: { hair: FAIR, hat: 'hennin', collar: 'plain', coat: '#3a5ba0' },
  },
  {
    id: 'henry6', name: '亨利六世', orig: 'Henry VI', sex: 'm', dynasty: 'lancaster', born: 1421, died: 1471,
    reign: '英格兰国王 1422–1461、1470–1471', father: 'henry5', mother: 'catherineValois', spouses: ['margaretAnjou'],
    epithet: '九个月大登基的虔诚国王',
    bio: '九个月大就继位。性格虔诚温和，1453 年精神崩溃，一年多认不出人。他的软弱让约克公爵有了机会。1471 年死于伦敦塔，几乎肯定是被杀。',
    look: { hair: BROWN, hairStyle: 'bob', hat: 'crown', collar: 'plain', coat: '#2e2e5e', extra: ['dazed', 'halo'] },
  },
  {
    id: 'margaretAnjou', name: '安茹的玛格丽特', orig: 'Margaret of Anjou', sex: 'f', dynasty: 'valois', born: 1430, died: 1482,
    reign: '英格兰王后', spouses: ['henry6'], epithet: '兰开斯特真正的统帅',
    bio: '法国贵族之女，亨利六世的王后。丈夫不管事，她就亲自召集军队，为儿子的继承权和约克家死磕了十几年。',
    look: { hair: BLACK, hat: 'crown', collar: 'armor', coat: RED, extra: ['stern'] },
  },
  {
    id: 'edwardWestminster', name: '威斯敏斯特的爱德华', orig: 'Edward of Westminster', sex: 'm', dynasty: 'lancaster', born: 1453, died: 1471,
    reign: '威尔士亲王', father: 'henry6', mother: 'margaretAnjou', epithet: '兰开斯特最后的希望',
    bio: '亨利六世唯一的儿子。17 岁死于蒂克斯伯里之战，兰开斯特男系就此断绝。',
    look: { hair: BROWN, hairStyle: 'page', collar: 'armor', coat: RED, extra: ['young'] },
  },
  // ---------- Beaufort / Tudor roots ----------
  {
    id: 'beaufortEarl', name: '约翰·博福特（伯爵）', orig: 'John Beaufort, Earl of Somerset', sex: 'm', dynasty: 'lancaster', born: 1373, died: 1410,
    reign: '萨默塞特伯爵', father: 'gaunt', mother: 'swynford',
    bio: '冈特的约翰和凯瑟琳·斯温福德的长子，出生时是私生子，1397 年被合法化。',
    look: { hair: DARK, hairStyle: 'short', beard: 'short', collar: 'fur', coat: '#3b5d3b' },
  },
  {
    id: 'beaufortDuke', name: '约翰·博福特（公爵）', orig: 'John Beaufort, Duke of Somerset', sex: 'm', dynasty: 'lancaster', born: 1404, died: 1444,
    reign: '萨默塞特公爵', father: 'beaufortEarl',
    bio: '玛格丽特·博福特的父亲，在她一岁时去世。',
    look: { hair: DARK, hairStyle: 'short', collar: 'armor', coat: '#3b5d3b' },
  },
  {
    id: 'margaretBeaufort', name: '玛格丽特·博福特', orig: 'Margaret Beaufort', sex: 'f', dynasty: 'lancaster', born: 1443, died: 1509,
    reign: '里士满伯爵夫人', father: 'beaufortDuke', spouses: ['edmundTudor', 'stanley'], epithet: '国王之母',
    bio: '13 岁生下亨利·都铎，丈夫在她怀孕时就死了。此后一生都在为儿子布局，嫁给手握兵权的斯坦利勋爵，和约克的伊丽莎白·伍德维尔密谋联姻。',
    look: { hat: 'wimple', collar: 'plain', coat: BLACK, extra: ['stern'] },
  },
  {
    id: 'owenTudor', name: '欧文·都铎', orig: 'Owen Tudor', sex: 'm', dynasty: 'tudor', born: 1400, died: 1461,
    reign: '威尔士侍从', spouses: ['catherineValois'], epithet: '娶了太后的侍从',
    bio: '威尔士人，宫廷侍从，秘密娶了亨利五世的遗孀。1461 年被约克军斩首。',
    look: { hair: BLACK, hairStyle: 'short', beard: 'short', collar: 'plain', coat: '#2f5d2f' },
  },
  {
    id: 'edmundTudor', name: '埃德蒙·都铎', orig: 'Edmund Tudor', sex: 'm', dynasty: 'tudor', born: 1430, died: 1456,
    reign: '里士满伯爵', father: 'owenTudor', mother: 'catherineValois', spouses: ['margaretBeaufort'],
    bio: '亨利六世同母异父的弟弟，娶了 12 岁的玛格丽特·博福特，儿子出生前就病死在约克派的监狱里。',
    look: { hair: BLACK, hairStyle: 'bob', collar: 'plain', coat: '#2f5d2f', extra: ['young'] },
  },
  {
    id: 'stanley', name: '托马斯·斯坦利', orig: 'Thomas Stanley', sex: 'm', dynasty: 'noble', born: 1435, died: 1504,
    reign: '斯坦利勋爵', spouses: ['margaretBeaufort'], epithet: '最会站队的人',
    bio: '玛格丽特·博福特的第四任丈夫，亨利·都铎的继父。博斯沃思之战中带兵观望，关键时刻弟弟威廉冲向理查三世，决定了胜负。',
    look: { hair: GREY, hairStyle: 'short', beard: 'short', collar: 'armor', coat: '#555', extra: ['smirk'] },
  },
  {
    id: 'conisburgh', name: '康尼斯堡的理查', orig: 'Richard of Conisburgh', sex: 'm', dynasty: 'york', born: 1385, died: 1415,
    reign: '剑桥伯爵', father: 'langley',
    bio: '兰利的埃德蒙之子、约克公爵理查之父。娶了莱昂内尔一系的安妮·莫蒂默，所以约克家同时握有两条爱德华三世的血脉。1415 年因谋反亨利五世被处死。',
    look: { hair: BROWN, hairStyle: 'short', beard: 'short', collar: 'fur', coat: '#ddd' },
  },
  {
    id: 'joanBeaufort', name: '琼·博福特', orig: 'Joan Beaufort', sex: 'f', dynasty: 'lancaster', born: 1379, died: 1440,
    reign: '威斯特摩兰伯爵夫人', father: 'gaunt', mother: 'swynford', spouses: ['ralphNeville'],
    bio: '冈特的约翰和凯瑟琳·斯温福德的女儿，嫁入内维尔家，生了十几个孩子。所以约克公爵夫人塞西莉和「造王者」沃里克其实都流着兰开斯特的血。',
    look: { hair: FAIR, hat: 'wimple', collar: 'plain', coat: '#5a6b8c' },
  },
  {
    id: 'ralphNeville', name: '拉尔夫·内维尔', orig: 'Ralph Neville, Earl of Westmorland', sex: 'm', dynasty: 'noble', born: 1364, died: 1425,
    reign: '威斯特摩兰伯爵', spouses: ['joanBeaufort'],
    bio: '内维尔家族的大家长，靠给一大群儿女安排婚事，把内维尔家和半个英格兰贵族绑在一起。',
    look: { hair: GREY, hairStyle: 'short', beard: 'full', collar: 'armor', coat: '#8a1c1c', extra: ['old'] },
  },
  {
    id: 'salisbury', name: '索尔兹伯里伯爵', orig: 'Richard Neville, Earl of Salisbury', sex: 'm', dynasty: 'noble', born: 1400, died: 1460,
    reign: '索尔兹伯里伯爵', father: 'ralphNeville', mother: 'joanBeaufort',
    bio: '塞西莉·内维尔的哥哥、沃里克的父亲，和约克公爵一起战死（被处决）于韦克菲尔德之战后。',
    look: { hair: GREY, hairStyle: 'short', beard: 'short', collar: 'armor', coat: '#8a1c1c' },
  },
  // ---------- York ----------
  {
    id: 'richardYork', name: '约克公爵理查', orig: 'Richard, Duke of York', sex: 'm', dynasty: 'york', born: 1411, died: 1460,
    reign: '第三代约克公爵、护国公', father: 'conisburgh', spouses: ['cecily'], epithet: '差一步就当上国王',
    bio: '父系出自兰利的埃德蒙，母系出自爱德华三世的儿子莱昂内尔（排行比冈特的约翰还靠前），所以他自认比兰开斯特更有资格。1460 年战死于韦克菲尔德。',
    look: { hair: BROWN, hairStyle: 'short', beard: 'short', collar: 'armor', coat: '#e8e8e8', extra: ['stern'] },
  },
  {
    id: 'cecily', name: '塞西莉·内维尔', orig: 'Cecily Neville', sex: 'f', dynasty: 'noble', born: 1415, died: 1495,
    reign: '约克公爵夫人', father: 'ralphNeville', mother: 'joanBeaufort', spouses: ['richardYork'], epithet: '「拉比的玫瑰」',
    bio: '约克公爵的妻子，爱德华四世和理查三世的母亲，「造王者」沃里克伯爵的姑姑。活了 80 岁，看着儿子孙子们相继死去。',
    look: { hair: FAIR, hat: 'wimple', collar: 'plain', coat: '#ececec', extra: ['old'] },
  },
  {
    id: 'warwick', name: '沃里克伯爵', orig: 'Richard Neville, Earl of Warwick', sex: 'm', dynasty: 'noble', born: 1428, died: 1471,
    reign: '沃里克伯爵', father: 'salisbury', epithet: '造王者 Kingmaker',
    bio: '英格兰最有钱有兵的贵族，约克公爵夫人的侄子。先扶爱德华四世上台，闹翻后又把亨利六世扶回去，1471 年战死于巴尼特。两个女儿分别嫁给克拉伦斯公爵和理查三世。',
    look: { hair: DARK, hairStyle: 'short', beard: 'stubble', collar: 'armor', coat: '#8a1c1c', extra: ['smirk'] },
  },
  {
    id: 'edward4', name: '爱德华四世', orig: 'Edward IV', sex: 'm', dynasty: 'york', born: 1442, died: 1483,
    reign: '英格兰国王 1461–1470、1471–1483', father: 'richardYork', mother: 'cecily', spouses: ['woodville'],
    epithet: '约克第一位国王', bio: '身高约一米九的帅气战神，一生没输过战场。为爱情秘密娶了平民寡妇伊丽莎白·伍德维尔，得罪了沃里克。40 岁突然病死。',
    look: { hair: AUBURN, hairStyle: 'page', hat: 'crown', collar: 'fur', coat: '#ececec' },
  },
  {
    id: 'woodville', name: '伊丽莎白·伍德维尔', orig: 'Elizabeth Woodville', sex: 'f', dynasty: 'noble', born: 1437, died: 1492,
    reign: '英格兰王后', spouses: ['edward4'], epithet: '平民王后',
    bio: '兰开斯特派骑士的遗孀，传说她在橡树下拦住爱德华四世为儿子求情。1464 年两人秘密成婚。娘家亲戚大批进宫，惹恼了旧贵族。',
    look: { hair: '#e6d18a', hat: 'hennin', collar: 'plain', coat: '#ececec', extra: ['pale'] },
  },
  {
    id: 'clarence', name: '克拉伦斯公爵乔治', orig: 'George, Duke of Clarence', sex: 'm', dynasty: 'york', born: 1449, died: 1478,
    reign: '克拉伦斯公爵', father: 'richardYork', mother: 'cecily', epithet: '在两兄弟之间反复横跳',
    bio: '爱德华四世和理查三世的兄弟，娶了沃里克的女儿，一度跟着沃里克反叛。1478 年以叛国罪处死，传说是淹死在一桶马姆齐甜酒里。',
    look: { hair: AUBURN, hairStyle: 'page', collar: 'fur', coat: '#ececec', extra: ['smirk'] },
  },
  {
    id: 'richard3', name: '理查三世', orig: 'Richard III', sex: 'm', dynasty: 'york', born: 1452, died: 1485,
    reign: '英格兰国王 1483–1485', father: 'richardYork', mother: 'cecily', spouses: ['anneNeville'],
    epithet: '最后一位战死沙场的英格兰国王',
    bio: '爱德华四世的弟弟，一直忠心耿耿。哥哥死后宣布侄子们是私生子，自己即位。2012 年遗骨在莱斯特一个停车场下被发现，确有脊柱侧弯。',
    look: { hair: DARK, hairStyle: 'page', hat: 'crown', collar: 'fur', coat: '#2a2a2a', extra: ['hunch', 'stern'] },
  },
  {
    id: 'anneNeville', name: '安妮·内维尔', orig: 'Anne Neville', sex: 'f', dynasty: 'noble', born: 1456, died: 1485,
    reign: '英格兰王后', spouses: ['edwardWestminster', 'richard3'], father: 'warwick',
    bio: '沃里克的小女儿。先嫁给兰开斯特的威斯敏斯特的爱德华，丈夫战死后改嫁理查三世。',
    look: { hair: FAIR, hat: 'hennin', collar: 'plain', coat: '#6a4a8a' },
  },
  {
    id: 'edward5', name: '爱德华五世', orig: 'Edward V', sex: 'm', dynasty: 'york', born: 1470, died: 1483,
    reign: '英格兰国王 1483（未加冕）', father: 'edward4', mother: 'woodville', epithet: '塔中王子之一',
    bio: '12 岁继位，两个多月后被叔叔废黜，和弟弟一起住进伦敦塔，那年夏天以后再没人见过他们。死亡年份是推测。',
    look: { hair: FAIR, hairStyle: 'page', collar: 'plain', coat: '#1f1f3f', extra: ['child'] },
  },
  {
    id: 'richardShrewsbury', name: '约克公爵小理查', orig: 'Richard of Shrewsbury', sex: 'm', dynasty: 'york', born: 1473, died: 1483,
    reign: '约克公爵', father: 'edward4', mother: 'woodville', epithet: '塔中王子之二',
    bio: '爱德华五世的弟弟，9 岁时被从修道院避难所接走送进伦敦塔，此后下落不明。死亡年份是推测。',
    look: { hair: FAIR, hairStyle: 'page', collar: 'plain', coat: '#1f1f3f', extra: ['child'] },
  },
  {
    id: 'elizabethYork', name: '约克的伊丽莎白', orig: 'Elizabeth of York', sex: 'f', dynasty: 'york', born: 1466, died: 1503,
    reign: '英格兰王后', father: 'edward4', mother: 'woodville', spouses: ['henry7'], epithet: '白玫瑰本人',
    bio: '爱德华四世的长女。嫁给亨利七世，把约克的血统带进都铎，扑克牌上的王后据说就是照着她画的（传说）。',
    look: { hair: FAIR, hairStyle: 'long', hat: 'gable', collar: 'square', coat: '#ececec' },
  },
  {
    id: 'warwickYoung', name: '沃里克伯爵小爱德华', orig: 'Edward, Earl of Warwick', sex: 'm', dynasty: 'york', born: 1475, died: 1499,
    reign: '沃里克伯爵', father: 'clarence', epithet: '约克最后的男丁',
    bio: '克拉伦斯公爵的儿子。都铎时代被关在伦敦塔里十几年，1499 年被处死，约克男系就此断绝。',
    look: { hair: FAIR, hairStyle: 'page', collar: 'plain', coat: '#666', extra: ['child'] },
  },
  {
    id: 'buckingham', name: '白金汉公爵', orig: 'Henry Stafford, Duke of Buckingham', sex: 'm', dynasty: 'noble', born: 1455, died: 1483,
    reign: '白金汉公爵', epithet: '塔中王子案嫌疑人之一',
    bio: '帮理查三世夺位的头号功臣，几个月后又起兵反他，失败被斩首。他自己也有爱德华三世的血统。',
    look: { hair: DARK, hairStyle: 'page', collar: 'fur', coat: '#6b2c6b', extra: ['smirk'] },
  },
  // ---------- Tudor ----------
  {
    id: 'henry7', name: '亨利七世', orig: 'Henry VII', sex: 'm', dynasty: 'tudor', born: 1457, died: 1509,
    reign: '英格兰国王 1485–1509', father: 'edmundTudor', mother: 'margaretBeaufort', spouses: ['elizabethYork'],
    epithet: '都铎王朝开创者',
    bio: '母亲出自博福特家族，父亲是亨利六世的同母异父弟弟。在布列塔尼流亡 14 年，1485 年打赢博斯沃思，娶约克的伊丽莎白，红白玫瑰合一。一生精打细算，给儿子留下满满的国库。',
    look: { hair: BROWN, hairStyle: 'bob', hat: 'crown', collar: 'fur', coat: '#7b1e1e', extra: ['stern'] },
  },
  {
    id: 'arthur', name: '亚瑟王子', orig: 'Arthur, Prince of Wales', sex: 'm', dynasty: 'tudor', born: 1486, died: 1502,
    reign: '威尔士亲王', father: 'henry7', mother: 'elizabethYork', spouses: ['catherineAragon'],
    bio: '亨利七世的长子，娶了西班牙公主阿拉贡的凯瑟琳，婚后不到五个月就病死了。',
    look: { hair: AUBURN, hairStyle: 'page', collar: 'plain', coat: '#7b1e1e', extra: ['young'] },
  },
  {
    id: 'margaretTudor', name: '玛格丽特·都铎', orig: 'Margaret Tudor', sex: 'f', dynasty: 'tudor', born: 1489, died: 1541,
    reign: '苏格兰王后', father: 'henry7', mother: 'elizabethYork', spouses: ['james4', 'angus'],
    epithet: '斯图亚特入主英格兰的钥匙',
    bio: '亨利七世的长女，13 岁嫁苏格兰国王詹姆斯四世。改嫁安格斯伯爵后又生了一个女儿。她的两个孙辈，苏格兰玛丽女王和达恩利勋爵，后来结成夫妻。',
    look: { hair: AUBURN, hairStyle: 'long', hat: 'gable', collar: 'square', coat: '#7b1e1e' },
  },
  {
    id: 'maryTudor', name: '玛丽·都铎', orig: 'Mary Tudor, Queen of France', sex: 'f', dynasty: 'tudor', born: 1496, died: 1533,
    reign: '法国王后', father: 'henry7', mother: 'elizabethYork', spouses: ['brandon'],
    bio: '亨利八世最宠爱的妹妹。先嫁 52 岁的法王路易十二，三个月后丈夫去世，她没等哥哥同意就嫁给了好友萨福克公爵。她这一支被亨利八世写进遗嘱，排在苏格兰一支前面。',
    look: { hair: FAIR, hairStyle: 'long', hat: 'french', collar: 'square', coat: '#3a5ba0', extra: ['pearls'] },
  },
  {
    id: 'louis12', name: '路易十二', orig: 'Louis XII of France', sex: 'm', dynasty: 'valois', born: 1462, died: 1515,
    reign: '法国国王 1498–1515', spouses: ['maryTudor'], epithet: '人民之父',
    bio: '52 岁时娶了 18 岁的英格兰公主玛丽·都铎，婚后不到三个月就去世了。他没有儿子，王位传给了堂侄兼女婿弗朗索瓦一世。',
    look: { hair: GREY, hairStyle: 'page', hat: 'crown', collar: 'fur', coat: '#2b3f8c', extra: ['old'] },
  },
  {
    id: 'wolsey', name: '沃尔西枢机', orig: 'Cardinal Thomas Wolsey', sex: 'm', dynasty: 'noble', born: 1473, died: 1530,
    reign: '约克大主教、大法官 1515–1529',
    bio: '屠夫的儿子，做到枢机主教和大法官，替亨利八世打理朝政十几年。办不成国王的离婚案后失宠，在押往伦敦受审的路上病死。',
    look: { hairStyle: 'bald', hat: 'coif', collar: 'plain', coat: '#b01c1c', extra: ['wide'] },
  },
  {
    id: 'cromwell', name: '托马斯·克伦威尔', orig: 'Thomas Cromwell', sex: 'm', dynasty: 'noble', born: 1485, died: 1540,
    reign: '国务大臣 1534–1540',
    bio: '铁匠的儿子，沃尔西的门生。替亨利八世办成了和罗马决裂、解散修道院、扳倒安妮·博林，最后因为介绍了克利夫斯的安妮而被斩首。',
    look: { hair: DARK, hairStyle: 'short', hat: 'cap', collar: 'fur', coat: BLACK, extra: ['stern'] },
  },
  {
    id: 'edwardSeymour', name: '爱德华·西摩', orig: 'Edward Seymour, Duke of Somerset', sex: 'm', dynasty: 'noble', born: 1500, died: 1552,
    reign: '赫特福德伯爵，1547–1549 年任护国公',
    bio: '简·西摩的哥哥，爱德华六世的舅舅。替亨利八世带兵烧了爱丁堡，外甥即位后当上护国公，1552 年被政敌送上断头台。',
    look: { hair: BROWN, hairStyle: 'short', beard: 'full', hat: 'cap', collar: 'fur', coat: '#3b3b3b' },
  },
  {
    id: 'arran', name: '阿伦伯爵', orig: 'James Hamilton, Earl of Arran', sex: 'm', dynasty: 'noble', born: 1519, died: 1575,
    reign: '苏格兰摄政 1543–1554',
    bio: '詹姆斯二世的曾孙，小玛丽女王之后的王位继承人。在英格兰和法国之间摇摆，最后收了法国的公爵头衔，同意把女王嫁去法国。',
    look: { hair: FAIR, hairStyle: 'short', beard: 'short', hat: 'cap', collar: 'plain', coat: '#5a6b3a' },
  },
  {
    id: 'brandon', name: '萨福克公爵', orig: 'Charles Brandon, Duke of Suffolk', sex: 'm', dynasty: 'noble', born: 1484, died: 1545,
    reign: '萨福克公爵', spouses: ['maryTudor'],
    bio: '亨利八世的好兄弟，偷娶了国王的妹妹，差点因此掉脑袋，最后交罚款了事。',
    look: { hair: BROWN, hairStyle: 'short', beard: 'full', hat: 'cap', collar: 'fur', coat: '#333' },
  },
  {
    id: 'frances', name: '弗朗西丝·布兰登', orig: 'Frances Brandon', sex: 'f', dynasty: 'noble', born: 1517, died: 1559,
    reign: '萨福克公爵夫人', father: 'brandon', mother: 'maryTudor',
    bio: '玛丽·都铎的女儿，简·格雷和凯瑟琳·格雷的母亲。',
    look: { hair: BROWN, hat: 'french', collar: 'square', coat: '#3a5ba0' },
  },
  {
    id: 'henry8', name: '亨利八世', orig: 'Henry VIII', sex: 'm', dynasty: 'tudor', born: 1491, died: 1547,
    reign: '英格兰国王 1509–1547', father: 'henry7', mother: 'elizabethYork',
    spouses: ['catherineAragon', 'anneBoleyn', 'janeSeymour', 'anneCleves', 'catherineHoward', 'catherineParr'],
    epithet: '六位妻子的国王',
    bio: '本来是次子，哥哥亚瑟死后成了继承人。为了生儿子和第一任妻子离婚，不惜和罗马教廷决裂、自立英格兰国教。六段婚姻，两位王后被斩首。',
    look: { hair: AUBURN, hairStyle: 'short', beard: 'full', hat: 'cap', collar: 'fur', coat: '#7b1e1e', extra: ['wide'] },
  },
  {
    id: 'catherineAragon', name: '阿拉贡的凯瑟琳', orig: 'Catherine of Aragon', sex: 'f', dynasty: 'trastamara', born: 1485, died: 1536,
    reign: '英格兰王后 1509–1533', father: 'ferdinand2', mother: 'isabella1', spouses: ['arthur', 'henry8'],
    epithet: '西班牙公主，查理五世的姨妈',
    bio: '西班牙天主教双王的小女儿。先嫁亚瑟，守寡七年后嫁亨利八世，当了 24 年王后，只有女儿玛丽活下来。到死都坚持自己才是合法王后。',
    look: { hair: AUBURN, hairStyle: 'long', hat: 'gable', collar: 'square', coat: '#8a5a1a', extra: ['pearls'] },
  },
  {
    id: 'anneBoleyn', name: '安妮·博林', orig: 'Anne Boleyn', sex: 'f', dynasty: 'noble', born: 1501, died: 1536,
    reign: '英格兰王后 1533–1536', spouses: ['henry8'], epithet: '一千日王后',
    bio: '在法国宫廷长大，聪明又有主见，让亨利八世等了六年。生下伊丽莎白后没能生出儿子，1536 年以通奸叛国罪被斩首，罪名多半是捏造的。',
    look: { hair: BLACK, hairStyle: 'long', hat: 'french', collar: 'square', coat: BLACK, extra: ['b-pendant', 'pearls'] },
  },
  {
    id: 'janeSeymour', name: '简·西摩', orig: 'Jane Seymour', sex: 'f', dynasty: 'noble', born: 1508, died: 1537,
    reign: '英格兰王后 1536–1537', spouses: ['henry8'], epithet: '生下儿子的那位',
    bio: '安妮·博林被处决 11 天后成婚。生下爱德华六世 12 天后去世，亨利八世死后与她合葬。',
    look: { hair: FAIR, hat: 'gable', collar: 'square', coat: '#a04040', extra: ['pale'] },
  },
  {
    id: 'anneCleves', name: '克利夫斯的安妮', orig: 'Anne of Cleves', sex: 'f', dynasty: 'noble', born: 1515, died: 1557,
    reign: '英格兰王后 1540', spouses: ['henry8'], epithet: '被「国王的好妹妹」',
    bio: '德意志公主，婚姻只维持了半年就被宣告无效。她爽快同意，换来丰厚的封地，后半生过得很舒服，还比其他几位王后都活得久。',
    look: { hair: FAIR, hat: 'coif', collar: 'square', coat: '#b07a2a', extra: ['smirk'] },
  },
  {
    id: 'catherineHoward', name: '凯瑟琳·霍华德', orig: 'Catherine Howard', sex: 'f', dynasty: 'noble', born: 1523, died: 1542,
    reign: '英格兰王后 1540–1542', spouses: ['henry8'], epithet: '安妮·博林的表妹',
    bio: '十几岁嫁给快五十岁的亨利八世，因为婚前和婚后的私情被斩首，年仅十八九岁。',
    look: { hair: AUBURN, hat: 'french', collar: 'square', coat: '#c06080', extra: ['young'] },
  },
  {
    id: 'catherineParr', name: '凯瑟琳·帕尔', orig: 'Catherine Parr', sex: 'f', dynasty: 'noble', born: 1512, died: 1548,
    reign: '英格兰王后 1543–1547', spouses: ['henry8'], epithet: '活下来的那位',
    bio: '第六任王后，有学问的新教徒，把亨利八世的三个孩子都照顾起来，还劝亨利把两个女儿写回继承顺位。',
    look: { hair: AUBURN, hat: 'french', collar: 'square', coat: '#7a3a8a' },
  },
  {
    id: 'edward6', name: '爱德华六世', orig: 'Edward VI', sex: 'm', dynasty: 'tudor', born: 1537, died: 1553,
    reign: '英格兰国王 1547–1553', father: 'henry8', mother: 'janeSeymour', epithet: '少年新教国王',
    bio: '亨利八世盼来的唯一儿子，9 岁即位，15 岁病死。临死前改了继承方案，把王位留给新教徒表侄女简·格雷。',
    look: { hair: FAIR, hairStyle: 'short', hat: 'cap', collar: 'fur', coat: '#7b1e1e', extra: ['child', 'pale'] },
  },
  {
    id: 'janeGrey', name: '简·格雷', orig: 'Lady Jane Grey', sex: 'f', dynasty: 'tudor', born: 1537, died: 1554,
    reign: '英格兰女王（有争议）1553 年 7 月 10–19 日', mother: 'frances', epithet: '九日女王',
    bio: '亨利八世妹妹玛丽·都铎的外孙女，博学的新教少女。被公公诺森伯兰公爵推上王位，九天后被玛丽一世取代，第二年被处决，年仅 16 岁。',
    look: { hair: AUBURN, hairStyle: 'long', hat: 'french', collar: 'square', coat: BLACK, extra: ['young', 'tear'] },
  },
  {
    id: 'maryI', name: '玛丽一世', orig: 'Mary I', sex: 'f', dynasty: 'tudor', born: 1516, died: 1558,
    reign: '英格兰女王 1553–1558', father: 'henry8', mother: 'catherineAragon', spouses: ['philip2'], epithet: '血腥玛丽',
    bio: '阿拉贡的凯瑟琳的女儿，英格兰第一位真正加冕统治的女王。恢复天主教，烧死近三百名新教徒，嫁给了表侄西班牙王子腓力，没有孩子。',
    look: { hair: AUBURN, hat: 'french', collar: 'square', coat: '#5a1a1a', extra: ['pearls', 'stern'] },
  },
  {
    id: 'elizabethI', name: '伊丽莎白一世', orig: 'Elizabeth I', sex: 'f', dynasty: 'tudor', born: 1533, died: 1603,
    reign: '英格兰女王 1558–1603', father: 'henry8', mother: 'anneBoleyn', epithet: '童贞女王',
    bio: '安妮·博林的女儿，两岁多时母亲被斩首，一度被宣布为私生女。即位后统治 44 年，打败西班牙无敌舰队，终身未婚，至死不肯明说继承人是谁。',
    look: { hair: '#d2541e', hairStyle: 'curly', hat: 'crown', collar: 'ruff', coat: '#ececec', extra: ['pale', 'pearls'] },
  },
  {
    id: 'catherineGrey', name: '凯瑟琳·格雷', orig: 'Lady Catherine Grey', sex: 'f', dynasty: 'tudor', born: 1540, died: 1568,
    reign: '贵族', mother: 'frances',
    bio: '简·格雷的妹妹。按亨利八世遗嘱，她是伊丽莎白之后的继承人，于是伊丽莎白把她和秘密嫁的丈夫一起关了起来。',
    look: { hair: AUBURN, hat: 'french', collar: 'ruff', coat: '#555' },
  },
  {
    id: 'beauchamp', name: '比彻姆勋爵', orig: 'Edward Seymour, Lord Beauchamp', sex: 'm', dynasty: 'noble', born: 1561, died: 1612,
    reign: '比彻姆勋爵', mother: 'catherineGrey',
    bio: '凯瑟琳·格雷在伦敦塔里生下的儿子。按亨利八世遗嘱他是萨福克一支的继承人，但伊丽莎白不承认他父母的婚姻。',
    look: { hair: BROWN, hairStyle: 'short', beard: 'goatee', collar: 'ruff', coat: '#555' },
  },
  // ---------- Spain (for the Tudor links) ----------
  {
    id: 'isabella1', name: '伊莎贝拉一世', orig: 'Isabella I of Castile', sex: 'f', dynasty: 'trastamara', born: 1451, died: 1504,
    reign: '卡斯蒂利亚女王 1474–1504', spouses: ['ferdinand2'], epithet: '天主教双王之一',
    bio: '和丈夫阿拉贡国王斐迪南一起统一西班牙、资助哥伦布。女儿们分别嫁到葡萄牙、哈布斯堡和英格兰。',
    look: { hair: AUBURN, hat: 'crown', collar: 'plain', coat: '#8a5a1a' },
  },
  {
    id: 'ferdinand2', name: '斐迪南二世', orig: 'Ferdinand II of Aragon', sex: 'm', dynasty: 'trastamara', born: 1452, died: 1516,
    reign: '阿拉贡国王 1479–1516', spouses: ['isabella1'], epithet: '天主教双王之一',
    bio: '马基雅维利笔下精明的君主典范。外孙就是查理五世。',
    look: { hair: DARK, hairStyle: 'bob', hat: 'crown', collar: 'fur', coat: '#8a5a1a' },
  },
  {
    id: 'juana', name: '胡安娜', orig: 'Joanna of Castile', sex: 'f', dynasty: 'trastamara', born: 1479, died: 1555,
    reign: '卡斯蒂利亚女王 1504–1555', father: 'ferdinand2', mother: 'isabella1', spouses: ['philipHandsome'], epithet: '疯女胡安娜',
    bio: '阿拉贡的凯瑟琳的姐姐，嫁给哈布斯堡的美男子腓力，后被父亲和儿子先后关在托尔德西利亚斯近五十年。',
    look: { hair: DARK, hat: 'veil', collar: 'plain', coat: BLACK, extra: ['dazed'] },
  },
  {
    id: 'charles5', name: '查理五世', orig: 'Charles V', sex: 'm', dynasty: 'habsburg', born: 1500, died: 1558,
    reign: '西班牙国王 1516–1556；神圣罗马皇帝 1519–1556', father: 'philipHandsome', mother: 'juana', spouses: ['isabellaPortugal'], epithet: '日不落帝国的第一位君主',
    bio: '胡安娜的儿子，阿拉贡的凯瑟琳的外甥。1527 年他的军队攻陷罗马，教皇因此不敢批准亨利八世和他姨妈离婚。',
    look: { hair: FAIR, hairStyle: 'bob', beard: 'short', jaw: 2, hat: 'crown', collar: 'fur', coat: BLACK },
  },
  {
    id: 'philip2', name: '腓力二世', orig: 'Philip II of Spain', sex: 'm', dynasty: 'habsburg', born: 1527, died: 1598,
    reign: '西班牙国王 1556–1598；英格兰共治国王 1554–1558', father: 'charles5', mother: 'isabellaPortugal', spouses: ['mariaManuela', 'maryI', 'elisabethValois', 'annaAustria'], epithet: '谨慎的国王',
    bio: '查理五世的儿子。娶了玛丽一世，当过四年英格兰国王。妻子死后向伊丽莎白一世求婚被拒，1588 年派无敌舰队攻打英格兰。',
    look: { hair: FAIR, hairStyle: 'short', beard: 'short', jaw: 1, collar: 'ruff', coat: BLACK, extra: ['stern'] },
  },
  // ---------- Scotland ----------
  {
    id: 'james4', name: '詹姆斯四世', orig: 'James IV of Scotland', sex: 'm', dynasty: 'stuart', born: 1473, died: 1513,
    reign: '苏格兰国王 1488–1513', spouses: ['margaretTudor'], epithet: '战死弗洛登',
    bio: '文艺复兴型的国王，会多国语言，爱好炼金和外科。1503 年娶玛格丽特·都铎，十年后为盟友法国入侵英格兰，战死于弗洛登。',
    look: { hair: AUBURN, hairStyle: 'long', beard: 'short', hat: 'crown', collar: 'fur', coat: '#2f5d2f' },
  },
  {
    id: 'angus', name: '安格斯伯爵', orig: 'Archibald Douglas, Earl of Angus', sex: 'm', dynasty: 'noble', born: 1489, died: 1557,
    reign: '第六代安格斯伯爵', spouses: ['margaretTudor'],
    bio: '玛格丽特·都铎的第二任丈夫，后来夫妻反目。他们的女儿玛格丽特·道格拉斯是达恩利勋爵的母亲。',
    look: { hair: BROWN, hairStyle: 'short', beard: 'short', collar: 'armor', coat: '#444' },
  },
  {
    id: 'james5', name: '詹姆斯五世', orig: 'James V of Scotland', sex: 'm', dynasty: 'stuart', born: 1512, died: 1542,
    reign: '苏格兰国王 1513–1542', father: 'james4', mother: 'margaretTudor', spouses: ['maryGuise'],
    epithet: '一岁半即位，30 岁心碎而死',
    bio: '亨利八世的外甥。两个儿子夭折，1542 年兵败索尔韦沼泽后病倒，女儿玛丽出生六天后去世。还有好几个私生子，其中一个是后来的摄政莫里伯爵。',
    look: { hair: AUBURN, hairStyle: 'short', beard: 'short', hat: 'cap', collar: 'fur', coat: '#2f5d2f' },
  },
  {
    id: 'maryGuise', name: '吉斯的玛丽', orig: 'Mary of Guise', sex: 'f', dynasty: 'noble', born: 1515, died: 1560,
    reign: '苏格兰王后、摄政', spouses: ['james5'], epithet: '法国来的铁腕太后',
    bio: '法国吉斯家族的女儿，曾拒绝亨利八世的求婚。丈夫死后替女儿统治苏格兰，把女儿送去法国保平安。',
    look: { hair: AUBURN, hat: 'french', collar: 'square', coat: '#2a3a6a', extra: ['stern'] },
  },
  {
    id: 'margaretDouglas', name: '玛格丽特·道格拉斯', orig: 'Lady Margaret Douglas', sex: 'f', dynasty: 'stuart', born: 1515, died: 1578,
    reign: '伦诺克斯伯爵夫人', father: 'angus', mother: 'margaretTudor', spouses: ['lennox'],
    bio: '玛格丽特·都铎和安格斯伯爵的女儿，在亨利八世的宫廷长大。一心想让儿子达恩利娶苏格兰女王，最后真的成了。',
    look: { hair: BROWN, hat: 'french', collar: 'ruff', coat: '#5a3a2a' },
  },
  {
    id: 'lennox', name: '伦诺克斯伯爵', orig: 'Matthew Stewart, Earl of Lennox', sex: 'm', dynasty: 'stuart', born: 1516, died: 1571,
    reign: '第四代伦诺克斯伯爵、苏格兰摄政', spouses: ['margaretDouglas'],
    bio: '达恩利的父亲，本身也有苏格兰王室血统。儿子被杀后一直认定是玛丽干的，后来当摄政时被杀。',
    look: { hair: DARK, hairStyle: 'short', beard: 'full', collar: 'ruff', coat: '#333' },
  },
  {
    id: 'maryQoS', name: '玛丽女王', orig: 'Mary, Queen of Scots', sex: 'f', dynasty: 'stuart', born: 1542, died: 1587,
    reign: '苏格兰女王 1542–1567；法国王后 1559–1560', father: 'james5', mother: 'maryGuise',
    spouses: ['francis2', 'darnley', 'bothwell'], epithet: '苏格兰的玛丽',
    bio: '出生六天即位，五岁送去法国，16 岁嫁法国王太子。守寡回国后两段婚姻都是灾难，被迫退位，逃到英格兰被软禁近十九年，1587 年被处决。但她的儿子后来统一了英格兰和苏格兰的王冠。',
    look: { hair: AUBURN, hairStyle: 'long', hat: 'mourning', collar: 'ruff', coat: BLACK, extra: ['pale', 'pearls'] },
  },
  {
    id: 'francis2', name: '弗朗索瓦二世', orig: 'Francis II of France', sex: 'm', dynasty: 'valois', born: 1544, died: 1560,
    reign: '法国国王 1559–1560', father: 'henry2France', mother: 'catherineMedici', spouses: ['maryQoS'], epithet: '体弱的少年国王',
    bio: '和玛丽女王从小一起长大，14 岁成婚，15 岁当国王，16 岁死于耳部感染。',
    look: { hair: BROWN, hairStyle: 'short', hat: 'cap', collar: 'ruff', coat: '#2a3a8a', extra: ['child', 'pale'] },
  },
  {
    id: 'darnley', name: '达恩利勋爵', orig: 'Henry Stuart, Lord Darnley', sex: 'm', dynasty: 'stuart', born: 1545, died: 1567,
    reign: '苏格兰国王（名义）', father: 'lennox', mother: 'margaretDouglas', spouses: ['maryQoS'], epithet: '又高又帅又糟糕的丈夫',
    bio: '玛丽女王的表弟，两人的祖母都是玛格丽特·都铎。婚后酗酒、傲慢，参与当着怀孕的玛丽杀害她的秘书。1567 年住处被炸，他本人被发现勒死在花园里。',
    look: { hair: FAIR, hairStyle: 'short', hat: 'cap', collar: 'ruff', coat: '#2f5d2f', extra: ['young', 'smirk'] },
  },
  {
    id: 'bothwell', name: '博斯韦尔伯爵', orig: 'James Hepburn, Earl of Bothwell', sex: 'm', dynasty: 'noble', born: 1534, died: 1578,
    reign: '第四代博斯韦尔伯爵', spouses: ['maryQoS'], epithet: '头号嫌疑人兼第三任丈夫',
    bio: '粗豪的边境领主，被普遍认为是谋杀达恩利的主谋。三个月后娶了玛丽，一个月后众叛亲离，逃往丹麦，死在那里的监狱。',
    look: { hair: DARK, hairStyle: 'short', beard: 'full', collar: 'armor', coat: '#444', extra: ['scar', 'smirk'] },
  },
  {
    id: 'moray', name: '莫里伯爵', orig: 'James Stewart, Earl of Moray', sex: 'm', dynasty: 'stuart', born: 1531, died: 1570,
    reign: '苏格兰摄政 1567–1570', father: 'james5', epithet: '玛丽的私生子哥哥',
    bio: '詹姆斯五世的私生子，新教领袖。妹妹退位后替一岁的外甥詹姆斯六世摄政，1570 年被刺杀，是第一位被火枪暗杀的国家首脑。',
    look: { hair: AUBURN, hairStyle: 'short', beard: 'full', hat: 'cap', collar: 'ruff', coat: BLACK, extra: ['stern'] },
  },
  {
    id: 'james6', name: '詹姆斯六世', orig: 'James VI and I', sex: 'm', dynasty: 'stuart', born: 1566, died: 1625,
    reign: '苏格兰国王 1567–1625；英格兰国王（詹姆斯一世）1603–1625', father: 'darnley', mother: 'maryQoS',
    epithet: '两顶王冠的国王',
    bio: '一岁零一个月当上苏格兰国王，由新教老师带大，十个月大以后再没见过母亲。1603 年继承英格兰王位，自称「大不列颠国王」，钦定本圣经就是他下令翻译的。',
    look: { hair: BROWN, hairStyle: 'short', beard: 'goatee', hat: 'tall', collar: 'ruff', coat: '#2f5d2f' },
  },
  {
    id: 'arbella', name: '阿贝拉·斯图亚特', orig: 'Lady Arbella Stuart', sex: 'f', dynasty: 'stuart', born: 1575, died: 1615,
    reign: '贵族', father: 'charlesLennox', epithet: '在英格兰出生的继承人候选',
    bio: '达恩利弟弟的女儿，是詹姆斯六世的堂妹。在英格兰出生长大，一度被看作伊丽莎白的继承人候选。后来未经国王同意秘密结婚，死在伦敦塔里。',
    look: { hair: AUBURN, hairStyle: 'long', collar: 'ruff', coat: '#5a5a8a', extra: ['pearls', 'young'] },
  },
  {
    id: 'charlesLennox', name: '查尔斯·斯图亚特', orig: 'Charles Stuart, Earl of Lennox', sex: 'm', dynasty: 'stuart', born: 1557, died: 1576,
    reign: '第五代伦诺克斯伯爵', father: 'lennox', mother: 'margaretDouglas',
    bio: '达恩利的弟弟，阿贝拉的父亲，19 岁去世。',
    look: { hair: FAIR, hairStyle: 'short', collar: 'ruff', coat: '#2f5d2f', extra: ['young'] },
  },
  {
    id: 'robertCecil', name: '罗伯特·塞西尔', orig: 'Robert Cecil', sex: 'm', dynasty: 'noble', born: 1563, died: 1612,
    reign: '国务大臣', epithet: '暗中安排交接的人',
    bio: '伊丽莎白的首席大臣伯利男爵之子，接替父亲当国务大臣。女王晚年他秘密和詹姆斯六世通信，安排好了王位交接。',
    look: { hair: DARK, hairStyle: 'short', beard: 'goatee', collar: 'ruff', coat: BLACK, extra: ['hunch'] },
  },
];

P.push(...HABSBURG, ...BOURBON, ...BONAPARTE);

export const PEOPLE: Record<string, Person> = Object.fromEntries(P.map((p) => [p.id, p]));

const DYNASTY_EN: Record<Dynasty, string> = {
  plantagenet: 'Plantagenet',
  lancaster: 'Lancaster',
  york: 'York',
  tudor: 'Tudor',
  stuart: 'Stuart',
  valois: 'Valois',
  trastamara: 'Trastámara',
  habsburg: 'Habsburg',
  bourbon: 'Bourbon',
  bonaparte: 'Bonaparte',
  noble: 'Nobility',
};

export function dynastyLabel(d: Dynasty): string {
  return getLang() === 'en' ? DYNASTY_EN[d] : DYNASTY_LABEL[d];
}

/** A person's name in the current language. */
export function nameOf(id: string): string {
  const p = person(id);
  return getLang() === 'en' ? (PEOPLE_EN[id]?.name ?? p.orig) : p.name;
}

/** Name, reign, epithet and bio in the current language. */
export function textOf(id: string): { name: string; reign?: string; epithet?: string; bio: string } {
  const p = person(id);
  const en = getLang() === 'en' ? PEOPLE_EN[id] : undefined;
  if (!en) return { name: p.name, reign: p.reign, epithet: p.epithet, bio: p.bio };
  return { name: en.name, reign: en.reign, epithet: en.epithet, bio: en.bio };
}
export const ALL_PEOPLE = P;

export function person(id: string): Person {
  const p = PEOPLE[id];
  if (!p) throw new Error(`unknown person ${id}`);
  return p;
}

/** Children of a person, oldest first. */
export function childrenOf(id: string): Person[] {
  return P.filter((p) => p.father === id || p.mother === id).sort((a, b) => a.born - b.born);
}

/** Spouses, read from both sides. */
export function spousesOf(id: string): Person[] {
  const own = PEOPLE[id]?.spouses ?? [];
  const other = P.filter((p) => p.spouses?.includes(id)).map((p) => p.id);
  return [...new Set([...own, ...other])].map(person);
}

export function parentsOf(id: string): Person[] {
  const p = PEOPLE[id];
  return [p?.father, p?.mother].filter((x): x is string => !!x).map(person);
}
