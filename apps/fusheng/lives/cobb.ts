import { tx } from '../../../shared/i18n';
import type { Life, Tally } from '../types';

// Hidden leanings: huo = in love with the fire, ren = care for people.
const has = (t: Tally, flag: string) => t.flags.includes(flag);
const huo = (t: Tally) => t.stats.huo ?? 0;
const ren = (t: Tally) => t.stats.ren ?? 0;

/** 科布, an invented apprentice pyromancer in King's Landing (George R.R. Martin, A Song of Ice and Fire). */
export const cobb: Life = {
  id: 'cobb',
  name: tx('科布', 'Cobb'),
  role: tx('君临的学徒火术士', 'An apprentice pyromancer in King’s Landing'),
  era: tx('《冰与火之歌》世界 · 征服后 298—300 年', 'The world of A Song of Ice and Fire · 298–300 AC'),
  intro: tx('你在君临的火术士公会当学徒，造一种绿色的火，叫野火。父亲生前替公会赶夜车，说是运水果。他死在疯王倒台那年，只留下一根木棍，上面刻着几道痕。', 'You are an apprentice in the Alchemists’ Guild of King’s Landing, making a green fire called wildfire. Your father drove a cart for them at night: fruit, he said. He died the year the Mad King fell and left only a stick with a few notches.'),
  theme: 'wildfire',
  cover: 'irontorch',
  factLabel: tx('书中设定', 'From the book'),
  note: tx('非官方同人作品，背景取自乔治·R.R. 马丁的《冰与火之歌》，会透露前五卷的情节。科布、本尼和那根木棍是虚构的。', 'Unofficial fan work set in the world of George R.R. Martin’s A Song of Ice and Fire; it reveals events from the first five books. Cobb, Benn and the stick are invented.'),
  questions: [
    {
      title: tx('头顶的沙子', 'Sand overhead'),
      year: tx('298 年', '298 AC'),
      age: 17,
      scene: 'firstjar',
      text: tx('你第一次捧着装满野火的陶罐去地窖。拐角处，同屋的学徒本尼走过来，手里竟举着一根点着的蜡烛。他忘了规矩。', 'For the first time you carry a full jar of wildfire down to the vault. Round the corner comes Benn, who shares your room, holding a lit candle. He has forgotten the rules.'),
      options: [
        {
          label: tx('一口气把蜡烛吹灭', 'Blow the candle out'),
          result: tx('四周全黑了。你们俩一动不动站了很久，听见罐子里有东西轻轻晃了一下。', 'Everything goes black. You both stand still for a long time and hear something slosh softly in the jar.'),
          effects: { ren: 1 },
          memo: 'candle',
        },
        {
          label: tx('慢慢退回去，叫他别动', 'Step back slowly and tell him to stay put'),
          result: tx('你退了三十一步，每一步都数了。本尼后来说，他从没见过人倒着走得那么稳。', 'You take thirty-one steps back and count each one. Benn says later that he has never seen anyone walk backwards so well.'),
        },
        {
          label: tx('停下，看烛光照在罐子上', 'Stop and look at the light on the jar'),
          result: tx('陶土底下透出一点绿，像水底的眼睛。本尼吓得自己把蜡烛捏灭了，烫出两个泡。', 'A little green shines through the clay, like an eye under water. Benn is so frightened that he pinches out the flame and gets two blisters.'),
          effects: { huo: 2 },
        },
      ],
      fact: tx('造野火的石室，顶上都有一间装满沙子的屋子。一旦起火，地板塌下，沙子就把火埋住。', 'Above every cell where wildfire is made is a room full of sand. If a fire starts, the floor gives way and the sand buries it.'),
    },
    {
      title: tx('圣堂底下', 'Under the sept'),
      year: tx('298 年末', 'Late 298 AC'),
      age: 17,
      scene: 'septcellar',
      text: tx('贝勒大圣堂的地下发现了两百罐旧野火，没人知道是谁放的。有几只罐子做成水果的样子，一个小修士正抱着「梨」玩。你忽然想起，父亲木棍的第一道痕旁边，刻着一颗七角星。', 'Two hundred jars of old wildfire turn up beneath the Great Sept of Baelor, and no one knows who put them there. Some are shaped like fruit, and a little novice is playing with a “pear”. You remember that beside the first notch on your father’s stick is a seven-pointed star.'),
      options: [
        {
          label: tx('拿自己的午饭换他的「梨」', 'Swap him your lunch for the “pear”'),
          result: tx('他咬了一口你的面包，把梨递过来，说这个反正咬不动。你双手接住，后背全湿了。', 'He takes a bite of your bread and hands it over: he couldn’t bite this one anyway. You take it in both hands. Your back is soaked.'),
          effects: { ren: 2 },
          memo: 'pear',
        },
        {
          label: tx('悄悄回去翻旧账本', 'Go and look in the old ledgers'),
          result: tx('疯王最后一年，领出去的罐子有几千只，去向那一栏全写着同一个词：水果。', 'In the Mad King’s last year thousands of jars went out. In the column for where they went, the same word every time: fruit.'),
          effects: { huo: -1 },
          memo: 'ledger',
        },
        {
          label: tx('问师傅，旧野火是不是更厉害', 'Ask your master if old wildfire is stronger'),
          result: tx('师傅的眼睛亮了：「越老越烈，晒一下太阳都能烧起来。」你们俩都忘了害怕。', 'Your master’s eyes light up. “The older, the fiercer. A little sunshine will set it off.” Both of you forget to be afraid.'),
          effects: { huo: 2 },
        },
      ],
      fact: tx('疯王伊里斯真的让人做过水果形状的罐子。旧野火只能夜里运，车上铺满沙子。', 'The Mad King Aerys did have jars made in the shape of fruit. Old wildfire is moved only by night, in carts filled with sand.'),
    },
    {
      title: tx('一万罐', 'Ten thousand jars'),
      year: tx('299 年初', 'Early 299 AC'),
      age: 18,
      scene: 'orderbook',
      text: tx('五个国王在打仗，太后瑟曦订了一万罐野火守城。公会日夜赶工。半夜，你看见本尼对着没封口的罐子打瞌睡，头一点一点的。', 'Five kings are at war, and Queen Cersei has ordered ten thousand jars to defend the city. The guild works day and night. Past midnight you see Benn nodding off over an open jar, his head sinking lower and lower.'),
      options: [
        {
          label: tx('扶他去睡，替他干完', 'Put him to bed and do his share'),
          result: tx('天亮时你封完最后一只，手指已经伸不直了。本尼把早饭里的那块肉放进你碗里。', 'At dawn you seal the last one, and your fingers won’t straighten. Benn puts the meat from his breakfast in your bowl.'),
          effects: { ren: 2 },
          memo: 'shift',
        },
        {
          label: tx('叫醒他，跟师傅说今晚停工', 'Wake him and ask your master to stop for the night'),
          result: tx('师傅说太后不会停。但他多派了一个人，专门负责捅醒打瞌睡的。', 'The queen won’t stop, says your master. But he sends one more man, whose only job is to poke people who doze off.'),
          effects: { ren: 1 },
        },
        {
          label: tx('趁没人看着，照自己的想法多加一步', 'No one is watching: try a step of your own'),
          result: tx('那一罐绿得发蓝。你在罐底划了个小记号，心跳得很快，谁也没告诉。', 'That jar comes out green, almost blue. You scratch a small mark on its base, heart pounding, and tell no one.'),
          effects: { huo: 3 },
          memo: 'mark',
        },
      ],
      fact: tx('火术士从不说「野火」，只叫它「那物质」。这个公会以前很有名望，后来被学士取代了。', 'Pyromancers never say “wildfire”, only “the substance”. Their guild was once powerful, until the maesters took its place.'),
    },
    {
      title: tx('首相来了', 'The Hand pays a visit'),
      year: tx('299 年', '299 AC'),
      age: 18,
      scene: 'irontorch',
      text: tx('代理首相提利昂来看野火，走廊里的铁火炬全点成了绿色。你提着密封的灯，走在最后。他个子不高，忽然回头问你：「小子，你晚上睡得着吗？」', 'Tyrion Lannister, acting Hand of the King, comes to see the wildfire, and all the iron torches burn green in his honour. You walk last with a sealed lamp. He is a small man. Suddenly he turns: “Do you sleep at night, boy?”'),
      echoes: [
        { when: ['ledger'], text: tx('你又想起了账本上那一栏「水果」。', 'You think of that column in the ledger again: fruit.') },
      ],
      options: [
        {
          label: tx('老实说：睡不着', 'Be honest: no'),
          result: tx('他点点头：「那我就放心了。睡得着的那些，才叫我害怕。」', 'He nods. “That is a comfort. It’s the ones who sleep who frighten me.”'),
          effects: { ren: 1 },
        },
        {
          label: tx('说：旧罐子的数目对不上', 'Say: the old jars don’t add up'),
          result: tx('师傅的脸都绿了，也可能是火光。首相看了你一会儿，说：「继续数。」', 'Your master turns green, or perhaps it is the light. The Hand looks at you for a while. “Keep counting,” he says.'),
          effects: { ren: 1, huo: -1 },
          memo: 'counting',
        },
        {
          label: tx('说：做梦都是绿的，很好看', 'Say: I dream in green, and it’s lovely'),
          result: tx('师傅很满意。首相没有笑，只是离你手里的灯远了一步。', 'Your master is pleased. The Hand doesn’t smile. He only takes one step away from your lamp.'),
          effects: { huo: 2 },
        },
      ],
      fact: tx('这些铁火炬平时舍不得点，只为贵客亮。最老的那些野火，存在灌满水的下层地窖里。', 'The iron torches are rarely lit, only for important guests. The oldest wildfire is kept in a lower vault flooded with water.'),
    },
    {
      title: tx('龙穴的地板', 'The floor of the Dragonpit'),
      year: tx('299 年', '299 AC'),
      age: 18,
      scene: 'dragonpit',
      text: tx('山上的龙穴荒废很久了。一个醉汉踩穿地板，掉进地窖，看见三百只罐子，以为是酒。你赶到时，他正抱着一只要拔塞子。木棍的第二道痕旁边，刻的是一条小龙。', 'The Dragonpit on the hill has long been a ruin. A drunk has fallen through the floor into a cellar with three hundred jars, and thinks they are wine. When you arrive he is about to pull out a stopper. Beside the second notch on the stick is a tiny dragon.'),
      options: [
        {
          label: tx('说：这酒酸了，我请你喝好的', 'Say: that one’s sour, let me buy you better'),
          result: tx('你花掉一个月的零用，陪他喝到半夜。他说你是全君临最讲义气的人。', 'It costs you a month’s pocket money, and you drink with him till midnight. He calls you the truest friend in King’s Landing.'),
          effects: { ren: 2 },
        },
        {
          label: tx('扑上去把罐子抢下来', 'Jump at him and grab the jar'),
          result: tx('你们滚了两圈，罐子在你怀里，一滴没洒。你躺着，看见洞口有很多星星。', 'You roll over twice. The jar is in your arms and not a drop is spilled. Lying there, you see stars through the hole.'),
          effects: { ren: 1 },
        },
        {
          label: tx('先数清楚，再对木棍上的刀痕', 'Count first, then check the notches'),
          result: tx('刀痕旁还有三道短线：三百。你往下摸，后面还有好几道，最后一道旁边刻着王冠。', 'Next to the dragon are three short lines: three hundred. You feel further down. There are several more notches, and beside the last one is a crown.'),
          effects: { huo: 1 },
          memo: 'crown',
        },
      ],
      fact: tx('书里有位王子伊利昂，喝下一杯野火，以为自己会变成龙。他死了。', 'In the book, Prince Aerion once drank a cup of wildfire, believing it would turn him into a dragon. It killed him.'),
    },
    {
      title: tx('要面包的人', 'They want bread'),
      year: tx('299 年', '299 AC'),
      age: 18,
      scene: 'breadriot',
      text: tx('粮路断了，城里闹起了暴动。你推着一车练习用的罐子，里面只是绿漆，却被饿急了的人围住。他们以为车上是吃的。一个女人抱着孩子，抓住了你的袖子。', 'The food roads are cut and the city riots. You are pushing a cart of practice jars, full of nothing but green paint, when starving people surround you. They think it is food. A woman with a child grabs your sleeve.'),
      echoes: [
        { when: ['pear'], text: tx('你想起了那个啃你面包的小修士。', 'You think of the little novice who ate your bread.') },
      ],
      options: [
        {
          label: tx('把自己的干粮给她，带她从后巷走', 'Give her your bread and lead her out the back way'),
          result: tx('孩子一路都在嚼，没有哭。到了巷口，女人问你叫什么，你说科布，会做面包就好了。', 'The child chews all the way and doesn’t cry. At the end of the lane the woman asks your name. Cobb, you say, and I wish I could bake.'),
          effects: { ren: 3 },
          memo: 'woman',
        },
        {
          label: tx('举起一罐绿漆，大喊：野火！', 'Hold up a jar of paint and shout: wildfire!'),
          result: tx('人群一下子散了。街上只剩你，举着一罐油漆，手一直放不下来。', 'The crowd is gone in a moment. You stand alone in the street with a jar of paint in the air, and can’t lower your arm.'),
          effects: { huo: 2 },
        },
        {
          label: tx('打开罐子给他们看，是漆', 'Open one and show them: it’s paint'),
          result: tx('有人伸手指蘸了蘸，忽然笑了，又哭了。第二天，好几扇门上多了绿手印。', 'Someone dips a finger in, laughs, and then cries. Next morning several doors in the street have green handprints.'),
          effects: { ren: 1 },
        },
      ],
      fact: tx('守军先拿绿漆罐练习投掷，再换灯油，最后才用真的。暴动那天，总主教也死在街上。', 'The defenders practised with pots of green paint, then lamp oil, and only then the real thing. In the riot even the High Septon was killed.'),
    },
    {
      title: tx('装满的旧船', 'The loaded hulks'),
      year: tx('299 年，开战前夜', '299 AC, the night before battle'),
      age: 18,
      scene: 'hulks',
      text: tx('敌人的舰队明天就到。你和本尼把野火搬上几条破船，好让它们漂到敌船中间。搬完才发现，船舱里睡着一个没家的孩子。涨潮前，船就要解缆。', 'The enemy fleet arrives tomorrow. You and Benn load wildfire onto rotten old ships that will drift in among it. Only when you are done do you find a homeless child asleep below deck. The ships cast off before the tide.'),
      echoes: [
        { when: ['mark'], text: tx('你做过记号的那一罐，也在这条船上。', 'The jar with your mark on it is on this ship too.') },
        { when: ['shift'], text: tx('本尼说，这次重的都归他搬。', 'Benn says that this time he takes the heavy ones.') },
      ],
      options: [
        {
          label: tx('抱他下船，再把每条船都找一遍', 'Carry him off, then search every ship'),
          result: tx('你又找到两只猫和一个老水手。他们排成一排坐在码头上，不知道该谢谁。', 'You find two cats and an old sailor as well. They sit in a row on the quay, not sure whom to thank.'),
          effects: { ren: 3 },
          memo: 'child',
        },
        {
          label: tx('叫本尼抱走他，你留下检查封蜡', 'Have Benn take him while you check the seals'),
          result: tx('你一罐一罐摸过去，蜡都是凉的。本尼回来说，那孩子一直没醒。', 'You touch jar after jar. The wax is cold on every one. The child never woke, says Benn when he comes back.'),
          effects: { ren: 1, huo: 1 },
          memo: 'child',
        },
        {
          label: tx('摇醒他，叫他快跑', 'Shake him awake and tell him to run'),
          result: tx('他跑出很远，又回头看。你站在一船绿光中间，朝他挥了挥手。', 'He runs a long way and looks back. You stand in the middle of a ship full of green and wave.'),
          effects: { huo: 1 },
        },
      ],
      fact: tx('提利昂还叫铁匠打了一条大铁链，等敌船进了河口就拉起来，谁也退不出去。', 'Tyrion also had the smiths forge a huge chain. Once the enemy was in the river, it was raised, and no one could get out.'),
    },
    {
      title: tx('绿色的河', 'The green river'),
      year: tx('299 年，黑水河之战', '299 AC, Battle of the Blackwater'),
      age: 18,
      scene: 'greenriver',
      text: tx('一声巨响，整条河都绿了。火在水上跑，敌人的船在烧，自己的船也在烧。城墙上的人欢呼起来。你听见河里有人在喊，听不出是哪一边的。', 'One great roar, and the whole river turns green. Fire runs over the water. The enemy’s ships are burning, and so are your own. On the wall people cheer. You hear voices calling from the river and can’t tell which side they are on.'),
      echoes: [
        { when: ['woman'], text: tx('你给过干粮的那个女人也在城墙上，替人递水。', 'The woman you gave your bread to is on the wall too, handing out water.') },
        { when: ['counting'], text: tx('首相就在不远处，他没有欢呼。', 'The Hand stands not far away. He isn’t cheering.') },
      ],
      options: [
        {
          label: tx('跑下去，拉得到谁就拉谁', 'Run down and pull out anyone you can reach'),
          result: tx('你拉上来四个。有一个是敌人，他抓着你的手不放，一直到天亮。', 'You pull out four. One of them is an enemy. He holds on to your hand and doesn’t let go until morning.'),
          effects: { ren: 3 },
          memo: 'four',
        },
        {
          label: tx('一直看着，眼睛都没有眨', 'Keep watching without blinking'),
          result: tx('它比你想的还要美，这件事你后来谁也没说。天亮时，你脸上全是干了的眼泪。', 'It is more beautiful than you imagined, and you never tell anyone so. By morning your face is stiff with dried tears.'),
          effects: { huo: 3 },
        },
        {
          label: tx('捂住耳朵，在心里数罐子', 'Cover your ears and count jars in your head'),
          result: tx('数到三千多的时候，火声小了。你松开手，发现本尼一直靠在你背上发抖。', 'Somewhere past three thousand the roar dies down. You let go and find Benn leaning against your back, shaking.'),
          effects: { ren: 1 },
        },
      ],
      fact: tx('那一夜，两边的舰队几乎全烧光了。书里说，野火腾起来有五十尺高。', 'That night almost all the ships of both fleets burned. In the book the wildfire rises fifty feet high.'),
    },
    {
      title: tx('烧一座塔', 'Burning a tower'),
      year: tx('300 年', '300 AC'),
      age: 19,
      scene: 'handtower',
      text: tx('小国王的婚宴刚散，太后要用野火烧掉首相塔，请宾客来看。你负责摆罐子。她看火的样子，和你师傅看火时一模一样。她身边的科本轻声问你：「这种东西，城里还有吗？」', 'The little king’s wedding feast is over, and Queen Cersei will burn the Tower of the Hand with wildfire while the guests watch. You place the jars. She looks at the fire just as your master does. Qyburn, at her side, asks you softly, “Is there more of this in the city?”'),
      echoes: [
        { when: ['crown'], text: tx('你想起木棍上最后一道痕，旁边那顶王冠。', 'You think of the last notch on the stick, and the crown beside it.') },
      ],
      options: [
        {
          label: tx('说：都在账上，一罐不多', 'Say: it’s all in the ledger, not a jar more'),
          result: tx('他笑得很和气，记下了你的名字。那天夜里，你把木棍挪到了床板底下。', 'He smiles kindly and notes down your name. That night you move the stick under the boards of your bed.'),
          effects: { ren: 1 },
        },
        {
          label: tx('没听见，你正忙着上楼找人', 'You don’t hear him: you’re searching the tower'),
          result: tx('塔里没有人，只有一只燕子窝。你把它揣在怀里下来，正好赶上点火。', 'There is no one in the tower, only a swallow’s nest. You come down with it under your robe just as they light the fire.'),
          effects: { ren: 2 },
          memo: 'nest',
        },
        {
          label: tx('没听见，你正看着塔变绿', 'You don’t hear him: you’re watching it turn green'),
          result: tx('塔像蜡烛一样软下去。太后没有走，你也没有走。你们隔得很远，影子却叠在一起。', 'The tower sags like a candle. The queen doesn’t leave, and neither do you. You stand far apart, but your shadows touch.'),
          effects: { huo: 3 },
        },
      ],
      fact: tx('火术士说，比野火更烫的只有三样：龙焰、地底的火，和夏天的太阳。', 'Pyromancers say only three things burn hotter than wildfire: dragonflame, the fires beneath the earth and the summer sun.'),
    },
    {
      title: tx('城门底下', 'Under the gate'),
      year: tx('300 年末', 'Late 300 AC'),
      age: 19,
      scene: 'gatebrick',
      text: tx('下雪了，君临很多年没下过雪。木棍第三道痕旁边，刻着一座城门。你在门洞的地窖里抽出一块砖，后面是一排排罐子，望不到头。每天有几千人从这上面走过。', 'It is snowing, for the first time in years in King’s Landing. Beside the third notch on the stick is a city gate. In the cellar under the arch you pull out a brick, and behind it are rows of jars with no end in sight. Thousands of people walk over them every day.'),
      echoes: [
        { when: ['candle'], text: tx('本尼跟在你身后，这次没有带蜡烛。', 'Benn is right behind you. This time he has brought no candle.') },
        { when: ['four'], text: tx('你的手又想起了那夜河里的手。', 'Your hand remembers the hand from the river.') },
        { when: ['child'], text: tx('头顶上有孩子在打雪仗，声音像船上那一个。', 'Children are having a snowball fight overhead. One sounds like the boy from the ship.') },
        { when: ['nest'], text: tx('雪从砖缝里飘进来。燕子早就飞走了。', 'Snow drifts in through the cracks. The swallows are long gone.') },
      ],
      options: [
        {
          label: tx('每夜搬几罐，沉到水里去', 'Move a few each night and sink them in water'),
          result: tx('第一夜搬了四罐。你在木棍的第三道痕上，轻轻刮了一刀。', 'Four jars the first night. You make one light scratch across the third notch.'),
          flag: 'move',
        },
        {
          label: tx('报告给红堡，这不是你该管的', 'Report it to the Red Keep: this is not for you to decide'),
          result: tx('接待你的是科本。他听得很仔细，问你还告诉过谁，又给你倒了一杯热酒。', 'It is Qyburn who receives you. He listens closely, asks whom else you have told, and pours you a cup of hot wine.'),
          flag: 'told',
        },
        {
          label: tx('把砖塞回去，当没看见', 'Push the brick back and pretend you saw nothing'),
          result: tx('砖塞得很严。你走上来，雪地上全是脚印，每一个都踩在你心口上。', 'The brick fits tightly. You climb up. The snow is full of footprints, and every one of them presses on your chest.'),
        },
      ],
      fact: tx('书里只有詹姆记得：城门、圣堂、红堡底下都埋过野火。已出版的五卷里，没说全找到了。', 'In the book only Jaime remembers that wildfire was hidden under the gates, the sept and the Red Keep. The five published volumes never say it was all found.'),
    },
  ],
  endings: [
    {
      id: 'count',
      title: tx('对上的数', 'The numbers add up'),
      scene: 'e-count',
      text: tx('你搬了很多个冬夜，车上铺着沙子，有人问起，你就说运水果。木棍上的痕一道道刮平了，只剩最后那顶王冠，你进不去。城里没有人知道你做过什么，他们只是每天照常从城门走过。', 'You work through many winter nights, your cart full of sand. When people ask, you say: fruit. One by one you scrape the notches smooth. Only the crown is left, and there you cannot go. No one in the city knows what you did. They just walk through the gate every day, as always.'),
      hint: tx('你终于知道，父亲当年在运什么。', 'At last you know what your father was carrying.'),
      when: (t) => has(t, 'move'),
    },
    {
      id: 'robe',
      title: tx('智者的长袍', 'A Wisdom’s robe'),
      scene: 'e-robe',
      text: tx('他们没有杀你，还让你当上了最年轻的「智者」。你有了自己的石室和学徒，造出的火一年比一年绿。城门下的罐子被搬走了，搬去哪里，没有人说。你没有问，你发现自己其实很想知道。', 'They don’t kill you. They make you the youngest Wisdom of all, with a cell and apprentices of your own, and every year your fire is greener. The jars under the gate are gone. No one says where. You don’t ask. You notice how badly you want to know.'),
      hint: tx('你爱看那绿光，又把秘密交给了同样爱看的人。', 'You love the green light, and hand your secret to people who love it too.'),
      when: (t) => has(t, 'told') && huo(t) >= 6,
    },
    {
      id: 'cells',
      title: tx('黑牢里的数字', 'Numbers in the dark'),
      scene: 'e-cells',
      text: tx('那杯热酒还没喝完，你就被带到了红堡最底下。这里没有灯，你靠摸墙算日子。有一天，你摸到一块松动的砖，砖缝里很凉，有一点熟悉的气味。你笑了：最后一道痕，原来在这里。', 'Before the hot wine is finished they take you to the very bottom of the Red Keep. There is no light, and you count the days by touching the wall. One day you feel a loose brick. Cold air comes through the crack, and a smell you know. You laugh. So this is where the last notch is.'),
      hint: tx('你说了实话，只是说给了不该听的人。', 'You told the truth, only to the wrong man.'),
      when: (t) => has(t, 'told'),
    },
    {
      id: 'bread',
      title: tx('小火慢烤', 'A gentle fire'),
      scene: 'e-bread',
      text: tx('你脱下长袍，出了城，在国王大道边开了一间面包铺。你从来不让炉火烧得太旺，所以面包总要多等一会儿。有客人要往君临去，你就多塞给他一个，说：走快一点，别在城门底下停。', 'You take off the robe, leave the city and open a bakery beside the kingsroad. You never let the oven burn too high, so the bread always takes a little longer. When a customer is bound for King’s Landing you slip in an extra loaf. Walk fast, you say, and don’t stop under the gate.'),
      hint: tx('你总把人看得比火重，最后却没有力气管到底。', 'People always mattered more to you than fire, but in the end you couldn’t carry it all.'),
      when: (t) => ren(t) >= 9,
    },
    {
      id: 'watch',
      title: tx('楼梯上的沙桶', 'A bucket of sand on the stairs'),
      scene: 'e-watch',
      text: tx('你什么也没说，却再也没有睡过整觉。每天夜里，你提一桶沙子坐在城门边的台阶上，看谁手里拿着火。守门的人以为你有点疯，冬天给你留一碗汤。你坐了很多年，什么也没有发生。', 'You say nothing, but you never sleep a whole night again. Every evening you sit on the steps by the gate with a bucket of sand and watch who is carrying a light. The guards think you a little mad, and in winter they save you a bowl of soup. You sit there for many years. Nothing happens.'),
      hint: tx('你把砖塞了回去，却没有真的走开。', 'You put the brick back, but never really walked away.'),
      when: () => true,
    },
  ],
};
