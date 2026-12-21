/**
 * Every state or people that appears on the map. The same id keeps the same colour in
 * every era, so a kingdom can be followed through time. `kind` 'people' marks a culture
 * or group of peoples rather than a state.
 */
export interface Polity {
  name: string;
  color: string;
  kind?: 'people' | 'outside';
  /** One-line description shown in the legend. */
  desc: string;
}

const RAW = {
  // Peoples before Rome
  tartessos: { name: '塔尔特索斯', color: '#d6a640', kind: 'people', desc: '瓜达尔基维尔河下游的富庶文明，以银和铜贸易闻名，古希腊人传说那里有长寿的国王阿甘托尼奥斯。' },
  turdetani: { name: '图尔德泰尼人', color: '#d6a640', kind: 'people', desc: '塔尔特索斯的继承者，住在今天安达卢西亚西部，被罗马人称为半岛最开化的民族。' },
  iberians: { name: '伊比利亚人', color: '#cf8a5a', kind: 'people', desc: '地中海沿岸的诸多部族，住在山顶城镇，有自己的文字，半岛的名字就来自他们。' },
  celtiberians: { name: '凯尔特伊比利亚人', color: '#a07c58', kind: 'people', desc: '内陆高原上凯尔特人与伊比利亚人交融的部族，努曼提亚是他们最有名的城。' },
  celts: { name: '凯尔特诸部', color: '#86a070', kind: 'people', desc: '西部和北部讲凯尔特语的部族：加莱西人、阿斯图尔人、坎塔布里人、瓦凯伊人、韦托内斯人等。' },
  lusitanians: { name: '卢西塔尼亚人', color: '#a2ad6a', kind: 'people', desc: '杜罗河与塔霍河之间的山地民族，领袖维里亚图斯曾让罗马吃尽苦头。' },
  vascones: { name: '巴斯孔人', color: '#8b8fb5', kind: 'people', desc: '西比利牛斯山的古老民族，语言与任何已知语言都无亲缘，是今天巴斯克人的祖先。' },
  talayotic: { name: '塔拉约特文化', color: '#b58e9a', kind: 'people', desc: '巴利阿里群岛上筑石塔（塔拉约特）的岛民，以投石手闻名地中海。' },
  north: { name: '北方山民', color: '#8b8fb5', kind: 'people', desc: '坎塔布里亚、巴斯克一带少受王权管束的山地民族。' },
  // Mediterranean powers
  phoenicians: { name: '腓尼基人', color: '#9a4f8c', desc: '来自推罗等黎凡特城市的航海商人，为白银而来，在南部海岸建立了一串商站。' },
  greeks: { name: '希腊人', color: '#4f7fc0', desc: '从马萨利亚（马赛）来的福西亚希腊人，在东北海岸建立商站。' },
  carthage: { name: '迦太基', color: '#7d55a8', desc: '北非的腓尼基城邦，巴卡家族在西班牙南部建立了一个以银矿和雇佣兵为基础的领地。' },
  rome: { name: '罗马', color: '#b8362f', desc: '罗马共和国与帝国。西班牙行省为罗马提供了白银、橄榄油、葡萄酒，还有图拉真和哈德良两位皇帝。' },
  byzantium: { name: '拜占庭（东罗马）', color: '#8a62b0', desc: '查士丁尼收复失地时占领的西班牙东南沿海，称"斯帕尼亚省"，维持了七十年。' },
  // Africa
  mauri: { name: '毛里人诸部', color: '#c7a978', kind: 'people', desc: '海峡南岸的柏柏尔先民，"摩尔人"一词即源于此。' },
  mauretania: { name: '毛里塔尼亚王国', color: '#c49a62', desc: '北非西部的柏柏尔王国，后来成为罗马的附庸，公元 40 年被并入罗马。' },
  numidia: { name: '努米底亚', color: '#b9925e', desc: '摩洛哥东部到突尼斯一带的柏柏尔王国，先后由西法克斯和马西尼萨统治。' },
  berbers: { name: '柏柏尔诸部', color: '#c7a978', kind: 'people', desc: '北非山地与平原上的柏柏尔（阿马齐格）部落，常常只在名义上服从远方的王权。' },
  idrisids: { name: '伊德里斯王朝', color: '#a5b46e', desc: '788 年由逃亡的先知后裔伊德里斯一世建立，定都非斯，是摩洛哥第一个伊斯兰王朝。' },
  zenata: { name: '扎纳塔诸部', color: '#b9b07a', desc: '摩洛哥北部的扎纳塔柏柏尔部落，在科尔多瓦与法蒂玛王朝之间摇摆。' },
  almoravids: { name: '穆拉比特王朝', color: '#4f8f3a', desc: '撒哈拉的柏柏尔苦行武士，定都马拉喀什，应泰法诸王之请渡海，随后吞并了安达卢斯。' },
  almohads: { name: '穆瓦希德王朝', color: '#76a843', desc: '阿特拉斯山区兴起的宗教改革运动，取代穆拉比特，统治马格里布与安达卢斯。' },
  hammadids: { name: '哈马德王朝', color: '#b4a86a', desc: '阿尔及利亚中部的柏柏尔王朝。' },
  marinids: { name: '马林王朝', color: '#8fae52', desc: '扎纳塔柏柏尔人建立的摩洛哥王朝，定都非斯，多次渡海援助格拉纳达。' },
  zayyanids: { name: '特莱姆森王国', color: '#b8b26e', desc: '以特莱姆森为都的柏柏尔王朝（齐亚尼德王朝），夹在摩洛哥与突尼斯之间。' },
  wattasids: { name: '瓦塔斯王朝', color: '#9db35f', desc: '马林王朝的宰相家族，篡位后统治摩洛哥北部，无力阻止葡萄牙人夺取海港。' },
  saadi: { name: '萨阿德王朝', color: '#6e9e52', desc: '来自南方的谢里夫王朝，1578 年大败葡萄牙，因撒哈拉黄金而富甲一方。' },
  alaouite: { name: '摩洛哥（阿拉维王朝）', color: '#5c9150', desc: '1666 年起统治摩洛哥至今的谢里夫王朝。' },
  ottoman: { name: '奥斯曼阿尔及尔', color: '#a7785a', desc: '海盗出身的巴巴罗萨兄弟投靠奥斯曼后建立的阿尔及尔摄政国。' },
  frenchafrica: { name: '法属北非', color: '#8b97b8', desc: '法国 1830 年起占领阿尔及利亚，1912 年起把摩洛哥大部分变为保护国。' },
  spanprot: { name: '西属摩洛哥保护地', color: '#e59a73', desc: '1912—1956 年西班牙在摩洛哥北部的保护地，首府得土安。' },
  tangierzone: { name: '丹吉尔国际共管区', color: '#a3a3a3', desc: '1923—1956 年由列强共管的丹吉尔，是间谍、走私与流亡者的乐园。' },
  rif: { name: '里夫共和国', color: '#5aa37d', desc: '阿卜杜·克里姆领导的里夫柏柏尔人起义建立的共和国（1921—1926），曾大败西班牙军。' },
  morocco: { name: '摩洛哥', color: '#5c9150', desc: '1956 年独立的摩洛哥王国，仍由阿拉维王朝统治。' },
  algeria: { name: '阿尔及利亚', color: '#a7a07a', desc: '1962 年经过血腥战争脱离法国独立。' },
  // Germanic and early medieval
  suebi: { name: '苏维汇王国', color: '#5e9472', desc: '日耳曼苏维汇人在加利西亚建立的王国（411—585），定都布拉加。' },
  visigoths: { name: '西哥特王国', color: '#bb7d2f', desc: '日耳曼西哥特人的王国，先都图卢兹后都托莱多，589 年改宗天主教。' },
  // Islamic al-Andalus
  umayyad: { name: '倭马亚哈里发国', color: '#2f8a52', desc: '以大马士革为都的阿拉伯帝国，711 年征服西哥特王国，称新领地为"安达卢斯"。' },
  emirate: { name: '科尔多瓦埃米尔国', color: '#2c7d4d', desc: '倭马亚王族幸存者阿卜杜·拉赫曼一世在西方重建的独立政权。' },
  caliphate: { name: '科尔多瓦哈里发国', color: '#1f6e45', desc: '929 年阿卜杜·拉赫曼三世自称哈里发，科尔多瓦成为西欧最大最富的城市。' },
  tseville: { name: '塞维利亚泰法', color: '#3e9a63', desc: '阿巴德家族的王国，诗人国王穆阿台米德的宫廷。' },
  ttoledo: { name: '托莱多泰法', color: '#5fae6b', desc: '迪农家族的王国，1085 年被卡斯蒂利亚夺取。' },
  tbadajoz: { name: '巴达霍斯泰法', color: '#4b8f6e', desc: '阿夫塔斯家族的王国，控制瓜迪亚纳河与里斯本。' },
  tzaragoza: { name: '萨拉戈萨泰法', color: '#6fa95a', desc: '胡德家族的王国，其宫殿阿尔哈费里亚宫至今犹存。' },
  tgranada: { name: '格拉纳达泰法', color: '#2f9478', desc: '柏柏尔齐里家族的王国，犹太维齐尔撒母耳·纳吉德曾在此掌权。' },
  tvalencia: { name: '巴伦西亚泰法', color: '#5b9e86', desc: '地中海沿岸富庶的泰法王国，后被熙德夺取。' },
  talmeria: { name: '阿尔梅里亚泰法', color: '#3f7f63', desc: '以丝绸和港口闻名的小王国。' },
  tmallorca: { name: '马略卡泰法', color: '#68a38c', desc: '巴利阿里群岛上的泰法王国，以海上劫掠为生。' },
  nasrid: { name: '格拉纳达纳斯里德王国', color: '#2a8f74', desc: '半岛上最后的伊斯兰王国（1238—1492），留下了阿尔罕布拉宫。' },
  // Christian kingdoms
  asturias: { name: '阿斯图里亚斯王国', color: '#c4513e', desc: '718/722 年科瓦东加之战后在北部山区建立的基督教王国，910 年迁都莱昂。' },
  leon: { name: '莱昂王国', color: '#b0405f', desc: '阿斯图里亚斯王国南迁后的名字，以"皇帝"自居，1230 年与卡斯蒂利亚永久合并。' },
  castile: { name: '卡斯蒂利亚', color: '#d0332c', desc: '"城堡之地"，从莱昂的边境伯国成长为半岛最大的王国。' },
  castileleon: { name: '卡斯蒂利亚-莱昂', color: '#d0332c', desc: '费尔南多一世与阿方索六世统治下合一的卡斯蒂利亚与莱昂。' },
  galicia: { name: '加利西亚', color: '#4b8aa0', desc: '半岛西北角，圣雅各墓所在地。' },
  portugal: { name: '葡萄牙', color: '#2e6fb2', desc: '1139/1143 年从莱昂分出的王国，后来最早开辟大航海的国家。' },
  pamplona: { name: '潘普洛纳（纳瓦拉）王国', color: '#6b5aa8', desc: '巴斯克人的王国，后称纳瓦拉，1512 年被卡斯蒂利亚吞并南部。' },
  navarre: { name: '纳瓦拉王国', color: '#6b5aa8', desc: '比利牛斯山西部的小王国，曾长期由法国王族统治。' },
  aragon: { name: '阿拉贡王国', color: '#e3a92a', desc: '比利牛斯山谷中兴起的王国，1137 年与巴塞罗那伯国联合。' },
  aragonnav: { name: '阿拉贡-纳瓦拉', color: '#e3a92a', desc: '1076—1134 年阿拉贡国王兼任纳瓦拉国王。' },
  barcelona: { name: '巴塞罗那伯国', color: '#df8a26', desc: '加洛林边区诸伯国之首，"多毛的"威弗雷德之后实际独立，加泰罗尼亚的核心。' },
  crownaragon: { name: '阿拉贡联合王国', color: '#e3a92a', desc: '阿拉贡、加泰罗尼亚、巴伦西亚、马略卡等组成的海上联合王国，势力远达西西里、那不勒斯与希腊。' },
  spain: { name: '西班牙', color: '#cc3a2f', desc: '卡斯蒂利亚与阿拉贡联合而成的君主国。' },
  austracist: { name: '奥地利派（卡洛斯大公）', color: '#e0a32b', desc: '继承战争中支持哈布斯堡家族卡洛斯大公的阿拉贡联合王国诸地。' },
  frenchspain: { name: '约瑟夫·波拿巴的西班牙', color: '#5c6fa6', desc: '拿破仑把哥哥约瑟夫立为西班牙国王，靠法军维持统治。' },
  patriots: { name: '西班牙爱国者', color: '#cc3a2f', desc: '不承认约瑟夫的西班牙人，以加的斯为中心，与英葡联军合作，游击战遍地开花。' },
  republic: { name: '西班牙共和国', color: '#b83a52', desc: '内战中的共和派（政府军），由社会党、共和派、共产党、无政府主义者和地方自治派组成。' },
  nationalists: { name: '国民军', color: '#4b5e7a', desc: '1936 年政变的将领们，佛朗哥逐渐成为其唯一领袖，得到德国与意大利援助。' },
  francospain: { name: '佛朗哥的西班牙', color: '#8b5c44', desc: '1939—1975 年佛朗哥的独裁统治。' },
  salazar: { name: '葡萄牙"新国家"', color: '#4e6e8c', desc: '萨拉查与卡埃塔诺的独裁政权（1933—1974）。' },
  british: { name: '英国', color: '#2a3f8f', desc: '1704 年起占领直布罗陀，18 世纪还三度占有梅诺卡。' },
  andorra: { name: '安道尔', color: '#6a6aa0', desc: '由乌赫尔主教与富瓦伯爵（后为法国元首）共治的山中小国，始于 1278 年。' },
  // Context north of the Pyrenees
  france: { name: '比利牛斯以北', color: '#b8b2a6', kind: 'outside', desc: '比利牛斯山以北，不在本图范围内。' },
} satisfies Record<string, Polity>;

export type PolityId = keyof typeof RAW;
export const POLITIES: Record<PolityId, Polity> = RAW;
