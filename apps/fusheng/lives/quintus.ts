import { tx } from '../../../shared/i18n';
import type { Life, Tally } from '../types';

// Hidden leanings: ren = care for ordinary people, wei = standing in the state.
const has = (t: Tally, flag: string) => t.flags.includes(flag);
const ren = (t: Tally) => t.stats.ren ?? 0;
const wei = (t: Tally) => t.stats.wei ?? 0;

/** 昆图斯, an invented senator's second son: Pompey's guard, overseer of the Senate's clerks, builder of aqueducts. */
export const quintus: Life = {
  id: 'quintus',
  name: tx('昆图斯·维比乌斯', 'Quintus Vibius'),
  role: tx('罗马元老的次子', 'A Roman senator’s second son'),
  era: tx('古罗马 · 公元前 52—前 11 年', 'Ancient Rome · 52–11 BC'),
  intro: tx('你十八岁，父亲是元老，家业将来归哥哥。次子要自己找出路，你进了军队，被选去给庞培当护卫。', 'You are eighteen. Your father is a senator, and the estate will go to your brother. A second son must find his own way. You join the army and are chosen as a guard for Pompey.'),
  theme: 'rome',
  cover: 'virgo',
  factLabel: tx('史实', 'History'),
  note: tx('昆图斯和他的家人是虚构的，他经历的战争、公敌名单和水渠工程都有古书记载。', 'Quintus and his family are invented. The wars, the lists of the condemned and the aqueducts are recorded by ancient writers.'),
  questions: [
    {
      title: tx('广场上的士兵', 'Soldiers in the Forum'),
      year: tx('公元前 52 年', '52 BC'),
      age: 18,
      scene: 'forum',
      place: tx('罗马', 'Rome'),
      text: tx('政客克洛狄乌斯被杀，暴民把元老院会堂烧了。庞培派兵守住广场，好让法庭开审。人群朝你们扔石头。', 'The politician Clodius has been killed, and a mob burned down the Senate house. Pompey sends troops to hold the Forum so that the court can sit. The crowd throws stones at you.'),
      options: [
        {
          label: tx('举起盾牌，站着不动', 'Raise your shield and stand still'),
          result: tx('一块石头砸弯了你的盾。庞培路过时看了一眼，问了你的名字。', 'A stone dents your shield. Pompey glances at it as he passes, and asks your name.'),
          effects: { wei: 2 },
          memo: 'asked',
        },
        {
          label: tx('放下剑，劝前排的人回家', 'Lower your sword and talk the front row home'),
          result: tx('一个面包师认出你是谁家的儿子，骂了两句，真的回家了。', 'A baker recognises whose son you are, swears at you a little, and really does go home.'),
          effects: { ren: 2 },
        },
        {
          label: tx('冲上去抓带头的人', 'Charge in and seize the leader'),
          result: tx('你抓到一个十五岁的孩子。他吓得直哭，你后来放了他。', 'You catch a boy of fifteen, crying with fear. Later you let him go.'),
          effects: { wei: 1, ren: 1 },
        },
      ],
      fact: tx('克洛狄乌斯的支持者在会堂里火化他，把会堂也烧了。庞培随后出任唯一的执政官。', 'Clodius’s followers cremated him in the Senate house and burned it down with him. Pompey then became sole consul.'),
    },
    {
      title: tx('兄弟两边', 'Two brothers, two sides'),
      year: tx('公元前 49 年 1 月', 'January, 49 BC'),
      age: 21,
      scene: 'rubicon',
      place: tx('罗马', 'Rome'),
      text: tx('凯撒带兵渡过卢比孔河，正朝罗马来。庞培决定撤离。哥哥却悄悄告诉你，他要留下来投靠凯撒。', 'Caesar has crossed the Rubicon with his army and is marching on Rome. Pompey decides to leave. But your brother tells you in secret that he will stay and join Caesar.'),
      options: [
        {
          label: tx('跟庞培走，替哥哥保密', 'Go with Pompey and keep your brother’s secret'),
          result: tx('你们在门口抱了一下，谁也没说保重。父亲装作睡着了。', 'You embrace at the door. Neither says “take care”. Your father pretends to be asleep.'),
          effects: { ren: 1 },
          flag: 'brother',
        },
        {
          label: tx('跟庞培走，把哥哥的打算报上去', 'Go with Pompey and report your brother'),
          result: tx('军官记下了哥哥的名字。你一路都在想，那张纸后来去了哪里。', 'An officer writes down your brother’s name. All along the road you wonder where that sheet of paper went.'),
          effects: { wei: 2, ren: -1 },
          memo: 'reported',
        },
        {
          label: tx('劝父亲一起走', 'Persuade your father to come too'),
          result: tx('父亲只带了祖先的面具。马车太挤，你抱着曾祖父的脸坐了一夜。', 'Your father takes only the masks of his ancestors. The carriage is full, and you sit all night with your great-grandfather’s face in your arms.'),
          effects: { ren: 1 },
          memo: 'masks',
        },
      ],
      fact: tx('庞培一方走得太急，连国库里的钱都没有带走，后来被凯撒取用。', 'Pompey’s side left in such haste that they forgot the money in the treasury. Caesar used it later.'),
    },
    {
      title: tx('败阵', 'Defeat'),
      year: tx('公元前 48 年 8 月', 'August, 48 BC'),
      age: 22,
      scene: 'pharsalus',
      place: tx('希腊·法萨卢斯', 'Greece · Pharsalus'),
      text: tx('庞培人多，却输了。他回到帐篷里坐着，一句话也不说。凯撒的士兵已经翻过营墙，营里还有很多伤兵。', 'Pompey had more men, and lost. He sits in his tent and doesn’t say a word. Caesar’s soldiers are already over the wall, and the camp is full of wounded.'),
      options: [
        {
          label: tx('给他换下将军袍，扶他上马', 'Take off his general’s cloak, help him mount'),
          result: tx('他骑出后门时，像个普通的老人。你跟在后面，没有回头。', 'Riding out of the back gate he looks like any old man. You follow, and don’t look back.'),
          effects: { wei: 1 },
          flag: 'loyal',
        },
        {
          label: tx('先带几个伤兵出营，再追上去', 'Bring some wounded out first, then catch up'),
          result: tx('你背出来一个，扶出来两个。第三天，你才在海边追上庞培。', 'You carry one out and support two more. Only on the third day, by the sea, do you catch up with Pompey.'),
          effects: { ren: 3 },
        },
        {
          label: tx('烧掉营里的信件，再走', 'Burn the letters in camp, then go'),
          result: tx('你烧了半箱，还是落下一箱。听说凯撒一封没看，也全烧了。', 'You burn half a chest, and a whole one is left behind. They say Caesar burned it all without reading a single letter.'),
          effects: { ren: 1 },
          flag: 'record',
        },
      ],
      fact: tx('庞培脱下将军的装束，骑马逃走。凯撒进营时，看到帐篷里已经摆好了庆功宴。', 'Pompey took off his general’s dress and fled on horseback. When Caesar entered the camp he found the tents already laid out for a victory feast.'),
    },
    {
      title: tx('埃及的小船', 'A small boat in Egypt'),
      year: tx('公元前 48 年 9 月', 'September, 48 BC'),
      age: 22,
      scene: 'pelusium',
      place: tx('埃及·培琉喜阿姆', 'Egypt · Pelusium'),
      text: tx('埃及派来一条小船，接庞培上岸，船小得不像迎接贵客。没过多久，他就在你们眼前被杀了。大船急着起锚。', 'Egypt sends a small boat to bring Pompey ashore, too small to welcome a great guest. Before long he is killed before your eyes. The ship hurries to raise anchor.'),
      echoes: [
        { when: ['asked'], text: tx('你还记得在广场上，他问过你的名字。', 'You still remember how he asked your name in the Forum.') },
      ],
      options: [
        {
          label: tx('跳下水，游过去收他的遗体', 'Jump in and swim ashore for his body'),
          result: tx('岸上只有他的仆人腓力和一个老兵。你们拆了条破渔船，烧到半夜。', 'On the beach are only his servant Philip and one old soldier. You break up a wrecked fishing boat and keep the fire going until midnight.'),
          effects: { ren: 2 },
          flag: 'loyal',
          memo: 'pyre',
        },
        {
          label: tx('护住他的妻子，马上开船', 'Shield his wife and set sail at once'),
          result: tx('科涅莉亚的哭声，岸上都听得见。风很大，救了你们一船人。', 'Cornelia’s cry can be heard on shore. The wind is strong, and it saves everyone aboard.'),
          effects: { ren: 1, wei: 1 },
        },
        {
          label: tx('记下时间和在场人的名字', 'Write down the hour and who was there'),
          result: tx('你的手一直在抖，字却没有写错。这张纸，你留了一辈子。', 'Your hand shakes, but every letter is right. You keep that sheet all your life.'),
          flag: 'record',
        },
      ],
      fact: tx('仆人腓力用海水洗净庞培的遗体，拆旧渔船火化。一位老兵赶来帮忙。', 'His servant Philip washed Pompey’s body in sea water and burned it with wood from an old fishing boat. An old soldier came to help.'),
    },
    {
      title: tx('不存在的决议', 'A decree that never was'),
      year: tx('公元前 46 年', '46 BC'),
      age: 24,
      scene: 'scribes',
      place: tx('罗马', 'Rome'),
      text: tx('凯撒赦免了你，让你监管元老院的书记员。今天送来一份决议，上面写着西塞罗在场作证。可那天，他根本没有来。', 'Caesar has pardoned you and put you in charge of the Senate’s clerks. Today a decree arrives, witnessed, it says, by Cicero. But Cicero wasn’t there at all that day.'),
      echoes: [
        { when: ['pyre'], text: tx('他知道你给庞培收过遗体，一个字也没有提。', 'He knows you gave Pompey his funeral, and hasn’t said a word about it.') },
        { when: ['masks'], text: tx('父亲把祖先的面具，又挂回了墙上。', 'Your father has hung the ancestors’ masks back on the wall.') },
      ],
      options: [
        {
          label: tx('照抄归档', 'Copy it and file it'),
          result: tx('决议很快寄往东方。几个你没听过的国王，写信来谢西塞罗。', 'The decree is soon on its way east. Several kings you have never heard of write to thank Cicero.'),
          effects: { wei: 2 },
          memo: 'copied',
        },
        {
          label: tx('归档，自己另记一份真的', 'File it, and keep a true record for yourself'),
          result: tx('你买了一只带锁的箱子。书记员们看见了，都没有问。', 'You buy a chest with a lock. The clerks see it, and no one asks.'),
          effects: { ren: 1 },
          flag: 'record',
        },
        {
          label: tx('悄悄派人告诉西塞罗', 'Quietly let Cicero know'),
          result: tx('他回信说，自己竟然这么有用，真是没想到。字写得很用力。', 'He writes back that he had no idea he was so useful. He pressed hard with the pen.'),
          effects: { ren: 2, wei: -1 },
          memo: 'cicero',
        },
      ],
      fact: tx('西塞罗在信里抱怨过：决议随便署上他的名字，还有陌生的国王为此感谢他。', 'Cicero complained of this in his letters: his name was put to decrees at will, and unknown kings thanked him for them.'),
    },
    {
      title: tx('三月十五日', 'The Ides of March'),
      year: tx('公元前 44 年 3 月', 'March, 44 BC'),
      age: 26,
      scene: 'ides',
      place: tx('罗马·庞培议事厅', 'Rome · Pompey’s hall'),
      text: tx('元老院在庞培建的大厅开会。凯撒进门时，手里捏着一张别人塞给他的字条，还没看。你带着书记员站在柱子旁。', 'The Senate meets in the hall Pompey built. Caesar comes in holding a note someone pressed into his hand, still unread. You stand by a column with the clerks.'),
      echoes: [
        { when: ['loyal'], text: tx('庞培的像就立在厅里，你不敢多看。', 'Pompey’s statue stands in the hall. You don’t dare look at it for long.') },
      ],
      options: [
        {
          label: tx('提醒他先看字条', 'Remind him to read the note first'),
          result: tx('你刚迈出一步，元老们已经围了上去。后来，那张字条就落在你脚边。', 'You take one step, and the senators have already closed round him. Later the note is lying at your feet.'),
          effects: { ren: 1 },
        },
        {
          label: tx('让书记员们先出去', 'Send the clerks out first'),
          result: tx('你说不清为什么，只觉得今天太安静。喊声响起时，他们已经到了街上。', 'You can’t say why, only that it is too quiet today. When the shouting starts, they are already in the street.'),
          effects: { ren: 2 },
          memo: 'clerks',
        },
        {
          label: tx('照常摆好蜡板，准备记录', 'Lay out the tablets as usual and take notes'),
          result: tx('那天的记录只有半行。你留着那块蜡板，上面有一滴没擦掉的东西。', 'That day’s record is half a line long. You keep the wax tablet. There is a drop on it that no one wiped off.'),
          flag: 'record',
        },
      ],
      fact: tx('凯撒倒在庞培的雕像脚下。古书说，字条上写着刺杀的计划，他始终没有来得及看。', 'Caesar fell at the foot of Pompey’s statue. Ancient writers say the note described the plot, and that he never had time to read it.'),
    },
    {
      title: tx('白板上的名单', 'Names on a white board'),
      year: tx('公元前 43 年', '43 BC'),
      age: 27,
      scene: 'proscription',
      place: tx('罗马', 'Rome'),
      text: tx('新掌权的三巨头要公布公敌名单：谁上了榜，谁都可以杀他领赏。你的书记员负责抄写，你看到了父亲朋友的名字。', 'The three new masters are publishing a list: anyone may kill the people named on it and claim a reward. Your clerks have to copy it out. You see the name of a friend of your father’s.'),
      echoes: [
        { when: ['cicero'], text: tx('西塞罗也在上面。他的回信，还在你抽屉里。', 'Cicero is on it too. His letter is still in your drawer.') },
        { when: ['copied'], text: tx('西塞罗也在上面。你抄过他的假署名。', 'Cicero is on it too. You once copied his false signature.') },
        { when: ['clerks'], not: ['cicero'], text: tx('三月那天你先送出门的书记员，正握着笔。', 'The clerk you sent outside that day in March is holding the pen.') },
      ],
      options: [
        {
          label: tx('拖到天亮再张贴，先去报信', 'Hold it until dawn, and warn him first'),
          result: tx('那家人从后门走了，只来得及带上一只猫。名单晚贴了两个时辰。', 'The family leaves by the back door, with time to take nothing but the cat. The list goes up a few hours late.'),
          effects: { ren: 3, wei: -1 },
        },
        {
          label: tx('照抄，一个字也不改', 'Copy it, and change nothing'),
          result: tx('抄到第一百三十个，书记员问你能不能歇一会儿。你说不能。', 'At the hundred and thirtieth name a clerk asks if he can rest for a moment. You say no.'),
          effects: { wei: 2, ren: -2 },
          memo: 'list',
        },
        {
          label: tx('在名单上故意写错他的名字', 'Misspell his name on purpose'),
          result: tx('士兵拿着错名字找了三天。等改过来，那人已经到了西西里。', 'Soldiers search for three days with the wrong name. By the time it is corrected, the man is in Sicily.'),
          effects: { ren: 2 },
          flag: 'record',
        },
      ],
      fact: tx('据阿庇安记载，约三百名元老和两千名骑士上了名单，西塞罗也因此被杀。', 'According to Appian about three hundred senators and two thousand knights were on the list. Cicero died because of it.'),
    },
    {
      title: tx('阿格里帕要人', 'Agrippa is hiring'),
      year: tx('公元前 33 年', '33 BC'),
      age: 37,
      scene: 'agrippa',
      place: tx('罗马', 'Rome'),
      text: tx('屋大维的得力助手阿格里帕要重修全城供水，到处找会管账、会管人的人。朋友们说，元老家的儿子不该去钻水沟。', 'Agrippa, Octavian’s right-hand man, is rebuilding the city’s water supply and needs people who can handle accounts and men. Friends say a senator’s son shouldn’t crawl around in drains.'),
      echoes: [
        { when: ['list'], text: tx('抄完那份名单以后，你一直想换件事做。', 'Ever since you copied that list you have wanted other work.') },
      ],
      options: [
        {
          label: tx('当天就去报到', 'Report to him the same day'),
          result: tx('第一天，他带你坐船看了一遍下水道。你的鞋再也没有洗干净过。', 'On the first day he takes you by boat through the sewers. Your shoes are never clean again.'),
          effects: { ren: 1, wei: 1 },
        },
        {
          label: tx('先要一个体面的头衔', 'Ask for a respectable title first'),
          result: tx('他给了你头衔，也给了你一把铲子，说两样都用得上。', 'He gives you the title and a shovel, and says you’ll need both.'),
          effects: { wei: 3 },
        },
        {
          label: tx('带上几个老书记员一起去', 'Bring a few old clerks along'),
          result: tx('他们把每根水管都编了号。阿格里帕说，这是他见过最好看的账本。', 'They give every pipe a number. Agrippa says he has never seen finer accounts.'),
          effects: { ren: 1 },
          flag: 'record',
          memo: 'numbers',
        },
      ],
      fact: tx('这一年，阿格里帕修了尤利娅水道，还建了几百处公共水池，并乘船巡查下水道。', 'That year Agrippa built the Aqua Julia and hundreds of public basins, and inspected the sewers by boat.'),
    },
    {
      title: tx('少女水道', 'The Virgin’s water'),
      year: tx('公元前 20 年', '20 BC'),
      age: 50,
      scene: 'virgo',
      place: tx('罗马城外', 'Outside Rome'),
      text: tx('新水渠几乎全在地下。前面是一位元老的别墅，他愿出重金，请你绕开他的花园。绕路就要多挖一整个冬天。', 'The new aqueduct runs almost entirely underground. Ahead lies a senator’s villa, and he offers a great deal of money if you go round his garden. That would mean another whole winter of digging.'),
      options: [
        {
          label: tx('不绕，从花园底下挖过去', 'No detour: dig under the garden'),
          result: tx('他的玫瑰死了一排。水通的那天，他也派仆人来接了两桶。', 'One row of his roses dies. On the day the water runs, he sends a servant for two buckets too.'),
          effects: { ren: 1 },
        },
        {
          label: tx('收下钱，绕过去', 'Take the money and go round'),
          result: tx('工人们在冻土里多挖了三个月。你给自己的书房换了新地板。', 'The workers dig three more months in frozen ground. You have a new floor laid in your study.'),
          effects: { wei: 2, ren: -2 },
          memo: 'floor',
        },
        {
          label: tx('绕过去，钱全发给工人', 'Go round, and give the workers all the money'),
          result: tx('那年冬天，工地上顿顿有肉。你在账上写：花园一座，猪四十头。', 'That winter there is meat at every meal on the site. In the accounts you write: one garden, forty pigs.'),
          effects: { ren: 3 },
        },
      ],
      fact: tx('少女水道前 19 年通水，大部分在地下。传说是一个女孩给口渴的士兵指出了泉眼。', 'The Aqua Virgo opened in 19 BC, mostly underground. Legend says a girl showed the spring to thirsty soldiers.'),
    },
    {
      title: tx('偷水的人', 'Water thieves'),
      year: tx('公元前 11 年', '11 BC'),
      age: 59,
      scene: 'pipes',
      place: tx('罗马', 'Rome'),
      text: tx('阿格里帕死了，奥古斯都设了专门的水务官。你查出街面下有一根私接的铅管，通往穷人住的高楼，也通往你哥哥家。', 'Agrippa is dead, and Augustus has created an office for the water supply. Under a street you find a secret lead pipe. It leads to a tall block where poor people live, and to your brother’s house.'),
      echoes: [
        { when: ['brother'], text: tx('当年，你替他保守过秘密。', 'Once, you kept a secret for him.') },
        { when: ['reported'], text: tx('当年，你把他的名字报了上去。', 'Long ago, you reported his name.') },
        { when: ['floor'], text: tx('你低头，看了看自己书房的新地板。', 'You look down at the fine floor of your own study.') },
        { when: ['numbers'], text: tx('老书记员给每根水管编过号，这一根没有。', 'Your old clerks numbered every pipe. This one has no number.') },
      ],
      options: [
        {
          label: tx('全部拆掉，一视同仁', 'Tear it all out, the same for everyone'),
          result: tx('哥哥半年没和你说话。高楼里的人骂你，也去水池边排队了。', 'Your brother doesn’t speak to you for half a year. The people in the block curse you, and queue at the basin like everyone else.'),
          effects: { wei: 2 },
        },
        {
          label: tx('拆掉哥哥的，给高楼旁修个水池', 'Cut off your brother, build a basin by the block'),
          result: tx('水池很小，边上刻了一只青蛙。第二天，青蛙的头就被孩子们摸亮了。', 'The basin is small, with a frog carved on the edge. The very next day children’s hands have rubbed the frog’s head shiny.'),
          effects: { ren: 3 },
          flag: 'basin',
        },
        {
          label: tx('只当没看见', 'Pretend you didn’t see it'),
          result: tx('你在账本上空了一行。那是你这辈子唯一的一行空白。', 'You leave one line empty in the accounts. It is the only empty line of your life.'),
          effects: { wei: -1 },
        },
      ],
      fact: tx('罗马的管水人常在路面下偷接水管卖钱。后来的水务官靠挖出的铅管估算被偷的水量。', 'Rome’s water men often tapped pipes under the street and sold the water. A later water commissioner judged the theft by the lead pipes dug up.'),
    },
  ],
  endings: [
    {
      id: 'chest',
      title: tx('带锁的箱子', 'The locked chest'),
      scene: 'e-chest',
      text: tx('你死后，家人打开那只箱子，里面全是你悄悄记下的事：谁在场，谁不在场，什么时辰，风往哪边吹。他们读了一夜，天亮时又锁上了。箱子一直传了下去。', 'After your death your family opens the chest. In it is everything you noted in secret: who was there, who wasn’t, at what hour, and which way the wind blew. They read all night and lock it again at dawn. The chest stays in the family.'),
      hint: tx('官方怎么写是一回事，你自己另记一份。', 'What is written officially is one thing. You keep your own record.'),
      when: (t) => t.flags.filter((f) => f === 'record').length >= 3,
    },
    {
      id: 'fountain',
      title: tx('街角的水池', 'The basin on the corner'),
      scene: 'e-fountain',
      text: tx('没有哪座碑上刻着你的名字。可是高楼里的女人每天来打水，孩子们在池边打架又和好。你常坐在旁边听水声，有人嫌你挡路，请你往旁边挪一挪。', 'Your name is on no monument. But the women of the tall block come for water every day, and children fight and make up beside the basin. You often sit there listening to the water. Someone says you are in the way, and could you move over a little.'),
      hint: tx('让住得最高、最穷的人也喝上水。', 'Bring water even to those who live highest and are poorest.'),
      when: (t) => has(t, 'basin') && ren(t) >= 7,
    },
    {
      id: 'ashes',
      title: tx('沙滩上的灰', 'Ashes on the beach'),
      scene: 'e-ashes',
      text: tx('每年九月二十八日，你都在桌上多摆一只杯子。孙子问那是给谁的，你说，给一位坐过小船的老人。有一年他长大了，自己去把杯子摆好，没有再问。', 'Every year on the twenty-eighth of September you put one more cup on the table. Your grandson asks who it is for. For an old man in a small boat, you say. One year, when he has grown up, he puts the cup out himself and asks no more.'),
      hint: tx('他赢的时候你跟着，输的时候你也没有走。', 'You followed him when he won, and did not leave when he lost.'),
      when: (t) => has(t, 'loyal') && ren(t) >= 3,
    },
    {
      id: 'marble',
      title: tx('大理石上的一行字', 'A line on marble'),
      scene: 'e-marble',
      text: tx('你进了元老院，坐在父亲当年的位子附近。水渠的拱门上刻着皇帝的名字，下面有一行小字，是你的。字太高了，要站得很远才看得清，走近反而看不见。', 'You enter the Senate and sit near your father’s old place. The arch of the aqueduct bears the emperor’s name, and below it is a small line with yours. It is so high that you have to stand far away to read it. Close up, you can’t see it at all.'),
      hint: tx('头衔、功劳和体面，你一样也没有落下。', 'Titles, honours and respect: you missed none of them.'),
      when: (t) => wei(t) >= 6,
    },
    {
      id: 'brothers',
      title: tx('两兄弟的晚年', 'Two old brothers'),
      scene: 'e-brothers',
      text: tx('你和哥哥都老了，常在他家院子里下棋。他跟过凯撒，你跟过庞培，如今谁也说不清当年是谁赢了。水从你修的渠里流进院子，他总说，这水有点甜。', 'You and your brother are both old and often play a board game in his courtyard. He followed Caesar, you followed Pompey, and now no one can say who won. The water in the courtyard comes from the channel you built. He always says it tastes a little sweet.'),
      echoes: [
        { when: ['reported'], text: tx('那张写过他名字的纸，他一次也没有问起。', 'He has never once asked about the paper with his name on it.') },
      ],
      hint: tx('不算太好，也不算太坏，活到了最后。', 'Not too good, not too bad, and alive to the end.'),
      when: () => true,
    },
  ],
};
