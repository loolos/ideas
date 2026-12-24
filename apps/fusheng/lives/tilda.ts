import type { Life, Tally } from '../types';

// Hidden leanings: liang = conscience, dan = nerve.
const has = (t: Tally, flag: string) => t.flags.includes(flag);

/** Forged papers come to light when the trick ink fades them, or when no friend loses the file. */
const caught = (t: Tally) => has(t, 'forge') && (has(t, 'fade') || !has(t, 'ivy'));

/** 蒂尔达·马洛, an invented shopkeeper born in 1970, between Harry's parents and Harry. */
export const tilda: Life = {
  id: 'tilda',
  name: '蒂尔达·马洛',
  role: '对角巷笔墨铺的店主',
  era: '魔法世界 · 1981—1998',
  intro: '你是混血女巫，十一岁，刚进霍格沃茨两个月。战争打了十一年，你没见过和平的样子。',
  theme: 'alley',
  cover: 'alley',
  factLabel: '书中设定',
  note: '非官方同人作品，背景取自 J.K. 罗琳的《哈利·波特》。蒂尔达、诺拉、艾薇和她们的故事是虚构的。',
  questions: [
    {
      title: '满堂欢呼',
      year: '1981 年 11 月',
      age: 11,
      scene: 'feast',
      text: '伏地魔倒台了，礼堂里全是欢呼声。同桌艾薇却没有动，她刚收到信：父亲是食死徒，被抓了。',
      options: [
        {
          label: '跑去和大家一起庆祝',
          result: '你跳到嗓子哑了。回头时，艾薇的座位已经空了。',
        },
        {
          label: '陪艾薇坐着',
          result: '你们谁也没说话，分吃了一块凉掉的吐司。她记了很多年。',
          effects: { liang: 2 },
          flag: 'ivy',
        },
        {
          label: '写信问家里，大家都好吗',
          result: '猫头鹰第三天才回来。信上只有两个字：都在。',
          effects: { liang: 1 },
        },
      ],
      fact: '那天巫师们四处庆祝，猫头鹰大白天满天乱飞，连麻瓜都注意到了。',
    },
    {
      title: '开店的钱',
      year: '1988 年',
      age: 18,
      scene: 'tolet',
      text: '你毕业了，想在对角巷开一家笔墨铺。好友诺拉愿意来帮忙，她出身麻瓜家庭，写得一手好字。可是本钱不够。',
      options: [
        {
          label: '向古灵阁借',
          result: '妖精让你签了十一页纸。店开得很体面，诺拉是第一个店员。',
          effects: { dan: 1 },
        },
        {
          label: '和诺拉合伙，慢慢攒',
          result: '第一年，你们轮流睡在柜台后面。招牌上写着两个人的姓。',
          effects: { liang: 1, dan: 1 },
        },
        {
          label: '接手姑妈的旧铺子',
          result: '老主顾还在，老灰尘也在。你和诺拉擦了整整一星期。',
        },
      ],
      fact: '古灵阁是巫师银行，1865 年起完全由妖精掌管。',
    },
    {
      title: '体面的客人',
      year: '1992 年 8 月',
      age: 22,
      scene: 'customer',
      text: '洛哈特在书店签售，整条巷子挤满了人。马尔福先生进来订一大批羊皮纸，说不要让「那种出身」的人碰。他看着诺拉。',
      options: [
        {
          label: '请他出去',
          result: '他笑了笑，走了，三家老主顾也跟着走了。诺拉那天多泡了一壶茶。',
          effects: { dan: 2, liang: 1 },
        },
        {
          label: '赔着笑，接下订单',
          result: '这一单抵得上半年。诺拉把羊皮纸包好，手很稳，一句话没说。',
          effects: { liang: -1 },
        },
        {
          label: '让诺拉先去后屋',
          result: '你想，这是为她好。晚上关门时，她说：「下次让我自己决定。」',
        },
      ],
      fact: '签售那天，马尔福和韦斯莱两家的父亲在书店里打了一架。',
    },
    {
      title: '营地的火',
      year: '1994 年 8 月',
      age: 24,
      scene: 'camp',
      text: '你到魁地奇世界杯营地摆摊。半夜，一群蒙面人把看营地的麻瓜一家抛到空中取乐。四周都是逃跑的人。',
      options: [
        {
          label: '冲上去拦',
          result: '一道咒语擦过你的耳朵。你没能拦住，可你看见有人也停下了脚。',
          effects: { dan: 3, liang: 1 },
        },
        {
          label: '带着附近的孩子躲进树林',
          result: '你数了七遍：九个孩子，一个没少。天亮时，父母们找来了。',
          effects: { liang: 2, dan: 1 },
        },
        {
          label: '收起货箱，马上走',
          result: '货一瓶没碎。回店以后，你有好几晚睡不着。',
          effects: { dan: -1 },
        },
      ],
      fact: '食死徒当夜闹事，直到黑魔标记升上天空，他们才四散逃走。',
    },
    {
      title: '两种说法',
      year: '1996 年 2 月',
      age: 26,
      scene: 'papers',
      text: '哈利说伏地魔回来了，《预言家日报》说他撒谎。今天，《唱唱反调》登了他的专访。你店里也代卖报刊。',
      options: [
        {
          label: '两份都卖，让客人自己看',
          result: '有人买两份，有人两份都不买。你第一次在店里听见人小声争论。',
          effects: { dan: 1 },
        },
        {
          label: '只卖日报，少惹麻烦',
          result: '日报卖得照常。有个学生问起另一份，你说没听过。',
          effects: { dan: -1 },
        },
        {
          label: '把专访贴在橱窗上',
          result: '一上午，窗前没断过人。下午魔法部来了人，请你「注意整洁」。',
          effects: { dan: 2, liang: 1 },
        },
      ],
      fact: '在霍格沃茨，乌姆里奇下令：谁有这本《唱唱反调》，谁就被开除。',
    },
    {
      title: '空了的隔壁',
      year: '1996 年 8 月',
      age: 26,
      scene: 'alley',
      text: '冰淇淋店的福斯科不见了，魔杖店也空了。巷口有人兜售「护身符」，问你要不要摆进店里。',
      options: [
        {
          label: '进一批，正好卖',
          result: '三天就卖空了。一位母亲给五个孩子各买了一个，问你灵不灵。',
          effects: { liang: -2 },
        },
        {
          label: '不卖，晚上给巷子留灯',
          result: '第三夜，有人敲门。是裁缝店的学徒，她不敢一个人走回家。',
          effects: { liang: 2, dan: 1 },
        },
        {
          label: '先关店，避避风头',
          result: '你在乡下住了四个月。回来时，门锁好好的，邻居又少了两家。',
          effects: { dan: -1 },
        },
      ],
      fact: '1996 年夏，奥利凡德与福斯科相继失踪，街头有人兜售假护身符。',
    },
    {
      title: '一笔大订单',
      year: '1997 年 8 月',
      age: 27,
      scene: 'order',
      text: '魔法部换了主人，新设「麻瓜出身登记委员会」。来人要订五千张表格和配套的墨水，付现钱。诺拉在后屋，听得见。',
      options: [
        {
          label: '接单',
          result: '金币很重。诺拉帮你数完，说：「第一张表，大概是我的。」',
          effects: { liang: -2 },
          flag: 'order',
        },
        {
          label: '说缺货',
          result: '来人看了一眼满架的墨水瓶，在本子上记下你的店名。',
          effects: { dan: 1, liang: 1 },
        },
        {
          label: '接单，但换上会褪色的墨水',
          result: '诺拉调了一整夜的方子。再过几个月，写过的字会自己消失。',
          effects: { dan: 2, liang: 1 },
          flag: 'fade',
        },
      ],
      fact: '委员会由乌姆里奇主持，指控麻瓜出身的巫师「窃取魔法」。',
    },
    {
      title: '诺拉的信',
      year: '1997 年 9 月',
      age: 27,
      scene: 'letter',
      text: '传唤信到了：诺拉要去说明她的魔杖是从谁那里「偷」来的。没有巫师亲属的人，很少能平安出来。',
      echoes: [{ when: ['ivy'], text: '信角有一行小字，是艾薇的笔迹：「我在档案科，小心。」' }],
      options: [
        {
          label: '替她伪造一份家谱',
          result: '你给她编了一位巫师曾祖母。听证的人翻了很久，放诺拉回来了。暂时。',
          effects: { dan: 2, liang: 2 },
          flag: 'forge',
        },
        {
          label: '连夜送她出国',
          result: '渡船上，她把店里的钥匙还给你。你说：「先放你那里。」',
          effects: { liang: 2 },
          flag: 'abroad',
        },
        {
          label: '劝她去听证，相信法律',
          result: '她穿上最好的袍子去了。那天你等到打烊，又等到天亮。',
          effects: { liang: -1, dan: -1 },
          flag: 'hearing',
        },
      ],
      fact: '被传唤的人会被没收魔杖，有人被直接送进阿兹卡班。',
    },
    {
      title: '门口的人',
      year: '1998 年春',
      age: 28,
      scene: 'beggar',
      text: '一个没有魔杖的男人坐在你店门口，见人就喊：「把孩子还给我！」巡逻的人快到了。',
      echoes: [
        { when: ['hearing'], not: ['fade'], text: '诺拉去听证后，没有回来。' },
        { when: ['hearing', 'fade'], text: '诺拉回来了：她的案卷褪成了白纸，没人说得清该判什么。' },
        { when: ['forge', 'ivy'], not: ['fade'], text: '艾薇捎话：诺拉的案卷「不小心」丢了。' },
        { when: ['forge', 'fade'], text: '你忽然想起，那份假家谱用的也是会褪色的墨水。' },
        { when: ['abroad'], text: '诺拉从国外寄来明信片，没有写地址。' },
      ],
      options: [
        {
          label: '拉他进门',
          result: '他在后屋睡了两天。醒来第一件事，是帮你把墨水瓶排整齐。',
          effects: { liang: 2, dan: 1 },
        },
        {
          label: '塞给他一袋钱，请他快走',
          result: '他攥着钱袋看你，像是不明白你在说什么。脚步声更近了。',
          effects: { liang: 1 },
        },
        {
          label: '拉下百叶窗',
          result: '外面吵了一阵，后来安静了。你一直没有问那是谁。',
          effects: { liang: -2 },
        },
      ],
      fact: '那时对角巷有许多「无杖者」乞讨，不少店铺关了门，或改卖黑魔法用品。',
    },
    {
      title: '龙与城堡',
      year: '1998 年 5 月 1 日',
      age: 28,
      scene: 'dragon',
      text: '白天，一条龙撞破古灵阁的屋顶飞走了。夜里消息传来：霍格沃茨要开战。你的店里，还躲着几个人。',
      options: [
        {
          label: '去霍格莫德，跟众人冲进城堡',
          result: '你把灯留给他们，抓起斗篷。路上全是店主，有人还系着围裙。',
          effects: { dan: 2 },
          flag: 'fight',
        },
        {
          label: '留下，守着躲在店里的人',
          result: '你熄了灯，搬柜子顶住门。有人在黑暗里握住你的手。',
          effects: { liang: 1 },
        },
        {
          label: '带上能带的，离开英国',
          result: '你让他们跟你一起走，有两个人愿意。门没有锁。',
          flag: 'leave',
        },
      ],
      fact: '5 月 2 日凌晨，霍格莫德的店主和居民赶来增援霍格沃茨。',
    },
  ],
  endings: [
    {
      id: 'wall',
      title: '城堡墙下的名字',
      scene: 'e-wall',
      text: '你没能看见日出，它就在你身后一点点升起来。那一夜死了五十多人，你是其中一个。诺拉回到巷子，重新挂起招牌，你的名字还写在前面。',
      hint: '一次次站出来，直到最后一夜。',
      when: (t) => has(t, 'fight') && (t.stats.dan ?? 0) >= 9,
    },
    {
      id: 'wandless',
      title: '没有魔杖的人',
      scene: 'e-wand',
      text: '天还没亮，搜捕队先到了。假家谱露了馅，他们当着你的面折断了魔杖。几小时后天亮，战争结束。新魔杖不太听话，你也不急，诺拉说这叫重新练字。',
      hint: '为朋友造假，又没人替你遮掩；或者，用错了墨水。',
      when: (t) => caught(t) && !has(t, 'fight'),
    },
    {
      id: 'invoice',
      title: '发票存根',
      scene: 'e-court',
      text: '战后的法庭上，有人念出你的账本：表格五千张，墨水四十箱，已付清。你说自己只是个卖墨水的。旁听席很安静。店判给你留着，再没有人来买东西。',
      echoes: [
        { when: ['hearing'], text: '诺拉从阿兹卡班回来，路过门口，没有停。' },
        { when: ['abroad'], text: '诺拉寄回了店门钥匙，没有附信。' },
      ],
      hint: '做成了那笔大生意，也没有做什么来弥补。',
      when: (t) => has(t, 'order') && (t.stats.liang ?? 0) <= 2,
    },
    {
      id: 'elsewhere',
      title: '别处的招牌',
      scene: 'e-harbour',
      text: '你在海峡对岸重新开店，生意不错，口音也慢慢改了。每年 5 月 2 日，你关门一天，从不说原因。有一年，门缝里塞进一张对角巷的明信片：灯还亮着。',
      hint: '最后一夜，选择离开。',
      when: (t) => has(t, 'leave'),
    },
    {
      id: 'window',
      title: '长明的橱窗',
      scene: 'e-window',
      text: '店熬过了战争。九月，新生们挤进来挑第一支羽毛笔，问后屋的墙上为什么有那么多划痕。你说，那是有人在数日子。然后你教他们怎么蘸墨。',
      echoes: [
        { when: ['hearing'], not: ['fade'], text: '诺拉夏天从阿兹卡班回来了，还不爱说话，字还是那么好。' },
        { when: ['abroad'], text: '诺拉也回来了，用她那把钥匙开了门。' },
      ],
      hint: '守住店，也守住人，活到秋天。',
      when: () => true,
    },
  ],
};
