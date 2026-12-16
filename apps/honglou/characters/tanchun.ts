import { has } from '../engine';
import type { CharacterDef } from '../types';

export const tanchun: CharacterDef = {
  id: 'tanchun',
  name: '贾探春',
  epithet: '兴利除弊',
  mechanic: '才自精明志自高',
  howTo:
    '你是贾府的三姑娘，庶出，却比谁都有主意。凤姐病了，太太叫你理家。七回里每一回三种做法：兴利，除弊，还是给人留情面。',
  stats: [
    { key: 'shou', label: '收益', max: 100 },
    { key: 'xin', label: '人心', max: 100, bad: 'low' },
    { key: 'xinren', label: '信任', max: 100, bad: 'low' },
  ],
  initial: { shou: 5, xin: 50, xinren: 45 },
  whisper: (run) => {
    if (run.stats.xin <= 25) return '侍书悄悄回道：「姑娘，园子里的婆子们背地里说姑娘刻薄呢。」';
    if (run.stats.xinren <= 25) return '王夫人那边的人，近来见了你都只是淡淡的。';
    return null;
  },
  events: [
    {
      id: 'shishe',
      title: '秋爽斋偶结海棠社',
      chapter: '第三十七回',
      text: '你病了几日，好了便想着一件事：园子里这些姐妹，何不起个诗社？你提笔给宝玉写了一个花笺，邀众人来秋爽斋商议。',
      options: [
        {
          label: '自任社主，定下规矩',
          canon: true,
          result: '你立了社规，排了日子，又请李纨做社长。姐妹们都说三妹妹办事爽利。',
          effects: { xin: 6 },
        },
        {
          label: '先禀明太太，再起社',
          result: '太太听了，说姑娘们有正经消遣是好事，还叫人送了果子来。',
          effects: { xinren: 6 },
        },
        {
          label: '请宝钗出主意',
          result: '宝钗替你们想了题目，又备了东道。诗社一开，就有模有样。',
          effects: { xin: 3, xinren: 3 },
        },
      ],
    },
    {
      id: 'lijia',
      title: '辱亲女愚妾争闲气',
      chapter: '第五十五回',
      text: '凤姐小产了，太太叫你和李纨暂管家务。头一件事，便是你舅舅赵国基死了，该赏多少银子。吴新登家的站在下面，等着看你的笑话。',
      options: [
        {
          label: '查旧例，只赏二十两',
          canon: true,
          result: '赵姨娘来哭闹：「你舅舅死了，你多给二三十两银子，难道太太就不依你？」你红了眼圈，到底照例办了。',
          effects: { xinren: 8, xin: 3 },
        },
        {
          label: '念着生母，多赏些',
          result: '赵姨娘满意了，可府里的人都说：到底是姨娘养的，偏着自己人。',
          effects: { xinren: -6, xin: -3 },
        },
        {
          label: '叫吴新登家的先把旧账拿来',
          result: '你一页页翻了，一边翻一边问，吴新登家的出了一头汗。从此再没人敢糊弄你。',
          effects: { xinren: 4, xin: 2 },
        },
      ],
    },
    {
      id: 'xingli',
      title: '敏探春兴利除宿弊',
      chapter: '第五十六回',
      text: '你去赖大家的花园逛了一回，见他们园子里的花草竹木都包给了人，一年竟有二百两的出息。回来看大观园，这么大的地方，白白荒着。',
      options: [
        {
          label: '把各处都包出去，越多越好',
          result: '你算了一笔账，说给李纨和宝钗听。宝钗笑你「真真是个利害人」。',
          effects: { shou: 5, xin: -2 },
        },
        {
          label: '先挑两三处试一试',
          result: '你不急着全包出去，先叫几个老成的婆子试着做。',
          effects: { xin: 3 },
        },
        {
          label: '让宝钗想个周全法子',
          canon: true,
          result: '宝钗说，包出去的人得了利，也该分些给园里不得差事的婆子。众人都说好。',
          effects: { xin: 5, xinren: 2 },
        },
      ],
    },
    {
      id: 'molifen',
      title: '茉莉粉替去蔷薇硝',
      chapter: '第六十回',
      text: '赵姨娘听说芳官拿茉莉粉充蔷薇硝哄了贾环，气冲冲地跑到怡红院，照着芳官脸上就是两个耳刮子。一群小戏子扑上来，把她围在当中。',
      options: [
        {
          label: '把赵姨娘请回去，好好说一番',
          canon: true,
          result: '「那些小丫头子们原是些顽意儿，喜欢呢，和他说说笑笑；不喜欢便可以不理他。」赵姨娘闭了口，众人心里都服你。',
          effects: { xin: 6, xinren: 2 },
        },
        {
          label: '护着姨娘，责罚芳官',
          result: '你罚了芳官，赵姨娘得意洋洋地走了。可园子里的丫头们，看你的眼神都变了。',
          effects: { xin: -6, xinren: -2 },
        },
        {
          label: '躲开不管',
          result: '尤氏、李纨来劝开了。你在秋爽斋里坐着，心里堵得慌。',
          effects: { xin: -2 },
        },
      ],
    },
    {
      id: 'chaojian',
      title: '抄检大观园',
      chapter: '第七十四回',
      text: '凤姐带着王善保家的抄到秋爽斋，你命众丫头秉烛开门而待。王善保家的仗着是邢夫人的陪房，竟伸手来拉你的衣襟。',
      options: [
        {
          label: '抬手就是一记耳光',
          canon: true,
          result: '「你是什么东西，敢来拉扯我的衣裳！」满屋子鸦雀无声。你又说：「可知这样大族人家，若从外头杀来，一时是杀不死的……必须先从家里自杀自灭起来，才能一败涂地！」',
          effects: { xin: 10, xinren: -4 },
        },
        {
          label: '由她们翻，一言不发',
          result: '她们把你的箱笼翻了一遍，什么也没找到。你坐在灯下，脸色冷得像冰。',
          effects: { xinren: 3, xin: -3 },
        },
        {
          label: '只许搜我，不许搜我的丫头',
          result: '「我的东西倒许你们搜阅，要想搜我的丫头，这却不能。」凤姐陪着笑，草草收了场。',
          effects: { xin: 6 },
        },
      ],
    },
    {
      id: 'zhuangyuan',
      title: '园中账目',
      chapter: '第五十六至七十五回',
      text: '包出去的地方年底要交账了。有婆子来说，承包的那几家不肯分利给旁人，园子里吵成一团。太太也问：这一年究竟省下多少银子？',
      options: [
        {
          label: '亲自查账，按约分利',
          result: '你把账一笔笔对清，该分的分了，该罚的罚了。太太看了账本，点了点头。',
          effects: { xinren: 6, xin: 3 },
        },
        {
          label: '多收些，好给太太交差',
          result: '你叫承包的多交了一成。银子好看了，人心却散了些。',
          effects: { shou: 8, xin: -6 },
        },
        {
          label: '少收些，让婆子们过个好年',
          result: '婆子们念你的好，太太却说你心太软。',
          effects: { xin: 6, xinren: -3 },
        },
      ],
    },
    {
      id: 'yuanjia',
      title: '远嫁之议',
      chapter: '第一百回',
      text: '老爷从外头来信，说海疆有一位镇守的官员，想为儿子求娶你。你听了，在窗下坐了很久，窗外的风筝线断了，一只凤凰风筝飘远了。',
      options: [
        {
          label: '应下这门亲事',
          canon: true,
          result: '「我若是个男人，可以出得去，我必早走了，立一番事业。」如今，也算出去了。',
          flag: 'yuanjia',
        },
        {
          label: '求老太太把你留在家里',
          result: '你跪在老太太跟前，说家里正是用人的时候。',
          flag: 'stay',
        },
        {
          label: '自请远嫁，要去看看外头的天地',
          result: '你亲自去回了老爷：「这门亲事，女儿愿意。」',
          flag: 'zi',
        },
      ],
    },
  ],
  endings: [
    {
      id: 'huijing',
      title: '远嫁海疆',
      source: '程高本',
      basis: '第一百、一百一十九回',
      hint: '每回选标着「原作」的，没标的选第一项。',
      text: '你嫁给了海疆官员之子。几年后随夫回京省亲，丰采更胜往时。贾府已大不如前，你看着旧园子，只觉恍如隔世，住了几日，又回海疆去了。',
      verse: '才自精明志自高，生于末世运偏消。',
    },
    {
      id: 'qingming',
      title: '清明涕送',
      source: '判词·脂批',
      basis: '据判词「清明涕送江边望，千里东风一梦遥」推测',
      hint: '每回选标着「原作」的，没标的选第一项，只是「辱亲女愚妾争闲气」选「念着生母，多赏些」。',
      text: '清明时节，你在江边上了船，一家人站在岸上哭着送你。船走远了，故乡也远了。此后千里迢迢，你再没回来过。',
      verse: '清明涕送江边望，千里东风一梦遥。',
    },
    {
      id: 'dangjia',
      title: '当家三姑娘',
      source: '架空',
      basis: '留在家中，收益、人心、信任俱足时可得',
      hint: '每回选标着「原作」的，没标的选第一项，只是「敏探春兴利除宿弊」选「把各处都包出去，越多越好」，「远嫁之议」选「求老太太把你留在家里」。',
      text: '老太太把对牌交到你手里。你把园子的法子推到了整个府里，裁冗员，清旧账，贾府竟一年年缓了过来。赵姨娘逢人便说：这是我养的女儿。',
      verse: '一支对牌定乾坤，末世偏生补天人。',
    },
    {
      id: 'wangfei',
      title: '海疆王妃',
      source: '架空',
      basis: '自请远嫁、收益有成时可得',
      hint: '每回选标着「原作」的，没标的选第一项，只是「敏探春兴利除宿弊」选「把各处都包出去，越多越好」，「远嫁之议」选「自请远嫁，要去看看外头的天地」。',
      text: '你嫁到海疆，那边的人说你是从京里来的才女。你把在园子里学到的法子用在了海边的盐场和渔村，几年下来，一方百姓都念你的好。',
      verse: '一帆风雨三千里，海上偏开稻香村。',
    },
    {
      id: 'yibai',
      title: '一败涂地',
      source: '架空',
      basis: '人心与信任双双失尽时',
      hint: '每回选标着「原作」的，没标的选第一项，只是「辱亲女愚妾争闲气」选「念着生母，多赏些」，「敏探春兴利除宿弊」选「把各处都包出去，越多越好」，「茉莉粉替去蔷薇硝」选「护着姨娘，责罚芳官」，「园中账目」选「多收些，好给太太交差」。',
      text: '园子里的人都恨你刻薄，太太也不再信你。你说过的话应验了：这样大族人家，是从家里自杀自灭起来，才一败涂地的。只是你没想到，自己也在其中。',
      verse: '兴利未成人先散，秋爽斋前月色寒。',
    },
  ],
  resolveEnding: (run) => {
    const s = run.stats;
    if (s.xin < 50 && s.xinren < 42) return 'yibai';
    if (has(run, 'stay') && s.shou >= 10 && s.xin >= 55 && s.xinren >= 50) return 'dangjia';
    if (has(run, 'zi') && s.shou >= 10) return 'wangfei';
    if (s.xinren >= 50) return 'huijing';
    return 'qingming';
  },
};
