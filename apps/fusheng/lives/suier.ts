import type { Life, Tally } from '../types';

// Hidden leanings: qing = kindness to the other servants, wen = standing with the masters.
const has = (t: Tally, flag: string) => t.flags.includes(flag);
const qing = (t: Tally) => t.stats.qing ?? 0;
const wen = (t: Tally) => t.stats.wen ?? 0;

/** 穗儿, an invented maid of the Rongguo mansion in Dream of the Red Chamber (120-chapter version). */
export const suier: Life = {
  id: 'suier',
  name: '穗儿',
  role: '荣国府的小丫鬟',
  era: '《红楼梦》世界 · 从极盛到抄家',
  intro: '你十二岁，家乡遭了灾，被卖进荣国府做丫鬟。门口的石狮子，比你家的屋子还高。',
  theme: 'mansion',
  cover: 'lantern',
  factLabel: '书中设定',
  note: '穗儿是虚构的，她经历的大事出自《红楼梦》一百二十回本。原著没有写明年份，年龄为推算。',
  questions: [
    {
      title: '点卯',
      year: '秦可卿丧事',
      age: 12,
      scene: 'rollcall',
      text: '宁国府办丧事，王熙凤过来管家，天不亮就点名，迟到要挨板子。同屋的小丫头发着烧，起不来。',
      options: [
        {
          label: '替她应一声「到」',
          result: '凤姐抬眼看了看，没有作声。你后背全是汗，她却记住了你的胆子。',
          effects: { qing: 2 },
        },
        {
          label: '照实说她病了',
          result: '凤姐点点头，叫人去请大夫。她喜欢说话清楚的人。',
          effects: { wen: 2 },
        },
        {
          label: '不作声，站好自己的位子',
          result: '那孩子被罚了一个月月钱。夜里她背对着你，咳了很久。',
          effects: { qing: -1, wen: 1 },
        },
      ],
      fact: '第十四回，有人迟到，凤姐当众打了他二十板，还扣一个月银米。',
    },
    {
      title: '省亲',
      year: '元宵节',
      age: 13,
      scene: 'lantern',
      text: '贾妃回家省亲，新盖的大观园里到处是灯，树上的花都是绸子扎的。你守着一盏灯，听见帘子后面有人在哭。',
      options: [
        {
          label: '低头，只当没听见',
          result: '管事的说你懂规矩，赏了一个小银锞子。你把它缝进了鞋底。',
          effects: { wen: 2 },
          flag: 'silver',
        },
        {
          label: '悄悄抬头，看一眼贵妃',
          result: '她穿得像画上的人，眼睛却是红的。你忽然想起了自己的娘。',
          effects: { qing: 1 },
        },
        {
          label: '把剩下的蜡烛头收起来',
          result: '你攒了满满一匣子。冬天夜里，一屋子姐妹都凑到你灯下做针线。',
          effects: { qing: 1 },
          flag: 'silver',
        },
      ],
      fact: '第十八回，元春和家人相见，只是流泪。她把皇宫叫作「不得见人的去处」。',
    },
    {
      title: '井边',
      year: '那年夏天',
      age: 13,
      scene: 'well',
      text: '金钏儿和宝玉说了句玩笑，被太太打了一巴掌，撵出府去。没过几天，她投了井。大家都劝你别打听。',
      options: [
        {
          label: '去井边放一朵花',
          result: '井台上已经有人放过了。你没有问是谁，把自己的放在旁边。',
          effects: { qing: 2 },
        },
        {
          label: '记住教训，从此少说话',
          result: '你学会了笑的时候不出声。嬷嬷说你稳重多了。',
          effects: { wen: 2 },
        },
        {
          label: '把工钱数一遍，算算哪年能赎身',
          result: '你算出来要二十三年。从那天起，你每个月都省下一点。',
          flag: 'silver',
        },
      ],
      fact: '第三十二回，金钏儿投井。王夫人赏了她家五十两银子，又拿宝钗的新衣给她装裹。',
    },
    {
      title: '乡下来的姥姥',
      year: '那年秋天',
      age: 13,
      scene: 'granny',
      text: '刘姥姥进大观园，逗得满屋子大笑。散了席，她在园子里迷了路，急得直转圈，正好撞见你。',
      options: [
        {
          label: '扶她回去，路上听她讲乡下的事',
          result: '她说地里的瓜有多甜，说你要是去了，一定管够。她记下了你的名字。',
          effects: { qing: 2 },
          flag: 'liu',
        },
        {
          label: '喊别的丫头也来看热闹',
          result: '大家又笑了一回。姥姥也跟着笑，只是悄悄擦了擦汗。',
          effects: { qing: -1, wen: 1 },
        },
        {
          label: '给她指路，自己忙自己的',
          result: '她谢了你三遍，还是走错了方向，后来在宝玉的床上睡着了。',
        },
      ],
      fact: '第四十一回，刘姥姥醉后误进怡红院，在宝玉的床上睡了一觉。',
    },
    {
      title: '园子包给谁',
      year: '第二年春天',
      age: 14,
      scene: 'garden-lease',
      text: '三姑娘探春管家，把园里的竹子、稻田、花草包给婆子们，收成归自己一份。一位妈妈想拉你搭伙，要你出本钱。',
      options: [
        {
          label: '拿出积蓄，跟她种花',
          result: '你学会了什么花能入药、什么花能卖钱。到秋天，本钱翻了一倍。',
          flag: 'silver',
        },
        {
          label: '帮三姑娘记账',
          result: '你照着一张宋碑拓片，认了一百多个字，上面全是人名。探春说：「可惜了，也是个丫头。」',
          effects: { wen: 2 },
          flag: 'letters',
        },
        {
          label: '劝她给守夜的人也分一份',
          result: '她嘟囔了半天，还是分了。那年园子里没有少过一朵花。',
          effects: { qing: 2 },
        },
      ],
      fact: '第五十六回，探春把园子包给老妈妈们，一年能省下四百两银子。',
    },
    {
      title: '一瓶玫瑰露',
      year: '那年夏天',
      age: 14,
      scene: 'rosebottle',
      text: '太太房里丢了一瓶玫瑰露，厨房的柳五儿被当成贼关了起来。你知道是谁拿的，那人是太太身边的彩云。',
      options: [
        {
          label: '悄悄告诉平儿',
          result: '平儿让你别声张。第二天，宝玉说是自己拿的，五儿放了出来。',
          effects: { qing: 2 },
        },
        {
          label: '劝彩云自己去认',
          result: '彩云红了脸，骂了你一句，又站起来往外走。你后来一直敬她。',
          effects: { qing: 1 },
        },
        {
          label: '不管，免得惹祸',
          result: '五儿哭了一夜，从此病了。厨房再给你盛饭，总是凉的。',
          effects: { qing: -2, wen: 1 },
        },
      ],
      fact: '第六十一回，彩云愿意自己去认。宝玉替她担下此事，平儿放了五儿。',
    },
    {
      title: '搜箱子',
      year: '第三年秋天',
      age: 15,
      scene: 'search',
      text: '园里捡到一个绣春囊，太太命人连夜搜查丫鬟的箱子。司棋箱里藏着表弟的信，她脸色发白，看了你一眼。',
      echoes: [{ when: ['letters'], text: '你认字，知道信上写的是什么。' }],
      options: [
        {
          label: '故意打翻灯，给她一点时间',
          result: '灯油泼了一地，你挨了两巴掌。信还是搜了出来，司棋却对你笑了一下。',
          effects: { qing: 3, wen: -2 },
        },
        {
          label: '先把自己的箱子打开',
          result: '你的箱子里只有旧衣裳。婆子翻得很仔细，连鞋底都捏了一遍。',
          effects: { wen: 1 },
        },
        {
          label: '告诉她们该搜哪一只',
          result: '你得了二两赏银。以后你走进哪间屋，哪间屋就不说话了。',
          effects: { qing: -3, wen: 3 },
        },
      ],
      fact: '第七十四回，搜出司棋的私物，她被撵走。探春说，大家族总是从里头先败下来的。',
    },
    {
      title: '晴雯的病',
      year: '那年中秋后',
      age: 15,
      scene: 'sickbed',
      text: '晴雯病了四五天，水米没沾牙，硬是被撵出府，躺在她表哥的破屋里。府里不许去看她。',
      options: [
        {
          label: '溜出去，给她送壶热茶',
          result: '她喝得很急，说这才像茶。你把她的头发梳好，天黑前赶了回来。',
          effects: { qing: 3 },
        },
        {
          label: '托人捎去一吊钱',
          result: '钱送到了没有，你一直不知道。过了两天，就听说人没了。',
          effects: { qing: 1 },
        },
        {
          label: '不去，太太正在气头上',
          result: '你把她教你的那种针脚，又练了一遍。练到第三行，看不清线了。',
          effects: { wen: 1 },
        },
      ],
      fact: '第七十七回，宝玉偷偷去看晴雯。她很快就死了，年纪不过十六岁上下。',
    },
    {
      title: '抄家',
      year: '抄家那天',
      age: 18,
      scene: 'raid',
      text: '锦衣军冲进来，见东西就贴封条。箱子翻了一地，女眷们缩在屋里哭。管家说，下人也要登记造册，等候发落。',
      options: [
        {
          label: '守在老太太身边',
          result: '老太太攥着你的手。后来她把几十年的积蓄全分了，也有你一份。',
          effects: { wen: 2, qing: 1 },
          flag: 'silver',
        },
        {
          label: '帮小丫头们藏好自己的东西',
          result: '你把七个小布包塞进灶灰里。那是她们全部的家当，一个也没有丢。',
          effects: { qing: 2 },
        },
        {
          label: '趁乱从后门跑掉',
          result: '你跑到街口，才发现无处可去。天黑时，你又自己走了回来。',
          effects: { wen: -1 },
        },
      ],
      fact: '第一百零五回，锦衣军查抄宁国府。第一百零七回，贾母拿出积蓄，分给儿孙。',
    },
    {
      title: '后门的马车',
      year: '老太太去世后',
      age: 19,
      scene: 'cart',
      text: '凤姐也没了，有人要偷偷卖掉她的女儿巧姐。刘姥姥赶来，平儿要带巧姐从后门逃走，马车就停在外面。',
      echoes: [{ when: ['liu'], text: '姥姥一眼认出你，说：「瓜还给你留着呢。」' }],
      options: [
        {
          label: '跳上车，跟她们一起走',
          result: '车轮压过门槛，你没有回头。出了城，风里有股麦子的味道。',
          effects: { qing: 2 },
          flag: 'go',
        },
        {
          label: '替她们关好后门，说没看见',
          result: '有人来问了三遍，你答了三遍。声音一次比一次稳。',
          effects: { qing: 1 },
        },
        {
          label: '拿出银子，趁这时候赎身',
          result: '管家正缺钱，数也没数就写了文书。那张纸很轻，你走了几步才敢看。',
          flag: 'free',
        },
      ],
      fact: '第一百十九回，刘姥姥和平儿把巧姐藏到乡下，救了她。',
    },
  ],
  endings: [
    {
      id: 'country',
      title: '瓜田里',
      scene: 'e-country',
      text: '你在刘姥姥的庄上住下，学会了纺线和种瓜。巧姐起初夜里总哭，后来也能一口气挑两桶水。有人问起从前那座府，你说，灯很好看，就是太冷。',
      hint: '后门外停着一辆车。',
      when: (t) => has(t, 'go'),
    },
    {
      id: 'shop',
      title: '自己的铺子',
      scene: 'e-shop',
      text: '你在城南租了半间门面，卖花样子和绣活。第一天开张，你自己给自己发了工钱。招牌上只有一个字：穗。写得有点歪，你看了一整天。',
      hint: '早早攒下银子，等一个能用上的日子。',
      when: (t) => has(t, 'free') && has(t, 'silver'),
    },
    {
      id: 'sisters',
      title: '一盏蜡烛头',
      scene: 'e-sisters',
      text: '府散了，小丫头们没处去，都来找你。你们合租一间屋，给人洗衣缝补。夜里点上一截蜡烛头，挨个讲那些走了的姐姐。讲到晴雯，总有人抢着说。',
      hint: '谁有难处，你都伸过手。',
      when: (t) => qing(t) >= 7,
    },
    {
      id: 'steward',
      title: '新来的管家娘子',
      scene: 'e-steward',
      text: '贾家后来复了些元气，你成了管家娘子，天不亮就坐在堂上点名。有个小丫头替同伴应了一声「到」。你抬起头，看了她很久，没有作声。',
      hint: '懂规矩，得赏识，一步步往上走。',
      when: (t) => wen(t) >= 7 && !has(t, 'free'),
    },
    {
      id: 'another',
      title: '又一扇大门',
      scene: 'e-another',
      text: '你换了一户人家做事。新府门口也有石狮子，也有灯，也有人在帘子后面哭。带路的小丫头问你以前在哪里，你想了想，说，在一个很大的园子里。',
      hint: '离开了一座府，又走进了一座府。',
      when: () => true,
    },
  ],
};
