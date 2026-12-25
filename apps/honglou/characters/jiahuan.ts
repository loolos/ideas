import { tx } from '../../../shared/i18n';
import { has } from '../engine';
import type { CharacterDef } from '../types';

export const jiahuan: CharacterDef = {
  id: 'jiahuan',
  name: tx('贾环', 'Jia Huan'),
  epithet: tx('庶出之怨', 'The bitterness of a second son'),
  mechanic: tx('赵姨娘之子', 'Concubine Zhao’s boy'),
  howTo:
    tx('你是赵姨娘生的贾环，府里谁都看不上你。七回里每一回三种做法：使坏，忍着，还是自己争口气。怨气越攒越深，人就越走越偏。', 'You are Jia Huan, son of Concubine Zhao, and no one in the house thinks much of you. In seven parts you choose each time: do harm, put up with it, or make something of yourself. The deeper the grudge, the more crooked the man.'),
  stats: [
    { key: 'chu', label: tx('出息', 'Promise'), max: 100 },
    { key: 'yuan', label: tx('怨气', 'Grudge'), max: 100, bad: 'high' },
  ],
  initial: { chu: 20, yuan: 30 },
  whisper: (run) => (run.stats.yuan >= 60 ? tx('赵姨娘在耳边念叨：「他们都欺负咱们娘儿俩，你倒是争口气啊！」', 'Concubine Zhao mutters in your ear, “They all bully the two of us. Make something of yourself!”') : null),
  events: [
    {
      id: 'ganweiqi',
      title: tx('赶围棋', 'A game of dice'),
      chapter: tx('第二十回', 'Chapter 20'),
      text: tx('你到宝钗那里，和莺儿、香菱几个赶围棋作耍。头一回你赢了，心里十分欢喜；后来接连输了几盘，便有些着急。这一盘掷骰子，你明明是个幺，偏说是个六。', 'You play for money with Ying’er and Xiangling in Baochai’s rooms. You won at first and were delighted, then lost several rounds. This time the die clearly shows a one, but you say six.'),
      options: [
        {
          label: tx('一口咬定是六，拿了钱就走', 'Swear it’s a six, grab the money and go'),
          canon: true,
          result: tx('莺儿不服，嘟囔着「一个作爷的，还赖我们这几个钱」。你哭着回去了，赵姨娘又骂了你一顿。', 'Ying’er mutters, “A young master, cheating us of a few coins.” You run home crying, and Concubine Zhao scolds you too.'),
          effects: { yuan: 6 },
        },
        {
          label: tx('认了输，把钱给莺儿', 'Admit you lost and pay Ying’er'),
          result: tx('宝钗赞了你一句「好兄弟」，又叫莺儿别多嘴。', '“Good boy,” says Baochai, and tells Ying’er to hold her tongue.'),
          effects: { chu: 4 },
        },
        {
          label: tx('把棋盘一推，不玩了', 'Push the board away and stop playing'),
          result: tx('你走了，背后几个丫头笑成一团。', 'You leave, and behind you the maids laugh.'),
          effects: { yuan: 3 },
        },
      ],
    },
    {
      id: 'dengmi',
      title: tx('制灯谜', 'Making riddles'),
      chapter: tx('第二十二回', 'Chapter 22'),
      text: tx('元宵节宫里送出灯谜来，叫各人猜了，再各做一个送进去。你的那一个，太监带出话来说：三爷说的这个不通，娘娘也没猜，叫我带回问三爷是个什么。', 'The palace sends riddles for the lantern festival, and each of you is to send one back. The eunuch reports: “Third Master’s makes no sense. Her Highness didn’t guess, and asks what it is.”'),
      options: [
        {
          label: tx('照原样交上去，说就是枕头兽头', 'Tell them: a pillow and a roof beast'),
          canon: true,
          result: tx('众人看了，大发一笑。你脸上火辣辣的。', 'Everyone roars with laughter. Your face burns.'),
          effects: { yuan: 5 },
        },
        {
          label: tx('重新想一个好的', 'Think up a better one'),
          result: tx('你憋了一夜，想了一个「一物生来身自直」，探春说比原先强多了。', 'You work at it all night. Tanchun says it is much better than the last.'),
          effects: { chu: 6 },
        },
        {
          label: tx('去请教探春', 'Ask Tanchun for help'),
          result: tx('探春教了你几个做谜的法子，又说：「你只肯用心，哪里就比别人差了。」', 'She teaches you a few tricks and says, “If you only tried, you’d be no worse than anyone.”'),
          effects: { chu: 4, yuan: -2 },
        },
      ],
    },
    {
      id: 'youdeng',
      title: tx('油灯', 'The oil lamp'),
      chapter: tx('第二十五回', 'Chapter 25'),
      text: tx('王夫人叫你抄《金刚咒》，你坐在炕上抄着。宝玉吃了酒回来，滚在王夫人怀里，又拉着彩霞说笑。那盏油汪汪的蜡灯，就在你手边。', 'Lady Wang has you copy a sutra. Baoyu comes back from drinking, rolls in her arms and jokes with the maid Caixia. The lamp, full of hot oil, is right by your hand.'),
      options: [
        {
          label: tx('装作失手，把灯推过去', 'Push it over, as if by accident'),
          canon: true,
          result: tx('满满一盏热油泼在宝玉脸上，左边起了一溜燎泡。王夫人当着众人骂赵姨娘：「养出这样黑心不知道理的下流种子来！」', 'Hot oil hits Baoyu’s face, and the left side blisters. Before everyone Lady Wang rages at Concubine Zhao for raising such a black-hearted child.'),
          effects: { yuan: 10, chu: -6 },
        },
        {
          label: tx('低头抄经，不去看他', 'Keep copying and don’t look at him'),
          result: tx('你抄得一笔不错，王夫人看了，难得地点了点头。', 'You copy without a mistake. Lady Wang looks at it and, for once, nods.'),
          effects: { chu: 5 },
        },
        {
          label: tx('故意把灯挪远了些', 'Move the lamp further away'),
          result: tx('你挪开灯，彩霞看了你一眼，悄悄给你添了杯茶。', 'You move it. Caixia looks at you, and quietly pours you more tea.'),
          effects: { chu: 2, yuan: -3 },
          flag: 'caixia',
        },
      ],
    },
    {
      id: 'gaozhuang',
      title: tx('诬告金钏', 'A lie about Jinchuan'),
      chapter: tx('第三十三回', 'Chapter 33'),
      text: tx('贾政正为琪官的事气得发抖，你跑着撞上来。他喝问你乱跑什么，你心里一转，想到前几日跳井的金钏儿。', 'Your father is trembling with rage over the actor Qiguan when you run into him. He asks why you are running about. You think of the maid Jinchuan, who drowned in the well a few days ago.'),
      options: [
        {
          label: tx('跪下说是宝玉强奸不遂，逼死了她', 'Kneel and say Baoyu assaulted her'),
          canon: true,
          result: tx('贾政气得面如金纸，宝玉被打得皮开肉绽。你躲在门外听着，说不清是痛快还是害怕。', 'Your father turns grey, and Baoyu is beaten till his skin splits. You listen outside the door, not sure if you are glad or afraid.'),
          effects: { yuan: 10, chu: -8 },
        },
        {
          label: tx('只说井里淹死了个丫头，吓着了', 'Say only that a drowned maid scared you'),
          result: tx('贾政骂了你几句没规矩，就放你走了。', 'Your father scolds you for bad manners and lets you go.'),
          effects: { chu: 2 },
        },
        {
          label: tx('什么也不说，低头认错', 'Say nothing and apologise'),
          result: tx('贾政哼了一声，叫你回去读书。', 'He snorts and sends you back to your books.'),
          effects: { chu: 3, yuan: -2 },
        },
      ],
    },
    {
      id: 'lijia',
      title: tx('探春理家', 'Tanchun in charge'),
      chapter: tx('第五十五回', 'Chapter 55'),
      text: tx('探春管了家，你舅舅赵国基死了，她只照旧例给了二十两。赵姨娘气得要去找她，拉着你一同去。', 'Tanchun runs the house now. Your uncle Zhao Guoji has died, and she gave only the usual twenty taels. Concubine Zhao is furious and wants you to come and complain with her.'),
      options: [
        {
          label: tx('跟着姨娘一同去闹', 'Go along and make a scene'),
          result: tx('你们娘儿俩在议事厅闹了一场，探春哭了，满屋子的人都看着。', 'The two of you make a scene in the hall. Tanchun cries, and the whole room stares.'),
          effects: { yuan: 6, chu: -3 },
        },
        {
          label: tx('劝姨娘算了', 'Tell your mother to let it go'),
          result: tx('「三姐姐也是按规矩办事。」赵姨娘瞪了你半天，到底没去。', '“Third Sister is only following the rules.” Concubine Zhao glares at you for a long time, but doesn’t go.'),
          effects: { chu: 5, yuan: -5 },
        },
        {
          label: tx('私下去找探春说话', 'Go and talk to Tanchun in private'),
          result: tx('探春拉着你说了半日，末了塞给你几两银子，叫你买些笔墨。', 'Tanchun talks with you for a long time and gives you some silver for brushes and ink.'),
          effects: { chu: 4 },
        },
      ],
    },
    {
      id: 'zuoshi',
      title: tx('中秋作诗', 'Mid-Autumn verses'),
      chapter: tx('第七十五回', 'Chapter 75'),
      text: tx('中秋家宴上击鼓传花，贾政叫宝玉作诗，又叫你也作一首。你一向不爱读正经书，偏爱些诗词杂说，这会儿倒有了几分底气。', 'At the family feast your father has Baoyu write a poem, and then you as well. You never liked serious books, but you do like poems and tales, so for once you feel some confidence.'),
      options: [
        {
          label: tx('提笔就写，写得豪气些', 'Write at once, and boldly'),
          canon: true,
          result: tx('贾赦看了大赞：「这诗据我看甚是有骨气。想来咱们这样人家，原不必寒窗萤火。」还拍着你说：「以后就这么做去，这世袭的前程定跑不了你袭呢。」', 'Your uncle Jia She praises it loudly. “This has backbone!” He pats you. “Go on like this, and the family title will surely be yours.”'),
          effects: { chu: 8, yuan: -3 },
        },
        {
          label: tx('推说不会，让给宝玉', 'Say you can’t, and leave it to Baoyu'),
          result: tx('众人的目光又都落在宝玉身上了。你在一旁吃着月饼。', 'All eyes are on Baoyu again. You sit there eating mooncake.'),
          effects: { yuan: 3 },
        },
        {
          label: tx('仔细斟酌，写一首稳当的', 'Take care and write something solid'),
          result: tx('贾政看了，只说「也还罢了」。可这是他头一回没骂你。', 'Your father says only, “It will do.” But it is the first time he hasn’t scolded you.'),
          effects: { chu: 5 },
        },
      ],
    },
    {
      id: 'shouchang',
      title: tx('树倒猢狲散', 'The tree falls, the monkeys scatter'),
      chapter: tx('第一百一十七至一百一十九回', 'Chapters 117–119'),
      text: tx('贾府抄了家，老太太没了，贾琏出门去了，宝玉、贾兰进场考试。府里一时没了主事的人。王仁、贾芸来找你，说外藩要买个丫头，巧姐正合适。', 'The house has been raided, Grandmother Jia is dead, Jia Lian is away, and Baoyu and Jia Lan are at the examination. No one is in charge. Wang Ren and Jia Yun tell you a foreign prince wants to buy a girl. Qiaojie would do.'),
      options: [
        {
          label: tx('和王仁合计，把巧姐卖了', 'Plot with Wang Ren to sell Qiaojie'),
          canon: true,
          result: tx('你们瞒着王夫人，说是给巧姐说了一门好亲事。', 'You keep it from Lady Wang and say you have found Qiaojie a fine husband.'),
          flag: 'mai',
        },
        {
          label: tx('闭门苦读，去赶这一科', 'Lock the door and study for the exam'),
          result: tx('你把王仁他们轰了出去，搬了书到自己屋里。', 'You throw Wang Ren and his friends out and move your books into your room.'),
          flag: 'du',
        },
        {
          label: tx('去找彩云，带着姨娘出府过日子', 'Find Caiyun, and move out with your mother'),
          result: tx('你托人给彩云捎了信，又去求王夫人放你们母子出去。', 'You send Caiyun a message, then ask Lady Wang to let you and your mother go.'),
          flag: 'cai',
        },
      ],
    },
  ],
  endings: [
    {
      id: 'maiqiao',
      title: tx('卖巧姐', 'Selling Qiaojie'),
      source: tx('程高本', 'Full 120 chapters'),
      basis: tx('第一百一十七至一百一十九回', 'Chapters 117–119'),
      hint: tx('每回选标着「原作」的，没标的选第一项。', 'Always choose “As in the novel” (if none is marked, the first option).'),
      text: tx('平儿得了信，带着巧姐连夜逃到了刘姥姥家。外藩的人来看，说是要买的不是这样的人家的姑娘。事情败露，贾琏回来要找你算账，你躲在外头，再也不敢进府。', 'Ping’er finds out and flees with Qiaojie by night to Granny Liu. The prince’s men say this is not the kind of family they buy from. The plot is out, and Jia Lian comes back to settle with you. You hide, and never dare go home.'),
      verse: tx('一念贪心坑骨肉，从今无处见家人。', 'One greedy thought betrayed his kin; no door at home will open now.'),
    },
    {
      id: 'luojing',
      title: tx('落井下石', 'Kicking them when they’re down'),
      source: tx('判词·脂批', 'Prophecy and notes'),
      basis: tx('判词无贾环，据前八十回的走向推测，属推测', 'There is no prophecy verse for Jia Huan; a guess from the first eighty chapters'),
      hint: tx('每回选标着「原作」的，没标的选第一项，只是「树倒猢狲散」选「闭门苦读，去赶这一科」。', 'Always choose “As in the novel” (if none is marked, the first option), except: at “The tree falls, the monkeys scatter” choose “Lock the door and study for the exam”.'),
      text: tx('府里败了，你趁乱把能拿的都拿了，又去外头说了些贾家的阴私。人人都说贾家的三爷是个白眼狼。你得了些银子，却没一个人愿意再和你说话。', 'The house has fallen. You take whatever you can and sell its secrets outside. Everyone calls you a viper. You have some silver, and no one who will speak to you.'),
      verse: tx('冷眼看人人看冷，一生怨气到头空。', 'He looked at others coldly and met with cold; a life of spite came to nothing.'),
    },
    {
      id: 'dengke',
      title: tx('庶子登科', 'The second son passes'),
      source: tx('架空', 'What if'),
      basis: tx('出息高、怨气低、发奋苦读时可得', 'For high promise, a small grudge and hard study'),
      hint: tx('每回选标着「原作」的，没标的选第一项，只是「油灯」选「低头抄经，不去看他」，「诬告金钏」选「只说井里淹死了个丫头，吓着了」，「探春理家」选「劝姨娘算了」，「树倒猢狲散」选「闭门苦读，去赶这一科」。', 'Always choose “As in the novel” (if none is marked, the first option), except: at “The oil lamp” choose “Keep copying and don’t look at him”; at “A lie about Jinchuan” choose “Say only that a drowned maid scared you”; at “Tanchun in charge” choose “Tell your mother to let it go”; at “The tree falls, the monkeys scatter” choose “Lock the door and study for the exam”.'),
      text: tx('那一科，你和宝玉、贾兰一同中了。放榜那天，赵姨娘哭得说不出话。你带着她搬出了府，在外头立了门户。从此再没人叫你「环哥儿」，人人都称你一声贾老爷。', 'You, Baoyu and Jia Lan all pass. On the day the list goes up, Concubine Zhao cries too hard to speak. You move out with her and set up your own house. No one calls you “little Huan” now. You are Master Jia.'),
      verse: tx('休道庶出无前程，一朝题名天下闻。', 'Don’t say a second son has no future: one day his name was known to all.'),
    },
    {
      id: 'caiyun',
      title: tx('与彩云归', 'Home with Caiyun'),
      source: tx('架空', 'What if'),
      basis: tx('怨气未深、带着母亲出府时可得', 'For a grudge not too deep, and leaving with your mother'),
      hint: tx('每回选标着「原作」的，没标的选第一项，只是「探春理家」选「劝姨娘算了」，「树倒猢狲散」选「去找彩云，带着姨娘出府过日子」。', 'Always choose “As in the novel” (if none is marked, the first option), except: at “Tanchun in charge” choose “Tell your mother to let it go”; at “The tree falls, the monkeys scatter” choose “Find Caiyun, and move out with your mother”.'),
      text: tx('你娶了彩云，带着赵姨娘搬到城外，赁了一处小院。你在街上替人写信，彩云做些针线，日子不宽裕，可再没人看不起你。', 'You marry Caiyun and rent a small yard outside the city with your mother. You write letters for people in the street, Caiyun sews. There is little money, but no one looks down on you any more.'),
      verse: tx('彩云不散人相守，粗茶淡饭也是春。', 'The bright cloud stays, and so do they; plain tea and rice are spring as well.'),
    },
  ],
  resolveEnding: (run) => {
    const s = run.stats;
    if (has(run, 'du') && s.chu >= 35 && s.yuan < 45) return 'dengke';
    if (has(run, 'cai') && s.yuan < 55) return 'caiyun';
    if (has(run, 'mai')) return 'maiqiao';
    return s.yuan >= 45 ? 'luojing' : 'caiyun';
  },
};
