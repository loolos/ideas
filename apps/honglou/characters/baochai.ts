import { has } from '../engine';
import type { CharacterDef } from '../types';

export const baochai: CharacterDef = {
  id: 'baochai',
  name: '薛宝钗',
  epithet: '金簪雪里',
  mechanic: '可叹停机德',
  howTo:
    '你是薛家的宝姑娘，端庄稳重，人人称赞。八回里每一回三种做法：顺着本心，顾全体面，还是两头周全。金玉良缘到底是福是祸，看你怎么走。',
  stats: [
    { key: 'ben', label: '本心', max: 100 },
    { key: 'ti', label: '体面', max: 100 },
    { key: 'de', label: '才德', max: 100 },
    { key: 'wan', label: '冷香丸', max: 3, bad: 'low' },
    { key: 'shi', label: '失衡', max: 20, hidden: true },
  ],
  initial: { ben: 40, ti: 40, de: 30, wan: 3, shi: 0 },
  whisper: (run) => {
    const gap = run.stats.ti - run.stats.ben;
    if (gap > 10) return '莺儿悄悄说：「姑娘近来越发像个大人了，倒少见姑娘笑。」';
    if (gap < -10) return '薛姨妈叹道：「我的儿，你如今也有自己的心思了。」';
    return null;
  },
  events: [
    {
      id: 'jinjing',
      title: '随母进京',
      chapter: '第四回',
      text: '哥哥打死了人，一家子借着送你待选的由头进京，住进了荣府梨香院。你原是要入宫的，如今却要在这府里先住下来。',
      options: [
        {
          label: '安分随时，处处周到',
          canon: true,
          result: '不上一月，府里上下都说薛姑娘行为豁达、随分从时，连小丫头们也爱和你顽。',
          effects: { ti: 6 },
        },
        {
          label: '和姐妹们一处说笑',
          result: '你同探春、湘云她们说说笑笑，倒像回到了小时候。',
          effects: { ben: 6 },
        },
        {
          label: '替母亲照看家里的生意',
          result: '哥哥不管事，你悄悄把几处铺子的账理清了。',
          effects: { de: 5, ti: 2 },
        },
      ],
    },
    {
      id: 'jinyu',
      title: '金玉之说',
      chapter: '第八回',
      text: '宝玉来梨香院看你，非要瞧你项上的金锁。莺儿在一旁笑道：「这两句话，倒像和二爷玉上的是一对儿。」',
      options: [
        {
          label: '由着莺儿说下去',
          canon: true,
          result: '「不离不弃，芳龄永继。」宝玉念了两遍，笑道果然是一对儿。消息不知怎的，传遍了两府。',
          effects: { ti: 8 },
        },
        {
          label: '嗔莺儿，掩住金锁',
          result: '你红了脸，叫莺儿去倒茶。黛玉恰好走来，看了你一眼。',
          effects: { ben: 5 },
        },
        {
          label: '大大方方给他看，只当是个玩物',
          result: '你笑说是个和尚给的，不过图个吉利，倒叫这事显得平常了。',
          effects: { de: 3, ben: 3 },
        },
      ],
    },
    {
      id: 'pudie',
      title: '滴翠亭扑蝶',
      chapter: '第二十七回',
      text: '你追一双玉色蝴蝶到滴翠亭边，听见亭里小红和坠儿在说私话，又说要推开窗子看看外头有没有人。',
      options: [
        {
          label: '故意放重脚步，喊一声「颦儿」',
          canon: true,
          result: '「颦儿，我看你往哪里藏！」两个丫头吓了一跳，只当是林姑娘听了去。你脱了身，心里却有些不安。',
          effects: { ti: 6, de: -2 },
        },
        {
          label: '装没听见，悄悄走开',
          result: '你把扇子收起来，绕路回去了。那双蝴蝶飞过了池子。',
          effects: { ben: 4 },
        },
        {
          label: '出声劝她们几句',
          result: '你进去说了几句规矩话，两个丫头又羞又怕，再三谢你。',
          effects: { de: 4, ti: 3 },
        },
      ],
    },
    {
      id: 'hongshe',
      title: '羞笼红麝串',
      chapter: '第二十八回',
      text: '元妃端午赏节礼，独你和宝玉的一样，旁人都没有。你心里越发没意思起来，宝玉却非要看你腕上笼着的红麝串子。',
      options: [
        {
          label: '戴着红麝串，褪下来给他看',
          canon: true,
          result: '你生得肌肤丰泽，一时褪不下来。宝玉看着你的手臂，竟呆了。',
          effects: { ti: 8 },
        },
        {
          label: '收进匣子里，不戴',
          result: '你把红麝串锁进匣子。有些恩典，戴在身上太重了。',
          effects: { ben: 6 },
        },
        {
          label: '送去给黛玉',
          result: '黛玉没要，倒对你笑了一笑。那一笑，比收下还难得。',
          effects: { ben: 4, de: 3 },
        },
      ],
    },
    {
      id: 'pangxie',
      title: '螃蟹宴',
      chapter: '第三十七回',
      text: '湘云要做东起诗社，可她在家里做不得主，一个月几串钱的月例，哪里够请客。',
      options: [
        {
          label: '替她张罗，从自家铺子里要螃蟹',
          canon: true,
          result: '几大篓肥螃蟹、几坛好酒，请了老太太和满园子的人。湘云感激得什么似的。',
          effects: { de: 6, ti: 4 },
        },
        {
          label: '叫她自己量力而行',
          result: '湘云办了个小小的社，几样点心，倒也尽兴。',
          effects: { ben: 4 },
        },
        {
          label: '拉黛玉一同凑份子',
          result: '三个人凑了一桌，你和黛玉头一回一同做东。',
          effects: { ben: 3, de: 3 },
        },
      ],
    },
    {
      id: 'lanyan',
      title: '兰言解疑癖',
      chapter: '第四十二回',
      text: '行酒令时黛玉随口说了《西厢》《牡丹亭》里的句子，旁人没留意，你却听出来了。散了席，你叫她到蘅芜苑来。',
      options: [
        {
          label: '推心置腹，说自己小时候也偷看过',
          canon: true,
          result: '「我也是个淘气的。」你把小时候的事说了，黛玉垂头吃茶，心下暗伏。从此你们好了。',
          effects: { ben: 5, de: 5 },
        },
        {
          label: '讲一番女孩儿家的道理',
          result: '你说得句句在理，黛玉也应着。只是说完了，屋里静得很。',
          effects: { ti: 6, de: 2 },
        },
        {
          label: '一笑放过，不提此事',
          result: '你只当没听见。各人有各人的书，各人有各人的心。',
          effects: { ben: 2 },
        },
      ],
    },
    {
      id: 'gege',
      title: '哥哥的话',
      chapter: '第三十四回',
      text: '宝玉挨了打，薛蟠疑心是自己连累的，急得口不择言：「你那金要拣有玉的才可配，你留了心，见宝玉有那劳什子，你自然如今行动护着他。」',
      options: [
        {
          label: '回房哭了一夜',
          canon: true,
          result: '次日眼睛肿着去请安，黛玉在背后说你「便是哭出两缸眼泪来，也医不好棒疮」。你听见了，没回头。',
          effects: { ben: 8 },
        },
        {
          label: '照常梳洗请安',
          result: '你像什么都没发生过一样，到老太太和太太跟前去了。只有莺儿知道你一夜没睡。',
          effects: { ti: 6, de: 3 },
        },
        {
          label: '劝母亲好生管教哥哥',
          result: '你说话不重，薛姨妈却听进去了。薛蟠第二日给你赔了不是，还要给你打新项圈。',
          effects: { de: 5, ti: 2 },
        },
      ],
    },
    {
      id: 'dali',
      title: '出闺成大礼',
      chapter: '第九十七回',
      text: '贾府来提亲，太太和姨妈都已说定了。宝玉病得糊里糊涂，林姑娘那边听说也病重了。母亲问你的意思，你低着头，手里的帕子绞了又绞。',
      options: [
        {
          label: '母亲做主，我无话说',
          canon: true,
          result: '「女儿家的终身，原该由父母做主。」你说完，便回房去了。',
          effects: { ti: 6 },
        },
        {
          label: '推了这门亲事',
          result: '「这金玉之说，原是外人编的。」母亲愣了半晌，到底依了你。',
          effects: { ben: 10 },
          flag: 'refuse',
        },
        {
          label: '先等宝玉病好，问他自己的意思',
          result: '你托人传话：等宝玉醒过来，再说不迟。',
          effects: { ben: 4, ti: 4 },
        },
      ],
    },
  ],
  endings: [
    {
      id: 'jinyu',
      title: '金玉成婚',
      source: '程高本',
      basis: '第九十七至九十八、一百一十九至一百二十回',
      hint: '每回选标着「原作」的。',
      text: '盖头掀开，宝玉见是你，哭着要找林妹妹。后来他中了举，却在考场外随一僧一道走了。你怀着他的孩子，守着这一座越来越空的院子，把家里的事一件件料理妥当。',
      verse: '纵然是齐眉举案，到底意难平。',
    },
    {
      id: 'xuemai',
      title: '金簪雪里埋',
      source: '判词·脂批',
      basis: '据判词「金簪雪里埋」与脂批推测',
      hint: '每回选标着「原作」的，只是「金玉之说」选「嗔莺儿，掩住金锁」，「羞笼红麝串」选「收进匣子里，不戴」。',
      text: '成婚后家道一日不如一日，宝玉终究撒手走了。冬夜里你独坐灯下，金锁冰凉，窗外的雪一层一层压下来。好风终没有来。',
      verse: '可叹停机德，堪怜咏絮才。玉带林中挂，金簪雪里埋。',
    },
    {
      id: 'hengwu',
      title: '蘅芜自持',
      source: '架空',
      basis: '推掉婚事、本心重于体面时可得',
      hint: '每回选标着「原作」的，只是「羞笼红麝串」选「收进匣子里，不戴」，「出闺成大礼」选「推了这门亲事」。',
      text: '你推了金玉之说，回到薛家，把几处铺子都接了过来。有人说你傻，放着荣府的二奶奶不做。你只笑笑，在蘅芜苑带出来的那盆冷香草，年年开着白花。',
      verse: '任他金玉成虚话，自有冷香不染尘。',
    },
    {
      id: 'haofeng',
      title: '好风凭借力',
      source: '架空',
      basis: '从未失衡、才德俱足时可得',
      hint: '每回选标着「原作」的，只是「滴翠亭扑蝶」选「出声劝她们几句」，「哥哥的话」选「劝母亲好生管教哥哥」。',
      text: '你一路走来，本心与体面从没偏过。两府败落时，是你出面变卖产业、安顿老小，又替宝玉还清了外头的债。人都说薛家姑娘是真宰相之才。你想起那年的柳絮词，原来好风是要自己去借的。',
      verse: '好风凭借力，送我上青云。',
    },
  ],
  resolveEnding: (run) => {
    const s = run.stats;
    if (s.de >= 50) return 'haofeng';
    if (has(run, 'refuse') && s.ben > s.ti) return 'hengwu';
    if (s.ti >= s.ben) return 'jinyu';
    return 'xuemai';
  },
};
