import { has } from '../engine';
import type { CharacterDef } from '../types';

export const daiyu: CharacterDef = {
  id: 'daiyu',
  name: '林黛玉',
  epithet: '还泪之债',
  mechanic: '玉带林中挂',
  howTo:
    '你自姑苏来，寄住在外祖母家。从初进荣府到焚稿那一夜，十回里每一回都有三种应法：说不说出口，哭不哭，留不留。原著里你怎么走，选项上标着「原作」。',
  stats: [
    { key: 'lei', label: '泪', max: 30, bad: 'low' },
    { key: 'ti', label: '体', max: 100, bad: 'low' },
    { key: 'shi', label: '诗名', max: 100 },
    { key: 'zhi', label: '知心', max: 100 },
  ],
  initial: { lei: 30, ti: 60, shi: 0, zhi: 30 },
  perTurn: { ti: -3 },
  events: [
    {
      id: 'jinfu',
      title: '初进荣府',
      chapter: '第三回',
      text: '母亲去了，你随贾雨村上京，投奔外祖母家。下轿时便暗暗叮嘱自己：步步留心，时时在意，不肯轻易多说一句话，多行一步路。',
      options: [
        {
          label: '处处留神，只陪着外祖母说话',
          result: '老太太搂着你心肝肉儿地哭。你吃饭、喝茶、漱口，样样学着这府里的规矩，倒也没出一点错。',
          effects: { ti: 3 },
        },
        {
          label: '见了宝玉，只觉眼熟得很',
          canon: true,
          result: '「这个妹妹我曾见过的。」他问你可有玉，你说没有，他便摔了那块玉。你夜里对着灯，第一回为他落了泪。',
          effects: { zhi: 6, lei: -1 },
        },
        {
          label: '说起自小吃人参养荣丸',
          result: '老太太说正好府里也配着，叫他们多配一料。你身子慢慢好了些。',
          effects: { ti: 6 },
        },
      ],
    },
    {
      id: 'xixiang',
      title: '共读西厢',
      chapter: '第二十三回',
      text: '沁芳闸桥边桃花底下，宝玉坐在石上看书。你扛着花锄走来，他慌忙把书往身后藏，说是《中庸》《大学》。',
      options: [
        {
          label: '接过书来，一气看完',
          canon: true,
          result: '不顿饭时，十六出俱已看完，只觉词藻警人，余香满口。他说「我就是个多愁多病身」，你嗔他胡说，心里却记下了。',
          effects: { zhi: 8, shi: 3 },
        },
        {
          label: '啐他一口：「你这该死的胡说！」',
          result: '他赌咒发誓求饶，你扑哧一声笑了，眼圈却还红着。',
          effects: { zhi: 3, lei: -1 },
        },
        {
          label: '不理他，自回潇湘馆',
          result: '你独自走开。墙内飘出《牡丹亭》的曲子，「如花美眷，似水流年」，你听得站住了脚。',
          effects: { ti: 2, shi: 2 },
        },
      ],
    },
    {
      id: 'zanghua',
      title: '葬花',
      chapter: '第二十七回',
      text: '芒种节，众姐妹都在园中饯花神。昨夜你叫门，怡红院的丫头没给开，你在花荫下站了半宿。今早满地落红，无人收拾。',
      options: [
        {
          label: '荷锄葬花，边葬边吟',
          canon: true,
          result: '「侬今葬花人笑痴，他年葬侬知是谁？」山坡那边，宝玉听得恸倒在地。',
          effects: { shi: 8, lei: -3, ti: -3 },
        },
        {
          label: '把花扫进沁芳溪，由它流去',
          result: '水流到园外去，只怕又被人糟蹋。你叹了一口气，还是由它去了。',
          effects: { lei: -1 },
        },
        {
          label: '不出门了，在屋里歇着',
          result: '你歪在床上一日不起。宝玉来了两回，你都叫紫鹃说睡着了。',
          effects: { ti: 4, zhi: -3 },
        },
      ],
    },
    {
      id: 'tipa',
      title: '题帕三绝',
      chapter: '第三十四回',
      text: '宝玉挨了打，躺在床上，却打发晴雯送来两条半新不旧的手帕。你拿着帕子，先是不解，继而心中五内沸然。',
      options: [
        {
          label: '研墨蘸笔，在帕上题诗三首',
          canon: true,
          result: '「眼空蓄泪泪空垂，暗洒闲抛却为谁？」写到后来，只觉浑身火热，面上作烧。',
          effects: { zhi: 10, shi: 5, lei: -2, ti: -3 },
        },
        {
          label: '收在枕边，一字不题',
          result: '你把帕子叠好压在枕下。有些话，不写出来也是明白的。',
          effects: { zhi: 4 },
        },
        {
          label: '叫晴雯带回去，说用不着',
          result: '晴雯摸不着头脑地走了。你又后悔，又拉不下脸来叫她回来。',
          effects: { zhi: -6 },
        },
      ],
    },
    {
      id: 'juhua',
      title: '魁夺菊花诗',
      chapter: '第三十七至三十八回',
      text: '海棠社开了第二回，以菊为题，十二首任人挑选。螃蟹宴还没散，姐妹们都在桌边冥思苦想。',
      options: [
        {
          label: '一口气作《咏菊》《问菊》《菊梦》三首',
          canon: true,
          result: '李纨评定：《咏菊》第一，《问菊》第二，《菊梦》第三。潇湘妃子压了全场。',
          effects: { shi: 10, ti: -2 },
        },
        {
          label: '只作一首，留些余地给众人',
          result: '你只交了一首，也得了好评。宝钗看你一眼，像是看明白了什么。',
          effects: { shi: 5, ti: 1 },
        },
        {
          label: '替宝玉改诗',
          result: '他的《访菊》被你改了两个字，便活了。他乐得满屋子转。',
          effects: { zhi: 5, shi: 2 },
        },
      ],
    },
    {
      id: 'lanyan',
      title: '兰言解疑癖',
      chapter: '第四十二、四十五回',
      text: '行酒令时你随口说了两句《西厢》《牡丹亭》，宝钗事后私下叫住你，细细劝了一番。秋来你又咳嗽，她说每日一两燕窝最是养人。',
      options: [
        {
          label: '推心置腹，与她结为金兰',
          canon: true,
          result: '「往日竟是我错了。」你们说了半夜的话，她每日打发人送燕窝来。',
          effects: { ti: 8 },
        },
        {
          label: '嘴上道谢，心里仍存着疑',
          result: '燕窝收下了，话却只说三分。',
          effects: { ti: 3 },
        },
        {
          label: '谢了好意，燕窝不要',
          result: '你不想欠这个情。夜里咳得更厉害了，倒咳出两句好诗来。',
          effects: { ti: -3, shi: 3 },
        },
      ],
    },
    {
      id: 'qiuchuang',
      title: '秋窗风雨夕',
      chapter: '第四十五回',
      text: '秋霖脉脉，阴晴不定。黄昏时天越发阴沉，雨滴竹梢，更觉凄凉。你拿起《乐府杂稿》，见有《秋闺怨》《别离怨》等词。',
      options: [
        {
          label: '挑灯拟作一篇《秋窗风雨夕》',
          canon: true,
          result: '「已觉秋窗秋不尽，那堪风雨助凄凉。」吟罢搁笔，方要安寝，丫鬟报说宝二爷来了。',
          effects: { shi: 8, lei: -2 },
        },
        {
          label: '宝玉戴着箬笠来访，留他说话',
          result: '你笑他像个渔翁，话一出口才觉不妥，羞得伏在桌上嗽个不住。他走时，你把自己的玻璃绣球灯给了他。',
          effects: { zhi: 6 },
        },
        {
          label: '早早吹灯睡下',
          result: '雨声敲了一夜竹叶，你竟睡着了。',
          effects: { ti: 4 },
        },
      ],
    },
    {
      id: 'shiyu',
      title: '慧紫鹃情辞试莽玉',
      chapter: '第五十七回',
      text: '紫鹃哄宝玉说你要回苏州去，宝玉当了真，竟急得痴了，眼直手冷，口角流涎。府里乱成一团，老太太哭着骂紫鹃。',
      options: [
        {
          label: '托紫鹃把心意说给他听',
          result: '紫鹃悄悄对他说：姑娘哪里也不去。宝玉握着紫鹃的手：「活着，咱们一处活着；不活着，咱们一处化灰化烟。」',
          effects: { zhi: 10 },
          flag: 'zhiyan',
        },
        {
          label: '骂紫鹃多事，心里暗喜',
          result: '你板着脸数落了紫鹃，夜里却翻来覆去睡不着，嘴角一直弯着。',
          effects: { zhi: 5 },
        },
        {
          label: '越想越怕，哭了一夜',
          canon: true,
          result: '他这样待你，可你们终究做不得主。你把这一夜的泪都哭给了他。',
          effects: { lei: -3, zhi: 3 },
        },
      ],
    },
    {
      id: 'aojing',
      title: '凹晶馆联诗',
      chapter: '第七十六回',
      text: '中秋夜，众人散了，你和湘云走到凹晶馆，一池寒水，一轮冷月。湘云说，咱们联句罢。忽见池中黑影里飞起一只白鹤。',
      options: [
        {
          label: '对出「冷月葬花魂」',
          canon: true,
          result: '湘云的「寒塘渡鹤影」刚落，你便接了这一句。她拍手叫好，又说：「诗固新奇，只是太颓丧了些。」',
          effects: { shi: 10, lei: -2, ti: -3 },
        },
        {
          label: '联到一半，收住不吟',
          result: '妙玉从山石后转出来，说好诗也不可过于悲凉，请你们去栊翠庵喝茶。',
          effects: { ti: 3 },
        },
        {
          label: '与湘云说些体己话',
          result: '两个没娘的孩子，对着月亮说了半夜的话。',
          effects: { ti: 3, shi: 3 },
        },
      ],
    },
    {
      id: 'diaobao',
      title: '风声',
      chapter: '第九十六回',
      text: '府里上下都在忙一桩喜事，人人见了你都躲着眼睛。沁芳桥边，傻大姐抽抽噎噎地说：宝二爷要娶宝姑娘了。',
      options: [
        {
          label: '去怡红院，当面问个明白',
          canon: true,
          result: '你脚下软绵绵的，像踩在棉花上，一径往怡红院去了。',
          flag: 'ask',
        },
        {
          label: '收拾诗稿，辞别贾府回苏州',
          result: '你叫紫鹃把箱笼收拾起来，诗稿另装一箱。',
          flag: 'leave',
        },
        {
          label: '回潇湘馆，不言不语',
          result: '你回到屋里，在窗下坐着，一句话也不说。',
        },
      ],
    },
  ],
  endings: [
    {
      id: 'fengao',
      title: '焚稿断痴情',
      source: '程高本',
      basis: '第九十六至九十八回',
      hint: '每回选标着「原作」的。',
      text: '掉包计成了。宝玉娶亲那夜，你把题过诗的旧帕、半生诗稿一一投进火盆。远远一阵细乐之声，你只说了一句「宝玉，宝玉，你好……」，便再没有下文。',
      verse: '一年三百六十日，风刀霜剑严相逼。',
    },
    {
      id: 'leijin',
      title: '泪尽夭亡',
      source: '判词·脂批',
      basis: '据「绛珠还泪」之说与脂批推测，与掉包计无关',
      hint: '每回选标着「原作」的，只是「风声」选「回潇湘馆，不言不语」。',
      text: '你和他早已心意相通，可泪是有数的。宝玉不在身边的那个春末，你把最后一滴泪还了他。落花满地，潇湘馆竹影依旧。不是谁负了谁，只是债还完了。',
      verse: '质本洁来还洁去，强于污淖陷渠沟。',
    },
    {
      id: 'mushi',
      title: '木石前盟',
      source: '架空',
      basis: '知心深、有直言、身子撑得住时可得',
      hint: '每回选标着「原作」的，只是「初进荣府」选「处处留神，只陪着外祖母说话」，「慧紫鹃情辞试莽玉」选「托紫鹃把心意说给他听」，「凹晶馆联诗」选「联到一半，收住不吟」。',
      text: '你没有等别人替你做主，一径走进怡红院把话说明白了。宝玉跪到老太太跟前，死也不娶旁人。几番周折，竟成了。洞房那夜，你笑他呆，他笑你哭。泪还剩些，留着慢慢还罢。',
      verse: '绛珠不必偿泪尽，木石原来也有缘。',
    },
    {
      id: 'xiaoxiang',
      title: '潇湘归去',
      source: '架空',
      basis: '诗名有成、决意离府时可得',
      hint: '每回选标着「原作」的，只是「风声」选「收拾诗稿，辞别贾府回苏州」。',
      text: '你把诗稿装了一箱，辞了外祖母，坐船回苏州。林家旧宅荒了，你收拾出一间书房。诗一首首传了出去，江南人都知道有个潇湘妃子。宝玉的信来过几回，你都收着，没有拆。',
      verse: '一帆风送潇湘去，诗名不待嫁衣成。',
    },
  ],
  whisper: (run) => {
    if (run.stats.lei <= 18) return '紫鹃替你拭泪，低声道：「姑娘，眼泪也有流干的时候。」';
    if (run.stats.ti <= 25) return '夜里咳得厉害，帕子上见了红。';
    return null;
  },
  earlyEnd: (run) => {
    if (run.stats.lei > 0 && run.stats.ti > 0) return null;
    return run.stats.zhi >= 60 ? 'leijin' : 'fengao';
  },
  resolveEnding: (run) => {
    const s = run.stats;
    if (has(run, 'leave') && s.shi >= 25) return 'xiaoxiang';
    if (has(run, 'ask') && has(run, 'zhiyan') && s.zhi >= 55 && s.ti >= 35) return 'mushi';
    if (has(run, 'ask')) return 'fengao';
    if (s.zhi >= 50) return 'leijin';
    return 'fengao';
  },
};
