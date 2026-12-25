import { tx } from '../../shared/i18n';
import type { GoodId } from './data';

/** Longer read on a good: what it is, and why people of the time wanted it. All claims are historical; no years, like the rest of the UI. */
export interface Story {
  what: string;
  why: string;
}

export const STORIES: Record<GoodId, Story> = {
  juan: {
    what: tx('没有花纹的平纹丝织品，轻、结实、好卷。唐代一匹有固定的宽和长，大约宽一尺八寸、长四丈，所以能一匹一匹地数着用。', 'Plain silk without a pattern: light, strong, easy to roll. A Tang bolt had a fixed size, roughly 55 cm by 12 m, so it could be counted like money.'),
    why: tx('铜钱又重又常常不够用，朝廷就让绢和钱一起流通，百姓交税、官府发军饷都用它。西北驻军的开支要靠一驮一驮的绢运过去，吐鲁番出土的文书里，买马、付账也常按匹算。', 'Copper coins were heavy and often scarce, so the court let silk circulate alongside them; people paid taxes and armies paid soldiers in it. The garrisons of the northwest lived on silk hauled out load by load, and Turfan documents often price horses and debts in bolts.'),
  },
  she: {
    what: tx('雄麝腹部香囊里的分泌物，干了以后是深褐色的小颗粒。产地在青藏高原和它的东缘，一小包就能香很久。', 'A secretion from a pouch on the belly of the male musk deer, dried into dark brown grains. It comes from the Tibetan Plateau and its eastern edge. A tiny packet keeps its scent for ages.'),
    why: tx('它轻、贵、不容易坏，最适合长途贩运。四百年前的粟特商人写回家的信里，就提到从敦煌托人捎去麝香。唐人拿它入药、调墨、熏衣，波斯和大食人把它当成最上等的香料。', 'Light, costly and slow to spoil, it was perfect for long journeys. A letter by a Sogdian merchant four hundred years earlier already mentions musk sent from Dunhuang. The Tang used it in medicine, ink and perfume; Persians and Arabs held it the finest of scents.'),
  },
  jin: {
    what: tx('用染好色的丝线直接织出花纹的厚锦，产在成都一带。织一匹要两个人配合，费工费时。', 'A thick brocade woven from dyed silk threads, made around Chengdu. Weaving a bolt took two people working together, and a great deal of time.'),
    why: tx('唐初有位叫窦师纶的官员在成都监造织物，设计了成对的雉鸡、斗羊、翔凤、游麟，人称「陵阳公样」，流行了上百年。这种左右成对的图案和波斯、粟特的织锦很像，西边的买主一看就喜欢。', 'Early in the Tang an official named Dou Shilun oversaw weaving in Chengdu. His pairs of pheasants, fighting rams, phoenixes and unicorns stayed in fashion for a hundred years. Such mirrored pairs look much like Persian and Sogdian textiles, so western buyers liked them at once.'),
  },
  pao: {
    what: tx('「织成」是按衣服的样子一次织出来的料子，花纹正好落在该在的位置，常常还加金线。做一件袍料很费工夫。', 'A cloth woven to the shape of the garment, so that the pattern falls exactly where it should, often with gold thread. One robe took a great deal of work.'),
    why: tx('它是锦里最讲究的一类，穿在身上就看得出身份。玄宗即位不久，还在宫里烧过一批锦绣珠玉，表示要节俭，可见当时的奢侈风气。粟特的贵族也爱穿锦袍，撒马尔罕的壁画上，各国使者的袍子满是花纹。这么贵的东西，带着上路自然招眼。', 'The finest brocade of all: wearing it showed your rank. Early in his reign Emperor Xuanzong burned a heap of brocades and jewels at the palace to preach thrift, which shows how lavish the times were. Sogdian nobles loved such robes too: in the Samarkand murals the envoys’ robes are covered in patterns. Something this costly is bound to be noticed on the road.'),
  },
  jiao: {
    what: tx('一种藤本植物的果实，长在天竺的湿热地方，晒干后又黑又皱。唐人知道它出自摩伽陀国，还记下了它的梵文名字的读音。', 'The fruit of a climbing plant from the hot, wet parts of India, black and wrinkled when dried. The Tang knew it came from Magadha and even wrote down the sound of its Sanskrit name.'),
    why: tx('唐人笔记里说，做「胡盘肉食」都要用它，胡食正是长安的时髦。医书也把它当成温中去寒的药。几十年后，宰相元载被抄家，家里搜出胡椒八百石，成了贪官的著名笑话。', 'A Tang writer says every “foreign-style meat dish” needed it, and foreign food was the fashion in Chang’an. Medical books used it to warm the body. A few decades later, when the minister Yuan Zai was arrested, 800 piculs of pepper were found in his house, and he became a byword for greed.'),
  },
  boli: {
    what: tx('西方的玻璃用沙子和草木灰烧成，透亮、耐冷热。萨珊的工匠喜欢在厚玻璃碗上磨出一圈圈圆形的小面，像蜂窝一样。', 'Western glass was made from sand and plant ash: clear, and resistant to heat and cold. Sasanian craftsmen liked to grind rows of round facets into thick bowls, like a honeycomb.'),
    why: tx('中原自己也会做玻璃，但多半含铅，又脆又不耐热，做不出这样的杯碗。西来的玻璃器在长安是稀罕物，贵族拿来喝葡萄酒，寺院拿来供佛。西安的唐代窖藏里就出过这样的玻璃杯。', 'China made glass too, but mostly with lead, which was brittle and cracked with heat. Western glass was a rarity in Chang’an: nobles drank wine from it, and monasteries placed it before the Buddha. Such glasses have been found in a Tang hoard in Xi’an.'),
  },
  yin: {
    what: tx('粟特和波斯的工匠把银片敲打成杯盘，再錾出花纹、鎏上金。最好认的是带环形把手的小杯，把手上常压着一个胡人头像。', 'Sogdian and Persian smiths hammered silver sheet into cups and plates, chased patterns into them and gilded them. Easiest to recognise are small cups with a ring handle, often topped with a foreigner’s head.'),
    why: tx('唐以前中原很少用银做饭桌上的器皿，是胡商把这种风气带进了长安。后来长安的工匠也学着做，西安何家村的窖藏里，一次就挖出两百多件金银器，胡风和唐风混在一起。', 'Before the Tang, silver was rarely used at table in China; foreign merchants brought the habit to Chang’an. Later its own smiths took it up. One hoard, at Hejiacun in Xi’an, held over two hundred pieces of gold and silver, foreign and Tang styles side by side.'),
  },
  sese: {
    what: tx('一种深蓝色的宝石。它到底是青金石、蓝宝石还是别的石头，今天的学者还在争论，唐人只记下石国东南的大山里出产瑟瑟。', 'A deep blue stone. Whether it was lapis lazuli, sapphire or something else is still debated. The Tang noted only that it came from great mountains southeast of Chach.'),
    why: tx('中原少见这样浓的蓝色，贵妇拿它做首饰，豪门拿它装点车马和屋子。唐将高仙芝攻破石国时，史书特意记他抢走了瑟瑟十几斛。', 'So deep a blue was rare in China. Ladies wore it as jewellery, and the rich decorated carriages and rooms with it. When the general Gao Xianzhi took Chach, the histories made a point of noting that he carried off more than ten measures of sese.'),
  },
  yu: {
    what: tx('昆仑山里的玉被洪水冲下来，落进于阗城外的河里。秋天水退了，人们下河去摸，白玉和墨玉各有一条有名的河。', 'Jade from the Kunlun Mountains is washed down by floods into the rivers outside Khotan. When the water falls in autumn, people wade in and feel for it. White jade and black jade each have their own famous river.'),
    why: tx('中原人爱玉几千年，于阗玉最温润。唐代的规矩是三品以上的大官才能系玉带，所以一块好玉从来不愁卖。往西走，粟特和波斯人也用它做带饰和印章。', 'The Chinese had loved jade for thousands of years, and Khotan’s was the smoothest. Under the Tang only officials of the third rank and above could wear a jade belt, so a good piece always found a buyer. In the west, Sogdians and Persians used it for belts and seals.'),
  },
  nao: {
    what: tx('一种白色的盐状矿物，结在火山口和地下煤火的裂缝旁边。龟兹北面的山里就有，传说那座山夜里会发光。', 'A white, salt-like mineral that forms by cracks around volcanoes and underground coal fires. It occurs in the mountains north of Kucha; one of them was said to glow at night.'),
    why: tx('金银匠焊接时撒上一点，能除掉金属表面的锈，焊得更牢。医生拿它消积块，炼丹的道士也离不开它。它怕潮，受了潮就化，所以要装在密封的罐子里赶路。', 'A pinch of it cleans the metal and makes a stronger joint when gold- and silversmiths solder. Doctors used it to dissolve lumps, and alchemists could not do without it. Damp makes it melt, so it travels in sealed jars.'),
  },
  ci: {
    what: tx('河北邢窑烧的白瓷，胎薄，釉色白净，敲起来声音清脆。当时南方的越窑青瓷像玉，北方的邢窑白瓷像银、像雪。', 'White ware from the Xing kilns in Hebei, with thin walls, a clean white glaze and a clear ring. People said the green ware of Yue in the south was like jade, and the white ware of Xing like silver, like snow.'),
    why: tx('唐人说内丘的白瓷碗「天下无贵贱通用之」，宫里的大盈库也收着刻了记号的精品。它远销海外，在今天伊拉克的古城和印尼海底的沉船里都找到过。走陆路运瓷器，最怕的是骆驼摔跤。', 'A Tang writer says that white bowls from Neiqiu were used “by rich and poor everywhere under heaven”, while the palace treasury kept fine marked pieces. They travelled far: they have been found in an ancient city in Iraq and in a shipwreck off Indonesia. On land the great danger is a stumbling camel.'),
  },
  jing: {
    what: tx('抄在染黄麻纸上的佛经，一卷卷裱好，染纸的药汁能防虫。讲究的卷子由专门的写经生抄写，抄完还要校对几遍。', 'Buddhist sutras copied on yellow-dyed hemp paper and mounted as scrolls; the dye keeps insects away. The best were written by professional copyists and proofread several times.'),
    why: tx('佛教徒相信，抄一部经、请一部经都是积功德。长安是译经的中心，玄奘带回来的经书就在这里译成汉文，新译本传得很远。长安宫廷抄写的经卷，后来在敦煌藏经洞里也找到了一些。', 'Buddhists believed that copying or acquiring a sutra earned merit. Chang’an was the centre of translation, where the books Xuanzang brought home were put into Chinese, and new versions travelled far. Some scrolls copied at the Chang’an court were later found in the Library Cave at Dunhuang.'),
  },
  ma: {
    what: tx('拔汗那在今天的费尔干纳盆地，就是汉朝人说的大宛。那里的马腿长、头小、跑得快，跟中原常见的矮壮马很不一样。', 'Ferghana, in today’s Fergana Valley, is what the Han called Dayuan. Its horses had long legs, small heads and great speed, quite unlike the short, sturdy horses common in China.'),
    why: tx('汉武帝为了大宛的「汗血马」打过一场远征，从此这种马成了传说。唐朝和拔汗那交好，还嫁过一位公主过去。书上记着大宛献过六匹汗血马，玄宗亲自给它们改了名字。长安贵族打马球、出游，都以骑西域马为荣。', 'Emperor Wu of Han fought a distant war for the “blood-sweating horses” of Dayuan, and they became legend. The Tang was friendly with Ferghana and even married a princess there. The books record a gift of six such horses, renamed by Emperor Xuanzong himself. Nobles in Chang’an were proud to ride western horses for polo and outings.'),
  },
  di: {
    what: tx('拂菻是唐人对东罗马的叫法。金币正面是皇帝像，背面是带十字架的神像。流到东方的，很多是中亚人照着压的薄片仿制品。', 'Fulin was the Tang name for the Eastern Roman Empire. The coins show the emperor on the front and a figure with a cross on the back. Many that reached the east were thin copies pressed in Central Asia.'),
    why: tx('在长安它很少当钱花，更像一件带异国味道的宝贝。宁夏固原的粟特人史氏家族墓里，每座墓往往只放一枚，放在死者口中或头边。有的金币上打了孔，说明曾被缝在衣服上或挂起来。', 'In Chang’an it was less money than an exotic treasure. In the tombs of the Sogdian Shi family at Guyuan in Ningxia there is often just one, placed in the mouth or by the head. Some have holes, showing they were once sewn on clothes or hung up.'),
  },
  gong: {
    what: tx('康国就是撒马尔罕。史书记下的贡品有锁子铠、水精杯、玛瑙瓶、鸵鸟蛋，还有会跳胡旋舞的舞女。', 'The country of Kang is Samarkand. Recorded tribute includes chain mail, crystal cups, agate bottles, ostrich eggs, and dancers of the Sogdian whirl.'),
    why: tx('更早的时候，康国献过金桃和银桃，皇帝让人种在宫苑里。对小国来说，进贡是在大食的压力下向唐朝求援，也是做买卖的门路，因为贡使能得到丰厚的回赐，随行的商人也跟着沾光。', 'In earlier times Kang sent golden and silver peaches, which the emperor had planted in the palace gardens. For a small country, tribute was a plea for help against the Arabs and also good business: envoys received rich gifts in return, and the merchants with them shared the benefit.'),
  },
};
