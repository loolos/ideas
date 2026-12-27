import { tx } from '../../../shared/i18n';
import type { Life, Tally } from '../types';

// The endings follow where he goes at last and whom or what he kept safe on the way.
const has = (t: Tally, flag: string) => t.flags.includes(flag);

/** 萨利姆, an invented Muslim silk merchant in the last years of the Kingdom of Granada, 1482-1526. */
export const salim: Life = {
  id: 'salim',
  name: tx('萨利姆', 'Salim'),
  role: tx('格拉纳达最后的丝绸商', 'A silk merchant in the last days of Granada'),
  era: tx('格拉纳达王国 · 1482—1526 年', 'Kingdom of Granada · 1482–1526'),
  intro: tx('你十九岁，刚接下父亲在丝绸市场的铺子。这里是西班牙最后一个穆斯林王国。铺子里有一匹红绸从来不卖，上面织着王宫墙上那句话：除了真主，没有胜者。', 'You are nineteen and have just taken over your father’s shop in the silk market. This is the last Muslim kingdom in Spain. One bolt of red silk is never for sale. Woven into it are the words from the palace walls: there is no victor but God.'),
  theme: 'granada',
  cover: 'silkgate',
  factLabel: tx('史实', 'History'),
  note: tx('萨利姆、以撒、巴蒂斯塔和扎赫拉是虚构的，战争、条约和几次驱逐都有史料可查。', 'Salim, Isaac, Battista and Zahra are invented. The war, the treaty and the expulsions are on record.'),
  questions: [
    {
      title: tx('要锁的门', 'Closing time'),
      year: tx('1482 年春', 'Spring 1482'),
      age: 19,
      scene: 'silkgate',
      place: tx('格拉纳达（今西班牙）', 'Granada (now Spain)'),
      text: tx('边境的阿尔哈马一夜之间丢了，逃难的人涌进城里。丝绸市场天黑就要锁门，一家人抱着孩子站在门口，问能不能进来睡一夜。守夜人看着你。', 'The border town of Alhama has fallen overnight, and refugees pour into the city. The silk market is locked at dusk. A family with children stands at the gate and asks to sleep inside for one night. The watchman looks at you.'),
      options: [
        {
          label: tx('让他们睡在你的铺子里', 'Let them sleep in your shop'),
          result: tx('早上他们走了，铺子扫得干干净净。最小的孩子把一颗石榴留在柜台上。', 'In the morning they are gone and the shop is swept clean. The smallest child has left a pomegranate on the counter.'),
          memo: 'guests',
        },
        {
          label: tx('给他们几条毯子，照样锁门', 'Give them blankets and lock the gate'),
          result: tx('规矩是规矩。你躺在床上，听见外面有孩子咳嗽，一直咳到天亮。', 'Rules are rules. You lie in bed and hear a child coughing outside until dawn.'),
        },
        {
          label: tx('先问清楚：边境到底怎么了', 'Ask them first: what happened at the border?'),
          result: tx('男人说，敌人是半夜搭梯子上来的，狗都没有叫。你第二天就去买了粮食。', 'They came up ladders at midnight, says the man, and not even the dogs barked. The next day you go and buy grain.'),
          memo: 'grain',
        },
      ],
      fact: tx('丝绸市场夜里真的上锁，还有人看守。阿尔哈马失守，通常被看作这场战争的开始。', 'The silk market really was locked and guarded at night. The loss of Alhama is usually counted as the start of the war.'),
    },
    {
      title: tx('热那亚人的价钱', 'The Genoese price'),
      year: tx('1483 年', '1483'),
      age: 20,
      scene: 'genoese',
      place: tx('马拉加（今西班牙）', 'Málaga (now Spain)'),
      text: tx('年轻的国王波阿布迪尔打了败仗，被敌人抓走了。港口人心惶惶，丝价一天比一天低。热那亚商人巴蒂斯塔说，现在就要，有多少收多少。', 'The young king Boabdil has lost a battle and been taken prisoner. The port is in a panic and silk is cheaper every day. Battista, a merchant from Genoa, says he will buy now, as much as you have.'),
      options: [
        {
          label: tx('全卖给他，只收现钱', 'Sell him everything for cash'),
          result: tx('钱袋很沉，价钱很轻。他临走说：「朋友，你卖得像是明天就要走。」', 'The purse is heavy, the price is light. “My friend,” he says as he leaves, “you sell like a man who is going away tomorrow.”'),
        },
        {
          label: tx('先给他货，明年再收钱', 'Give him the goods and take the money next year'),
          result: tx('他愣住了，当场写了两份字据。第二年春天，他真的带着钱来了，还多带了一面镜子。', 'He is amazed, and writes out two copies of the deal on the spot. The next spring he does come with the money, and a mirror as a gift.'),
          memo: 'battista',
        },
        {
          label: tx('不卖，等国王回来', 'Don’t sell: wait for the king to come back'),
          result: tx('几个月后国王回来了，丝价也回来了一点。大家都不说，他是答应了什么才回来的。', 'A few months later the king is back, and so is the price, a little. No one mentions what he had to promise for it.'),
        },
      ],
      fact: tx('热那亚人是格拉纳达丝绸的大主顾，城里有他们专用的客栈。敌人放国王回去，是要他和父亲争位。', 'The Genoese were among the best buyers of Granada’s silk and had their own inn there. The enemy freed the king so that he would fight his own father.'),
    },
    {
      title: tx('只够赎一个', 'Enough for one'),
      year: tx('1487 年秋', 'Autumn 1487'),
      age: 24,
      scene: 'malaga',
      place: tx('马拉加（今西班牙）', 'Málaga (now Spain)'),
      text: tx('马拉加守了三个多月，还是破了，城里人几乎全成了奴隶。你带着钱去赎人，钱只够赎一个。教过你织绸的老师傅在里面，旁边还有个没人认领的小女孩。', 'Málaga held out for over three months and fell. Almost everyone in it has been made a slave. You have come with money to buy people free, but it is only enough for one. The old master who taught you weaving is there. Beside him is a small girl whom no one has claimed.'),
      options: [
        {
          label: tx('赎小女孩，老师傅自己点了头', 'Buy the girl: the old man nods'),
          result: tx('她叫扎赫拉，六岁。走出很远，她还回头学老师傅的样子，把手举得高高的。', 'Her name is Zahra and she is six. Far down the road she still turns round and raises her hand high, just as he did.'),
          memo: 'zahra',
        },
        {
          label: tx('赎老师傅', 'Buy the old master'),
          result: tx('他一路没有说话。回到铺子，他摸着织机说：「她数数很好，数到了三百。」', 'He doesn’t speak on the road. Back in the shop he lays a hand on the loom. “She was good at counting,” he says. “She got to three hundred.”'),
          memo: 'master',
        },
        {
          label: tx('留下字据，把两个都带走', 'Sign a debt and take them both'),
          result: tx('你欠了四年的债。回程的骡子上，老人教女孩数经线，她叫扎赫拉，学得很快。', 'It puts you in debt for four years. On the mule home the old man teaches the girl to count threads. Her name is Zahra, and she learns fast.'),
          memo: 'zahra',
        },
      ],
      fact: tx('马拉加被围三个多月，粮食吃光，投降被拒。一万多幸存者沦为奴隶，只有少数人例外。', 'Málaga was besieged for over three months until the food was gone. Its surrender was refused, and more than ten thousand survivors were enslaved, with few exceptions.'),
    },
    {
      title: tx('石头的营地', 'A camp made of stone'),
      year: tx('1491 年秋', 'Autumn 1491'),
      age: 28,
      scene: 'santafe',
      place: tx('圣塔菲（今西班牙）', 'Santa Fe (now Spain)'),
      text: tx('只剩格拉纳达一座城了，被围了半年。敌人的营地着过一场火，他们没有走，反而用石头盖起了一座镇子。夜里，你摸出城，想用绸缎换面粉。', 'Only the city of Granada is left, and it has been under siege for half a year. The enemy camp burned down, but they didn’t leave. They are building a town of stone instead. At night you slip out to trade silk for flour.'),
      echoes: [
        { when: ['battista'], text: tx('黑暗里有人用热那亚口音叫你，是巴蒂斯塔，他在给军队供货。', 'In the dark someone calls you with a Genoese accent. It is Battista, who supplies the army.') },
        { when: ['grain'], text: tx('你当年存下的粮食，上个月吃完了。', 'The grain you once stored ran out last month.') },
      ],
      options: [
        {
          label: tx('换回两袋面粉，分给整条街', 'Bring back two sacks and share them with your street'),
          result: tx('每家分到三碗。那几天，整条街都是烤饼的味道，连猫都回来了。', 'Three bowls for each house. For a few days the whole street smells of flatbread, and even the cats come back.'),
        },
        {
          label: tx('什么都不换，回去告诉大家实情', 'Trade nothing: go back and tell people the truth'),
          result: tx('你说，他们连教堂的地基都挖好了。没有人骂你。过了很久，有人开始收拾院子。', 'They have already dug the foundations of a church, you say. No one curses you. After a long while someone begins to tidy the yard.'),
          memo: 'truth',
        },
        {
          label: tx('面粉留一半，另一半卖高价', 'Keep half the flour and sell half at a high price'),
          result: tx('你赚回了三年的亏空。买面粉的人里，有一个从前总让你赊账。', 'It makes up for three years of losses. One of the buyers is a man who always used to give you credit.'),
          memo: 'flour',
        },
      ],
      fact: tx('圣塔菲就是围城时建起的镇子，今天还在。几个月后，哥伦布的合同也在这里签订。', 'Santa Fe was built during the siege and still stands. A few months later the contract with Columbus was signed there.'),
    },
    {
      title: tx('塔上的旗', 'The banner on the tower'),
      year: tx('1492 年 1 月 2 日', '2 January 1492'),
      age: 28,
      scene: 'surrender',
      place: tx('格拉纳达（今西班牙）', 'Granada (now Spain)'),
      text: tx('国王交出了钥匙，阿尔罕布拉宫的塔上换了旗。街上很静。一个红头发的外乡人却走进你的铺子，摸着绸缎问价，说他打算一直往西走，去东方买丝绸。', 'The king has handed over the keys, and there is a new banner on the tower of the Alhambra. The streets are silent. But a red-haired stranger walks into your shop, feels the silk and asks the price. He means to sail west, he says, all the way, to buy silk in the East.'),
      echoes: [
        { when: ['zahra'], text: tx('扎赫拉躲在织机后面，数他靴子上的扣子。', 'Zahra hides behind the loom and counts the buckles on his boots.') },
        { when: ['master'], text: tx('老师傅停下织机，第一次没有起身招呼客人。', 'The old master stops his loom. For the first time he doesn’t get up for a customer.') },
      ],
      options: [
        {
          label: tx('剪一小块送他，好让他认得货', 'Cut him a small piece, so he will know good silk'),
          result: tx('他小心地夹进一本写满数字的册子里，说回来时一定还你一整匹。', 'He puts it carefully into a notebook full of numbers and promises you a whole bolt when he comes back.'),
          memo: 'sailor',
        },
        {
          label: tx('告诉他，往西只有水', 'Tell him that to the west there is only water'),
          result: tx('他笑了：「大家都这么说。」他走后，你把世界地图翻出来，看了好一会儿。', 'He laughs. “Everyone says so.” When he is gone you take out your map of the world and look at it for some time.'),
          memo: 'sailor',
        },
        {
          label: tx('请他改天再来，今天不做生意', 'Ask him to come another day: no business today'),
          result: tx('他看看塔，又看看你，脱下帽子走了。你关上门，才听见自己在哭。', 'He looks at the tower and then at you, takes off his hat and goes. Only when the door is shut do you hear yourself crying.'),
        },
      ],
      fact: tx('哥伦布写过，他亲眼看见王旗插上阿尔罕布拉宫的塔。条约答应保留清真寺，不强迫任何人改信。', 'Columbus wrote that he saw the royal banners on the towers of the Alhambra. The treaty promised to keep the mosques and force no one to convert.'),
    },
    {
      title: tx('一座房子换一头驴', 'A house for a donkey'),
      year: tx('1492 年 7 月', 'July 1492'),
      age: 29,
      scene: 'isaac',
      place: tx('格拉纳达（今西班牙）', 'Granada (now Spain)'),
      text: tx('国王下令，犹太人月底前必须离开，金银不许带走。以撒替你染了十年的丝，那种红只有他会。他站在门口问：「我的房子，你要不要？给一头驴就行。」', 'By royal order all Jews must leave by the end of the month, without gold or silver. Isaac has dyed your silk for ten years, and no one else can make that red. He stands at your door. “Do you want my house? A donkey will do.”'),
      options: [
        {
          label: tx('按原价买，钱换成他能带走的绸缎', 'Pay the full price in silk he can carry'),
          result: tx('绸缎一层层缠在他全家人身上。七月天，他们走得像一群过冬的人，还笑了。', 'The silk is wrapped round the whole family in layers. In July they walk off dressed for winter, and they are laughing.'),
          flag: 'friend',
        },
        {
          label: tx('不买，替他看着，等他回来', 'Don’t buy it: look after it until he returns'),
          result: tx('他写下染红的方子，塞进你手里，说：「那就先押给你这个。」', 'He writes down the recipe for his red and pushes it into your hand. “Then keep this as a deposit.”'),
          flag: 'friend',
        },
        {
          label: tx('给他一头好驴', 'Give him a good donkey'),
          result: tx('驴很壮，他谢了你两次。你搬进那座房子，染缸里的水还是红的。', 'It is a strong animal, and he thanks you twice. You move into the house. The water in the dye vat is still red.'),
          memo: 'donkey',
        },
      ],
      fact: tx('驱逐令就在格拉纳达签署。当时的史书写道，有人拿一座房子只换到一头驴。', 'The expulsion order was signed in Granada itself. A chronicler of the time wrote that people gave a house for a donkey.'),
    },
    {
      title: tx('国王的船', 'The king’s ship'),
      year: tx('1493 年 10 月', 'October 1493'),
      age: 30,
      scene: 'adra',
      place: tx('阿德拉港（今西班牙）', 'Port of Adra (now Spain)'),
      text: tx('波阿布迪尔带着一千多人，坐船去非洲，再也不回来了。按条约，三年内谁都可以走，也可以回来。你的货装在最后一条船上，船长问：「你上不上？」', 'Boabdil is sailing to Africa with more than a thousand people, and will never come back. By the treaty anyone may leave within three years, and return. Your goods are on the last ship. “Are you coming?” asks the captain.'),
      echoes: [
        { when: ['sailor'], text: tx('码头上都在说，那个红头发的人回来了，没有带回丝绸。', 'On the quay they say the red-haired man is back. He brought no silk.') },
        { when: ['truth'], text: tx('你想起那晚看见的石头地基。', 'You think of the stone foundations you saw that night.') },
      ],
      options: [
        {
          label: tx('上船去菲斯看看，再回来', 'Sail to Fez, have a look and come back'),
          result: tx('那边的市场很热闹，没有人认识你。你住了三个月，每天梦见自家门口的水声。', 'The market there is lively, and no one knows you. You stay three months, and every night you dream of the water running past your door.'),
          memo: 'fez',
        },
        {
          label: tx('只让货去，人留下', 'Send the goods and stay behind'),
          result: tx('船小得看不见了，你还站着。旁边的老兵说：「总得有人留下来，开着门。」', 'You stand there until the ship is too small to see. “Someone has to stay and keep a door open,” says the old soldier beside you.'),
        },
        {
          label: tx('把舱位让给一家没钱的人', 'Give your place to a family with no money'),
          result: tx('他们问你图什么。你想了半天，说：到了那边，替我看看丝价。', 'What do you want for it, they ask. You think for a while. When you’re there, you say, find out the price of silk for me.'),
          memo: 'berth',
        },
      ],
      fact: tx('条约让想走的人搭国王的船去非洲，只付船费。波阿布迪尔后来在菲斯度过余生。', 'The treaty let those who wished to leave sail to Africa on royal ships for the fare alone. Boabdil spent the rest of his life in Fez.'),
    },
    {
      title: tx('广场上的书', 'Books in the square'),
      year: tx('1499 年', '1499'),
      age: 36,
      scene: 'bookfire',
      place: tx('格拉纳达（今西班牙）', 'Granada (now Spain)'),
      text: tx('条约签了才八年。新来的大主教西斯内罗斯急着让所有人改信，下令交出阿拉伯文的书，在广场上烧掉，只留医书。一位老书商把一捆书塞进你的绸缎车里，转身就走。', 'The treaty is only eight years old. Archbishop Cisneros, newly arrived, is in a hurry to convert everyone. He orders all Arabic books handed in and burned in the square, except books of medicine. An old bookseller pushes a bundle into your cart of silk and walks away.'),
      echoes: [
        { when: ['zahra'], text: tx('扎赫拉十八岁了，认的字比你还多。', 'Zahra is eighteen now, and reads better than you do.') },
        { when: ['donkey'], text: tx('你住的还是以撒的房子，墙很厚。', 'You still live in Isaac’s house. Its walls are thick.') },
      ],
      options: [
        {
          label: tx('卷进绸缎里，拉回家', 'Roll them up in silk and take them home'),
          result: tx('士兵捏了捏布卷，夸料子厚实。你一路点头，汗把领子都湿透了。', 'A soldier squeezes the roll and praises the thick cloth. You nod all the way home, your collar soaked with sweat.'),
          flag: 'books',
        },
        {
          label: tx('跟士兵说：这些全是医书', 'Tell the soldiers they are all medical books'),
          result: tx('他翻开一页，问这是治什么的。你看了一眼，是首情诗，说：「治心口疼。」', 'He opens one and asks what it cures. You glance at the page. It is a love poem. “Pain in the chest,” you say.'),
          flag: 'books',
        },
        {
          label: tx('交出去，家里还有人要顾', 'Hand them over: you have people to look after'),
          result: tx('书封上有金线，烧起来是蓝的。你数着，一共十一本，每本的名字你都还记得。', 'There is gold thread on the covers, and it burns blue. You count eleven, and still remember every title.'),
          memo: 'burned',
        },
      ],
      fact: tx('当时的人说，至少烧了五千册阿拉伯文书。医书留了下来，送进了大学。', 'People of the time said at least five thousand Arabic books were burned. The medical ones were spared and went to a university.'),
    },
    {
      title: tx('路障', 'The barricade'),
      year: tx('1499 年 12 月', 'December 1499'),
      age: 36,
      scene: 'albaicin',
      place: tx('格拉纳达（今西班牙）', 'Granada (now Spain)'),
      text: tx('一个官差当街抓女人去受审，愤怒的邻居把他打死了。整个山坡街区都堵上了路。年轻人来敲你的门，要拿你的丝包去垒路障。山下，军队正在集合。', 'An officer dragging a woman off for questioning in the street has been killed by her furious neighbours. The whole hillside quarter has blocked its lanes. Young men knock at your door: they want your bales of silk for the barricade. Down below, soldiers are gathering.'),
      echoes: [
        { when: ['guests'], text: tx('领头的那个，就是当年留下石榴的孩子。', 'Their leader is the child who once left you a pomegranate.') },
        { when: ['flour'], text: tx('有人在后面小声说：他呀，围城时卖过高价面粉。', 'Someone behind them mutters: him? He sold flour at a high price in the siege.') },
        { when: ['berth'], text: tx('他们说，听说过你把船位让给别人的事。', 'They have heard, they say, how you gave away your place on the ship.') },
      ],
      options: [
        {
          label: tx('全搬去，那匹红绸除外', 'Let them have it all, except the red bolt'),
          result: tx('格拉纳达从来没有过这么好看的路障。十天里没有一支箭射穿它。', 'Granada has never seen such a beautiful barricade. In ten days not one arrow goes through it.'),
        },
        {
          label: tx('陪几位老人下山去谈', 'Go down with the elders to talk'),
          result: tx('你们空着手走。对面的伯爵也让人放下了弓。谈了十天，路障才一块块搬开。', 'You go with empty hands. On the other side the count has his men lower their bows. After ten days of talk the barricade comes down piece by piece.'),
        },
        {
          label: tx('打开地窖，让街坊的孩子躲进来', 'Open your cellar to the children of the street'),
          result: tx('地窖里挤了二十几个孩子，睡在丝包上。最小的那个问，明天还能不能来。', 'More than twenty children squeeze in and sleep on the bales. The smallest asks if they can come again tomorrow.'),
        },
      ],
      fact: tx('街区守了十天，经谈判才放下武器。随后官府说：改信，就赦免。条约从此成了空文。', 'The quarter held out for ten days and laid down its arms after talks. Then came the offer: convert and be pardoned. The treaty was dead.'),
    },
    {
      title: tx('最后的期限', 'The last day'),
      year: tx('1501 年', '1501'),
      age: 38,
      scene: 'deadlineday',
      place: tx('格拉纳达（今西班牙）', 'Granada (now Spain)'),
      text: tx('山里的起义也败了。现在只有两条路：受洗，或者离开；离开要先交十个金币。清真寺改成了教堂，邻居们排着队领新名字。今晚，你要做决定。', 'The rising in the mountains has failed as well. There are only two ways now: be baptised or leave, and leaving costs ten gold coins. The mosques are churches, and your neighbours queue for their new names. Tonight you have to decide.'),
      echoes: [
        { when: ['fez'], text: tx('你去过菲斯，知道那边的水声不一样。', 'You have been to Fez, and know that the water sounds different there.') },
        { when: ['zahra'], text: tx('扎赫拉说，你去哪里，她就去哪里。', 'Zahra says she will go wherever you go.') },
        { when: ['master'], text: tx('老师傅去年走了，把梭子留给了你。', 'The old master died last year and left you his shuttle.') },
        { when: ['burned'], text: tx('那十一本书的名字，你又默念了一遍。', 'You say the titles of those eleven books to yourself once more.') },
      ],
      options: [
        {
          label: tx('受洗，守住铺子', 'Be baptised and keep the shop'),
          result: tx('神父往你头上倒了水，问你想叫什么。你说随便。从那天起，你叫迭戈。', 'The priest pours water on your head and asks what name you want. Any, you say. From that day on you are Diego.'),
          flag: 'stay',
        },
        {
          label: tx('交十个金币，渡海去非洲', 'Pay the ten coins and cross to Africa'),
          result: tx('士兵押着你们走到海边。船开了，你抱着那匹红绸，没有回头，怕一回头就数不清那些塔。', 'Soldiers escort you to the sea. As the ship leaves you hold the red bolt and don’t look back, afraid you would lose count of the towers.'),
          flag: 'go',
        },
        {
          label: tx('躲进山里的养蚕村', 'Go up to a silkworm village in the mountains'),
          result: tx('山路走了三天。村里人看看你的手，说：「会缫丝就行。」没有人问你叫什么。', 'It is three days’ climb. The villagers look at your hands. “If you can reel silk, you’ll do.” No one asks your name.'),
        },
      ],
      fact: tx('离开要付十个多布拉金币，多数人付不起，只能受洗。次年，整个卡斯蒂利亚都不许再信伊斯兰教。', 'Leaving cost ten gold doblas. Most could not pay and were baptised. The next year Islam was forbidden in all of Castile.'),
    },
  ],
  endings: [
    {
      id: 'wall',
      title: tx('墙里的书', 'Books in the wall'),
      scene: 'e-bookwall',
      text: tx('白天你叫迭戈，礼拜天坐在教堂第三排。夜里，你把那捆书用红绸包好，砌进了墙。几百年后，工人拆墙，掉出来一卷红绸。书一页也没坏，情诗那本，折着一个角。', 'By day you are Diego, and on Sundays you sit in the third row at church. One night you wrap the books in the red silk and wall them up. Hundreds of years later workmen pull down the wall and out falls a roll of red. Not a page is spoiled. In the book of love poems, one corner is folded down.'),
      hint: tx('你留了下来，也有东西替你留了下来。', 'You stayed, and something stayed on for you.'),
      when: (t) => has(t, 'stay') && has(t, 'books'),
    },
    {
      id: 'diego',
      title: tx('两个名字', 'Two names'),
      scene: 'e-twonames',
      text: tx('你当了二十多年迭戈。1526 年，皇帝要禁你们的语言、衣服和澡堂，大家凑了八万金币，才换来暂缓。你捐了一份，签的是迭戈。回家路上，有个老人低声喊：「萨利姆。」你站住了，很久没有动。', 'You are Diego for more than twenty years. In 1526 the emperor wants to forbid your language, your clothes and your baths, and only eighty thousand ducats buy a delay. You give your share and sign as Diego. On the way home an old man says softly, “Salim.” You stop, and for a long time you don’t move.'),
      hint: tx('铺子还开着，招牌换了。', 'The shop is still open. The sign has changed.'),
      when: (t) => has(t, 'stay'),
    },
    {
      id: 'dyer',
      title: tx('那种红', 'That red'),
      scene: 'e-dyer',
      text: tx('在菲斯的染坊街，你闻到一股熟悉的味道。一个白胡子老人正弯腰搅着染缸，他抬头，看看你，又看看你怀里的红绸，说：「颜色有点旧了，拿来，我给你重染。」是以撒。', 'In the street of the dyers in Fez you catch a smell you know. An old man with a white beard is bent over a vat. He looks up at you, and then at the red silk in your arms. “The colour has faded,” he says. “Give it here, I’ll do it again.” It is Isaac.'),
      hint: tx('你没有占朋友的便宜，后来又渡过了海。', 'You didn’t take advantage of a friend, and later you crossed the sea.'),
      when: (t) => has(t, 'go') && has(t, 'friend'),
    },
    {
      id: 'tetouan',
      title: tx('白色的新城', 'A new white town'),
      scene: 'e-tetouan',
      text: tx('你在得土安落了脚，这座城是格拉纳达人重新盖起来的，街道弯得跟老家一样。你把铺子开在拐角，门朝北。孩子们问为什么不朝南，那边暖和。你说：这样风大的时候，能听见海。', 'You settle in Tetouan, a town rebuilt by people from Granada, with lanes that bend just as they did at home. Your shop is on a corner and its door faces north. Why not south, ask the children, it’s warmer. This way, you say, when the wind is strong you can hear the sea.'),
      hint: tx('你带走了红绸，也带走了整条街的样子。', 'You took the red silk with you, and the shape of a whole street.'),
      when: (t) => has(t, 'go'),
    },
    {
      id: 'mulberry',
      title: tx('山里的桑树', 'Mulberries in the mountains'),
      scene: 'e-mulberry',
      text: tx('你在山里养了一辈子蚕。神父一年来一次，给每个人登记新名字，写错了也没人去改。春天，全村静下来，听蚕吃桑叶，像下小雨。你把那句话织进每一匹布的反面，字很小，买的人从来没有发现。', 'You raise silkworms in the mountains for the rest of your life. Once a year a priest comes to write down new names, and no one corrects his mistakes. In spring the whole village falls silent to hear the worms eating leaves, like light rain. You weave those words into the back of every cloth, very small. No buyer ever notices.'),
      hint: tx('不是留在城里，也不是渡海，还有第三条路。', 'Not the city and not the sea: there was a third way.'),
      when: () => true,
    },
  ],
};
