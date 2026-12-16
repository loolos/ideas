import { has } from '../engine';
import type { CharacterDef } from '../types';

export const qingwen: CharacterDef = {
  id: 'qingwen',
  name: '晴雯',
  epithet: '心比天高',
  mechanic: '风流灵巧招人怨',
  howTo:
    '你是怡红院里最伶俐的丫头，针线第一，嘴也第一。八回里每一回三种做法：顶回去，忍下来，还是另想法子。谗言一句一句地攒着，你听得见。',
  stats: [
    { key: 'qi', label: '心气', max: 100 },
    { key: 'chan', label: '谗言', max: 12, bad: 'high' },
    { key: 'yi', label: '手艺', max: 100 },
    { key: 'bao', label: '补裘', max: 1, hidden: true },
    { key: 'zhu', label: '被逐', max: 1, hidden: true },
  ],
  initial: { qi: 40, chan: 1, yi: 40, bao: 0, zhu: 0 },
  events: [
    {
      id: 'sishan',
      title: '撕扇子作千金一笑',
      chapter: '第三十一回',
      text: '端午节下，宝玉心里不自在。你替他换衣裳，失手把扇子跌在地下，将股子跌折。他叹道：「蠢才，蠢才！将来怎么样？」',
      options: [
        {
          label: '顶回去：「二爷近来气大得很」',
          canon: true,
          result: '你冷笑着把话一句句顶回去，袭人来劝也被你噎住。晚间宝玉却笑嘻嘻地递来扇子，由你撕着玩，嗤嗤几声，好不痛快。',
          effects: { qi: 10, chan: 1 },
        },
        {
          label: '低头认个错',
          result: '你忍着委屈说是自己不小心。宝玉反倒不好意思，夜里又来哄你。',
          effects: { qi: -5 },
        },
        {
          label: '一句不说，转身出去',
          result: '你扭头走了，在廊下站了半日。这一场气，谁也没赢。',
          effects: { qi: 3 },
        },
      ],
    },
    {
      id: 'yongyi',
      title: '胡庸医乱用虎狼药',
      chapter: '第五十一回',
      text: '冬夜你只穿着小袄出去吓麝月，受了风寒，次日便发起烧来。宝玉怕太太知道，悄悄从后门请了个大夫来，方子上却开着枳实、麻黄。',
      options: [
        {
          label: '叫宝玉把方子撕了，另请王太医',
          canon: true,
          result: '宝玉一看也恼了，另请了王太医。药换了，病慢慢好起来，只是闹得院里人人都知道。',
          effects: { qi: 4, chan: 1 },
        },
        {
          label: '悄悄挨着，别惊动上头',
          result: '你蒙着被子发汗，一声不吭。病好得慢些，倒没人嚼舌头。',
          effects: { qi: -3, yi: -3 },
        },
        {
          label: '强撑着起来做活',
          result: '你烧得两颊通红，还在灯下赶针线。袭人回来看见，夺了你手里的绷子。',
          effects: { yi: 6, qi: 2 },
        },
      ],
    },
    {
      id: 'zhuier',
      title: '坠儿偷镯',
      chapter: '第五十二回',
      text: '平儿悄悄来说，丢的那只虾须镯是你们院里的小丫头坠儿偷的，又嘱咐别声张，怕宝玉没脸。你听了，气得蛾眉倒蹙，凤眼圆睁。',
      options: [
        {
          label: '叫坠儿进来，拿簪子戳她的手，撵出去',
          canon: true,
          result: '你一把拉过坠儿，拿一丈青向她手上乱戳，当日便叫她娘领了出去。坠儿娘临走嘴里不干不净。',
          effects: { qi: 8, chan: 2 },
        },
        {
          label: '告诉麝月，悄悄处置',
          result: '麝月寻个由头把坠儿打发了，院里没起风波。',
          effects: { qi: 2 },
        },
        {
          label: '依平儿的话，瞒下不提',
          result: '你憋着一口气，看坠儿照旧进进出出，心里像扎了根刺。',
          effects: { qi: -4, chan: -1 },
        },
      ],
    },
    {
      id: 'queqiu',
      title: '勇晴雯病补雀金裘',
      chapter: '第五十二回',
      text: '老太太给宝玉的雀金裘烧了个洞，外头的能干织补匠人都不认得这是什么，明日偏偏又要穿。你病还没好，听了这话，翻身坐起来。',
      options: [
        {
          label: '拿来，我来补',
          canon: true,
          result: '你挽了头发，披了衣裳，界线、织补，补两针看看，歇一歇。直补到自鸣钟敲了四下，「补虽补了，到底不像，我也再不能了」，便身不由己倒下了。',
          effects: { yi: 15, qi: 6 },
        },
        {
          label: '指点麝月去补',
          result: '你躺在床上一针一线地教，麝月补得歪歪扭扭，总算能穿出去。',
          effects: { yi: 5 },
        },
        {
          label: '病着呢，叫他另想法子',
          result: '宝玉只好告病不出门。老太太那里问起来，好在没人怪到你头上。',
          effects: { qi: -4 },
        },
      ],
    },
    {
      id: 'yeyan',
      title: '寿怡红群芳开夜宴',
      chapter: '第六十三回',
      text: '宝玉生日，怡红院的丫头们凑了份子，关了院门，请姑娘们来行花名签酒令。你是凑钱最多的一个，这会儿正坐在炕沿上掷骰子。',
      options: [
        {
          label: '尽兴喝个够，唱曲占花名',
          canon: true,
          result: '直闹到四更天，横七竖八睡了一屋子。第二日林之孝家的来查夜，脸色不大好看。',
          effects: { qi: 8, chan: 1 },
        },
        {
          label: '早些散了，收拾干净',
          result: '你张罗着散了席，杯盘收得齐齐整整，查夜的妈妈挑不出错。',
          effects: { chan: -1 },
        },
        {
          label: '借着酒兴，绣个荷包送宝玉',
          result: '旁人都睡了，你还在灯下绣荷包。针脚细密，宝玉拿着爱不释手。',
          effects: { yi: 6 },
        },
      ],
    },
    {
      id: 'zhaojian',
      title: '王夫人召见',
      chapter: '第七十四回',
      text: '王善保家的在太太跟前说，宝玉屋里有个晴雯，仗着生得模样儿比别人标致，一张巧嘴，天天打扮得像个西施。太太当即叫你过去。你才睡了中觉起来，钗軃鬓松。',
      options: [
        {
          label: '就这样去，不必收拾',
          canon: true,
          result: '太太一见你这钗軃鬓松、衫垂带褪的样子，便冷笑道：「好个美人！真像个病西施了。」',
          effects: { qi: 6, chan: 2 },
        },
        {
          label: '换件素净衣裳再去',
          result: '你收拾了一番才过去，低着头一句话也不多说。太太看了半日，没挑出什么来。',
          effects: { chan: -1 },
        },
        {
          label: '说自己不大到宝玉跟前去',
          result: '「我原是跟老太太的人，宝玉屋里的事我不大管。」太太的脸色松了些。',
          effects: { qi: -4, chan: -1 },
        },
      ],
    },
    {
      id: 'chaojian',
      title: '抄检大观园',
      chapter: '第七十四回',
      text: '夜里王善保家的带着人抄到怡红院，袭人她们都自己打开了箱子。轮到你的，那几个婆子已经往这边来了。',
      options: [
        {
          label: '挽着头发闯进来，把箱子倒个底朝天',
          canon: true,
          result: '豁啷一声，箱子底朝天，东西尽数倒出。王善保家的讨了个没趣，紫涨了脸。',
          effects: { qi: 12, chan: 2 },
        },
        {
          label: '自己打开，由她们翻',
          result: '她们翻了一遍，没翻出什么来。你站在一旁，手攥得发白。',
          effects: {},
        },
        {
          label: '赔着笑，请妈妈们手下留情',
          result: '王善保家的得了脸，随手翻了两下便走了。你回身，眼泪掉在箱盖上。',
          effects: { qi: -8, chan: -2 },
        },
      ],
    },
    {
      id: 'fengsheng',
      title: '病中风声',
      chapter: '第七十七回',
      text: '你又病了，四五日水米不曾沾牙。院里悄悄传着，太太要来亲查怡红院，凡是长得好的、嘴巧的，一个也不留。',
      options: [
        {
          label: '求宝玉去太太跟前说情',
          result: '宝玉答应着去了。你躺在枕上，听着外头的脚步声来来去去。',
          flag: 'qiu',
        },
        {
          label: '拿出攒下的体己，自己赎身',
          result: '你把这些年攒的银子、首饰都翻出来，托人去问赎身的价钱。',
          flag: 'shu',
        },
        {
          label: '不求人，自己收拾了出去',
          result: '「我不等她们来撵。」你挣扎着起来，叫人收拾东西。',
          flag: 'leave',
        },
      ],
    },
  ],
  endings: [
    {
      id: 'furong',
      title: '芙蓉女儿',
      source: '原著',
      basis: '第七十七至七十八回，程高本与判词一致',
      hint: '说话太硬，谗言越积越多。',
      text: '太太亲来，把你从炕上拉下来，只许穿贴身衣裳出去。你在姑舅哥哥家的芦席土炕上，喝了一碗咸涩的茶，把两根葱管似的指甲咬下来给了宝玉。当夜便去了。宝玉听小丫头说你做了芙蓉花神，作了一篇长长的诔文。',
      verse: '心比天高，身为下贱。风流灵巧招人怨。',
    },
    {
      id: 'xiufang',
      title: '绣坊娘子',
      source: '架空',
      basis: '手艺极好、自行赎身时可得',
      hint: '多做针线、手艺出众，最后自己赎身。',
      text: '你凭着一手好针线赎了身。在城南赁了两间铺面，门口挂一块小匾：晴记绣坊。雀金裘那样的活计，满京城只你一家接得。宝玉偶尔来坐坐，你照旧骂他呆，只是不再看谁的脸色。',
      verse: '一针补得天边月，从此心高不为奴。',
    },
    {
      id: 'yihong',
      title: '怡红之主',
      source: '架空',
      basis: '谗言少、肯低头求情时可得',
      hint: '少招谗言，最后求宝玉去说情。',
      text: '宝玉跪在太太跟前替你求了情，老太太也说你是她给宝玉的人。这一回没撵成，后来你被收在房里，做了姨娘。只是从此说话做事，总要先想一想。',
      verse: '收起锋芒随分过，霁月难逢也是晴。',
    },
    {
      id: 'ningzhe',
      title: '宁折不弯',
      source: '架空',
      basis: '心气极高、自请出府时可得',
      hint: '心气始终不低，最后自己收拾了出去。',
      text: '你没等人来撵，自己收拾了出去。走时没回头，也没哭。后来有人说在城外见过你，有人说你病好了，也有人说没好。宝玉问遍了人，没有一个说得准。',
      verse: '霁月难逢彩云散，宁折不肯向人弯。',
    },
  ],
  earlyEnd: (run) => (run.stats.zhu >= 1 ? 'furong' : null),
  resolveEnding: (run) => {
    const s = run.stats;
    if (s.chan >= 6) return 'furong';
    if (has(run, 'shu') && s.yi >= 55) return 'xiufang';
    if (has(run, 'leave') && s.qi >= 60) return 'ningzhe';
    if (has(run, 'qiu') && s.chan <= 3) return 'yihong';
    return 'furong';
  },
};
