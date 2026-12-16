import { has } from '../engine';
import type { CharacterDef } from '../types';

export const xuepan: CharacterDef = {
  id: 'xuepan',
  name: '薛蟠',
  epithet: '呆霸王',
  mechanic: '一味斗鸡走马',
  howTo:
    '你是薛家的大爷薛蟠，有钱，有脾气，没心眼。八回里每一回三种做法：闯祸，收手，还是求家里替你摆平。祸事闯多了，总要还的。',
  stats: [
    { key: 'huo', label: '祸事', max: 100, bad: 'high' },
    { key: 'bai', label: '摆平', max: 4, bad: 'low' },
    { key: 'ye', label: '家业', max: 100, bad: 'low' },
  ],
  initial: { huo: 10, bai: 3, ye: 50 },
  perTurn: { ye: -3 },
  whisper: (run) => (run.stats.huo >= 45 ? '薛姨妈拉着你的袖子哭：「我的儿，你再闹，咱们家就完了。」' : null),
  events: [
    {
      id: 'fengyuan',
      title: '争买英莲',
      chapter: '第四回',
      text: '金陵城里，你看中了拐子手里的一个小丫头，偏偏一个叫冯渊的小乡宦也买了她，两家都交了银子，拐子却想两头卷了跑。',
      options: [
        {
          label: '喝令家奴动手抢人',
          canon: true,
          result: '豪奴一拥而上，把冯渊打得稀烂，抬回去三日便死了。你只当是寻常事，带着英莲照旧进京去了。',
          effects: { huo: 25, ye: -5 },
        },
        {
          label: '加倍出价，买下来',
          result: '你甩出一包银子，冯渊气得跺脚，到底没打起来。',
          effects: { ye: -10 },
        },
        {
          label: '罢了，让给他',
          result: '你骂骂咧咧地走了。一个丫头，哪里买不着。',
          effects: { huo: -5 },
        },
      ],
    },
    {
      id: 'xuetang',
      title: '起嫌疑顽童闹学堂',
      chapter: '第九回',
      text: '你图着贾府家塾里有几个标致的小学生，假说来上学，一年也不来几回，只送些束脩礼物。今日几个小学生为了你闹起来，茗烟拿着门闩冲进来了。',
      options: [
        {
          label: '在一旁起哄，越乱越好',
          result: '砚台、书匣满屋子飞，贾代儒回来气得胡子发抖。',
          effects: { huo: 8 },
        },
        {
          label: '从此不来上学了',
          result: '你撂下一句「没意思」，走了。家塾里倒清静了许多。',
          effects: { huo: -3 },
        },
        {
          label: '拿钱打发，各自赔不是',
          result: '你每人赏了几吊钱，一场官司就这样散了。',
          effects: { ye: -5, huo: -2 },
        },
      ],
    },
    {
      id: 'shengri',
      title: '生日请宝玉',
      chapter: '第二十六回',
      text: '有人送了你一车鲜藕、西瓜、暹罗猪鱼，你想着请宝玉来吃，又怕他不来，便叫人去哄他说老爷叫他。',
      options: [
        {
          label: '照样哄他出来',
          canon: true,
          result: '宝玉吓得一路小跑出来，一见是你，又气又笑。酒吃到一半，你唱了个哼哼韵，满座笑倒。',
          effects: { huo: 3, ye: 2 },
        },
        {
          label: '老老实实下个帖子',
          result: '宝玉高高兴兴来了，还带了冯紫英。',
          effects: { ye: 3 },
        },
        {
          label: '把东西分送给姐妹们',
          result: '宝钗看着那几样东西，难得地夸了你一句。',
          effects: { huo: -4 },
        },
      ],
    },
    {
      id: 'liuxianglian',
      title: '呆霸王调情遭苦打',
      chapter: '第四十七回',
      text: '赖大家的酒席上，你一眼看中了串过戏的柳湘莲，把他当作风月子弟，挤眉弄眼地凑过去。柳湘莲脸上带笑，说要同你到城外北门桥上说话。',
      options: [
        {
          label: '骑马追出城去',
          canon: true,
          result: '苇塘边上，柳湘莲把你打得满脸是泥，还逼你喝了两口泥水。你抬回家里，羞得不敢见人。',
          effects: { huo: 6, ye: -3 },
        },
        {
          label: '酒醒了，罢了',
          result: '你打了个酒嗝，转身找别人喝酒去了。',
          effects: { huo: -3 },
        },
        {
          label: '回头叫小厮去拿他',
          result: '小厮们去找，柳湘莲早不见了。你骂了半日，倒结下了一个仇。',
          effects: { huo: 8 },
        },
      ],
    },
    {
      id: 'jingshang',
      title: '南下经商',
      chapter: '第四十八回',
      text: '挨了打没脸见人，你想着出去躲一躲，正好铺子里的张德辉要往南边贩货。母亲怕你在外头闯祸，宝钗却说，让哥哥出去历练历练也好。',
      options: [
        {
          label: '跟着张德辉，好好学做生意',
          canon: true,
          result: '一路上你听张德辉讲行情，倒也学了些门道。回来时货物都没赔。',
          effects: { ye: 12, huo: -3 },
        },
        {
          label: '出去了只顾吃喝玩乐',
          result: '你在苏杭住了半年，银子花得流水一般。',
          effects: { ye: -8, huo: 4 },
        },
        {
          label: '不去了，在家里躲着',
          result: '你在家里闷了几个月，倒没惹出什么事来。',
          effects: { huo: -2 },
        },
      ],
    },
    {
      id: 'jingui',
      title: '娶夏金桂',
      chapter: '第七十九回',
      text: '你在路上撞见了桂花夏家的姑娘，一眼便看中了，回家闹着要娶。母亲托人一打听，那姑娘出落得好，性子却泼辣。',
      options: [
        {
          label: '非她不娶，立刻下聘',
          canon: true,
          result: '娶进门不到半年，家里便鸡犬不宁。香菱被打被骂，你也吃了几回瘪。',
          effects: { huo: 8, ye: -5 },
        },
        {
          label: '听母亲的，另择一家',
          result: '母亲给你说了一门老实人家的亲事，日子过得平平淡淡。',
          effects: { huo: -5 },
        },
        {
          label: '先缓一缓，把香菱扶正再说',
          result: '母亲吃了一惊，又有几分欢喜。香菱红着脸，只是不敢信。',
          effects: { huo: -3, ye: 2 },
          flag: 'fuzheng',
        },
      ],
    },
    {
      id: 'zhangsan',
      title: '酒楼命案',
      chapter: '第八十五至八十六回',
      text: '你在家里被夏金桂闹得待不住，带着几个伴当往南边置货去。路过一家酒楼，那当槽儿的张三换酒换得慢了，你嘴里骂着，手里已抓起了酒碗。',
      options: [
        {
          label: '一碗砸过去',
          canon: true,
          result: '酒碗正砸在张三的脑袋上，人当时就倒了。你被锁拿进县里，家里急得四处托人。',
          effects: { huo: 25 },
          flag: 'zhangsan',
        },
        {
          label: '摔了碗，骂两句走人',
          result: '你骂骂咧咧地出了门，那张三在后头也骂。总算没动手。',
          effects: { huo: 3 },
        },
        {
          label: '忍住，丢下一块银子',
          result: '你把银子拍在桌上，扬长而去。伴当们面面相觑：大爷今儿是转了性了。',
          effects: { huo: -5, ye: -2 },
        },
      ],
    },
    {
      id: 'shounian',
      title: '收梢',
      chapter: '第一百二十回前',
      text: '家里的银子流水一样花出去，母亲老了，妹妹也出嫁了。你坐在空落落的厅上，头一回想：往后的日子，怎么过？',
      options: [
        {
          label: '戒了酒，跟着掌柜重新学做生意',
          canon: true,
          result: '你把酒坛子砸了，第二天一早就去了铺子。',
          effects: { ye: 10, huo: -10 },
        },
        {
          label: '照旧吃喝，船到桥头自然直',
          result: '你叫人去打了二斤好酒来。',
          effects: { huo: 10 },
          flag: 'again',
        },
        {
          label: '去庙里许个愿，求菩萨保佑',
          result: '你在菩萨跟前磕了三个头，许了一堂大醮。',
          effects: { huo: -3 },
        },
      ],
    },
  ],
  endings: [
    {
      id: 'yushe',
      title: '遇赦回家',
      source: '程高本',
      basis: '第八十五至八十六、一百二十回',
      hint: '每回选标着「原作」的，没标的选第一项。',
      text: '打死张三的官司拖了几年，眼看要秋决，偏遇着朝廷大赦。你回到家里，跪在母亲跟前发了毒誓，再不胡闹。夏金桂已死，你把香菱扶了正。',
      verse: '一朝大赦归家日，方信从前是梦中。',
    },
    {
      id: 'jiapo',
      title: '家破人散',
      source: '判词·脂批',
      basis: '判词无薛蟠，据香菱、宝钗判词推出薛家败落，属推测',
      hint: '每回选标着「原作」的，没标的选第一项，只是「酒楼命案」选「摔了碗，骂两句走人」。',
      text: '家业败了，铺子一间间盘了出去。母亲随着宝钗过活，你在外头四处飘着，有人说在码头上见过你扛活，有人说你早不在了。',
      verse: '金银散尽人何在，皇商门第一场空。',
    },
    {
      id: 'huitou',
      title: '浪子回头',
      source: '架空',
      basis: '祸事少、家业兴时可得',
      hint: '每回选标着「原作」的，没标的选第一项，只是「娶夏金桂」选「听母亲的，另择一家」，「酒楼命案」选「忍住，丢下一块银子」。',
      text: '谁也没想到，呆霸王会变成一个精明的皇商。你跟着张德辉跑遍了南北，把薛家的铺子从金陵开到了扬州。母亲逢人便说：我这个儿子，到底是醒了。',
      verse: '呆霸王收霸王性，皇商门里出新人。',
    },
    {
      id: 'wenzhan',
      title: '秋后问斩',
      source: '架空',
      basis: '祸事闹到无人能救时',
      hint: '每回选标着「原作」的，没标的选第一项，只是「收梢」选「照旧吃喝，船到桥头自然直」。',
      text: '这一回谁也救不了你了。母亲哭瞎了眼，宝钗求遍了人，大堂上判下来，秋后处决。行刑那日，你想起小时候妹妹给你剥的莲子。',
      verse: '平生只道钱通神，钱到穷时命也穷。',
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
