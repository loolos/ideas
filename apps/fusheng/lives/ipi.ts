import type { Life, Tally } from '../types';

// Hidden leanings: yi = loyalty to the crew, gong = standing with the overseers.
const has = (t: Tally, flag: string) => t.flags.includes(flag);

/** 伊皮, an invented hauler who grows up on the building site of the Great Pyramid. */
export const ipi: Life = {
  id: 'ipi',
  name: '伊皮',
  role: '建大金字塔的工人',
  era: '古埃及 · 约公元前 2600 年',
  intro: '你十五岁，住在尼罗河边。法老胡夫要造一座山一样的陵墓，征工的船今天靠了岸。',
  theme: 'nile',
  cover: 'sledge',
  factLabel: '史实',
  note: '伊皮是虚构的。年份为推算，学者对胡夫在位的年代仍有争论。',
  questions: [
    {
      title: '征工的船',
      year: '胡夫五年',
      age: 15,
      scene: 'levy',
      text: '每家要出一个人。名单上写的是你哥哥，可他刚有了孩子。船上的人在喊名字。',
      options: [
        {
          label: '跳上船，说你就是他',
          result: '文书看了你一眼，没有多问。哥哥追到水边，把自己的凉鞋扔给你。',
          effects: { yi: 2 },
        },
        {
          label: '和哥哥抽草秆决定',
          result: '你抽到了短的。后来你才听说，哥哥手里的那根也折短了。',
          effects: { yi: 1 },
        },
        {
          label: '自己报名，去见见世面',
          result: '你站到了最前面。工头记住了这个不用人催的孩子。',
          effects: { gong: 2 },
        },
      ],
      fact: '许多学者认为，工人是轮班征来的，不是奴隶。当时人人都对上面负有劳役。',
    },
    {
      title: '第一份活',
      year: '胡夫五年',
      age: 15,
      scene: 'bakery',
      text: '工地比你见过的任何村子都大。工头问你想去哪儿：拖石头、烤面包，还是给文书打下手？',
      options: [
        {
          label: '拖石头，和大伙在一起',
          result: '第一天，你的肩膀就磨破了。旁边的赫努分给你半块布垫。',
          effects: { yi: 2 },
        },
        {
          label: '去面包房',
          result: '你学会了听声音判断面包熟没熟。全工地的人都认得你的脸。',
          effects: { yi: 1, gong: 1 },
        },
        {
          label: '给文书打下手',
          result: '你认得了数字，也认得了自己的名字。赫努说你走路都变了。',
          effects: { gong: 2 },
          flag: 'letters',
        },
      ],
      fact: '吉萨的工人镇出土了面包作坊和大量牛羊骨头，工人们吃得不差。',
    },
    {
      title: '湿沙子',
      year: '胡夫八年',
      age: 18,
      scene: 'sledge',
      text: '你被派去拖石头。一罐水打翻在沙上，橇车忽然轻了一半。各队正在比赛，头名有赏布。',
      options: [
        {
          label: '告诉所有的队',
          result: '那年没有哪队得头名，也没有人累倒。别的队见了你，会让出阴凉。',
          effects: { yi: 3 },
        },
        {
          label: '只告诉自己队',
          result: '你们赢了三匹布。输掉的那队，往你们的绳子上抹了油。',
          effects: { yi: 1, gong: 1 },
        },
        {
          label: '报告监工，请他推广',
          result: '监工说这是他想出来的。不过从此，他有事总先找你。',
          effects: { gong: 3 },
        },
      ],
      fact: '后世的墓室壁画画了有人往橇车前倒水。实验证明，湿度合适时能省一半力气。',
    },
    {
      title: '滑落的石头',
      year: '胡夫十二年',
      age: 22,
      scene: 'accident',
      text: '坡道上，绳子断了一股，石头往回滑，压住了赫努的腿。你手里还拽着另一股绳。',
      options: [
        {
          label: '松手，冲过去拉他',
          result: '石头又滑了半步，你把他拖了出来。你的左手少了一截指头。',
          effects: { yi: 3, gong: -1 },
        },
        {
          label: '死死拽住，喊大家一起',
          result: '十九个人拽住了那块石头。赫努的腿没保住，命保住了。',
          effects: { yi: 2, gong: 1 },
        },
        {
          label: '等监工的口令',
          result: '口令来得不算慢。赫努后来从不提这件事，你也不提。',
          effects: { gong: 2, yi: -1 },
        },
      ],
      fact: '工人墓里的骨头有接好的断骨。有个人截去一条腿后，又活了十四年。',
    },
    {
      title: '看不见的地方',
      year: '胡夫十五年',
      age: 25,
      scene: 'graffiti',
      text: '你在墓室顶上的夹层里干活，这里封上后，再没有人能进来。桶里还剩一点红颜料。',
      options: [
        {
          label: '写上全队的名号',
          result: '你们叫「胡夫之友」。有人非要在旁边画一罐啤酒。',
          effects: { yi: 2 },
          flag: 'mark',
        },
        {
          label: '写上赫努的名字',
          result: '赫努拄着拐杖在下面等你。你告诉他时，他假装眼睛进了沙。',
          effects: { yi: 2 },
          flag: 'mark',
        },
        {
          label: '什么也不写，干完就走',
          result: '你把剩下的颜料交还库房。管库房的人很惊讶。',
          effects: { gong: 2 },
        },
      ],
      fact: '大金字塔的夹层里真有工队用红颜料写的名号，1837 年才被人看到。',
    },
    {
      title: '少了的啤酒',
      year: '胡夫十八年',
      age: 28,
      scene: 'beer',
      text: '这个月，每人的啤酒少了一罐，面包也小了。你带着二十个人，他们都看着你。',
      echoes: [{ when: ['letters'], text: '你看得懂账板：数目对不上。' }],
      options: [
        {
          label: '全队坐下，不干了',
          result: '坐到中午，面包变回了原来的大小。监工记下了你的名字。',
          effects: { yi: 3, gong: -2 },
        },
        {
          label: '拿着账目去找管事的大人',
          result: '偷粮的人被换掉了。新来的人对你客客气气，不敢多话。',
          effects: { yi: 1, gong: 2 },
        },
        {
          label: '把自己那份分出去，劝大家忍',
          result: '你瘦了一圈。大伙笑你傻，可谁都没有走。',
          effects: { yi: 2 },
        },
      ],
      fact: '面包和啤酒就是工钱。史上最早有记录的罢工，要到一千四百多年后。',
    },
    {
      title: '裂缝',
      year: '胡夫二十二年',
      age: 32,
      scene: 'crack',
      text: '法老墓室的花岗岩大梁上，有一条头发丝细的裂缝。只有你看见了。说出去，总要有人倒霉。',
      options: [
        {
          label: '马上报告',
          result: '大人们举着灯看了一夜。没有人倒霉，只是所有人都不许再提。',
          effects: { gong: 2 },
        },
        {
          label: '用灰泥抹平，不声张',
          result: '你抹得很平。之后每次走进那间屋子，你都先抬头看一眼。',
          effects: { yi: 1 },
        },
        {
          label: '先去问退下来的老石匠',
          result: '老石匠摸了很久，说：「山也会裂，山还是山。」你这才睡着。',
          effects: { yi: 1, gong: 1 },
        },
      ],
      fact: '国王墓室的大梁今天仍有裂缝，那是墓室下沉几厘米造成的，至今没有塌。',
    },
    {
      title: '梅勒的船',
      year: '胡夫二十六年',
      age: 36,
      scene: 'barge',
      text: '你调到梅勒的运石船上，从图拉运白石头。水涨得正高，工地催得紧。码头上，有个发烧的小工想搭船回家。',
      options: [
        {
          label: '多装两块石头',
          result: '船舷离水只剩一掌。你们到了，梅勒在日志里写：一切顺利。',
          effects: { gong: 2, yi: -1 },
        },
        {
          label: '少装一块，捎上小工',
          result: '他一路睡在石头的影子里。他母亲在岸上，给你们装了一篮无花果。',
          effects: { yi: 3 },
        },
        {
          label: '照规矩装，一块不多不少',
          result: '四十个人，三十块石头，来回四天。你开始喜欢这条河的脾气。',
          effects: { gong: 1 },
        },
      ],
      fact: '梅勒真有其人。他记录运石的日志 2013 年出土，是现存最早的有字纸草。',
    },
    {
      title: '法老走了',
      year: '胡夫二十七年',
      age: 37,
      scene: 'funeral',
      text: '胡夫去世了，巨船拆开，埋进石坑。夜里，一个陌生人找到你，拿出一袋金子，想知道墓道怎么走。',
      options: [
        {
          label: '告诉他',
          result: '金子比石头轻得多，可那晚你怎么也拿不稳。',
          flag: 'gold',
        },
        {
          label: '说不知道，请他走',
          result: '他笑了笑，说总有人会说的。你把门闩了两道。',
          effects: { yi: 1 },
        },
        {
          label: '向守卫告发',
          result: '第二天，守卫多了一倍。你领到一匹细麻布，没舍得用。',
          effects: { gong: 2 },
        },
      ],
      fact: '埋船的石坑盖板上，写着继位的雷吉德夫的名字。船 1954 年重见天日。',
    },
    {
      title: '下一座山',
      year: '雷吉德夫元年',
      age: 38,
      scene: 'newsite',
      text: '新法老要去北边另造一座。工头们在收拾绳子和橇车。你在这里过了二十三年。',
      options: [
        {
          label: '跟着去新工地',
          result: '你把凉鞋系紧。走出很远回头看，那座山还是和刚离开时一样大。',
          effects: { gong: 1 },
          flag: 'north',
        },
        {
          label: '留下，在山脚给自己修个小墓',
          result: '你用的是剩下的碎石和泥砖。老伙计们下了工，都来搭把手。',
          effects: { yi: 1 },
          flag: 'stay',
        },
        {
          label: '回老家种地',
          result: '船顺流走了两天。村口站着你哥哥，头发白了，正朝你挥手。',
          flag: 'home',
        },
      ],
      fact: '雷吉德夫的金字塔建在吉萨以北约八公里的阿布罗阿什，如今只剩底部。',
    },
  ],
  endings: [
    {
      id: 'gold',
      title: '太轻的金子',
      scene: 'e-gold',
      text: '你有了房子和牛，却不敢说钱是哪来的。每逢有人提起那座山，你就起身去添水。到老你都在等，等有人来敲门。没有人来，这才是最难熬的。',
      hint: '有人出金子，买一条路。',
      when: (t) => has(t, 'gold') && (t.stats.yi ?? 0) < 12,
    },
    {
      id: 'overseer',
      title: '工头的手杖',
      scene: 'e-overseer',
      text: '你成了工头，手里有了手杖，身后有了跟班。新工地上有个十五岁的孩子，肩膀磨破了，不敢出声。你停下脚，从怀里摸出半块旧布垫。',
      hint: '让监工信得过你，然后往北走。',
      when: (t) => has(t, 'north') && (t.stats.gong ?? 0) >= 6,
    },
    {
      id: 'name',
      title: '石头里的名字',
      scene: 'e-name',
      text: '你死后，没有人再提起你。四千四百多年过去，有人举着灯爬进那间夹层，看见墙上的红字，颜色还像昨天写的。他念不准，但他念出了声。',
      hint: '在没有人看得见的地方，留下一点什么。',
      when: (t) => has(t, 'mark') && !has(t, 'home') && (t.stats.yi ?? 0) >= 14,
    },
    {
      id: 'tomb',
      title: '山脚下的小墓',
      scene: 'e-tomb',
      text: '你的墓只有几步宽，抬头就是那座山。门口刻着一句话：谁敢弄坏这里，就叫鳄鱼和河马来找他。识字的邻居念给大家听，大家都笑了，你也笑了。',
      hint: '留在山脚，哪儿也不去。',
      when: (t) => has(t, 'stay'),
    },
    {
      id: 'river',
      title: '河边的田',
      scene: 'e-river',
      text: '你又成了一个种地的人。河水每年涨一次，退一次。孙子不信你造过山，你就带他爬上土坡，等天晴，指给他看天边那个小小的尖角。',
      hint: '那座山是大家的，田是自己的。',
      when: () => true,
    },
  ],
};
