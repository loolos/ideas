import { tx } from '../../shared/i18n';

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
  tartessos: { name: tx('塔尔特索斯', 'Tartessos'), color: '#d6a640', kind: 'people', desc: tx('瓜达尔基维尔河下游的富庶文明，以银和铜贸易闻名，古希腊人传说那里有长寿的国王阿甘托尼奥斯。', 'A rich civilisation on the lower Guadalquivir, known for its silver and copper. The Greeks told of its long-lived king, Arganthonios.') },
  turdetani: { name: tx('图尔德泰尼人', 'Turdetani'), color: '#d6a640', kind: 'people', desc: tx('塔尔特索斯的继承者，住在今天安达卢西亚西部，被罗马人称为半岛最开化的民族。', 'Heirs of Tartessos in what is now western Andalusia. The Romans called them the most civilised people of the peninsula.') },
  iberians: { name: tx('伊比利亚人', 'Iberians'), color: '#cf8a5a', kind: 'people', desc: tx('地中海沿岸的诸多部族，住在山顶城镇，有自己的文字，半岛的名字就来自他们。', 'Many tribes along the Mediterranean coast, living in hilltop towns, with their own script. The peninsula is named after them.') },
  celtiberians: { name: tx('凯尔特伊比利亚人', 'Celtiberians'), color: '#a07c58', kind: 'people', desc: tx('内陆高原上凯尔特人与伊比利亚人交融的部族，努曼提亚是他们最有名的城。', 'Tribes of the inland plateau where Celts and Iberians mixed. Numantia is their most famous town.') },
  celts: { name: tx('凯尔特诸部', 'Celtic peoples'), color: '#86a070', kind: 'people', desc: tx('西部和北部讲凯尔特语的部族：加莱西人、阿斯图尔人、坎塔布里人、瓦凯伊人、韦托内斯人等。', 'Celtic-speaking tribes of the west and north: Gallaeci, Astures, Cantabri, Vaccaei, Vettones and others.') },
  lusitanians: { name: tx('卢西塔尼亚人', 'Lusitanians'), color: '#a2ad6a', kind: 'people', desc: tx('杜罗河与塔霍河之间的山地民族，领袖维里亚图斯曾让罗马吃尽苦头。', 'A mountain people between the Duero and the Tagus. Their leader Viriathus gave Rome years of trouble.') },
  vascones: { name: tx('巴斯孔人', 'Vascones'), color: '#8b8fb5', kind: 'people', desc: tx('西比利牛斯山的古老民族，语言与任何已知语言都无亲缘，是今天巴斯克人的祖先。', 'An ancient people of the western Pyrenees whose language has no known relatives; ancestors of today’s Basques.') },
  talayotic: { name: tx('塔拉约特文化', 'Talayotic culture'), color: '#b58e9a', kind: 'people', desc: tx('巴利阿里群岛上筑石塔（塔拉约特）的岛民，以投石手闻名地中海。', 'Islanders of the Balearics who built stone towers (talayots), famous across the Mediterranean as slingers.') },
  north: { name: tx('北方山民', 'Northern hill peoples'), color: '#8b8fb5', kind: 'people', desc: tx('坎塔布里亚、巴斯克一带少受王权管束的山地民族。', 'Mountain peoples of Cantabria and the Basque lands, hardly ruled by any king.') },
  // Mediterranean powers
  phoenicians: { name: tx('腓尼基人', 'Phoenicians'), color: '#9a4f8c', desc: tx('来自推罗等黎凡特城市的航海商人，为白银而来，在南部海岸建立了一串商站。', 'Seafaring traders from Tyre and other Levantine cities, who came for silver and founded a chain of posts along the south coast.') },
  greeks: { name: tx('希腊人', 'Greeks'), color: '#4f7fc0', desc: tx('从马萨利亚（马赛）来的福西亚希腊人，在东北海岸建立商站。', 'Phocaean Greeks from Massalia (Marseille), who set up trading posts on the northeast coast.') },
  carthage: { name: tx('迦太基', 'Carthage'), color: '#7d55a8', desc: tx('北非的腓尼基城邦，巴卡家族在西班牙南部建立了一个以银矿和雇佣兵为基础的领地。', 'The Phoenician city-state in North Africa. The Barcid family built a realm in southern Spain on silver mines and hired soldiers.') },
  rome: { name: tx('罗马', 'Rome'), color: '#b8362f', desc: tx('罗马共和国与帝国。西班牙行省为罗马提供了白银、橄榄油、葡萄酒，还有图拉真和哈德良两位皇帝。', 'The Roman Republic and Empire. The Spanish provinces gave Rome silver, olive oil and wine, and the emperors Trajan and Hadrian.') },
  byzantium: { name: tx('拜占庭（东罗马）', 'Byzantium (Eastern Rome)'), color: '#8a62b0', desc: tx('查士丁尼收复失地时占领的西班牙东南沿海，称"斯帕尼亚省"，维持了七十年。', 'The southeast coast of Spain, taken in Justinian’s reconquest. As the province of “Spania” it lasted seventy years.') },
  // Africa
  mauri: { name: tx('毛里人诸部', 'Mauri tribes'), color: '#c7a978', kind: 'people', desc: tx('海峡南岸的柏柏尔先民，"摩尔人"一词即源于此。', 'The Berber ancestors on the south side of the Strait, from whom the word “Moor” comes.') },
  mauretania: { name: tx('毛里塔尼亚王国', 'Kingdom of Mauretania'), color: '#c49a62', desc: tx('北非西部的柏柏尔王国，后来成为罗马的附庸，公元 40 年被并入罗马。', 'A Berber kingdom in western North Africa, later a client of Rome, annexed in 40 AD.') },
  numidia: { name: tx('努米底亚', 'Numidia'), color: '#b9925e', desc: tx('摩洛哥东部到突尼斯一带的柏柏尔王国，先后由西法克斯和马西尼萨统治。', 'A Berber kingdom from eastern Morocco to Tunisia, ruled in turn by Syphax and Masinissa.') },
  berbers: { name: tx('柏柏尔诸部', 'Berber tribes'), color: '#c7a978', kind: 'people', desc: tx('北非山地与平原上的柏柏尔（阿马齐格）部落，常常只在名义上服从远方的王权。', 'Berber (Amazigh) tribes of North Africa’s mountains and plains, often subject to distant kings in name only.') },
  idrisids: { name: tx('伊德里斯王朝', 'Idrisids'), color: '#a5b46e', desc: tx('788 年由逃亡的先知后裔伊德里斯一世建立，定都非斯，是摩洛哥第一个伊斯兰王朝。', 'Founded in 788 by Idris I, a fugitive descendant of the Prophet, with its capital at Fez: Morocco’s first Islamic dynasty.') },
  zenata: { name: tx('扎纳塔诸部', 'Zenata tribes'), color: '#b9b07a', desc: tx('摩洛哥北部的扎纳塔柏柏尔部落，在科尔多瓦与法蒂玛王朝之间摇摆。', 'Zenata Berber tribes of northern Morocco, wavering between Córdoba and the Fatimids.') },
  almoravids: { name: tx('穆拉比特王朝', 'Almoravids'), color: '#4f8f3a', desc: tx('撒哈拉的柏柏尔苦行武士，定都马拉喀什，应泰法诸王之请渡海，随后吞并了安达卢斯。', 'Austere Berber warriors from the Sahara with their capital at Marrakesh. Called over the sea by the taifa kings, they then swallowed al-Andalus.') },
  almohads: { name: tx('穆瓦希德王朝', 'Almohads'), color: '#76a843', desc: tx('阿特拉斯山区兴起的宗教改革运动，取代穆拉比特，统治马格里布与安达卢斯。', 'A religious reform movement from the Atlas that replaced the Almoravids and ruled the Maghreb and al-Andalus.') },
  hammadids: { name: tx('哈马德王朝', 'Hammadids'), color: '#b4a86a', desc: tx('阿尔及利亚中部的柏柏尔王朝。', 'A Berber dynasty in central Algeria.') },
  marinids: { name: tx('马林王朝', 'Marinids'), color: '#8fae52', desc: tx('扎纳塔柏柏尔人建立的摩洛哥王朝，定都非斯，多次渡海援助格拉纳达。', 'A Moroccan dynasty of Zenata Berbers, based in Fez, that crossed the sea several times to help Granada.') },
  zayyanids: { name: tx('特莱姆森王国', 'Kingdom of Tlemcen'), color: '#b8b26e', desc: tx('以特莱姆森为都的柏柏尔王朝（齐亚尼德王朝），夹在摩洛哥与突尼斯之间。', 'A Berber dynasty (the Zayyanids) with its capital at Tlemcen, squeezed between Morocco and Tunis.') },
  wattasids: { name: tx('瓦塔斯王朝', 'Wattasids'), color: '#9db35f', desc: tx('马林王朝的宰相家族，篡位后统治摩洛哥北部，无力阻止葡萄牙人夺取海港。', 'The viziers of the Marinids, who took their throne and ruled northern Morocco, unable to stop the Portuguese from seizing its ports.') },
  saadi: { name: tx('萨阿德王朝', 'Saadis'), color: '#6e9e52', desc: tx('来自南方的谢里夫王朝，1578 年大败葡萄牙，因撒哈拉黄金而富甲一方。', 'A sharifian dynasty from the south that crushed the Portuguese in 1578 and grew rich on Saharan gold.') },
  alaouite: { name: tx('摩洛哥（阿拉维王朝）', 'Morocco (Alawis)'), color: '#5c9150', desc: tx('1666 年起统治摩洛哥至今的谢里夫王朝。', 'The sharifian dynasty that has ruled Morocco since 1666.') },
  ottoman: { name: tx('奥斯曼阿尔及尔', 'Ottoman Algiers'), color: '#a7785a', desc: tx('海盗出身的巴巴罗萨兄弟投靠奥斯曼后建立的阿尔及尔摄政国。', 'The Regency of Algiers, founded by the corsair Barbarossa brothers once they had joined the Ottomans.') },
  frenchafrica: { name: tx('法属北非', 'French North Africa'), color: '#8b97b8', desc: tx('法国 1830 年起占领阿尔及利亚，1912 年起把摩洛哥大部分变为保护国。', 'France occupied Algeria from 1830 and made most of Morocco a protectorate from 1912.') },
  spanprot: { name: tx('西属摩洛哥保护地', 'Spanish Morocco'), color: '#e59a73', desc: tx('1912—1956 年西班牙在摩洛哥北部的保护地，首府得土安。', 'Spain’s protectorate in northern Morocco, 1912–1956, with its capital at Tetouan.') },
  tangierzone: { name: tx('丹吉尔国际共管区', 'Tangier Zone'), color: '#a3a3a3', desc: tx('1923—1956 年由列强共管的丹吉尔，是间谍、走私与流亡者的乐园。', 'Tangier under international control, 1923–1956: a paradise for spies, smugglers and exiles.') },
  rif: { name: tx('里夫共和国', 'Rif Republic'), color: '#5aa37d', desc: tx('阿卜杜·克里姆领导的里夫柏柏尔人起义建立的共和国（1921—1926），曾大败西班牙军。', 'The republic founded by the Rif Berbers in revolt under Abd el-Krim (1921–1926), after a great defeat of the Spanish army.') },
  morocco: { name: tx('摩洛哥', 'Morocco'), color: '#5c9150', desc: tx('1956 年独立的摩洛哥王国，仍由阿拉维王朝统治。', 'The Kingdom of Morocco, independent since 1956, still under the Alawi dynasty.') },
  algeria: { name: tx('阿尔及利亚', 'Algeria'), color: '#a7a07a', desc: tx('1962 年经过血腥战争脱离法国独立。', 'Independent from France in 1962 after a bloody war.') },
  // Germanic and early medieval
  suebi: { name: tx('苏维汇王国', 'Kingdom of the Suebi'), color: '#5e9472', desc: tx('日耳曼苏维汇人在加利西亚建立的王国（411—585），定都布拉加。', 'A kingdom of the Germanic Suebi in Galicia (411–585), with its capital at Braga.') },
  visigoths: { name: tx('西哥特王国', 'Visigothic Kingdom'), color: '#bb7d2f', desc: tx('日耳曼西哥特人的王国，先都图卢兹后都托莱多，589 年改宗天主教。', 'The kingdom of the Germanic Visigoths, ruled from Toulouse and then Toledo, Catholic from 589.') },
  // Islamic al-Andalus
  umayyad: { name: tx('倭马亚哈里发国', 'Umayyad Caliphate'), color: '#2f8a52', desc: tx('以大马士革为都的阿拉伯帝国，711 年征服西哥特王国，称新领地为"安达卢斯"。', 'The Arab empire ruled from Damascus. It conquered the Visigothic Kingdom from 711 and called the new land “al-Andalus”.') },
  emirate: { name: tx('科尔多瓦埃米尔国', 'Emirate of Córdoba'), color: '#2c7d4d', desc: tx('倭马亚王族幸存者阿卜杜·拉赫曼一世在西方重建的独立政权。', 'An independent state rebuilt in the west by Abd al-Rahman I, a survivor of the Umayyad family.') },
  caliphate: { name: tx('科尔多瓦哈里发国', 'Caliphate of Córdoba'), color: '#1f6e45', desc: tx('929 年阿卜杜·拉赫曼三世自称哈里发，科尔多瓦成为西欧最大最富的城市。', 'In 929 Abd al-Rahman III declared himself caliph. Córdoba became the largest and richest city of western Europe.') },
  tseville: { name: tx('塞维利亚泰法', 'Taifa of Seville'), color: '#3e9a63', desc: tx('阿巴德家族的王国，诗人国王穆阿台米德的宫廷。', 'The kingdom of the Abbadids, with the court of the poet-king al-Mu’tamid.') },
  ttoledo: { name: tx('托莱多泰法', 'Taifa of Toledo'), color: '#5fae6b', desc: tx('迪农家族的王国，1085 年被卡斯蒂利亚夺取。', 'The kingdom of the Dhu’l-Nunids, taken by Castile in 1085.') },
  tbadajoz: { name: tx('巴达霍斯泰法', 'Taifa of Badajoz'), color: '#4b8f6e', desc: tx('阿夫塔斯家族的王国，控制瓜迪亚纳河与里斯本。', 'The kingdom of the Aftasids, holding the Guadiana and Lisbon.') },
  tzaragoza: { name: tx('萨拉戈萨泰法', 'Taifa of Zaragoza'), color: '#6fa95a', desc: tx('胡德家族的王国，其宫殿阿尔哈费里亚宫至今犹存。', 'The kingdom of the Hudids, whose Aljafería palace still stands.') },
  tgranada: { name: tx('格拉纳达泰法', 'Taifa of Granada'), color: '#2f9478', desc: tx('柏柏尔齐里家族的王国，犹太维齐尔撒母耳·纳吉德曾在此掌权。', 'The kingdom of the Berber Zirids, where the Jewish vizier Samuel ha-Nagid once held power.') },
  tvalencia: { name: tx('巴伦西亚泰法', 'Taifa of Valencia'), color: '#5b9e86', desc: tx('地中海沿岸富庶的泰法王国，后被熙德夺取。', 'A rich taifa on the Mediterranean, later taken by El Cid.') },
  talmeria: { name: tx('阿尔梅里亚泰法', 'Taifa of Almería'), color: '#3f7f63', desc: tx('以丝绸和港口闻名的小王国。', 'A small kingdom known for its silk and its harbour.') },
  tmallorca: { name: tx('马略卡泰法', 'Taifa of Mallorca'), color: '#68a38c', desc: tx('巴利阿里群岛上的泰法王国，以海上劫掠为生。', 'A taifa in the Balearics that lived by raiding at sea.') },
  nasrid: { name: tx('格拉纳达纳斯里德王国', 'Nasrid Granada'), color: '#2a8f74', desc: tx('半岛上最后的伊斯兰王国（1238—1492），留下了阿尔罕布拉宫。', 'The last Islamic kingdom on the peninsula (1238–1492), which left us the Alhambra.') },
  // Christian kingdoms
  asturias: { name: tx('阿斯图里亚斯王国', 'Kingdom of Asturias'), color: '#c4513e', desc: tx('718/722 年科瓦东加之战后在北部山区建立的基督教王国，910 年迁都莱昂。', 'A Christian kingdom founded in the northern mountains after Covadonga (718/722). The capital moved to León in 910.') },
  leon: { name: tx('莱昂王国', 'Kingdom of León'), color: '#b0405f', desc: tx('阿斯图里亚斯王国南迁后的名字，以"皇帝"自居，1230 年与卡斯蒂利亚永久合并。', 'The kingdom of Asturias after its move south. Its kings called themselves “emperor”. United with Castile for good in 1230.') },
  castile: { name: tx('卡斯蒂利亚', 'Castile'), color: '#d0332c', desc: tx('"城堡之地"，从莱昂的边境伯国成长为半岛最大的王国。', 'The “land of castles”, which grew from a border county of León into the largest kingdom of the peninsula.') },
  castileleon: { name: tx('卡斯蒂利亚-莱昂', 'Castile and León'), color: '#d0332c', desc: tx('费尔南多一世与阿方索六世统治下合一的卡斯蒂利亚与莱昂。', 'Castile and León united under Ferdinand I and Alfonso VI.') },
  galicia: { name: tx('加利西亚', 'Galicia'), color: '#4b8aa0', desc: tx('半岛西北角，圣雅各墓所在地。', 'The northwest corner of the peninsula, home of the tomb of St James.') },
  portugal: { name: tx('葡萄牙', 'Portugal'), color: '#2e6fb2', desc: tx('1139/1143 年从莱昂分出的王国，后来最早开辟大航海的国家。', 'The kingdom that split from León in 1139/1143 and later opened the age of ocean voyages.') },
  pamplona: { name: tx('潘普洛纳（纳瓦拉）王国', 'Kingdom of Pamplona (Navarre)'), color: '#6b5aa8', desc: tx('巴斯克人的王国，后称纳瓦拉，1512 年被卡斯蒂利亚吞并南部。', 'The kingdom of the Basques, later called Navarre. Castile annexed its southern part in 1512.') },
  navarre: { name: tx('纳瓦拉王国', 'Kingdom of Navarre'), color: '#6b5aa8', desc: tx('比利牛斯山西部的小王国，曾长期由法国王族统治。', 'A small kingdom in the western Pyrenees, long ruled by French royal houses.') },
  aragon: { name: tx('阿拉贡王国', 'Kingdom of Aragon'), color: '#e3a92a', desc: tx('比利牛斯山谷中兴起的王国，1137 年与巴塞罗那伯国联合。', 'A kingdom from the Pyrenean valleys, joined with the County of Barcelona in 1137.') },
  aragonnav: { name: tx('阿拉贡-纳瓦拉', 'Aragon and Navarre'), color: '#e3a92a', desc: tx('1076—1134 年阿拉贡国王兼任纳瓦拉国王。', 'From 1076 to 1134 the kings of Aragon were also kings of Navarre.') },
  barcelona: { name: tx('巴塞罗那伯国', 'County of Barcelona'), color: '#df8a26', desc: tx('加洛林边区诸伯国之首，"多毛的"威弗雷德之后实际独立，加泰罗尼亚的核心。', 'First among the counties of the Carolingian march, independent in practice after Wilfred the Hairy: the core of Catalonia.') },
  crownaragon: { name: tx('阿拉贡联合王国', 'Crown of Aragon'), color: '#e3a92a', desc: tx('阿拉贡、加泰罗尼亚、巴伦西亚、马略卡等组成的海上联合王国，势力远达西西里、那不勒斯与希腊。', 'A seafaring union of Aragon, Catalonia, Valencia, Mallorca and others, reaching as far as Sicily, Naples and Greece.') },
  spain: { name: tx('西班牙', 'Spain'), color: '#cc3a2f', desc: tx('卡斯蒂利亚与阿拉贡联合而成的君主国。', 'The monarchy formed by the union of Castile and Aragon.') },
  austracist: { name: tx('奥地利派（卡洛斯大公）', 'Austrian side (Archduke Charles)'), color: '#e0a32b', desc: tx('继承战争中支持哈布斯堡家族卡洛斯大公的阿拉贡联合王国诸地。', 'The lands of the Crown of Aragon that backed the Habsburg Archduke Charles in the War of the Succession.') },
  frenchspain: { name: tx('约瑟夫·波拿巴的西班牙', 'Spain of Joseph Bonaparte'), color: '#5c6fa6', desc: tx('拿破仑把哥哥约瑟夫立为西班牙国王，靠法军维持统治。', 'Napoleon made his brother Joseph king of Spain and kept him there with French troops.') },
  patriots: { name: tx('西班牙爱国者', 'Spanish patriots'), color: '#cc3a2f', desc: tx('不承认约瑟夫的西班牙人，以加的斯为中心，与英葡联军合作，游击战遍地开花。', 'Spaniards who rejected Joseph. With Cádiz as their centre they fought beside the British and Portuguese, and guerrillas rose everywhere.') },
  republic: { name: tx('西班牙共和国', 'Spanish Republic'), color: '#b83a52', desc: tx('内战中的共和派（政府军），由社会党、共和派、共产党、无政府主义者和地方自治派组成。', 'The Republicans (the government side) in the Civil War: socialists, republicans, communists, anarchists and regional autonomists.') },
  nationalists: { name: tx('国民军', 'Nationalists'), color: '#4b5e7a', desc: tx('1936 年政变的将领们，佛朗哥逐渐成为其唯一领袖，得到德国与意大利援助。', 'The generals of the 1936 coup, with Franco emerging as sole leader, helped by Germany and Italy.') },
  francospain: { name: tx('佛朗哥的西班牙', 'Franco’s Spain'), color: '#8b5c44', desc: tx('1939—1975 年佛朗哥的独裁统治。', 'Franco’s dictatorship, 1939–1975.') },
  salazar: { name: tx('葡萄牙"新国家"', 'Portugal’s “New State”'), color: '#4e6e8c', desc: tx('萨拉查与卡埃塔诺的独裁政权（1933—1974）。', 'The dictatorship of Salazar and Caetano (1933–1974).') },
  british: { name: tx('英国', 'Britain'), color: '#2a3f8f', desc: tx('1704 年起占领直布罗陀，18 世纪还三度占有梅诺卡。', 'Held Gibraltar from 1704, and Menorca three times in the 18th century.') },
  andorra: { name: tx('安道尔', 'Andorra'), color: '#6a6aa0', desc: tx('由乌赫尔主教与富瓦伯爵（后为法国元首）共治的山中小国，始于 1278 年。', 'A small mountain state ruled jointly since 1278 by the Bishop of Urgell and the Count of Foix (later France’s head of state).') },
  // Context north of the Pyrenees
  france: { name: tx('比利牛斯以北', 'North of the Pyrenees'), color: '#b8b2a6', kind: 'outside', desc: tx('比利牛斯山以北，不在本图范围内。', 'Beyond the Pyrenees, outside the scope of this map.') },
} satisfies Record<string, Polity>;

export type PolityId = keyof typeof RAW;
export const POLITIES: Record<PolityId, Polity> = RAW;
