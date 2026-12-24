import type { Life, Tally } from '../types';

// Hidden leaning: xin = holding on to other people when it costs something.
const has = (t: Tally, flag: string) => t.flags.includes(flag);
const xin = (t: Tally) => t.stats.xin ?? 0;

/** 沈禾, an invented ordinary person born in the Deterrence Era of Liu Cixin's Death's End. */
export const shenhe: Life = {
  id: 'shenhe',
  name: '沈禾',
  role: '威慑纪元的普通人',
  era: '《三体》世界 · 威慑纪元至广播纪元',
  intro: '你生在和平里。人类握着一个开关，能让两个世界同归于尽，三体舰队因此掉头离去。大人说，这叫威慑。',
  theme: 'deterrence',
  cover: 'treecity',
  factLabel: '书中设定',
  note: '非官方同人作品，背景取自刘慈欣的《三体》，会透露第三部的情节。沈禾、老赵和他们的故事是虚构的。',
  questions: [
    {
      title: '来自三体的电影',
      year: '威慑纪元 53 年',
      age: 16,
      scene: 'cinema',
      place: '中国·北京',
      text: '全班去看一部三体人拍的爱情片。片子里全是地球人的脸，同学们哭成一片。老师让每人写一句感想。',
      options: [
        {
          label: '写：他们和我们一样',
          result: '老师把这句念给全班听。那几年，你真心相信这句话。',
          effects: { xin: 1 },
        },
        {
          label: '写：他们为什么这么懂我们？',
          result: '老师在下面画了一道线，没有打分。你一直记着那道线。',
          flag: 'doubt',
        },
        {
          label: '写：我也想拍电影',
          result: '你用攒的钱买了一台旧相机。镜头盖丢了，你用瓶盖代替。',
          flag: 'camera',
        },
      ],
      fact: '三体人学习人类文化，再把自己的作品送回地球。观众常常分不出作者是谁。',
    },
    {
      title: '楼下的公元人',
      year: '威慑纪元 57 年',
      age: 20,
      scene: 'neighbour',
      place: '中国·北京',
      text: '老赵从两百多年前冬眠过来，刚搬到楼下。他嗓门大，留胡子，总在囤罐头。邻居们嫌他粗野，想请他搬走。',
      options: [
        {
          label: '敲门请他吃饭',
          result: '他带来两百年前的酒，教你怎么生火、补鞋，还给你看一枚印着柏林电视塔的旧邮票。',
          effects: { xin: 2 },
          flag: 'zhao',
        },
        {
          label: '在联名信上签字',
          result: '老赵没有争，只是把罐头一箱箱搬上车。有一箱他忘在了楼道里。',
          effects: { xin: -1 },
        },
        {
          label: '两边都不得罪',
          result: '信没有凑够人数。老赵见了你点点头，你也点点头。',
        },
      ],
      fact: '书里把冬眠到未来的人叫「公元人」。这时的男人大多外表柔美，和他们很不一样。',
    },
    {
      title: '一个人的开关',
      year: '威慑纪元 60 年',
      age: 23,
      scene: 'wallfacer',
      place: '中国·北京',
      text: '罗辑独自守着那个开关，五十多年了。小时候课本说他是救世主，现在街上的人喊他暴君，要求换人。',
      options: [
        {
          label: '跟着游行，要求换人',
          result: '队伍里有歌声和气球，像过节。没有人说得清，换谁更好。',
          effects: { xin: -1 },
        },
        {
          label: '给罗辑写一封感谢信',
          result: '信没有回音。很久以后你才知道，那几年他几乎没有收到过信。',
          effects: { xin: 1 },
        },
        {
          label: '在家里存一箱水和干粮',
          result: '朋友笑你像个公元人。箱子塞在床底下，你也渐渐忘了它。',
          flag: 'stock',
        },
      ],
      fact: '罗辑守了五十四年。人们先奉他为救世主，后来又怕他，说他是暴君。',
    },
    {
      title: '第二位执剑人',
      year: '威慑纪元 61 年',
      age: 24,
      scene: 'vote',
      place: '中国·北京',
      text: '要选接替罗辑的人，也就是执剑人。六位候选人都是公元男人，脸色很硬。大家更盼望温和的程心出来。你怎么表态？',
      options: [
        {
          label: '支持程心',
          result: '她当选那天，满街的人都在微笑。你也觉得，天好像更蓝了。',
          effects: { xin: 1 },
        },
        {
          label: '支持最强硬的那个人',
          result: '同事们端着盘子换了桌。你一个人吃完了那顿午饭。',
          effects: { xin: -1 },
          flag: 'doubt',
        },
        {
          label: '不表态',
          result: '你说你还没想好。结果出来时，你确实还没有想好。',
        },
      ],
      fact: '三体人估计罗辑有九成可能按下开关，程心不到两成。人类没有看到这个数字。',
    },
    {
      title: '十五分钟',
      year: '威慑纪元 62 年 11 月',
      age: 25,
      scene: 'droplet',
      place: '中国·北京',
      text: '开关刚交到程心手里，警报就响了：水滴正扑向地球。没有人按下开关。通信断了，街上的人都抬头看天。',
      echoes: [{ when: ['stock'], text: '你想起床底下那只箱子。' }],
      options: [
        {
          label: '往家跑，先找到家人',
          result: '你跑了四十分钟。母亲站在门口，手里还拿着洗了一半的碗。',
          effects: { xin: 1 },
        },
        {
          label: '留在街上，扶起跌倒的人',
          result: '你扶起了十一个人。最后一个老人问你，和平还在不在。',
          effects: { xin: 2 },
        },
        {
          label: '去商店搬吃的',
          result: '货架很快空了。你抱着六袋米，不敢看别人的眼睛。',
          effects: { xin: -1 },
          flag: 'stock',
        },
      ],
      fact: '交接后约十五分钟，水滴就摧毁了地球上的引力波天线，威慑结束了。',
    },
    {
      title: '去澳大利亚',
      year: '威慑后第 1 年',
      age: 26,
      scene: 'exodus',
      place: '中国·北京',
      text: '三体的代言人智子宣布：一年之内，全人类都要搬到澳大利亚。替她维持秩序的治安军正在招人，家属有优待。',
      options: [
        {
          label: '带着母亲上船',
          result: '每人只许带一只箱子。母亲带了一包菜籽，说那边总有土。',
          effects: { xin: 1 },
        },
        {
          label: '加入治安军',
          result: '你领到制服和一根电棍。母亲分到了靠窗的铺位，她一路没有和你说话。',
          effects: { xin: -3 },
          flag: 'guard',
        },
        {
          label: '让母亲先走，自己去找抵抗运动',
          result: '你在山里送了半年的信，被抓到时，口袋里只剩一块糖。你也被押上了船。',
          effects: { xin: 2 },
          flag: 'resist',
        },
      ],
      fact: '智子要全人类一年内迁往澳大利亚。留下来抵抗的有一两百万人，罗辑也在其中。',
    },
    {
      title: '四十亿人',
      year: '威慑后第 2 年',
      age: 26,
      scene: 'camp-au',
      place: '澳大利亚·移民区',
      text: '几十亿人挤在一片大陆上，棚屋连到天边。配给一天比一天少。隔壁棚屋的老人走了，没有人知道他叫什么。',
      echoes: [
        { when: ['zhao'], text: '你想起老赵教过你生火。' },
        { when: ['guard'], text: '你穿着制服，没有人和你搭话。' },
      ],
      options: [
        {
          label: '找张纸，记下死者的名字',
          result: '第一天你记了九个。后来有人专门走很远的路，来请你添一个名字。',
          effects: { xin: 2 },
          flag: 'names',
        },
        {
          label: '在棚屋后面开一小块菜地',
          result: '土又红又硬。第一棵苗冒头那天，来了三十多个人看。',
          effects: { xin: 1 },
        },
        {
          label: '守好自己的配给，少出门',
          result: '你把饼干数了又数。夜里隔壁的孩子在哭，你翻了个身。',
          effects: { xin: -1 },
        },
      ],
      fact: '约四十亿人被赶进澳大利亚。当地土著老人弗雷斯收留了程心。',
    },
    {
      title: '没有粮食了',
      year: '威慑后第 2 年',
      age: 26,
      scene: 'blackout',
      place: '澳大利亚·移民区',
      text: '电厂全被炸毁了。智子宣布，以后不会再有粮食送来，能活多少人，由你们自己决定。人群静了几秒，乱了起来。',
      options: [
        {
          label: '把剩下的吃的分给孩子们',
          result: '每个孩子分到半块饼干。那一晚很长，可是这一片没有人动手。',
          effects: { xin: 3 },
        },
        {
          label: '拿起铁棍，守住家门',
          result: '有人来过，看见你，又走了。你一直没有放下那根铁棍。',
          effects: { xin: -1 },
        },
        {
          label: '带着家人往沙漠里走',
          result: '你们走到半夜，听见身后有人喊：水滴走了！喊的人自己也不信。',
        },
      ],
      fact: '危急关头，太空中的「万有引力号」广播了三体世界的坐标。水滴撤走，人类得救。',
    },
    {
      title: '误响的警报',
      year: '广播纪元 8 年',
      age: 34,
      scene: 'alarm',
      place: '中国·北京',
      text: '你回家八年了。去年，人们看见三体的太阳炸成一团光，都知道太阳系迟早也会这样。今天，打击警报忽然响了。',
      options: [
        {
          label: '去太空港，设法挤上飞船',
          result: '飞船没等人群散开就点了火。你被气浪掀倒，爬起来时，警报解除了。',
          effects: { xin: -1 },
        },
        {
          label: '回家，和母亲把饭吃完',
          result: '母亲多炒了一个菜。吃到一半，广播说是误报。你们接着吃。',
          effects: { xin: 1 },
        },
        {
          label: '去学校，陪没人接的孩子',
          result: '你教他们唱一首很老的歌。唱到第三遍，家长们红着眼睛跑进来。',
          effects: { xin: 2 },
        },
      ],
      fact: '书里的误报中，有飞船提前点火，烧死了周围的人。逃生的机会，从来不平等。',
    },
    {
      title: '往哪里躲',
      year: '广播纪元 8 年',
      age: 34,
      scene: 'shelter',
      place: '中国·北京',
      text: '新计划公布了：在木星等大行星背后造太空城，太阳炸了也能躲过去。要造好几十年。你可以报名，也可以冬眠去等。',
      echoes: [{ when: ['doubt'], text: '你又想问：为什么大家都这么放心？' }],
      options: [
        {
          label: '报名去造太空城',
          result: '你学了焊接。第一次出舱时，木星占满了半边天，你忘了呼吸。',
          flag: 'bunker',
        },
        {
          label: '冬眠，去看看未来',
          result: '护士让你从一百往回数。你数到九十三，忽然想起忘了关窗。',
          flag: 'sleep',
        },
        {
          label: '留在地球',
          result: '你退掉了表格。回家路上，你买了一包菜籽。',
          effects: { xin: 1 },
          flag: 'stay',
        },
      ],
      fact: '这叫「掩体计划」。书中后来有几亿人住进了大行星背后的太空城。',
    },
  ],
  endings: [
    {
      id: 'uniform',
      title: '衣柜里的制服',
      scene: 'e-uniform',
      text: '你把那身制服锁在柜子里，搬了七次家，没有打开过。有人认出你，也有人装作没认出。你老了以后，常常梦见一条很长的队伍，自己站在队伍外面。',
      hint: '有一身衣服，穿上容易，脱下很难。',
      when: (t) => has(t, 'guard') && !has(t, 'sleep') && xin(t) < 5,
    },
    {
      id: 'names',
      title: '一本名字',
      scene: 'e-names',
      text: '你记下的名字，后来装满了一整面墙。每年都有人来，用手指一行行找过去。有个孩子问，这些人做过什么大事。你说，他们做过饭，修过鞋，等过人。',
      hint: '记住那些没有人记得的人。',
      when: (t) => has(t, 'names') && xin(t) >= 6,
    },
    {
      id: 'painting',
      title: '最后一幅画',
      scene: 'e-painting',
      text: '你醒来时，已是一百多年以后。一张小纸片一样的东西飘进太阳系，星球一颗接一颗变平，像巨大的画。大家都在哭。你看着地球的那一幅，找你家的窗户。',
      hint: '闭上眼睛，去未来看看。',
      when: (t) => has(t, 'sleep'),
    },
    {
      id: 'jupiter',
      title: '木星的影子里',
      scene: 'e-jupiter',
      text: '你亲手焊过的城市住进了几百万人。这里的孩子没见过海，也没淋过雨。你给他们讲，雨是从天上掉下来的水。他们听完，抬头看看弯过头顶的街道。',
      hint: '亲手造一个躲得过去的地方。',
      when: (t) => has(t, 'bunker'),
    },
    {
      id: 'garden',
      title: '留下来的人',
      scene: 'e-garden',
      text: '亲友一批批飞走，城市渐渐安静，鹿走上了大街。你在楼下种了一大片菜，谁路过都能摘。天气好的晚上，你搬出椅子看星星。它们看起来，还是很温柔。',
      hint: '大家都要走的时候，买一包菜籽。',
      when: () => true,
    },
  ],
};
