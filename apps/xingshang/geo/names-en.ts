/** English for the Chinese place names in terrain.json, looked up when the map draws a label. */
const PAIRS = `
伊塞克湖|Issyk-Kul
北咸海|North Aral Sea
南咸海|South Aral Sea
博斯腾湖|Bosten Lake
可可西里湖|Hoh Xil Lake
吉爾吉斯湖|Khyargas Lake
呼倫湖|Hulun Lake
哈尔乌苏湖|Khar-Us Lake
大官湖|Daguan Lake
巢湖|Chao Lake
巴尔喀什湖|Lake Balkhash
巴尔萨克梅斯湖|Barsa-Kelmes
库苏古尔湖|Lake Khövsgöl
当惹雍错|Tangra Yumco
微山湖|Nansi Lake
扎陵湖|Gyaring Lake
托克托古尔水库|Toktogul Reservoir
拉昂错|Rakshastal
斋桑泊|Lake Zaysan
昂拉仁错|Ang Laren
普莫雍错|Puma Yumco
梁子湖|Liangzi Lake
沙达拉布格尼水库|Shardara Reservoir
洪泽湖|Hongze Lake
洪湖|Hong Lake
烏布蘇湖|Uvs Lake
烏雷格湖|Üüreg Lake
玛旁雍错|Lake Manasarovar
班公错|Pangong Tso
田吉茲湖|Lake Tengiz
纳木错|Namtso
羊卓雍错|Yamdrok Lake
色林错|Siling Lake
薩雷卡梅什湖|Sarygamysh Lake
贝尔湖|Buir Lake
鄂陵湖|Ngoring Lake
鄱湖|Poyang Lake
鄱阳湖|Poyang Lake
阿拉湖|Lake Alakol
阿雅克库木湖|Ayakkum Lake
青海湖|Qinghai Lake
黄塘湖|Futou Lake
龙感湖|Longgan Lake
九嶺山|Jiuling Mountains
云雾山|Mount Yunwu
五台山|Mount Wutai
伊斯梅尔·索莫尼峰|Ismoil Somoni Peak
公格尔山|Kongur Tagh
内伊邦德山|Kuh-e Nay Band
冈仁波齐峰|Mount Kailash
冈嘎本孙峰|Gangkhar Puensum
冷布岗日山|Lunpo Gangri
凤凰山|Mount Fenghuang
别卢哈山|Belukha
加拉白壘|Gyala Peri
华山|Mount Hua
南迦巴瓦峰|Namcha Barwa
南迦帕尔巴特峰|Nanga Parbat
博格达峰|Bogda Peak
卡拉科尔山|Karakol Peak
各拉丹冬峰|Geladaindong
吐鲁番盆地|Turfan Depression
哈扎蘭峰|Kuh-e Hezar
喬戈里峰|K2
塔夫坦火山|Taftan
塔弯博格多|Tavan Bogd
塔斯托山|Tastau
塔爾加爾峰|Talgar Peak
大巴山|Daba Mountains
天柱山|Mount Tianzhu
太白山|Mount Taibai
奥巴斯塔津凯山|Obasta Tsukai
巴托拉峰|Batura Sar
布伦希伯图伊山|Burun-Shibertuy
希亚赫瓦尼山|Kuh-e Siah Khvani
干城章嘉峰|Kangchenjunga
康居康日山|Kangju Kangri
康格多山|Kangto
康泽盖山|Kangze'gyai
开伯尔山口|Khyber Pass
开加博峰|Hkakabo Razi
念青唐古拉峰|Nyenchen Tanglha
怒山|Mount Nun
托木尔峰|Jengish Chokusu
拉斯山|Ras Koh
昂龙岗日山|Nganglong Kangri
昆仑神女峰|Liushi Shan
普若岗日|Purog Kangri
木孜塔格山|Ulugh Muztagh
楠达德维山|Nanda Devi
江盖勒山|Kuh-e Jang Qal'eh
沙阿富拉迪山|Shah Fuladi
法尔甘山|Kuh-e Fareghan
特贡博格德山|Ikh Bogd
玛卿岗日山|Amne Machin
玛纳斯山|Manas
珠穆朗玛峰|Mount Everest
艾拉巴山|Ayrybaba
若尼峰|Bairiga
莎瑟峰|Saser Kangri
蒂里杰米尔峰|Tirich Mir
蒙克凯尔汗山|Munkhkhairkhan
诺沙克峰|Noshaq
贡嘎山|Mount Gongga
贺兰山|Helan Mountains
道拉吉里峰|Dhaulagiri
邓德赛尼努鲁山|Dund Sayhni Nuru
鄂特冈腾格里峰|Otgontenger
锡卡拉姆山|Sikaram
阿克塔山|Aktag
雪克陶山|Köketau
马鬃山|Mazong Mountains
鲁泽山|Kuh-e Ruzeh
黄冈山|Mount Huanggang
黄岗梁|Huanggangliang
中布拉灰山脉|Central Brahui Range
中莫克兰山脉|Central Makran Range
乌斯秋尔特高原|Ustyurt Plateau
云贵高原|Yungui Plateau
克孜勒库姆沙漠|Kyzylkum Desert
兴都库什山|Hindu Kush
准噶尔盆地|Dzungarian Basin
华北平原|North China Plain
卡拉套山|Karatau
卡拉库姆沙漠|Karakum Desert
卡维尔盐漠|Dasht-e Kavir
卢特沙漠|Dasht-e Lut
吕梁山|Lüliang Mountains
哈萨克草原|Kazakh Steppe
哈萨克高地|Kazakh Uplands
唐努乌拉山|Tannu-Ola
喀什米尔谷|Kashmir Valley
喀喇昆仑山|Karakoram
喜马拉雅山脉|Himalayas
四川盆地|Sichuan Basin
图兰低地|Turan Lowland
基尔塔尔山|Kirthar Range
塔克拉玛干沙漠|Taklamakan Desert
塔尔巴哈台山|Tarbagatai
塔尔沙漠|Thar Desert
塔里木盆地|Tarim Basin
大兴安岭|Greater Khingan
大别山|Dabie Mountains
大娄山|Dalou Mountains
天山|Tianshan
太行山|Taihang Mountains
帕米尔高原（葱岭）|Pamirs
帕罗帕米修斯山脉|Paropamisus
库鲁德山脉|Kuhrud Mountains
戈壁|Gobi
昆仑山|Kunlun Mountains
札格羅斯山脈|Zagros Mountains
杭爱山|Khangai Mountains
柴达木盆地|Qaidam Basin
武夷山脉|Wuyi Mountains
河西走廊|Hexi Corridor
玛戈沙漠|Dasht-e Margo
盐岭|Salt Range
祁连山|Qilian Mountains
科佩特山|Kopet Dag
秦岭|Qinling
納加丘陵|Naga Hills
肯特山|Khentii Mountains
苏莱曼山|Sulaiman Mountains
蒙古高原|Mongolian Plateau
西瓦利克山脉|Siwalik Hills
贝帕克达拉沙漠|Betpak-Dala
费尔干纳盆地（拔汗那）|Ferghana Valley
鄂尔多斯沙漠|Ordos Desert
阴山|Yin Mountains
阿尔泰山|Altai Mountains
阿尔金山|Altyn-Tagh
阿巴坎斯基拉山脉|Abakan Range
阿拉塔山脉|Alatau
阿瓦利拉山脉|Aravalli Range
雅布洛诺夫山脉|Yablonovy Mountains
雷吉斯坦沙漠|Registan Desert
青藏高原|Tibetan Plateau
黄土高原|Loess Plateau
伊犁河|Ili
叶尔羌河|Yarkand
塔里木河|Tarim
孔雀河|Kongque
托什干河|Toshkan
泽拉夫尚河|Zeravshan
渭河|Wei
纳伦河|Naryn
锡尔河（药杀水）|Syr Darya (Jaxartes)
阿克苏河|Aksu
阿姆河（乌浒水）|Amu Darya (Oxus)
黄河|Yellow River`;

export const PLACE_EN: Record<string, string> = Object.fromEntries(
  PAIRS.trim()
    .split('\n')
    .map((line) => line.split('|') as [string, string]),
);
