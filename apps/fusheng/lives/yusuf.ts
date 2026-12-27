import { tx } from '../../../shared/i18n';
import type { Life, Tally } from '../types';

// Hidden leanings: zhi = says exactly what was said, he = bends words to keep people talking, ren = care for strangers.
const has = (t: Tally, flag: string) => t.flags.includes(flag);
const zhi = (t: Tally) => t.stats.zhi ?? 0;
const he = (t: Tally) => t.stats.he ?? 0;
const ren = (t: Tally) => t.stats.ren ?? 0;

/** 优素福, an invented Arabic-speaking Christian of Jerusalem who interprets between Franks and Ayyubids, 1184-1229. */
export const yusuf: Life = {
  id: 'yusuf',
  name: tx('优素福', 'Yusuf'),
  role: tx('十字军时代的翻译', 'An interpreter in the age of the Crusades'),
  era: tx('耶路撒冷与地中海东岸 · 1184—1229 年', 'Jerusalem and the eastern Mediterranean · 1184–1229'),
  intro: tx('你是耶路撒冷的本地基督徒，家里说阿拉伯语，又跟法兰克邻居学会了法语。西边来的人，这里都叫法兰克人。', 'You are a local Christian of Jerusalem. At home you speak Arabic, and from your Frankish neighbours you learned French. Everyone from the west is called a Frank here.'),
  theme: 'levant',
  cover: 'twotents',
  factLabel: tx('史实', 'History'),
  note: tx('优素福和他的邻居是虚构的，战争、和约与几位君主的事都有史书记载。', 'Yusuf and his neighbours are invented. The wars, the treaties and the rulers are in the chronicles.'),
  questions: [
    {
      title: tx('海关的长凳', 'The customs bench'),
      year: tx('1184 年', '1184'),
      age: 15,
      scene: 'customs',
      place: tx('耶路撒冷王国·阿卡', 'Kingdom of Jerusalem · Acre'),
      text: tx('你在海关给叔叔当学徒。一位穆斯林商人报了十匹布，你听见他用阿拉伯语对同伴嘀咕：其实是十二匹。书记官看着你。', 'You are your uncle’s apprentice at the customs house. A Muslim merchant declares ten bolts of cloth, and you hear him mutter to his companion in Arabic: really it’s twelve. The clerk looks at you.'),
      options: [
        {
          label: tx('照实翻：他说有十二匹', 'Translate it: he says there are twelve'),
          result: tx('商人补了税，看了你一眼，说：「你的耳朵很好，朋友会很少。」', 'The merchant pays the rest, looks at you and says, “You have good ears. You will have few friends.”'),
          effects: { zhi: 2 },
          memo: 'ears',
        },
        {
          label: tx('翻成：他想再数一遍', 'Say: he would like to count again'),
          result: tx('商人愣了一下，又数了一遍，数出了十二匹。大家都很客气。', 'The merchant pauses, counts again and finds twelve. Everyone is very polite.'),
          effects: { he: 2 },
        },
        {
          label: tx('只翻他报的十匹', 'Translate only the ten he declared'),
          result: tx('傍晚，有人在你的凳子上放了一小包糖。你分给了搬货的孩子们。', 'That evening there is a small bag of sweets on your stool. You share it with the children who carry the loads.'),
          effects: { ren: 1 },
        },
      ],
      fact: tx('那一年，旅行家伊本·朱拜尔路过这里，说海关的基督徒书记办事客气，墨水台上镶着金。', 'That year the traveller Ibn Jubayr passed through. He wrote that the Christian clerks at customs were polite, and their inkstands were set with gold.'),
    },
    {
      title: tx('赎身的钱', 'Ransom'),
      year: tx('1187 年 10 月', 'October 1187'),
      age: 18,
      scene: 'ransom',
      place: tx('耶路撒冷', 'Jerusalem'),
      text: tx('萨拉丁拿下了耶路撒冷。法兰克人要交赎金才能走，交不出的会成为奴隶。本地基督徒可以留下。邻居安娜婆婆教过你法语，她没有钱。', 'Saladin has taken Jerusalem. Franks must pay a ransom to leave, or become slaves. Local Christians may stay. Old Anna next door taught you French, and she has no money.'),
      options: [
        {
          label: tx('拿出家里的积蓄，替她交', 'Pay for her from your family’s savings'),
          result: tx('五个金币，数了两遍。她把家门钥匙塞给你，说：「替我看着房子。」', 'Five gold coins, counted twice. She presses her house key into your hand: “Look after the house for me.”'),
          effects: { ren: 3 },
          flag: 'anna',
        },
        {
          label: tx('去替她向萨拉丁的弟弟求情', 'Plead for her with Saladin’s brother'),
          result: tx('你把她的话说得很动听。那天他放走了一千人，她也在里面，临走把家门钥匙留给了你。', 'You make her words sound beautiful. That day he frees a thousand people, and she is one of them. Before she goes she leaves you her house key.'),
          effects: { he: 2 },
          flag: 'anna',
        },
        {
          label: tx('留在城门口，给排队的人翻译', 'Stay at the gate and interpret for the queue'),
          result: tx('你翻了一整天的数字。天黑时你回到巷子里，她家的门开着，里面没有人。', 'All day you translate numbers. When you come back to your street at dark, her door is open and no one is inside.'),
          effects: { zhi: 2 },
          memo: 'gone',
        },
      ],
      fact: tx('赎金是男人十个金币，女人五个，孩子两个。萨拉丁的弟弟阿迪勒讨来一千人，当场释放。', 'The ransom was ten gold coins for a man, five for a woman and two for a child. Saladin’s brother al-Adil asked for a thousand people and freed them on the spot.'),
    },
    {
      title: tx('提尔的城门', 'The gate of Tyre'),
      year: tx('1187 年冬', 'Winter 1187'),
      age: 18,
      scene: 'tyregate',
      place: tx('提尔（今黎巴嫩）', 'Tyre (now Lebanon)'),
      text: tx('你护送一队难民走到海边的提尔。守城的人说，粮食不够，只放能打仗的进去。门口还有老人和孩子。卫兵让你去告诉他们。', 'You bring a group of refugees to Tyre on the coast. The guards say food is short and only those who can fight may enter. There are old people and children at the gate. The guard wants you to tell them.'),
      echoes: [
        { when: ['anna'], text: tx('安娜婆婆也在这些老人里。', 'Old Anna is among them.') },
      ],
      options: [
        {
          label: tx('照实说：只收能打仗的', 'Tell them: only those who can fight'),
          result: tx('没有人哭，大家好像早就知道了。几个年轻人进了门，又走了出来。', 'No one cries, as if everyone already knew. A few young people go in at the gate, and come out again.'),
          effects: { zhi: 2 },
        },
        {
          label: tx('对卫兵说：这些老人会修城墙', 'Tell the guard: these old men can mend walls'),
          result: tx('卫兵不信，还是放进去了六个。后来，他们真的去搬了石头。', 'The guard doesn’t believe you, but lets six in. Later they really do go and carry stones.'),
          effects: { he: 2 },
        },
        {
          label: tx('不进城了，带他们继续往北走', 'Don’t go in, lead them on to the north'),
          result: tx('你们走了十九天。你学会了用三种话说同一句：前面就到了。', 'You walk for nineteen days. In three languages you learn to say the same thing: we’re almost there.'),
          effects: { ren: 3 },
          memo: 'north',
        },
      ],
      fact: tx('提尔是当时还在坚守的大城，只收能作战的难民。萨拉丁围攻到年底，没有攻下来。', 'Tyre was the great city that still held out, and took in only refugees who could fight. Saladin besieged it until the end of the year and could not take it.'),
    },
    {
      title: tx('两座营地', 'Two camps'),
      year: tx('1190 年', '1190'),
      age: 21,
      scene: 'twotents',
      place: tx('阿卡城外', 'Outside Acre'),
      text: tx('两军隔着壕沟对峙，你在中间传话。一位法兰克母亲跑过来，说她的婴儿夜里被人偷走了，求你带她去见萨拉丁。', 'Two armies face each other across the trenches, and you carry words between them. A Frankish mother runs up: her baby was stolen in the night. She begs you to take her to Saladin.'),
      options: [
        {
          label: tx('带她去，一个字也不改地翻', 'Take her, and translate every word as it is'),
          result: tx('她说得很乱，你就翻得很乱。帐篷里安静下来，萨拉丁转过了脸。', 'She speaks in confusion, and you translate it in confusion. The tent falls silent, and Saladin turns his face away.'),
          effects: { zhi: 2, ren: 1 },
        },
        {
          label: tx('带她去，替她把话说得得体', 'Take her, and put her words properly'),
          result: tx('你加上了所有该有的敬语。她拉拉你的袖子，说：「告诉他，她刚长牙。」', 'You add every polite phrase there is. She pulls at your sleeve: “Tell him she has just got her first tooth.”'),
          effects: { he: 2 },
        },
        {
          label: tx('先去集市上找孩子', 'First look for the child in the market'),
          result: tx('你问了二十个摊子，找到了买主。天黑前，孩子躺回了母亲怀里。', 'You ask at twenty stalls and find the buyer. Before dark the child is back in its mother’s arms.'),
          effects: { ren: 3 },
        },
      ],
      fact: tx('萨拉丁身边的人记下了这类故事：他听完哭了，派人找回孩子，还给了那位母亲。', 'People close to Saladin recorded such a story: he wept, had the child found and gave it back to its mother.'),
    },
    {
      title: tx('最后的期限', 'The last deadline'),
      year: tx('1191 年 8 月', 'August 1191'),
      age: 22,
      scene: 'deadline',
      place: tx('阿卡', 'Acre'),
      text: tx('阿卡投降了，英王理查扣着两千多名俘虏，等萨拉丁付钱换人。钱没有凑齐，使者请求再宽限几天。理查的脸色很难看，等着你翻。', 'Acre has surrendered. King Richard of England holds over two thousand prisoners until Saladin pays. The sum isn’t complete, and the envoy asks for a few more days. Richard’s face is dark, and he waits for you to translate.'),
      options: [
        {
          label: tx('照实翻：还差一些，请再等等', 'Translate it: some is missing, please wait'),
          result: tx('理查听完，一句话也没说就走了。几天后，城外的山坡上全是士兵。', 'Richard hears it and leaves without a word. A few days later the hill outside the city is full of soldiers.'),
          effects: { zhi: 2 },
          memo: 'plain',
        },
        {
          label: tx('翻得软一些：钱已经在路上了', 'Soften it: the money is on its way'),
          result: tx('你为他们多争来一个下午。你后来常想，那个下午有什么用。', 'You win one more afternoon for them. Later you often wonder what use that afternoon was.'),
          effects: { he: 2 },
          memo: 'gentle',
        },
        {
          label: tx('夜里去给俘虏送水，听他们留话', 'Take water to the prisoners at night and hear their messages'),
          result: tx('你记住了三十几个口信，后来一家一家送到。有一家听完，请你再说一遍。', 'You remember more than thirty messages and later deliver them, family by family. One family listens, and asks you to say it once more.'),
          effects: { ren: 3 },
          memo: 'messages',
        },
      ],
      fact: tx('8 月 20 日，理查下令处死俘虏，约两千五百到三千人。双方都说是对方先违约。', 'On 20 August Richard had the prisoners killed, some 2,500 to 3,000 people. Each side said the other had broken the agreement first.'),
    },
    {
      title: tx('一桩婚事', 'A marriage proposal'),
      year: tx('1191 年秋', 'Autumn 1191'),
      age: 22,
      scene: 'marriage',
      place: tx('吕大（今卢德）', 'Lydda (now Lod)'),
      text: tx('仗打不下去，两边开始送马、送水果。理查忽然提议：让他妹妹琼嫁给萨拉丁的弟弟，两人一起管耶路撒冷。满帐的人都看着你。', 'The war is stuck, and the two sides begin to send each other horses and fruit. Suddenly Richard proposes that his sister Joan marry Saladin’s brother, and the two rule Jerusalem together. Everyone in the tent looks at you.'),
      echoes: [
        { when: ['plain'], text: tx('上一次你照实翻完，他一句话没说就走了。', 'The last time you translated plainly, he left without a word.') },
        { when: ['gentle'], text: tx('上一次你翻得软，只换来一个下午。', 'The last time you softened the words, it bought one afternoon.') },
      ],
      options: [
        {
          label: tx('原样翻，语气也原样', 'Translate it as it is, tone and all'),
          result: tx('没有人知道他是不是在开玩笑，连你也不知道。你把这一点也翻了出来。', 'No one knows if he is joking, not even you. You translate that too.'),
          effects: { zhi: 2 },
        },
        {
          label: tx('翻得郑重些，像一份国书', 'Make it solemn, like a letter of state'),
          result: tx('对面的人坐直了身子。那几个星期，两边真的没怎么打仗。', 'Across from you they sit up straight. For those few weeks there really is hardly any fighting.'),
          effects: { he: 3 },
        },
        {
          label: tx('悄悄问：有没有人问过琼？', 'Ask quietly: has anyone asked Joan?'),
          result: tx('帐里静了一下，有人笑了。后来听说，她知道以后气得摔了杯子。', 'The tent is silent for a moment, and someone laughs. Later you hear that when she found out, she smashed a cup in anger.'),
          effects: { ren: 1, zhi: 1 },
          memo: 'joan',
        },
      ],
      fact: tx('理查真的提过这桩婚事，萨拉丁也答应了，后来没有成。理查说，是琼不愿意。', 'Richard really did propose this marriage and Saladin agreed, but it came to nothing. Richard said Joan refused.'),
    },
    {
      title: tx('和约', 'The treaty'),
      year: tx('1192 年 9 月', 'September 1192'),
      age: 23,
      scene: 'treaty-jaffa',
      place: tx('雅法', 'Jaffa'),
      text: tx('理查病得起不来床，和约要念给他听：休战三年，耶路撒冷归萨拉丁，海边归法兰克人，朝圣者可以进城。他说他会回来的。', 'Richard is too ill to get up, and the treaty must be read to him: three years’ truce, Jerusalem for Saladin, the coast for the Franks, and pilgrims may enter the city. He says he will come back.'),
      echoes: [
        { when: ['joan'], text: tx('他看见你，说：「今天不问琼了？」', 'He sees you and says, “Not asking about Joan today?”') },
      ],
      options: [
        {
          label: tx('把这句「我会回来」也翻过去', 'Translate “I will come back” too'),
          result: tx('萨拉丁听了说，如果一定要丢掉这片地，他宁愿丢给理查。你也照样翻了回来。', 'Saladin hears it and says that if he must lose this land, he would rather lose it to Richard. You translate that back faithfully too.'),
          effects: { zhi: 2 },
        },
        {
          label: tx('略去这句，只翻和约', 'Leave it out, translate only the treaty'),
          result: tx('笔落下时，帐篷外有人在唱歌。你第一次觉得，少说一句也是本事。', 'As the pen goes down, someone outside the tent is singing. For the first time you think that leaving one sentence out is a skill too.'),
          effects: { he: 2 },
        },
        {
          label: tx('先问清楚，朝圣要不要交钱', 'First ask if pilgrims must pay'),
          result: tx('你追问了三遍，直到「不要钱」三个字写进纸里。书记官嫌你啰嗦。', 'You ask three times, until “no charge” is written on the paper. The clerk finds you tiresome.'),
          effects: { ren: 2 },
          memo: 'free',
        },
      ],
      fact: tx('和约定在 9 月初，休战三年。理查十月离开，再也没有回来。萨拉丁第二年春天去世。', 'The treaty was made in early September, with a truce of three years. Richard left in October and never returned. Saladin died the next spring.'),
    },
    {
      title: tx('朝圣的队伍', 'The pilgrims’ queue'),
      year: tx('1192 年秋', 'Autumn 1192'),
      age: 23,
      scene: 'pilgrims',
      place: tx('耶路撒冷', 'Jerusalem'),
      text: tx('法兰克人放下武器，排着队进城朝圣。有的人在这里失去过兄弟，城里的人也一样。你给他们带路，两边都有人在瞪眼。', 'The Franks have laid down their arms and queue to enter the city as pilgrims. Some lost brothers here, and so did people in the city. You guide them, and both sides are glaring.'),
      echoes: [
        { when: ['anna'], text: tx('队伍里有个熟悉的背影，走得很慢。', 'In the queue is a back you know, moving very slowly.') },
        { when: ['messages'], text: tx('有个守城的人认出你：你给他家送过弟弟的口信。', 'A guard knows you: you once brought his family a brother’s last message.') },
        { when: ['free'], text: tx('没有人收钱，那是你追问三遍才写进去的。', 'No one takes money. You asked three times to get that written down.') },
        { when: ['north'], text: tx('你又说起那句老话：前面就到了。', 'Again you say the old words: we’re nearly there.') },
        { when: ['gone'], text: tx('安娜婆婆家的门，还是空着。', 'Old Anna’s house is still empty.') },
      ],
      options: [
        {
          label: tx('有人骂脏话，你一律翻成「你好」', 'Translate every curse as “good day”'),
          result: tx('一个上午，你说了四十多遍「你好」。到后来，真有人回了一句。', 'In one morning you say “good day” over forty times. In the end someone really does answer it.'),
          effects: { he: 3 },
        },
        {
          label: tx('带老人们走近路，找地方歇脚', 'Take the old by a short cut to a place to rest'),
          result: tx('你让他们坐在自家院子里，端来了水。有人认出了井边那棵无花果树。', 'You let them sit in your own courtyard and bring them water. One of them recognises the fig tree by the well.'),
          effects: { ren: 2 },
        },
        {
          label: tx('谁骂了什么，都照实翻', 'Translate every curse exactly'),
          result: tx('两个人差点打起来。骂到最后，他们发现彼此的弟弟死在同一天。', 'Two men nearly come to blows. When the cursing ends, they find that their brothers died on the same day.'),
          effects: { zhi: 2 },
        },
      ],
      fact: tx('许多十字军战士趁休战进城朝圣。萨拉丁让人保护他们，不许报复。', 'Many crusaders used the truce to enter the city as pilgrims. Saladin had them protected and forbade revenge.'),
    },
    {
      title: tx('赤脚的修士', 'The barefoot friar'),
      year: tx('1219 年', '1219'),
      age: 50,
      scene: 'friar',
      place: tx('埃及·杜姆亚特', 'Egypt · Damietta'),
      text: tx('战火烧到了埃及。一个意大利修士赤着脚，没带武器，要穿过战线去见苏丹，想劝他改信。大家都说他疯了，没有人肯给他翻译。', 'The war has reached Egypt. An Italian friar, barefoot and unarmed, wants to cross the lines to the sultan and convert him. Everyone says he is mad, and no one will interpret for him.'),
      options: [
        {
          label: tx('陪他去，一字不改', 'Go with him and change no word'),
          result: tx('苏丹听了很久，没有改信，也没有生气。临别时，他请修士为他祈祷。', 'The sultan listens for a long time. He neither converts nor grows angry. In parting he asks the friar to pray for him.'),
          effects: { zhi: 2 },
          memo: 'friar',
        },
        {
          label: tx('陪他去，路上先教他几句客气话', 'Go with him, and teach him some courtesies on the way'),
          result: tx('他只学会了「愿你平安」。后来你想，他好像也只需要这一句。', 'He learns only “peace be with you”. Later you think it was perhaps the only sentence he needed.'),
          effects: { he: 2 },
          memo: 'friar',
        },
        {
          label: tx('太危险，先留他吃顿饭', 'Too dangerous: ask him to stay for a meal first'),
          result: tx('他的同伴说起罗马，说那里有只石头青蛙，头都让人摸亮了。第二天，他们还是去了。', 'His companion talks of Rome, and of a stone frog there whose head has been rubbed shiny by hands. The next day they go all the same.'),
          effects: { ren: 2 },
        },
      ],
      fact: tx('他就是亚西西的方济各。他见到了苏丹卡米勒，平安地回来了。', 'He was Francis of Assisi. He did meet the sultan al-Kamil, and came back safely.'),
    },
    {
      title: tx('没有响起的声音', 'The sound that didn’t come'),
      year: tx('1229 年 3 月', 'March 1229'),
      age: 60,
      scene: 'silence',
      place: tx('耶路撒冷', 'Jerusalem'),
      text: tx('皇帝腓特烈二世没有打仗，靠谈判拿回了耶路撒冷。清真寺怕吵到他，那一夜没有叫人祈祷。天亮了，皇帝问你：为什么这么安静？', 'The emperor Frederick II has won back Jerusalem without a battle, by talking. The mosque, not wanting to disturb him, did not call to prayer that night. At dawn the emperor asks you: why is it so quiet?'),
      echoes: [
        { when: ['friar'], text: tx('十年前，也有一位苏丹这样安静地听你翻译。', 'Ten years ago a sultan listened to you as quietly as this.') },
        { when: ['ears'], not: ['friar'], text: tx('你想起海关那个商人：耳朵太好，朋友会少。', 'You think of the merchant at customs: good ears, few friends.') },
      ],
      options: [
        {
          label: tx('照实说：他们怕打扰您', 'Tell the truth: they feared to disturb you'),
          result: tx('他说：「我留下来过夜，就是想听这个。」你把这句话翻给了法官听。', 'He says, “I stayed the night just to hear it.” You translate that for the judge.'),
          effects: { zhi: 2 },
        },
        {
          label: tx('说：这座城市在向您致意', 'Say: the city is paying you its respects'),
          result: tx('他笑了，用阿拉伯语回答你：「你翻得真好，可惜我听得懂。」', 'He laughs and answers in Arabic: “You translate beautifully. A pity I understand it.”'),
          effects: { he: 2 },
        },
        {
          label: tx('不答，请他上屋顶等一会儿', 'Don’t answer, ask him to wait a while on the roof'),
          result: tx('太阳出来，卖面包的、赶驴的、敲钟的都醒了。你们谁也没有说话。', 'The sun rises, and the bread sellers, donkey drivers and bell ringers wake up. Neither of you says a word.'),
          effects: { ren: 2 },
        },
      ],
      fact: tx('条约把耶路撒冷交给基督徒，圣殿山仍归穆斯林管。两边都有很多人骂它。', 'The treaty gave Jerusalem to the Christians, while the Temple Mount stayed with the Muslims. Many on both sides cursed it.'),
    },
  ],
  endings: [
    {
      id: 'key',
      title: tx('安娜家的钥匙', 'The key to Anna’s house'),
      scene: 'e-key',
      text: tx('你替她看了四十多年房子，每年春天刷一次墙。她的曾孙从海边找来，不会说阿拉伯语，也不认识路。你把钥匙放在他手里，先教他说：这是门，这是井。', 'For over forty years you have looked after her house, whitewashing the walls every spring. Her great-grandson arrives from the coast. He speaks no Arabic and doesn’t know the way. You put the key in his hand and begin by teaching him: this is the door, this is the well.'),
      hint: tx('城换了主人，你还记得谁住过哪一间。', 'The city changed hands, and you still knew who had lived in which room.'),
      when: (t) => has(t, 'anna') && ren(t) >= 9,
    },
    {
      id: 'exact',
      title: tx('一字不改', 'Every word as it was'),
      scene: 'e-exact',
      text: tx('两边都嫌你说话难听，两边又都只信你。你老了以后，年轻的翻译来请教，问最难翻的是哪个词。你想了很久，说：「是他们停下来，没有说的那一下。」', 'Both sides complain that you are hard to listen to, and both trust only you. When you are old, young interpreters come and ask which word is the hardest to translate. You think for a long time. “The moment when they stop,” you say, “and don’t say it.”'),
      hint: tx('好话坏话，你都原样送到。', 'Good words or bad, you delivered them as they were.'),
      when: (t) => zhi(t) >= 9,
    },
    {
      id: 'soft',
      title: tx('两边的茶杯', 'Two kinds of cups'),
      scene: 'e-soft',
      text: tx('人们说你翻得不准，可你在的时候，谈判总能多谈一天。你家桌上常年摆着两种杯子。有人问你这辈子到底改过多少句话，你给他倒了茶，说：「不多。」', 'People say you don’t translate exactly, but when you are there the talks always last another day. Two kinds of cups stand on your table all year. Someone asks how many sentences you have changed in your life. You pour them tea and say, “Not many.”'),
      hint: tx('少一句狠话，也许就多一天太平。', 'One harsh word less may mean one more day of peace.'),
      when: (t) => he(t) >= 9,
    },
    {
      id: 'road',
      title: tx('路上的人', 'People of the road'),
      scene: 'e-road',
      text: tx('你在朝圣的路边开了一家小客栈，墙上用四种文字写着：有水。赶路的人不问你信什么，你也不问他们。夜里来敲门的，你先听脚步声，再决定煮几碗汤。', 'You run a small inn on the pilgrims’ road, and on its wall is written in four scripts: water here. Travellers don’t ask what you believe, and you don’t ask them. When someone knocks at night you listen to their steps first, and then decide how many bowls of soup to cook.'),
      hint: tx('你管的不是话，是说话的人。', 'You didn’t look after words. You looked after the people who spoke them.'),
      when: (t) => ren(t) >= 8,
    },
    {
      id: 'wordlist',
      title: tx('词表', 'The word list'),
      scene: 'e-wordlist',
      text: tx('你什么都翻过一点，国王的话，商人的话，骂人的话。晚年你编了一本小词表，左边一种字，右边一种字。「和平」那一行，你改了又改，最后两边都留了空。', 'You have translated a bit of everything: kings, merchants, curses. In old age you write a small word list, one script on the left, another on the right. The line for “peace” you change again and again, and in the end you leave both sides blank.'),
      hint: tx('你站在中间，哪边也没有站得太久。', 'You stood in the middle, and never too long on either side.'),
      when: () => true,
    },
  ],
};
