import { tx } from '../../../shared/i18n';
import type { Life, Tally } from '../types';

// Hidden leanings: min = how the people see him, guan = career.
const any = (t: Tally, ...flags: string[]) => flags.some((f) => t.flags.includes(f));

/** 陆怀安, an invented jinshi of 1070 who lives through Wang Anshi's reforms and their reversals. */
export const luhuaian: Life = {
  id: 'luhuaian',
  name: tx('陆怀安', 'Lu Huai’an'),
  role: tx('变法年间的新科进士', 'A new graduate in the years of reform'),
  era: tx('北宋 · 1070—1100', 'Northern Song China · 1070–1100'),
  intro: tx('你二十三岁，寒窗十年，刚走到殿试这一步。朝中正在变法，人人都要表态。', 'You are twenty-three. After ten years of hard study you have reached the last step, the palace examination. The court is in the middle of great reforms, and everyone must take a side.'),
  theme: 'song',
  cover: 'gate',
  factLabel: tx('史实', 'History'),
  note: tx('陆怀安是虚构的，他经历的诏令、灾荒和党争都是真事。', 'Lu Huai’an is invented. The edicts, disasters and party struggles he lives through are real.'),
  questions: [
    {
      title: tx('殿试', 'The palace examination'),
      year: tx('1070 年', '1070'),
      place: tx('汴京（今开封）', 'Bianjing (now Kaifeng)'),
      age: 23,
      scene: 'exam',
      text: tx('集英殿上，考题发下来，不考诗赋，只问治国之策。人人都知道，皇帝正用王安石变法。你提起笔。', 'In the palace hall the question is handed out: no poetry, only how to govern. Everyone knows the emperor is reforming the state through Wang Anshi. You raise your brush.'),
      options: [
        {
          label: tx('称颂革新，正合上意', 'Praise reform, as the emperor wishes'),
          result: tx('你写得痛快，名次也好。同榜有人向你道贺，也有人绕着你走。', 'You write with pleasure and rank high. Some graduates congratulate you. Some walk around you.'),
          effects: { guan: 2 },
          flag: 'praise',
          fact: tx('叶祖洽在策中批评祖宗之政「因循苟简」，得了第一。苏轼大为不满。', 'Ye Zuqia criticised the old ways in his paper as mere muddling along and came first. Su Shi was outraged.'),
        },
        {
          label: tx('直言新法的弊病', 'Say plainly what is wrong with the new laws'),
          result: tx('你的名次落到了后面。一位考官经过时低声说：「写得好，可惜了。」', 'Your rank falls to the back. An examiner passing by says softly, “Well written. What a pity.”'),
          effects: { min: 1, guan: -1 },
          flag: 'dissent',
          memo: 'frank',
        },
        {
          label: tx('只谈吏治，两边不沾', 'Write only about good officials, take no side'),
          result: tx('不高不低，中了。你松了口气，又觉得自己什么也没说。', 'Neither high nor low, but passed. You are relieved, and also feel you have said nothing at all.'),
          effects: { min: 1, guan: 1 },
          memo: 'mild',
        },
      ],
      fact: tx('熙宁三年殿试改考策问，新法成了考生绕不开的话题。', 'In 1070 the palace examination turned to questions of policy, and no candidate could avoid the new laws.'),
    },
    {
      title: tx('青苗钱', 'Green Sprouts loans'),
      year: tx('1071 年春', 'Spring 1071'),
      place: tx('京郊小县', 'A small county near the capital'),
      age: 24,
      scene: 'notice',
      text: tx('你到京郊小县做主簿。官府春天放贷，收成后加息二分收回，上司催你把钱都放出去。可百姓不太敢借。', 'You are registrar in a small county near the capital. The state lends money in spring and collects it after harvest with 20% interest. Your superior wants all of it lent out. But people hardly dare borrow.'),
      echoes: [
        { when: ['praise'], text: tx('殿试时，你刚称颂过这条新法。', 'In the examination you had just praised this very law.') },
        { when: ['frank'], text: tx('殿试时，你说的正是它的弊病。', 'In the examination you had written about exactly this.') },
      ],
      options: [
        {
          label: tx('按户摊派，凑足数目', 'Assign every household a share, meet the target'),
          result: tx('数目凑齐了，上司夸你能干。夜里有人往县衙门上泼了泥。', 'You meet the target, and your superior calls you capable. At night someone throws mud at the county gate.'),
          effects: { guan: 2, min: -2 },
          fact: tx('朝廷明令不许强派，地方上为了数目，仍有人这样做。', 'The court forbade forced loans, but some officials still used them to meet their numbers.'),
          memo: 'forced',
        },
        {
          label: tx('张榜三天，听凭自愿', 'Put up a notice for three days: only if you wish'),
          result: tx('榜下围了许多人，没有一个上前。你把榜收起来，如实上报。', 'Many gather round the notice, and no one steps forward. You take it down and report exactly that.'),
          effects: { min: 2, guan: -1 },
          fact: tx('陈留知县姜潜也这样做过，无人来借，他说「民不愿矣」，不久称病离任。', 'Jiang Qian, magistrate of Chenliu, did this too. No one came. “The people do not want it,” he said, and soon resigned, pleading illness.'),
        },
        {
          label: tx('挨家查问，只借给缺粮的', 'Go house to house, lend only to the hungry'),
          result: tx('你走坏了两双鞋。有个老农还钱时，多塞给你一把枣。', 'You wear out two pairs of shoes. When an old farmer pays his loan back he adds a handful of dates.'),
          effects: { min: 2 },
        },
      ],
      fact: tx('青苗法本想让农民少受高利贷盘剥，官府收息约二分。', 'The Green Sprouts law was meant to save farmers from loan sharks. The state took about 20% interest.'),
    },
    {
      title: tx('进京的人', 'On the way to the capital'),
      year: tx('1071 年夏', 'Summer 1071'),
      place: tx('京郊小县', 'A small county near the capital'),
      age: 24,
      scene: 'march',
      text: tx('几百个邻县农民路过你的县，要进京告状：官府把穷户划成富户，好多收免役钱，就是出钱代替当差。有人求你帮忙。', 'Hundreds of farmers from the next county pass through to complain in the capital: poor families were listed as rich, to make them pay more of the fee that replaces labour service. Some ask you for help.'),
      echoes: [
        { when: ['forced'], text: tx('春天你自己也摊派过，心里有点虚。', 'You forced loans on people yourself this spring, and feel uneasy.') },
      ],
      options: [
        {
          label: tx('替他们写状子', 'Write their petition'),
          result: tx('你写到半夜，没有署名。第二天，状子和人一起往京城去了。', 'You write until midnight and don’t sign it. Next day paper and people set off for the capital together.'),
          effects: { min: 2, guan: -1 },
          flag: 'dissent',
          memo: 'petition',
        },
        {
          label: tx('劝他们先回县里等', 'Ask them to go back and wait'),
          result: tx('一半人听了你的，另一半没有。后来得了公道的，是没有听的那一半。', 'Half of them listen to you, half don’t. The half that later gets justice is the half that didn’t.'),
          effects: { guan: 1, min: -1 },
        },
        {
          label: tx('先查自己县里有没有划错', 'First check your own county’s lists'),
          result: tx('你查出四十多户划高了，当场改了回来。邻县的人听说后，告状时多了一条底气。', 'You find over forty families ranked too high and correct them on the spot. The people of the next county hear of it, and have one more argument.'),
          effects: { min: 2 },
        },
      ],
      fact: tx('东明县民为此进京，直接找到王安石家门前。划错的户后来得到纠正。', 'The people of Dongming really went to the capital and straight to Wang Anshi’s door. The false rankings were later corrected.'),
    },
    {
      title: tx('表兄的茶', 'Your cousin’s tea'),
      year: tx('1072 年', '1072'),
      place: tx('汴京（今开封）', 'Bianjing (now Kaifeng)'),
      age: 25,
      scene: 'market',
      text: tx('京城新设市易务，官府赊货给商人，收息二分。表兄贩茶，想请你引荐，又怕还不上。', 'The capital has a new State Trade Office that gives merchants goods on credit at 20% interest. Your cousin sells tea and wants you to recommend him, but fears he can’t pay it back.'),
      options: [
        {
          label: tx('替他引荐', 'Recommend him'),
          result: tx('表兄头一年赚了，给你送来一车好茶。你收下一包，其余退了。', 'In the first year your cousin makes a profit and sends you a cartload of good tea. You keep one packet and return the rest.'),
          effects: { guan: 1 },
          memo: 'cousin',
        },
        {
          label: tx('劝他别碰官家的钱', 'Tell him to keep away from state money'),
          result: tx('表兄怪你胆小，仍做他的小买卖。逢年过节，他照样来喝酒。', 'Your cousin calls you timid and stays with his small trade. On feast days he still comes to drink with you.'),
          effects: { min: 1 },
        },
        {
          label: tx('自己请调市易务', 'Ask to be transferred to the Trade Office'),
          result: tx('你学会了看账，也看见小铺子的人，在柜台外等上一整天。', 'You learn to read accounts. You also see small shopkeepers wait at the counter for a whole day.'),
          effects: { guan: 2 },
          memo: 'office',
        },
      ],
      fact: tx('市易务 1072 年设立，商人赊货，一年付息两成。', 'The State Trade Office was set up in 1072. Merchants took goods on credit and paid 20% interest a year.'),
    },
    {
      title: tx('城门下的人', 'People below the gate'),
      year: tx('1074 年春', 'Spring 1074'),
      place: tx('汴京（今开封）', 'Bianjing (now Kaifeng)'),
      age: 27,
      scene: 'gate',
      text: tx('久旱无雨，灾民涌到京城安上门外。守门小官郑侠画了一幅图，想绕过上司直送宫里。他问你敢不敢帮忙。', 'After a long drought, refugees crowd outside the capital’s Anshang Gate. The gatekeeper Zheng Xia has painted a picture of them. He wants to send it straight to the palace, past his superiors, and asks if you dare help.'),
      echoes: [
        { when: ['petition'], text: tx('你没署名的那张状子，他居然也听说过。', 'He has even heard of the petition you never signed.') },
      ],
      options: [
        {
          label: tx('帮他弄到急递的马', 'Help him get an urgent courier'),
          result: tx('马跑远了，你手心全是汗。十天后，京城下了一场大雨。', 'The horse is long gone, and your palms are wet. Ten days later heavy rain falls on the capital.'),
          effects: { min: 2, guan: -2 },
          flag: 'dissent',
          fact: tx('郑侠谎称急件，把图送到神宗手里。部分新法暂停，郑侠后来被流放。', 'Zheng Xia pretended it was urgent mail and got the picture to the emperor. Some new laws were suspended. Zheng Xia was later exiled.'),
        },
        {
          label: tx('劝他先开粥棚，再谈上书', 'Suggest a soup kitchen first, petition later'),
          result: tx('你凑钱支起一口锅。郑侠喝了一碗，仍旧去送他的图。', 'You collect money and set up a pot. Zheng Xia drinks a bowl, and goes to deliver his picture all the same.'),
          effects: { min: 2 },
        },
        {
          label: tx('回衙门，报给上司', 'Go back and tell your superior'),
          result: tx('上司记下了你的名字。图还是送进去了，比你的公文快。', 'Your superior writes down your name. The picture gets there anyway, faster than your report.'),
          effects: { guan: 2, min: -1 },
        },
      ],
      fact: tx('神宗看过《流民图》，暂停了部分新法。同年四月，王安石罢相。', 'The emperor saw the “Picture of the Refugees” and suspended some of the new laws. In April that year Wang Anshi was dismissed.'),
    },
    {
      title: tx('告发有赏', 'Rewards for informers'),
      year: tx('1074 年秋', 'Autumn 1074'),
      age: 27,
      scene: 'ledger',
      text: tx('新令叫百姓自报家产，瞒报的人可以被告发，赏钱从他家产里出。第一个告发的人来了，告的是他亲哥哥。', 'A new order: everyone must declare their property. Whoever hides something can be reported, and the reward comes out of his estate. The first informer comes to report his own elder brother.'),
      echoes: [
        { when: ['cousin'], text: tx('你想起表兄，他也怕人查账。', 'You think of your cousin, who is afraid of inspectors too.') },
        { when: ['office'], text: tx('你在市易务看过账，知道一查能查出多少。', 'You read the accounts at the Trade Office, and know how much an inspection can turn up.') },
      ],
      options: [
        {
          label: tx('照令办，重赏', 'Follow the order: a large reward'),
          result: tx('第二天，县衙门口排起了长队。街上的人见面不再打招呼。', 'Next day there is a long queue outside the office. In the street people no longer greet each other.'),
          effects: { guan: 2, min: -3 },
        },
        {
          label: tx('收下申报，不理告发', 'Take declarations, ignore informers'),
          result: tx('你把状纸压在砚台底下。兄弟俩后来一起来县里修了井。', 'You put the accusation under your inkstone. The two brothers later come to the county together to dig a well.'),
          effects: { min: 2 },
        },
        {
          label: tx('上书说此法扰民', 'Write to the court that this law harms people'),
          result: tx('奏书没有回音。下一次考评，你的名字后面多了「迂」字。', 'There is no answer. In your next assessment the word “stubborn” stands behind your name.'),
          effects: { min: 1, guan: -1 },
          flag: 'dissent',
        },
      ],
      fact: tx('手实法由吕惠卿推行：告发属实，赏被告家产的三分之一。一年多后即废。', 'Lü Huiqing introduced self-declaration: an informer who was right got a third of the property. It was abolished after little more than a year.'),
    },
    {
      title: tx('箱中的诗', 'The poem in the chest'),
      year: tx('1079 年', '1079'),
      age: 32,
      scene: 'poem',
      text: tx('苏轼因为写诗讥讽新法，被抓了。御史台正在追查和他来往的人。你箱子里，有他当年写给你的一首诗。', 'Su Shi has been arrested for poems mocking the new laws. The censors are searching for those who corresponded with him. In your chest lies a poem he once wrote for you.'),
      options: [
        {
          label: tx('烧掉', 'Burn it'),
          result: tx('纸烧得很快。你站了很久，发现自己早就背下来了。', 'Paper burns fast. You stand there a long time, and find that you know it by heart.'),
          effects: { guan: 1 },
        },
        {
          label: tx('留着', 'Keep it'),
          result: tx('你把诗缝进旧袍的夹层。那年冬天，每次有人敲门你都会醒。', 'You sew the poem into the lining of an old robe. All winter you wake whenever someone knocks.'),
          effects: { guan: -1, min: 1 },
          flag: 'poem',
        },
        {
          label: tx('主动交出去', 'Hand it over yourself'),
          result: tx('办案的人客气地请你喝茶。出门时，没有人和你说话。', 'The officials politely offer you tea. On the way out no one speaks to you.'),
          effects: { guan: 2, min: -1 },
          memo: 'handed',
        },
      ],
      fact: tx('乌台诗案牵连司马光等二十多人。苏轼被关了几个月，贬往黄州。', 'The Crow Terrace poetry trial drew in more than twenty people, Sima Guang among them. Su Shi was jailed for months and then banished to Huangzhou.'),
    },
    {
      title: tx('五天', 'Five days'),
      year: tx('1086 年', '1086'),
      age: 39,
      scene: 'fivedays',
      text: tx('神宗去世，司马光执政，尽废新法。他限五天内停收免役钱，改回百姓轮流当差。你做知县，知道乡亲宁愿出钱。', 'The emperor has died, and Sima Guang, now in power, is abolishing every new law. Within five days the service fee must go and labour service return. You are a magistrate, and know that the people would rather pay.'),
      echoes: [
        { when: ['forced'], text: tx('当年摊派青苗钱，你也是这样赶数目的。', 'You once rushed to meet a target like this, with the forced loans.') },
      ],
      options: [
        {
          label: tx('五天办完', 'Do it in five days'),
          result: tx('第五天傍晚，你交了差。被点去当差的人，正赶上麦收。', 'On the evening of the fifth day you report it done. Those called up are in the middle of the wheat harvest.'),
          effects: { guan: 2, min: -1 },
          fact: tx('开封府的蔡京如期办完，司马光当面称赞他。后来立碑整治旧党的也是蔡京。', 'Cai Jing in Kaifeng did it in time, and Sima Guang praised him to his face. The same Cai Jing later had the old party’s names carved in stone.'),
        },
        {
          label: tx('拖着，请求缓行', 'Delay, and ask for more time'),
          result: tx('你报了三回「正在清点」。拖到麦子收完，才开始点名。', 'Three times you report “still counting”. Only when the wheat is in do you begin to call names.'),
          effects: { min: 2, guan: -1 },
        },
        {
          label: tx('上书力争，保留免役法', 'Write and argue to keep the fee'),
          result: tx('旧党的朋友说你变了。你说：「我没变，是你们没去过乡下。」', 'Your friends in the old party say you have changed. “I haven’t,” you say. “You’ve just never been to the country.”'),
          effects: { min: 1, guan: -2 },
          flag: 'argued',
          fact: tx('苏轼也为此和司马光力争，争不过，回家大喊「司马牛」。', 'Su Shi also argued with Sima Guang over it and got nowhere. At home he shouted, “Sima the Ox!”'),
        },
      ],
      fact: tx('王安石听说连免役法也废了，失声道：「亦罢至此乎？」他当年去世。', 'When Wang Anshi heard that even the service fee was gone he cried, “They have abolished even this?” He died that year.'),
    },
    {
      title: tx('清算', 'Settling scores'),
      year: tx('1094 年', '1094'),
      age: 47,
      scene: 'accuse',
      text: tx('新党回朝，轮到旧党遭殃。上面让你写一份材料，揭发当年的同僚。那人曾和你一起熬夜抢修河堤。', 'The new party is back, and now the old one suffers. You are told to write a report exposing a former colleague. He once stayed up all night with you to save a dyke.'),
      echoes: [
        { when: ['poem'], text: tx('那首缝在旧袍里的诗，忽然又重了起来。', 'The poem sewn into your old robe suddenly weighs more again.') },
        { when: ['handed'], text: tx('上一回，你交出过苏轼的诗。', 'Last time, you handed over Su Shi’s poem.') },
      ],
      options: [
        {
          label: tx('写', 'Write it'),
          result: tx('你写得很短，可是够用了。同僚被贬往岭南，临行托人还你一把伞。', 'You keep it very short, but it is enough. Your colleague is banished to the far south. As he leaves, he has an umbrella returned to you.'),
          effects: { guan: 3, min: -2 },
        },
        {
          label: tx('说年头太久，记不清了', 'Say it’s too long ago to remember'),
          result: tx('来人看了你半天，合上本子。你从此常被人说记性不好。', 'The visitor looks at you for a long time and shuts his book. From then on people often say you have a bad memory.'),
          effects: { guan: -1 },
        },
        {
          label: tx('替同僚辩白', 'Speak up for your colleague'),
          result: tx('你写了那条堤有多长，救了多少人。材料退了回来，差事也没了。', 'You write how long the dyke was and how many people it saved. The report comes back, and your post is gone too.'),
          effects: { guan: -2, min: 1 },
          flag: 'dismissed',
        },
      ],
      fact: tx('章惇为相，新法陆续恢复。苏轼被贬惠州，许多旧臣远谪岭南。', 'With Zhang Dun as chief minister the new laws returned one by one. Su Shi was banished to Huizhou, and many old ministers to the far south.'),
    },
    {
      title: tx('求直言', 'The emperor asks for plain words'),
      year: tx('1100 年', '1100'),
      age: 53,
      scene: 'edict',
      text: tx('新皇帝即位，因为日食下诏：朝政得失，人人可说，说错也不怪罪。你翻出三十年前那篇殿试策，纸已经黄了。', 'After an eclipse the new emperor proclaims: anyone may speak of the government’s merits and faults, and no one will be punished for being wrong. You take out your examination paper from thirty years ago. It has turned yellow.'),
      echoes: [
        { when: ['praise'], text: tx('满纸都是称颂。', 'It is full of praise.') },
        { when: ['frank'], text: tx('当年写下的弊病，后来应验了大半。', 'Most of the faults you listed came true.') },
        { when: ['mild'], text: tx('通篇谨慎，读到底也不知道你赞成什么。', 'It is careful throughout. Even at the end one can’t tell what you were for.') },
        { when: ['dismissed'], text: tx('你已经闲居六年了。', 'You have been without a post for six years.') },
        { when: ['argued'], text: tx('新法的好与坏，你都亲眼见过。', 'You have seen the good and the bad of the new laws with your own eyes.') },
      ],
      options: [
        {
          label: tx('把得失都写出来', 'Write down both the good and the bad'),
          result: tx('这一篇比当年那篇短，你却写了七天。封好时，天刚亮。', 'It is shorter than the paper back then, yet it takes you seven days. When you seal it, day is just breaking.'),
          flag: 'spoke',
        },
        {
          label: tx('写一篇颂圣的文章', 'Write in praise of the emperor'),
          result: tx('你写得很熟练，一个时辰就好了。没有一个字会惹祸。', 'You have practice, and finish in two hours. Not one word will cause trouble.'),
          effects: { guan: 2 },
          flag: 'flatter',
        },
        {
          label: tx('不上书，准备告老', 'Write nothing, and prepare to retire'),
          result: tx('你把旧策放回箱底，叫人去问乡下的老屋漏不漏雨。', 'You put the old paper back at the bottom of the chest, and send to ask if the roof of the old house leaks.'),
          effects: { min: 1 },
        },
      ],
      fact: tx('两年后朝廷翻出这些上书，分成「正等」和「邪等」，前者赏，后者罚。', 'Two years later the court dug out these letters and sorted them into “right” and “wrong”. The first were rewarded, the second punished.'),
    },
  ],
  endings: [
    {
      id: 'zipao',
      title: tx('紫袍', 'The purple robe'),
      scene: 'e-purple',
      text: tx('你穿上了紫袍。几十年里风向换了几回，你每回都站对了地方。晚年整理旧稿，你一篇篇读下去，竟认不出哪一句是自己的话。', 'You wear the purple robe. The wind has turned several times in these decades, and each time you stood in the right place. In old age you put your writings in order, read them one by one, and can’t find a single sentence that was your own.'),
      hint: tx('每一次都顺着上面的意思，最后也不要多话。', 'Go along with those above every time, and say little at the end.'),
      when: (t) => (t.stats.guan ?? 0) >= 9 && !any(t, 'spoke', 'argued', 'dismissed'),
    },
    {
      id: 'liangtou',
      title: tx('两头不是人', 'Welcome to neither side'),
      scene: 'e-boat',
      text: tx('新党说你是旧党，旧党说你是新党。你只是把见过的都说了出来。最后一任在很远的海边，船要走半个月。你到任时，码头上没有人接。', 'The new party says you belong to the old, the old party says you belong to the new. You only told what you had seen. Your last post is far away on the coast, half a month by boat. When you arrive, no one is waiting on the quay.'),
      hint: tx('新法当道时说过它的坏，新法被废时又为它争过。', 'You spoke of the new laws’ faults when they were in favour, and stood up for them when they were abolished.'),
      when: (t) => any(t, 'argued') && any(t, 'dissent', 'dismissed') && (any(t, 'spoke') || (t.stats.min ?? 0) < 10),
    },
    {
      id: 'beishang',
      title: tx('碑上有名', 'A name on the stone'),
      scene: 'e-stele',
      text: tx('你的上书被判为「邪等」，名字进了党籍，刻上石碑，儿子也不许在京做官。两年后天上出现彗星，朝廷又下令毁碑。碑碎了，乡亲反倒记住了你的名字。', 'Your letter is judged “wrong”. Your name goes on the party list and is carved in stone, and your sons may hold no office in the capital. Two years later a comet appears, and the court orders the stones destroyed. The stone breaks, and it is then that the people remember your name.'),
      hint: tx('皇帝请大家说话时，真的说了。', 'When the emperor asked everyone to speak, you did.'),
      when: (t) => any(t, 'spoke'),
    },
    {
      id: 'qingtian',
      title: tx('一县青天', 'Blue sky over the county'),
      scene: 'e-farewell',
      text: tx('你的官始终没有做大，可走过的几个县都记得你。离任那天，有人拉住马头不让走，有人往车上塞鸡蛋。你一路颠簸，到家时碎了一半。', 'You never became a great man, but the counties you served remember you. On the day you leave, some hold your horse back and others push eggs into your cart. It is a bumpy road. When you get home, half of them are broken.'),
      echoes: [{ when: ['flatter'], text: tx('那篇颂圣的文章，倒是没人记得。', 'As for your piece in praise of the emperor, no one remembers that.') }],
      hint: tx('不求升官，每回都先替百姓想一想。', 'Don’t seek promotion, and think of the people first each time.'),
      when: (t) => (t.stats.min ?? 0) >= 8,
    },
    {
      id: 'guitian',
      title: tx('挂冠归田', 'Back to the fields'),
      scene: 'e-school',
      text: tx('你辞了官，回乡教书。学生问你变法到底好不好，你没有回答，让他先去量一量自家的田，再问一问邻居交多少税。他去了一整天。', 'You resign and teach in your home village. A student asks if the reforms were good or bad. You don’t answer. You send him to measure his family’s field, and ask the neighbours how much tax they pay. He is gone all day.'),
      hint: tx('不算太坏，也不算太好，最后安静地离开。', 'Not too bad, not too good, and a quiet exit at the end.'),
      when: () => true,
    },
  ],
};
