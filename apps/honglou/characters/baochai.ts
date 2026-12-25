import { tx } from '../../../shared/i18n';
import { has } from '../engine';
import type { CharacterDef } from '../types';

export const baochai: CharacterDef = {
  id: 'baochai',
  name: tx('薛宝钗', 'Xue Baochai'),
  epithet: tx('金簪雪里', 'A gold hairpin in the snow'),
  mechanic: tx('可叹停机德', 'Virtue to be pitied'),
  howTo:
    tx('你是薛家的宝姑娘，端庄稳重，人人称赞。八回里每一回三种做法：顺着本心，顾全体面，还是两头周全。金玉良缘到底是福是祸，看你怎么走。', 'You are Baochai of the Xue family, calm and proper, praised by all. In eight parts you choose each time: follow your heart, keep up appearances, or balance the two. Is the match of gold and jade a blessing or a curse? That depends on you.'),
  stats: [
    { key: 'ben', label: tx('本心', 'Heart'), max: 100 },
    { key: 'ti', label: tx('体面', 'Propriety'), max: 100 },
    { key: 'de', label: tx('才德', 'Talent'), max: 100 },
    { key: 'wan', label: tx('冷香丸', 'Cold Scent Pills'), max: 3, bad: 'low' },
    { key: 'shi', label: tx('失衡', 'Off balance'), max: 20, hidden: true },
  ],
  initial: { ben: 40, ti: 40, de: 30, wan: 3, shi: 0 },
  whisper: (run) => {
    const gap = run.stats.ti - run.stats.ben;
    if (gap > 10) return tx('莺儿悄悄说：「姑娘近来越发像个大人了，倒少见姑娘笑。」', 'Ying’er whispers, “You seem so grown-up lately, miss. We hardly see you smile.”');
    if (gap < -10) return tx('薛姨妈叹道：「我的儿，你如今也有自己的心思了。」', 'Aunt Xue sighs. “My child, you have a mind of your own now.”');
    return null;
  },
  events: [
    {
      id: 'jinjing',
      title: tx('随母进京', 'To the capital with Mother'),
      chapter: tx('第四回', 'Chapter 4'),
      text: tx('哥哥打死了人，一家子借着送你待选的由头进京，住进了荣府梨香院。你原是要入宫的，如今却要在这府里先住下来。', 'Your brother has beaten a man to death. The family travels to the capital, saying you are to be considered for the palace, and moves into Pear Fragrance Court in the Rong mansion. You were meant for the palace, but for now you live here.'),
      options: [
        {
          label: tx('安分随时，处处周到', 'Take things as they come, kind to all'),
          canon: true,
          result: tx('不上一月，府里上下都说薛姑娘行为豁达、随分从时，连小丫头们也爱和你顽。', 'Within a month everyone says Miss Xue is generous and easy to live with. Even the little maids love to play with you.'),
          effects: { ti: 6 },
        },
        {
          label: tx('和姐妹们一处说笑', 'Laugh and talk with the other girls'),
          result: tx('你同探春、湘云她们说说笑笑，倒像回到了小时候。', 'You chat and laugh with Tanchun and Xiangyun, as if you were a child again.'),
          effects: { ben: 6 },
        },
        {
          label: tx('替母亲照看家里的生意', 'Look after the family business for Mother'),
          result: tx('哥哥不管事，你悄悄把几处铺子的账理清了。', 'Your brother takes no interest, so you quietly put the accounts of several shops in order.'),
          effects: { de: 5, ti: 2 },
        },
      ],
    },
    {
      id: 'jinyu',
      title: tx('金玉之说', 'Talk of gold and jade'),
      chapter: tx('第八回', 'Chapter 8'),
      text: tx('宝玉来梨香院看你，非要瞧你项上的金锁。莺儿在一旁笑道：「这两句话，倒像和二爷玉上的是一对儿。」', 'Baoyu visits you and insists on seeing the gold locket at your neck. Ying’er laughs beside you. “Those two lines sound like a pair with the ones on the young master’s jade.”'),
      options: [
        {
          label: tx('由着莺儿说下去', 'Let Ying’er go on'),
          canon: true,
          result: tx('「不离不弃，芳龄永继。」宝玉念了两遍，笑道果然是一对儿。消息不知怎的，传遍了两府。', '“Never leave, never abandon, and your years shall last.” Baoyu reads it twice and laughs that it is indeed a pair. Somehow the news spreads through both mansions.'),
          effects: { ti: 8 },
        },
        {
          label: tx('嗔莺儿，掩住金锁', 'Scold Ying’er and cover the locket'),
          result: tx('你红了脸，叫莺儿去倒茶。黛玉恰好走来，看了你一眼。', 'You blush and send Ying’er for tea. Just then Daiyu walks in and gives you a look.'),
          effects: { ben: 5 },
        },
        {
          label: tx('大大方方给他看，只当是个玩物', 'Show it openly, as a mere trinket'),
          result: tx('你笑说是个和尚给的，不过图个吉利，倒叫这事显得平常了。', 'You laugh that a monk gave it to you for luck, and the matter seems quite ordinary.'),
          effects: { de: 3, ben: 3 },
        },
      ],
    },
    {
      id: 'pudie',
      title: tx('滴翠亭扑蝶', 'Chasing butterflies'),
      chapter: tx('第二十七回', 'Chapter 27'),
      text: tx('你追一双玉色蝴蝶到滴翠亭边，听见亭里小红和坠儿在说私话，又说要推开窗子看看外头有没有人。', 'You chase a pair of jade-coloured butterflies to Dripping Green Pavilion. Inside, the maids Xiaohong and Zhui’er are sharing secrets, and now they want to open the window to see if anyone is there.'),
      options: [
        {
          label: tx('故意放重脚步，喊一声「颦儿」', 'Step loudly and call “Daiyu!”'),
          canon: true,
          result: tx('「颦儿，我看你往哪里藏！」两个丫头吓了一跳，只当是林姑娘听了去。你脱了身，心里却有些不安。', '“Daiyu, I see where you’re hiding!” The maids are startled and think Miss Lin heard them. You are out of it, but you feel uneasy.'),
          effects: { ti: 6, de: -2 },
        },
        {
          label: tx('装没听见，悄悄走开', 'Pretend you heard nothing and slip away'),
          result: tx('你把扇子收起来，绕路回去了。那双蝴蝶飞过了池子。', 'You fold your fan and go back another way. The butterflies fly off over the pond.'),
          effects: { ben: 4 },
        },
        {
          label: tx('出声劝她们几句', 'Go in and give them some advice'),
          result: tx('你进去说了几句规矩话，两个丫头又羞又怕，再三谢你。', 'You say a few words about good conduct. Ashamed and frightened, the two maids thank you again and again.'),
          effects: { de: 4, ti: 3 },
        },
      ],
    },
    {
      id: 'hongshe',
      title: tx('羞笼红麝串', 'The red musk beads'),
      chapter: tx('第二十八回', 'Chapter 28'),
      text: tx('元妃端午赏节礼，独你和宝玉的一样，旁人都没有。你心里越发没意思起来，宝玉却非要看你腕上笼着的红麝串子。', 'The Imperial Consort sends festival gifts. Only yours match Baoyu’s; nobody else’s do. It makes you feel awkward, and now Baoyu insists on seeing the red musk beads on your wrist.'),
      options: [
        {
          label: tx('戴着红麝串，褪下来给他看', 'Wear them, and slip them off to show him'),
          canon: true,
          result: tx('你生得肌肤丰泽，一时褪不下来。宝玉看着你的手臂，竟呆了。', 'Your arm is soft and full, and the beads won’t come off at once. Baoyu stares at your arm, quite lost.'),
          effects: { ti: 8 },
        },
        {
          label: tx('收进匣子里，不戴', 'Put them in a box and don’t wear them'),
          result: tx('你把红麝串锁进匣子。有些恩典，戴在身上太重了。', 'You lock the beads away. Some favours are too heavy to wear.'),
          effects: { ben: 6 },
        },
        {
          label: tx('送去给黛玉', 'Send them to Daiyu'),
          result: tx('黛玉没要，倒对你笑了一笑。那一笑，比收下还难得。', 'Daiyu doesn’t take them, but she smiles at you. That smile is rarer than if she had.'),
          effects: { ben: 4, de: 3 },
        },
      ],
    },
    {
      id: 'pangxie',
      title: tx('螃蟹宴', 'The crab feast'),
      chapter: tx('第三十七回', 'Chapter 37'),
      text: tx('湘云要做东起诗社，可她在家里做不得主，一个月几串钱的月例，哪里够请客。', 'Xiangyun wants to host the poetry club, but at home she has no say, and her few strings of cash a month will never pay for guests.'),
      options: [
        {
          label: tx('替她张罗，从自家铺子里要螃蟹', 'Arrange it for her, with crabs from your shops'),
          canon: true,
          result: tx('几大篓肥螃蟹、几坛好酒，请了老太太和满园子的人。湘云感激得什么似的。', 'Baskets of fat crabs and jars of good wine, for Grandmother Jia and the whole garden. Xiangyun is more grateful than she can say.'),
          effects: { de: 6, ti: 4 },
        },
        {
          label: tx('叫她自己量力而行', 'Tell her to do what she can afford'),
          result: tx('湘云办了个小小的社，几样点心，倒也尽兴。', 'Xiangyun holds a small gathering with a few sweets, and it is still good fun.'),
          effects: { ben: 4 },
        },
        {
          label: tx('拉黛玉一同凑份子', 'Get Daiyu to share the cost with you'),
          result: tx('三个人凑了一桌，你和黛玉头一回一同做东。', 'The three of you pay for one table. It is the first time you and Daiyu have been hosts together.'),
          effects: { ben: 3, de: 3 },
        },
      ],
    },
    {
      id: 'lanyan',
      title: tx('兰言解疑癖', 'Kind words clear old doubts'),
      chapter: tx('第四十二回', 'Chapter 42'),
      text: tx('行酒令时黛玉随口说了《西厢》《牡丹亭》里的句子，旁人没留意，你却听出来了。散了席，你叫她到蘅芜苑来。', 'During a drinking game Daiyu let slip lines from plays that girls should not read. No one noticed but you. Afterwards you ask her to come to your rooms.'),
      options: [
        {
          label: tx('推心置腹，说自己小时候也偷看过', 'Admit you read them in secret as a child'),
          canon: true,
          result: tx('「我也是个淘气的。」你把小时候的事说了，黛玉垂头吃茶，心下暗伏。从此你们好了。', '“I was a naughty one too.” You tell her about your childhood. Daiyu bows her head over her tea and is won over. From then on you are friends.'),
          effects: { ben: 5, de: 5 },
        },
        {
          label: tx('讲一番女孩儿家的道理', 'Lecture her on how girls should behave'),
          result: tx('你说得句句在理，黛玉也应着。只是说完了，屋里静得很。', 'Every word is reasonable, and Daiyu agrees. But when you finish, the room is very quiet.'),
          effects: { ti: 6, de: 2 },
        },
        {
          label: tx('一笑放过，不提此事', 'Smile and let it pass'),
          result: tx('你只当没听见。各人有各人的书，各人有各人的心。', 'You act as if you heard nothing. Everyone has their own books, and their own heart.'),
          effects: { ben: 2 },
        },
      ],
    },
    {
      id: 'gege',
      title: tx('哥哥的话', 'What your brother said'),
      chapter: tx('第三十四回', 'Chapter 34'),
      text: tx('宝玉挨了打，薛蟠疑心是自己连累的，急得口不择言：「你那金要拣有玉的才可配，你留了心，见宝玉有那劳什子，你自然如今行动护着他。」', 'Baoyu has been beaten and people suspect your brother. Upset, Xue Pan blurts out, “Your gold must be matched with jade. You’ve seen he has that wretched thing, so of course you take his side!”'),
      options: [
        {
          label: tx('回房哭了一夜', 'Go back and cry all night'),
          canon: true,
          result: tx('次日眼睛肿着去请安，黛玉在背后说你「便是哭出两缸眼泪来，也医不好棒疮」。你听见了，没回头。', 'Next day you go to pay your respects with swollen eyes. Behind you Daiyu says, “Even two vats of tears won’t cure the marks of a beating.” You hear it, and don’t look back.'),
          effects: { ben: 8 },
        },
        {
          label: tx('照常梳洗请安', 'Dress and pay your respects as usual'),
          result: tx('你像什么都没发生过一样，到老太太和太太跟前去了。只有莺儿知道你一夜没睡。', 'You go to Grandmother Jia and Lady Wang as if nothing had happened. Only Ying’er knows you didn’t sleep.'),
          effects: { ti: 6, de: 3 },
        },
        {
          label: tx('劝母亲好生管教哥哥', 'Urge Mother to keep him in check'),
          result: tx('你说话不重，薛姨妈却听进去了。薛蟠第二日给你赔了不是，还要给你打新项圈。', 'You speak gently, but Aunt Xue listens. Next day Xue Pan apologises and offers to have a new necklace made for you.'),
          effects: { de: 5, ti: 2 },
        },
      ],
    },
    {
      id: 'dali',
      title: tx('出闺成大礼', 'The wedding'),
      chapter: tx('第九十七回', 'Chapter 97'),
      text: tx('贾府来提亲，太太和姨妈都已说定了。宝玉病得糊里糊涂，林姑娘那边听说也病重了。母亲问你的意思，你低着头，手里的帕子绞了又绞。', 'The Jias have proposed, and the mothers have settled it. Baoyu is ill and confused, and Miss Lin is said to be gravely ill too. Your mother asks what you think. You look down and twist your handkerchief.'),
      options: [
        {
          label: tx('母亲做主，我无话说', 'Mother decides; I have nothing to say'),
          canon: true,
          result: tx('「女儿家的终身，原该由父母做主。」你说完，便回房去了。', '“A daughter’s marriage is for her parents to decide.” With that, you go back to your room.'),
          effects: { ti: 6 },
        },
        {
          label: tx('推了这门亲事', 'Refuse the marriage'),
          result: tx('「这金玉之说，原是外人编的。」母亲愣了半晌，到底依了你。', '“This talk of gold and jade was made up by others.” Your mother is silent for a long time, and in the end she agrees.'),
          effects: { ben: 10 },
          flag: 'refuse',
        },
        {
          label: tx('先等宝玉病好，问他自己的意思', 'Wait till Baoyu is well, and ask him'),
          result: tx('你托人传话：等宝玉醒过来，再说不迟。', 'You send word: when Baoyu is himself again, there will be time to talk.'),
          effects: { ben: 4, ti: 4 },
        },
      ],
    },
  ],
  endings: [
    {
      id: 'jinyu',
      title: tx('金玉成婚', 'The match of gold and jade'),
      source: tx('程高本', 'Full 120 chapters'),
      basis: tx('第九十七至九十八、一百一十九至一百二十回', 'Chapters 97–98, 119–120'),
      hint: tx('每回选标着「原作」的。', 'Always choose “As in the novel”.'),
      text: tx('盖头掀开，宝玉见是你，哭着要找林妹妹。后来他中了举，却在考场外随一僧一道走了。你怀着他的孩子，守着这一座越来越空的院子，把家里的事一件件料理妥当。', 'The veil is lifted. Baoyu sees it is you and cries for Cousin Lin. Later he passes the imperial examination, then walks away from the hall with a monk and a priest. Carrying his child, you stay in an ever emptier house and put its affairs in order, one by one.'),
      verse: tx('纵然是齐眉举案，到底意难平。', 'Though we live side by side with all respect, the heart is not at peace.'),
    },
    {
      id: 'xuemai',
      title: tx('金簪雪里埋', 'Gold hairpin buried in snow'),
      source: tx('判词·脂批', 'Prophecy and notes'),
      basis: tx('据判词「金簪雪里埋」与脂批推测', 'A guess from the prophecy verse “a gold hairpin buried in snow” and old commentary'),
      hint: tx('每回选标着「原作」的，只是「金玉之说」选「嗔莺儿，掩住金锁」，「羞笼红麝串」选「收进匣子里，不戴」。', 'Always choose “As in the novel”, except: at “Talk of gold and jade” choose “Scold Ying’er and cover the locket”; at “The red musk beads” choose “Put them in a box and don’t wear them”.'),
      text: tx('成婚后家道一日不如一日，宝玉终究撒手走了。冬夜里你独坐灯下，金锁冰凉，窗外的雪一层一层压下来。好风终没有来。', 'After the wedding the family grows poorer each year, and at last Baoyu lets go of everything and leaves. On a winter night you sit alone by the lamp, the gold locket ice-cold, snow pressing down layer on layer. The good wind never came.'),
      verse: tx('可叹停机德，堪怜咏絮才。玉带林中挂，金簪雪里埋。', 'Pity the virtue, pity the gift for verse: a jade belt hangs in the wood, a gold pin lies in the snow.'),
    },
    {
      id: 'hengwu',
      title: tx('蘅芜自持', 'A garden of her own'),
      source: tx('架空', 'What if'),
      basis: tx('推掉婚事、本心重于体面时可得', 'For turning down the marriage, with heart above propriety'),
      hint: tx('每回选标着「原作」的，只是「羞笼红麝串」选「收进匣子里，不戴」，「出闺成大礼」选「推了这门亲事」。', 'Always choose “As in the novel”, except: at “The red musk beads” choose “Put them in a box and don’t wear them”; at “The wedding” choose “Refuse the marriage”.'),
      text: tx('你推了金玉之说，回到薛家，把几处铺子都接了过来。有人说你傻，放着荣府的二奶奶不做。你只笑笑，在蘅芜苑带出来的那盆冷香草，年年开着白花。', 'You put an end to the talk of gold and jade, go home and take over the shops. Some call you a fool for giving up such a place. You only smile. The pot of cold-scented herbs you brought from the garden blooms white every year.'),
      verse: tx('任他金玉成虚话，自有冷香不染尘。', 'Let gold and jade be empty talk; my own cool scent stays free of dust.'),
    },
    {
      id: 'haofeng',
      title: tx('好风凭借力', 'Lifted by a good wind'),
      source: tx('架空', 'What if'),
      basis: tx('从未失衡、才德俱足时可得', 'For never losing your balance, with talent to match'),
      hint: tx('每回选标着「原作」的，只是「滴翠亭扑蝶」选「出声劝她们几句」，「哥哥的话」选「劝母亲好生管教哥哥」。', 'Always choose “As in the novel”, except: at “Chasing butterflies” choose “Go in and give them some advice”; at “What your brother said” choose “Urge Mother to keep him in check”.'),
      text: tx('你一路走来，本心与体面从没偏过。两府败落时，是你出面变卖产业、安顿老小，又替宝玉还清了外头的债。人都说薛家姑娘是真宰相之才。你想起那年的柳絮词，原来好风是要自己去借的。', 'Between heart and propriety you never once lost your balance. When both houses fall, it is you who sells the property, settles old and young, and pays Baoyu’s debts. People say you have a minister’s talent. You remember your willow-down poem: a good wind is something you must borrow yourself.'),
      verse: tx('好风凭借力，送我上青云。', 'Good wind, lend me your strength, and lift me to the blue sky.'),
    },
  ],
  resolveEnding: (run) => {
    const s = run.stats;
    if (s.de >= 50) return 'haofeng';
    if (has(run, 'refuse') && s.ben > s.ti) return 'hengwu';
    if (s.ti >= s.ben) return 'jinyu';
    return 'xuemai';
  },
};
