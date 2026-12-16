import { has } from '../engine';
import type { CharacterDef } from '../types';

export const fengjie: CharacterDef = {
  id: 'fengjie',
  name: '王熙凤',
  epithet: '机关算尽',
  mechanic: '凡鸟偏从末世来',
  howTo:
    '你是荣国府的琏二奶奶，一府上下的家都在你手里当着。从协理宁国府到抄家那一夜，十回里每一回都有三条路：怎么花银子，怎么待人，怎么护住自己。走到哪一步，由你。',
  stats: [
    { key: 'yin', label: '银两', max: 100, bad: 'low' },
    { key: 'wei', label: '威权', max: 100, bad: 'low' },
    { key: 'xin', label: '人心', max: 100, bad: 'low' },
    { key: 'bing', label: '病体', max: 100, bad: 'high' },
    { key: 'zui', label: '罪证', max: 40, hidden: true },
  ],
  initial: { yin: 60, wei: 50, xin: 50, bing: 10, zui: 0 },
  perTurn: { yin: -3, bing: 4 },
  events: [
    {
      id: 'liulao1',
      title: '刘姥姥一进荣国府',
      chapter: '第六回',
      text: '一个乡下老妪带着外孙板儿，七拐八绕寻到你院里，说是王家的远亲，话未出口脸先红了。你端着手炉，慢慢拨那灰，心里早明白她是来打秋风的。',
      options: [
        {
          label: '给她二十两银子，再添一吊雇车钱',
          canon: true,
          result: '「这是给丫头们做衣裳的二十两，你先拿去。」刘姥姥千恩万谢地去了，这份人情，你记下，她也记下了。',
          effects: { yin: -5, xin: 6 },
          flag: 'liulao',
        },
        {
          label: '打发几百钱了事',
          result: '几百钱也是钱。老妪讪讪地去了，府里的人只道二奶奶还算周全。',
          effects: { yin: -1, xin: -1 },
        },
        {
          label: '叫周瑞家的回了，说今日不得闲',
          result: '你连面也没露。下人们看在眼里：二奶奶的门槛，不是谁都跨得进的。',
          effects: { wei: 3, xin: -4 },
        },
      ],
    },
    {
      id: 'jiarui',
      title: '毒设相思局',
      chapter: '第十一至十二回',
      text: '贾瑞在宁府园中拦住你，眼神黏腻，言语轻薄。你面上含笑，心里已经冷了半截。这人若不给些教训，日后只怕更不成体统。',
      options: [
        {
          label: '假意相约，设局狠狠惩治',
          canon: true,
          result: '穿堂里一夜寒风，一桶屎尿，一张欠条。贾瑞从此病倒，府里再没人敢对你动歪心思。',
          effects: { wei: 6, xin: -3 },
        },
        {
          label: '告知尤氏，叫他家里严加管束',
          result: '尤氏应了，贾代儒把孙子打了一顿。事情悄悄过去，你落了个识大体的名声。',
          effects: { wei: 2, xin: 3 },
        },
        {
          label: '一笑置之，避开便是',
          result: '你躲了几回，他倒越发胆大。底下人窃窃私语，说二奶奶也有拿不住的人。',
          effects: { wei: -5 },
        },
      ],
    },
    {
      id: 'xieli',
      title: '协理宁国府',
      chapter: '第十三至十四回',
      text: '秦可卿殁了，宁府上下乱作一团。贾珍亲来求你过去理事，那边仆妇懒散惯了，冒领的、推诿的、偷闲的，样样都有。这是你立威的时候，也是累死人的差事。',
      options: [
        {
          label: '立下规矩，迟到者当众打二十板',
          canon: true,
          result: '头一日便打了一个。此后点卯无人敢迟，宁府众人都知道了凤姐的厉害。只是你回来时，腰都直不起了。',
          effects: { wei: 12, xin: -6, bing: 6 },
        },
        {
          label: '宽严相济，按册分派各司其职',
          result: '你把人分作几班，各管一摊，赏罚分明。丧事办得体面，两府都赞你能干。',
          effects: { wei: 6, xin: 3, bing: 4 },
        },
        {
          label: '推说身子不爽，不去揽这差事',
          result: '你歇了个把月，倒是养得脸色红润。只是老太太面前，少了一回出头的机会。',
          effects: { wei: -6, bing: -3 },
        },
      ],
    },
    {
      id: 'tiekansi',
      title: '弄权铁槛寺',
      chapter: '第十五回',
      text: '送殡歇在馒头庵，老尼净虚凑过来，说长安有户张家想退了守备家的亲，求府里修书一封，事成谢银三千两。你本不信什么阴司报应，这三千两又来得太容易。',
      options: [
        {
          label: '收下三千两，借贾琏名帖修书',
          canon: true,
          result: '书信一到，守备家只得退亲。银子落了袋，你却不知，那一对年轻人日后双双寻了短见。',
          effects: { yin: 20, wei: 4, zui: 3 },
        },
        {
          label: '一口回绝，不沾这浑水',
          result: '净虚碰了一鼻子灰。你心里倒也清净，只是那三千两，想起来终究有些可惜。',
          effects: { xin: 3 },
        },
        {
          label: '只收一千两，叫人去说合说合',
          result: '你只托人递了句话，事情没办利落，银子却也收了一千。',
          effects: { yin: 8, zui: 2 },
        },
      ],
    },
    {
      id: 'liulao2',
      title: '刘姥姥二进 · 巧姐得名',
      chapter: '第四十二回',
      text: '刘姥姥又来了，这回带了满车瓜菜，把老太太哄得前仰后合。你的大姐儿生得弱，正愁没个好名字压一压。',
      options: [
        {
          label: '请姥姥给大姐儿取个名字',
          canon: true,
          result: '「就叫她巧哥儿。日后遇难成祥，逢凶化吉，都从这巧字上来。」你听了，心里莫名一动。',
          effects: { xin: 4 },
          flag: 'qiaojie',
        },
        {
          label: '留她多住几日，陪老太太取乐',
          result: '一连几日笑声不断，老太太高兴，你也跟着得了脸面。',
          effects: { wei: 3, xin: 2 },
        },
        {
          label: '备些东西，早早打发她回去',
          result: '你忙着理家，没空陪一个村妪说笑。刘姥姥识趣地走了。',
          effects: { xin: -3 },
        },
      ],
    },
    {
      id: 'shengri',
      title: '变生不测凤姐泼醋',
      chapter: '第四十四回',
      text: '生辰酒吃到一半，你回房歇息，却撞见贾琏和鲍二家的在屋里，满口说着巴不得你早死。你手里的帕子都攥皱了。',
      options: [
        {
          label: '当场打进去，大闹一场',
          canon: true,
          result: '一屋子砸得稀烂，平儿也挨了打。闹到老太太跟前，贾琏灰头土脸地赔了罪。你出了气，也伤了身。',
          effects: { wei: 4, xin: -6, bing: 5 },
        },
        {
          label: '忍住，回去哭给老太太听',
          result: '老太太做主，第二日贾琏当众给你作揖赔礼。众人都说，二奶奶受了委屈。',
          effects: { xin: 4, bing: 3 },
        },
        {
          label: '一声不响，暗暗记下这笔账',
          result: '你转身走了，谁也不知道你看见了什么。只是从那天起，你看贾琏的眼神变了。',
          effects: { wei: 3, xin: -2 },
        },
      ],
    },
    {
      id: 'xiaoyue',
      title: '小月',
      chapter: '第五十五回',
      text: '年下事多，你一个月没好好歇过，竟小产了。太医说须静养一两个月，可府里大小事务，离了你只怕要乱。',
      options: [
        {
          label: '硬撑着照旧理事',
          result: '你躺在床上也要听人回话，一样一样地批。府里没乱，你的脸色却一天比一天黄。',
          effects: { wei: 6, bing: 15 },
        },
        {
          label: '交给探春、李纨、宝钗暂管',
          canon: true,
          result: '三姑娘竟管得井井有条，还兴了几样新利。你躺着听说，又喜又有些不是滋味。',
          effects: { bing: -10, wei: -5 },
        },
        {
          label: '一面养病，一面叫平儿传话',
          result: '大事你拿主意，小事平儿料理。病好得慢些，权柄却没丢。',
          effects: { bing: -4, wei: 1 },
        },
      ],
    },
    {
      id: 'youerjie',
      title: '尤二姐',
      chapter: '第六十八至六十九回',
      text: '贾琏在外头偷偷娶了尤二姐，安置在小花枝巷。消息传到你耳中时，那边已经过了大半年的日子。',
      options: [
        {
          label: '笑脸接她进府，再借秋桐的刀',
          canon: true,
          result: '你把她接进来，好吃好喝，背地里却叫秋桐日日辱骂。尤二姐吞金那夜，你在屋里念了一声佛。',
          effects: { wei: 6, xin: -10, zui: 3 },
        },
        {
          label: '接进府来，好生相待',
          result: '你压下心头那口气，真心待她。下人们都说二奶奶变了，贾琏也对你敬重了几分。',
          effects: { xin: 8, wei: -6 },
        },
        {
          label: '大闹宁国府，讹一笔银子',
          result: '你哭着撞进尤氏怀里，又是骂又是闹，末了贾珍赔出五百两银子。',
          effects: { yin: 10, wei: 4, xin: -5, zui: 2 },
        },
      ],
    },
    {
      id: 'chaojian',
      title: '抄检大观园',
      chapter: '第七十四回',
      text: '园里拾出一个绣春囊，太太气得发抖，命你带人连夜抄检。王善保家的跃跃欲试，各房姑娘们却都还睡着。',
      options: [
        {
          label: '亲自领头，一处处狠抄',
          result: '箱笼翻得满地。探春当众给了王善保家的一耳光，冷冷看你。你知道，这园子的心散了。',
          effects: { wei: 6, xin: -8 },
        },
        {
          label: '虚应故事，护着姑娘们',
          canon: true,
          result: '你只叫人随便翻翻，遇着姑娘们的东西便说「这是小姐的，不必看」。太太那里交了差，园里人也记你的好。',
          effects: { xin: 6, wei: -3 },
        },
        {
          label: '推说身上不好，叫王善保家的自去',
          result: '你躲在屋里，听着外头吵吵嚷嚷。抄得一团糟，罪名却也落不到你头上。',
          effects: { bing: -3, wei: -4 },
        },
      ],
    },
    {
      id: 'qingdao',
      title: '大厦将倾',
      chapter: '第一百零五回前',
      text: '宫里元妃薨了，外头风声一日紧过一日。有人说朝中在查贾家的旧账。你翻着那几本放利钱的私账，烛火在纸上一跳一跳。',
      options: [
        {
          label: '照旧放利，撑住这个门面',
          canon: true,
          result: '门面要紧，银子更要紧。你把私账锁进箱底，又放出去一笔。',
          effects: { yin: 15, zui: 3 },
        },
        {
          label: '停了利钱，把巧姐托给刘姥姥',
          result: '你连夜收回了能收的利钱，烧了私账，又悄悄托人给刘姥姥捎了信。',
          effects: { yin: -15 },
          flag: 'retreat',
        },
        {
          label: '拼尽气力，上下周旋',
          result: '你四处打点，赔笑求情，人前强撑，人后咯血。',
          effects: { wei: 5, xin: 5, bing: 10 },
        },
      ],
    },
  ],
  endings: [
    {
      id: 'lihuan',
      title: '历幻返金陵',
      source: '程高本',
      basis: '第一百零六、一百一十三至一百一十四回',
      hint: '每回选标着「原作」的。',
      text: '抄家时，放利钱的文书一并抄了出来。你失了势，老太太也护不住你。一病不起之际，恍惚见秦可卿来引路，说该回金陵去了。众人只道二奶奶病死了，却不知你一身机关，原来都算给了别人。',
      verse: '机关算尽太聪明，反算了卿卿性命。',
    },
    {
      id: 'kuxiang',
      title: '哭向金陵',
      source: '判词·脂批',
      basis: '据判词「一从二令三人木」与脂批推测',
      hint: '每回选标着「原作」的，只是「协理宁国府」选「推说身子不爽，不去揽这差事」。',
      text: '罪证一桩桩败露，贾琏一纸休书，你抱着巧姐哭回金陵王家。昔日脂粉堆里杀伐决断的凤辣子，到头来连个落脚处，也要看人眼色。',
      verse: '一从二令三人木，哭向金陵事更哀。',
    },
    {
      id: 'tuiyin',
      title: '急流勇退',
      source: '架空',
      basis: '提前停贷、罪证未露时可得',
      hint: '每回选标着「原作」的，只是「尤二姐」选「接进府来，好生相待」，「大厦将倾」选「停了利钱，把巧姐托给刘姥姥」。',
      text: '你在大厦倾颓之前停了利钱，把账目一笔笔理清，又把巧姐托付给乡下的刘姥姥。官差来时，账上竟无一处可拿的错。你带着平儿回到金陵，种几亩薄田，夜里倒也睡得安稳。',
      verse: '收拾机关归故里，一犁春雨胜珠围。',
    },
    {
      id: 'zhongxing',
      title: '中兴荣府',
      source: '架空',
      basis: '银两、威权、人心俱足且手脚干净时可得',
      hint: '每回选标着「原作」的，只是「尤二姐」选「接进府来，好生相待」，「大厦将倾」选「拼尽气力，上下周旋」。',
      text: '银钱、威权、人心，你竟三样都攥在了手里，账上清清白白。贾府没有败。老太太临终把对牌交到你手里：「这个家，从此是你的了。」',
      verse: '脂粉丛中真宰相，一身撑起百年家。',
    },
  ],
  whisper: (run) => {
    if (run.stats.zui >= 5) return '平儿压低了声音：「奶奶，外头放的那些利钱，怕是有人在打听了。」';
    if (run.stats.bing >= 75) return '你对着镜子，见自己两颊蜡黄，眼下青黑。';
    return null;
  },
  earlyEnd: (run) => (run.stats.bing >= 100 ? 'lihuan' : null),
  resolveEnding: (run) => {
    const s = run.stats;
    if (s.yin >= 40 && s.wei >= 60 && s.xin >= 55 && s.zui <= 3) return 'zhongxing';
    if (has(run, 'retreat') && s.zui < 6) return 'tuiyin';
    // Exposed but still on her feet: divorced (判词). Worn out by illness: dies (程高本).
    if (s.zui >= 6 && s.bing < 45) return 'kuxiang';
    return 'lihuan';
  },
};
