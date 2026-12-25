/**
 * Every trip, in date order. Each stop is a place id with the first and last day spent there
 * (YYYY-MM-DD). Day trips have from === to. Sources: lolo's planning docs and travel journals.
 */
import { tx } from '../../../shared/i18n';

export interface Stop {
  place: string;
  from: string;
  to: string;
}

export interface Trip {
  id: string;
  title: string;
  from: string;
  to: string;
  /** One line about the trip. */
  note: string;
  stops: Stop[];
}

const s = (place: string, from: string, to: string = from): Stop => ({ place, from, to });

export const trips: Trip[] = [
  {
    id: '2024-nyc-toronto', title: tx('紐約與多倫多', 'New York and Toronto'), from: '2024-05-20', to: '2024-05-24',
    note: tx('在百老匯看了《回到未來》，再從紐約一路開到尼加拉瀑布和多倫多。', 'Saw “Back to the Future” on Broadway, then drove from New York to Niagara Falls and Toronto.'),
    stops: [s('new-york', '2024-05-20', '2024-05-21'), s('niagara', '2024-05-22', '2024-05-23'), s('toronto', '2024-05-24')],
  },
  {
    id: '2024-vancouver', title: tx('溫哥華', 'Vancouver'), from: '2024-06-30', to: '2024-07-04',
    note: tx('一邊上班一邊逛溫哥華，吃了很多烤串和糖水。', 'Working by day, exploring Vancouver around it, with plenty of skewers and Cantonese desserts.'),
    stops: [s('vancouver', '2024-06-30', '2024-07-04')],
  },
  {
    id: '2024-bay-area', title: tx('舊金山灣區', 'San Francisco Bay Area'), from: '2024-07-05', to: '2024-07-09',
    note: tx('金門大橋、笛洋美術館和漁人碼頭。', 'The Golden Gate Bridge, the de Young Museum and Fisherman’s Wharf.'),
    stops: [s('san-francisco', '2024-07-05', '2024-07-06'), s('half-moon-bay', '2024-07-07'), s('mountain-view', '2024-07-07', '2024-07-09')],
  },
  {
    id: '2024-taiwan', title: tx('台灣環島', 'Around Taiwan'), from: '2024-07-27', to: '2024-08-05',
    note: tx('沿著西岸從台北吃到高雄，再回新竹。', 'Eating down the west coast from Taipei to Kaohsiung, then back to Hsinchu.'),
    stops: [
      s('taipei', '2024-07-27', '2024-07-29'), s('dajia', '2024-07-29', '2024-07-30'), s('taichung', '2024-07-30'),
      s('sun-moon-lake', '2024-07-31'), s('tainan', '2024-07-31', '2024-08-01'), s('kaohsiung', '2024-08-02'),
      s('chiayi', '2024-08-03'), s('hsinchu', '2024-08-03', '2024-08-05'),
    ],
  },
  {
    id: '2024-china', title: tx('北京與上海', 'Beijing and Shanghai'), from: '2024-08-05', to: '2024-09-04',
    note: tx('時隔七年回國，長城、故宮、紅樓夢戲劇幻城，還有吃遍各家奶茶。', 'Back in China after seven years: the Great Wall, the Forbidden City, the Red Chamber theatre city, and every milk tea shop.'),
    stops: [s('beijing', '2024-08-05', '2024-08-20'), s('langfang', '2024-08-21'), s('shanghai', '2024-08-22', '2024-08-25'), s('beijing', '2024-08-26', '2024-09-04')],
  },
  {
    id: '2024-hawaii', title: tx('夏威夷三島', 'Three Hawaiian islands'), from: '2024-11-19', to: '2024-12-01',
    note: tx('歐胡島、大島、茂宜島，浮潛看海龜和魔鬼魚，山頂看日出。', 'Oahu, the Big Island and Maui: snorkelling with turtles and manta rays, and sunrise from a summit.'),
    stops: [s('honolulu', '2024-11-19', '2024-11-24'), s('kona', '2024-11-24'), s('hilo', '2024-11-25', '2024-11-26'), s('kona', '2024-11-26', '2024-11-27'), s('maui', '2024-11-27', '2024-12-01')],
  },
  {
    id: '2024-las-vegas', title: tx('拉斯維加斯', 'Las Vegas'), from: '2024-12-01', to: '2024-12-04',
    note: tx('看了太陽馬戲團的《O》和魔術秀。', 'Cirque du Soleil’s “O” and a magic show.'),
    stops: [s('las-vegas', '2024-12-01', '2024-12-04')],
  },
  {
    id: '2025-japan', title: tx('日本：東京與北海道', 'Japan: Tokyo and Hokkaido'), from: '2025-01-28', to: '2025-02-13',
    note: tx('從東京一路北上，函館夜景、札幌雪祭、網走流冰，最後在二世谷滑雪。', 'North from Tokyo: Hakodate by night, the Sapporo Snow Festival, drift ice at Abashiri, and skiing in Niseko at the end.'),
    stops: [
      s('tokyo', '2025-01-28', '2025-02-01'), s('yokohama', '2025-01-30'), s('hakodate', '2025-02-01', '2025-02-02'),
      s('toya', '2025-02-02'), s('noboribetsu', '2025-02-02', '2025-02-04'), s('sapporo', '2025-02-04', '2025-02-05'),
      s('otaru', '2025-02-06'), s('abashiri', '2025-02-07', '2025-02-08'), s('kushiro', '2025-02-09', '2025-02-10'),
      s('akan', '2025-02-10'), s('niseko', '2025-02-11', '2025-02-13'),
    ],
  },
  {
    id: '2025-china', title: tx('上海、北京、哈爾濱', 'Shanghai, Beijing, Harbin'), from: '2025-02-13', to: '2025-02-28',
    note: tx('過年後的中國，朱家角水鄉、八達嶺長城和哈爾濱冰雪大世界。', 'China after New Year: the canals of Zhujiajiao, the Great Wall at Badaling and Harbin’s Ice and Snow World.'),
    stops: [s('shanghai', '2025-02-13', '2025-02-14'), s('beijing', '2025-02-15', '2025-02-21'), s('harbin', '2025-02-22', '2025-02-24'), s('beijing', '2025-02-25', '2025-02-28')],
  },
  {
    id: '2025-thailand', title: tx('泰國', 'Thailand'), from: '2025-03-01', to: '2025-03-05',
    note: tx('曼谷的寺廟、大城遺跡、鐵道市場，每天一次泰式按摩。', 'Bangkok’s temples, the ruins of Ayutthaya, the railway market, and a Thai massage every day.'),
    stops: [s('bangkok', '2025-03-01'), s('ayutthaya', '2025-03-02'), s('maeklong', '2025-03-03'), s('bangkok', '2025-03-04', '2025-03-05')],
  },
  {
    id: '2025-taiwan', title: tx('台灣中部', 'Central Taiwan'), from: '2025-03-05', to: '2025-03-09',
    note: tx('新竹、內灣、台中夜市和鹿港老街。', 'Hsinchu, Neiwan, Taichung’s night markets and the old streets of Lukang.'),
    stops: [s('hsinchu', '2025-03-05', '2025-03-06'), s('taichung', '2025-03-07'), s('changhua', '2025-03-08'), s('taipei', '2025-03-09')],
  },
  {
    id: '2025-yellowstone', title: tx('黃石與大提頓', 'Yellowstone and Grand Teton'), from: '2025-05-08', to: '2025-05-12',
    note: tx('春天的黃石，大稜鏡溫泉和野牛。', 'Yellowstone in spring: Grand Prismatic Spring and bison.'),
    stops: [s('yellowstone', '2025-05-08', '2025-05-10'), s('grand-teton', '2025-05-11'), s('jackson', '2025-05-12')],
  },
  {
    id: '2025-vancouver', title: tx('溫哥華（重訪）', 'Vancouver again'), from: '2025-05-28', to: '2025-06-01',
    note: tx('再回溫哥華，吃遍熟悉的店。', 'Back to Vancouver and all the familiar restaurants.'),
    stops: [s('vancouver', '2025-05-28', '2025-06-01')],
  },
  {
    id: '2025-europe', title: tx('歐洲六國五十天', 'Fifty days, six European countries'), from: '2025-06-24', to: '2025-08-12',
    note: tx('從冰島環島開始，經丹麥、德國、荷蘭、英國、盧森堡，最後到柏林。', 'A loop around Iceland, then Denmark, Germany, the Netherlands, Britain and Luxembourg, ending in Berlin.'),
    stops: [
      s('reykjavik', '2025-06-24', '2025-06-25'), s('golden-circle', '2025-06-26'), s('vik', '2025-06-27', '2025-06-28'),
      s('myvatn', '2025-06-29'), s('husavik', '2025-06-30'), s('akureyri', '2025-06-30', '2025-07-01'),
      s('snaefellsnes', '2025-07-02', '2025-07-03'),
      s('copenhagen', '2025-07-04', '2025-07-04'), s('helsingor', '2025-07-05'), s('copenhagen', '2025-07-06', '2025-07-09'),
      s('hamburg', '2025-07-09', '2025-07-11'), s('lubeck', '2025-07-12'), s('bremen', '2025-07-13'),
      s('amsterdam', '2025-07-14', '2025-07-16'), s('zaanse-schans', '2025-07-17'), s('amsterdam', '2025-07-17', '2025-07-18'),
      s('rotterdam', '2025-07-18', '2025-07-19'), s('delft', '2025-07-19'), s('the-hague', '2025-07-20'),
      s('london', '2025-07-20', '2025-07-21'), s('oxford', '2025-07-22'), s('london', '2025-07-23', '2025-07-25'),
      s('stonehenge', '2025-07-26'), s('bath', '2025-07-26'), s('greenwich', '2025-07-27'),
      s('luxembourg', '2025-07-28', '2025-07-29'), s('vianden', '2025-07-30'),
      s('cologne', '2025-07-31', '2025-08-01'), s('aachen', '2025-08-02'), s('leipzig', '2025-08-03', '2025-08-04'),
      s('dresden', '2025-08-05'), s('meissen', '2025-08-06'), s('dresden', '2025-08-07'), s('berlin', '2025-08-08', '2025-08-12'),
    ],
  },
  {
    id: '2025-autumn-taiwan', title: tx('台灣南北', 'Taiwan, south and north'), from: '2025-10-10', to: '2025-10-15',
    note: tx('高雄的客家美濃、台南牛肉湯、東石鮮蚵和九份芋圓。', 'Hakka Meinong in Kaohsiung, Tainan beef soup, Dongshi oysters and taro balls in Jiufen.'),
    stops: [s('kaohsiung', '2025-10-10', '2025-10-12'), s('meinong', '2025-10-11'), s('tainan', '2025-10-13'), s('chiayi', '2025-10-13'), s('hsinchu', '2025-10-13', '2025-10-14'), s('jiufen', '2025-10-15')],
  },
  {
    id: '2025-autumn-china', title: tx('中國南北', 'China, south and north'), from: '2025-10-16', to: '2025-11-28',
    note: tx('六週走了十幾座城市：嶺南早茶、長沙，再從殷墟一路走到西安。', 'Six weeks and a dozen cities: morning tea in the south, Changsha, then from the ruins of Yin all the way to Xi’an.'),
    stops: [
      s('beijing', '2025-10-16', '2025-10-23'), s('guangzhou', '2025-10-24', '2025-10-25'), s('shenzhen', '2025-10-25', '2025-10-30'),
      s('shanghai', '2025-10-31', '2025-11-01'), s('changsha', '2025-11-02', '2025-11-04'), s('beijing', '2025-11-05', '2025-11-08'),
      s('shenzhen', '2025-11-09', '2025-11-11'), s('guangzhou', '2025-11-11', '2025-11-13'), s('foshan', '2025-11-12'),
      s('wenzhou', '2025-11-14', '2025-11-15'), s('beijing', '2025-11-16', '2025-11-18'), s('anyang', '2025-11-19'),
      s('zhengzhou', '2025-11-19', '2025-11-20'), s('kaifeng', '2025-11-21', '2025-11-22'), s('luoyang', '2025-11-23'),
      s('xian', '2025-11-23', '2025-11-25'), s('beijing', '2025-11-26', '2025-11-28'),
    ],
  },
  {
    id: '2025-seoul', title: tx('首爾', 'Seoul'), from: '2025-11-28', to: '2025-11-29',
    note: tx('轉機停留兩天，醬蟹、烤肉和望遠市場。', 'A two-day stopover: marinated crab, barbecue and Mangwon Market.'),
    stops: [s('seoul', '2025-11-28', '2025-11-29')],
  },
  {
    id: '2026-nyc', title: tx('紐約', 'New York'), from: '2026-05-01', to: '2026-05-04',
    note: tx('大都會博物館和百老匯《獅子王》。', 'The Metropolitan Museum and “The Lion King” on Broadway.'),
    stops: [s('new-york', '2026-05-01', '2026-05-04')],
  },
  {
    id: '2026-british-isles', title: tx('野性不列顛郵輪', 'Wild British Isles cruise'), from: '2026-05-05', to: '2026-05-19',
    note: tx('從朴茨茅斯出發，繞過愛爾蘭和蘇格蘭的離島，在愛丁堡下船。', 'From Portsmouth around Ireland and the outer islands of Scotland, leaving the ship in Edinburgh.'),
    stops: [
      s('london', '2026-05-05', '2026-05-07'), s('portsmouth', '2026-05-07'), s('scilly', '2026-05-08'), s('dublin', '2026-05-09'),
      s('giants-causeway', '2026-05-10'), s('islay', '2026-05-11'), s('loch-ewe', '2026-05-12'), s('skye', '2026-05-13'),
      s('st-kilda', '2026-05-14'), s('isle-of-may', '2026-05-15'), s('edinburgh', '2026-05-16', '2026-05-19'),
    ],
  },
  {
    id: '2026-belgium', title: tx('比利時', 'Belgium'), from: '2026-05-19', to: '2026-06-01',
    note: tx('住在布魯塞爾和根特，一天一個城市地把比利時走了一圈。', 'Based in Brussels and Ghent, around Belgium one city a day.'),
    stops: [
      s('brussels', '2026-05-19', '2026-05-22'), s('genk', '2026-05-23'), s('liege', '2026-05-24'),
      s('ghent', '2026-05-25', '2026-05-29'), s('bruges', '2026-05-30'), s('antwerp', '2026-05-31'),
    ],
  },
  {
    id: '2026-frankfurt', title: tx('法蘭克福與萊茵河', 'Frankfurt and the Rhine'), from: '2026-06-01', to: '2026-06-07',
    note: tx('平日上班，抽空去了海德堡和萊茵河谷。', 'Work on weekdays, with time out for Heidelberg and the Rhine Valley.'),
    stops: [s('frankfurt', '2026-06-01', '2026-06-05'), s('heidelberg', '2026-06-04'), s('rudesheim', '2026-06-06'), s('mainz', '2026-06-06')],
  },
  {
    id: '2026-zurich', title: tx('蘇黎世', 'Zurich'), from: '2026-06-07', to: '2026-06-12',
    note: tx('在蘇黎世辦公室上了一週班。', 'A week of work in the Zurich office.'),
    stops: [s('zurich', '2026-06-07', '2026-06-12')],
  },
  {
    id: '2026-austria', title: tx('奧地利', 'Austria'), from: '2026-06-12', to: '2026-07-02',
    note: tx('三週走過因斯布魯克、格拉茲、維也納、薩爾斯堡和湖區。', 'Three weeks through Innsbruck, Graz, Vienna, Salzburg and the lakes.'),
    stops: [
      s('innsbruck', '2026-06-12', '2026-06-15'), s('graz', '2026-06-16', '2026-06-18'), s('vienna', '2026-06-19', '2026-06-23'),
      s('salzburg', '2026-06-24', '2026-06-27'), s('st-wolfgang', '2026-06-28', '2026-06-29'), s('hallstatt', '2026-06-30'),
      s('berchtesgaden', '2026-07-01', '2026-07-02'),
    ],
  },
  {
    id: '2026-bavaria', title: tx('紐倫堡與慕尼黑', 'Nuremberg and Munich'), from: '2026-07-02', to: '2026-07-10',
    note: tx('從帝國議會到紐倫堡審判，再到慕尼黑的歌劇和香腸。', 'From the Imperial Diets to the Nuremberg Trials, then opera and sausages in Munich.'),
    stops: [s('nuremberg', '2026-07-02', '2026-07-05'), s('munich', '2026-07-05', '2026-07-10'), s('dachau', '2026-07-08')],
  },
  {
    id: '2026-abu-dhabi', title: tx('阿布達比', 'Abu Dhabi'), from: '2026-07-11', to: '2026-07-13',
    note: tx('四十多度的熱浪裡看羅浮宮和白色清真寺，晚上去沙漠營地。', 'The Louvre and the white mosque in 40-degree heat, and a desert camp at night.'),
    stops: [s('abu-dhabi', '2026-07-11', '2026-07-13')],
  },
  {
    id: '2026-taiwan', title: tx('新竹', 'Hsinchu'), from: '2026-07-14', to: '2026-07-21',
    note: tx('在新竹過了一週家常日子。', 'A week of everyday life in Hsinchu.'),
    stops: [s('hsinchu', '2026-07-14', '2026-07-21')],
  },
  {
    id: '2026-kansai', title: tx('大阪與京都', 'Osaka and Kyoto'), from: '2026-07-21', to: '2026-07-27',
    note: tx('盛夏的天神祭，船渡御和煙火。', 'Tenjin Matsuri in high summer, with its boat procession and fireworks.'),
    stops: [s('osaka', '2026-07-21', '2026-07-22'), s('kyoto', '2026-07-23'), s('osaka', '2026-07-24', '2026-07-27')],
  },
  {
    id: '2026-honolulu', title: tx('檀香山', 'Honolulu'), from: '2026-07-27', to: '2026-07-29',
    note: tx('回美國前在威基基停兩天，跟海龜一起浮潛。', 'Two days in Waikiki on the way back to the US, snorkelling with turtles.'),
    stops: [s('honolulu', '2026-07-27', '2026-07-29')],
  },
  {
    id: '2026-mexico', title: tx('墨西哥城', 'Mexico City'), from: '2026-08-13', to: '2026-08-19',
    note: tx('人類學博物館、特奧蒂瓦坎金字塔和普埃布拉。', 'The Anthropology Museum, the pyramids of Teotihuacan, and Puebla.'),
    stops: [s('mexico-city', '2026-08-13', '2026-08-14'), s('teotihuacan', '2026-08-15'), s('puebla', '2026-08-16'), s('mexico-city', '2026-08-17', '2026-08-19')],
  },
  {
    id: '2026-new-mexico', title: tx('新墨西哥州', 'New Mexico'), from: '2026-10-15', to: '2026-10-20',
    note: tx('一路看古普韋布洛人的遺跡和還有人住的土坯村落。', 'Ancestral Puebloan ruins and adobe villages where people still live.'),
    stops: [
      s('albuquerque', '2026-10-15'), s('grants', '2026-10-15'), s('chaco', '2026-10-16'), s('acoma', '2026-10-17'),
      s('santa-fe', '2026-10-17', '2026-10-18'), s('taos', '2026-10-19'), s('albuquerque', '2026-10-20'),
    ],
  },
  {
    id: '2026-el-paso', title: tx('艾爾帕索與周邊', 'Around El Paso'), from: '2026-11-05', to: '2026-11-09',
    note: tx('岩畫、白沙滑沙、鐘乳石洞和瓜達洛普山。', 'Rock art, sand sledding at White Sands, a stalactite cave and the Guadalupe Mountains.'),
    stops: [s('el-paso', '2026-11-05', '2026-11-06'), s('white-sands', '2026-11-07'), s('carlsbad', '2026-11-08'), s('guadalupe', '2026-11-09'), s('el-paso', '2026-11-09')],
  },
  {
    id: '2026-egypt', title: tx('埃及', 'Egypt'), from: '2026-12-04', to: '2026-12-14',
    note: tx('黑白沙漠露營，坐尼羅河河輪從亞斯文到路克索，到紅海後回開羅看金字塔。', 'Camping in the Black and White Deserts, a Nile cruise from Aswan to Luxor, then the Red Sea and back to Cairo for the pyramids.'),
    stops: [
      s('cairo', '2026-12-04'), s('bahariya', '2026-12-05'), s('giza', '2026-12-06'), s('aswan', '2026-12-07'),
      s('abu-simbel', '2026-12-08'), s('kom-ombo', '2026-12-08'), s('edfu', '2026-12-09'), s('luxor', '2026-12-09', '2026-12-10'),
      s('hurghada', '2026-12-11'), s('cairo', '2026-12-12'), s('giza', '2026-12-13'), s('cairo', '2026-12-14'),
    ],
  },
  {
    id: '2026-spain', title: tx('西班牙', 'Spain'), from: '2026-12-15', to: '2027-01-07',
    note: tx('從馬德里出發，經安達盧西亞沿地中海北上，在巴塞隆納結束。', 'From Madrid through Andalusia and up the Mediterranean coast, ending in Barcelona.'),
    stops: [
      s('madrid', '2026-12-15', '2026-12-16'), s('segovia', '2026-12-17'), s('madrid', '2026-12-18'), s('toledo', '2026-12-19'),
      s('seville', '2026-12-20', '2026-12-22'), s('malaga', '2026-12-23', '2026-12-25'), s('granada', '2026-12-26', '2026-12-28'),
      s('cartagena', '2026-12-29', '2026-12-30'), s('valencia', '2026-12-31', '2027-01-02'), s('tarragona', '2027-01-03'),
      s('barcelona', '2027-01-04', '2027-01-07'),
    ],
  },
];
