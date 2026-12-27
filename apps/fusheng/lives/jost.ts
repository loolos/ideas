import { tx } from '../../../shared/i18n';
import type { Life, Tally } from '../types';

// Hidden leanings: jing = care for the work itself, ren = care for people.
const has = (t: Tally, flag: string) => t.flags.includes(flag);
const jing = (t: Tally) => t.stats.jing ?? 0;

/** 约斯特, an invented compositor from Gutenberg's workshop who carries the craft to Italy, 1452-1480. */
export const jost: Life = {
  id: 'jost',
  name: tx('约斯特', 'Jost'),
  role: tx('古腾堡的排字工', 'Gutenberg’s typesetter'),
  era: tx('美因茨到威尼斯 · 1452—1480 年', 'From Mainz to Venice · 1452–1480'),
  intro: tx('你十六岁，叔叔是抄书人，一本《圣经》要抄一年多。今天你去一间不挂招牌的作坊当学徒，里面有一架像榨葡萄酒的机器。', 'You are sixteen. Your uncle copies books by hand; one Bible takes him over a year. Today you start as an apprentice in a workshop without a sign. Inside stands a machine like a wine press.'),
  theme: 'press',
  cover: 'oath',
  factLabel: tx('史实', 'History'),
  note: tx('约斯特和他的叔叔是虚构的，作坊、官司、战火和卖不掉的书都有记载。', 'Jost and his uncle are invented. The workshop, the lawsuit, the sack and the unsold books are on record.'),
  questions: [
    {
      title: tx('不能说的手艺', 'A secret craft'),
      year: tx('1452 年', '1452'),
      age: 16,
      scene: 'oath',
      place: tx('德意志·美因茨', 'Germany · Mainz'),
      text: tx('古腾堡师傅把字母一个个铸成铅，排成一页，刷上墨一压，就有了一页书。他叫你别往外说。晚上，抄书的叔叔问你：「今天学了什么？」', 'Master Gutenberg casts letters one by one in metal, sets them into a page, inks it and presses. There is a page of a book. He tells you to keep quiet about it. In the evening your uncle the scribe asks, “What did you learn today?”'),
      options: [
        {
          label: tx('说在做镜子', 'Say you are making mirrors'),
          result: tx('叔叔点点头，说镜子好卖。你低头喝汤，手指上还有洗不掉的墨。', 'Your uncle nods: mirrors sell well. You bend over your soup. There is ink on your fingers that won’t wash off.'),
          effects: { jing: 1 },
        },
        {
          label: tx('把真话告诉他', 'Tell him the truth'),
          result: tx('叔叔很久没有说话。后来他擦干净笔，说：「那你可要排得好看一点。」', 'Your uncle is silent for a long time. Then he wipes his pen and says, “In that case, make it beautiful.”'),
          effects: { ren: 2 },
          memo: 'uncle',
        },
        {
          label: tx('只说很累，倒头就睡', 'Say you’re tired and go straight to bed'),
          result: tx('你梦见字母像蚂蚁一样排队。第二天，叔叔在你枕边放了一块面包。', 'You dream of letters queueing like ants. In the morning there is a piece of bread by your pillow.'),
        },
      ],
      fact: tx('古腾堡早年在斯特拉斯堡真的做过朝圣者的镜子。一场官司才让人知道，他还有别的秘密。', 'In his Strasbourg years Gutenberg really did make mirrors for pilgrims. Only a lawsuit revealed that he had other secrets.'),
    },
    {
      title: tx('倒着的字母', 'A letter upside down'),
      year: tx('1454 年春', 'Spring 1454'),
      age: 18,
      scene: 'upside',
      place: tx('德意志·美因茨', 'Germany · Mainz'),
      text: tx('你在排《圣经》。晾纸的时候你才看见，有一个字母放倒了，这一页已经印了四十张。纸是从意大利买来的，很贵。', 'You are setting the Bible. Only when the sheets hang up to dry do you see it: one letter is upside down, and forty sheets are already printed. The paper comes from Italy and is expensive.'),
      options: [
        {
          label: tx('告诉师傅，重印', 'Tell the master and print it again'),
          result: tx('师傅看着那四十张纸，叹了口气，说：「重来。」他没有扣你的钱。', 'The master looks at the forty sheets and sighs. “Again,” he says. He doesn’t take it from your wages.'),
          effects: { jing: 2 },
        },
        {
          label: tx('用小刀刮掉，一张张手写补上', 'Scrape it off and write it in by hand, sheet by sheet'),
          result: tx('你补了一整夜，学着叔叔的笔法。天亮时，连你自己也分不出来。', 'You work all night in your uncle’s style. By morning you can’t tell the difference yourself.'),
          effects: { jing: 2, ren: 1 },
          memo: 'patched',
        },
        {
          label: tx('不说，把它们夹进中间', 'Say nothing and slip them into the middle'),
          result: tx('没有人发现。只是从那以后，你每次听见有人翻书，都会停一下。', 'No one notices. But from then on, you pause whenever you hear someone turning pages.'),
          effects: { jing: -1 },
          memo: 'error',
        },
      ],
      fact: tx('这部《圣经》印了约一百八十本，至少四个排字工同时排。印到一半加印，前面的只好重排。', 'About 180 Bibles were printed, with at least four typesetters at work. The run was raised halfway, so early pages had to be set again.'),
    },
    {
      title: tx('留空的名字', 'A blank for the name'),
      year: tx('1454 年 10 月', 'October 1454'),
      age: 18,
      scene: 'indulgence',
      place: tx('德意志·美因茨', 'Germany · Mainz'),
      text: tx('作坊接了急活：几千张赎罪券，名字和日期都空着，谁捐了钱就填谁。一位寡妇站在门口，想替死去的儿子要一张，她没有钱。', 'A rush job: thousands of indulgences, with name and date left blank for whoever pays. A widow stands at the door. She wants one for her dead son, and has no money.'),
      options: [
        {
          label: tx('塞给她一张印坏的', 'Slip her a spoiled one'),
          result: tx('有一行印歪了，她不识字，把它贴在胸口走了。你一直记得是哪一行。', 'One line is crooked. She can’t read, and walks off with it pressed to her chest. You always remember which line it was.'),
          effects: { ren: 2 },
          memo: 'widow',
        },
        {
          label: tx('自己垫钱，请教士填上名字', 'Pay for it and have the priest fill in the name'),
          result: tx('花掉你半个月工钱。她让教士把名字念了三遍，说：「对，就是他。」', 'It costs you half a month’s wages. She has the priest read the name three times. “Yes,” she says, “that’s him.”'),
          effects: { ren: 3 },
          memo: 'widow',
        },
        {
          label: tx('告诉她，这里只管印', 'Tell her that here you only print'),
          result: tx('她道了谢，走了。那天你排得特别快，一个字也没有错。', 'She thanks you and goes. That day you set type faster than ever, without a single mistake.'),
          effects: { jing: 2 },
        },
      ],
      fact: tx('这批赎罪券为塞浦路斯筹钱抗击土耳其，是现存最早标明年份的欧洲活字印刷品。', 'These indulgences raised money to defend Cyprus from the Turks. They are the oldest dated pieces of European printing from movable type.'),
    },
    {
      title: tx('债主告状', 'The creditor sues'),
      year: tx('1455 年 11 月', 'November 1455'),
      age: 19,
      scene: 'lawsuit',
      place: tx('德意志·美因茨', 'Germany · Mainz'),
      text: tx('书快印完了，出钱的富斯特却把师傅告了，要他连本带利还两千多金币。最好的工匠舍费尔替富斯特作证。作坊要分家了，你跟谁？', 'The Bible is nearly done when Fust, who paid for it, sues the master for over two thousand gulden with interest. Schöffer, the best craftsman, is a witness for Fust. The workshop will split. Whom do you follow?'),
      options: [
        {
          label: tx('留下来陪师傅', 'Stay with the master'),
          result: tx('屋里只剩一架旧机器和半箱磨圆的字母。师傅说：「够印一本历书了。」', 'All that is left is one old press and half a case of worn letters. “Enough for a calendar,” says the master.'),
          effects: { ren: 2 },
          memo: 'master',
        },
        {
          label: tx('跟富斯特和舍费尔走', 'Go with Fust and Schöffer'),
          result: tx('新作坊亮堂，字母崭新。路过旧街口时，你总是走另一边。', 'The new shop is bright and its letters are brand new. When you pass the old corner, you always use the other side of the street.'),
          effects: { jing: 2 },
          memo: 'fust',
        },
        {
          label: tx('两边都不跟，去给叔叔帮忙', 'Follow neither, and help your uncle'),
          result: tx('你抄了一年书，写坏了三支笔。叔叔说，你的字每个都长得一样，怪吓人的。', 'You copy books for a year and wear out three pens. Your uncle says your letters all look the same. It scares him a little.'),
          effects: { jing: 1, ren: 1 },
          memo: 'quill',
        },
      ],
      fact: tx('1455 年 11 月 6 日的公证书记下了这场官司。古腾堡没有出庭，只派了几个人去听。', 'A notary’s document of 6 November 1455 records the case. Gutenberg did not appear, and only sent a few men to listen.'),
    },
    {
      title: tx('书末的名字', 'Names at the end of the book'),
      year: tx('1457 年 8 月', 'August 1457'),
      age: 21,
      scene: 'psalter',
      place: tx('德意志·美因茨', 'Germany · Mainz'),
      text: tx('富斯特和舍费尔印出一本红蓝黑三色的诗篇，书末第一次印上了印书人的名字：他们两个。没有一个字提到古腾堡。你手上也正排着一页。', 'Fust and Schöffer print a psalter in red, blue and black. For the first time a book ends with the names of its printers: the two of them. Not a word about Gutenberg. You have a page of your own in your hands.'),
      echoes: [
        { when: ['master'], text: tx('师傅看完，合上书，说：「颜色套得真准。」', 'The master reads it, closes the book and says, “The colours line up perfectly.”') },
        { when: ['fust'], text: tx('那几行字，就是你亲手排的。', 'It was you who set those lines.') },
        { when: ['quill'], text: tx('叔叔也在看，他想找出哪里是手写的，没有找到。', 'Your uncle looks too, searching for anything written by hand. He finds nothing.') },
      ],
      options: [
        {
          label: tx('在页角偷偷留个记号：一条小鱼', 'Hide a mark in the corner of the page: a tiny fish'),
          result: tx('只有米粒那么大。印出来，像一个墨点。你自己知道，它有尾巴。', 'It is no bigger than a grain of rice, and prints like a blot. Only you know that it has a tail.'),
          effects: { jing: 1 },
          flag: 'fish',
        },
        {
          label: tx('去问师傅，要不要也印上名字', 'Ask the master if he wants his name printed too'),
          result: tx('他想了想，说：「把字距再调匀一点。」那一页上，还是没有名字。', 'He thinks. “Even out the spacing a little,” he says. There is still no name on the page.'),
          effects: { ren: 1, jing: 1 },
        },
        {
          label: tx('觉得名字不要紧，排好就行', 'Decide that names don’t matter, only good work'),
          result: tx('你把那一页排得一点毛病也没有。没有人问是谁排的，你也没说。', 'You set the page without a single flaw. No one asks who did it, and you don’t say.'),
          effects: { jing: 2 },
        },
      ],
      fact: tx('《美因茨诗篇》完成于 1457 年 8 月 14 日。古腾堡没有在任何一本书上留下自己的名字。', 'The Mainz Psalter was finished on 14 August 1457. Gutenberg did not put his name on a single book.'),
    },
    {
      title: tx('火光', 'Fire'),
      year: tx('1462 年 10 月', 'October 1462'),
      age: 26,
      scene: 'mainzfire',
      place: tx('德意志·美因茨', 'Germany · Mainz'),
      text: tx('两个大主教争位子，作坊给两边都印过告示。夜里，其中一个带兵打进了城，到处是火。明天，活着的市民都要被赶走。你只来得及做一件事。', 'Two archbishops fight over one seat, and the workshops have printed notices for both. At night one of them takes the city by force, and there is fire everywhere. Tomorrow the surviving citizens will be driven out. You have time for one thing.'),
      echoes: [{ when: ['widow'], text: tx('要过赎罪券的那位寡妇站在街口，给你指了一条没有火的路。', 'The widow who came for an indulgence stands at the corner and points you to a street without fire.') }],
      options: [
        {
          label: tx('冲进作坊，抢出一箱铅字', 'Run into the workshop and save a case of type'),
          result: tx('箱子重得像个大人。你背着整套字母出了城，每走一步，它们都哗啦响。', 'It weighs as much as a grown man. You carry the whole alphabet out of the city, and at every step it rattles.'),
          effects: { jing: 2 },
          flag: 'type',
        },
        {
          label: tx('跑回家，背叔叔出来', 'Run home and carry your uncle out'),
          result: tx('他只带了一支笔。走到河边，他回头看了很久，说：「我抄的书都在里面。」', 'He takes nothing but a pen. By the river he looks back for a long time. “All the books I copied are in there.”'),
          effects: { ren: 3 },
          memo: 'saved',
        },
        {
          label: tx('去扶师傅，他六十多岁了', 'Help the master: he is over sixty'),
          result: tx('他走得很慢，一直在说话：墨里该少放一点油，字距还可以再匀。', 'He walks slowly and never stops talking: a little less oil in the ink, the spacing could still be more even.'),
          effects: { ren: 2, jing: 1 },
          memo: 'lastwalk',
        },
      ],
      fact: tx('那一夜约四百人丧生，许多市民被逐出城。印刷工匠四散，把手艺带到了欧洲各地。', 'About four hundred people died that night, and many citizens were expelled. The printers scattered and took their craft across Europe.'),
    },
    {
      title: tx('山里的修道院', 'A monastery in the hills'),
      year: tx('1465 年', '1465'),
      age: 29,
      scene: 'subiaco',
      place: tx('教皇国·苏比亚科（今意大利）', 'Papal States · Subiaco (now Italy)'),
      text: tx('你跟两个德国同行翻过阿尔卑斯山，在修道院里支起了意大利最早的印刷机。可意大利人嫌德国字又黑又挤。隔壁屋里，修士们还在抄书。', 'With two fellow Germans you cross the Alps and set up the first press in Italy, inside a monastery. But Italians find German letters black and cramped. In the next room the monks are still copying books.'),
      echoes: [
        { when: ['type'], text: tx('你背了三年的那箱字母，在这里没有人爱看。', 'The case of letters you have carried for three years pleases no one here.') },
        { when: ['saved'], text: tx('叔叔也来了，他在隔壁抄得很快活。', 'Your uncle has come too, and is happily copying next door.') },
        { when: ['lastwalk'], text: tx('你按师傅说的，在墨里少放了一点油。', 'As the master told you, you put a little less oil in the ink.') },
      ],
      options: [
        {
          label: tx('照着修士的字，重新刻一套', 'Cut new letters after the monks’ handwriting'),
          result: tx('刻了四个月。修士凑近看，摸了摸纸，问：「这是我写的吗？」', 'It takes four months. A monk bends close, touches the paper and asks, “Did I write this?”'),
          effects: { jing: 3 },
        },
        {
          label: tx('请修士来校对，一起改', 'Ask the monks to proofread with you'),
          result: tx('他们一页挑出十九个错。吃饭时，你们坐到了同一张桌子上。', 'They find nineteen mistakes on one page. At dinner you now sit at the same table.'),
          effects: { ren: 2, jing: 1 },
        },
        {
          label: tx('不改，好字看久了就顺眼', 'Change nothing: good letters grow on you'),
          result: tx('有位主教把书拿近，又拿远，最后请人念给他听。', 'A bishop holds the book close, then far away, and in the end has someone read it to him.'),
          effects: { jing: -1 },
        },
      ],
      fact: tx('斯韦恩海姆和潘纳茨 1465 年在苏比亚科印书，用的新字体已经接近今天的罗马体。', 'Sweynheym and Pannartz printed at Subiaco in 1465, with a new typeface already close to today’s roman letters.'),
    },
    {
      title: tx('满屋的书', 'A house full of books'),
      year: tx('1472 年', '1472'),
      age: 36,
      scene: 'unsold',
      place: tx('教皇国·罗马（今意大利）', 'Papal States · Rome (now Italy)'),
      text: tx('你们在罗马印了一万多本书，卖不掉。书从地板堆到屋顶，面包却没有了。老板在给教皇写信求助。', 'In Rome you have printed more than ten thousand books, and can’t sell them. They are piled from floor to ceiling, but there is no bread. The owners are writing to the pope for help.'),
      options: [
        {
          label: tx('帮老板把求助信排得漂漂亮亮', 'Set the letter to the pope as beautifully as you can'),
          result: tx('信印在一本书的最前面，列着每种书印了多少本。你核对了三遍数字。', 'It is printed at the front of a book, listing how many copies of each title you made. You check the numbers three times.'),
          effects: { jing: 2 },
        },
        {
          label: tx('半价卖给穷学生', 'Sell to poor students at half price'),
          result: tx('一个学生把口袋翻过来，还差两个铜板。你把书给了他，还有半块奶酪。', 'One student turns out his pockets and is two coppers short. You give him the book, and half a cheese.'),
          effects: { ren: 3 },
          memo: 'student',
        },
        {
          label: tx('拿书去换面粉', 'Trade books for flour'),
          result: tx('面包师拿西塞罗包了一个月的面包。有个客人边吃边看，回来又要了下一页。', 'For a month the baker wraps his bread in Cicero. One customer reads while he eats, and comes back for the next page.'),
          effects: { ren: 1 },
        },
      ],
      fact: tx('他们向教皇诉苦：二十八种书，一万两千多本，满屋都是印好的纸，却没有吃的。', 'They told the pope of twenty-eight titles and over twelve thousand volumes: a house full of printed sheets, and nothing to eat.'),
    },
    {
      title: tx('生气的修士', 'An angry friar'),
      year: tx('1474 年', '1474'),
      age: 38,
      scene: 'angryfriar',
      place: tx('威尼斯（今意大利）', 'Venice (now Italy)'),
      text: tx('你到了威尼斯，这里的印刷铺一年比一年多。一位抄书的修士站在门口骂：你们让抄书人没饭吃，印的书还全是错字，应该禁掉！', 'You are in Venice now, where there are more printing shops every year. A friar who copies books stands at your door and shouts: you take the bread from the scribes, your books are full of mistakes, you should be banned!'),
      echoes: [
        { when: ['uncle'], text: tx('你想起叔叔说的：那可要排得好看一点。', 'You think of your uncle: in that case, make it beautiful.') },
        { when: ['error'], text: tx('他手里那本旧《圣经》，正翻在有字母倒着的那一页。', 'The old Bible in his hand is open at the page with the upside-down letter.') },
        { when: ['patched'], text: tx('他举起一本旧《圣经》，夸里面有个字母写得真好。那是你补的。', 'He holds up an old Bible and praises one fine handwritten letter in it. It is the one you mended.') },
      ],
      options: [
        {
          label: tx('请他进来，替书画开头的大字母', 'Invite him in to paint the big first letters'),
          result: tx('他板着脸画了一个金色的 B。画完，他绕着机器走了两圈。', 'With a stern face he paints a golden B. When he is done, he walks twice around the press.'),
          effects: { ren: 3 },
          memo: 'initials',
        },
        {
          label: tx('请他指出错字，当场改', 'Ask him to show you the mistakes and fix them'),
          result: tx('他找出七个。你当面把字母一个个换掉，他忽然不知道该骂什么了。', 'He finds seven. You change the letters in front of him, one by one. Suddenly he doesn’t know what to shout about.'),
          effects: { jing: 3 },
        },
        {
          label: tx('关上门，继续印', 'Shut the door and go on printing'),
          result: tx('他在外面骂到天黑。机器一下一下地响，盖住了一半。', 'He shouts until dark. The thump of the press drowns out half of it.'),
        },
      ],
      fact: tx('修士菲利波真的上书威尼斯总督，请他禁止印刷。总督没有照办。', 'A friar named Filippo really did ask the Doge of Venice to ban printing. It was not banned.'),
    },
    {
      title: tx('你自己的字', 'Letters of your own'),
      year: tx('1480 年', '1480'),
      age: 44,
      scene: 'venice',
      place: tx('威尼斯（今意大利）', 'Venice (now Italy)'),
      text: tx('你排了二十八年的字，眼睛开始花了。街角有间铺子要出租，美因茨也有人捎信，说城里又开始印书了。身边的小学徒问你，明天排什么。', 'You have set type for twenty-eight years, and your eyes are growing weak. There is a shop to let on the corner. A message has come from Mainz: they are printing there again. The little apprentice beside you asks what to set tomorrow.'),
      echoes: [
        { when: ['type'], text: tx('那箱从火里背出来的铅字，还在你床底下。', 'The case of type you carried out of the fire is still under your bed.') },
        { when: ['student'], text: tx('当年差两个铜板的穷学生，如今当了教授，来信要订书。', 'The student who was two coppers short is a professor now, and writes to order books.') },
        { when: ['initials'], text: tx('那位骂人的修士，如今每星期来画一次大字母。', 'The angry friar now comes once a week to paint first letters.') },
      ],
      options: [
        {
          label: tx('租下铺子，挂自己的招牌', 'Rent the shop and hang up your own sign'),
          result: tx('招牌上画着一只手，手里捏着一个字母。你站在街对面，看了很久。', 'On the sign is a hand holding a letter. You stand across the street and look at it for a long time.'),
          flag: 'shop',
        },
        {
          label: tx('回美因茨看看', 'Go back to Mainz'),
          result: tx('山路比当年好走。你口袋里装着一个铅字，是师傅名字的第一个字母。', 'The mountain road is easier than it used to be. In your pocket is a single piece of type: the first letter of the master’s name.'),
          flag: 'home',
        },
        {
          label: tx('留下，教这个孩子', 'Stay and teach the boy'),
          result: tx('你们排一本东方来的旧词表。他问，「和平」那行两边怎么都空着。你说：「照着空。」', 'You are setting an old word list from the East. Why, he asks, is the line for “peace” blank on both sides? “Leave it blank,” you say.'),
          effects: { ren: 1 },
        },
      ],
      fact: tx('到 1500 年，威尼斯有过近一百五十架印刷机。许多铺子没开几年，就倒闭了。', 'By 1500 Venice had seen almost 150 presses. Many shops closed within a few years.'),
    },
  ],
  endings: [
    {
      id: 'fish',
      title: tx('小鱼师傅', 'The Master of the Little Fish'),
      scene: 'e-fish',
      text: tx('五百多年后，一位研究旧书的人用放大镜看到一个墨点，它有尾巴。她又在另外两座城市的书里找到了它。没有人知道你叫什么，她就在笔记里写：小鱼师傅。', 'More than five hundred years later a scholar of old books looks at a blot through a magnifying glass. It has a tail. She finds it again in books from two other cities. No one knows your name, so in her notes she writes: the Master of the Little Fish.'),
      hint: tx('别人把名字印在书末，你只留了一点点。', 'Others print their names at the end. You left only something very small.'),
      when: (t) => has(t, 'fish') && jing(t) >= 7,
    },
    {
      id: 'sign',
      title: tx('手里的字母', 'A letter in the hand'),
      scene: 'e-sign',
      text: tx('你的铺子不大，却开了很多年。那箱从美因茨背出来的字母，一个个磨圆了，你也舍不得熔。客人说你印的书有点旧，像有烟味。你说，本来就有。', 'Your shop is small, but lasts for many years. The letters you carried out of Mainz are worn round one by one, and you can’t bear to melt them down. Customers say your books look a little old, as if they smelled of smoke. They do, you say.'),
      hint: tx('火里抢出来的东西，后来撑起了一间铺子。', 'What you saved from the fire later kept a shop alive.'),
      when: (t) => has(t, 'shop') && has(t, 'type'),
    },
    {
      id: 'bankrupt',
      title: tx('论斤卖的字母', 'Letters by the pound'),
      scene: 'e-bankrupt',
      text: tx('字母是借钱铸的，书卖得慢，第三年铺子就关了。铅字论斤卖给了别人。后来你在街上看见一张告示，认出那个 R，腿有点歪，是你的。你站着把它读完了。', 'You borrowed to cast your type, the books sold slowly, and in the third year the shop closed. The letters were sold by the pound. One day you see a notice in the street and recognise the R with the slightly crooked leg. It is yours. You stand there and read to the end.'),
      hint: tx('挂起了招牌，手里却没有自己的字母。', 'You hung up a sign, but had no letters of your own.'),
      when: (t) => has(t, 'shop'),
    },
    {
      id: 'grave',
      title: tx('师傅的墓', 'The master’s grave'),
      scene: 'e-grave',
      text: tx('师傅十二年前就走了，葬在修士们的教堂里。看门人不知道他做过什么，只记得他欠过钱。你把那个铅字放在石板缝里，然后去了城里的作坊，问缺不缺人。', 'The master died twelve years ago and lies in the friars’ church. The doorkeeper doesn’t know what he did, only that he once owed money. You push the piece of type into a crack in the stone. Then you go to the workshop in town and ask if they need a hand.'),
      hint: tx('走了那么远，最后想回去看一个人。', 'You went so far, and in the end wanted to go back and see someone.'),
      when: (t) => has(t, 'home'),
    },
    {
      id: 'pupils',
      title: tx('一屋子学徒', 'A room full of apprentices'),
      scene: 'e-pupils',
      text: tx('你看不清小字了，就用手摸。学徒们排好一页，都端来让你摸一遍，哪个字母倒了，你一碰就知道。他们后来去了很多城市，都学你的样子，闭着眼睛摸最后一遍。', 'You can no longer see small letters, so you read them with your fingers. The apprentices bring you every finished page, and at a touch you know which letter is upside down. Later they go to many cities. All of them do as you did: eyes shut, one last touch.'),
      hint: tx('没有自己的铺子，也没有回家，手艺却走得比你远。', 'No shop, no journey home, but your craft travelled further than you.'),
      when: () => true,
    },
  ],
};
