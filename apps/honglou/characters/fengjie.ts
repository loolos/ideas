import { tx } from '../../../shared/i18n';
import { has } from '../engine';
import type { CharacterDef } from '../types';

export const fengjie: CharacterDef = {
  id: 'fengjie',
  name: tx('王熙凤', 'Wang Xifeng'),
  epithet: tx('机关算尽', 'Too clever by half'),
  mechanic: tx('凡鸟偏从末世来', 'A phoenix in a falling age'),
  howTo:
    tx('你是荣国府的琏二奶奶，一府上下的家都在你手里当着。从协理宁国府到抄家那一夜，十回里每一回都有三条路：怎么花银子，怎么待人，怎么护住自己。走到哪一步，由你。', 'You are the wife of Jia Lian and run the whole Rong mansion. From the great funeral to the night of the raid, ten parts give you three roads each: how to use silver, how to treat people, how to protect yourself. How far you get is up to you.'),
  stats: [
    { key: 'yin', label: tx('银两', 'Silver'), max: 100, bad: 'low' },
    { key: 'wei', label: tx('威权', 'Power'), max: 100, bad: 'low' },
    { key: 'xin', label: tx('人心', 'Goodwill'), max: 100, bad: 'low' },
    { key: 'bing', label: tx('病体', 'Illness'), max: 100, bad: 'high' },
    { key: 'zui', label: tx('罪证', 'Evidence'), max: 40, hidden: true },
  ],
  initial: { yin: 60, wei: 50, xin: 50, bing: 10, zui: 0 },
  perTurn: { yin: -3, bing: 4 },
  events: [
    {
      id: 'liulao1',
      title: tx('刘姥姥一进荣国府', 'Granny Liu’s first visit'),
      chapter: tx('第六回', 'Chapter 6'),
      text: tx('一个乡下老妪带着外孙板儿，七拐八绕寻到你院里，说是王家的远亲，话未出口脸先红了。你端着手炉，慢慢拨那灰，心里早明白她是来打秋风的。', 'An old countrywoman with her grandson Ban’er has found her way to you, claiming to be distant kin and blushing before she speaks. You stir the ash in your hand-warmer. You know she has come for money.'),
      options: [
        {
          label: tx('给她二十两银子，再添一吊雇车钱', 'Give twenty taels, and cash for a cart'),
          canon: true,
          result: tx('「这是给丫头们做衣裳的二十两，你先拿去。」刘姥姥千恩万谢地去了，这份人情，你记下，她也记下了。', '“This was twenty taels for the maids’ clothes. Take it.” Granny Liu thanks you a thousand times. You will remember the favour, and so will she.'),
          effects: { yin: -5, xin: 6 },
          flag: 'liulao',
        },
        {
          label: tx('打发几百钱了事', 'Send her off with a few hundred cash'),
          result: tx('几百钱也是钱。老妪讪讪地去了，府里的人只道二奶奶还算周全。', 'A little money is still money. The old woman leaves, embarrassed, and people say you did what was proper.'),
          effects: { yin: -1, xin: -1 },
        },
        {
          label: tx('叫周瑞家的回了，说今日不得闲', 'Have her told you are busy today'),
          result: tx('你连面也没露。下人们看在眼里：二奶奶的门槛，不是谁都跨得进的。', 'You don’t even show your face. The servants see that not everyone gets past your door.'),
          effects: { wei: 3, xin: -4 },
        },
      ],
    },
    {
      id: 'jiarui',
      title: tx('毒设相思局', 'A trap for a fool'),
      chapter: tx('第十一至十二回', 'Chapters 11–12'),
      text: tx('贾瑞在宁府园中拦住你，眼神黏腻，言语轻薄。你面上含笑，心里已经冷了半截。这人若不给些教训，日后只怕更不成体统。', 'Jia Rui stops you in the Ning garden with greasy looks and shameless words. You smile, but inside you turn cold. If he isn’t taught a lesson, he will only get worse.'),
      options: [
        {
          label: tx('假意相约，设局狠狠惩治', 'Pretend to agree, then punish him hard'),
          canon: true,
          result: tx('穿堂里一夜寒风，一桶屎尿，一张欠条。贾瑞从此病倒，府里再没人敢对你动歪心思。', 'A freezing night in a passage, a bucket of filth, a forced debt note. Jia Rui falls ill, and nobody in the house dares try anything with you again.'),
          effects: { wei: 6, xin: -3 },
        },
        {
          label: tx('告知尤氏，叫他家里严加管束', 'Tell Lady You to have him kept in hand'),
          result: tx('尤氏应了，贾代儒把孙子打了一顿。事情悄悄过去，你落了个识大体的名声。', 'She agrees, and his grandfather beats him. It passes quietly, and people call you sensible.'),
          effects: { wei: 2, xin: 3 },
        },
        {
          label: tx('一笑置之，避开便是', 'Laugh it off and avoid him'),
          result: tx('你躲了几回，他倒越发胆大。底下人窃窃私语，说二奶奶也有拿不住的人。', 'You dodge him, and he only grows bolder. The servants whisper that there is someone even you can’t control.'),
          effects: { wei: -5 },
        },
      ],
    },
    {
      id: 'xieli',
      title: tx('协理宁国府', 'Running the Ning mansion'),
      chapter: tx('第十三至十四回', 'Chapters 13–14'),
      text: tx('秦可卿殁了，宁府上下乱作一团。贾珍亲来求你过去理事，那边仆妇懒散惯了，冒领的、推诿的、偷闲的，样样都有。这是你立威的时候，也是累死人的差事。', 'Qin Keqing is dead and the Ning mansion is in chaos. Jia Zhen begs you to take charge. The servants there are lazy, they steal and dodge work. It is your chance to show your power, and a job that could kill you.'),
      options: [
        {
          label: tx('立下规矩，迟到者当众打二十板', 'Set rules, and flog latecomers in public'),
          canon: true,
          result: tx('头一日便打了一个。此后点卯无人敢迟，宁府众人都知道了凤姐的厉害。只是你回来时，腰都直不起了。', 'One is flogged on the first day, and after that no one dares be late. The whole Ning mansion knows your strength. But you come home hardly able to stand.'),
          effects: { wei: 12, xin: -6, bing: 6 },
        },
        {
          label: tx('宽严相济，按册分派各司其职', 'Be firm but fair; give each a task'),
          result: tx('你把人分作几班，各管一摊，赏罚分明。丧事办得体面，两府都赞你能干。', 'You divide them into teams with clear duties, rewards and penalties. The funeral is splendid, and both houses praise you.'),
          effects: { wei: 6, xin: 3, bing: 4 },
        },
        {
          label: tx('推说身子不爽，不去揽这差事', 'Say you are unwell and decline'),
          result: tx('你歇了个把月，倒是养得脸色红润。只是老太太面前，少了一回出头的机会。', 'You rest for a month and your colour returns. But you lost a chance to shine before Grandmother Jia.'),
          effects: { wei: -6, bing: -3 },
        },
      ],
    },
    {
      id: 'tiekansi',
      title: tx('弄权铁槛寺', 'Power for sale at the temple'),
      chapter: tx('第十五回', 'Chapter 15'),
      text: tx('送殡歇在馒头庵，老尼净虚凑过来，说长安有户张家想退了守备家的亲，求府里修书一封，事成谢银三千两。你本不信什么阴司报应，这三千两又来得太容易。', 'During the funeral you stay at a convent. The old abbess says a family wants to break off a match with an officer’s son, and will pay three thousand taels for a letter from your house. You don’t believe in hell, and the money is so easy.'),
      options: [
        {
          label: tx('收下三千两，借贾琏名帖修书', 'Take it, and write in Jia Lian’s name'),
          canon: true,
          result: tx('书信一到，守备家只得退亲。银子落了袋，你却不知，那一对年轻人日后双双寻了短见。', 'One letter, and the officer must give up the match. The silver is yours. You don’t know that the young couple will later kill themselves.'),
          effects: { yin: 20, wei: 4, zui: 3 },
        },
        {
          label: tx('一口回绝，不沾这浑水', 'Refuse flatly'),
          result: tx('净虚碰了一鼻子灰。你心里倒也清净，只是那三千两，想起来终究有些可惜。', 'The abbess leaves empty-handed. Your heart is light, though you do think of those three thousand now and then.'),
          effects: { xin: 3 },
        },
        {
          label: tx('只收一千两，叫人去说合说合', 'Take one thousand and have a word said'),
          result: tx('你只托人递了句话，事情没办利落，银子却也收了一千。', 'You only pass on a message. The matter isn’t quite settled, but you have a thousand taels.'),
          effects: { yin: 8, zui: 2 },
        },
      ],
    },
    {
      id: 'liulao2',
      title: tx('刘姥姥二进 · 巧姐得名', 'Granny Liu returns · Qiaojie’s name'),
      chapter: tx('第四十二回', 'Chapter 42'),
      text: tx('刘姥姥又来了，这回带了满车瓜菜，把老太太哄得前仰后合。你的大姐儿生得弱，正愁没个好名字压一压。', 'Granny Liu is back with a cart of vegetables and makes Grandmother Jia rock with laughter. Your little girl is sickly and needs a lucky name.'),
      options: [
        {
          label: tx('请姥姥给大姐儿取个名字', 'Ask Granny to name your daughter'),
          canon: true,
          result: tx('「就叫她巧哥儿。日后遇难成祥，逢凶化吉，都从这巧字上来。」你听了，心里莫名一动。', '“Call her Qiao, ‘lucky chance’. Whatever trouble comes, luck will turn it to good.” Something stirs in your heart.'),
          effects: { xin: 4 },
          flag: 'qiaojie',
        },
        {
          label: tx('留她多住几日，陪老太太取乐', 'Keep her a few days to amuse the Old Lady'),
          result: tx('一连几日笑声不断，老太太高兴，你也跟着得了脸面。', 'Days of laughter. Grandmother Jia is happy, and some of the credit is yours.'),
          effects: { wei: 3, xin: 2 },
        },
        {
          label: tx('备些东西，早早打发她回去', 'Give her some things and send her home'),
          result: tx('你忙着理家，没空陪一个村妪说笑。刘姥姥识趣地走了。', 'You are too busy to joke with a village woman. Granny Liu takes the hint and goes.'),
          effects: { xin: -3 },
        },
      ],
    },
    {
      id: 'shengri',
      title: tx('变生不测凤姐泼醋', 'A birthday turned sour'),
      chapter: tx('第四十四回', 'Chapter 44'),
      text: tx('生辰酒吃到一半，你回房歇息，却撞见贾琏和鲍二家的在屋里，满口说着巴不得你早死。你手里的帕子都攥皱了。', 'Halfway through your birthday feast you go to your room to rest, and find Jia Lian with Bao Er’s wife, saying how they wish you would die soon. You crush your handkerchief in your hand.'),
      options: [
        {
          label: tx('当场打进去，大闹一场', 'Burst in and make a scene'),
          canon: true,
          result: tx('一屋子砸得稀烂，平儿也挨了打。闹到老太太跟前，贾琏灰头土脸地赔了罪。你出了气，也伤了身。', 'The room is wrecked, and Ping’er gets hit too. Before Grandmother Jia, Jia Lian has to apologise. You have vented your anger, and hurt your health.'),
          effects: { wei: 4, xin: -6, bing: 5 },
        },
        {
          label: tx('忍住，回去哭给老太太听', 'Hold back, and cry to Grandmother Jia'),
          result: tx('老太太做主，第二日贾琏当众给你作揖赔礼。众人都说，二奶奶受了委屈。', 'She takes your side, and next day Jia Lian bows to you before everyone. People say you were wronged.'),
          effects: { xin: 4, bing: 3 },
        },
        {
          label: tx('一声不响，暗暗记下这笔账', 'Say nothing, and remember it'),
          result: tx('你转身走了，谁也不知道你看见了什么。只是从那天起，你看贾琏的眼神变了。', 'You turn and go. No one knows what you saw. But from that day you look at Jia Lian differently.'),
          effects: { wei: 3, xin: -2 },
        },
      ],
    },
    {
      id: 'xiaoyue',
      title: tx('小月', 'A lost child'),
      chapter: tx('第五十五回', 'Chapter 55'),
      text: tx('年下事多，你一个月没好好歇过，竟小产了。太医说须静养一两个月，可府里大小事务，离了你只怕要乱。', 'The new year brings too much work. After a month without rest you miscarry. The doctor orders a month or two in bed, but without you the house may fall apart.'),
      options: [
        {
          label: tx('硬撑着照旧理事', 'Carry on as before'),
          result: tx('你躺在床上也要听人回话，一样一样地批。府里没乱，你的脸色却一天比一天黄。', 'You hear reports in bed and decide each one. The house stays in order, while your face grows more sallow by the day.'),
          effects: { wei: 6, bing: 15 },
        },
        {
          label: tx('交给探春、李纨、宝钗暂管', 'Hand it to Tanchun, Li Wan and Baochai'),
          canon: true,
          result: tx('三姑娘竟管得井井有条，还兴了几样新利。你躺着听说，又喜又有些不是滋味。', 'Tanchun runs things beautifully and even brings in new savings. Lying there, you are glad, and a little sour.'),
          effects: { bing: -10, wei: -5 },
        },
        {
          label: tx('一面养病，一面叫平儿传话', 'Rest, and send orders through Ping’er'),
          result: tx('大事你拿主意，小事平儿料理。病好得慢些，权柄却没丢。', 'You decide the big things, Ping’er the small. You heal more slowly, but keep your power.'),
          effects: { bing: -4, wei: 1 },
        },
      ],
    },
    {
      id: 'youerjie',
      title: tx('尤二姐', 'You Erjie'),
      chapter: tx('第六十八至六十九回', 'Chapters 68–69'),
      text: tx('贾琏在外头偷偷娶了尤二姐，安置在小花枝巷。消息传到你耳中时，那边已经过了大半年的日子。', 'Jia Lian has secretly married You Erjie and keeps her in a side street. By the time you hear of it, they have lived there for over half a year.'),
      options: [
        {
          label: tx('笑脸接她进府，再借秋桐的刀', 'Welcome her, then let Qiutong wound her'),
          canon: true,
          result: tx('你把她接进来，好吃好喝，背地里却叫秋桐日日辱骂。尤二姐吞金那夜，你在屋里念了一声佛。', 'You bring her in and treat her well in public, while Qiutong insults her every day. The night You Erjie swallows gold, you murmur a prayer in your room.'),
          effects: { wei: 6, xin: -10, zui: 3 },
        },
        {
          label: tx('接进府来，好生相待', 'Take her in and treat her kindly'),
          result: tx('你压下心头那口气，真心待她。下人们都说二奶奶变了，贾琏也对你敬重了几分。', 'You swallow your anger and are truly good to her. The servants say you have changed, and Jia Lian respects you more.'),
          effects: { xin: 8, wei: -6 },
        },
        {
          label: tx('大闹宁国府，讹一笔银子', 'Storm the Ning mansion for money'),
          result: tx('你哭着撞进尤氏怀里，又是骂又是闹，末了贾珍赔出五百两银子。', 'You throw yourself on Lady You, weeping and cursing, until Jia Zhen pays five hundred taels.'),
          effects: { yin: 10, wei: 4, xin: -5, zui: 2 },
        },
      ],
    },
    {
      id: 'chaojian',
      title: tx('抄检大观园', 'Raid on the garden'),
      chapter: tx('第七十四回', 'Chapter 74'),
      text: tx('园里拾出一个绣春囊，太太气得发抖，命你带人连夜抄检。王善保家的跃跃欲试，各房姑娘们却都还睡着。', 'An indecent purse has been found in the garden. Lady Wang shakes with anger and orders you to search it tonight. Wang Shanbao’s wife can’t wait. The girls are all asleep.'),
      options: [
        {
          label: tx('亲自领头，一处处狠抄', 'Lead the search yourself, and be thorough'),
          result: tx('箱笼翻得满地。探春当众给了王善保家的一耳光，冷冷看你。你知道，这园子的心散了。', 'Trunks are emptied on the floor. Tanchun slaps Wang Shanbao’s wife and looks at you coldly. You know the heart of this garden is broken.'),
          effects: { wei: 6, xin: -8 },
        },
        {
          label: tx('虚应故事，护着姑娘们', 'Go through the motions; shield the girls'),
          canon: true,
          result: tx('你只叫人随便翻翻，遇着姑娘们的东西便说「这是小姐的，不必看」。太太那里交了差，园里人也记你的好。', 'You have things turned over lightly, and leave anything that belongs to a young lady. Lady Wang is satisfied, and the garden is grateful.'),
          effects: { xin: 6, wei: -3 },
        },
        {
          label: tx('推说身上不好，叫王善保家的自去', 'Say you are ill and let the others go'),
          result: tx('你躲在屋里，听着外头吵吵嚷嚷。抄得一团糟，罪名却也落不到你头上。', 'You stay in and listen to the shouting. It is a mess, but nobody can blame you.'),
          effects: { bing: -3, wei: -4 },
        },
      ],
    },
    {
      id: 'qingdao',
      title: tx('大厦将倾', 'The great house leans'),
      chapter: tx('第一百零五回前', 'Before chapter 105'),
      text: tx('宫里元妃薨了，外头风声一日紧过一日。有人说朝中在查贾家的旧账。你翻着那几本放利钱的私账，烛火在纸上一跳一跳。', 'The Imperial Consort is dead, and the rumours grow. Someone at court is looking into the Jias. You turn the pages of your secret loan books while the candle flickers.'),
      options: [
        {
          label: tx('照旧放利，撑住这个门面', 'Keep lending, to keep up the front'),
          canon: true,
          result: tx('门面要紧，银子更要紧。你把私账锁进箱底，又放出去一笔。', 'Appearances matter, and silver matters more. You lock the books away and make another loan.'),
          effects: { yin: 15, zui: 3 },
        },
        {
          label: tx('停了利钱，把巧姐托给刘姥姥', 'Stop, and entrust Qiaojie to Granny Liu'),
          result: tx('你连夜收回了能收的利钱，烧了私账，又悄悄托人给刘姥姥捎了信。', 'Overnight you call in what you can, burn the books, and send a message to Granny Liu.'),
          effects: { yin: -15 },
          flag: 'retreat',
        },
        {
          label: tx('拼尽气力，上下周旋', 'Use all your strength to win friends'),
          result: tx('你四处打点，赔笑求情，人前强撑，人后咯血。', 'You pay, smile and plead everywhere. In company you stand straight; alone you cough blood.'),
          effects: { wei: 5, xin: 5, bing: 10 },
        },
      ],
    },
  ],
  endings: [
    {
      id: 'lihuan',
      title: tx('历幻返金陵', 'Back to Jinling'),
      source: tx('程高本', 'Full 120 chapters'),
      basis: tx('第一百零六、一百一十三至一百一十四回', 'Chapters 106, 113–114'),
      hint: tx('每回选标着「原作」的。', 'Always choose “As in the novel”.'),
      text: tx('抄家时，放利钱的文书一并抄了出来。你失了势，老太太也护不住你。一病不起之际，恍惚见秦可卿来引路，说该回金陵去了。众人只道二奶奶病死了，却不知你一身机关，原来都算给了别人。', 'The raid turns up your loan papers. Your power is gone, and even Grandmother Jia can’t shield you. As you lie dying you seem to see Qin Keqing, come to lead you back to Jinling. People say only that you died of illness. All your schemes, it turns out, served others.'),
      verse: tx('机关算尽太聪明，反算了卿卿性命。', 'So very clever at schemes, she schemed away her own life.'),
    },
    {
      id: 'kuxiang',
      title: tx('哭向金陵', 'Weeping toward Jinling'),
      source: tx('判词·脂批', 'Prophecy and notes'),
      basis: tx('据判词「一从二令三人木」与脂批推测', 'A guess from the prophecy verse about her and old commentary'),
      hint: tx('每回选标着「原作」的，只是「协理宁国府」选「推说身子不爽，不去揽这差事」。', 'Always choose “As in the novel”, except: at “Running the Ning mansion” choose “Say you are unwell and decline”.'),
      text: tx('罪证一桩桩败露，贾琏一纸休书，你抱着巧姐哭回金陵王家。昔日脂粉堆里杀伐决断的凤辣子，到头来连个落脚处，也要看人眼色。', 'One proof after another comes to light. Jia Lian writes a letter of divorce, and you go weeping back to your family in Jinling with Qiaojie. The woman who once ruled a mansion must now watch others’ faces for a place to sleep.'),
      verse: tx('一从二令三人木，哭向金陵事更哀。', 'First he obeyed, then commanded, then cast her off; weeping toward Jinling, sadder still.'),
    },
    {
      id: 'tuiyin',
      title: tx('急流勇退', 'Out before the flood'),
      source: tx('架空', 'What if'),
      basis: tx('提前停贷、罪证未露时可得', 'For ending the loans in time, with nothing yet exposed'),
      hint: tx('每回选标着「原作」的，只是「尤二姐」选「接进府来，好生相待」，「大厦将倾」选「停了利钱，把巧姐托给刘姥姥」。', 'Always choose “As in the novel”, except: at “You Erjie” choose “Take her in and treat her kindly”; at “The great house leans” choose “Stop, and entrust Qiaojie to Granny Liu”.'),
      text: tx('你在大厦倾颓之前停了利钱，把账目一笔笔理清，又把巧姐托付给乡下的刘姥姥。官差来时，账上竟无一处可拿的错。你带着平儿回到金陵，种几亩薄田，夜里倒也睡得安稳。', 'You stop lending before the house falls, clear every account, and entrust Qiaojie to Granny Liu. When the officers come, they find nothing wrong. You go home to Jinling with Ping’er, farm a few acres, and sleep soundly.'),
      verse: tx('收拾机关归故里，一犁春雨胜珠围。', 'Schemes packed away, she goes home; a field of spring rain beats a hall of pearls.'),
    },
    {
      id: 'zhongxing',
      title: tx('中兴荣府', 'The house restored'),
      source: tx('架空', 'What if'),
      basis: tx('银两、威权、人心俱足且手脚干净时可得', 'For silver, power and goodwill together, with clean hands'),
      hint: tx('每回选标着「原作」的，只是「尤二姐」选「接进府来，好生相待」，「大厦将倾」选「拼尽气力，上下周旋」。', 'Always choose “As in the novel”, except: at “You Erjie” choose “Take her in and treat her kindly”; at “The great house leans” choose “Use all your strength to win friends”.'),
      text: tx('银钱、威权、人心，你竟三样都攥在了手里，账上清清白白。贾府没有败。老太太临终把对牌交到你手里：「这个家，从此是你的了。」', 'Silver, power and goodwill: you hold all three, and your books are clean. The Jias do not fall. On her deathbed Grandmother Jia puts the household seals in your hand. “From now on this house is yours.”'),
      verse: tx('脂粉丛中真宰相，一身撑起百年家。', 'A true minister among silks and powder, she held up a hundred-year house alone.'),
    },
  ],
  whisper: (run) => {
    if (run.stats.zui >= 5) return tx('平儿压低了声音：「奶奶，外头放的那些利钱，怕是有人在打听了。」', 'Ping’er lowers her voice. “Madam, someone has been asking about those loans.”');
    if (run.stats.bing >= 75) return tx('你对着镜子，见自己两颊蜡黄，眼下青黑。', 'In the mirror your cheeks are sallow, with dark shadows under the eyes.');
    return null;
  },
  earlyEnd: (run) => (run.stats.bing >= 100 ? 'lihuan' : null),
  resolveEnding: (run) => {
    const s = run.stats;
    if (s.yin >= 40 && s.wei >= 60 && s.xin >= 55 && s.zui <= 3) return 'zhongxing';
    if (has(run, 'retreat') && s.zui < 6) return 'tuiyin';
    // Exposed but still on her feet: divorced (判词). Worn out by illness: dies (程高本).
    if (s.zui >= 6 && s.bing < 45) return 'kuxiang';
    return 'lihuan';
  },
};
