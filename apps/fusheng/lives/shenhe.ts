import { tx } from '../../../shared/i18n';
import type { Life, Tally } from '../types';

// Hidden leaning: xin = holding on to other people when it costs something.
const has = (t: Tally, flag: string) => t.flags.includes(flag);
const xin = (t: Tally) => t.stats.xin ?? 0;

/** 沈禾, an invented ordinary person born in the Deterrence Era of Liu Cixin's Death's End. */
export const shenhe: Life = {
  id: 'shenhe',
  name: tx('沈禾', 'Shen He'),
  role: tx('威慑纪元的普通人', 'An ordinary person of the Deterrence Era'),
  era: tx('《三体》世界 · 威慑纪元至广播纪元', 'The world of The Three-Body Problem · Deterrence Era to Broadcast Era'),
  intro: tx('你生在和平里。人类握着一个开关，能让两个世界同归于尽，三体舰队因此掉头离去。大人说，这叫威慑。', 'You are born in peace. Humanity holds a switch that would destroy both worlds, and so the Trisolaran fleet has turned away. The grown-ups call it deterrence.'),
  theme: 'deterrence',
  cover: 'treecity',
  factLabel: tx('书中设定', 'From the book'),
  note: tx('非官方同人作品，背景取自刘慈欣的《三体》，会透露第三部的情节。沈禾、老赵和他们的故事是虚构的。', 'Unofficial fan work set in the world of Liu Cixin’s Three-Body trilogy; it reveals the third book. Shen He, Old Zhao and their stories are invented.'),
  questions: [
    {
      title: tx('来自三体的电影', 'A film from Trisolaris'),
      year: tx('威慑纪元 53 年', 'Deterrence Era, year 53'),
      age: 16,
      scene: 'cinema',
      place: tx('中国·北京', 'China · Beijing'),
      text: tx('全班去看一部三体人拍的爱情片。片子里全是地球人的脸，同学们哭成一片。老师让每人写一句感想。', 'Your class goes to see a love story made by Trisolarans. All the faces are human, and everyone is crying. The teacher asks for one sentence each.'),
      options: [
        {
          label: tx('写：他们和我们一样', 'Write: they are just like us'),
          result: tx('老师把这句念给全班听。那几年，你真心相信这句话。', 'The teacher reads it out to the class. In those years you truly believe it.'),
          effects: { xin: 1 },
        },
        {
          label: tx('写：他们为什么这么懂我们？', 'Write: why do they understand us so well?'),
          result: tx('老师在下面画了一道线，没有打分。你一直记着那道线。', 'The teacher underlines it and gives no mark. You never forget that line.'),
          flag: 'doubt',
        },
        {
          label: tx('写：我也想拍电影', 'Write: I want to make films too'),
          result: tx('你用攒的钱买了一台旧相机。镜头盖丢了，你用瓶盖代替。', 'You save up and buy an old camera. The lens cap is lost, so you use a bottle top.'),
          flag: 'camera',
        },
      ],
      fact: tx('三体人学习人类文化，再把自己的作品送回地球。观众常常分不出作者是谁。', 'Trisolarans studied human culture and sent works of their own to Earth. Audiences often couldn’t tell who had made them.'),
    },
    {
      title: tx('楼下的公元人', 'The man from the Common Era'),
      year: tx('威慑纪元 57 年', 'Deterrence Era, year 57'),
      age: 20,
      scene: 'neighbour',
      place: tx('中国·北京', 'China · Beijing'),
      text: tx('老赵从两百多年前冬眠过来，刚搬到楼下。他嗓门大，留胡子，总在囤罐头。邻居们嫌他粗野，想请他搬走。', 'Old Zhao slept here from over two hundred years ago and has just moved in downstairs. He is loud, has a beard, and is forever storing tins. The neighbours find him coarse and want him to leave.'),
      options: [
        {
          label: tx('敲门请他吃饭', 'Knock and invite him to dinner'),
          result: tx('他带来两百年前的酒，教你怎么生火、补鞋，还给你看一枚印着柏林电视塔的旧邮票。', 'He brings wine two hundred years old, teaches you to light a fire and mend shoes, and shows you an old stamp with Berlin’s television tower.'),
          effects: { xin: 2 },
          flag: 'zhao',
        },
        {
          label: tx('在联名信上签字', 'Sign the petition'),
          result: tx('老赵没有争，只是把罐头一箱箱搬上车。有一箱他忘在了楼道里。', 'Old Zhao doesn’t argue. He just loads his tins onto a truck, box after box. One box he forgets on the stairs.'),
          effects: { xin: -1 },
        },
        {
          label: tx('两边都不得罪', 'Keep on good terms with both sides'),
          result: tx('信没有凑够人数。老赵见了你点点头，你也点点头。', 'The petition doesn’t get enough names. When Old Zhao sees you he nods, and you nod back.'),
        },
      ],
      fact: tx('书里把冬眠到未来的人叫「公元人」。这时的男人大多外表柔美，和他们很不一样。', 'In the book, people who hibernated into the future are called “Common Era people”. Men of this time mostly look gentle, and quite different from them.'),
    },
    {
      title: tx('一个人的开关', 'One man’s switch'),
      year: tx('威慑纪元 60 年', 'Deterrence Era, year 60'),
      age: 23,
      scene: 'wallfacer',
      place: tx('中国·北京', 'China · Beijing'),
      text: tx('罗辑独自守着那个开关，五十多年了。小时候课本说他是救世主，现在街上的人喊他暴君，要求换人。', 'Luo Ji has guarded the switch alone for over fifty years. In your school books he was the saviour. Now people in the street call him a tyrant and want him replaced.'),
      options: [
        {
          label: tx('跟着游行，要求换人', 'March with them for a change'),
          result: tx('队伍里有歌声和气球，像过节。没有人说得清，换谁更好。', 'There are songs and balloons, like a holiday. No one can quite say who would be better.'),
          effects: { xin: -1 },
          memo: 'marched',
        },
        {
          label: tx('给罗辑写一封感谢信', 'Write Luo Ji a letter of thanks'),
          result: tx('信没有回音。很久以后你才知道，那几年他几乎没有收到过信。', 'There is no answer. Only much later do you learn that he hardly got any letters in those years.'),
          effects: { xin: 1 },
          memo: 'thanks',
        },
        {
          label: tx('在家里存一箱水和干粮', 'Store a box of water and dry food at home'),
          result: tx('朋友笑你像个公元人。箱子塞在床底下，你也渐渐忘了它。', 'Your friends laugh and call you a Common Era person. The box goes under your bed, and slowly you forget it.'),
          flag: 'stock',
        },
      ],
      fact: tx('罗辑守了五十四年。人们先奉他为救世主，后来又怕他，说他是暴君。', 'Luo Ji kept watch for fifty-four years. People first honoured him as a saviour, then feared him and called him a tyrant.'),
    },
    {
      title: tx('第二位执剑人', 'The second Swordholder'),
      year: tx('威慑纪元 61 年', 'Deterrence Era, year 61'),
      age: 24,
      scene: 'vote',
      place: tx('中国·北京', 'China · Beijing'),
      text: tx('要选接替罗辑的人，也就是执剑人。六位候选人都是公元男人，脸色很硬。大家更盼望温和的程心出来。你怎么表态？', 'Someone must succeed Luo Ji as Swordholder. All six candidates are hard-faced men from the Common Era. People would rather see gentle Cheng Xin. What do you say?'),
      echoes: [
        { when: ['marched'], text: tx('「换人」这两个字，你也上街喊过。', '“Replace him”: you shouted it in the street too.') },
        { when: ['thanks'], text: tx('你写给罗辑的信，还是没有回音。', 'Your letter to Luo Ji still has no answer.') },
        { when: ['doubt'], text: tx('你想起老师画的那道线。', 'You think of the line your teacher drew.') },
      ],
      options: [
        {
          label: tx('支持程心', 'Support Cheng Xin'),
          result: tx('她当选那天，满街的人都在微笑。你也觉得，天好像更蓝了。', 'The day she is elected everyone in the street is smiling. The sky seems bluer to you, too.'),
          effects: { xin: 1 },
          memo: 'cheng',
        },
        {
          label: tx('支持最强硬的那个人', 'Support the hardest of the men'),
          result: tx('同事们端着盘子换了桌。你一个人吃完了那顿午饭。', 'Your colleagues take their trays to another table. You finish lunch alone.'),
          effects: { xin: -1 },
          flag: 'doubt',
          memo: 'hard',
        },
        {
          label: tx('不表态', 'Don’t say'),
          result: tx('你说你还没想好。结果出来时，你确实还没有想好。', 'You say you haven’t decided yet. When the result comes, you still haven’t.'),
        },
      ],
      fact: tx('三体人估计罗辑有九成可能按下开关，程心不到两成。人类没有看到这个数字。', 'The Trisolarans put the chance that Luo Ji would press the switch at about ninety per cent, and Cheng Xin at under twenty. Humanity never saw these numbers.'),
    },
    {
      title: tx('十五分钟', 'Fifteen minutes'),
      year: tx('威慑纪元 62 年 11 月', 'Deterrence Era, November of year 62'),
      age: 25,
      scene: 'droplet',
      place: tx('中国·北京', 'China · Beijing'),
      text: tx('开关刚交到程心手里，警报就响了：水滴正扑向地球。没有人按下开关。通信断了，街上的人都抬头看天。', 'The switch has only just passed to Cheng Xin when the alarm sounds: droplets are racing towards Earth. No one presses the switch. All lines go dead, and everyone in the street looks up at the sky.'),
      echoes: [
        { when: ['stock'], text: tx('你想起床底下那只箱子。', 'You think of the box under your bed.') },
        { when: ['cheng'], text: tx('她也是你支持过的人。', 'You supported her too.') },
        { when: ['hard'], text: tx('你当初支持的不是她。', 'She wasn’t the one you supported.') },
      ],
      options: [
        {
          label: tx('往家跑，先找到家人', 'Run home and find your family first'),
          result: tx('你跑了四十分钟。母亲站在门口，手里还拿着洗了一半的碗。', 'You run for forty minutes. Your mother stands at the door with a half-washed bowl in her hand.'),
          effects: { xin: 1 },
        },
        {
          label: tx('留在街上，扶起跌倒的人', 'Stay in the street and help the fallen up'),
          result: tx('你扶起了十一个人。最后一个老人问你，和平还在不在。', 'You help eleven people to their feet. The last, an old man, asks if there is still peace.'),
          effects: { xin: 2 },
        },
        {
          label: tx('去商店搬吃的', 'Go to a shop for food'),
          result: tx('货架很快空了。你抱着六袋米，不敢看别人的眼睛。', 'The shelves are soon empty. You carry six bags of rice and can’t look anyone in the eye.'),
          effects: { xin: -1 },
          flag: 'stock',
        },
      ],
      fact: tx('交接后约十五分钟，水滴就摧毁了地球上的引力波天线，威慑结束了。', 'About fifteen minutes after the handover, droplets destroyed the gravitational wave antennas on Earth, and deterrence was over.'),
    },
    {
      title: tx('去澳大利亚', 'To Australia'),
      year: tx('威慑后第 1 年', 'Year 1 after deterrence'),
      age: 26,
      scene: 'exodus',
      place: tx('中国·北京', 'China · Beijing'),
      text: tx('三体的代言人智子宣布：一年之内，全人类都要搬到澳大利亚。替她维持秩序的治安军正在招人，家属有优待。', 'Sophon, who speaks for Trisolaris, announces that all humanity must move to Australia within a year. The Earth Security Force that keeps order for her is recruiting, with privileges for families.'),
      echoes: [
        { when: ['camera'], text: tx('那台旧相机，你犹豫了很久要不要带。', 'You hesitate a long time over whether to take the old camera.') },
      ],
      options: [
        {
          label: tx('带着母亲上船', 'Board the ship with your mother'),
          result: tx('每人只许带一只箱子。母亲带了一包菜籽，说那边总有土。', 'One suitcase each. Your mother brings a packet of vegetable seeds. There is bound to be soil over there, she says.'),
          effects: { xin: 1 },
          memo: 'seeds',
        },
        {
          label: tx('加入治安军', 'Join the Security Force'),
          result: tx('你领到制服和一根电棍。母亲分到了靠窗的铺位，她一路没有和你说话。', 'You get a uniform and an electric baton. Your mother gets a berth by the window. She doesn’t speak to you the whole way.'),
          effects: { xin: -3 },
          flag: 'guard',
        },
        {
          label: tx('让母亲先走，自己去找抵抗运动', 'Send your mother ahead and look for the Resistance'),
          result: tx('你在山里送了半年的信，被抓到时，口袋里只剩一块糖。你也被押上了船。', 'For half a year you carry messages in the mountains. When you are caught there is one sweet left in your pocket. You are put on a ship too.'),
          effects: { xin: 2 },
          flag: 'resist',
        },
      ],
      fact: tx('智子要全人类一年内迁往澳大利亚。留下来抵抗的有一两百万人，罗辑也在其中。', 'Sophon gave all humanity a year to move to Australia. One or two million stayed behind to resist, Luo Ji among them.'),
    },
    {
      title: tx('四十亿人', 'Four billion people'),
      year: tx('威慑后第 2 年', 'Year 2 after deterrence'),
      age: 26,
      scene: 'camp-au',
      place: tx('澳大利亚·移民区', 'Australia · settlement zone'),
      text: tx('几十亿人挤在一片大陆上，棚屋连到天边。配给一天比一天少。隔壁棚屋的老人走了，没有人知道他叫什么。', 'Billions are crowded onto one continent, with huts to the horizon. Rations shrink daily. The old man in the next hut has died, and no one knows his name.'),
      echoes: [
        { when: ['resist'], text: tx('你在人堆里找了三天，才找到母亲。', 'You searched the crowds for three days before you found your mother.') },
        { when: ['zhao'], text: tx('你想起老赵教过你生火。', 'You remember that Old Zhao taught you to light a fire.') },
        { when: ['guard'], text: tx('你穿着制服，没有人和你搭话。', 'You wear the uniform, and no one talks to you.') },
      ],
      options: [
        {
          label: tx('找张纸，记下死者的名字', 'Find paper and write down the names of the dead'),
          result: tx('第一天你记了九个。后来有人专门走很远的路，来请你添一个名字。', 'On the first day you write nine. Later people walk a long way to ask you to add a name.'),
          effects: { xin: 2 },
          flag: 'names',
        },
        {
          label: tx('在棚屋后面开一小块菜地', 'Dig a small vegetable patch behind the hut'),
          result: tx('土又红又硬。第一棵苗冒头那天，来了三十多个人看。', 'The soil is red and hard. On the day the first shoot appears, more than thirty people come to look.'),
          effects: { xin: 1 },
          memo: 'plot',
        },
        {
          label: tx('守好自己的配给，少出门', 'Guard your rations and stay in'),
          result: tx('你把饼干数了又数。夜里隔壁的孩子在哭，你翻了个身。', 'You count your biscuits again and again. At night the child next door cries. You turn over.'),
          effects: { xin: -1 },
        },
      ],
      fact: tx('约四十亿人被赶进澳大利亚。当地土著老人弗雷斯收留了程心。', 'About four billion people were driven into Australia. Fraisse, an old Aboriginal man, took Cheng Xin in.'),
    },
    {
      title: tx('没有粮食了', 'No more food'),
      year: tx('威慑后第 2 年', 'Year 2 after deterrence'),
      age: 26,
      scene: 'blackout',
      place: tx('澳大利亚·移民区', 'Australia · settlement zone'),
      text: tx('电厂全被炸毁了。智子宣布，以后不会再有粮食送来，能活多少人，由你们自己决定。人群静了几秒，乱了起来。', 'All the power stations have been blown up. Sophon announces that no more food will come, and that how many live is for you to decide. The crowd is silent for a few seconds, and then chaos breaks out.'),
      echoes: [
        { when: ['guard'], text: tx('你腰上还别着那根电棍。', 'The electric baton is still at your belt.') },
        { when: ['names'], text: tx('你的名单已经写满了三张纸。', 'Your list already fills three sheets.') },
        { when: ['plot'], text: tx('你种的菜苗，一夜之间被拔光了。', 'Your seedlings were all pulled up overnight.') },
      ],
      options: [
        {
          label: tx('把剩下的吃的分给孩子们', 'Share what is left among the children'),
          result: tx('每个孩子分到半块饼干。那一晚很长，可是这一片没有人动手。', 'Each child gets half a biscuit. The night is long, but around you no one raises a hand.'),
          effects: { xin: 3 },
        },
        {
          label: tx('拿起铁棍，守住家门', 'Take an iron bar and guard your door'),
          result: tx('有人来过，看见你，又走了。你一直没有放下那根铁棍。', 'People come, see you, and leave. You don’t put the bar down all night.'),
          effects: { xin: -1 },
        },
        {
          label: tx('带着家人往沙漠里走', 'Take your family into the desert'),
          result: tx('你们走到半夜，听见身后有人喊：水滴走了！喊的人自己也不信。', 'At midnight someone behind you shouts: the droplets have gone! Even the one shouting doesn’t believe it.'),
        },
      ],
      fact: tx('危急关头，太空中的「万有引力号」广播了三体世界的坐标。水滴撤走，人类得救。', 'At the last moment the ship Gravity, out in space, broadcast the position of Trisolaris. The droplets withdrew, and humanity was saved.'),
    },
    {
      title: tx('误响的警报', 'A false alarm'),
      year: tx('广播纪元 8 年', 'Broadcast Era, year 8'),
      age: 34,
      scene: 'alarm',
      place: tx('中国·北京', 'China · Beijing'),
      text: tx('你回家八年了。去年，人们看见三体的太阳炸成一团光，都知道太阳系迟早也会这样。今天，打击警报忽然响了。', 'You have been home for eight years. Last year people saw the Trisolaran sun burst into light, and everyone knows the same will come here one day. Today, suddenly, the attack alarm sounds.'),
      options: [
        {
          label: tx('去太空港，设法挤上飞船', 'Go to the spaceport and try to get on a ship'),
          result: tx('飞船没等人群散开就点了火。你被气浪掀倒，爬起来时，警报解除了。', 'A ship fires its engines before the crowd has cleared. The blast knocks you over, and when you get up the alarm has been called off.'),
          effects: { xin: -1 },
          memo: 'port',
        },
        {
          label: tx('回家，和母亲把饭吃完', 'Go home and finish dinner with your mother'),
          result: tx('母亲多炒了一个菜。吃到一半，广播说是误报。你们接着吃。', 'Your mother cooks one more dish. Halfway through, the radio says it was a false alarm. You go on eating.'),
          effects: { xin: 1 },
        },
        {
          label: tx('去学校，陪没人接的孩子', 'Go to the school, to children no one has fetched'),
          result: tx('你教他们唱一首很老的歌。唱到第三遍，家长们红着眼睛跑进来。', 'You teach them a very old song. The third time through, parents run in with red eyes.'),
          effects: { xin: 2 },
        },
      ],
      fact: tx('书里的误报中，有飞船提前点火，烧死了周围的人。逃生的机会，从来不平等。', 'In the book’s false alarm some ships took off too early and burned the people around them. The chance to escape was never equal.'),
    },
    {
      title: tx('往哪里躲', 'Where to hide'),
      year: tx('广播纪元 8 年', 'Broadcast Era, year 8'),
      age: 34,
      scene: 'shelter',
      place: tx('中国·北京', 'China · Beijing'),
      text: tx('新计划公布了：在木星等大行星背后造太空城，太阳炸了也能躲过去。要造好几十年。你可以报名，也可以冬眠去等。', 'A new plan: space cities behind Jupiter and the other giant planets, to shelter there when the sun explodes. It will take decades. You can sign up, or wait for it in hibernation.'),
      echoes: [
        { when: ['doubt'], text: tx('你又想问：为什么大家都这么放心？', 'You want to ask again: why is everyone so sure?') },
        { when: ['port'], text: tx('上次挤飞船摔的那一跤，现在还疼。', 'You still ache from your fall at the spaceport.') },
      ],
      options: [
        {
          label: tx('报名去造太空城', 'Sign up to build the space cities'),
          result: tx('你学了焊接。第一次出舱时，木星占满了半边天，你忘了呼吸。', 'You learn to weld. The first time you go outside, Jupiter fills half the sky, and you forget to breathe.'),
          flag: 'bunker',
        },
        {
          label: tx('冬眠，去看看未来', 'Hibernate and see the future'),
          result: tx('护士让你从一百往回数。你数到九十三，忽然想起忘了关窗。', 'The nurse has you count back from a hundred. At ninety-three you remember that you left the window open.'),
          flag: 'sleep',
        },
        {
          label: tx('留在地球', 'Stay on Earth'),
          result: tx('你退掉了表格。回家路上，你买了一包菜籽。', 'You hand the form back. On the way home you buy a packet of vegetable seeds.'),
          effects: { xin: 1 },
          flag: 'stay',
          instead: [{ when: ['seeds'], result: tx('你退掉了表格。回家路上，你买了一包菜籽，和母亲当年带上船的一样。', 'You hand the form back. On the way home you buy a packet of vegetable seeds, the same kind your mother once took aboard.') }],
        },
      ],
      fact: tx('这叫「掩体计划」。书中后来有几亿人住进了大行星背后的太空城。', 'This was the Bunker Project. Later in the book, hundreds of millions live in space cities behind the giant planets.'),
    },
  ],
  endings: [
    {
      id: 'uniform',
      title: tx('衣柜里的制服', 'The uniform in the wardrobe'),
      scene: 'e-uniform',
      text: tx('你把那身制服锁在柜子里，搬了七次家，没有打开过。有人认出你，也有人装作没认出。你老了以后，常常梦见一条很长的队伍，自己站在队伍外面。', 'You keep the uniform locked in a wardrobe. You move seven times and never open it. Some people recognise you, and some pretend not to. When you are old you often dream of a very long line of people, with yourself standing outside it.'),
      hint: tx('有一身衣服，穿上容易，脱下很难。', 'Some clothes are easy to put on and hard to take off.'),
      when: (t) => has(t, 'guard') && !has(t, 'sleep') && xin(t) < 5,
    },
    {
      id: 'names',
      title: tx('一本名字', 'A book of names'),
      scene: 'e-names',
      text: tx('你记下的名字，后来装满了一整面墙。每年都有人来，用手指一行行找过去。有个孩子问，这些人做过什么大事。你说，他们做过饭，修过鞋，等过人。', 'The names you wrote down fill a whole wall. Every year people come and search line by line with a finger. A child asks what great things these people did. They cooked, you say. They mended shoes. They waited for someone.'),
      hint: tx('记住那些没有人记得的人。', 'Remember the people no one remembers.'),
      when: (t) => has(t, 'names') && !has(t, 'sleep') && xin(t) >= 6,
    },
    {
      id: 'painting',
      title: tx('最后一幅画', 'The last picture'),
      scene: 'e-painting',
      text: tx('你醒来时，已是一百多年以后。一张小纸片一样的东西飘进太阳系，星球一颗接一颗变平，像巨大的画。大家都在哭。你看着地球的那一幅，找你家的窗户。', 'When you wake, more than a hundred years have passed. Something like a slip of paper drifts into the solar system, and one planet after another goes flat, like a giant painting. Everyone is crying. You look at the picture of Earth and search for your window.'),
      hint: tx('闭上眼睛，去未来看看。', 'Close your eyes, and see the future.'),
      when: (t) => has(t, 'sleep'),
    },
    {
      id: 'jupiter',
      title: tx('木星的影子里', 'In Jupiter’s shadow'),
      scene: 'e-jupiter',
      text: tx('你亲手焊过的城市住进了几百万人。这里的孩子没见过海，也没淋过雨。你给他们讲，雨是从天上掉下来的水。他们听完，抬头看看弯过头顶的街道。', 'Millions live in the city you welded with your own hands. The children here have never seen the sea or stood in the rain. You tell them that rain is water that falls from the sky. When you finish, they look up at the streets curving overhead.'),
      hint: tx('亲手造一个躲得过去的地方。', 'Build with your own hands a place to hide.'),
      when: (t) => has(t, 'bunker'),
    },
    {
      id: 'garden',
      title: tx('留下来的人', 'The ones who stayed'),
      scene: 'e-garden',
      text: tx('亲友一批批飞走，城市渐渐安静，鹿走上了大街。你在楼下种了一大片菜，谁路过都能摘。天气好的晚上，你搬出椅子看星星。它们看起来，还是很温柔。', 'Friends and family fly off, group by group. The city grows quiet, and deer walk the main street. In front of your building you have planted a large vegetable garden, free to anyone who passes. On clear evenings you carry out a chair and look at the stars. They still look very gentle.'),
      hint: tx('大家都要走的时候，买一包菜籽。', 'When everyone is leaving, buy a packet of seeds.'),
      when: () => true,
    },
  ],
};
