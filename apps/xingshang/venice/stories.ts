import { tx } from '../../../shared/i18n';
import type { Story } from '../stories';
import type { GoodId, PortId, Post } from './data';

/** Longer read on each good of level 2. */
export const STORIES: Record<GoodId, Story> = {
  cloth: {
    what: tx('羊毛织成的厚呢料，织好以后还要缩水、起绒、染色。好呢子来自佛兰德斯、英格兰和佛罗伦萨，威尼斯自己也织。', 'Thick woollen cloth, shrunk, brushed and dyed after weaving. The best came from Flanders, England and Florence, and Venice wove its own.'),
    why: tx('它是西方拿得出手的大宗货。埃及和叙利亚本来有发达的织布业，这时候已经衰落，城里人改买欧洲呢料做冬衣和官服。威尼斯的船去亚历山大港，舱里常常就是一包包的呢子，回来时换成胡椒。', 'The west’s great export. Egypt and Syria once had flourishing weavers, but by now these had declined, and townspeople bought European cloth for winter clothes and robes of office. A Venetian ship bound for Alexandria often carried bale upon bale of it, and came home with pepper.'),
  },
  copper: {
    what: tx('中欧的矿山炼出粗铜，翻过阿尔卑斯山运到威尼斯，在这里精炼，铸成面包一样的圆饼或者细条。', 'Raw copper from the mines of Central Europe crossed the Alps to Venice, where it was refined and cast into round loaves or thin bars.'),
    why: tx('埃及几乎不产铜，铸铜钱、打铜盘、做熬糖的大锅都要靠进口。一部分铜还会继续往东，转卖到印度。在亚历山大港，商人可以直接拿铜换香料，省下了宝贵的金币。', 'Egypt had almost no copper of its own and imported it for coins, trays and sugar kettles. Some went on east to India. In Alexandria merchants could trade copper straight for spices, and save their precious gold.'),
  },
  wine: {
    what: tx('用晒得半干的葡萄酿的甜酒，又浓又甜，欧洲人叫它玛尔维萨。名字来自希腊的港口莫奈姆瓦夏，这时候主要产在克里特。', 'A strong sweet wine made from half-dried grapes, called malvasia. The name comes from the Greek port of Monemvasia, but by now most of it was made on Crete.'),
    why: tx('普通的酒在船上晃几个月就酸了，这种酒糖分高，经得起远航。它一路卖到君士坦丁堡、佛兰德斯和英格兰，是有钱人宴席上的酒。克里特的地主为了它，把大片粮田改成了葡萄园。', 'Ordinary wine turned sour after months at sea; this one had enough sugar to last. It sold in Constantinople, Flanders and England, a wine for rich men’s tables. For its sake Cretan landowners turned grain fields into vineyards.'),
  },
  cheese: {
    what: tx('克里特山上的羊奶做的硬奶酪，用盐腌过，装船放上几个月也不坏。', 'A hard cheese from the goats and sheep of the Cretan mountains, salted so that it kept for months aboard ship.'),
    why: tx('它便宜、顶饿，水手吃，城里人也吃。威尼斯商人把它卖到君士坦丁堡，前后有几百年。坎迪亚的犹太人还专门做合乎教规的奶酪，卖给别处的犹太社区。雅各布小时候大概就吃这个。', 'Cheap and filling, it fed sailors and townspeople alike. Venetians sold it in Constantinople for centuries. Jews in Candia also made kosher cheese for communities elsewhere; Jacob probably grew up on it.'),
  },
  pepper: {
    what: tx('印度西南海岸的藤上结的小果子，晒干后变黑。它先坐船过印度洋到红海，再换骆驼和尼罗河的船，最后到亚历山大港。', 'Small fruits of a vine from India’s southwest coast, black when dried. They crossed the Indian Ocean to the Red Sea, went on by camel and Nile boat, and ended up in Alexandria.'),
    why: tx('欧洲人做菜、入药、待客都少不了它，它又轻又耐放，几乎能当钱用。每转一次手就加一次价，埃及苏丹还一度规定只能向他买。德意志商人守在里亚尔托桥边，等船一到就把它运过阿尔卑斯山。', 'Europeans needed it for cooking, medicine and showing off to guests. Light and long-lasting, it was almost money. Each change of hands raised the price, and for a time the sultan of Egypt let no one else sell it. German merchants waited at the Rialto to carry it over the Alps as soon as the ships came in.'),
  },
  incense: {
    what: tx('乳香树的树脂。在树皮上割一刀，流出乳白的汁，干了就成一颗颗半透明的「眼泪」。产地在阿拉伯半岛南部和非洲之角。', 'The resin of the frankincense tree. Cut the bark and a milky sap runs out, drying into half-clear “tears”. It comes from southern Arabia and the Horn of Africa.'),
    why: tx('教堂做弥撒要烧它，《圣经》里东方三博士送给耶稣的礼物就有乳香。医生也拿它治伤口和胃病。产地远、教堂多，买主一年到头都有。', 'Churches burned it at Mass, and in the Bible it is one of the gifts of the three wise men. Doctors used it for wounds and stomach pains. With a distant source and many churches, it had buyers all year round.'),
  },
  silk: {
    what: tx('还没染、没织的丝线，一束束捆好。这时候最抢手的来自里海南岸，由波斯商队运到小亚细亚的布尔萨和君士坦丁堡。', 'Silk thread, neither dyed nor woven, tied in bundles. The most wanted came from the south shore of the Caspian, brought by Persian caravans to Bursa and Constantinople.'),
    why: tx('意大利自己也养蚕，但不够用。早些年卢卡的丝织工匠因为内乱搬到威尼斯，把手艺也带了来，织机一多，就更缺生丝。君士坦丁堡易主以后，这条路没有断，只是换了收税的人。', 'Italy raised silkworms too, but not enough. Earlier, silk weavers from Lucca had fled civil strife to Venice and brought their craft; more looms meant more hunger for thread. When Constantinople changed hands the route went on, with a new man collecting the tax.'),
  },
  fur: {
    what: tx('最常见的是北方灰松鼠的皮，背灰肚白，一件袍子的里子要用上百张。最贵的是紫貂。皮子从罗斯的森林运到黑海边，再上船。', 'Mostly the skins of northern grey squirrels, grey on the back and white on the belly, over a hundred to line one robe. The costliest was sable. They came from the forests of Rus to the Black Sea, then by ship.'),
    why: tx('石头房子冬天很冷，毛皮里子又暖又体面。欧洲许多城市专门立法，规定什么身份的人能穿什么皮。埃及的高官也爱穿貂皮，威尼斯使节常拿它送礼。', 'Stone houses are cold in winter, and a fur lining was warm and dignified. Many European cities had laws on who could wear which fur. High officials in Egypt loved sable too, and Venetian envoys often gave it as a present.'),
  },
  gold: {
    what: tx('西非河流里淘出来的细金粒。骆驼商队带着盐和布南下，穿过撒哈拉，再带着金砂回到突尼斯这样的港口。', 'Fine grains of gold washed from the rivers of West Africa. Camel caravans carried salt and cloth south across the Sahara and came back with gold dust to ports like Tunis.'),
    why: tx('欧洲自己的金矿很少，铸金币主要靠非洲的金子。威尼斯的杜卡特成色几百年不变，从伦敦到开罗都有人收，铸币厂要不停地买金。葡萄牙人沿着西非海岸往南走，最初也是想绕开沙漠，直接找到黄金。', 'Europe had few gold mines and relied on African gold for its coins. The Venetian ducat kept its purity for centuries and was accepted from London to Cairo, so the mint always needed gold. The Portuguese first sailed down West Africa partly to get round the desert and find it at the source.'),
  },
  leather: {
    what: tx('北非牧民养的牛羊多，皮子有的生着卖，有的用树皮和石榴皮鞣软、染红再卖。', 'North African herders kept many cattle and sheep. Some hides were sold raw, others tanned with bark and pomegranate skin, dyed red and sold on.'),
    why: tx('鞋、马鞍、水袋、书的封面都要用皮。意大利城市的鞣皮作坊本地收不够皮子，就从突尼斯整船地买。北非的细软山羊皮特别适合包书，后来印书多了，更是供不应求。', 'Shoes, saddles, water bags and book covers all needed leather. Italian tanneries could not get enough hides nearby and bought them from Tunis by the shipload. Fine North African goatskin was ideal for bindings, and once books were printed, demand outran supply.'),
  },
  glass: {
    what: tx('穆拉诺岛烧的无色玻璃，亮得像天然水晶，所以叫「水晶玻璃」。匠人用挑过的石英和提纯过的草木灰，把杂色去掉。', 'Colourless glass from the island of Murano, as bright as rock crystal and so called “cristallo”. The craftsmen used selected quartz and purified plant ash to remove every tint.'),
    why: tx('以前的玻璃总带点绿或黄。穆拉诺的安杰洛·巴罗维耶把它做得几乎透明，别处一时学不会，各国宫廷都想要。威尼斯把玻璃窑都集中在这座小岛上，既防火灾，也方便看住手艺。', 'Earlier glass always had a touch of green or yellow. Angelo Barovier of Murano made it almost clear; others could not copy it at first, and every court wanted some. Venice kept its glass furnaces on this one island, both to prevent fires and to keep an eye on the craft.'),
  },
  icon: {
    what: tx('画在木板上的圣像，底子贴金，用蛋彩一层层画成。坎迪亚的画师既会希腊式的老画法，也会意大利人喜欢的新样子。', 'Holy images on wood, with a gold ground and layer upon layer of egg tempera. Painters in Candia mastered both the old Greek manner and the newer style the Italians liked.'),
    why: tx('希腊人在家里和教堂供奉它，拉丁人也爱买圣母像。坎迪亚后来有上百位画师，世纪末有一份合同，三位画师要在四十多天里交出七百幅圣母像，大多画成拉丁样式，多半是卖到西边去的。', 'Greeks kept them at home and in church, and Latins liked to buy Madonnas. Candia later had over a hundred painters. A contract from the end of the century has three of them deliver seven hundred Madonnas in some forty days, mostly in the Latin style and probably for sale in the west.'),
  },
  porcelain: {
    what: tx('中国烧的瓷器，白胎上常画着蓝花，薄而硬，敲着有清脆的声音。它们坐船过印度洋，到红海再转到埃及。', 'Porcelain from China, white and often painted in blue, thin, hard and ringing when tapped. It crossed the Indian Ocean to the Red Sea and on to Egypt.'),
    why: tx('欧洲人还不会烧瓷，连它是什么做的都说不清，有人猜是贝壳磨的粉。流到地中海西边的很少，多半是礼物：马穆鲁克苏丹给威尼斯总督送礼，单子上就有瓷器。得到一件的人，会摆出来给客人看。', 'Europeans could not make porcelain and did not even know what it was; some guessed powdered shells. Little reached the western Mediterranean, mostly as gifts: porcelain is on the lists of presents from the Mamluk sultans to the doges of Venice. Whoever owned a piece put it on show.'),
  },
  book: {
    what: tx('抄在羊皮或纸上的古希腊文书，有柏拉图、索福克勒斯，也有地理和历史。有些只剩一两个抄本。', 'Ancient Greek works copied on parchment or paper: Plato, Sophocles, geography and history. Some survived in only one or two copies.'),
    why: tx('意大利的学者正迷上古希腊，许多书西边从没见过。三十来年前，有位叫奥里斯帕的西西里人从君士坦丁堡带回威尼斯两百多卷。城破以后书散得更快，枢机主教贝萨里翁到处托人收买，后来把藏书都送给了威尼斯。', 'Scholars in Italy had fallen in love with ancient Greece, and many of its books had never been seen in the west. Some thirty years earlier the Sicilian Aurispa had brought over two hundred volumes from Constantinople to Venice. After the city fell, books scattered faster. Cardinal Bessarion had them bought up everywhere, and later gave his library to Venice.'),
  },
  feather: {
    what: tx('撒哈拉以南的鸵鸟身上又长又软的羽毛，白色最贵。骆驼商队把它捆成把，和金砂一起运到突尼斯。', 'Long soft plumes of the ostriches south of the Sahara, white the dearest. Camel caravans tied them in bundles and brought them to Tunis along with gold dust.'),
    why: tx('欧洲的骑士早就把它插在头盔上，比武、出巡都要显眼。威尼斯的作坊会把白羽毛染成各种颜色，染好的能卖到原来的好几倍，有些还卖回了东边。', 'European knights had long worn them on their helmets, to stand out at tournaments and parades. Workshops in Venice dyed white plumes in every colour and sold them for several times the price, some of them back to the east.'),
  },
  arms: {
    what: tx('米兰和布雷西亚的作坊打的胸甲、头盔、剑和弩，装在钉死的木箱里，货单上往往写成别的铁器。', 'Breastplates, helmets, swords and crossbows from Milan and Brescia, in nailed chests, often listed in the papers as other ironware.'),
    why: tx('意大利北部的盔甲全欧洲有名，布雷西亚这时候归威尼斯管。教皇一再禁止把兵器、铁和木料卖给穆斯林，犯禁的要逐出教会，可是开罗和突尼斯的买主肯出高价，总有商人冒险，事后再花钱求赦免。', 'North Italian armour was famous all over Europe, and Brescia belonged to Venice. Popes kept forbidding the sale of arms, iron and timber to Muslims on pain of excommunication, but buyers in Cairo and Tunis paid well. Some merchants always took the risk, and paid for a pardon later.'),
  },
  alum: {
    what: tx('一种白色的矿石，要烧、要泡、要熬，最后结成透明的硬块。最好的产在小亚细亚的福西亚。', 'A white mineral that must be roasted, soaked and boiled until it forms clear, hard lumps. The best came from Phocaea in Asia Minor.'),
    why: tx('布不用明矾处理，颜色一洗就掉，所以织呢子的城市都离不开它。福西亚的矿从前由热那亚人经营，后来落到苏丹手里，价钱就上去了。教皇在罗马附近找到新矿以后，更禁止信徒买土耳其的，偷运进来的反而更值钱。', 'Without alum, dye washes straight out of cloth, so every weaving city needed it. The mines at Phocaea were run by the Genoese until they fell to the sultan and prices rose. After new mines were found near Rome, the Pope forbade buying Turkish alum, and what was smuggled in was worth all the more.'),
  },
  ladanum: {
    what: tx('岩蔷薇叶子上渗出的黑褐色香树脂。克里特人趁大热天，用带长皮条的耙子在灌木上来回拖，再把黏在皮条上的树脂刮下来。更老的办法是从山羊胡子上梳。', 'A dark brown resin that seeps from the leaves of the rockrose. In the hottest season Cretans dragged rakes with long leather straps over the bushes and scraped the resin off the straps. An older way was to comb it out of goats’ beards.'),
    why: tx('它是做香料和药膏的底子。那时候的人相信瘟疫藏在臭气里，有钱人随身带一颗香丸，时不时闻一闻，里面常有劳丹脂。每闹一次疫病，买的人就多一批。它其实防不了瘟疫。', 'It was a base for perfumes and ointments. People believed plague lived in bad air, and the rich carried a scented ball to sniff, often made with labdanum. Every outbreak brought new buyers. In truth it did nothing against plague.'),
  },
  gems: {
    what: tx('波斯湾和锡兰采来的珍珠，还有锡兰的蓝宝石、缅甸的红宝石。穿孔的珠子串成一挂，宝石多半还没磨。', 'Pearls from the Persian Gulf and Ceylon, Ceylon sapphires and Burmese rubies. Drilled pearls hung on strings; most stones were still uncut.'),
    why: tx('它们和胡椒走同一条路，过印度洋、红海，到亚历山大港，一小袋就抵得上半船货。威尼斯是欧洲的珠宝市场，里亚尔托桥边的匠人把宝石磨好镶好，卖给各国宫廷。城里有限制妇女戴珍珠的法令，正说明戴的人有多少。', 'They took the same road as pepper, over the Indian Ocean and Red Sea to Alexandria, and one small bag was worth half a shipload. Venice was Europe’s jewel market, where craftsmen by the Rialto cut and set stones for every court. That the city had laws limiting women’s pearls shows how many wore them.'),
  },
  horse: {
    what: tx('北非的柏柏尔马，个头不大，跑得快，耐得住渴。装船时用吊带兜住肚子，免得站不稳摔断腿。', 'Barb horses of North Africa: not large, but fast and able to bear thirst. At sea they hung in slings under the belly so they would not fall and break a leg.'),
    why: tx('意大利的王公爱养快马，城里过节要赛马，赢了是全家的体面。曼托瓦的贡扎加家族以养马出名，后来还专门派人去突尼斯挑马。好马有价无市，活着送到就不愁卖。', 'Italian princes loved fast horses. Cities held races on feast days, and winning brought honour to the whole family. The Gonzaga of Mantua were famous breeders, and later sent people to Tunis to choose horses. A good one was hard to find at any price: get it there alive and it was as good as sold.'),
  },
};

/** Longer read on each port: the city, and what drew traders there. */
const PORT_STORIES: Record<PortId, Story> = {
  V: {
    what: tx('建在潟湖上的城，房子底下是一根根打进淤泥的木桩，街道就是水道。城里大约有十万人，是当时欧洲数得上的大城，由贵族推选的总督和议会治理。城东的国营船厂能同时造好多条船，但丁写地狱时，就拿那里熬沥青的大锅打比方。', 'A city on a lagoon, standing on wooden piles driven into the mud, with water for streets. About a hundred thousand people lived here, making it one of the great cities of Europe, ruled by a doge and councils chosen by the nobles. The state shipyard in the east could build many ships at once; Dante compared a part of Hell to its boiling pitch.'),
    why: tx('它自己不种粮、不产香料，靠的是转手。东方的胡椒和生丝在里亚尔托桥边卸货、讲价，德意志商人有专门的商馆，把货运过阿尔卑斯山，再把铜和银带来。国家还组织船队、派驻领事，替商人撑腰。', 'It grew no grain and had no spices; it lived on passing goods along. Pepper and raw silk from the east were unloaded and bargained over by the Rialto. German merchants had their own trading house, took goods over the Alps and brought back copper and silver. The state organised convoys and sent out consuls to back its merchants.'),
  },
  C: {
    what: tx('克里特岛的首府，今天叫伊拉克利翁。城名来自阿拉伯语的「壕沟」，后来欧洲人干脆用它称呼整座岛。威尼斯在这里派了一位公爵，海港和船坞都照着母城的样子修。城里希腊人最多，也有威尼斯移民和一片犹太区。', 'The capital of Crete, now called Heraklion. Its name comes from the Arabic for “moat”, and later Europeans used it for the whole island. Venice sent a duke to rule here, and harbour and shipyards were built after those at home. Most people were Greek, with Venetian settlers and a Jewish quarter.'),
    why: tx('它正好在威尼斯去埃及和去君士坦丁堡的半路上，船都要停下来加水、修补、等风。岛上的甜酒、奶酪和粮食也是好货。威尼斯人统治并不轻松，岛民反抗过许多次，有一回连当地的威尼斯移民也因为加税跟着造反。', 'It lies halfway from Venice to Egypt and to Constantinople, and ships stopped for water, repairs and wind. The island’s sweet wine, cheese and grain were good cargo too. Venetian rule was not easy: Cretans rebelled many times, and once even the Venetian settlers rose with them over a new tax.'),
  },
  A: {
    what: tx('亚历山大大帝建的古城，尼罗河的水经运河引到这里。古代的大灯塔已经在地震里塌了，再过些年，苏丹会在它的废墟上修一座堡垒。城市比古时候小了很多，但码头依旧热闹，归开罗的马穆鲁克苏丹管。', 'The ancient city of Alexander the Great, watered by a canal from the Nile. Its great lighthouse had fallen in earthquakes, and in a few years a sultan would build a fortress on the ruins. The city was much smaller than in ancient times, but its quays were still busy, under the Mamluk sultan in Cairo.'),
    why: tx('印度的胡椒和阿拉伯的乳香过红海、下尼罗河，最后都在这里装上欧洲人的船。威尼斯人在城里有两座商馆，楼下存货，楼上住人，还有自己的领事。海关就在海门边上，税官天天和商人打交道，苏丹的库房每年也要卖给他们一批胡椒。', 'Indian pepper and Arabian frankincense came over the Red Sea and down the Nile, and here they were loaded onto European ships. The Venetians had two trading houses, with stores below and rooms above, and their own consul. The customs house stood by the sea gate, and the sultan’s stores also sold them a lot of pepper every year.'),
  },
  K: {
    what: tx('东罗马帝国的千年都城，三面有水，一面是厚厚的城墙。鼎盛时住过几十万人，现在只剩四五万，城墙里头空出大片菜园和果园。圣索菲亚大教堂的圆顶还在，帝国却只剩下这座城和附近一点土地。', 'The thousand-year capital of the Eastern Roman Empire, with water on three sides and a mighty wall on the fourth. Hundreds of thousands once lived here; now only forty or fifty thousand remain, with fields and orchards inside the walls. The dome of Hagia Sophia still stands, but the empire is little more than this city.'),
    why: tx('它守着黑海的出口，罗斯的毛皮、波斯的生丝都从这里过。威尼斯人在金角湾边有自己的街区、码头和教堂，由一位长官管理。对岸的加拉塔是老对手热那亚人的地盘，两家抢了几百年生意。', 'It guards the way out of the Black Sea, and furs from Rus and silk from Persia pass through. The Venetians have their own quarter, quay and churches on the Golden Horn, under a governor. Across the water in Galata sit their old rivals, the Genoese; the two have fought over trade for centuries.'),
  },
  T: {
    what: tx('哈夫斯王朝的都城，隔着一片浅湖和大海相望，旁边就是古迦太基的废墟。城里的宰图纳清真寺是北非有名的学问中心，写《历史绪论》的伊本·赫勒敦就生在这座城。从西班牙逃来的安达卢西亚人，也带来了手艺和学问。', 'The capital of the Hafsids, across a shallow lake from the sea, beside the ruins of ancient Carthage. Its Zaytuna Mosque was a famous seat of learning in North Africa, and Ibn Khaldun, author of the Muqaddimah, was born here. Andalusians who had fled Spain brought their crafts and learning.'),
    why: tx('它在地中海正中间，又是撒哈拉商路的一个终点，南边来的金砂、皮革在这里换欧洲的呢绒和铜。意大利和加泰罗尼亚的商人各有商馆，住在里面，照自己的规矩过日子。突尼斯的君主和他们订约收税，两边都有赚头。', 'It lies in the middle of the Mediterranean and at the end of a Saharan trade road: gold dust and leather from the south are exchanged for European cloth and copper. Italian and Catalan merchants have their own trading houses and live by their own rules. The rulers of Tunis sign treaties with them and take taxes, and both sides gain.'),
  },
};

/** The trip the city falls: whoever is still in port sees this. */
const FALLING: Story = {
  what: tx('东罗马帝国的千年都城，昨天还是皇帝的，今天已经换了主人。城墙被巨炮轰开，士兵在城里抢掠，圣索菲亚大教堂里挤满了避难的人。皇帝君士坦丁十一世战死在城头，连尸首都没人说得清在哪里。', 'The thousand-year capital of the Eastern Roman Empire belonged to the emperor yesterday and has a new master today. Cannon have broken the walls, soldiers are plundering, and Hagia Sophia is packed with people seeking refuge. Emperor Constantine XI died on the walls, and no one can say where his body lies.'),
  why: tx('现在没人来这里做生意，只求走得掉。守城时威尼斯人和热那亚人都出了力，港口用一条大铁链拦着，苏丹却把战船从陆地上拖进了金角湾。城一破，还能开的船都抢着往外冲。', 'No one comes to trade now, only to get away. Venetians and Genoese both helped defend the city. A great chain closed the harbour, but the sultan had his ships dragged overland into the Golden Horn. Once the city fell, every ship that could still sail made for the open sea.'),
};

const FALLEN: Story = {
  what: tx('城墙上的缺口还没补完，圣索菲亚大教堂已经改成清真寺。城破后遭了三天劫掠，许多人被掳走或逃走。年轻的苏丹把它定为新都城，召回逃散的居民，又从各地迁来土耳其人、希腊人、亚美尼亚人和犹太人，要把空城重新填满。', 'The breaches in the walls aren’t yet mended, and Hagia Sophia is already a mosque. The city was plundered for three days, and many were carried off or fled. The young sultan has made it his capital. He calls the people back, and brings in Turks, Greeks, Armenians and Jews to fill the empty city again.'),
  why: tx('苏丹想要一座活的都城，离不开买卖。他动手修大市场，也答应威尼斯人回来做生意、派驻长官，只是要照章纳税。黑海的毛皮和波斯的生丝仍然从这里过，不过海峡的钥匙，现在握在他手里。', 'The sultan wants a living capital, and that needs trade. He is building a great bazaar, and has let the Venetians return and keep a governor, as long as they pay taxes. Furs from the Black Sea and silk from Persia still pass through, but the key to the strait is now in his hand.'),
};

/** While Venice and the sultan are at war. */
const AT_WAR: Story = {
  what: tx('苏丹的都城一年比一年热闹。大市场开了张，各地迁来的人住满了空街，城墙一角还修起了一座七塔堡，用来看守国库。只是金角湾边威尼斯人的街区冷清了，铺面都上了锁。', 'The sultan’s capital grows livelier every year. The great bazaar is open, people from all over fill the empty streets, and in a corner of the walls stands the Fortress of the Seven Towers, guarding the treasury. Only the Venetian quarter on the Golden Horn is quiet, its shops locked up.'),
  why: tx('两国在打仗，威尼斯人的旗子进不了港。热那亚人的加拉塔早已归了苏丹，佛罗伦萨人倒趁机来抢生意。生丝和毛皮还在这里堆着，敢来的人少，卖价和风险都高。', 'The two states are at war, and no Venetian flag may enter. Genoese Galata has long been the sultan’s, and the Florentines are moving in on the trade. Silk and furs still pile up here. Few dare to come, so prices and risks are both high.'),
};

/** The city on the Bosporus reads differently once it has fallen. */
export const portStory = (p: PortId, trip: number): Story => (p !== 'K' || trip < 6 ? PORT_STORIES[p] : trip === 6 ? FALLING : trip >= 14 && trip <= 18 ? AT_WAR : FALLEN);
export const PORT_HEADS: [string, string] = [tx('这座城', 'The city'), tx('为什么来这里', 'Why come here')];

/** Longer read on each post: the job, and how it was done at the time. */
export const POST_STORIES: Record<Post, Story> = {
  nav: {
    what: tx('认路的人。晴天沿着海岸走，靠一个个山头、塔楼和海角辨认位置；看不见岸的时候，就靠罗盘和航行手册，算走了多远、偏了多少。', 'The one who knows the way. In fair weather you follow the coast by its hills, towers and capes; out of sight of land, you reckon distance and drift with a compass and a book of sailing directions.'),
    why: tx('那时没有办法在海上测出准确的位置，熟悉一段海岸，只能靠一趟趟地跑。有个叫罗得岛的米凯莱的水手，从划桨的干起，一路升到船队里平民能当的最高职位，还留下一本手稿，里面抄满了航路和算术题。进威尼斯港时，外面回来的大船还得请本地领港人带路。', 'No one could measure an exact position at sea, and the only way to know a coast was to sail it again and again. A sailor called Michael of Rhodes started at the oar, rose to the highest rank a commoner could hold in the fleet, and left a manuscript full of routes and arithmetic. Even so, large ships entering Venice had to take a local pilot.'),
  },
  bos: {
    what: tx('带着水手干活的人，管帆、缆绳、锚和桅杆。起锚、收帆、排水，都听这个人的号令。', 'The one who leads the sailors at their work: sails, ropes, anchors and masts. Raising anchor, taking in sail and pumping all follow the Bosun’s orders.'),
    why: tx('圆帆船的帆又大又重，风暴来时收慢了一步，桅杆就可能折断。船长懂生意，未必懂绳子，船能不能熬过一夜大风，多半看水手长喊得及不及时、大家听不听。当时的水手长大多是从普通水手一步步熬出来的。', 'A round ship’s sail was large and heavy, and a moment too late in a storm could cost the mast. A captain knew trade but not always ropes; whether the ship lived through the night depended on how soon the Bosun shouted and how well the men obeyed. Most had worked their way up from common sailor.'),
  },
  gun: {
    what: tx('管船上弩手的人。弩装填慢，但射得准、力道大，站在高高的船舷后面往下射，小船很难靠近。', 'The one in charge of the crossbowmen. A crossbow is slow to load but accurate and strong. From behind a high ship’s side, small boats find it hard to come near.'),
    why: tx('威尼斯要求出海的商船按大小带够弩手和武器。城里和岛上设有靶场，市民常去比赛射弩。穷贵族家的年轻人也能领一份名额，上船当弩手，一边挣钱，一边学做生意。这时候船上已经有了小炮，但弩还没有退场。', 'Venice required merchant ships to carry crossbowmen and weapons according to size. The city and its islands had shooting ranges, and citizens often held matches. Young men of poor noble families could get a place aboard as bowmen, earning money and learning trade. Ships already had small guns, but the crossbow was still in use.'),
  },
  scr: {
    what: tx('管账、写文书的人。谁的货、几包、什么记号、运费多少，都要记进船上的登记簿，到港后拿它和海关、货主对账。', 'The one who keeps the books. Whose goods, how many bales, what marks, what freight: all goes into the ship’s register, to be checked in port with customs and owners.'),
    why: tx('书记上任前要宣誓，登记簿只有这个人能写，别人写的不算数，打官司时可以当证据。地中海通行的《海事法典》规定得很吓人：书记要是记假账，要砍掉右手，没收家产。识字又会说话的人，在港口上办事也方便得多。', 'A Scribe swore an oath, and only the Scribe could write in the register, which counted as evidence in court. The Consulate of the Sea, the law used around the Mediterranean, was harsh: for false entries a Scribe lost the right hand and all property. Someone who could read and speak well also made everything easier in port.'),
  },
  doc: {
    what: tx('给船上的人看病、包扎、放血、配药的人。很多时候是理发师兼外科，正经读过医书的医生很少。', 'The one who treats the sick, bandages, bleeds and mixes medicine. Often it was a barber who also did surgery; few were trained doctors.'),
    why: tx('普通商船常常没有船医，国家的桨帆船队才比较讲究，所以你能请到一位，算是运气。那时没人知道瘟疫怎么传染，但威尼斯人发现，把来船和病人隔开几十天很管用。君士坦丁堡围城时，有个叫尼科洛·巴尔巴罗的威尼斯人自称是船队的医生，写下了一天一天的日记。', 'Ordinary merchant ships often had no surgeon; the state galleys took more care, so you are lucky to have one. No one knew how plague spread, but the Venetians found that keeping ships and sick people apart for weeks worked well. During the siege of Constantinople a Venetian named Nicolò Barbaro, who called himself a ship’s surgeon, wrote a diary day by day.'),
  },
};
export const POST_HEADS: [string, string] = [tx('这个岗位', 'This post'), tx('当时是什么样', 'How it was then')];
