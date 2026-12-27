import { tx } from '../../../shared/i18n';
import type { Life, Tally } from '../types';

// Hidden leanings: xin = care for whoever is next to him, ting = does as he is told.
const has = (t: Tally, flag: string) => t.flags.includes(flag);
const xin = (t: Tally) => t.stats.xin ?? 0;
const ting = (t: Tally) => t.stats.ting ?? 0;

/** 格里什, an invented small orc of Mordor in the War of the Ring (Tolkien, The Lord of the Rings). */
export const grish: Life = {
  id: 'grish',
  name: tx('格里什', 'Grish'),
  role: tx('魔多的小兽人', 'A small orc of Mordor'),
  era: tx('《魔戒》世界 · 第三纪元 3018—3019 年', 'The world of The Lord of the Rings · Third Age 3018–3019'),
  intro: tx('你是兽人里个头最小的那种，挨鞭子最多，分肉最少。上面说要打大仗了，没有人问过你想不想打。', 'You are the smallest kind of orc: the most whippings, the least meat. They say there is a great war coming. No one has asked if you want to fight.'),
  theme: 'mordor',
  cover: 'ungol',
  factLabel: tx('书中设定', 'From the book'),
  note: tx('非官方同人作品，背景取自托尔金的《魔戒》，会透露结局。格里什和拉兹是虚构的。', 'Unofficial fan work set in the world of Tolkien’s The Lord of the Rings; it reveals the ending. Grish and Raz are invented.'),
  questions: [
    {
      title: tx('最后一座桥', 'The last bridge'),
      year: tx('3018 年 6 月', 'June 3018'),
      age: 19,
      scene: 'osgiliath',
      place: tx('刚铎·奥斯吉利亚斯', 'Gondor · Osgiliath'),
      text: tx('你们冲进了河边的旧城。最后一座桥上，几十个刚铎人死守不退。身后有鞭子，前面有剑，头顶还有一声让人腿软的尖叫。', 'You have broken into the old city on the river. On the last bridge a few dozen men of Gondor will not give way. There are whips behind you, swords ahead, and overhead a scream that turns your legs to water.'),
      options: [
        {
          label: tx('跟着大家往前冲', 'Charge with the others'),
          result: tx('桥塌的时候，你离断口只差三步。工头说你勇敢，其实是后面的人在推你。', 'When the bridge falls you are three steps from the edge. The foreman calls you brave. Really, the ones behind were pushing.'),
          effects: { ting: 2 },
        },
        {
          label: tx('趴下装死', 'Lie down and play dead'),
          result: tx('你趴在一个大个子后面，趴了一下午。旁边也有一具「尸体」，朝你眨了眨眼。', 'You lie behind a big one all afternoon. Next to you is another “body”. It winks at you.'),
          effects: { ting: -1 },
          memo: 'wink',
        },
        {
          label: tx('把受伤的同伴往后拖', 'Drag a wounded mate back'),
          result: tx('他重得像头牛，一路都在骂你。第二天，他分给你半块肉干，还在骂。', 'He is heavy as an ox and curses you all the way. Next day he shares half a strip of dried meat with you, still cursing.'),
          effects: { xin: 2 },
        },
      ],
      fact: tx('守桥的是波洛米尔和法拉米尔的队伍。桥毁了以后，只有四个人游水生还。', 'The bridge was held by the men of Boromir and Faramir. When it was destroyed, only four of them swam to safety.'),
    },
    {
      title: tx('一个号码', 'A number'),
      year: tx('3018 年秋', 'Autumn 3018'),
      age: 19,
      scene: 'number',
      place: tx('魔多·米那斯魔古尔', 'Mordor · Minas Morgul'),
      text: tx('你被调到一座发着惨白冷光的城。登记的兽人不问名字，只发号码。他说，谁不听话，就把号码报给戒灵，以后就用不着号码了。', 'You are moved to a city that glows with a cold, pale light. The orc at the desk asks no names, only gives out numbers. Anyone who disobeys, he says, will be reported to the Nazgûl by number, and won’t need one after that.'),
      options: [
        {
          label: tx('把号码背熟，喊到就答应', 'Learn the number and answer to it'),
          result: tx('你背得比谁都快。过了一个月，有人喊「格里什」，你竟没有抬头。', 'You learn it faster than anyone. A month later someone calls “Grish”, and you don’t look up.'),
          effects: { ting: 2 },
          memo: 'number',
        },
        {
          label: tx('把名字刻在靴子里面', 'Carve your name inside your boot'),
          result: tx('字刻得歪歪扭扭，走路有点硌脚。每次硌一下，你就想起自己叫什么。', 'The letters are crooked and hurt a little when you walk. Each time they do, you remember what you are called.'),
          effects: { ting: -1 },
          memo: 'boot',
        },
        {
          label: tx('问问旁边的人原来叫什么', 'Ask the one beside you what his name was'),
          result: tx('他想了半天，说叫拉兹。他说，好久没有人问过了。', 'He thinks for a long time and says: Raz. He says no one has asked for ages.'),
          effects: { xin: 2 },
          memo: 'met',
        },
      ],
      fact: tx('书里的魔多兽人都有编号。两个兽人吵架时，就拿「把你的名字和号码报上去」吓唬对方。', 'In the book the orcs of Mordor have numbers. When two of them quarrel, one threatens to report the other’s “name and number”.'),
    },
    {
      title: tx('夫人的储藏室', 'Her Ladyship’s larder'),
      year: tx('3018 年冬', 'Winter 3018'),
      age: 19,
      scene: 'web',
      place: tx('魔多·奇立斯温格尔', 'Mordor · Cirith Ungol'),
      text: tx('你和拉兹去守山口的哨塔。山洞里住着一只大蜘蛛，大家叫她「夫人」。拉兹丢了两天，你看见他被裹在蛛网里，眼睛还睁着。', 'You and Raz are sent to the watchtower at the pass. In the caves lives a giant spider everyone calls “Her Ladyship”. Raz has been missing for two days. Then you see him wrapped in her web, his eyes still open.'),
      instead: [{ not: ['met'], text: tx('你和一个叫拉兹的兵去守山口的哨塔。山洞里住着一只大蜘蛛，大家叫她「夫人」。拉兹丢了两天，你看见他被裹在蛛网里，眼睛还睁着。', 'You and a soldier named Raz are sent to the watchtower at the pass. In the caves lives a giant spider everyone calls “Her Ladyship”. Raz has been missing for two days. Then you see him wrapped in her web, his eyes still open.') }],
      echoes: [
        { when: ['wink'], text: tx('他就是断桥边朝你眨眼的那具「尸体」。', 'He is the “corpse” that winked at you by the broken bridge.') },
      ],
      options: [
        {
          label: tx('割断蛛丝，把他拖出来', 'Cut the threads and pull him out'),
          result: tx('你割得满手是血。拉兹三天说不出话，第四天说的第一句是：「你真慢。」', 'Your hands are covered in blood. For three days Raz can’t speak. On the fourth he says, “You’re slow.”'),
          effects: { xin: 2 },
          flag: 'raz',
        },
        {
          label: tx('跑回去叫人', 'Run back for help'),
          result: tx('大伙来了，站在洞口笑了一会儿，又走了。他们说，别惹夫人。', 'The others come, stand at the cave mouth, laugh for a while and leave. Don’t mess with Her Ladyship, they say.'),
          effects: { ting: 1 },
        },
        {
          label: tx('当作没看见', 'Pretend you saw nothing'),
          result: tx('那天晚饭，你多分到了一份。你吃完了，没尝出是什么味道。', 'At supper that night you get an extra share. You eat it all, and can’t tell what it tastes of.'),
          effects: { xin: -2 },
        },
      ],
      fact: tx('书里的哨塔兽人真的见过同伴这样挂着，还醒着。他们只是笑，没有人去救。', 'In the book, orcs of the tower did once find a comrade hanging like that, still awake. They only laughed, and no one saved him.'),
    },
    {
      title: tx('大军出城', 'The army marches out'),
      year: tx('3019 年 3 月 10 日', '10 March 3019'),
      age: 20,
      scene: 'morgulhost',
      place: tx('魔多·奇立斯温格尔', 'Mordor · Cirith Ungol'),
      text: tx('一道红光冲上天，山谷里的城门打开，黑压压的队伍走了一整夜。哨塔上的人都在喊。守塔的不用去，可塔里在挑人补缺。', 'A red light shoots into the sky. The gate in the valley opens, and a black army marches out all night long. Everyone on the tower is cheering. The tower guard stays, but they are picking orcs to fill gaps.'),
      options: [
        {
          label: tx('举手报名，听说打赢了有肉吃', 'Volunteer: winners get meat, they say'),
          result: tx('队长捏了捏你的胳膊，把你推回去了。去的那些人，后来一个也没回来。', 'The captain pinches your arm and pushes you back. Of those who go, not one returns.'),
          effects: { ting: 2 },
        },
        {
          label: tx('躲进柴房，等点完名再出来', 'Hide in the woodshed until roll call ends'),
          result: tx('柴房里已经躲了五个。你们互相看了看，谁也没说话，往里挤了挤。', 'There are already five in the woodshed. You look at one another. No one says a word, and they squeeze up.'),
          effects: { ting: -2 },
        },
        {
          label: tx('站在墙头，数下面有多少人', 'Stand on the wall and count them'),
          result: tx('你数到四千就乱了。你忽然想，这么多人里，有几个是自己想去的？', 'You lose count at four thousand. Suddenly you wonder: how many of all these want to go?'),
          effects: { xin: 1 },
        },
      ],
      fact: tx('这支大军由戒灵之首率领，去攻打米那斯提力斯。五天后，他死在佩兰诺平原。', 'This army, led by the Lord of the Nazgûl, marched on Minas Tirith. Five days later he died on the Pelennor Fields.'),
    },
    {
      title: tx('两个队长聊天', 'Two captains talking'),
      year: tx('3019 年 3 月 13 日', '13 March 3019'),
      age: 20,
      scene: 'captains',
      place: tx('魔多·奇立斯温格尔', 'Mordor · Cirith Ungol'),
      text: tx('沙格拉和哥巴葛两位队长在暗处歇脚。你听见他们说：等打完仗，带几个信得过的弟兄溜走，找个有油水的地方，上面没有大老板。', 'Two captains, Shagrat and Gorbag, are resting in the dark. You hear them say: when the war is over, let’s slip off with a few trusty lads and find somewhere with good loot and no big bosses.'),
      echoes: [
        { when: ['raz'], text: tx('拉兹用胳膊肘碰了碰你。', 'Raz nudges you with his elbow.') },
        { not: ['raz'], text: tx('你身边，拉兹的位子还空着。', 'Beside you, Raz’s place is still empty.') },
      ],
      options: [
        {
          label: tx('悄悄记在心里', 'Say nothing, but remember it'),
          result: tx('你一晚上没睡着。原来队长也有老板，原来队长也想跑。', 'You don’t sleep all night. So captains have bosses too. So captains want to run away too.'),
          effects: { ting: -1 },
          flag: 'dream',
        },
        {
          label: tx('去报告，说队长想逃跑', 'Report that the captains want to desert'),
          result: tx('听你报告的人记下了你的号码。你走出来才想到，他没有记队长的。', 'The one who hears you writes down your number. Only outside do you realise he didn’t write down the captains’.'),
          effects: { ting: 2, xin: -1 },
        },
        {
          label: tx('讲给同屋的人听', 'Tell the others in your room'),
          result: tx('大家笑成一团，接着一个个安静下来。有人问：「那地方有河吗？」', 'They all roar with laughter, and then go quiet one by one. Someone asks, “Is there a river there?”'),
          effects: { xin: 1 },
          flag: 'dream',
        },
      ],
      fact: tx('这段对话出自《双塔殊途》的最后一章。两个队长也抱怨戒灵，还担心仗打不赢。', 'This talk is from the last chapter of The Two Towers. The two captains also complain about the Nazgûl and worry that the war may be lost.'),
    },
    {
      title: tx('一件银衬衫', 'A silver shirt'),
      year: tx('3019 年 3 月 14 日', '14 March 3019'),
      age: 20,
      scene: 'shirt',
      place: tx('魔多·奇立斯温格尔', 'Mordor · Cirith Ungol'),
      text: tx('抓来的俘虏身上有件亮闪闪的衬衫。为了抢它，两个队长翻了脸，整座塔的人都在互相砍。昨天他们还说要一起单干。', 'The prisoner was wearing a shiny shirt. The two captains fall out over it, and the whole tower is hacking at each other. Yesterday they were going to set up together.'),
      echoes: [
        { when: ['dream'], text: tx('你想起那个没有大老板的地方。', 'You think of the place with no big bosses.') },
      ],
      options: [
        {
          label: tx('护着自己这队，守住楼梯', 'Protect your squad and hold the stairs'),
          result: tx('你守的楼梯，上面没有人了，下面也没有人了。你还是守到了天黑。', 'There is no one left above your stairs, and no one below. You hold them until dark anyway.'),
          effects: { ting: 2 },
        },
        {
          label: tx('扔下刀，从厨房的窗户爬出去', 'Drop your knife and climb out of the kitchen window'),
          result: tx('你挂在墙外，听着里面的声音一点点变小。最后只剩下风。', 'You hang on the wall outside and listen as the noise inside grows smaller. At last there is only wind.'),
          effects: { ting: -2 },
        },
        {
          label: tx('趁乱把吃的和水分给伤兵', 'Share food and water with the wounded'),
          result: tx('两边的人你都给了。有个快死的问你是哪一队的，你说：「厨房的。」', 'You give to both sides. One who is dying asks which squad you’re from. “The kitchen,” you say.'),
          effects: { xin: 3 },
        },
      ],
      fact: tx('那件衬衫是矮人打的秘银甲，俘虏就是弗罗多。八十多个兽人为它自相残杀，几乎死光。', 'The shirt was dwarf-made mithril, and the prisoner was Frodo. Over eighty orcs killed each other for it, and hardly any survived.'),
    },
    {
      title: tx('小小的脚印', 'Small footprints'),
      year: tx('3019 年 3 月 16 日', '16 March 3019'),
      age: 20,
      scene: 'tracks',
      place: tx('魔多·摩盖山谷', 'Mordor · the Morgai valley'),
      text: tx('俘虏跑了。上面说，救他的是一个高大的精灵战士，要你们去搜。可你在泥里看到的脚印又小又浅，没穿鞋，走得一瘸一拐。', 'The prisoner has escaped. They say a tall Elf warrior freed him, and you must search. But the footprints you see in the mud are small, light and barefoot, and one of them limps.'),
      options: [
        {
          label: tx('如实报告：是两个小个子', 'Report the truth: two little ones'),
          result: tx('你挨了一鞭子。上面说是高大的战士，那就得是高大的战士。', 'You get the whip. If they say it was a tall warrior, then it was a tall warrior.'),
          effects: { ting: 1 },
          memo: 'prints',
        },
        {
          label: tx('用脚把脚印抹掉', 'Rub out the footprints with your foot'),
          result: tx('你也说不清为什么。大概因为，它们比你的脚还小。', 'You can’t say why. Perhaps because they are smaller than your own.'),
          effects: { xin: 2, ting: -1 },
          memo: 'prints',
        },
        {
          label: tx('装模作样，朝反方向搜', 'Make a show of searching the other way'),
          result: tx('你搜得非常认真，搜了整整两天，找到一口泉水和三块好石头。', 'You search with great care for two whole days, and find a spring and three good stones.'),
          effects: { ting: -2 },
          memo: 'stones',
        },
      ],
      fact: tx('哨塔的兽人一直以为闯进来的是精灵战士，其实是霍比特人山姆，他一个人救出了弗罗多。', 'The orcs of the tower believed an Elf warrior had broken in. It was the hobbit Sam, who saved Frodo all alone.'),
    },
    {
      title: tx('队伍里的新兵', 'New recruits'),
      year: tx('3019 年 3 月 18 日', '18 March 3019'),
      age: 20,
      scene: 'march-dark',
      place: tx('魔多·乌顿的大路', 'Mordor · the road to Udûn'),
      text: tx('你被编进一支队伍，摸黑往黑门赶，跑慢了就挨鞭子。路边捡来的两个新兵比你还矮，其中一个快要倒下了，闻起来也不像兽人。', 'You are put in a column hurrying to the Black Gate by night. Slow ones are whipped. Two recruits picked up by the road are shorter even than you. One is about to fall, and they don’t smell like orcs.'),
      echoes: [
        { when: ['prints'], text: tx('他们光着脚，脚印你好像在哪里见过。', 'They are barefoot, and you seem to have seen those footprints before.') },
      ],
      options: [
        {
          label: tx('在后面托着他跑', 'Hold him up from behind as you run'),
          result: tx('他轻得像一捆柴。另一个转头看了你一眼，你从来没见过那样的眼神。', 'He is as light as a bundle of sticks. The other one turns to look at you. You have never seen such a look.'),
          effects: { xin: 3 },
          memo: 'held',
        },
        {
          label: tx('喊鞭子手过来看看', 'Call the whip-master over'),
          result: tx('鞭子手给了他们一人一下，也给了你一下。他说，管好你自己的腿。', 'The whip-master gives each of them a lash, and you one too. Mind your own legs, he says.'),
          effects: { ting: 2, xin: -1 },
        },
        {
          label: tx('不看他们，只管数步子', 'Don’t look, just count steps'),
          result: tx('数到九千，前面几支队伍撞成一团，乱得要命。等排好队，那两个不见了。', 'At nine thousand several columns run into one another, and it is chaos. When the lines are straight again, those two are gone.'),
        },
      ],
      fact: tx('书里，弗罗多和山姆真的被当成逃兵，塞进了这支队伍，后来趁几队人相撞时溜走。', 'In the book Frodo and Sam really were taken for deserters and forced into this column. They slipped away when several troops collided.'),
    },
    {
      title: tx('没有人下命令了', 'No one gives orders any more'),
      year: tx('3019 年 3 月 25 日', '25 March 3019'),
      age: 20,
      scene: 'blackgate',
      place: tx('魔多·黑门', 'Mordor · the Black Gate'),
      text: tx('仗打到一半，大地晃了一下，远处的黑塔倒了。一直压在你脑子里的那个声音，忽然没有了。周围的人都停住了，不知道该干什么。', 'In the middle of the battle the earth shakes and the far-off Dark Tower falls. The voice that always pressed on your mind is suddenly gone. Everyone around you stops and doesn’t know what to do.'),
      echoes: [
        { when: ['boot'], text: tx('靴子里的名字，轻轻硌了你一下。', 'The name inside your boot presses gently against your foot.') },
        { when: ['number'], text: tx('你等着有人喊你的号码，没有人喊。', 'You wait for someone to call your number. No one does.') },
      ],
      options: [
        {
          label: tx('捡起鞭子，喊大家排好队', 'Pick up a whip and shout for order'),
          result: tx('居然真的有人排队。你喊得很大声，心里在等有人来喊你。', 'Some really do line up. You shout very loudly, and in your heart you are waiting for someone to shout at you.'),
          effects: { ting: 3 },
        },
        {
          label: tx('扔掉头盔，拉起身边的人就跑', 'Throw off your helmet, grab a neighbour and run'),
          result: tx('你拉着一个不认识的，他又拉着一个。跑到山沟里一数，有七个。', 'You pull along one you don’t know, and he pulls along another. In a gully you count: seven.'),
          effects: { xin: 2, ting: -1 },
          memo: 'seven',
        },
        {
          label: tx('站着不动，听一会儿', 'Stand still and listen for a while'),
          result: tx('你听见了风，听见了自己的肚子在叫。原来脑子里这么安静。', 'You hear the wind, and your own stomach rumbling. So this is how quiet a head can be.'),
          effects: { ting: -1 },
        },
      ],
      fact: tx('魔戒在末日山被毁，索伦倒下。没有了他的意志，兽人们像没头的蚂蚁一样四处乱跑。', 'The Ring was destroyed in Mount Doom, and Sauron fell. Without his will the orcs ran about like ants without a queen.'),
    },
    {
      title: tx('湖边的田', 'The field by the lake'),
      year: tx('3019 年春', 'Spring 3019'),
      age: 20,
      scene: 'nurnen',
      place: tx('魔多南部·努尔能湖', 'Southern Mordor · Lake Nurnen'),
      text: tx('你一路往南逃，走到一片大湖边。从前的奴隶自由了，新国王把田分给了他们。夜里，你饿得发抖，田边的小屋亮着灯。', 'You flee south until you reach a great lake. The slaves here are free, and the new king has given them the fields. At night you shake with hunger. There is light in a hut beside a field.'),
      echoes: [
        { when: ['raz'], text: tx('拉兹跟在你后面，也饿得发抖。', 'Raz is behind you, shaking with hunger too.') },
        { when: ['seven'], text: tx('跟你逃出来的几个，也都望着那盏灯。', 'The few who fled with you are looking at that light too.') },
        { when: ['held'], not: ['seven'], text: tx('你想起队伍里，那个轻得像一捆柴的新兵。', 'You think of the recruit who weighed no more than a bundle of sticks.') },
      ],
      options: [
        {
          label: tx('拔几个萝卜，把腰带留下', 'Pull up a few turnips and leave your belt'),
          result: tx('第二天夜里，腰带不见了，原地放着一只破碗，碗里有汤。', 'The next night the belt is gone. In its place stands a cracked bowl, with soup in it.'),
          effects: { xin: 2 },
          flag: 'soup',
          instead: [{ when: ['stones'], label: tx('拔几个萝卜，留下三块好石头', 'Pull a few turnips, leave three good stones'), result: tx('第二天夜里，石头不见了，原地放着一只破碗，碗里有汤。', 'The next night the stones are gone. In their place is a chipped bowl, with soup in it.') }],
        },
        {
          label: tx('拿上刀，去把小屋抢了', 'Take your knife and rob the hut'),
          result: tx('你踢开门，屋里的老人举起手，动作很熟练。你见过那个动作，你自己也做过。', 'You kick in the door. The old man inside raises his hands, as if he has done it often. You know that movement. You have made it yourself.'),
          effects: { xin: -3 },
        },
        {
          label: tx('绕过去，往山里走', 'Go around it, into the hills'),
          result: tx('山里有个干燥的洞，洞口朝南。你躺下来，没有人叫你起床。', 'There is a dry cave in the hills, facing south. You lie down, and no one tells you to get up.'),
          effects: { ting: -1 },
        },
      ],
      fact: tx('书里写，阿拉贡释放了魔多的奴隶，把努尔能湖周围的土地都给了他们。', 'In the book Aragorn freed the slaves of Mordor and gave them all the land around Lake Nurnen.'),
    },
  ],
  endings: [
    {
      id: 'scarecrow',
      title: tx('湖边的稻草人', 'The scarecrow by the lake'),
      scene: 'e-scarecrow',
      text: tx('湖边的人都知道，有块田夜里会自己长好：草拔了，石头搬了，鸟也不敢来。他们从不守夜去看，只在田埂上放一碗汤。有一年冬天，碗边多了一双很小的鞋。', 'Everyone by the lake knows of a field that looks after itself at night: weeds pulled, stones cleared, and no bird dares come. They never stay up to look. They just leave a bowl of soup on the bank. One winter there is a very small pair of shoes beside it.'),
      hint: tx('你身边的人是谁，你就顾着谁；拿了东西，记得留下点什么。', 'Look after whoever is next to you, and if you take something, leave something.'),
      when: (t) => has(t, 'soup') && xin(t) >= 7,
    },
    {
      id: 'gang',
      title: tx('没有大老板的地方', 'No big bosses'),
      scene: 'e-gang',
      text: tx('你和拉兹找到了那个地方：有条河，有个洞，没有老板。后来又来了几个。你们为了谁当头儿吵了一个月，最后决定轮流当，一人一天。轮到你那天，你宣布放假。', 'You and Raz find the place: a river, a cave and no bosses. Later a few others come. You argue for a month about who is chief, and agree to take turns, a day each. When it is your day, you declare a holiday.'),
      hint: tx('队长们说过一个好主意，只是还缺一个信得过的弟兄。', 'The captains had a good idea. They only lacked one trusty lad.'),
      when: (t) => has(t, 'raz') && has(t, 'dream'),
    },
    {
      id: 'whip',
      title: tx('新的老板', 'The new boss'),
      scene: 'e-whip',
      text: tx('你有了一座山洞、一根鞭子和十几个手下，个头都比你小。你给他们发了号码。夜里你常常惊醒，以为有人在喊你的。你坐起来答应了一声，洞里静悄悄的。', 'You have a cave, a whip and a dozen followers, all smaller than you. You gave them numbers. At night you often wake with a start, thinking someone called yours. You sit up and answer. The cave is silent.'),
      hint: tx('你学得很像，像那些喊过你号码的人。', 'You learned well from those who used to call your number.'),
      when: (t) => ting(t) >= 5 && xin(t) <= 1,
    },
    {
      id: 'tower',
      title: tx('还在站岗', 'Still on guard'),
      scene: 'e-tower',
      text: tx('你回到了那座空塔。没有人叫你守，也没有人叫你走。你每天上墙头看一圈，在石头上划一道。很多年后有旅人路过，抬头看见一个小小的影子，朝他挥了挥手。', 'You go back to the empty tower. No one tells you to guard it, and no one tells you to leave. Every day you look round from the wall and scratch a line in the stone. Many years later a traveller passes, looks up, sees a small shadow, and waves.'),
      hint: tx('命令停了，你还没有停。', 'The orders stopped. You haven’t.'),
      when: (t) => ting(t) >= 3,
    },
    {
      id: 'east',
      title: tx('往东走', 'Eastward'),
      scene: 'e-east',
      text: tx('你一直往东走，走到没有人听说过那场战争的地方。你给自己盖了间矮房子，门刚好和你一样高。有人问你叫什么，你张了张嘴，说：「格里什。」说得很慢，很清楚。', 'You walk east, and keep walking until no one has heard of that war. You build yourself a low house with a door exactly your height. Someone asks what you’re called. You open your mouth and say, “Grish.” Very slowly, and very clearly.'),
      hint: tx('谁的命令都不听，只顾着走自己的路。', 'Obey no one’s orders, and just walk your own way.'),
      when: () => true,
    },
  ],
};
