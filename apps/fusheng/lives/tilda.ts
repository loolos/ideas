import { tx } from '../../../shared/i18n';
import type { Life, Tally } from '../types';

// Hidden leanings: liang = conscience, dan = nerve.
const has = (t: Tally, flag: string) => t.flags.includes(flag);

/** Forged papers come to light when the trick ink fades them, or when no friend loses the file. */
const caught = (t: Tally) => has(t, 'forge') && (has(t, 'fade') || !has(t, 'ivy'));

/** 蒂尔达·马洛, an invented shopkeeper born in 1970, between Harry's parents and Harry. */
export const tilda: Life = {
  id: 'tilda',
  name: tx('蒂尔达·马洛', 'Tilda Marlow'),
  role: tx('对角巷笔墨铺的店主', 'Owner of a quill and ink shop in Diagon Alley'),
  era: tx('魔法世界 · 1981—1998', 'The wizarding world · 1981–1998'),
  intro: tx('你是混血女巫，十一岁，刚进霍格沃茨两个月。战争打了十一年，你没见过和平的样子。', 'You are a half-blood witch of eleven, two months into Hogwarts. The war has lasted eleven years, and you have never seen what peace looks like.'),
  theme: 'alley',
  cover: 'alley',
  factLabel: tx('书中设定', 'From the book'),
  note: tx('非官方同人作品，背景取自 J.K. 罗琳的《哈利·波特》。蒂尔达、诺拉、艾薇和她们的故事是虚构的。', 'Unofficial fan work set in the world of J.K. Rowling’s Harry Potter. Tilda, Nora, Ivy and their stories are invented.'),
  questions: [
    {
      title: tx('满堂欢呼', 'The whole hall cheers'),
      year: tx('1981 年 11 月', 'November 1981'),
      age: 11,
      scene: 'feast',
      text: tx('伏地魔倒台了，礼堂里全是欢呼声。同桌艾薇却没有动，她刚收到信：父亲是食死徒，被抓了。', 'Voldemort has fallen, and the Great Hall is full of cheering. Only Ivy, next to you, doesn’t move. A letter has just told her that her father is a Death Eater and has been arrested.'),
      options: [
        {
          label: tx('跑去和大家一起庆祝', 'Run and celebrate with the others'),
          result: tx('你跳到嗓子哑了。回头时，艾薇的座位已经空了。', 'You jump and shout until your voice is gone. When you turn round, Ivy’s seat is empty.'),
        },
        {
          label: tx('陪艾薇坐着', 'Sit with Ivy'),
          result: tx('你们谁也没说话，分吃了一块凉掉的吐司。她记了很多年。', 'Neither of you says anything. You share a piece of cold toast. She remembers it for years.'),
          effects: { liang: 2 },
          flag: 'ivy',
        },
        {
          label: tx('写信问家里，大家都好吗', 'Write home: is everyone all right?'),
          result: tx('猫头鹰第三天才回来。信上只有两个字：都在。', 'The owl takes three days to return. The letter has two words: all here.'),
          effects: { liang: 1 },
        },
      ],
      fact: tx('那天巫师们四处庆祝，猫头鹰大白天满天乱飞，连麻瓜都注意到了。', 'That day wizards celebrated everywhere, and so many owls flew about in broad daylight that even Muggles noticed.'),
    },
    {
      title: tx('开店的钱', 'Money for a shop'),
      year: tx('1988 年', '1988'),
      age: 18,
      scene: 'tolet',
      text: tx('你毕业了，想在对角巷开一家笔墨铺。好友诺拉愿意来帮忙，她出身麻瓜家庭，写得一手好字。可是本钱不够。', 'You have finished school and want to open a quill and ink shop in Diagon Alley. Your friend Nora will help. She comes from a Muggle family and has beautiful handwriting. But you haven’t enough money.'),
      options: [
        {
          label: tx('向古灵阁借', 'Borrow from Gringotts'),
          result: tx('妖精让你签了十一页纸。店开得很体面，诺拉是第一个店员。', 'The goblin has you sign eleven pages. The shop looks splendid, and Nora is its first assistant.'),
          effects: { dan: 1 },
        },
        {
          label: tx('和诺拉合伙，慢慢攒', 'Go into business with Nora and save up slowly'),
          result: tx('第一年，你们轮流睡在柜台后面。招牌上写着两个人的姓。', 'In the first year you take turns sleeping behind the counter. The sign bears both your names.'),
          effects: { liang: 1, dan: 1 },
          memo: 'partner',
        },
        {
          label: tx('接手姑妈的旧铺子', 'Take over your aunt’s old shop'),
          result: tx('老主顾还在，老灰尘也在。你和诺拉擦了整整一星期。', 'The old customers are still here, and so is the old dust. You and Nora scrub for a whole week.'),
        },
      ],
      fact: tx('古灵阁是巫师银行，1865 年起完全由妖精掌管。', 'Gringotts is the wizards’ bank, run entirely by goblins since 1865.'),
    },
    {
      title: tx('体面的客人', 'A respectable customer'),
      year: tx('1992 年 8 月', 'August 1992'),
      age: 22,
      scene: 'customer',
      text: tx('洛哈特在书店签售，整条巷子挤满了人。马尔福先生进来订一大批羊皮纸，说不要让「那种出身」的人碰。他看着诺拉。', 'Lockhart is signing books, and the whole alley is packed. Mr Malfoy comes in to order a large load of parchment, and doesn’t want it touched by people of “that sort”. He is looking at Nora.'),
      echoes: [
        { when: ['partner'], text: tx('招牌上，也有诺拉的姓。', 'Nora’s name is on the sign too.') },
      ],
      options: [
        {
          label: tx('请他出去', 'Ask him to leave'),
          result: tx('他笑了笑，走了，三家老主顾也跟着走了。诺拉那天多泡了一壶茶。', 'He smiles and goes, and three old customers go with him. That day Nora makes one more pot of tea.'),
          effects: { dan: 2, liang: 1 },
        },
        {
          label: tx('赔着笑，接下订单', 'Smile and take the order'),
          result: tx('这一单抵得上半年。诺拉把羊皮纸包好，手很稳，一句话没说。', 'It is worth half a year. Nora wraps the parchment with steady hands and doesn’t say a word.'),
          effects: { liang: -1 },
          memo: 'served',
        },
        {
          label: tx('让诺拉先去后屋', 'Send Nora to the back room first'),
          result: tx('你想，这是为她好。晚上关门时，她说：「下次让我自己决定。」', 'You think it is for her own good. At closing time she says, “Next time, let me decide.”'),
          memo: 'hidden',
        },
      ],
      fact: tx('签售那天，马尔福和韦斯莱两家的父亲在书店里打了一架。', 'At the signing that day the fathers of the Malfoy and Weasley families fought in the bookshop.'),
    },
    {
      title: tx('营地的火', 'Fire at the campsite'),
      year: tx('1994 年 8 月', 'August 1994'),
      age: 24,
      scene: 'camp',
      text: tx('你到魁地奇世界杯营地摆摊。半夜，一群蒙面人把看营地的麻瓜一家抛到空中取乐。四周都是逃跑的人。', 'You have a stall at the Quidditch World Cup. At midnight masked wizards throw the Muggle family who run the campsite into the air for fun. People are running in every direction.'),
      options: [
        {
          label: tx('冲上去拦', 'Run and try to stop them'),
          result: tx('一道咒语擦过你的耳朵。你没能拦住，可你看见有人也停下了脚。', 'A curse brushes past your ear. You can’t stop them, but you see someone else stop running too.'),
          effects: { dan: 3, liang: 1 },
        },
        {
          label: tx('带着附近的孩子躲进树林', 'Take the children nearby into the woods'),
          result: tx('你数了七遍：九个孩子，一个没少。天亮时，父母们找来了。', 'You count seven times: nine children, none missing. At dawn their parents find you.'),
          effects: { liang: 2, dan: 1 },
        },
        {
          label: tx('收起货箱，马上走', 'Pack your boxes and leave at once'),
          result: tx('货一瓶没碎。回店以后，你有好几晚睡不着。', 'Not one bottle is broken. Back at the shop, you don’t sleep for several nights.'),
          effects: { dan: -1 },
        },
      ],
      fact: tx('食死徒当夜闹事，直到黑魔标记升上天空，他们才四散逃走。', 'Death Eaters rampaged that night until the Dark Mark rose into the sky. Then they scattered.'),
    },
    {
      title: tx('两种说法', 'Two versions'),
      year: tx('1996 年 2 月', 'February 1996'),
      age: 26,
      scene: 'papers',
      text: tx('哈利说伏地魔回来了，《预言家日报》说他撒谎。今天，《唱唱反调》登了他的专访。你店里也代卖报刊。', 'Harry says Voldemort is back; the Daily Prophet says he is lying. Today the Quibbler prints his interview. Your shop sells papers too.'),
      options: [
        {
          label: tx('两份都卖，让客人自己看', 'Sell both, and let customers decide'),
          result: tx('有人买两份，有人两份都不买。你第一次在店里听见人小声争论。', 'Some buy both, some neither. For the first time you hear people quietly arguing in your shop.'),
          effects: { dan: 1 },
        },
        {
          label: tx('只卖日报，少惹麻烦', 'Sell only the Prophet, less trouble'),
          result: tx('日报卖得照常。有个学生问起另一份，你说没听过。', 'The Prophet sells as always. A student asks for the other one. You say you’ve never heard of it.'),
          effects: { dan: -1 },
        },
        {
          label: tx('把专访贴在橱窗上', 'Put the interview in the window'),
          result: tx('一上午，窗前没断过人。下午魔法部来了人，请你「注意整洁」。', 'All morning there are people at the window. In the afternoon someone from the Ministry asks you to “keep things tidy”.'),
          effects: { dan: 2, liang: 1 },
          memo: 'window',
        },
      ],
      fact: tx('在霍格沃茨，乌姆里奇下令：谁有这本《唱唱反调》，谁就被开除。', 'At Hogwarts, Umbridge decreed that anyone found with that Quibbler would be expelled.'),
    },
    {
      title: tx('空了的隔壁', 'Empty next door'),
      year: tx('1996 年 8 月', 'August 1996'),
      age: 26,
      scene: 'alley',
      text: tx('冰淇淋店的福斯科不见了，魔杖店也空了。巷口有人兜售「护身符」，问你要不要摆进店里。', 'Fortescue from the ice cream parlour has vanished, and the wand shop is empty too. At the end of the alley a man sells “amulets” and asks if you want to stock some.'),
      echoes: [
        { when: ['window'], text: tx('你贴过专访的那扇橱窗，昨晚被人砸了。', 'The window where you put up the interview was smashed last night.') },
      ],
      options: [
        {
          label: tx('进一批，正好卖', 'Order a batch: they sell well now'),
          result: tx('三天就卖空了。一位母亲给五个孩子各买了一个，问你灵不灵。', 'They are gone in three days. One mother buys one for each of her five children and asks if they work.'),
          effects: { liang: -2 },
        },
        {
          label: tx('不卖，晚上给巷子留灯', 'Refuse, and leave a light on for the alley at night'),
          result: tx('第三夜，有人敲门。是裁缝店的学徒，她不敢一个人走回家。', 'On the third night there is a knock. It is the girl from the dressmaker’s, who doesn’t dare walk home alone.'),
          effects: { liang: 2, dan: 1 },
        },
        {
          label: tx('先关店，避避风头', 'Close the shop until things calm down'),
          result: tx('你在乡下住了四个月。回来时，门锁好好的，邻居又少了两家。', 'You spend four months in the country. When you return the lock is untouched, and two more neighbours are gone.'),
          effects: { dan: -1 },
        },
      ],
      fact: tx('1996 年夏，奥利凡德与福斯科相继失踪，街头有人兜售假护身符。', 'In the summer of 1996 Ollivander and Fortescue vanished one after the other, and false amulets were sold in the streets.'),
    },
    {
      title: tx('一笔大订单', 'A large order'),
      year: tx('1997 年 8 月', 'August 1997'),
      age: 27,
      scene: 'order',
      text: tx('魔法部换了主人，新设「麻瓜出身登记委员会」。来人要订五千张表格和配套的墨水，付现钱。诺拉在后屋，听得见。', 'The Ministry has new masters and a new Muggle-born Registration Commission. A man orders five thousand forms, with ink to match, and pays in cash. Nora is in the back room and can hear everything.'),
      echoes: [
        { when: ['served'], text: tx('五年前你赔着笑接单时，她也在场。', 'She was there too five years ago, when you smiled and took that order.') },
        { when: ['hidden'], text: tx('她说过：「下次让我自己决定。」', '“Next time, let me decide,” she once said.') },
      ],
      options: [
        {
          label: tx('接单', 'Take the order'),
          result: tx('金币很重。诺拉帮你数完，说：「第一张表，大概是我的。」', 'The gold is heavy. Nora helps you count it and says, “The first form is probably mine.”'),
          effects: { liang: -2 },
          flag: 'order',
        },
        {
          label: tx('说缺货', 'Say you’re out of stock'),
          result: tx('来人看了一眼满架的墨水瓶，在本子上记下你的店名。', 'The man looks at shelves full of ink bottles, and writes down the name of your shop.'),
          effects: { dan: 1, liang: 1 },
        },
        {
          label: tx('接单，但换上会褪色的墨水', 'Take it, but supply ink that fades'),
          result: tx('诺拉调了一整夜的方子。再过几个月，写过的字会自己消失。', 'Nora works on the recipe all night. In a few months whatever is written will disappear by itself.'),
          effects: { dan: 2, liang: 1 },
          flag: 'fade',
        },
      ],
      fact: tx('委员会由乌姆里奇主持，指控麻瓜出身的巫师「窃取魔法」。', 'Umbridge headed the Commission, which accused Muggle-born wizards of “stealing magic”.'),
    },
    {
      title: tx('诺拉的信', 'Nora’s letter'),
      year: tx('1997 年 9 月', 'September 1997'),
      age: 27,
      scene: 'letter',
      text: tx('传唤信到了：诺拉要去说明她的魔杖是从谁那里「偷」来的。没有巫师亲属的人，很少能平安出来。', 'The summons is here: Nora must explain from whom she “stole” her wand. Few without wizard relatives come out safely.'),
      echoes: [
        { when: ['order'], text: tx('信纸就是你卖出去的那种表格。', 'It is written on one of the forms you sold.') },
        { when: ['fade'], text: tx('信上的墨水，是你们调的那种。', 'The ink is the kind the two of you mixed.') },
        { when: ['ivy'], text: tx('信角有一行小字，是艾薇的笔迹：「我在档案科，小心。」', 'In the corner is a small line in Ivy’s handwriting: “I’m in the records office. Be careful.”') },
      ],
      options: [
        {
          label: tx('替她伪造一份家谱', 'Forge a family tree for her'),
          result: tx('你给她编了一位巫师曾祖母。听证的人翻了很久，放诺拉回来了。暂时。', 'You invent a witch for her great-grandmother. The examiner leafs through it for a long time and lets Nora go. For now.'),
          effects: { dan: 2, liang: 2 },
          flag: 'forge',
        },
        {
          label: tx('连夜送她出国', 'Get her out of the country tonight'),
          result: tx('渡船上，她把店里的钥匙还给你。你说：「先放你那里。」', 'On the ferry she gives you back the shop key. “You keep it for now,” you say.'),
          effects: { liang: 2 },
          flag: 'abroad',
        },
        {
          label: tx('劝她去听证，相信法律', 'Persuade her to go, and trust the law'),
          result: tx('她穿上最好的袍子去了。那天你等到打烊，又等到天亮。', 'She puts on her best robes and goes. You wait until closing time, and then until dawn.'),
          effects: { liang: -1, dan: -1 },
          flag: 'hearing',
        },
      ],
      fact: tx('被传唤的人会被没收魔杖，有人被直接送进阿兹卡班。', 'Those summoned had their wands taken away, and some were sent straight to Azkaban.'),
    },
    {
      title: tx('门口的人', 'The man at the door'),
      year: tx('1998 年春', 'Spring 1998'),
      age: 28,
      scene: 'beggar',
      text: tx('一个没有魔杖的男人坐在你店门口，见人就喊：「把孩子还给我！」巡逻的人快到了。', 'A man without a wand sits at your shop door and shouts at everyone, “Give me back my children!” A patrol is almost here.'),
      echoes: [
        { when: ['hearing'], not: ['fade'], text: tx('诺拉去听证后，没有回来。', 'Nora never came back from her hearing.') },
        { when: ['hearing', 'fade'], text: tx('诺拉回来了：她的案卷褪成了白纸，没人说得清该判什么。', 'Nora is back: her file faded to blank paper, and no one could say what she should be sentenced for.') },
        { when: ['forge', 'ivy'], not: ['fade'], text: tx('艾薇捎话：诺拉的案卷「不小心」丢了。', 'Ivy sends word: Nora’s file has been lost, “by accident”.') },
        { when: ['forge', 'fade'], text: tx('你忽然想起，那份假家谱用的也是会褪色的墨水。', 'Suddenly you remember that you used the fading ink for the false family tree too.') },
        { when: ['abroad'], text: tx('诺拉从国外寄来明信片，没有写地址。', 'Nora has sent a postcard from abroad, without an address.') },
        { when: ['forge'], not: ['ivy', 'fade'], text: tx('诺拉的假家谱，暂时还没有人看出来。', 'No one has seen through Nora’s false family tree. Not yet.') },
      ],
      options: [
        {
          label: tx('拉他进门', 'Pull him inside'),
          result: tx('他在后屋睡了两天。醒来第一件事，是帮你把墨水瓶排整齐。', 'He sleeps in the back room for two days. The first thing he does on waking is line up your ink bottles.'),
          effects: { liang: 2, dan: 1 },
          memo: 'guest',
        },
        {
          label: tx('塞给他一袋钱，请他快走', 'Give him a purse and ask him to go'),
          result: tx('他攥着钱袋看你，像是不明白你在说什么。脚步声更近了。', 'He grips the purse and looks at you as if he doesn’t understand. The footsteps are closer now.'),
          effects: { liang: 1 },
        },
        {
          label: tx('拉下百叶窗', 'Pull down the blind'),
          result: tx('外面吵了一阵，后来安静了。你一直没有问那是谁。', 'There is noise outside for a while, and then quiet. You never ask who he was.'),
          effects: { liang: -2 },
        },
      ],
      fact: tx('那时对角巷有许多「无杖者」乞讨，不少店铺关了门，或改卖黑魔法用品。', 'In those days many “Wandless” begged in Diagon Alley. Many shops had closed, or sold things for the Dark Arts.'),
    },
    {
      title: tx('龙与城堡', 'The dragon and the castle'),
      year: tx('1998 年 5 月 1 日', '1 May 1998'),
      age: 28,
      scene: 'dragon',
      text: tx('白天，一条龙撞破古灵阁的屋顶飞走了。夜里消息传来：霍格沃茨要开战。你的店里，还躲着几个人。', 'By day a dragon broke through the roof of Gringotts and flew away. At night the news comes: there will be battle at Hogwarts. A few people are still hiding in your shop.'),
      echoes: [
        { when: ['guest'], text: tx('那个丢了孩子的男人也在，正把墨水瓶一个个排齐。', 'The man who lost his children is there too, lining up the ink bottles.') },
      ],
      options: [
        {
          label: tx('去霍格莫德，跟众人冲进城堡', 'Go to Hogsmeade and storm the castle with the others'),
          result: tx('你把灯留给他们，抓起斗篷。路上全是店主，有人还系着围裙。', 'You leave them the lamp and grab your cloak. The road is full of shopkeepers, some still in their aprons.'),
          effects: { dan: 2 },
          flag: 'fight',
        },
        {
          label: tx('留下，守着躲在店里的人', 'Stay and guard those in your shop'),
          result: tx('你熄了灯，搬柜子顶住门。有人在黑暗里握住你的手。', 'You put out the light and push a cupboard against the door. In the dark someone takes your hand.'),
          effects: { liang: 1 },
        },
        {
          label: tx('带上能带的，离开英国', 'Take what you can and leave England'),
          result: tx('你让他们跟你一起走，有两个人愿意。门没有锁。', 'You ask them to come with you, and two want to. You don’t lock the door.'),
          flag: 'leave',
        },
      ],
      fact: tx('5 月 2 日凌晨，霍格莫德的店主和居民赶来增援霍格沃茨。', 'In the early hours of 2 May the shopkeepers and people of Hogsmeade came to the aid of Hogwarts.'),
    },
  ],
  endings: [
    {
      id: 'wall',
      title: tx('城堡墙下的名字', 'A name by the castle wall'),
      scene: 'e-wall',
      text: tx('你没能看见日出，它就在你身后一点点升起来。那一夜死了五十多人，你是其中一个。诺拉回到巷子，重新挂起招牌，你的名字还写在前面。', 'You didn’t see the sunrise. It rose slowly right behind you. More than fifty died that night, and you were one of them. Nora returns to the alley and hangs the sign up again, with your name still first.'),
      hint: tx('一次次站出来，直到最后一夜。', 'Stand up again and again, until the last night.'),
      when: (t) => has(t, 'fight') && (t.stats.dan ?? 0) >= 9,
    },
    {
      id: 'wandless',
      title: tx('没有魔杖的人', 'The one without a wand'),
      scene: 'e-wand',
      text: tx('天还没亮，搜捕队先到了。假家谱露了馅，他们当着你的面折断了魔杖。几小时后天亮，战争结束。新魔杖不太听话，你也不急，诺拉说这叫重新练字。', 'Before dawn the Snatchers come. The false family tree has been found out, and they break your wand in front of you. A few hours later it is light, and the war is over. The new wand doesn’t obey very well, but you are in no hurry. Nora calls it learning to write again.'),
      hint: tx('为朋友造假，又没人替你遮掩；或者，用错了墨水。', 'Forge papers for a friend with no one to cover for you; or use the wrong ink.'),
      when: (t) => caught(t) && !has(t, 'fight'),
    },
    {
      id: 'invoice',
      title: tx('发票存根', 'Receipts'),
      scene: 'e-court',
      text: tx('战后的法庭上，有人念出你的账本：表格五千张，墨水四十箱，已付清。你说自己只是个卖墨水的。旁听席很安静。店判给你留着，再没有人来买东西。', 'In court after the war someone reads from your accounts: five thousand forms, forty crates of ink, paid. You say you only sell ink. The gallery is very quiet. The court lets you keep the shop. No one comes to buy again.'),
      echoes: [
        { when: ['hearing'], text: tx('诺拉从阿兹卡班回来，路过门口，没有停。', 'Nora comes back from Azkaban, passes your door and doesn’t stop.') },
        { when: ['abroad'], text: tx('诺拉寄回了店门钥匙，没有附信。', 'Nora sends back the shop key, without a letter.') },
      ],
      hint: tx('做成了那笔大生意，也没有做什么来弥补。', 'Take the big order, and do nothing to make up for it.'),
      when: (t) => has(t, 'order') && (t.stats.liang ?? 0) <= 2,
    },
    {
      id: 'elsewhere',
      title: tx('别处的招牌', 'A sign somewhere else'),
      scene: 'e-harbour',
      text: tx('你在海峡对岸重新开店，生意不错，口音也慢慢改了。每年 5 月 2 日，你关门一天，从不说原因。有一年，门缝里塞进一张对角巷的明信片：灯还亮着。', 'You open a shop across the Channel. Business is good, and your accent slowly changes. On 2 May every year you close for the day and never say why. One year a postcard from Diagon Alley comes through the door: the light is still on.'),
      hint: tx('最后一夜，选择离开。', 'On the last night, choose to leave.'),
      when: (t) => has(t, 'leave'),
    },
    {
      id: 'window',
      title: tx('长明的橱窗', 'The window that stays lit'),
      scene: 'e-window',
      text: tx('店熬过了战争。九月，新生们挤进来挑第一支羽毛笔，问后屋的墙上为什么有那么多划痕。你说，那是有人在数日子。然后你教他们怎么蘸墨。', 'The shop survives the war. In September new students push in for their first quill, and ask why the back-room wall has so many scratches. Someone was counting days, you say. Then you show them how to dip a quill.'),
      echoes: [
        { when: ['hearing'], not: ['fade'], text: tx('诺拉夏天从阿兹卡班回来了，还不爱说话，字还是那么好。', 'Nora came back from Azkaban in the summer. She still says little, and her handwriting is as beautiful as ever.') },
        { when: ['abroad'], text: tx('诺拉也回来了，用她那把钥匙开了门。', 'Nora is back too, and opened the door with her own key.') },
      ],
      hint: tx('守住店，也守住人，活到秋天。', 'Keep the shop, keep the people, and live until autumn.'),
      when: () => true,
    },
  ],
};
