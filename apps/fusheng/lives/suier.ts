import { tx } from '../../../shared/i18n';
import type { Life, Tally } from '../types';

// Hidden leanings: qing = kindness to the other servants, wen = standing with the masters.
const has = (t: Tally, flag: string) => t.flags.includes(flag);
const qing = (t: Tally) => t.stats.qing ?? 0;
const wen = (t: Tally) => t.stats.wen ?? 0;

/** 穗儿, an invented maid of the Rongguo mansion in Dream of the Red Chamber (120-chapter version). */
export const suier: Life = {
  id: 'suier',
  name: tx('穗儿', 'Sui’er'),
  role: tx('荣国府的小丫鬟', 'A young maid in Rongguo Mansion'),
  era: tx('《红楼梦》世界 · 从极盛到抄家', 'The world of Dream of the Red Chamber · from its height to its fall'),
  intro: tx('你十二岁，家乡遭了灾，被卖进荣国府做丫鬟。门口的石狮子，比你家的屋子还高。', 'You are twelve. After a disaster at home you were sold as a maid to Rongguo Mansion. The stone lions at the gate are taller than your family’s house.'),
  theme: 'mansion',
  cover: 'lantern',
  factLabel: tx('书中设定', 'From the book'),
  note: tx('穗儿是虚构的，她经历的大事出自《红楼梦》一百二十回本。原著没有写明年份，年龄为推算。', 'Sui’er is invented. The great events she lives through come from the 120-chapter Dream of the Red Chamber. The novel gives no years, so ages are estimates.'),
  questions: [
    {
      title: tx('点卯', 'Roll call'),
      year: tx('秦可卿丧事', 'Qin Keqing’s funeral'),
      age: 12,
      scene: 'rollcall',
      text: tx('宁国府办丧事，王熙凤过来管家，天不亮就点名，迟到要挨板子。同屋的小丫头发着烧，起不来。', 'There is a funeral at Ningguo Mansion, and Wang Xifeng comes to run the household. Roll call is before dawn, and latecomers are beaten. The little maid you share a room with has a fever and can’t get up.'),
      options: [
        {
          label: tx('替她应一声「到」', 'Answer “here” for her'),
          result: tx('凤姐抬眼看了看，没有作声。你后背全是汗，她却记住了你的胆子。', 'Xifeng looks up at you and says nothing. Sweat runs down your back, but she remembers your courage.'),
          effects: { qing: 2 },
          memo: 'answered',
        },
        {
          label: tx('照实说她病了', 'Say truthfully that she is ill'),
          result: tx('凤姐点点头，叫人去请大夫。她喜欢说话清楚的人。', 'Xifeng nods and sends for a doctor. She likes people who speak clearly.'),
          effects: { wen: 2 },
        },
        {
          label: tx('不作声，站好自己的位子', 'Say nothing and stand in your place'),
          result: tx('那孩子被罚了一个月月钱。夜里她背对着你，咳了很久。', 'The girl loses a month’s wages. That night she turns her back to you and coughs for a long time.'),
          effects: { qing: -1, wen: 1 },
        },
      ],
      fact: tx('第十四回，有人迟到，凤姐当众打了他二十板，还扣一个月银米。', 'Chapter 14: someone comes late, and Xifeng has him beaten twenty strokes in front of everyone and docks a month’s pay.'),
    },
    {
      title: tx('省亲', 'The visit home'),
      year: tx('元宵节', 'The Lantern Festival'),
      age: 13,
      scene: 'lantern',
      text: tx('贾妃回家省亲，新盖的大观园里到处是灯，树上的花都是绸子扎的。你守着一盏灯，听见帘子后面有人在哭。', 'The Imperial Consort is visiting her family. There are lamps all over the new Grand View Garden, and the blossoms on the trees are silk. You are minding a lamp when you hear someone crying behind the curtain.'),
      options: [
        {
          label: tx('低头，只当没听见', 'Look down, as if you heard nothing'),
          result: tx('管事的说你懂规矩，赏了一个小银锞子。你把它缝进了鞋底。', 'The steward says you know the rules and gives you a small silver ingot. You sew it into the sole of your shoe.'),
          effects: { wen: 2 },
          flag: 'silver',
        },
        {
          label: tx('悄悄抬头，看一眼贵妃', 'Look up secretly at the Consort'),
          result: tx('她穿得像画上的人，眼睛却是红的。你忽然想起了自己的娘。', 'She is dressed like someone in a painting, but her eyes are red. Suddenly you think of your own mother.'),
          effects: { qing: 1 },
        },
        {
          label: tx('把剩下的蜡烛头收起来', 'Collect the leftover candle ends'),
          result: tx('你攒了满满一匣子。冬天夜里，一屋子姐妹都凑到你灯下做针线。', 'You fill a whole box. On winter nights all the girls in your room gather at your light to sew.'),
          effects: { qing: 1 },
          flag: 'silver',
        },
      ],
      fact: tx('第十八回，元春和家人相见，只是流泪。她把皇宫叫作「不得见人的去处」。', 'Chapter 18: Yuanchun can only weep when she sees her family. She calls the palace “that place where one can see no one”.'),
    },
    {
      title: tx('井边', 'By the well'),
      year: tx('那年夏天', 'That summer'),
      age: 13,
      scene: 'well',
      text: tx('金钏儿和宝玉说了句玩笑，被太太打了一巴掌，撵出府去。没过几天，她投了井。大家都劝你别打听。', 'Jinchuan joked with Baoyu. Lady Wang slapped her and turned her out of the house. A few days later she threw herself into a well. Everyone tells you not to ask about it.'),
      options: [
        {
          label: tx('去井边放一朵花', 'Lay a flower by the well'),
          result: tx('井台上已经有人放过了。你没有问是谁，把自己的放在旁边。', 'Someone has already laid one there. You don’t ask who, and put yours beside it.'),
          effects: { qing: 2 },
          memo: 'flower',
        },
        {
          label: tx('记住教训，从此少说话', 'Learn from it, and speak less from now on'),
          result: tx('你学会了笑的时候不出声。嬷嬷说你稳重多了。', 'You learn to laugh without a sound. The old nurse says you have become much steadier.'),
          effects: { wen: 2 },
        },
        {
          label: tx('把工钱数一遍，算算哪年能赎身', 'Count your money: when could you buy yourself free?'),
          result: tx('你算出来要二十三年。从那天起，你每个月都省下一点。', 'It would take twenty-three years. From that day you save a little every month.'),
          flag: 'silver',
        },
      ],
      fact: tx('第三十二回，金钏儿投井。王夫人赏了她家五十两银子，又拿宝钗的新衣给她装裹。', 'Chapter 32: Jinchuan drowns herself. Lady Wang gives her family fifty taels of silver and new clothes of Baochai’s to bury her in.'),
    },
    {
      title: tx('乡下来的姥姥', 'Granny from the country'),
      year: tx('那年秋天', 'That autumn'),
      age: 13,
      scene: 'granny',
      text: tx('刘姥姥进大观园，逗得满屋子大笑。散了席，她在园子里迷了路，急得直转圈，正好撞见你。', 'Granny Liu visits the garden and has the whole room laughing. After the feast she gets lost and turns in circles, until she runs into you.'),
      options: [
        {
          label: tx('扶她回去，路上听她讲乡下的事', 'Take her back, and hear about the country'),
          result: tx('她说地里的瓜有多甜，说你要是去了，一定管够。她记下了你的名字。', 'She tells you how sweet her melons are, and that you can eat all you like if you come. She remembers your name.'),
          effects: { qing: 2 },
          flag: 'liu',
        },
        {
          label: tx('喊别的丫头也来看热闹', 'Call the other maids to watch the fun'),
          result: tx('大家又笑了一回。姥姥也跟着笑，只是悄悄擦了擦汗。', 'Everyone laughs again. Granny laughs with them, and quietly wipes the sweat from her face.'),
          effects: { qing: -1, wen: 1 },
          memo: 'laughed',
        },
        {
          label: tx('给她指路，自己忙自己的', 'Show her the way and get on with your work'),
          result: tx('她谢了你三遍，还是走错了方向，后来在宝玉的床上睡着了。', 'She thanks you three times, and goes the wrong way all the same. Later she falls asleep on Baoyu’s bed.'),
          memo: 'pointed',
        },
      ],
      fact: tx('第四十一回，刘姥姥醉后误进怡红院，在宝玉的床上睡了一觉。', 'Chapter 41: Granny Liu wanders drunk into the Court of Green Delights and falls asleep on Baoyu’s bed.'),
    },
    {
      title: tx('园子包给谁', 'Who gets the garden?'),
      year: tx('第二年春天', 'The next spring'),
      age: 14,
      scene: 'garden-lease',
      text: tx('三姑娘探春管家，把园里的竹子、稻田、花草包给婆子们，收成归自己一份。一位妈妈想拉你搭伙，要你出本钱。', 'Tanchun, the third young lady, now runs the household. She gives the garden’s bamboo, rice and flowers to the old women to tend, and they keep part of the profit. One of them wants you as a partner, but you must put in money.'),
      options: [
        {
          label: tx('拿出积蓄，跟她种花', 'Bring out your savings and grow flowers with her'),
          result: tx('你学会了什么花能入药、什么花能卖钱。到秋天，本钱翻了一倍。', 'You learn which flowers make medicine and which bring money. By autumn your savings have doubled.'),
          flag: 'silver',
          instead: [{ not: ['silver'], label: tx('借来本钱，跟她种花', 'Borrow the money and grow flowers with her'), result: tx('你学会了什么花能入药、什么花能卖钱。到秋天还清了债，还剩下一小包银子。', 'You learn which flowers are medicine and which will sell. In autumn, with the debt paid, a little packet of silver is left.') }],
        },
        {
          label: tx('帮三姑娘记账', 'Help Tanchun keep the accounts'),
          result: tx('你照着一张宋碑拓片，认了一百多个字，上面全是人名。探春说：「可惜了，也是个丫头。」', 'From a rubbing of a Song stone tablet you learn over a hundred characters, all of them people’s names. Tanchun says, “What a pity. You were born a girl too.”'),
          effects: { wen: 2 },
          flag: 'letters',
        },
        {
          label: tx('劝她给守夜的人也分一份', 'Ask her to give the night watch a share too'),
          result: tx('她嘟囔了半天，还是分了。那年园子里没有少过一朵花。', 'She grumbles for ages, and shares after all. That year not one flower goes missing.'),
          effects: { qing: 2 },
        },
      ],
      fact: tx('第五十六回，探春把园子包给老妈妈们，一年能省下四百两银子。', 'Chapter 56: Tanchun puts the old women in charge of the garden and saves four hundred taels of silver a year.'),
    },
    {
      title: tx('一瓶玫瑰露', 'A bottle of rose essence'),
      year: tx('那年夏天', 'That summer'),
      age: 14,
      scene: 'rosebottle',
      text: tx('太太房里丢了一瓶玫瑰露，厨房的柳五儿被当成贼关了起来。你知道是谁拿的，那人是太太身边的彩云。', 'A bottle of rose essence is missing from Lady Wang’s rooms, and Wu’er from the kitchen is locked up as a thief. You know who took it: Caiyun, Lady Wang’s own maid.'),
      echoes: [
        { when: ['flower'], text: tx('你想起井台上的那两朵花。', 'You think of the two flowers by the well.') },
      ],
      options: [
        {
          label: tx('悄悄告诉平儿', 'Quietly tell Ping’er'),
          result: tx('平儿让你别声张。第二天，宝玉说是自己拿的，五儿放了出来。', 'Ping’er asks you to keep quiet. Next day Baoyu says he took it, and Wu’er is set free.'),
          effects: { qing: 2 },
        },
        {
          label: tx('劝彩云自己去认', 'Persuade Caiyun to own up'),
          result: tx('彩云红了脸，骂了你一句，又站起来往外走。你后来一直敬她。', 'Caiyun turns red and swears at you, then stands up and walks out. You respect her ever after.'),
          effects: { qing: 1 },
        },
        {
          label: tx('不管，免得惹祸', 'Stay out of it, to be safe'),
          result: tx('五儿哭了一夜，从此病了。厨房再给你盛饭，总是凉的。', 'Wu’er cries all night and is ill from then on. The food the kitchen gives you is always cold now.'),
          effects: { qing: -2, wen: 1 },
        },
      ],
      fact: tx('第六十一回，彩云愿意自己去认。宝玉替她担下此事，平儿放了五儿。', 'Chapter 61: Caiyun is ready to own up. Baoyu takes the blame for her, and Ping’er releases Wu’er.'),
    },
    {
      title: tx('搜箱子', 'Searching the chests'),
      year: tx('第三年秋天', 'Autumn of the third year'),
      age: 15,
      scene: 'search',
      text: tx('园里捡到一个绣春囊，太太命人连夜搜查丫鬟的箱子。司棋箱里藏着表弟的信，她脸色发白，看了你一眼。', 'An embroidered purse with an indecent picture is found in the garden, and Lady Wang has the maids’ chests searched by night. In Siqi’s lie her cousin’s letters. Her face goes white, and she looks at you.'),
      echoes: [
        { when: ['letters'], text: tx('你认字，知道信上写的是什么。', 'You can read, and you know what the letters say.') },
        { when: ['answered'], text: tx('你想起那年，替同屋应的那一声「到」。', 'You remember the “here” you once called for your roommate.') },
      ],
      options: [
        {
          label: tx('故意打翻灯，给她一点时间', 'Knock over a lamp to give her time'),
          result: tx('灯油泼了一地，你挨了两巴掌。信还是搜了出来，司棋却对你笑了一下。', 'Oil spills across the floor, and you get two slaps. The letters are found all the same, but Siqi smiles at you.'),
          effects: { qing: 3, wen: -2 },
        },
        {
          label: tx('先把自己的箱子打开', 'Open your own chest first'),
          result: tx('你的箱子里只有旧衣裳。婆子翻得很仔细，连鞋底都捏了一遍。', 'There are only old clothes in it. The old woman searches with care, and even squeezes the soles of your shoes.'),
          effects: { wen: 1 },
          instead: [{ when: ['silver'], result: tx('你的箱子里只有旧衣裳。婆子捏到鞋底里硬硬的银子，看了你一眼，又放下了。', 'There are only old clothes in your chest. The woman feels the hard silver in the sole of a shoe, looks at you, and puts it down again.') }],
        },
        {
          label: tx('告诉她们该搜哪一只', 'Tell them which chest to search'),
          result: tx('你得了二两赏银。以后你走进哪间屋，哪间屋就不说话了。', 'You get two taels as a reward. From then on, whichever room you enter falls silent.'),
          effects: { qing: -3, wen: 3 },
          memo: 'betrayed',
        },
      ],
      fact: tx('第七十四回，搜出司棋的私物，她被撵走。探春说，大家族总是从里头先败下来的。', 'Chapter 74: Siqi’s things are found and she is driven out. Tanchun says a great family always begins to die from within.'),
    },
    {
      title: tx('晴雯的病', 'Qingwen’s illness'),
      year: tx('那年中秋后', 'After mid-autumn that year'),
      age: 15,
      scene: 'sickbed',
      text: tx('晴雯病了四五天，水米没沾牙，硬是被撵出府，躺在她表哥的破屋里。府里不许去看她。', 'Qingwen has been ill for days and has eaten nothing. They dragged her out of the house, and now she lies in her cousin’s broken-down hut. No one from the mansion may visit her.'),
      echoes: [
        { when: ['betrayed'], text: tx('自从那晚你指了箱子，丫鬟们都躲着你。', 'Since the night you pointed out that chest, the maids avoid you.') },
      ],
      options: [
        {
          label: tx('溜出去，给她送壶热茶', 'Slip out and take her hot tea'),
          result: tx('她喝得很急，说这才像茶。你把她的头发梳好，天黑前赶了回来。', 'She drinks in great gulps and says now that is what tea should be. You comb her hair, and are back before dark.'),
          effects: { qing: 3 },
        },
        {
          label: tx('托人捎去一吊钱', 'Send her a string of coins'),
          result: tx('钱送到了没有，你一直不知道。过了两天，就听说人没了。', 'You never find out if the money arrived. Two days later you hear that she has died.'),
          effects: { qing: 1 },
        },
        {
          label: tx('不去，太太正在气头上', 'Don’t go: Lady Wang is still furious'),
          result: tx('你把她教你的那种针脚，又练了一遍。练到第三行，看不清线了。', 'You practise the stitch she taught you once more. In the third row you can’t see the thread any longer.'),
          effects: { wen: 1 },
        },
      ],
      fact: tx('第七十七回，宝玉偷偷去看晴雯。她很快就死了，年纪不过十六岁上下。', 'Chapter 77: Baoyu visits Qingwen in secret. She dies soon after, at about sixteen.'),
    },
    {
      title: tx('抄家', 'The confiscation'),
      year: tx('抄家那天', 'The day of the confiscation'),
      age: 18,
      scene: 'raid',
      text: tx('锦衣军冲进来，见东西就贴封条。箱子翻了一地，女眷们缩在屋里哭。管家说，下人也要登记造册，等候发落。', 'The Embroidered Guard storms in and seals everything it sees. Chests lie overturned, and the women huddle and weep. The steward says servants will be listed too and must wait to hear their fate.'),
      echoes: [
        { when: ['silver'], text: tx('你攒的银子，还藏在鞋底。', 'Your savings are still hidden in the sole of your shoe.') },
      ],
      options: [
        {
          label: tx('守在老太太身边', 'Stay beside the Old Lady'),
          result: tx('老太太攥着你的手。后来她把几十年的积蓄全分了，也有你一份。', 'The Old Lady grips your hand. Later she gives away the savings of decades, and you get a share too.'),
          effects: { wen: 2, qing: 1 },
          flag: 'silver',
        },
        {
          label: tx('帮小丫头们藏好自己的东西', 'Help the little maids hide their things'),
          result: tx('你把七个小布包塞进灶灰里。那是她们全部的家当，一个也没有丢。', 'You push seven small cloth bundles into the ashes of the stove. It is all they own, and not one is lost.'),
          effects: { qing: 2 },
        },
        {
          label: tx('趁乱从后门跑掉', 'Run out of the back gate in the confusion'),
          result: tx('你跑到街口，才发现无处可去。天黑时，你又自己走了回来。', 'At the end of the street you realise you have nowhere to go. At nightfall you walk back by yourself.'),
          effects: { wen: -1 },
        },
      ],
      fact: tx('第一百零五回，锦衣军查抄宁国府。第一百零七回，贾母拿出积蓄，分给儿孙。', 'Chapter 105: the guard seizes Ningguo Mansion. Chapter 107: the Old Lady brings out her savings and divides them among the family.'),
    },
    {
      title: tx('后门的马车', 'The cart at the back gate'),
      year: tx('老太太去世后', 'After the Old Lady’s death'),
      age: 19,
      scene: 'cart',
      text: tx('凤姐也没了，有人要偷偷卖掉她的女儿巧姐。刘姥姥赶来，平儿要带巧姐从后门逃走，马车就停在外面。', 'Xifeng is dead too, and someone means to sell her daughter Qiaojie in secret. Granny Liu has come, and Ping’er will take the girl out by the back gate, where the cart is waiting.'),
      echoes: [
        { when: ['liu'], text: tx('姥姥一眼认出你，说：「瓜还给你留着呢。」', 'Granny knows you at once: “I’ve saved the melons for you.”') },
        { when: ['laughed'], text: tx('她没提当年那场笑话，你却红了脸。', 'She doesn’t mention how you all laughed at her, but you blush.') },
        { when: ['pointed'], text: tx('她还记得，你给她指过路。', 'She still remembers that you once showed her the way.') },
      ],
      options: [
        {
          label: tx('跳上车，跟她们一起走', 'Jump on the cart and go with them'),
          result: tx('车轮压过门槛，你没有回头。出了城，风里有股麦子的味道。', 'The wheels roll over the threshold. You don’t look back. Outside the city the wind smells of wheat.'),
          effects: { qing: 2 },
          flag: 'go',
        },
        {
          label: tx('替她们关好后门，说没看见', 'Shut the gate behind them, say you saw nothing'),
          result: tx('有人来问了三遍，你答了三遍。声音一次比一次稳。', 'They ask you three times and you answer three times. Your voice is steadier each time.'),
          effects: { qing: 1 },
        },
        {
          label: tx('拿出银子，趁这时候赎身', 'Take your silver and buy yourself free now'),
          result: tx('管家正缺钱，数也没数就写了文书。那张纸很轻，你走了几步才敢看。', 'The steward needs money and writes the paper without counting. It is very light. Only after a few steps do you dare look at it.'),
          flag: 'free',
          instead: [{ not: ['silver'], label: tx('没有银子，求管家放你走', 'You have no silver: beg the steward to let you go'), result: tx('管家正嫌吃饭的人多，挥挥手就写了文书。那张纸很轻，你走了几步才敢看。', 'The steward has too many mouths to feed. He waves his hand and writes the paper. It weighs almost nothing. You walk a few steps before you dare look at it.') }],
        },
      ],
      fact: tx('第一百十九回，刘姥姥和平儿把巧姐藏到乡下，救了她。', 'Chapter 119: Granny Liu and Ping’er hide Qiaojie in the country and save her.'),
    },
  ],
  endings: [
    {
      id: 'country',
      title: tx('瓜田里', 'In the melon field'),
      scene: 'e-country',
      text: tx('你在刘姥姥的庄上住下，学会了纺线和种瓜。巧姐起初夜里总哭，后来也能一口气挑两桶水。有人问起从前那座府，你说，灯很好看，就是太冷。', 'You live on Granny Liu’s farm and learn to spin and grow melons. At first Qiaojie cries every night; later she can carry two buckets of water in one go. When people ask about the mansion, you say: the lamps were beautiful. It was just so cold.'),
      hint: tx('后门外停着一辆车。', 'A cart is waiting outside the back gate.'),
      when: (t) => has(t, 'go'),
    },
    {
      id: 'shop',
      title: tx('自己的铺子', 'A shop of your own'),
      scene: 'e-shop',
      text: tx('你在城南租了半间门面，卖花样子和绣活。第一天开张，你自己给自己发了工钱。招牌上只有一个字：穗。写得有点歪，你看了一整天。', 'You rent half a shop in the south of the city and sell patterns and embroidery. On the first day you pay yourself wages. The sign has a single word: Sui. It is a little crooked, and you look at it all day.'),
      hint: tx('早早攒下银子，等一个能用上的日子。', 'Start saving early, and wait for the day you need it.'),
      when: (t) => has(t, 'free') && has(t, 'silver'),
    },
    {
      id: 'sisters',
      title: tx('一盏蜡烛头', 'A candle end'),
      scene: 'e-sisters',
      text: tx('府散了，小丫头们没处去，都来找你。你们合租一间屋，给人洗衣缝补。夜里点上一截蜡烛头，挨个讲那些走了的姐姐。讲到晴雯，总有人抢着说。', 'The house has broken up, and the little maids have nowhere to go, so they come to you. You rent a room together and wash and mend for people. At night you light a candle end and tell stories of the older girls who are gone. When it comes to Qingwen, someone always wants to tell it first.'),
      hint: tx('谁有难处，你都伸过手。', 'Whoever was in trouble, you held out a hand.'),
      when: (t) => qing(t) >= 7,
    },
    {
      id: 'steward',
      title: tx('新来的管家娘子', 'The new housekeeper'),
      scene: 'e-steward',
      text: tx('贾家后来复了些元气，你成了管家娘子，天不亮就坐在堂上点名。有个小丫头替同伴应了一声「到」。你抬起头，看了她很久，没有作声。', 'The Jia family recovers a little and you become housekeeper. Before dawn you sit in the hall and call the roll. A little maid answers “here” for a friend. You look up, look at her for a long time, and say nothing.'),
      hint: tx('懂规矩，得赏识，一步步往上走。', 'Know the rules, win favour, and climb step by step.'),
      when: (t) => wen(t) >= 7 && !has(t, 'free'),
    },
    {
      id: 'another',
      title: tx('又一扇大门', 'Another great gate'),
      scene: 'e-another',
      text: tx('你换了一户人家做事。新府门口也有石狮子，也有灯，也有人在帘子后面哭。带路的小丫头问你以前在哪里，你想了想，说，在一个很大的园子里。', 'You work for another family now. This house too has stone lions at the gate, and lamps, and someone crying behind a curtain. The little maid who shows you round asks where you were before. You think about it, and say: in a very large garden.'),
      hint: tx('离开了一座府，又走进了一座府。', 'You left one mansion and walked into another.'),
      when: () => true,
    },
  ],
};
