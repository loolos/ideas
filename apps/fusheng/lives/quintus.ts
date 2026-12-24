import type { Life, Tally } from '../types';

// Hidden leanings: ren = care for ordinary people, wei = standing in the state.
const has = (t: Tally, flag: string) => t.flags.includes(flag);
const ren = (t: Tally) => t.stats.ren ?? 0;
const wei = (t: Tally) => t.stats.wei ?? 0;

/** 昆图斯, an invented senator's second son: Pompey's guard, overseer of the Senate's clerks, builder of aqueducts. */
export const quintus: Life = {
  id: 'quintus',
  name: '昆图斯·维比乌斯',
  role: '罗马元老的次子',
  era: '古罗马 · 公元前 52—前 11 年',
  intro: '你十八岁，父亲是元老，家业将来归哥哥。次子要自己找出路，你进了军队，被选去给庞培当护卫。',
  theme: 'rome',
  cover: 'virgo',
  factLabel: '史实',
  note: '昆图斯和他的家人是虚构的，他经历的战争、公敌名单和水渠工程都有古书记载。',
  questions: [
    {
      title: '广场上的士兵',
      year: '公元前 52 年',
      age: 18,
      scene: 'forum',
      place: '罗马',
      text: '政客克洛狄乌斯被杀，暴民把元老院会堂烧了。庞培派兵守住广场，好让法庭开审。人群朝你们扔石头。',
      options: [
        {
          label: '举起盾牌，站着不动',
          result: '一块石头砸弯了你的盾。庞培路过时看了一眼，问了你的名字。',
          effects: { wei: 2 },
        },
        {
          label: '放下剑，劝前排的人回家',
          result: '一个面包师认出你是谁家的儿子，骂了两句，真的回家了。',
          effects: { ren: 2 },
        },
        {
          label: '冲上去抓带头的人',
          result: '你抓到一个十五岁的孩子。他吓得直哭，你后来放了他。',
          effects: { wei: 1, ren: 1 },
        },
      ],
      fact: '克洛狄乌斯的支持者在会堂里火化他，把会堂也烧了。庞培随后出任唯一的执政官。',
    },
    {
      title: '兄弟两边',
      year: '公元前 49 年 1 月',
      age: 21,
      scene: 'rubicon',
      place: '罗马',
      text: '凯撒带兵渡过卢比孔河，正朝罗马来。庞培决定撤离。哥哥却悄悄告诉你，他要留下来投靠凯撒。',
      options: [
        {
          label: '跟庞培走，替哥哥保密',
          result: '你们在门口抱了一下，谁也没说保重。父亲装作睡着了。',
          effects: { ren: 1 },
          flag: 'brother',
        },
        {
          label: '跟庞培走，把哥哥的打算报上去',
          result: '军官记下了哥哥的名字。你一路都在想，那张纸后来去了哪里。',
          effects: { wei: 2, ren: -1 },
        },
        {
          label: '劝父亲一起走',
          result: '父亲只带了祖先的面具。马车太挤，你抱着曾祖父的脸坐了一夜。',
          effects: { ren: 1 },
        },
      ],
      fact: '庞培一方走得太急，连国库里的钱都没有带走，后来被凯撒取用。',
    },
    {
      title: '败阵',
      year: '公元前 48 年 8 月',
      age: 22,
      scene: 'pharsalus',
      place: '希腊·法萨卢斯',
      text: '庞培人多，却输了。他回到帐篷里坐着，一句话也不说。凯撒的士兵已经翻过营墙，营里还有很多伤兵。',
      options: [
        {
          label: '给他换下将军袍，扶他上马',
          result: '他骑出后门时，像个普通的老人。你跟在后面，没有回头。',
          effects: { wei: 1 },
          flag: 'loyal',
        },
        {
          label: '先带几个伤兵出营，再追上去',
          result: '你背出来一个，扶出来两个。第三天，你才在海边追上庞培。',
          effects: { ren: 3 },
        },
        {
          label: '烧掉营里的信件，再走',
          result: '你烧了半箱，还是落下一箱。听说凯撒一封没看，也全烧了。',
          effects: { ren: 1 },
          flag: 'record',
        },
      ],
      fact: '庞培脱下将军的装束，骑马逃走。凯撒进营时，看到帐篷里已经摆好了庆功宴。',
    },
    {
      title: '埃及的小船',
      year: '公元前 48 年 9 月',
      age: 22,
      scene: 'pelusium',
      place: '埃及·培琉喜阿姆',
      text: '埃及派来一条小船，接庞培上岸，船小得不像迎接贵客。没过多久，他就在你们眼前被杀了。大船急着起锚。',
      options: [
        {
          label: '跳下水，游过去收他的遗体',
          result: '岸上只有他的仆人腓力和一个老兵。你们拆了条破渔船，烧到半夜。',
          effects: { ren: 2 },
          flag: 'loyal',
        },
        {
          label: '护住他的妻子，马上开船',
          result: '科涅莉亚的哭声，岸上都听得见。风很大，救了你们一船人。',
          effects: { ren: 1, wei: 1 },
        },
        {
          label: '记下时间和在场人的名字',
          result: '你的手一直在抖，字却没有写错。这张纸，你留了一辈子。',
          flag: 'record',
        },
      ],
      fact: '仆人腓力用海水洗净庞培的遗体，拆旧渔船火化。一位老兵赶来帮忙。',
    },
    {
      title: '不存在的决议',
      year: '公元前 46 年',
      age: 24,
      scene: 'scribes',
      place: '罗马',
      text: '凯撒赦免了你，让你监管元老院的书记员。今天送来一份决议，上面写着西塞罗在场作证。可那天，他根本没有来。',
      options: [
        {
          label: '照抄归档',
          result: '决议很快寄往东方。几个你没听过的国王，写信来谢西塞罗。',
          effects: { wei: 2 },
        },
        {
          label: '归档，自己另记一份真的',
          result: '你买了一只带锁的箱子。书记员们看见了，都没有问。',
          effects: { ren: 1 },
          flag: 'record',
        },
        {
          label: '悄悄派人告诉西塞罗',
          result: '他回信说，自己竟然这么有用，真是没想到。字写得很用力。',
          effects: { ren: 2, wei: -1 },
        },
      ],
      fact: '西塞罗在信里抱怨过：决议随便署上他的名字，还有陌生的国王为此感谢他。',
    },
    {
      title: '三月十五日',
      year: '公元前 44 年 3 月',
      age: 26,
      scene: 'ides',
      place: '罗马·庞培议事厅',
      text: '元老院在庞培建的大厅开会。凯撒进门时，手里捏着一张别人塞给他的字条，还没看。你带着书记员站在柱子旁。',
      options: [
        {
          label: '提醒他先看字条',
          result: '你刚迈出一步，元老们已经围了上去。后来，那张字条就落在你脚边。',
          effects: { ren: 1 },
        },
        {
          label: '让书记员们先出去',
          result: '你说不清为什么，只觉得今天太安静。喊声响起时，他们已经到了街上。',
          effects: { ren: 2 },
        },
        {
          label: '照常摆好蜡板，准备记录',
          result: '那天的记录只有半行。你留着那块蜡板，上面有一滴没擦掉的东西。',
          flag: 'record',
        },
      ],
      fact: '凯撒倒在庞培的雕像脚下。古书说，字条上写着刺杀的计划，他始终没有来得及看。',
    },
    {
      title: '白板上的名单',
      year: '公元前 43 年',
      age: 27,
      scene: 'proscription',
      place: '罗马',
      text: '新掌权的三巨头要公布公敌名单：谁上了榜，谁都可以杀他领赏。你的书记员负责抄写，你看到了父亲朋友的名字。',
      options: [
        {
          label: '拖到天亮再张贴，先去报信',
          result: '那家人从后门走了，只来得及带上一只猫。名单晚贴了两个时辰。',
          effects: { ren: 3, wei: -1 },
        },
        {
          label: '照抄，一个字也不改',
          result: '抄到第一百三十个，书记员问你能不能歇一会儿。你说不能。',
          effects: { wei: 2, ren: -2 },
        },
        {
          label: '在名单上故意写错他的名字',
          result: '士兵拿着错名字找了三天。等改过来，那人已经到了西西里。',
          effects: { ren: 2 },
          flag: 'record',
        },
      ],
      fact: '据阿庇安记载，约三百名元老和两千名骑士上了名单，西塞罗也因此被杀。',
    },
    {
      title: '阿格里帕要人',
      year: '公元前 33 年',
      age: 37,
      scene: 'agrippa',
      place: '罗马',
      text: '屋大维的得力助手阿格里帕要重修全城供水，到处找会管账、会管人的人。朋友们说，元老家的儿子不该去钻水沟。',
      options: [
        {
          label: '当天就去报到',
          result: '第一天，他带你坐船看了一遍下水道。你的鞋再也没有洗干净过。',
          effects: { ren: 1, wei: 1 },
        },
        {
          label: '先要一个体面的头衔',
          result: '他给了你头衔，也给了你一把铲子，说两样都用得上。',
          effects: { wei: 3 },
        },
        {
          label: '带上几个老书记员一起去',
          result: '他们把每根水管都编了号。阿格里帕说，这是他见过最好看的账本。',
          effects: { ren: 1 },
          flag: 'record',
        },
      ],
      fact: '这一年，阿格里帕修了尤利娅水道，还建了几百处公共水池，并乘船巡查下水道。',
    },
    {
      title: '少女水道',
      year: '公元前 20 年',
      age: 50,
      scene: 'virgo',
      place: '罗马城外',
      text: '新水渠几乎全在地下。前面是一位元老的别墅，他愿出重金，请你绕开他的花园。绕路就要多挖一整个冬天。',
      options: [
        {
          label: '不绕，从花园底下挖过去',
          result: '他的玫瑰死了一排。水通的那天，他也派仆人来接了两桶。',
          effects: { ren: 1 },
        },
        {
          label: '收下钱，绕过去',
          result: '工人们在冻土里多挖了三个月。你给自己的书房换了新地板。',
          effects: { wei: 2, ren: -2 },
        },
        {
          label: '绕过去，钱全发给工人',
          result: '那年冬天，工地上顿顿有肉。你在账上写：花园一座，猪四十头。',
          effects: { ren: 3 },
        },
      ],
      fact: '少女水道前 19 年通水，大部分在地下。传说是一个女孩给口渴的士兵指出了泉眼。',
    },
    {
      title: '偷水的人',
      year: '公元前 11 年',
      age: 59,
      scene: 'pipes',
      place: '罗马',
      text: '阿格里帕死了，奥古斯都设了专门的水务官。你查出街面下有一根私接的铅管，通往穷人住的高楼，也通往你哥哥家。',
      echoes: [{ when: ['brother'], text: '当年，你替他保守过秘密。' }],
      options: [
        {
          label: '全部拆掉，一视同仁',
          result: '哥哥半年没和你说话。高楼里的人骂你，也去水池边排队了。',
          effects: { wei: 2 },
        },
        {
          label: '拆掉哥哥的，给高楼旁修个水池',
          result: '水池很小，边上刻了一只青蛙。第二天，青蛙的头就被孩子们摸亮了。',
          effects: { ren: 3 },
          flag: 'basin',
        },
        {
          label: '只当没看见',
          result: '你在账本上空了一行。那是你这辈子唯一的一行空白。',
          effects: { wei: -1 },
        },
      ],
      fact: '罗马的管水人常在路面下偷接水管卖钱。后来的水务官靠挖出的铅管估算被偷的水量。',
    },
  ],
  endings: [
    {
      id: 'chest',
      title: '带锁的箱子',
      scene: 'e-chest',
      text: '你死后，家人打开那只箱子，里面全是你悄悄记下的事：谁在场，谁不在场，什么时辰，风往哪边吹。他们读了一夜，天亮时又锁上了。箱子一直传了下去。',
      hint: '官方怎么写是一回事，你自己另记一份。',
      when: (t) => t.flags.filter((f) => f === 'record').length >= 3,
    },
    {
      id: 'fountain',
      title: '街角的水池',
      scene: 'e-fountain',
      text: '没有哪座碑上刻着你的名字。可是高楼里的女人每天来打水，孩子们在池边打架又和好。你常坐在旁边听水声，有人嫌你挡路，请你往旁边挪一挪。',
      hint: '让住得最高、最穷的人也喝上水。',
      when: (t) => has(t, 'basin') && ren(t) >= 7,
    },
    {
      id: 'ashes',
      title: '沙滩上的灰',
      scene: 'e-ashes',
      text: '每年九月二十八日，你都在桌上多摆一只杯子。孙子问那是给谁的，你说，给一位坐过小船的老人。有一年他长大了，自己去把杯子摆好，没有再问。',
      hint: '他赢的时候你跟着，输的时候你也没有走。',
      when: (t) => has(t, 'loyal') && ren(t) >= 3,
    },
    {
      id: 'marble',
      title: '大理石上的一行字',
      scene: 'e-marble',
      text: '你进了元老院，坐在父亲当年的位子附近。水渠的拱门上刻着皇帝的名字，下面有一行小字，是你的。字太高了，要站得很远才看得清，走近反而看不见。',
      hint: '头衔、功劳和体面，你一样也没有落下。',
      when: (t) => wei(t) >= 6,
    },
    {
      id: 'brothers',
      title: '两兄弟的晚年',
      scene: 'e-brothers',
      text: '你和哥哥都老了，常在他家院子里下棋。他跟过凯撒，你跟过庞培，如今谁也说不清当年是谁赢了。水从你修的渠里流进院子，他总说，这水有点甜。',
      hint: '不算太好，也不算太坏，活到了最后。',
      when: () => true,
    },
  ],
};
