import { tx } from '../../../shared/i18n';
import type { Life, Tally } from '../types';

// The endings follow whether the old ship flies at last, and who she once took aboard.
const has = (t: Tally, flag: string) => t.flags.includes(flag);

/** 托雅, an invented mechanic of an old freighter, from The Phantom Menace to The Rise of Skywalker (Star Wars). */
export const toya: Life = {
  id: 'toya',
  name: tx('托雅', 'Toya'),
  role: tx('旧货船上的机修工', 'Mechanic of an old freighter'),
  era: tx('《星球大战》世界 · 雅文战役前 32 年—后 35 年', 'The world of Star Wars · 32 BBY–35 ABY'),
  intro: tx('你十二岁，在沙漠星球塔图因的废件铺当学徒。你有一台捡来的机器人，叫铆钉，走路一瘸一拐，专爱多嘴。你最大的愿望是修一艘真正会飞的船。', 'You are twelve and an apprentice in a scrap shop on the desert planet Tatooine. You have a droid you found in the junk. It is called Rivet, it limps, and it talks too much. More than anything you want to fix a ship that really flies.'),
  theme: 'starport',
  cover: 'lastcall',
  factLabel: tx('作品设定', 'From the saga'),
  note: tx('非官方同人作品，背景取自《星球大战》电影和剧集，会透露情节。年份以雅文战役（炸掉第一座死星）为界。托雅、铆钉和「瘸腿班萨号」是虚构的。', 'Unofficial fan work set in the world of the Star Wars films and series; it reveals their plots. Years are counted from the Battle of Yavin, when the first Death Star was destroyed. Toya, Rivet and the Limping Bantha are invented.'),
  questions: [
    {
      title: tx('隔壁的男孩', 'The boy next door'),
      year: tx('雅文前 32 年', '32 BBY'),
      age: 12,
      scene: 'podshop',
      place: tx('塔图因·莫斯埃斯帕', 'Tatooine · Mos Espa'),
      text: tx('隔壁铺子的奴隶男孩偷偷造了一架飞梭赛车，明天就比赛。他还差一个接头，你手里正好有。老板数过这些零件，少一个就扣你的饭。', 'The slave boy from the shop next door has secretly built a podracer, and the race is tomorrow. He is one coupling short, and you have it in your hand. Your boss has counted the parts. One missing means no supper.'),
      options: [
        {
          label: tx('给他，晚饭不吃了', 'Give it to him and go without supper'),
          result: tx('第二天全城都在喊他的名字。你饿着肚子，喊得比谁都响。', 'The next day the whole town is shouting his name. Your stomach is empty and you shout the loudest.'),
          memo: 'pod',
        },
        {
          label: tx('给他，条件是让你摸一下引擎', 'Give it to him if you may touch the engine'),
          result: tx('引擎一响，你的牙都在抖。那天夜里你决定，这辈子只修会飞的东西。', 'When the engine starts, your teeth rattle. That night you decide to spend your life on things that fly.'),
          memo: 'pod',
        },
        {
          label: tx('不给，但教他用铁丝拧一个', 'Say no, but show him how to twist one from wire'),
          result: tx('他拧得比你还好。铆钉说：「他会走得很远。」你说，那他得先跑完三圈。', 'He twists a better one than yours. “He’ll go far,” says Rivet. First he has to finish three laps, you say.'),
        },
      ],
      fact: tx('那个男孩叫安纳金·天行者。他赢了比赛，也赢回了自由。', 'The boy was Anakin Skywalker. He won the race, and with it his freedom.'),
    },
    {
      title: tx('同一张脸', 'The same face'),
      year: tx('雅文前 21 年', '21 BBY'),
      age: 23,
      scene: 'clonehold',
      place: tx('外环·补给航线', 'Outer Rim · supply route'),
      text: tx('你上了一艘旧货船，「瘸腿班萨号」，当机修工。克隆人战争打起来了，回程的货舱里躺满伤兵，每一个都长着同一张脸。引擎在咳嗽，你抱着工具箱从他们中间走过。', 'You are now the mechanic of an old freighter, the Limping Bantha. The Clone Wars have begun, and on the way back the hold is full of wounded soldiers, all with the same face. The engine is coughing. You walk between them with your toolbox.'),
      options: [
        {
          label: tx('停下来，问他们各叫什么', 'Stop and ask each one’s name'),
          result: tx('他们抢着说。有个叫「勺子」的，因为他总丢勺子。你一个也没有记错。', 'They all talk at once. One is called Spoon, because he keeps losing his. You don’t mix up a single one.'),
          memo: 'spoon',
        },
        {
          label: tx('用剩下的漆，给一个头盔画上小鸟', 'Use leftover paint to draw a bird on a helmet'),
          result: tx('那个叫「勺子」的士兵看了很久，说：「这下我自己也认得出自己了。」', 'The soldier, whose name is Spoon, looks at it for a long time. “Now even I can tell which one is me,” he says.'),
          memo: 'spoon',
        },
        {
          label: tx('先去修引擎，早到一小时是一小时', 'Fix the engine first: every hour counts'),
          result: tx('你提前两个小时把他们送到了。医生说，有三个人就差这两个小时。', 'You get them there two hours early. For three of them, says the doctor, it was those two hours.'),
        },
      ],
      fact: tx('克隆人只有编号，名字是他们互相起的。他们老得比普通人快一倍。', 'Clones were given only numbers. They named each other. They age twice as fast as other people.'),
    },
    {
      title: tx('货舱里的孩子', 'The child in the hold'),
      year: tx('雅文前 19 年', '19 BBY'),
      age: 25,
      scene: 'order66',
      place: tx('科洛桑·货运港', 'Coruscant · cargo docks'),
      text: tx('绝地圣殿在着火。你在货舱里发现一个八岁左右的孩子，穿着学徒的袍子，手里攥着一根不会亮的剑柄。舷梯下，一队士兵正要上船搜查。', 'The Jedi Temple is burning. In your hold you find a child of about eight in an apprentice’s robe, clutching a sword hilt that won’t light. At the foot of the ramp a squad of soldiers is about to search the ship.'),
      echoes: [
        { when: ['spoon'], text: tx('领头的是「勺子」。他看着你，像从来没有见过你。', 'Their leader is Spoon. He looks at you as if he had never seen you before.') },
        { when: ['pod'], text: tx('听说，当年赢了比赛的那个男孩也成了绝地。', 'You have heard that the boy who won the race became a Jedi too.') },
      ],
      options: [
        {
          label: tx('把孩子藏进空的冷却箱', 'Hide the child in an empty coolant tank'),
          result: tx('士兵敲了敲箱子，是空的声音。他们走后，孩子才敢呼吸。剑柄在箱底留下了一道印子。', 'A soldier knocks on the tank. It sounds hollow. Only when they are gone does the child dare to breathe. The hilt has left a mark on the bottom.'),
          flag: 'hid',
        },
        {
          label: tx('拉响警报，大喊：漏辐射了！', 'Set off the alarm and shout: radiation leak!'),
          result: tx('士兵退得很快。铆钉在旁边补了一句：「已经漏了三天。」你差点笑出来。', 'The soldiers back off fast. “It has been leaking for three days,” adds Rivet. You almost laugh.'),
          flag: 'hid',
        },
        {
          label: tx('给孩子套上工装，从后门送走', 'Put work clothes on the child and open the back door'),
          result: tx('那个小小的背影混进了搬运工里。你等了一夜，不知道自己在等什么消息。', 'The small figure disappears among the dockers. You wait all night, without knowing what news you are waiting for.'),
          memo: 'backdoor',
        },
      ],
      fact: tx('66 号令下达后，克隆人脑中的芯片让他们向绝地开枪。后来有人建起秘密通道，送幸存者逃亡。', 'When Order 66 came, chips in the clones’ heads made them fire on the Jedi. Later a secret network, the Hidden Path, helped survivors escape.'),
    },
    {
      title: tx('一模一样的零件', 'Identical parts'),
      year: tx('雅文前 5 年', '5 BBY'),
      age: 39,
      scene: 'sameparts',
      place: tx('纳基纳五号·装货平台', 'Narkina 5 · loading platform'),
      text: tx('现在是帝国的天下。你们接了一单大活：几千个一模一样的零件，从一座海上监狱运出来，不许问用途。你在一个零件的内侧，摸到有人刻的字：「没有人出去过」。', 'The Empire rules now. You have a big job: thousands of identical parts from a prison in the sea, and no questions allowed. On the inside of one part your fingers find scratched words: “No one gets out.”'),
      echoes: [
        { when: ['hid'], text: tx('船上的旧冷却箱还在，箱底那道印子也在。', 'The old coolant tank is still aboard, with the mark on its bottom.') },
      ],
      options: [
        {
          label: tx('把那行字抄下来，传给信得过的人', 'Copy the words and pass them to someone you trust'),
          result: tx('那人看完就烧了，说：「你从来没见过我。」过了几个月，听说有座监狱全跑空了。', 'The man reads it and burns it. “You never saw me,” he says. Months later you hear of a prison where everyone broke out.'),
          memo: 'message',
        },
        {
          label: tx('给一箱零件悄悄松掉几颗螺丝', 'Quietly loosen a few screws in one crate'),
          result: tx('你松了十一颗。不知道有没有用。那天晚上，你第一次睡得很好。', 'You loosen eleven. You have no idea if it helps. That night you sleep well for the first time.'),
          memo: 'screws',
        },
        {
          label: tx('照单送到，船也要吃饭', 'Deliver as ordered: the ship has to eat'),
          result: tx('钱给得很爽快。铆钉问，这么多零件，能拼出多大的东西？没有人回答它。', 'They pay promptly. How big a thing can you build from so many parts, asks Rivet. No one answers.'),
          memo: 'delivered',
        },
      ],
      fact: tx('剧集《安多》的片尾揭晓：囚犯们造的零件，全装在了死星的主炮上。', 'The end of Andor’s first season shows it: the prisoners’ parts were fitted to the Death Star’s great gun.'),
    },
    {
      title: tx('只剩碎石', 'Only rubble'),
      year: tx('雅文战役当年', '0 BBY'),
      age: 44,
      scene: 'alderaan',
      place: tx('奥德朗的坐标', 'Where Alderaan should be'),
      text: tx('你们运一船花种去奥德朗。跳出超空间，眼前没有星球，只有一片石头，打在船壳上咚咚响。厨子就是奥德朗人，他把脸贴在舷窗上，问你是不是算错了坐标。', 'You are carrying flower seeds to Alderaan. You drop out of hyperspace and there is no planet, only rocks knocking on the hull. Your cook is from Alderaan. He presses his face to the window and asks if you got the coordinates wrong.'),
      echoes: [
        { when: ['delivered'], text: tx('铆钉很轻地说：「那些零件。」', '“Those parts,” says Rivet, very quietly.') },
        { when: ['screws'], text: tx('你想起那十一颗螺丝。', 'You think of those eleven screws.') },
      ],
      options: [
        {
          label: tx('留下广播，警告后面的船', 'Stay and warn the ships behind you'),
          result: tx('你喊了六个小时，嗓子哑了就让铆钉喊。一共拦下九艘船，每一艘都问了同一句话。', 'You call for six hours, and when your voice goes, Rivet takes over. You stop nine ships. Every one of them asks the same question.'),
          memo: 'warned',
        },
        {
          label: tx('打开灯，在碎石里找活人', 'Turn on the lights and search for survivors'),
          result: tx('没有活人。你们只找到一只还在转的风向标，厨子把它抱了一路。', 'There are none. All you find is a weather vane, still turning. The cook holds it in his arms all the way back.'),
          memo: 'vane',
        },
        {
          label: tx('掉头就走，那东西可能还在', 'Turn round at once: whatever did it may still be here'),
          result: tx('你走对了。但花种一直没人敢动，在货舱里放了很多年。', 'You were right to go. But no one dares touch the seeds, and they stay in the hold for years.'),
          memo: 'seeds',
        },
      ],
      fact: tx('义军刚在斯卡里夫偷到死星图纸，死星就毁了奥德朗，二十亿人丧生。不久它也被炸掉。', 'The rebels had just stolen the Death Star’s plans at Scarif when it destroyed Alderaan and two billion people. Soon after, they blew it up.'),
    },
    {
      title: tx('冰上的运输船', 'Transports on the ice'),
      year: tx('雅文后 3 年', '3 ABY'),
      age: 47,
      scene: 'icebase',
      place: tx('霍斯·回声基地', 'Hoth · Echo Base'),
      text: tx('你在冰星球上帮义军修船，冷得扳手都会粘手。帝国的巨型步行机从雪地那头走来了，地面一下一下地抖。最后一艘运输船的起落架冻住了，上面坐着九十个人。', 'You are fixing ships for the rebels on a planet of ice, so cold that the wrench sticks to your hand. Giant Imperial walkers are coming across the snow, and the ground shakes with every step. The last transport’s landing gear is frozen, and ninety people are aboard.'),
      echoes: [
        { when: ['message'], text: tx('有个伤员说，他是从海上监狱逃出来的。', 'One of the wounded says he broke out of a prison in the sea.') },
        { when: ['vane'], text: tx('厨子把那只风向标钉在了基地门口。', 'The cook has nailed that weather vane to the door of the base.') },
      ],
      options: [
        {
          label: tx('钻到船底，用喷枪把冰化开', 'Crawl underneath and melt the ice with a torch'),
          result: tx('船擦着你的头顶飞起来。你躺在雪里，看见他们越变越小，变成了一颗星。', 'It lifts off just above your head. You lie in the snow and watch it shrink until it is a star.'),
        },
        {
          label: tx('用「瘸腿班萨号」把它顶起来', 'Push it free with the Limping Bantha'),
          result: tx('船头凹进去一大块，后来你一直没舍得修平。它是为九十个人撞的。', 'It leaves a great dent in the bow. You never have the heart to beat it flat. Ninety people are in that dent.'),
          memo: 'dent',
        },
        {
          label: tx('叫人都下来，挤进你的船', 'Get everyone off and into your own ship'),
          result: tx('九十个人站着飞了两天，谁也坐不下。有人起头唱歌，铆钉也跟着唱，走调走得很远。', 'Ninety people fly standing up for two days. Someone starts a song. Rivet joins in, badly out of tune.'),
        },
      ],
      fact: tx('回声基地有三十艘运输船，每艘只有两架战机护送，靠一门离子炮打开缺口。', 'Echo Base had thirty transports, each with only two fighters to guard it, and one ion cannon to clear the way.'),
    },
    {
      title: tx('脱下头盔的人', 'Without the helmet'),
      year: tx('雅文后 4 年', '4 ABY'),
      age: 48,
      scene: 'fireworks',
      place: tx('科洛桑·货运港', 'Coruscant · cargo docks'),
      text: tx('皇帝死了，满天都是烟花，街上的人推倒了雕像。一个十七岁左右的暴风兵脱了盔甲，躲在你的货箱后面发抖。他说他只有编号，不知道该回哪里去。', 'The Emperor is dead. The sky is full of fireworks, and people are pulling down statues. A stormtrooper of about seventeen has taken off his armour and is shaking behind your crates. He has only a number, he says, and doesn’t know where to go.'),
      echoes: [
        { when: ['spoon'], text: tx('你想起了「勺子」，他也有编号。', 'You think of Spoon. He had a number too.') },
        { when: ['backdoor'], text: tx('很多年前，你就在这个港口打开过一扇后门。', 'Many years ago, at this same dock, you once opened a back door.') },
      ],
      options: [
        {
          label: tx('扔给他一件工装：来当学徒', 'Throw him some overalls: you’re my apprentice'),
          result: tx('铆钉给他起名叫基普。他第一天就把引擎装反了，你骂了他，他却笑了。', 'Rivet names him Kip. On his first day he puts the engine in backwards. You scold him, and he smiles.'),
          flag: 'kip',
        },
        {
          label: tx('送他到下一个港口，让他自己走', 'Take him to the next port and let him go'),
          result: tx('一个月后，他又站在舷梯下面，说给自己起了名字，叫基普，问你缺不缺人。', 'A month later he is standing at your ramp again. He has given himself a name, Kip, and asks if you need a hand.'),
          flag: 'kip',
        },
        {
          label: tx('叫他去自首，新政府会讲道理', 'Tell him to turn himself in: the new government will be fair'),
          result: tx('他点点头，走进了烟花底下。你后来打听过几次，他们说，请报编号。', 'He nods and walks off under the fireworks. You ask after him several times. What was his number, they say.'),
          memo: 'number',
        },
      ],
      fact: tx('新共和国后来办了特赦计划，收容旧帝国的人，可里面的人还是用编号称呼。', 'The New Republic later ran an amnesty programme for former Imperials. Inside it, people were still called by numbers.'),
    },
    {
      title: tx('穿盔甲的客人', 'A customer in armour'),
      year: tx('雅文后 9 年', '9 ABY'),
      age: 53,
      scene: 'silverguest',
      place: tx('外环·内瓦罗', 'Outer Rim · Nevarro'),
      text: tx('一位从不摘头盔的客人来修船，付的是帝国旧币，现在买不了几升燃料。他怀里的布包动了动，伸出两只绿色的大耳朵。你的扳手自己飘了起来，朝布包飞过去。', 'A customer who never takes off his helmet needs his ship fixed. He pays in old Imperial credits, which now buy hardly any fuel. The bundle in his arm moves, and out come two big green ears. Your wrench rises by itself and floats towards it.'),
      echoes: [
        { when: ['hid'], text: tx('你见过这种事。很久以前，那个孩子也能让螺母浮起来。', 'You have seen this before. Long ago, that child could make nuts and bolts float too.') },
        { when: ['kip'], text: tx('基普下意识地躲到了门后，他还怕穿盔甲的人。', 'Kip slips behind the door. He is still afraid of people in armour.') },
      ],
      options: [
        {
          label: tx('收下旧币，什么都没看见', 'Take the old coins: you saw nothing'),
          result: tx('你说：「我眼睛不好。」客人停了一下，多付了一倍。小家伙临走还抱着你的扳手。', '“My eyes are bad,” you say. He pauses, and pays double. The little one leaves still hugging your wrench.'),
        },
        {
          label: tx('不收钱，请他捎一箱药去边境', 'Take no money: ask him to carry medicine to the frontier'),
          result: tx('药送到了，箱子上多了几个小小的牙印。你把箱子留着，一直没有洗。', 'The medicine arrives. The box comes back with a few tiny tooth marks. You keep it and never wash it.'),
        },
        {
          label: tx('拧下一个操纵杆球头，送给小家伙', 'Unscrew the knob from a lever and give it to the little one'),
          result: tx('小家伙高兴得耳朵都竖起来了。从此你的船上，有根操纵杆一直是秃的。', 'The ears stand straight up with joy. From then on one lever on your ship is always bald.'),
          memo: 'knob',
        },
      ],
      fact: tx('帝国垮台后，旧币大幅贬值。剧集里，曼达洛人宁可只收一半，也要拿靠得住的钱。', 'After the Empire fell its money lost most of its value. In the series, the Mandalorian takes half his fee just to be paid in something sound.'),
    },
    {
      title: tx('船的坟场', 'A graveyard of ships'),
      year: tx('雅文后 34 年', '34 ABY'),
      age: 78,
      scene: 'graveyard',
      place: tx('贾库·尼马哨站', 'Jakku · Niima Outpost'),
      text: tx('你七十八岁了，来沙漠里找一个停产的阀门。旧战舰像鲸鱼一样半埋在沙里。一个拾荒的女孩背着长棍，听了听你的引擎，张口就说出毛病在哪。她要用阀门换吃的。', 'You are seventy-eight and have come to the desert for a valve no one makes any more. Old warships lie half buried in the sand like whales. A scavenger girl with a staff listens to your engine and tells you at once what is wrong. She will trade the valve for food.'),
      echoes: [
        { when: ['dent'], text: tx('她摸着船头那块凹痕，问是谁撞的。', 'She runs her hand over the dent in the bow and asks who did it.') },
        { when: ['knob'], text: tx('她还问，那根操纵杆怎么是秃的。', 'And why, she asks, is that lever bald?') },
      ],
      options: [
        {
          label: tx('把船上的口粮分她一半', 'Give her half the food on board'),
          result: tx('她抱着吃的，先数了一遍，又在心里除了一遍天数。你假装在看引擎。', 'She holds the food, counts it, and then divides it into days in her head. You pretend to look at the engine.'),
          memo: 'girl',
        },
        {
          label: tx('问她想不想上船干活', 'Ask if she wants a job on the ship'),
          result: tx('她眼睛亮了一下，又看看天：「不行，我在等人。」你把地址写在了她的护臂上。', 'Her eyes light up, and then she looks at the sky. “I can’t. I’m waiting for someone.” You write your address on her arm wrap.'),
          memo: 'girl',
        },
        {
          label: tx('公平交易：一个阀门，两份口粮', 'A fair trade: one valve, two rations'),
          result: tx('她很满意，说哨站老板只肯给四分之一份。你走出很远，又回去多放了一份。', 'She is pleased. The boss at the outpost would only give a quarter. You walk a long way, and then go back and leave one more.'),
        },
      ],
      fact: tx('帝国最后一场大战就在贾库打，残骸留了三十年。女孩叫蕾伊，靠拆零件换口粮。', 'The Empire’s last great battle was fought at Jakku, and the wrecks lay there for thirty years. The girl was Rey, who lived by trading parts for rations.'),
    },
    {
      title: tx('最后的呼叫', 'The last call'),
      year: tx('雅文后 35 年', '35 ABY'),
      age: 79,
      scene: 'lastcall',
      place: tx('外环·一座小船坞', 'Outer Rim · a small dock'),
      text: tx('深夜，每个频道都在响：反抗军撑不住了，谁有船，请来。「瘸腿班萨号」老得一颠就掉螺丝，你的手也抖。铆钉看着你，难得没有说话。', 'Late at night every channel is calling: the Resistance is losing, and anyone with a ship, please come. The Limping Bantha sheds screws at every bump, and your hands shake. Rivet looks at you and, for once, says nothing.'),
      echoes: [
        { when: ['kip'], text: tx('基普也老了些，已经站在门口，手里拿着扳手。', 'Kip, no longer young himself, is already in the doorway with a wrench.') },
        { when: ['girl'], text: tx('听说反抗军里，有个贾库来的女孩。', 'They say there is a girl from Jakku with the Resistance.') },
        { when: ['warned'], text: tx('你想起那年喊哑了嗓子的六个小时。', 'You think of the six hours when you lost your voice.') },
        { when: ['seeds'], text: tx('货舱角落里，还放着那箱花种。', 'In a corner of the hold there is still that crate of flower seeds.') },
        { when: ['number'], text: tx('你还记得那个孩子的编号。', 'You still remember that boy’s number.') },
      ],
      options: [
        {
          label: tx('点火，我们去', 'Start the engine. We’re going'),
          result: tx('引擎咳了三声，着了。铆钉说：「成功率很低。」你说：「系好安全带。」', 'The engine coughs three times and catches. “The odds are poor,” says Rivet. “Fasten your belt,” you say.'),
          flag: 'fly',
        },
        {
          label: tx('把船借给更年轻的手，你留下修别的船', 'Lend the ship to younger hands and stay to fix others'),
          result: tx('你把钥匙放进那只手里，交代了四十分钟：哪颗螺丝不能碰，哪颗要先踢一脚。', 'You put the key in that hand and talk for forty minutes: which screw never to touch, and which one to kick first.'),
          flag: 'lend',
        },
        {
          label: tx('关掉收音机，你已经够老了', 'Switch off the radio: you are old enough'),
          result: tx('屋里静下来。你坐在床边，把鞋脱了，又穿上，又脱了。', 'The room goes quiet. You sit on the edge of the bed and take off your shoes, put them on, and take them off again.'),
        },
      ],
      fact: tx('那天赶到埃克西戈尔的有一万四千艘船，开船的大多是普通人。', 'Fourteen thousand ships came to Exegol that day, most of them flown by ordinary people.'),
    },
  ],
  endings: [
    {
      id: 'passenger',
      title: tx('老乘客', 'An old passenger'),
      scene: 'e-passenger',
      text: tx('你从超空间跳出来，四面八方全是船。频道里很吵，忽然有个苍老的声音问：「瘸腿班萨号？你们的冷却箱，还漏吗？」那是一艘小飞船，舷窗里的人满头白发，举起一根剑柄。这一次，它亮了。', 'You drop out of hyperspace, and there are ships on every side. The channel is noisy. Then an old voice asks, “Limping Bantha? Does your coolant tank still leak?” It is a small ship. In its window someone with white hair holds up a sword hilt. This time it lights.'),
      hint: tx('那一夜你藏过一个人，多年后你们朝同一个方向飞。', 'One night you hid someone. Years later you both fly the same way.'),
      when: (t) => has(t, 'fly') && has(t, 'hid'),
    },
    {
      id: 'fleet',
      title: tx('一万四千分之一', 'One in fourteen thousand'),
      scene: 'e-fleet',
      text: tx('你的船排在最外面，一炮也没有开成，炮早就卖了。你只是在那里，亮着灯。后来有人画那场战斗，画了密密麻麻的光点。铆钉指着最边上一个，说这是我们。你说，好像歪了一点。', 'Your ship is at the very edge and never fires a shot; you sold the gun years ago. You are just there, with your lights on. Later someone paints the battle, with thousands of points of light. Rivet points to the outermost one. That’s us, it says. It looks a bit crooked, you say.'),
      hint: tx('没有人叫得出你的名字，但你在那里。', 'No one there knew your name, but you were there.'),
      when: (t) => has(t, 'fly'),
    },
    {
      id: 'kip',
      title: tx('没有编号的人', 'No longer a number'),
      scene: 'e-kip',
      text: tx('基普把船开走了，临走还是把安全带系反了。三天后，「瘸腿班萨号」冒着烟回来，少了半边翅膀。他跳下来说：「他们点名，问我是谁。」你问，你怎么说的？他说：「基普，机修工，托雅的船。」', 'Kip takes the ship, with his belt on backwards as ever. Three days later the Limping Bantha comes home smoking, with half a wing gone. He jumps down. “They called the roll and asked who I was.” And what did you say? “Kip. Mechanic. Toya’s ship.”'),
      hint: tx('烟花那晚，你给过一个人一件工装，后来又给了他一把钥匙。', 'On the night of the fireworks you gave someone a new start, and later a key.'),
      when: (t) => has(t, 'lend') && has(t, 'kip'),
    },
    {
      id: 'dock',
      title: tx('排队的船', 'Ships in a queue'),
      scene: 'e-dock',
      text: tx('那一夜，你的船坞外排起了长队：渔船、运奶船、婚礼用的花船，都说要去。你一艘一艘地修，修到天亮。后来回来的那些，都绕路从你门口飞过，闪两下灯。你数过，少了四艘。', 'That night there is a queue outside your dock: fishing boats, a milk tanker, a wedding boat with flowers on it. All of them want to go. You fix one after another until dawn. Those that return go out of their way to pass your door and blink their lights twice. You count them. Four are missing.'),
      hint: tx('你没有去，但很多船是从你手里飞出去的。', 'You didn’t go, but many ships left from your hands.'),
      when: (t) => has(t, 'lend'),
    },
    {
      id: 'radio',
      title: tx('收音机', 'The radio'),
      scene: 'e-radio',
      text: tx('铆钉半夜又把收音机打开了，声音调得很小。你没有骂它。你们俩坐在黑暗里，听一万多个陌生人报自己的船名，一直报到天亮。最后，铆钉凑过去，轻轻报了一句：「瘸腿班萨号，在听。」', 'In the night Rivet turns the radio on again, very low. You don’t scold it. The two of you sit in the dark and listen to thousands of strangers giving the names of their ships, until morning. At the end Rivet leans over and says softly, “Limping Bantha. Listening.”'),
      hint: tx('你没有飞，可也没有真的睡着。', 'You didn’t fly, but you didn’t really sleep either.'),
      when: () => true,
    },
  ],
};
