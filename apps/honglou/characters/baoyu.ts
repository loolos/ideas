import { tx } from '../../../shared/i18n';
import { has } from '../engine';
import type { CharacterDef, RunState } from '../types';

const PEOPLE = ['dai', 'chai', 'xi', 'qing', 'yun'].map((key) => ({ key }));

/** True when `key` has the highest affection of the five. */
const favourite = (run: RunState, key: string) => PEOPLE.every((p) => run.stats[p.key] <= run.stats[key]);

export const baoyu: CharacterDef = {
  id: 'baoyu',
  name: tx('贾宝玉', 'Jia Baoyu'),
  epithet: tx('怡红心事', 'Heart of the Red Court'),
  mechanic: tx('无故寻愁觅恨', 'Looking for sorrow without cause'),
  howTo:
    tx('你是衔玉而生的贾宝玉。父亲要你读书，园子里的姐妹要你陪着，你的心却只有一颗。九回里每一回三条路，走向的是金榜、是木石，还是悬崖撒手。', 'You are Baoyu, born with a jade in your mouth. Your father wants you to study, the girls in the garden want your company, and you have only one heart. In nine parts you choose each time. Will it be honours, true love, or letting everything go?'),
  stats: [
    { key: 'fu', label: tx('父命', 'Father’s will'), max: 100, bad: 'low' },
    { key: 'chi', label: tx('痴性', 'Folly'), max: 100 },
    { key: 'dai', label: tx('黛玉', 'Daiyu'), max: 100, bar: false },
    { key: 'chai', label: tx('宝钗', 'Baochai'), max: 100, bar: false },
    { key: 'xi', label: tx('袭人', 'Xiren'), max: 100, bar: false },
    { key: 'qing', label: tx('晴雯', 'Qingwen'), max: 100, bar: false },
    { key: 'yun', label: tx('湘云', 'Xiangyun'), max: 100, bar: false },
  ],
  initial: { fu: 40, chi: 20, dai: 40, chai: 35, xi: 40, qing: 35, yun: 30 },
  whisper: (run) => (run.stats.fu <= 20 ? tx('小厮焙茗悄悄说：「二爷，老爷这几日问了好几回功课了。」', 'Your page Beiming whispers, “Young master, the master has asked about your lessons several times lately.”') : null),
  events: [
    {
      id: 'taixu',
      title: tx('神游太虚境', 'A dream of the Land of Illusion'),
      chapter: tx('第五回', 'Chapter 5'),
      text: tx('你在秦可卿房里睡中觉，梦里随一位仙姑到了太虚幻境。薄命司里一橱一橱的册子，仙姑又叫人演了十二支《红楼梦》曲子给你听。', 'Napping in Qin Keqing’s room, you dream that a fairy leads you to the Land of Illusion. The Registry of Ill Fates holds cupboards full of books, and the fairy has twelve songs performed for you.'),
      options: [
        {
          label: tx('翻开册子，一页页细看', 'Open the books and study every page'),
          canon: true,
          result: tx('画儿、判词，你看了半天也不解，只觉得心里酸酸的。仙姑把册子合上了。', 'Pictures and verses: you puzzle for a long time and understand nothing, but your heart aches. The fairy closes the book.'),
          effects: { chi: 8 },
        },
        {
          label: tx('只顾听曲，不求甚解', 'Just enjoy the songs'),
          result: tx('曲子一支支唱完，你听得昏昏欲睡。醒来只记得「好一似食尽鸟投林」。', 'Song follows song until you grow drowsy. When you wake you remember only “like birds that have eaten and flown to the woods.”'),
          effects: { chi: 3, fu: 2 },
        },
        {
          label: tx('醒来，袭人在旁替你系衣带', 'Wake, with Xiren helping you dress'),
          result: tx('你红着脸拉住袭人，把梦里的事悄悄说给她听。', 'Blushing, you take Xiren’s hand and whisper what you dreamed.'),
          effects: { xi: 10 },
        },
      ],
    },
    {
      id: 'shicai',
      title: tx('大观园试才题对额', 'Naming the new garden'),
      chapter: tx('第十七回', 'Chapter 17'),
      text: tx('园子落成，贾政带着一班清客逛园子题匾额，叫你跟着。走一处，问你一处，你知道答得好也是挨骂，答不好更要挨骂。', 'The garden is finished. Your father tours it with his scholars, making up names for each place, and has you follow. You know a good answer will be scolded, and a bad one scolded more.'),
      options: [
        {
          label: tx('才思泉涌，处处出新', 'Full of ideas, something new each time'),
          canon: true,
          result: tx('「有凤来仪」「蘅芷清芬」都是你题的。贾政嘴上喝着「无知的业障」，眼里却有几分得意。', 'Many of the best names are yours. Your father says “ignorant wretch”, but there is some pride in his eyes.'),
          effects: { fu: 10, chi: 2 },
        },
        {
          label: tx('在稻香村故意唱反调', 'Argue on purpose at Sweet Rice Village'),
          result: tx('「此处置一田庄，分明见得人力穿凿扭捏而成。」贾政气得喝命叉出去。', '“A farm here is plainly forced and false.” Your father is so angry he orders you thrown out.'),
          effects: { fu: -8, chi: 6 },
        },
        {
          label: tx('让清客们先说，自己附和', 'Let the scholars speak first, then agree'),
          result: tx('一路平平安安逛完，谁也没记住你说了什么。', 'The tour ends in peace, and nobody remembers what you said.'),
          effects: { fu: 3 },
        },
      ],
    },
    {
      id: 'hongshe',
      title: tx('红麝串', 'The red musk beads and the goose'),
      chapter: tx('第二十八回', 'Chapter 28'),
      text: tx('元妃赏的端午节礼，你和宝姐姐的一样。你去看她腕上笼着的红麝串，她褪下来时，你见她雪白一段酥臂，不觉动了念头。黛玉却在门槛上站着，咬着手帕笑。', 'The Imperial Consort’s festival gifts for you and Baochai match. You go to see the red beads on her wrist, and when she slips them off, her white arm distracts you. Daiyu stands on the doorstep, biting her handkerchief and laughing.'),
      options: [
        {
          label: tx('看呆了，忘了接串子', 'Stare, and forget to take the beads'),
          canon: true,
          result: tx('宝钗丢下串子走了。黛玉把手帕一甩，打在你眼睛上：「呆雁。」', 'Baochai drops the beads and leaves. Daiyu flicks her handkerchief into your eyes. “Silly goose.”'),
          effects: { chai: 8, dai: -6, chi: 3 },
        },
        {
          label: tx('赶紧追去潇湘馆赔不是', 'Hurry after Daiyu to apologise'),
          result: tx('你在潇湘馆门口站了半日，黛玉到底开了门。', 'You stand at her door for a long while, and at last she opens it.'),
          effects: { dai: 8, chai: -3 },
        },
        {
          label: tx('拉着湘云一起去看戏', 'Take Xiangyun along to see the plays'),
          result: tx('湘云大笑大说，把你们三个的别扭都说散了。', 'Xiangyun laughs and talks so loudly that all the awkwardness is gone.'),
          effects: { yun: 8 },
        },
      ],
    },
    {
      id: 'sishan',
      title: tx('撕扇', 'Tearing fans'),
      chapter: tx('第三十一回', 'Chapter 31'),
      text: tx('晴雯跌了扇子，你说了她两句，她倒把你顶得没话说。袭人来劝，也被她夹枪带棒地刺了。到了晚间，你从外头吃了酒回来，晴雯正在院里乘凉。', 'Qingwen dropped a fan, you scolded her, and she answered back until you had no words. Xiren tried to calm things and was stung too. At night you come home from drinking and find Qingwen in the yard, enjoying the cool.'),
      options: [
        {
          label: tx('把扇子递给她，由她撕个痛快', 'Give her the fan to tear as she likes'),
          canon: true,
          result: tx('嗤嗤几声，扇子撕成了几半。「千金难买一笑」，你看着她笑，自己也笑了。', 'Rip, rip, the fan is in pieces. “A smile is worth a thousand gold.” You watch her laugh, and laugh too.'),
          effects: { qing: 10, xi: -3, chi: 3 },
        },
        {
          label: tx('正色说她几句规矩', 'Tell her sternly to mind her manners'),
          result: tx('她冷笑一声，扭身进屋了。袭人倒松了一口气。', 'She gives a cold laugh and goes inside. Xiren breathes easier.'),
          effects: { qing: -5, xi: 3, fu: 2 },
        },
        {
          label: tx('叫袭人出来，三人一起说笑', 'Call Xiren out and joke together'),
          result: tx('袭人和晴雯各自别扭了一会儿，到底都笑了。', 'Xiren and Qingwen sulk for a while, but in the end both laugh.'),
          effects: { xi: 4, qing: 3 },
        },
      ],
    },
    {
      id: 'aida',
      title: tx('不肖种种大承笞挞', 'The beating'),
      chapter: tx('第三十三回', 'Chapter 33'),
      text: tx('忠顺王府来要琪官，贾环又在一旁告了金钏的状。贾政气得面如金纸，喝命拿大板来，把门都关上，有人传信到里头去，立刻打死。', 'A prince’s men have come asking for the actor Qiguan, and Jia Huan has told tales about the maid Jinchuan. Your father, grey with rage, calls for the heavy board and has the doors shut. Anyone who sends word inside will be beaten to death.'),
      options: [
        {
          label: tx('咬着牙，一声不认错', 'Clench your teeth and admit nothing'),
          canon: true,
          result: tx('板子落下来，你只是不吭声。后来老太太赶来，贾政才住了手。夜里黛玉来了，两眼肿得桃儿一般：「你从此可都改了罢！」', 'The board falls and you make no sound. Your father stops only when Grandmother Jia arrives. That night Daiyu comes, her eyes swollen like peaches. “Now you will have to change your ways.”'),
          effects: { chi: 8, fu: -10, dai: 5 },
        },
        {
          label: tx('哭着认错求饶', 'Cry, confess and beg'),
          result: tx('你求了几声，板子轻了些。宝钗第二天托着一丸药来，说话时眼圈红了。', 'You beg, and the blows get lighter. Next day Baochai brings medicine, her eyes red as she speaks.'),
          effects: { fu: 6, chai: 5, chi: -3 },
        },
        {
          label: tx('叫焙茗快去报老太太', 'Send Beiming to fetch Grandmother Jia'),
          result: tx('老太太来得快，你只挨了十几下。袭人守了你一夜。', 'Grandmother Jia comes quickly, and you take only a dozen blows. Xiren sits with you all night.'),
          effects: { xi: 6, fu: -3 },
        },
      ],
    },
    {
      id: 'zuimian',
      title: tx('憨湘云醉眠芍药裀', 'Xiangyun asleep among the peonies'),
      chapter: tx('第六十二回', 'Chapter 62'),
      text: tx('你过生日，众人在红香圃吃酒行令，散了席，丫头来说云姑娘不见了。原来她吃醉了，在山石后头的石凳上睡着了，芍药花瓣落了一身。', 'It is your birthday, with wine and games. After the feast a maid says Miss Xiangyun is missing. She got drunk and fell asleep on a stone bench behind the rocks, covered in peony petals.'),
      options: [
        {
          label: tx('去山石后头看她', 'Go and see her behind the rocks'),
          canon: true,
          result: tx('湘云嘴里还嘟囔着酒令，你笑着替她拂去头上的花瓣。', 'Xiangyun is still mumbling drinking rhymes. Smiling, you brush the petals from her hair.'),
          effects: { yun: 10, chi: 3 },
        },
        {
          label: tx('回去陪黛玉下棋', 'Go back and play chess with Daiyu'),
          result: tx('黛玉执白，你执黑，一局还没下完，她先笑了。', 'Daiyu has white, you have black. Before the game is over, she smiles.'),
          effects: { dai: 6 },
        },
        {
          label: tx('回书房温书，免得老爷问', 'Go and study, in case Father asks'),
          result: tx('外头热闹，你守着灯念书。第二日贾政问起，你竟答上来了。', 'There is merriment outside while you read by the lamp. Next day your father asks, and you actually know the answer.'),
          effects: { fu: 8 },
        },
      ],
    },
    {
      id: 'shiyu',
      title: tx('紫鹃试玉', 'Zijuan’s test'),
      chapter: tx('第五十七回', 'Chapter 57'),
      text: tx('紫鹃坐在回廊上做针线，说林姑娘明年要回苏州去了，你送她的东西，她都要打点出来还你。你听了，头顶上响了一个焦雷。', 'Zijuan sits sewing on the porch and says Miss Lin will go home to Suzhou next year and return all your gifts. It hits you like a clap of thunder.'),
      options: [
        {
          label: tx('急得痴了，谁也认不得', 'Lose your wits and know no one'),
          canon: true,
          result: tx('你眼直手冷，口角流涎，口口声声说「要去连我也带了去」。老太太抱着你哭了半日。', 'Your eyes are fixed, your hands cold. “If she goes, take me too,” you say over and over. Grandmother Jia holds you and weeps.'),
          effects: { dai: 12, chi: 10, fu: -3 },
        },
        {
          label: tx('只当紫鹃说笑，不信', 'Think she is joking'),
          result: tx('你笑着说她胡扯，回头却一夜没睡好。', 'You laugh that she is talking nonsense, but you don’t sleep at all that night.'),
          effects: { dai: -3 },
        },
        {
          label: tx('去找宝姐姐问问', 'Go and ask Baochai'),
          result: tx('宝钗听了，叹了口气，说这是紫鹃试你呢。你半信半疑地回去了。', 'Baochai sighs and says Zijuan is testing you. You go back, only half convinced.'),
          effects: { chai: 6, dai: -4 },
        },
      ],
    },
    {
      id: 'qingwen',
      title: tx('俏丫鬟抱屈夭风流', 'Qingwen is sent away'),
      chapter: tx('第七十七回', 'Chapter 77'),
      text: tx('太太亲到怡红院，把病着的晴雯从炕上拉下来撵了出去，又撵了芳官、四儿。你跟在后头，一句话也不敢说。', 'Lady Wang comes to your rooms in person, has the sick Qingwen dragged from her bed and driven out, and sends away Fangguan and Si’er too. You follow behind and dare not say a word.'),
      options: [
        {
          label: tx('夜里偷偷去她姑舅哥哥家看她', 'Visit her in secret at her cousin’s'),
          canon: true,
          result: tx('芦席土炕上，晴雯把指甲咬下来塞给你，又和你换了贴身的袄儿。你回来哭了一夜。', 'On a mat over a clay bed, Qingwen bites off her nails, gives them to you, and trades jackets with you. You go home and cry all night.'),
          effects: { qing: 10, chi: 8, fu: -4 },
        },
        {
          label: tx('求太太开恩', 'Beg Lady Wang for mercy'),
          result: tx('太太只说「你不用替她们求情」，转身走了。', 'Lady Wang only says, “Don’t plead for them,” and walks away.'),
          effects: { qing: 4, fu: -3 },
        },
        {
          label: tx('不敢吭声', 'Say nothing'),
          result: tx('你回到屋里，看着晴雯的空床发呆。袭人劝你，你忽然问她：「怎么人人的不是，太太都知道，单不挑出你和麝月秋纹来？」', 'You stare at Qingwen’s empty bed. Xiren comforts you, and suddenly you ask, “How does Mother know everyone’s faults, but not yours, or Sheyue’s, or Qiuwen’s?”'),
          effects: { qing: -6, xi: -4, fu: 3 },
        },
      ],
    },
    {
      id: 'diaobao',
      title: tx('掉包计', 'The switched bride'),
      chapter: tx('第九十六至九十七回', 'Chapters 96–97'),
      text: tx('府里都在张罗你的亲事。凤姐笑嘻嘻地来说：「老爷做主，将林姑娘配了你了。」你一下子明白了，又像没明白。', 'The house is busy with your wedding. Xifeng says with a smile, “The master has decided. You are to marry Miss Lin.” All at once you seem to understand, and yet you don’t.'),
      options: [
        {
          label: tx('去老太太跟前，非林妹妹不娶', 'Tell Grandmother: Daiyu or no one'),
          result: tx('你跪在地上，把心里的话一句句说出来。', 'You kneel and say everything that is in your heart, word by word.'),
          flag: 'wantdai',
        },
        {
          label: tx('听凭老太太、太太做主', 'Leave it to Grandmother and Mother'),
          canon: true,
          result: tx('你低了头，说一切但凭长辈安排。', 'You bow your head and say your elders will decide.'),
          flag: 'obey',
        },
        {
          label: tx('谁也不娶，要出门去走走', 'Marry no one, and go out into the world'),
          result: tx('「这园子里的人，一个个都要散了，我还娶什么亲。」', '“Everyone in this garden will scatter one by one. Why should I marry?”'),
          flag: 'free',
        },
      ],
    },
  ],
  endings: [
    {
      id: 'zhongju',
      title: tx('中举出家', 'Honours, then a monk'),
      source: tx('程高本', 'Full 120 chapters'),
      basis: tx('第一百一十九至一百二十回', 'Chapters 119–120'),
      hint: tx('每回选标着「原作」的。', 'Always choose “As in the novel”.'),
      text: tx('你随贾兰进了考场，中了第七名举人，出了考场却不见了。后来贾政在毗陵驿的雪地里见着你，光着头，赤着脚，披一领大红猩猩毡斗篷，向他拜了四拜，随一僧一道飘然而去。', 'You enter the examination with Jia Lan and place seventh, but on the way out you vanish. Later your father sees you in the snow at Piling: head shaved, feet bare, in a great red cloak. You bow to him four times, then drift away with a monk and a priest.'),
      verse: tx('好一似食尽鸟投林，落了片白茫茫大地真干净。', 'Like birds that have eaten and flown to the woods, leaving only the white earth, bare and clean.'),
    },
    {
      id: 'xuanya',
      title: tx('悬崖撒手', 'Letting go at the cliff’s edge'),
      source: tx('判词·脂批', 'Prophecy and notes'),
      basis: tx('据脂批「宝玉悬崖撒手」「寒冬噎酸齑，雪夜围破毡」推测', 'A guess from old notes: “Baoyu lets go at the cliff” and “sour pickles in winter, a torn rug on snowy nights”'),
      hint: tx('每回选标着「原作」的，只是「掉包计」选「去老太太跟前，非林妹妹不娶」。', 'Always choose “As in the novel”, except: at “The switched bride” choose “Tell Grandmother: Daiyu or no one”.'),
      text: tx('家败之后，你和宝钗住在破屋里，寒冬吃着酸菜，雪夜围着破毡。旧人一个个散了，你终于看破，把一切都撒了手，出家去了。', 'After the fall you and Baochai live in a broken house, eating sour pickles in winter and wrapped in a torn rug on snowy nights. One by one the old faces are gone. At last you see through it all, let go, and become a monk.'),
      verse: tx('寒冬噎酸齑，雪夜围破毡。', 'Sour pickles choke in the cold; a torn rug wraps the snowy night.'),
    },
    {
      id: 'mushi',
      title: tx('木石前盟', 'The bond of wood and stone'),
      source: tx('架空', 'What if'),
      basis: tx('与黛玉最亲、父命不太低、执意求娶时可得', 'For being closest to Daiyu, not too bad a son, and insisting on her'),
      hint: tx('每回选标着「原作」的，只是「俏丫鬟抱屈夭风流」选「求太太开恩」，「掉包计」选「去老太太跟前，非林妹妹不娶」。', 'Always choose “As in the novel”, except: at “Qingwen is sent away” choose “Beg Lady Wang for mercy”; at “The switched bride” choose “Tell Grandmother: Daiyu or no one”.'),
      text: tx('你在老太太跟前跪了一夜，凤姐的掉包计没有成。洞房里揭开盖头，是林妹妹红着眼睛看你。你说：「你放心。」她说：「我放心。」', 'You kneel all night before Grandmother Jia, and Xifeng’s trick fails. In the bridal room you lift the veil, and Cousin Lin looks at you with red eyes. “Be at ease,” you say. “I am,” she says.'),
      verse: tx('一僧一道空劳碌，绛珠神瑛自有缘。', 'Monk and priest toiled in vain: flower and stone find their own way.'),
    },
    {
      id: 'jinyu',
      title: tx('金玉良缘', 'The match of gold and jade, willingly'),
      source: tx('架空', 'What if'),
      basis: tx('与宝钗最亲、听凭安排时可得', 'For being closest to Baochai and letting the elders decide'),
      hint: tx('每回选标着「原作」的，只是「紫鹃试玉」选「只当紫鹃说笑，不信」，「俏丫鬟抱屈夭风流」选「不敢吭声」。', 'Always choose “As in the novel”, except: at “Zijuan’s test” choose “Think she is joking”; at “Qingwen is sent away” choose “Say nothing”.'),
      text: tx('你娶了宝姐姐，这一回心里是明白的。她陪你读书，替你理家，日子过得平平稳稳。林妹妹回了苏州，你们时常通信。人人都说是金玉良缘，你也渐渐信了。', 'You marry Baochai, this time knowing it. She reads with you and runs your home, and life is calm. Cousin Lin has gone back to Suzhou and you write often. Everyone calls it a perfect match, and slowly you believe it.'),
      verse: tx('金锁玉石原相配，不教雪里埋金簪。', 'Gold lock and jade were made to match; let no gold pin lie in the snow.'),
    },
    {
      id: 'jinbang',
      title: tx('金榜题名', 'A name on the golden list'),
      source: tx('架空', 'What if'),
      basis: tx('父命极高、痴性极低时可得', 'For high obedience and little folly'),
      hint: tx('每回选标着「原作」的，只是「不肖种种大承笞挞」选「哭着认错求饶」，「紫鹃试玉」选「只当紫鹃说笑，不信」，「俏丫鬟抱屈夭风流」选「不敢吭声」，「掉包计」选「去老太太跟前，非林妹妹不娶」。', 'Always choose “As in the novel”, except: at “The beating” choose “Cry, confess and beg”; at “Zijuan’s test” choose “Think she is joking”; at “Qingwen is sent away” choose “Say nothing”; at “The switched bride” choose “Tell Grandmother: Daiyu or no one”.'),
      text: tx('你收了心，读书、应考、做官，一路做到了侍郎。贾府没有败，因为有了你。只是夜里批完公文，偶尔会想起那个园子，和园子里那些叫不出名字的花。', 'You settle down, study, pass, and rise to vice-minister. Because of you, the Jias do not fall. But some nights, when the papers are done, you think of that garden and the flowers whose names you never knew.'),
      verse: tx('读得文章换紫袍，园中旧梦付东流。', 'Learning won the purple robe; the garden dream went with the stream.'),
    },
    {
      id: 'sanren',
      title: tx('怡红散人', 'The idler of the Red Court'),
      source: tx('架空', 'What if'),
      basis: tx('谁也不偏、谁也不娶时可得', 'For favouring no one and marrying no one'),
      hint: tx('每回选标着「原作」的，只是「掉包计」选「谁也不娶，要出门去走走」。', 'Always choose “As in the novel”, except: at “The switched bride” choose “Marry no one, and go out into the world”.'),
      text: tx('你谁也没娶，搬出了府，在城南开了一间小书坊。袭人管账，晴雯做针线，湘云常来吃酒，黛玉和宝钗的诗集都在你这里刻印。外人说你是个怪人，你自己觉得，这样最好。', 'You marry no one, move out and open a small bookshop in the south of the city. Xiren keeps the accounts, Qingwen sews, Xiangyun comes to drink, and you print the poems of Daiyu and Baochai. People call you odd. You think it is best this way.'),
      verse: tx('不求金玉不求官，一间书屋满园春。', 'No gold, no jade, no office: one room of books, a garden full of spring.'),
    },
  ],
  resolveEnding: (run) => {
    const s = run.stats;
    if (has(run, 'wantdai') && favourite(run, 'dai') && s.fu >= 30 && s.chi < 80) return 'mushi';
    if (has(run, 'obey') && favourite(run, 'chai') && s.fu >= 35) return 'jinyu';
    if (has(run, 'free') && PEOPLE.every((p) => s[p.key] >= 30) && s.chi < 70) return 'sanren';
    if (s.fu >= 55 && s.chi < 40) return 'jinbang';
    if (has(run, 'obey') || s.fu >= 40) return 'zhongju';
    return 'xuanya';
  },
};
