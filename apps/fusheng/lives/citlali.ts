import { tx } from '../../../shared/i18n';
import type { Life, Tally } from '../types';

// Hidden leanings: ji = keeps hold of what was, ren = care for the people around her.
const has = (t: Tally, flag: string) => t.flags.includes(flag);
const ji = (t: Tally) => t.stats.ji ?? 0;
const ren = (t: Tally) => t.stats.ren ?? 0;

/** 希特拉莉, an invented seller of colours in the market of Tlatelolco, 1519-1577. */
export const citlali: Life = {
  id: 'citlali',
  name: tx('希特拉莉', 'Citlali'),
  role: tx('阿兹特克市场的颜料贩', 'A seller of colours in an Aztec market'),
  era: tx('墨西哥 · 1519—1577 年', 'Mexico · 1519–1577'),
  intro: tx('你十六岁，跟母亲在特拉特洛尔科的大市场卖颜料：虫子磨的红，黏土调的蓝。这座城建在湖上，市场每天有几万人来。', 'You are sixteen and sell colours with your mother in the great market of Tlatelolco: red ground from insects, blue mixed from clay. The city stands in a lake, and tens of thousands come to the market every day.'),
  theme: 'mexica',
  cover: 'beans',
  factLabel: tx('史实', 'History'),
  note: tx('希特拉莉和她身边的人是虚构的，战争、瘟疫和那部大书都是真的。', 'Citlali and the people around her are invented. The war, the epidemics and the great book were real.'),
  questions: [
    {
      title: tx('一颗假豆子', 'A false bean'),
      year: tx('1519 年夏', 'Summer 1519'),
      age: 16,
      scene: 'beans',
      text: tx('可可豆就是零钱。有个男人买了一包红颜料，付的豆子里有一颗特别轻：壳是真的，里面塞的是面团。他低着头，不敢看你。', 'Cacao beans are small change. A man buys a packet of red, and one of his beans is far too light: the shell is real, the inside is dough. He looks at the ground.'),
      options: [
        {
          label: tx('叫市场法官来', 'Call the market judges'),
          result: tx('法官把他的豆子一颗颗剥开。他被带走时，回头看了你一眼。', 'The judges peel his beans one by one. As he is led away, he looks back at you.'),
          effects: { ren: -1, ji: 1 },
        },
        {
          label: tx('剥开给他看，让他换一颗', 'Peel it in front of him and ask for another'),
          result: tx('他脸红了，换了一颗真的。后来他每次来，都先把豆子捏给你听。', 'He blushes and gives you a real one. Whenever he comes back, he first squeezes each bean so you can hear it.'),
          effects: { ren: 2 },
          memo: 'bean',
        },
        {
          label: tx('不作声，把它找给下一个人', 'Say nothing and pass it on as change'),
          result: tx('傍晚数钱时，你又摸到一颗特别轻的豆子。它转了一圈，回来了。', 'Counting your money that evening, you feel a bean that is far too light. It has gone round the market and come back.'),
        },
      ],
      fact: tx('古书里真的记着这种骗术：在可可壳里塞苋菜面团，或拿鳄梨核冒充。', 'This trick is on record: cacao shells filled with amaranth dough, or bits of avocado stone passed off as beans.'),
    },
    {
      title: tx('湖上来的人', 'Strangers across the lake'),
      year: tx('1519 年 11 月', 'November 1519'),
      age: 16,
      scene: 'strangers',
      text: tx('几百个陌生人沿着湖堤进了城，胡子很长，骑着像鹿的大动物。国王请他们住下。今天，有几个走到你的摊子前，指着那罐红色。', 'Hundreds of strangers have come into the city along the causeway, with long beards, on animals like huge deer. The king lets them stay. Today a few stop at your stall and point at the jar of red.'),
      options: [
        {
          label: tx('照常卖，照常收钱', 'Sell as always, charge as always'),
          result: tx('他没有可可豆，给了你一颗绿玻璃珠。母亲对着太阳看了很久。', 'He has no cacao, and gives you a green glass bead. Your mother holds it up to the sun for a long time.'),
          effects: { ren: 1 },
        },
        {
          label: tx('趁他挑颜色，画下他的样子', 'Draw him while he is choosing'),
          result: tx('你画在一小片树皮纸上：帽子是铁的，胡子是红的。他看见了，笑得很大声。', 'You draw on a scrap of bark paper: the hat is iron, the beard is red. He sees it and laughs very loudly.'),
          effects: { ji: 2 },
          memo: 'drawing',
        },
        {
          label: tx('盖上罐子，说不卖', 'Cover the jar and say it’s not for sale'),
          result: tx('他耸耸肩，走了。旁边卖羽毛的人小声说：「他们什么都要问价。」', 'He shrugs and leaves. The feather seller next to you whispers, “They ask the price of everything.”'),
        },
      ],
      fact: tx('随军的迪亚斯写道，去过罗马和君士坦丁堡的同伴，都没见过这么大、这么整齐的市场。', 'The soldier Díaz wrote that comrades who had been to Rome and Constantinople had never seen a market so large and orderly.'),
    },
    {
      title: tx('跳舞的日子', 'The day of the dance'),
      year: tx('1520 年 5 月', 'May 1520'),
      age: 17,
      scene: 'toxcatl',
      text: tx('节日里，贵族们在神庙院子里跳舞，你来送画脸的颜料。鼓声正响，西班牙人忽然堵住了门，拔出了剑。你就在院墙边上。', 'For the festival the nobles dance in the temple yard, and you bring the face paint. The drums are at their loudest when Spaniards block the gates and draw their swords. You are close to the wall.'),
      options: [
        {
          label: tx('抱起鼓手的孩子，翻墙出去', 'Grab the drummer’s child and climb the wall'),
          result: tx('孩子五岁，手里还攥着鼓槌。你跑过三座桥，才敢把他放下来。', 'The child is five and still holds a drumstick. You run over three bridges before you dare put him down.'),
          effects: { ren: 3 },
          memo: 'boy',
        },
        {
          label: tx('翻出去，沿街大喊', 'Climb out and shout along the streets'),
          result: tx('你喊得嗓子出了血。整座城都跑了出来，拿着能拿的一切。', 'You shout until your throat bleeds. The whole city comes running with whatever it can carry.'),
          effects: { ren: 1, ji: 1 },
        },
        {
          label: tx('伏在墙头，记住他们的脸', 'Lie on the wall and remember their faces'),
          result: tx('你没有闭眼。很多年后，你还能说出哪一个站在哪一扇门前。', 'You don’t close your eyes. Many years later you can still say which man stood at which gate.'),
          effects: { ji: 3 },
          memo: 'faces',
        },
      ],
      fact: tx('科尔特斯外出时，副手阿尔瓦拉多下令屠杀了托什卡特尔节上的舞者，全城随即起义。', 'With Cortés away, his deputy Alvarado had the dancers of the Toxcatl festival massacred. The whole city rose.'),
    },
    {
      title: tx('没有人做饭的城', 'A city where no one cooks'),
      year: tx('1520 年秋', 'Autumn 1520'),
      age: 17,
      scene: 'pox',
      text: tx('西班牙人被赶走了，却留下一种没人见过的病。人们身上长满痘，动一下都疼。母亲也病了。整条街没有炊烟，因为没有人站得起来。', 'The Spaniards have been driven out, but they leave behind a sickness no one has seen before. People are covered in sores and it hurts them to move. Your mother is ill too. There is no smoke in the whole street, for no one can stand up.'),
      options: [
        {
          label: tx('煮一大锅粥，挨家去送', 'Cook a big pot of gruel and go door to door'),
          result: tx('第九天，你自己也倒下了。你活了过来，脸上多了十几个坑。母亲也活了。', 'On the ninth day you fall ill yourself. You live, with a dozen pits in your face. Your mother lives too.'),
          effects: { ren: 3 },
          memo: 'scar',
        },
        {
          label: tx('只守着母亲，一步不离', 'Stay with your mother and never leave her'),
          result: tx('她退了烧，第一句话是问摊子谁在看。隔壁那家，再也没有声音。', 'When the fever drops, the first thing she asks is who is minding the stall. From next door there is never another sound.'),
          effects: { ren: 1 },
        },
        {
          label: tx('划船去湖上，躲过这阵子', 'Take a boat onto the lake until it is over'),
          result: tx('两个月后你回来，母亲还活着，坐在门口。她的眼睛看不见了。', 'After two months you come back. Your mother is alive, sitting by the door. Her eyes can no longer see.'),
          effects: { ren: -2 },
          memo: 'blind',
        },
      ],
      fact: tx('天花流行了约六十天。书里说，很多人是饿死的，因为没有人能照顾别人。', 'Smallpox raged for about sixty days. The old account says many starved, because no one could care for anyone else.'),
    },
    {
      title: tx('咸的水', 'Salt water'),
      year: tx('1521 年 7 月', 'July 1521'),
      age: 18,
      scene: 'siege',
      text: tx('西班牙人和他们的盟军围了城，切断了引水渠。湖水是咸的，树皮和皮带都有人煮来吃。仗已经打到市场里，你的摊位成了街垒。', 'The Spaniards and their allies have surrounded the city and cut the aqueduct. The lake is salty, and people boil bark and leather straps. The fighting has reached the market, and your stall is part of a barricade.'),
      echoes: [{ when: ['bean'], text: tx('当年那个用假豆子的人告诉你，东边还有口淡水井。', 'The man with the false bean tells you there is still a sweet well to the east.') }],
      options: [
        {
          label: tx('夜里去找淡水，分给邻居', 'Look for sweet water at night and share it'),
          result: tx('一只陶罐，十一个人，每人一口。最后一个孩子喝完，把罐底舔了一遍。', 'One jar, eleven people, one mouthful each. The last child licks the bottom of the jar.'),
          effects: { ren: 3 },
        },
        {
          label: tx('上屋顶，往下扔石头', 'Go up on the roof and throw stones'),
          result: tx('屋顶上全是女人。你扔到手抬不起来，才看清那条街已经不在了。', 'The roof is full of women. You throw until you can’t lift your arm, and then see that the street below is no longer there.'),
          effects: { ji: 1, ren: 1 },
        },
        {
          label: tx('把颜料罐埋到灶台底下', 'Bury the jars of colour under the hearth'),
          result: tx('母亲问你埋它做什么，又不能吃。你说，总有一天要用的。', 'What for, asks your mother, we can’t eat it. One day we’ll need it, you say.'),
          effects: { ji: 3 },
          memo: 'jar',
        },
      ],
      fact: tx('围城近三个月，最后的抵抗就在特拉特洛尔科。人们吃蜥蜴、皮革，甚至碾碎的土砖。', 'The siege lasted nearly three months, and the last stand was in Tlatelolco. People ate lizards, leather, even ground mud brick.'),
    },
    {
      title: tx('出城的路', 'The road out'),
      year: tx('1521 年 8 月', 'August 1521'),
      age: 18,
      scene: 'leaving',
      text: tx('城破了，活着的人排队往外走。士兵守在路口搜金子，年轻女人被拉到一边。你扶着母亲，她耳朵上还戴着一对小金坠。', 'The city has fallen, and those still alive walk out in a long line. At the crossings soldiers search for gold and pull young women aside. You are holding your mother’s arm. She still wears two small gold earrings.'),
      echoes: [
        { when: ['scar'], text: tx('看见你脸上的坑，士兵移开了目光。', 'The soldiers see the pits in your face and look away.') },
        { when: ['blind'], text: tx('她看不见，一直问你走到哪里了。', 'She can’t see, and keeps asking you where you are.') },
      ],
      options: [
        {
          label: tx('抓一把泥，给路上的姑娘们都抹上', 'Take mud and smear it on all the girls nearby'),
          result: tx('你一路抹过去，手没有停。那天走出去的姑娘，个个都像从地里长出来的。', 'You go down the line and your hands never stop. The girls who walk out that day all look as if they had grown from the earth.'),
          effects: { ren: 3 },
        },
        {
          label: tx('把金坠交出去，换母亲先走', 'Give up the earrings so your mother can pass'),
          result: tx('士兵把坠子放在手心掂了掂，挥挥手。母亲摸着空耳朵，没有说话。', 'The soldier weighs them in his palm and waves you on. Your mother touches her empty ears and says nothing.'),
          effects: { ren: 1 },
        },
        {
          label: tx('把金坠扔进水里，谁也别想要', 'Throw the earrings in the water: no one gets them'),
          result: tx('水面圆了一下，又平了。母亲说，那是她外婆的。你说，现在是湖的。', 'The water makes a ring and is smooth again. Those were my grandmother’s, says your mother. Now they are the lake’s, you say.'),
          effects: { ji: 2 },
        },
      ],
      fact: tx('古书记着，有些女人用泥涂脸、穿上破衣逃过搜查。士兵只要金子，不要羽毛和绿松石。', 'The account says some women smeared their faces with mud and wore rags to get through. The soldiers wanted only gold, not feathers or turquoise.'),
    },
    {
      title: tx('新教堂的墙', 'The new church wall'),
      year: tx('1530 年', '1530'),
      age: 27,
      scene: 'newchurch',
      text: tx('你又在市场摆起了摊。教堂用神庙拆下的石头砌成，墙还是白的。赤脚的修士来买颜料，请本地画匠去画圣人。', 'You have a stall in the market again. The church is built from the stones of the temple, and its walls are still white. Barefoot friars come to buy colours; local painters are to paint the saints.'),
      echoes: [{ when: ['jar'], text: tx('灶台下的罐子挖出来了，红色还和当年一样亮。', 'You have dug up the jars from under the hearth. The red is as bright as ever.') }],
      options: [
        {
          label: tx('卖给他们，再教画匠怎么调', 'Sell, and teach the painters how to mix'),
          result: tx('圣人的袍子红得发亮。修士问这是什么做的，你说是虫子，他不信。', 'The saint’s robe glows red. The friar asks what it is made of. Insects, you say. He doesn’t believe you.'),
          effects: { ren: 1 },
          memo: 'painters',
        },
        {
          label: tx('请画匠在角落画一朵旧时的花', 'Ask the painter to add an old flower in a corner'),
          result: tx('花很小，藏在圣人脚边。每个礼拜天，总有几个老人朝着那里低头。', 'It is small and hidden by the saint’s foot. Every Sunday a few old people bow their heads in its direction.'),
          effects: { ji: 3 },
          memo: 'flower',
        },
        {
          label: tx('说没有红色了', 'Say there is no red left'),
          result: tx('他们改用了砖粉。那面墙后来褪得很快，像在害羞。', 'They use brick dust instead. The wall fades quickly afterwards, as if it were shy.'),
        },
      ],
      fact: tx('1524 年，十二位方济各会修士赤脚走到墨西哥城。早期教堂的壁画，多出自本地画匠。', 'In 1524 twelve Franciscans walked barefoot to Mexico City. The murals of the early churches were mostly painted by local artists.'),
    },
    {
      title: tx('一卷旧画书', 'An old painted book'),
      year: tx('1539 年冬', 'Winter 1539'),
      age: 36,
      scene: 'oldbook',
      text: tx('半夜有人敲门，塞给你一卷旧画书，上面画着神和日子。这些天，教会在到处搜这种书，藏书的人会被抓走。他求你想个办法。', 'At midnight someone knocks and pushes an old painted book into your hands, full of gods and days. The Church is searching for such books, and whoever hides one is arrested. He begs you to find a way.'),
      echoes: [
        { when: ['boy'], text: tx('你认出他了：当年你抱着翻墙的那个小鼓手。', 'You recognise him: the drummer’s child you once carried over the wall.') },
      ],
      options: [
        {
          label: tx('砌进自家的墙里', 'Wall it up in your house'),
          result: tx('你和好泥，天亮前就抹平了。从此你家那面墙，你总要多看一眼。', 'You mix the mud and smooth it over before dawn. From then on you always look at that wall a little longer.'),
          effects: { ji: 2 },
          flag: 'book',
        },
        {
          label: tx('连夜描一份，再让他交上去', 'Copy it overnight, then let him hand it in'),
          result: tx('你描得很快，来不及上色。原来那卷在广场上烧了，烟是蓝的。', 'You trace fast and have no time for colour. The old one is burned in the square. The smoke is blue.'),
          effects: { ji: 3 },
          memo: 'copy',
        },
        {
          label: tx('劝他交出去，人比书要紧', 'Tell him to hand it in: people matter more than books'),
          result: tx('他交了，也回了家。以后每次见面，你们都只谈天气。', 'He does, and comes home. Whenever you meet after that, you only talk about the weather.'),
          effects: { ren: 2 },
        },
      ],
      fact: tx('这一年，特斯科科的贵族卡洛斯被教会处死。战前的阿兹特克画书，几乎一本也没有留下。', 'That year the noble Carlos of Texcoco was put to death by the Church. Almost no Aztec painted book from before the war survives.'),
    },
    {
      title: tx('来问话的学生', 'Students with questions'),
      year: tx('1562 年', '1562'),
      age: 59,
      scene: 'askedold',
      text: tx('修士萨阿贡要编一部大书，记下这里从前的一切。他的学生会写你们的话，也会写拉丁文。他们坐到你的摊前，问：「您还记得什么？」', 'The friar Sahagún is making a great book of everything as it used to be. His students can write your language, and Latin too. They sit down at your stall and ask, “What do you remember?”'),
      echoes: [
        { when: ['faces'], text: tx('那天守在哪扇门前的是谁，你一个也没有忘。', 'You haven’t forgotten a single man at those gates.') },
        { when: ['drawing'], text: tx('你从箱底翻出一小片树皮纸，上面的人戴着铁帽子。', 'From the bottom of a chest you take a scrap of bark paper: a man in an iron hat.') },
        { when: ['copy'], text: tx('你当年描下的那卷，还压在席子底下。', 'The book you once traced still lies under your mat.') },
      ],
      options: [
        {
          label: tx('从市场开门讲到城破那天', 'Tell it all, from the market opening to the fall'),
          result: tx('你讲了四个下午。讲到水咸了的时候，写字的学生停下笔，去给你倒水。', 'You talk for four afternoons. When you come to the salt water, the student stops writing and goes to fetch you a drink.'),
          effects: { ji: 3 },
          memo: 'told',
        },
        {
          label: tx('只讲颜料：哪种红，哪种蓝', 'Talk only of colours: which red, which blue'),
          result: tx('他们记得很认真，连怎么骗人的都记了。你说到假豆子，自己先笑了。', 'They write it all down with care, even how people cheat. When you come to the false bean, you are the first to laugh.'),
          effects: { ji: 1, ren: 1 },
        },
        {
          label: tx('说老了，什么都忘了', 'Say you are old and have forgotten everything'),
          result: tx('学生道了谢，合上本子。那天夜里，你把每一座桥的名字念了一遍。', 'The student thanks you and shuts his book. That night you say the name of every bridge aloud.'),
          effects: { ji: -1 },
        },
      ],
      fact: tx('萨阿贡请了二十来位长者口述，学生用纳瓦特尔语记录，连卖颜料的小贩都写了进去。', 'Sahagún had about twenty elders tell what they knew. His students wrote it down in Nahuatl, sellers of colours and all.'),
    },
    {
      title: tx('没有颜色的画', 'Pictures without colour'),
      year: tx('1576 年', '1576'),
      age: 73,
      scene: 'lastred',
      text: tx('又来了一场大瘟疫，路断了，货也断了。画匠们还在赶那部大书，颜料却用完了，后面的画只能留着黑线。你手里还有最后一小罐红。', 'Another great epidemic. The roads are empty and no goods arrive. The painters are still hurrying to finish the great book, but the colours have run out, and the last pictures are only black lines. You have one small jar of red left.'),
      echoes: [
        { when: ['told'], text: tx('他们正画到城破那几页，是你讲的。', 'They have reached the pages on the fall of the city. You told them that part.') },
        { when: ['painters'], text: tx('画匠里有两个，是你教过的人的儿子。', 'Two of the painters are sons of men you taught.') },
        { when: ['flower'], text: tx('教堂角落里那朵小花，也是用这种红画的。', 'The little flower in the corner of the church was painted with this same red.') },
      ],
      options: [
        {
          label: tx('把最后的红色送去', 'Take them the last of the red'),
          result: tx('画匠用指尖蘸了一点，问该涂在哪里。你想了想，说：「涂在水里。」', 'The painter dips a fingertip in it and asks where it should go. You think. “In the water,” you say.'),
          effects: { ji: 1 },
          flag: 'red',
        },
        {
          label: tx('留在巷子里，给病人煮粥', 'Stay in your street and cook for the sick'),
          result: tx('你支起一口大锅。五十多年了，你的手还记得该放多少水。', 'You set up a big pot. After more than fifty years, your hands still know how much water to add.'),
          effects: { ren: 3 },
        },
        {
          label: tx('自己拿起笔，画下从前的摊子', 'Take the brush and draw your old stall yourself'),
          result: tx('你的手抖，线也抖。画匠看了，说别改，就要这样的。', 'Your hand shakes, and so does the line. The painter looks at it and says: don’t change a thing.'),
          flag: 'paint',
        },
      ],
      fact: tx('这部书有两千多幅画，最后几卷有许多没有上色。学者认为，瘟疫让颜料断了供应。', 'The book has over two thousand pictures, and many in the later volumes have no colour. Scholars think the epidemic cut off the supply.'),
    },
  ],
  endings: [
    {
      id: 'stall',
      title: tx('画里的摊子', 'The stall in the picture'),
      scene: 'e-stall',
      text: tx('那部书渡过大海，最后留在佛罗伦萨。四百多年后，有人停在一幅小画前：一个女人坐在几只罐子后面，线条抖抖的，嘴角却是弯的。', 'The book crosses the ocean and ends up in Florence. More than four hundred years later someone stops at a small picture: a woman sitting behind a few jars. The lines are shaky, but the corners of her mouth turn up.'),
      hint: tx('别人画了那么多，最后一幅由你自己来。', 'Others drew so much. The last picture is for you to make.'),
      when: (t) => has(t, 'paint') && ji(t) >= 3,
    },
    {
      id: 'redpage',
      title: tx('一小块红', 'A small patch of red'),
      scene: 'e-redpage',
      text: tx('你没有等到书做完。后来它去了很远的地方，一页页都是黑线。翻到城破的那一页，湖水里忽然有一小块红，亮得像昨天才涂上去的。', 'You don’t live to see the book finished. Later it travels very far, page after page of black lines. And then, where the city falls, there is suddenly a small patch of red in the lake, as bright as if it had been painted yesterday.'),
      hint: tx('你记得很多事，也舍得最后那一小罐。', 'You remember a great deal, and can part with the last small jar.'),
      when: (t) => has(t, 'red') && ji(t) >= 6,
    },
    {
      id: 'wallbook',
      title: tx('第三块砖', 'The third brick'),
      scene: 'e-wallbook',
      text: tx('你临终只告诉孙女一句话：第三块砖。孙女又告诉了她的孙女。房子拆了又盖，换过许多主人。那句话一直传着，只是没有人记得，说的是哪一面墙。', 'Dying, you tell your granddaughter just three words: the third brick. She tells her own granddaughter. The house is torn down and rebuilt and changes hands many times. The words are still passed on, but no one remembers which wall they meant.'),
      hint: tx('有人半夜把一样东西托付给你，你把它留在了家里。', 'At midnight someone entrusts you with something, and you keep it at home.'),
      when: (t) => has(t, 'book'),
    },
    {
      id: 'healer',
      title: tx('巷子里的大锅', 'The big pot in the lane'),
      scene: 'e-healer',
      text: tx('你走的那天，整条巷子都生了火。每家都端来一碗粥，放在你门口，排了很长。没有人知道该由谁来喝，后来，是过路的孩子们喝完的。', 'On the day you die every hearth in the lane is lit. Each family brings a bowl of gruel and sets it at your door, in a long row. No one knows who is meant to eat it. In the end the passing children do.'),
      hint: tx('没有人站得起来的时候，你站着。', 'When no one could stand, you stood.'),
      when: (t) => ren(t) >= 9,
    },
    {
      id: 'market',
      title: tx('市场还开着', 'The market is still open'),
      scene: 'e-market',
      text: tx('你一直摆摊到走不动为止。神庙没有了，国王没有了，可可豆还在当零钱。每收到一颗，你都要捏一捏，放到耳边听一听。轻的那种，你一次也没有认错过。', 'You keep your stall until you can’t walk any more. The temple is gone, the king is gone, but cacao beans are still small change. You squeeze each one and hold it to your ear. The light kind never fools you, not once.'),
      hint: tx('城换了主人，日子还是一天一天地过。', 'The city has new masters, and life goes on day by day.'),
      when: () => true,
    },
  ],
};
