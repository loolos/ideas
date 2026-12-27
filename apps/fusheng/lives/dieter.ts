import { tx } from '../../../shared/i18n';
import type { Life, Tally } from '../types';

// Hidden leaning: ren = care for the people on the round.
const has = (t: Tally, flag: string) => t.flags.includes(flag);
const count = (t: Tally, flag: string) => t.flags.filter((f) => f === flag).length;
const ren = (t: Tally) => t.stats.ren ?? 0;

/** 迪特, an invented East Berlin postman whose round runs along the Wall from 1961 to 1989. */
export const dieter: Life = {
  id: 'dieter',
  name: tx('迪特·劳', 'Dieter Lau'),
  role: tx('柏林墙边的东德邮递员', 'An East German postman by the Wall'),
  era: tx('东柏林 · 1961—1989 年', 'East Berlin · 1961–1989'),
  intro: tx('你二十岁，刚当上邮递员，负责贝尔瑙尔街一带。姐姐莉莎嫁到了街对面，喊一声就能听见。', 'You are twenty and have just become a postman, with a round near Bernauer Strasse. Your sister Lisa has married a man across the street. If you call, she can hear you.'),
  theme: 'wall',
  cover: 'wire',
  factLabel: tx('史实', 'History'),
  note: tx('迪特和他认识的人是虚构的，墙、地道、教堂和那一夜都真实发生过。', 'Dieter and the people he knows are invented. The Wall, the tunnel, the church and that night were real.'),
  questions: [
    {
      title: tx('铁丝网', 'Barbed wire'),
      year: tx('1961 年 8 月 13 日', '13 August 1961'),
      age: 20,
      scene: 'wire',
      text: tx('星期天清早，士兵在街上拉起铁丝网。姐姐站在对面朝你招手。你包里还有一封昨天没送完的信，地址就在她那边。', 'Early on Sunday, soldiers string barbed wire along the street. Your sister waves from the other side. In your bag is a letter you didn’t deliver yesterday, and the address is over there.'),
      options: [
        {
          label: tx('走到铁丝网边，和姐姐说几句话', 'Go to the wire and talk to your sister'),
          result: tx('你们说了天气，说了母亲的药。士兵看着表，说：「行了。」', 'You talk about the weather and your mother’s medicine. A soldier looks at his watch and says, “That’s enough.”'),
          flag: 'sister',
        },
        {
          label: tx('把信收好，等哪天能过去再送', 'Keep the letter until you can cross'),
          result: tx('你以为最多等一个月。你把信夹进字典，夹在字母 M 那一页。', 'You think it will take a month at most. You put the letter in a dictionary, at the letter M.'),
          flag: 'keep',
        },
        {
          label: tx('把信交回邮局，按规定办', 'Hand the letter in, as the rules say'),
          result: tx('局长也不知道规定是什么。他把信放进抽屉，又拿出来看了看。', 'The postmaster doesn’t know what the rules say either. He puts the letter in a drawer, then takes it out and looks at it again.'),
          effects: { ren: -1 },
        },
      ],
      fact: tx('贝尔瑙尔街南侧的楼属于东柏林，楼前的街道却属于西柏林，隔开了两边的人。', 'On the south side of Bernauer Strasse the houses were in East Berlin and the pavement in front of them in West Berlin.'),
    },
    {
      title: tx('搬空的楼', 'The emptied houses'),
      year: tx('1961 年 9 月 24 日', '24 September 1961'),
      age: 20,
      scene: 'evict',
      text: tx('天没亮，卡车就停满了街。边界上的住户都要搬走，窗户要用砖封死。三楼的赫塔太太坐在箱子上，不知道会被送去哪里。', 'Before dawn the street is full of trucks. Everyone living on the border must leave, and the windows will be bricked up. Mrs Herta from the third floor sits on a box and doesn’t know where she is being sent.'),
      options: [
        {
          label: tx('帮她搬那只最重的箱子', 'Carry her heaviest box'),
          result: tx('箱子里全是果酱。她塞给你一罐，说新家未必有地方放。', 'It is full of jam. She gives you a jar and says there may be no room for it in the new place.'),
          effects: { ren: 2 },
        },
        {
          label: tx('挨家记下新地址，免得信送丢', 'Ask every family for the new address'),
          result: tx('很多人自己也不知道。你记了四十一户，后来跑了两个月才补全。', 'Many don’t know it themselves. You write down forty-one families, and spend two months filling the gaps.'),
          effects: { ren: 1 },
          flag: 'keep',
        },
        {
          label: tx('绕开这条街，今天不送了', 'Skip this street today'),
          result: tx('第二天，你的信箱少了一整排。砖缝里的灰浆还是湿的。', 'Next day a whole row of your letterboxes is gone. The mortar between the bricks is still wet.'),
          effects: { ren: -1 },
        },
      ],
      fact: tx('那天约两千人被迫搬离，有十三人跳窗逃到西边。临街的窗户随后都砌上了砖。', 'About two thousand people were forced out that day, and thirteen jumped from windows to the West. The windows on the street were then bricked up.'),
    },
    {
      title: tx('圣诞通行证', 'Christmas passes'),
      year: tx('1963 年 12 月', 'December 1963'),
      age: 22,
      scene: 'permit',
      text: tx('两年多来，西柏林人第一次可以过来探亲，要先在西边的学校里排队申请。东边派邮局职员去收表格，你也被选上了。', 'For the first time in over two years West Berliners may visit family, but must queue in schools in the West to apply. The East sends postal clerks to take the forms, and you are chosen.'),
      options: [
        {
          label: tx('收得快一点，让队伍少冻一会儿', 'Work fast, so the queue freezes less'),
          result: tx('你写到手指发僵。有位老先生递来热茶，隔着桌子，你没敢接。', 'You write until your fingers are stiff. An old man holds out hot tea across the table. You don’t dare take it.'),
          effects: { ren: 2 },
        },
        {
          label: tx('找到姐姐的表格，亲手盖章', 'Find your sister’s form and stamp it yourself'),
          result: tx('节日那天，她拎着一只鹅来敲门。你们谁也没舍得先坐下。', 'On the holiday she knocks at the door with a goose. Neither of you wants to be the first to sit down.'),
          flag: 'sister',
        },
        {
          label: tx('一张张仔细查，不出一点错', 'Check each form with care, no mistakes'),
          result: tx('带队的人很满意。回去的车上，没有人说话，大家都看着窗外。', 'Your superior is very pleased. On the way back no one speaks. Everyone looks out of the window.'),
          effects: { ren: -1 },
        },
      ],
      fact: tx('那个圣诞节，西柏林人来东边探亲约一百二十万人次。节后，大门又关上了。', 'That Christmas West Berliners made about 1.2 million visits to the East. After the holidays the gate closed again.'),
    },
    {
      title: tx('五十五号', 'Number 55'),
      year: tx('1964 年 10 月', 'October 1964'),
      age: 23,
      scene: 'tunnel',
      text: tx('施特雷利茨街五十五号在你的路线上。这两天傍晚，总有陌生人往里走，只进不出。一对带孩子的夫妻正在街角张望，问你门牌。', 'Strelitzer Strasse 55 is on your round. These two evenings strangers keep going in, and none come out. A couple with a child stand at the corner, looking around, and ask you for the number.'),
      options: [
        {
          label: tx('指给他们看，什么也不问', 'Point the way and ask nothing'),
          result: tx('孩子朝你挥了挥手。很久以后你才知道，那院子底下是什么。', 'The child waves at you. Only long afterwards do you learn what lay under that yard.'),
          effects: { ren: 2 },
          memo: 'pointed',
        },
        {
          label: tx('说不知道，低头走开', 'Say you don’t know, and walk on'),
          result: tx('走到街口，你回头看，他们还是找到了门。你松了一口气。', 'At the corner you look back. They found the door anyway. You breathe out.'),
        },
        {
          label: tx('报告给巡逻的士兵', 'Tell the soldiers on patrol'),
          result: tx('士兵记下了，说会去看看。那一晚你听见了枪声，再也没睡着。', 'A soldier writes it down and says they’ll have a look. That night you hear shots, and don’t sleep again.'),
          effects: { ren: -3 },
          memo: 'reported',
        },
      ],
      fact: tx('五十七人从这里的地道逃到西边。东德士兵埃贡·舒尔茨中弹身亡，后来查明是战友误伤。', 'Fifty-seven people escaped to the West through a tunnel here. The East German soldier Egon Schultz was shot dead; it turned out later that a comrade had hit him by accident.'),
    },
    {
      title: tx('喝咖啡的先生', 'The gentleman with the coffee'),
      year: tx('1972 年', '1972'),
      age: 31,
      scene: 'coffee',
      text: tx('一位穿灰大衣的先生请你喝咖啡。他只想知道，你这条街上谁常收到西边的信。他还提到，你母亲在等一间暖和的房子。', 'A gentleman in a grey coat buys you coffee. He only wants to know who in your street often gets letters from the West. He also mentions that your mother is waiting for a warm flat.'),
      echoes: [
        { when: ['pointed'], text: tx('他顺口问，你还记不记得五十五号。', 'In passing he asks if you remember number 55.') },
        { when: ['reported'], text: tx('他说，五十五号的事，他们一直记得你。', 'They have never forgotten, he says, how you helped with number 55.') },
      ],
      options: [
        {
          label: tx('答应他，每月写一页纸', 'Agree: one page a month'),
          result: tx('母亲搬进了有暖气的房子。你给自己起了个代号，叫「信鸽」。', 'Your mother moves into a flat with heating. You pick a code name: Pigeon.'),
          effects: { ren: -2 },
          flag: 'inform',
        },
        {
          label: tx('说自己记性差，只认门牌不认人', 'Say your memory is bad: numbers, not faces'),
          result: tx('他笑着付了咖啡钱。从那以后，你的升职每次都差一点。', 'He smiles and pays for the coffee. From then on every promotion just passes you by.'),
          effects: { ren: 1 },
        },
        {
          label: tx('回去悄悄提醒那几家人', 'Quietly warn those families'),
          result: tx('没有人道谢，那样不安全。只是冬天里，总有人给你留一碗热汤。', 'No one thanks you; that wouldn’t be safe. But in winter there is always a bowl of hot soup waiting somewhere.'),
          effects: { ren: 3 },
        },
      ],
      fact: tx('东德秘密警察叫史塔西。到 1989 年，全国约有十八九万人在暗中替它提供消息。', 'The East German secret police was called the Stasi. By 1989 about 180,000 to 190,000 people were secretly giving it information.'),
    },
    {
      title: tx('摔破的包裹', 'A broken parcel'),
      year: tx('1976 年 12 月', 'December 1976'),
      age: 35,
      scene: 'parcel',
      text: tx('圣诞前，西边寄来的包裹堆成了山。有一只摔破了，里面有咖啡、丝袜，还有一本法国旧书，讲拿破仑打仗，写的却全是每一仗死了多少人。', 'Before Christmas, parcels from the West pile up like a mountain. One has split open: coffee, stockings, and an old French book about Napoleon’s battles that only counts how many died in each.'),
      echoes: [
        { when: ['inform'], text: tx('收件人的名字，你上个月刚写进那页纸里。', 'The name on it is one you wrote on your page only last month.') },
      ],
      options: [
        {
          label: tx('原样包好，马上送去', 'Wrap it up as it was and deliver it at once'),
          result: tx('收件的老教师先闻了闻咖啡，又翻开那本书，站在门口读了很久。', 'The old teacher smells the coffee first, then opens the book, and stands reading in the doorway for a long time.'),
          effects: { ren: 2 },
        },
        {
          label: tx('按规定，把书交上去检查', 'Hand in the book for inspection, as required'),
          result: tx('书没有再回来。老教师问你，单子上写着三样，怎么只有两样。', 'The book never comes back. The old teacher asks why the list says three things and there are only two.'),
          effects: { ren: -1 },
        },
        {
          label: tx('留下书看一夜，明天再送', 'Keep the book for a night, deliver tomorrow'),
          result: tx('你一个法文字也不认识，只看懂了数字。那一夜，你看了很多数字。', 'You can’t read a word of French, only the numbers. That night you read a lot of numbers.'),
          effects: { ren: 1 },
          memo: 'figures',
        },
      ],
      fact: tx('西边每年寄来约两千五百万只包裹，上面要写明「礼品，非卖品」，并附上清单。', 'The West sent about 25 million parcels a year. Each had to be marked “Gift, not for sale”, with a list of its contents.'),
    },
    {
      title: tx('没有来的信', 'The letter that didn’t come'),
      year: tx('1984 年', '1984'),
      age: 43,
      scene: 'nomail',
      text: tx('布丽塔的儿子两年前逃去了西边，她每天在楼下等信。今天，你在分拣间的废纸筐里，看到一只写着她名字的空信封，已经被拆开。', 'Britta’s son fled to the West two years ago, and every day she waits downstairs for a letter. Today, in the wastepaper basket of the sorting room, you see an empty envelope with her name on it, already opened.'),
      echoes: [
        { when: ['inform'], text: tx('拆信的人，也读你每月写的那页纸。', 'Whoever opens these letters also reads your page every month.') },
      ],
      options: [
        {
          label: tx('把空信封悄悄带出来', 'Slip the empty envelope out'),
          result: tx('你还没想好怎么给她，先夹进了字典。邮戳很清楚：汉堡，三月。', 'You don’t yet know how to give it to her, so it goes into the dictionary. The postmark is clear: Hamburg, March.'),
          effects: { ren: 1 },
          flag: 'keep',
        },
        {
          label: tx('告诉她：他写过信，只是到不了', 'Tell her he wrote, but it can’t get through'),
          result: tx('她没有哭，回屋换了件红毛衣。第二天，她还是下楼，和你说早安。', 'She doesn’t cry. She goes in and puts on a red sweater. Next day she comes down as always and says good morning.'),
          effects: { ren: 3 },
          memo: 'sweater',
        },
        {
          label: tx('告诉她：没有您的信', 'Tell her there is no letter for her'),
          result: tx('这句话没有说错。你一直到拐过街角，才敢把头抬起来。', 'It is not a lie. Only when you are round the corner do you dare lift your head.'),
          effects: { ren: -1 },
        },
      ],
      fact: tx('1984 到 1989 年，史塔西从拆开的信里拿走了三千多万西德马克，信往往就销毁了。', 'From 1984 to 1989 the Stasi took over thirty million West German marks from opened letters. The letters were often destroyed.'),
    },
    {
      title: tx('倒下的教堂', 'The fallen church'),
      year: tx('1985 年 1 月', 'January 1985'),
      age: 44,
      scene: 'church',
      text: tx('和解教堂被夹在两道墙中间，空了二十多年。今天要炸掉它的塔，说是挡住了哨兵的视线。墙那边，姐姐大概也在看。', 'The Church of Reconciliation has stood empty between two walls for over twenty years. Today they blow up its tower; it blocks the guards’ view. Your sister is probably watching from the other side.'),
      options: [
        {
          label: tx('停下自行车，摘掉帽子', 'Stop your bicycle and take off your cap'),
          result: tx('塔歪了一下，才慢慢倒下去。你旁边的人也都摘了帽子。', 'The tower leans, then slowly falls. Everyone around you has taken off their hats too.'),
          effects: { ren: 1 },
        },
        {
          label: tx('写信告诉姐姐你看见了什么', 'Write to your sister about what you saw'),
          result: tx('你只写：今天街上很吵，后来很静。她回信说，那边也一样。', 'You write only: it was loud in the street today, and then very quiet. She answers that it was the same over there.'),
          flag: 'sister',
        },
        {
          label: tx('继续送信，不朝那边看', 'Keep delivering and don’t look'),
          result: tx('响声传来时，你正把一张明信片塞进门缝，手停了一下。', 'When the sound comes you are pushing a postcard under a door. Your hand stops for a moment.'),
        },
      ],
      fact: tx('教堂主体在 1 月 22 日炸毁，塔楼在 28 日倒下。如今原地有一座小礼拜堂。', 'The nave was blown up on 22 January and the tower fell on the 28th. A small chapel stands there today.'),
    },
    {
      title: tx('折一下，投进去', 'Fold it, drop it in'),
      year: tx('1989 年 5 月 7 日', '7 May 1989'),
      age: 48,
      scene: 'ballot',
      text: tx('地方选举。大家领了名单，折一下就投进票箱。谁要是走进写票间，就会被人记住。晚上，还有人打算留下来看点票。', 'Local elections. People take the list, fold it and put it in the box. Whoever goes into the booth is remembered. Tonight some plan to stay and watch the count.'),
      echoes: [
        { when: ['figures'], text: tx('那本法国旧书让你明白，数字可以自己记。', 'That old French book taught you that you can keep your own count.') },
      ],
      options: [
        {
          label: tx('走进写票间，把名字全划掉', 'Go into the booth and cross out every name'),
          result: tx('铅笔很钝，你划了很久。出来时，屋里安静得能听见钟。', 'The pencil is blunt and it takes a long time. When you come out the room is so quiet you can hear the clock.'),
          effects: { ren: 1 },
        },
        {
          label: tx('留下来看点票，记下数字', 'Stay for the count and note the numbers'),
          result: tx('你记得很清楚。第二天报上登的数，和你纸上的对不上。', 'You remember them well. Next day the newspaper’s numbers don’t match your paper.'),
          flag: 'keep',
        },
        {
          label: tx('折一下，投进去，回家', 'Fold it, drop it in, go home'),
          result: tx('前后一共四十秒。回家路上，你想不起名单上有谁。', 'Forty seconds in all. On the way home you can’t remember a single name on the list.'),
          effects: { ren: -1 },
        },
      ],
      fact: tx('官方宣布赞成票占 98.85%。许多市民去看了点票，发现数字对不上，开始公开抗议。', 'The official result was 98.85% in favour. Many citizens had watched the count, found the numbers wrong, and began to protest openly.'),
    },
    {
      title: tx('那一夜', 'That night'),
      year: tx('1989 年 11 月 9 日', '9 November 1989'),
      age: 48,
      scene: 'bornholmer',
      text: tx('电视上说，东德人可以去西边了，好像是马上生效。博恩霍尔默街的关口外挤满了人，都在喊：「开门！」', 'The television says East Germans may go to the West, it seems at once. Outside the checkpoint at Bornholmer Strasse a huge crowd is shouting, “Open the gate!”'),
      echoes: [
        { when: ['keep'], text: tx('你想起了字典里夹着的东西。', 'You remember what is lying in the dictionary.') },
        { when: ['sweater'], text: tx('布丽塔穿着那件红毛衣，已经下楼了。', 'Britta is already downstairs, in her red sweater.') },
      ],
      options: [
        {
          label: tx('去敲姐姐家的门', 'Go and knock at your sister’s door'),
          result: tx('你走了半座城，凌晨两点按响门铃。她穿着睡衣，愣了一会儿，去烧水了。', 'You walk across half the city and ring at two in the morning. She stands there in her nightgown, stares, and goes to put the kettle on.'),
          flag: 'sister',
        },
        {
          label: tx('背上邮包，把旧东西带过去', 'Take your postbag and carry the old things over'),
          result: tx('人群推着你过了桥。有人往你包里塞了一瓶汽水，说：「邮局也来啦！」', 'The crowd pushes you across the bridge. Someone puts a bottle of lemonade in your bag: “Even the post is here!”'),
          flag: 'keep',
        },
        {
          label: tx('叫醒整栋楼的邻居，一起去', 'Wake the whole building and go together'),
          result: tx('你敲门敲得很熟练。有人穿着拖鞋就出来了，一路笑到桥上。', 'You have practice at knocking. Some come out in slippers, and laugh all the way to the bridge.'),
          effects: { ren: 2 },
        },
      ],
      fact: tx('当晚十一点半左右，关口的军官没有等到命令，自己开了门。一小时内约两万人过桥。', 'Around half past eleven the officer in charge, still without orders, opened the gate himself. Within an hour about twenty thousand people had crossed.'),
    },
  ],
  endings: [
    {
      id: 'file',
      title: tx('代号「信鸽」', 'Code name Pigeon'),
      scene: 'e-file',
      text: tx('1992 年，人们可以去看自己的档案了。你的老邻居们一个个去了，回来后，见到你不再打招呼。没有人来质问你。你倒宁愿有人来，好歹敲一下门。', 'In 1992 people may read their own files. One by one your old neighbours go, and afterwards no longer greet you. No one comes to accuse you. You almost wish someone would, if only to knock.'),
      hint: tx('你替别人看着这条街，也写了下来。', 'You kept an eye on the street for someone else, and wrote it down.'),
      when: (t) => has(t, 'inform') && ren(t) < 4,
    },
    {
      id: 'late',
      title: tx('迟到的邮件', 'Late post'),
      scene: 'e-late',
      text: tx('墙没了，你骑着车，把字典里夹着的东西一样样送出去。有的地址已经不在了，有的人也不在了。一位老太太接过去，看了看日期，问你要不要进来坐坐。', 'The Wall is gone. You cycle around delivering the things from the dictionary, one after another. Some addresses no longer exist, and some people don’t either. An old lady takes hers, looks at the date, and asks if you’d like to come in and sit down.'),
      hint: tx('有些东西不该丢，你就一直替人留着。', 'Some things shouldn’t be lost, so you kept them for others.'),
      when: (t) => count(t, 'keep') >= 3,
    },
    {
      id: 'rome',
      title: tx('第一次出远门', 'The first long journey'),
      scene: 'e-rome',
      text: tx('你和姐姐坐了两天火车，去了罗马。你给自己寄了张明信片，想看看它要走几天。街角有个旧水池，边上刻着一只青蛙，头被人摸得发亮。你也摸了一下。', 'You and your sister take the train for two days to Rome. You post yourself a card to see how many days it takes. On a street corner is an old fountain with a carved frog, its head rubbed shiny by hands. You touch it too.'),
      hint: tx('不管隔着什么，你和她都没有断过联系。', 'Whatever stood between you, you and she never lost touch.'),
      when: (t) => count(t, 'sister') >= 2,
    },
    {
      id: 'round',
      title: tx('整条街的邮递员', 'The whole street’s postman'),
      scene: 'e-round',
      text: tx('你退休那天，最后一趟走了整整五个小时。每扇门都开着，每家都要你坐一会儿。布丽塔的儿子也回来了，他握着你的手，说：「我妈信里全是您。」', 'On the day you retire, your last round takes five hours. Every door is open and everyone wants you to sit for a while. Britta’s son has come back too. He takes your hand and says, “My mother’s letters were all about you.”'),
      echoes: [
        { when: ['inform'], text: tx('没有人提起那份叫「信鸽」的档案。你自己提了。', 'No one mentions the file called Pigeon. You do.') },
      ],
      hint: tx('你送的是信，看见的是人。', 'You delivered letters, and you saw people.'),
      when: (t) => ren(t) >= 5,
    },
    {
      id: 'stamp',
      title: tx('新制服', 'A new uniform'),
      scene: 'e-stamp',
      text: tx('两边的邮局合成了一家，你领到新制服，路线也变长了，中间再没有墙。你把旧邮票分给年轻人。有个姓赵的中国学生挑走了印着电视塔的那枚，说要一直留着。', 'The two post offices become one. You get a new uniform and a longer round with no wall in the middle. You give your old stamps to young people. A Chinese student named Zhao picks the one with the television tower and says he will keep it always.'),
      hint: tx('信来了就送，日子也就这样过去了。', 'When letters came you delivered them, and so the days went by.'),
      when: () => true,
    },
  ],
};
