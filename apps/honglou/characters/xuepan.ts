import { tx } from '../../../shared/i18n';
import { has } from '../engine';
import type { CharacterDef } from '../types';

export const xuepan: CharacterDef = {
  id: 'xuepan',
  name: tx('薛蟠', 'Xue Pan'),
  epithet: tx('呆霸王', 'The Oaf King'),
  mechanic: tx('一味斗鸡走马', 'All cockfights and horses'),
  howTo:
    tx('你是薛家的大爷薛蟠，有钱，有脾气，没心眼。八回里每一回三种做法：闯祸，收手，还是求家里替你摆平。祸事闯多了，总要还的。', 'You are Xue Pan, head of the Xue family: rich, hot-tempered and simple. In eight parts you choose each time: make trouble, hold back, or let the family fix it. Too much trouble has to be paid for one day.'),
  stats: [
    { key: 'huo', label: tx('祸事', 'Trouble'), max: 100, bad: 'high' },
    { key: 'bai', label: tx('摆平', 'Bail-outs'), max: 4, bad: 'low' },
    { key: 'ye', label: tx('家业', 'Fortune'), max: 100, bad: 'low' },
  ],
  initial: { huo: 10, bai: 3, ye: 50 },
  perTurn: { ye: -3 },
  whisper: (run) => (run.stats.huo >= 45 ? tx('薛姨妈拉着你的袖子哭：「我的儿，你再闹，咱们家就完了。」', 'Aunt Xue pulls at your sleeve, crying, “My son, if you go on like this, our family is finished.”') : null),
  events: [
    {
      id: 'fengyuan',
      title: tx('争买英莲', 'The fight over Yinglian'),
      chapter: tx('第四回', 'Chapter 4'),
      text: tx('金陵城里，你看中了拐子手里的一个小丫头，偏偏一个叫冯渊的小乡宦也买了她，两家都交了银子，拐子却想两头卷了跑。', 'In Jinling you like the look of a kidnapper’s girl. But a small landowner, Feng Yuan, has bought her too. Both of you have paid, and the kidnapper meant to run off with the lot.'),
      options: [
        {
          label: tx('喝令家奴动手抢人', 'Order your men to take her by force'),
          canon: true,
          result: tx('豪奴一拥而上，把冯渊打得稀烂，抬回去三日便死了。你只当是寻常事，带着英莲照旧进京去了。', 'They beat Feng Yuan to a pulp, and he dies three days later. To you it is nothing special, and you go off to the capital with Yinglian.'),
          effects: { huo: 25, ye: -5 },
        },
        {
          label: tx('加倍出价，买下来', 'Pay double for her'),
          result: tx('你甩出一包银子，冯渊气得跺脚，到底没打起来。', 'You throw down a bag of silver. Feng Yuan stamps his foot, but it never comes to blows.'),
          effects: { ye: -10 },
        },
        {
          label: tx('罢了，让给他', 'Forget it, let him have her'),
          result: tx('你骂骂咧咧地走了。一个丫头，哪里买不着。', 'You walk off cursing. Girls can be bought anywhere.'),
          effects: { huo: -5 },
        },
      ],
    },
    {
      id: 'xuetang',
      title: tx('起嫌疑顽童闹学堂', 'Uproar in the schoolroom'),
      chapter: tx('第九回', 'Chapter 9'),
      text: tx('你图着贾府家塾里有几个标致的小学生，假说来上学，一年也不来几回，只送些束脩礼物。今日几个小学生为了你闹起来，茗烟拿着门闩冲进来了。', 'You signed up at the Jia school because of some pretty boys there. You hardly ever come, and only send the fees. Today the boys are fighting over you, and a page charges in with a door bar.'),
      options: [
        {
          label: tx('在一旁起哄，越乱越好', 'Cheer them on, the wilder the better'),
          result: tx('砚台、书匣满屋子飞，贾代儒回来气得胡子发抖。', 'Inkstones and book boxes fly. The old teacher returns, and his beard shakes with rage.'),
          effects: { huo: 8 },
        },
        {
          label: tx('从此不来上学了', 'Never come to school again'),
          result: tx('你撂下一句「没意思」，走了。家塾里倒清静了许多。', '“Boring,” you say, and go. The school is much quieter without you.'),
          effects: { huo: -3 },
        },
        {
          label: tx('拿钱打发，各自赔不是', 'Pay them all off and have them make up'),
          result: tx('你每人赏了几吊钱，一场官司就这样散了。', 'A few strings of cash for each, and the quarrel is over.'),
          effects: { ye: -5, huo: -2 },
        },
      ],
    },
    {
      id: 'shengri',
      title: tx('生日请宝玉', 'A birthday trick on Baoyu'),
      chapter: tx('第二十六回', 'Chapter 26'),
      text: tx('有人送了你一车鲜藕、西瓜、暹罗猪鱼，你想着请宝玉来吃，又怕他不来，便叫人去哄他说老爷叫他。', 'You have been given lotus root, melons and a Siamese pig, and want Baoyu to share them. In case he won’t come, you think of telling him his father wants him.'),
      options: [
        {
          label: tx('照样哄他出来', 'Trick him into coming'),
          canon: true,
          result: tx('宝玉吓得一路小跑出来，一见是你，又气又笑。酒吃到一半，你唱了个哼哼韵，满座笑倒。', 'He runs out terrified, sees you, and is angry and amused at once. Over the wine you sing a silly buzzing song, and everyone falls about laughing.'),
          effects: { huo: 3, ye: 2 },
        },
        {
          label: tx('老老实实下个帖子', 'Just send a proper invitation'),
          result: tx('宝玉高高兴兴来了，还带了冯紫英。', 'Baoyu comes gladly, and brings Feng Ziying along.'),
          effects: { ye: 3 },
        },
        {
          label: tx('把东西分送给姐妹们', 'Share the food among the girls'),
          result: tx('宝钗看着那几样东西，难得地夸了你一句。', 'Baochai looks at the gifts and, for once, praises you.'),
          effects: { huo: -4 },
        },
      ],
    },
    {
      id: 'liuxianglian',
      title: tx('呆霸王调情遭苦打', 'A well-earned beating'),
      chapter: tx('第四十七回', 'Chapter 47'),
      text: tx('赖大家的酒席上，你一眼看中了串过戏的柳湘莲，把他当作风月子弟，挤眉弄眼地凑过去。柳湘莲脸上带笑，说要同你到城外北门桥上说话。', 'At a banquet you take a fancy to Liu Xianglian, who has acted on stage, and sidle up to him, winking. Smiling, he suggests that you meet by the bridge outside the north gate.'),
      options: [
        {
          label: tx('骑马追出城去', 'Ride out of the city after him'),
          canon: true,
          result: tx('苇塘边上，柳湘莲把你打得满脸是泥，还逼你喝了两口泥水。你抬回家里，羞得不敢见人。', 'By the reed pond he beats you till your face is all mud, and makes you drink the dirty water. You are carried home, too ashamed to be seen.'),
          effects: { huo: 6, ye: -3 },
        },
        {
          label: tx('酒醒了，罢了', 'Sober up and forget it'),
          result: tx('你打了个酒嗝，转身找别人喝酒去了。', 'You hiccup, turn round and find someone else to drink with.'),
          effects: { huo: -3 },
        },
        {
          label: tx('回头叫小厮去拿他', 'Send your men to catch him'),
          result: tx('小厮们去找，柳湘莲早不见了。你骂了半日，倒结下了一个仇。', 'He is long gone. You curse for hours, and have made yourself an enemy.'),
          effects: { huo: 8 },
        },
      ],
    },
    {
      id: 'jingshang',
      title: tx('南下经商', 'Trading in the south'),
      chapter: tx('第四十八回', 'Chapter 48'),
      text: tx('挨了打没脸见人，你想着出去躲一躲，正好铺子里的张德辉要往南边贩货。母亲怕你在外头闯祸，宝钗却说，让哥哥出去历练历练也好。', 'After the beating you can’t show your face and want to get away. Your manager Zhang Dehui is going south to buy goods. Mother is afraid you’ll cause trouble, but Baochai says it may do you good.'),
      options: [
        {
          label: tx('跟着张德辉，好好学做生意', 'Go with Zhang and learn the trade'),
          canon: true,
          result: tx('一路上你听张德辉讲行情，倒也学了些门道。回来时货物都没赔。', 'You listen as he explains the market, and pick up a few things. You come back without a loss.'),
          effects: { ye: 12, huo: -3 },
        },
        {
          label: tx('出去了只顾吃喝玩乐', 'Go, but only eat, drink and play'),
          result: tx('你在苏杭住了半年，银子花得流水一般。', 'You spend half a year in Suzhou and Hangzhou, and the silver runs like water.'),
          effects: { ye: -8, huo: 4 },
        },
        {
          label: tx('不去了，在家里躲着', 'Don’t go; hide at home'),
          result: tx('你在家里闷了几个月，倒没惹出什么事来。', 'You mope at home for months, but at least cause no trouble.'),
          effects: { huo: -2 },
        },
      ],
    },
    {
      id: 'jingui',
      title: tx('娶夏金桂', 'Marrying Xia Jingui'),
      chapter: tx('第七十九回', 'Chapter 79'),
      text: tx('你在路上撞见了桂花夏家的姑娘，一眼便看中了，回家闹着要娶。母亲托人一打听，那姑娘出落得好，性子却泼辣。', 'On the road you meet the daughter of the rich Xia family, and are smitten at first sight. Mother asks around: the girl is beautiful, but has a fierce temper.'),
      options: [
        {
          label: tx('非她不娶，立刻下聘', 'Her or no one; send the gifts at once'),
          canon: true,
          result: tx('娶进门不到半年，家里便鸡犬不宁。香菱被打被骂，你也吃了几回瘪。', 'Within half a year there is no peace in the house. Xiangling is beaten and cursed, and you too get the worst of it.'),
          effects: { huo: 8, ye: -5 },
        },
        {
          label: tx('听母亲的，另择一家', 'Listen to Mother and choose another'),
          result: tx('母亲给你说了一门老实人家的亲事，日子过得平平淡淡。', 'She finds you a girl from an honest family, and life goes by quietly.'),
          effects: { huo: -5 },
        },
        {
          label: tx('先缓一缓，把香菱扶正再说', 'Wait, and first make Xiangling your wife'),
          result: tx('母亲吃了一惊，又有几分欢喜。香菱红着脸，只是不敢信。', 'Mother is startled, but rather pleased. Xiangling blushes and can hardly believe it.'),
          effects: { huo: -3, ye: 2 },
          flag: 'fuzheng',
        },
      ],
    },
    {
      id: 'zhangsan',
      title: tx('酒楼命案', 'Death in a tavern'),
      chapter: tx('第八十五至八十六回', 'Chapters 85–86'),
      text: tx('你在家里被夏金桂闹得待不住，带着几个伴当往南边置货去。路过一家酒楼，那当槽儿的张三换酒换得慢了，你嘴里骂着，手里已抓起了酒碗。', 'Jingui makes home unbearable, so you go south to buy goods with a few friends. In a tavern the waiter Zhang San is slow to change the wine. You curse, and the bowl is already in your hand.'),
      options: [
        {
          label: tx('一碗砸过去', 'Smash it on him'),
          canon: true,
          result: tx('酒碗正砸在张三的脑袋上，人当时就倒了。你被锁拿进县里，家里急得四处托人。', 'It hits him on the head and he drops. You are locked up in the county jail, and the family runs everywhere for help.'),
          effects: { huo: 25 },
          flag: 'zhangsan',
        },
        {
          label: tx('摔了碗，骂两句走人', 'Break the bowl, swear and leave'),
          result: tx('你骂骂咧咧地出了门，那张三在后头也骂。总算没动手。', 'You go out cursing, and he curses behind you. At least nobody was hit.'),
          effects: { huo: 3 },
        },
        {
          label: tx('忍住，丢下一块银子', 'Hold back and put down some silver'),
          result: tx('你把银子拍在桌上，扬长而去。伴当们面面相觑：大爷今儿是转了性了。', 'You slap the silver on the table and stride out. Your friends stare. Has the master become another man?'),
          effects: { huo: -5, ye: -2 },
        },
      ],
    },
    {
      id: 'shounian',
      title: tx('收梢', 'The reckoning'),
      chapter: tx('第一百二十回前', 'Before chapter 120'),
      text: tx('家里的银子流水一样花出去，母亲老了，妹妹也出嫁了。你坐在空落落的厅上，头一回想：往后的日子，怎么过？', 'The silver has flowed away, Mother has grown old, and your sister is married. You sit in the empty hall and ask yourself for the first time: how shall I live from now on?'),
      options: [
        {
          label: tx('戒了酒，跟着掌柜重新学做生意', 'Quit drinking and learn the trade again'),
          canon: true,
          result: tx('你把酒坛子砸了，第二天一早就去了铺子。', 'You smash the wine jars, and next morning you are at the shop.'),
          effects: { ye: 10, huo: -10 },
        },
        {
          label: tx('照旧吃喝，船到桥头自然直', 'Eat and drink on; things will work out'),
          result: tx('你叫人去打了二斤好酒来。', 'You send for two jars of good wine.'),
          effects: { huo: 10 },
          flag: 'again',
        },
        {
          label: tx('去庙里许个愿，求菩萨保佑', 'Make a vow at the temple'),
          result: tx('你在菩萨跟前磕了三个头，许了一堂大醮。', 'You bow three times to the Bodhisattva, and promise a great ceremony.'),
          effects: { huo: -3 },
        },
      ],
    },
  ],
  endings: [
    {
      id: 'yushe',
      title: tx('遇赦回家', 'Pardoned'),
      source: tx('程高本', 'Full 120 chapters'),
      basis: tx('第八十五至八十六、一百二十回', 'Chapters 85–86, 120'),
      hint: tx('每回选标着「原作」的，没标的选第一项。', 'Always choose “As in the novel” (if none is marked, the first option).'),
      text: tx('打死张三的官司拖了几年，眼看要秋决，偏遇着朝廷大赦。你回到家里，跪在母亲跟前发了毒誓，再不胡闹。夏金桂已死，你把香菱扶了正。', 'The case of Zhang San drags on for years. Just before the execution comes a general pardon. You go home, kneel to your mother, and swear never to run wild again. Jingui is dead, and you make Xiangling your wife.'),
      verse: tx('一朝大赦归家日，方信从前是梦中。', 'Home one day by the emperor’s grace, he saw the past had been a dream.'),
    },
    {
      id: 'jiapo',
      title: tx('家破人散', 'House broken, people gone'),
      source: tx('判词·脂批', 'Prophecy and notes'),
      basis: tx('判词无薛蟠，据香菱、宝钗判词推出薛家败落，属推测', 'There is no prophecy verse for Xue Pan; a guess from those of Xiangling and Baochai'),
      hint: tx('每回选标着「原作」的，没标的选第一项，只是「酒楼命案」选「摔了碗，骂两句走人」。', 'Always choose “As in the novel” (if none is marked, the first option), except: at “Death in a tavern” choose “Break the bowl, swear and leave”.'),
      text: tx('家业败了，铺子一间间盘了出去。母亲随着宝钗过活，你在外头四处飘着，有人说在码头上见过你扛活，有人说你早不在了。', 'The fortune is gone, and the shops are sold one by one. Mother lives with Baochai, and you drift. Some say they saw you carrying loads at a harbour, some that you are long dead.'),
      verse: tx('金银散尽人何在，皇商门第一场空。', 'The gold is spent, and where is he? The merchant prince’s house is empty.'),
    },
    {
      id: 'huitou',
      title: tx('浪子回头', 'The prodigal turns back'),
      source: tx('架空', 'What if'),
      basis: tx('祸事少、家业兴时可得', 'For little trouble and a thriving business'),
      hint: tx('每回选标着「原作」的，没标的选第一项，只是「娶夏金桂」选「听母亲的，另择一家」，「酒楼命案」选「忍住，丢下一块银子」。', 'Always choose “As in the novel” (if none is marked, the first option), except: at “Marrying Xia Jingui” choose “Listen to Mother and choose another”; at “Death in a tavern” choose “Hold back and put down some silver”.'),
      text: tx('谁也没想到，呆霸王会变成一个精明的皇商。你跟着张德辉跑遍了南北，把薛家的铺子从金陵开到了扬州。母亲逢人便说：我这个儿子，到底是醒了。', 'Nobody would have thought it: the Oaf King becomes a shrewd merchant. With Zhang Dehui you travel north and south, and open shops from Jinling to Yangzhou. Mother tells everyone that her son has finally woken up.'),
      verse: tx('呆霸王收霸王性，皇商门里出新人。', 'The Oaf King gave up his crown, and the merchant house found a new man.'),
    },
    {
      id: 'wenzhan',
      title: tx('秋后问斩', 'Executed in autumn'),
      source: tx('架空', 'What if'),
      basis: tx('祸事闹到无人能救时', 'For trouble that nobody can fix'),
      hint: tx('每回选标着「原作」的，没标的选第一项，只是「收梢」选「照旧吃喝，船到桥头自然直」。', 'Always choose “As in the novel” (if none is marked, the first option), except: at “The reckoning” choose “Eat and drink on; things will work out”.'),
      text: tx('这一回谁也救不了你了。母亲哭瞎了眼，宝钗求遍了人，大堂上判下来，秋后处决。行刑那日，你想起小时候妹妹给你剥的莲子。', 'This time nobody can save you. Mother weeps herself blind, Baochai begs everyone, but the sentence is death in autumn. On that day you think of the lotus seeds your sister peeled for you when you were small.'),
      verse: tx('平生只道钱通神，钱到穷时命也穷。', 'All his life he thought money could do anything; when it ran out, so did his luck.'),
    },
  ],
  earlyEnd: (run) => (run.stats.huo >= 100 ? 'wenzhan' : null),
  resolveEnding: (run) => {
    const s = run.stats;
    if (s.huo >= 55 && has(run, 'again')) return 'wenzhan';
    if (s.huo < 30 && s.ye >= 35) return 'huitou';
    if (has(run, 'zhangsan')) return 'yushe';
    return 'jiapo';
  },
};
