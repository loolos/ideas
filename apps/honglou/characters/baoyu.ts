import { has } from '../engine';
import type { CharacterDef, RunState } from '../types';

const PEOPLE = ['dai', 'chai', 'xi', 'qing', 'yun'].map((key) => ({ key }));

/** True when `key` has the highest affection of the five. */
const favourite = (run: RunState, key: string) => PEOPLE.every((p) => run.stats[p.key] <= run.stats[key]);

export const baoyu: CharacterDef = {
  id: 'baoyu',
  name: '贾宝玉',
  epithet: '怡红心事',
  mechanic: '无故寻愁觅恨',
  howTo:
    '你是衔玉而生的贾宝玉。父亲要你读书，园子里的姐妹要你陪着，你的心却只有一颗。九回里每一回三条路，走向的是金榜、是木石，还是悬崖撒手。',
  stats: [
    { key: 'fu', label: '父命', max: 100, bad: 'low' },
    { key: 'chi', label: '痴性', max: 100 },
    { key: 'dai', label: '黛玉', max: 100, bar: false },
    { key: 'chai', label: '宝钗', max: 100, bar: false },
    { key: 'xi', label: '袭人', max: 100, bar: false },
    { key: 'qing', label: '晴雯', max: 100, bar: false },
    { key: 'yun', label: '湘云', max: 100, bar: false },
  ],
  initial: { fu: 40, chi: 20, dai: 40, chai: 35, xi: 40, qing: 35, yun: 30 },
  whisper: (run) => (run.stats.fu <= 20 ? '小厮焙茗悄悄说：「二爷，老爷这几日问了好几回功课了。」' : null),
  events: [
    {
      id: 'taixu',
      title: '神游太虚境',
      chapter: '第五回',
      text: '你在秦可卿房里睡中觉，梦里随一位仙姑到了太虚幻境。薄命司里一橱一橱的册子，仙姑又叫人演了十二支《红楼梦》曲子给你听。',
      options: [
        {
          label: '翻开册子，一页页细看',
          canon: true,
          result: '画儿、判词，你看了半天也不解，只觉得心里酸酸的。仙姑把册子合上了。',
          effects: { chi: 8 },
        },
        {
          label: '只顾听曲，不求甚解',
          result: '曲子一支支唱完，你听得昏昏欲睡。醒来只记得「好一似食尽鸟投林」。',
          effects: { chi: 3, fu: 2 },
        },
        {
          label: '醒来，袭人在旁替你系衣带',
          result: '你红着脸拉住袭人，把梦里的事悄悄说给她听。',
          effects: { xi: 10 },
        },
      ],
    },
    {
      id: 'shicai',
      title: '大观园试才题对额',
      chapter: '第十七回',
      text: '园子落成，贾政带着一班清客逛园子题匾额，叫你跟着。走一处，问你一处，你知道答得好也是挨骂，答不好更要挨骂。',
      options: [
        {
          label: '才思泉涌，处处出新',
          canon: true,
          result: '「有凤来仪」「蘅芷清芬」都是你题的。贾政嘴上喝着「无知的业障」，眼里却有几分得意。',
          effects: { fu: 10, chi: 2 },
        },
        {
          label: '在稻香村故意唱反调',
          result: '「此处置一田庄，分明见得人力穿凿扭捏而成。」贾政气得喝命叉出去。',
          effects: { fu: -8, chi: 6 },
        },
        {
          label: '让清客们先说，自己附和',
          result: '一路平平安安逛完，谁也没记住你说了什么。',
          effects: { fu: 3 },
        },
      ],
    },
    {
      id: 'hongshe',
      title: '红麝串',
      chapter: '第二十八回',
      text: '元妃赏的端午节礼，你和宝姐姐的一样。你去看她腕上笼着的红麝串，她褪下来时，你见她雪白一段酥臂，不觉动了念头。黛玉却在门槛上站着，咬着手帕笑。',
      options: [
        {
          label: '看呆了，忘了接串子',
          canon: true,
          result: '宝钗丢下串子走了。黛玉把手帕一甩，打在你眼睛上：「呆雁。」',
          effects: { chai: 8, dai: -6, chi: 3 },
        },
        {
          label: '赶紧追去潇湘馆赔不是',
          result: '你在潇湘馆门口站了半日，黛玉到底开了门。',
          effects: { dai: 8, chai: -3 },
        },
        {
          label: '拉着湘云一起去看戏',
          result: '湘云大笑大说，把你们三个的别扭都说散了。',
          effects: { yun: 8 },
        },
      ],
    },
    {
      id: 'sishan',
      title: '撕扇',
      chapter: '第三十一回',
      text: '晴雯跌了扇子，你说了她两句，她倒把你顶得没话说。袭人来劝，也被她夹枪带棒地刺了。到了晚间，你从外头吃了酒回来，晴雯正在院里乘凉。',
      options: [
        {
          label: '把扇子递给她，由她撕个痛快',
          canon: true,
          result: '嗤嗤几声，扇子撕成了几半。「千金难买一笑」，你看着她笑，自己也笑了。',
          effects: { qing: 10, xi: -3, chi: 3 },
        },
        {
          label: '正色说她几句规矩',
          result: '她冷笑一声，扭身进屋了。袭人倒松了一口气。',
          effects: { qing: -5, xi: 3, fu: 2 },
        },
        {
          label: '叫袭人出来，三人一起说笑',
          result: '袭人和晴雯各自别扭了一会儿，到底都笑了。',
          effects: { xi: 4, qing: 3 },
        },
      ],
    },
    {
      id: 'aida',
      title: '不肖种种大承笞挞',
      chapter: '第三十三回',
      text: '忠顺王府来要琪官，贾环又在一旁告了金钏的状。贾政气得面如金纸，喝命拿大板来，把门都关上，有人传信到里头去，立刻打死。',
      options: [
        {
          label: '咬着牙，一声不认错',
          canon: true,
          result: '板子落下来，你只是不吭声。后来老太太赶来，贾政才住了手。夜里黛玉来了，两眼肿得桃儿一般：「你从此可都改了罢！」',
          effects: { chi: 8, fu: -10, dai: 5 },
        },
        {
          label: '哭着认错求饶',
          result: '你求了几声，板子轻了些。宝钗第二天托着一丸药来，说话时眼圈红了。',
          effects: { fu: 6, chai: 5, chi: -3 },
        },
        {
          label: '叫焙茗快去报老太太',
          result: '老太太来得快，你只挨了十几下。袭人守了你一夜。',
          effects: { xi: 6, fu: -3 },
        },
      ],
    },
    {
      id: 'zuimian',
      title: '憨湘云醉眠芍药裀',
      chapter: '第六十二回',
      text: '你过生日，众人在红香圃吃酒行令，散了席，丫头来说云姑娘不见了。原来她吃醉了，在山石后头的石凳上睡着了，芍药花瓣落了一身。',
      options: [
        {
          label: '去山石后头看她',
          canon: true,
          result: '湘云嘴里还嘟囔着酒令，你笑着替她拂去头上的花瓣。',
          effects: { yun: 10, chi: 3 },
        },
        {
          label: '回去陪黛玉下棋',
          result: '黛玉执白，你执黑，一局还没下完，她先笑了。',
          effects: { dai: 6 },
        },
        {
          label: '回书房温书，免得老爷问',
          result: '外头热闹，你守着灯念书。第二日贾政问起，你竟答上来了。',
          effects: { fu: 8 },
        },
      ],
    },
    {
      id: 'shiyu',
      title: '紫鹃试玉',
      chapter: '第五十七回',
      text: '紫鹃坐在回廊上做针线，说林姑娘明年要回苏州去了，你送她的东西，她都要打点出来还你。你听了，头顶上响了一个焦雷。',
      options: [
        {
          label: '急得痴了，谁也认不得',
          canon: true,
          result: '你眼直手冷，口角流涎，口口声声说「要去连我也带了去」。老太太抱着你哭了半日。',
          effects: { dai: 12, chi: 10, fu: -3 },
        },
        {
          label: '只当紫鹃说笑，不信',
          result: '你笑着说她胡扯，回头却一夜没睡好。',
          effects: { dai: -3 },
        },
        {
          label: '去找宝姐姐问问',
          result: '宝钗听了，叹了口气，说这是紫鹃试你呢。你半信半疑地回去了。',
          effects: { chai: 6, dai: -4 },
        },
      ],
    },
    {
      id: 'qingwen',
      title: '俏丫鬟抱屈夭风流',
      chapter: '第七十七回',
      text: '太太亲到怡红院，把病着的晴雯从炕上拉下来撵了出去，又撵了芳官、四儿。你跟在后头，一句话也不敢说。',
      options: [
        {
          label: '夜里偷偷去她姑舅哥哥家看她',
          canon: true,
          result: '芦席土炕上，晴雯把指甲咬下来塞给你，又和你换了贴身的袄儿。你回来哭了一夜。',
          effects: { qing: 10, chi: 8, fu: -4 },
        },
        {
          label: '求太太开恩',
          result: '太太只说「你不用替她们求情」，转身走了。',
          effects: { qing: 4, fu: -3 },
        },
        {
          label: '不敢吭声',
          result: '你回到屋里，看着晴雯的空床发呆。袭人劝你，你忽然问她：「怎么人人的不是，太太都知道，单不挑出你和麝月秋纹来？」',
          effects: { qing: -6, xi: -4, fu: 3 },
        },
      ],
    },
    {
      id: 'diaobao',
      title: '掉包计',
      chapter: '第九十六至九十七回',
      text: '府里都在张罗你的亲事。凤姐笑嘻嘻地来说：「老爷做主，将林姑娘配了你了。」你一下子明白了，又像没明白。',
      options: [
        {
          label: '去老太太跟前，非林妹妹不娶',
          result: '你跪在地上，把心里的话一句句说出来。',
          flag: 'wantdai',
        },
        {
          label: '听凭老太太、太太做主',
          canon: true,
          result: '你低了头，说一切但凭长辈安排。',
          flag: 'obey',
        },
        {
          label: '谁也不娶，要出门去走走',
          result: '「这园子里的人，一个个都要散了，我还娶什么亲。」',
          flag: 'free',
        },
      ],
    },
  ],
  endings: [
    {
      id: 'zhongju',
      title: '中举出家',
      source: '程高本',
      basis: '第一百一十九至一百二十回',
      hint: '每回选标着「原作」的。',
      text: '你随贾兰进了考场，中了第七名举人，出了考场却不见了。后来贾政在毗陵驿的雪地里见着你，光着头，赤着脚，披一领大红猩猩毡斗篷，向他拜了四拜，随一僧一道飘然而去。',
      verse: '好一似食尽鸟投林，落了片白茫茫大地真干净。',
    },
    {
      id: 'xuanya',
      title: '悬崖撒手',
      source: '判词·脂批',
      basis: '据脂批「宝玉悬崖撒手」「寒冬噎酸齑，雪夜围破毡」推测',
      hint: '每回选标着「原作」的，只是「掉包计」选「去老太太跟前，非林妹妹不娶」。',
      text: '家败之后，你和宝钗住在破屋里，寒冬吃着酸菜，雪夜围着破毡。旧人一个个散了，你终于看破，把一切都撒了手，出家去了。',
      verse: '寒冬噎酸齑，雪夜围破毡。',
    },
    {
      id: 'mushi',
      title: '木石前盟',
      source: '架空',
      basis: '与黛玉最亲、父命不太低、执意求娶时可得',
      hint: '每回选标着「原作」的，只是「俏丫鬟抱屈夭风流」选「求太太开恩」，「掉包计」选「去老太太跟前，非林妹妹不娶」。',
      text: '你在老太太跟前跪了一夜，凤姐的掉包计没有成。洞房里揭开盖头，是林妹妹红着眼睛看你。你说：「你放心。」她说：「我放心。」',
      verse: '一僧一道空劳碌，绛珠神瑛自有缘。',
    },
    {
      id: 'jinyu',
      title: '金玉良缘',
      source: '架空',
      basis: '与宝钗最亲、听凭安排时可得',
      hint: '每回选标着「原作」的，只是「紫鹃试玉」选「只当紫鹃说笑，不信」，「俏丫鬟抱屈夭风流」选「不敢吭声」。',
      text: '你娶了宝姐姐，这一回心里是明白的。她陪你读书，替你理家，日子过得平平稳稳。林妹妹回了苏州，你们时常通信。人人都说是金玉良缘，你也渐渐信了。',
      verse: '金锁玉石原相配，不教雪里埋金簪。',
    },
    {
      id: 'jinbang',
      title: '金榜题名',
      source: '架空',
      basis: '父命极高、痴性极低时可得',
      hint: '每回选标着「原作」的，只是「不肖种种大承笞挞」选「哭着认错求饶」，「紫鹃试玉」选「只当紫鹃说笑，不信」，「俏丫鬟抱屈夭风流」选「不敢吭声」，「掉包计」选「去老太太跟前，非林妹妹不娶」。',
      text: '你收了心，读书、应考、做官，一路做到了侍郎。贾府没有败，因为有了你。只是夜里批完公文，偶尔会想起那个园子，和园子里那些叫不出名字的花。',
      verse: '读得文章换紫袍，园中旧梦付东流。',
    },
    {
      id: 'sanren',
      title: '怡红散人',
      source: '架空',
      basis: '谁也不偏、谁也不娶时可得',
      hint: '每回选标着「原作」的，只是「掉包计」选「谁也不娶，要出门去走走」。',
      text: '你谁也没娶，搬出了府，在城南开了一间小书坊。袭人管账，晴雯做针线，湘云常来吃酒，黛玉和宝钗的诗集都在你这里刻印。外人说你是个怪人，你自己觉得，这样最好。',
      verse: '不求金玉不求官，一间书屋满园春。',
    },
  ],
  resolveEnding: (run) => {
    const s = run.stats;
    if (has(run, 'wantdai') && favourite(run, 'dai') && s.fu >= 30 && s.chi < 80) return 'mushi';
    if (has(run, 'obey') && favourite(run, 'chai') && s.fu >= 35) return 'jinyu';
    if (has(run, 'free') && PEOPLE.every((p) => s[p.key] >= 30) && s.chi < 70) return 'sanren';
    if (s.fu >= 55 && s.chi < 40) return 'jinbang';
    if (has(run, 'obey') || s.fu >= 40) return 'zhongju';
    return 'xuanya';
  },
};
