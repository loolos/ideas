import { tx } from '../../../shared/i18n';
import type { Life, Tally } from '../types';

// Hidden leaning: yi = loyalty to people.
const has = (t: Tally, flag: string) => t.flags.includes(flag);
const yi = (t: Tally) => t.stats.yi ?? 0;

/** 科尔宾, invented first mate of an unknown crew in Eiichiro Oda's One Piece. */
export const corbin: Life = {
  id: 'corbin',
  name: tx('科尔宾', 'Corbin'),
  role: tx('无名海贼团的二把手', 'First mate of a nameless pirate crew'),
  era: tx('《海贼王》世界 · 大海贼时代', 'The world of One Piece · Great Pirate Era'),
  intro: tx('你十七岁，在罗格镇码头扛货。今天全镇的人都往广场跑：海贼王罗杰要被处刑了。', 'You are seventeen and carry cargo on the docks of Loguetown. Today the whole town is running to the square: Gol D. Roger, King of the Pirates, is to be executed.'),
  theme: 'pirate',
  cover: 'setsail',
  factLabel: tx('作品设定', 'From the manga'),
  note: tx('非官方同人作品，背景取自尾田荣一郎的《海贼王》，会透露漫画最终章的情节。科尔宾和铁锅海贼团是虚构的。', 'Unofficial fan work set in the world of Eiichiro Oda’s One Piece; it reveals parts of the final saga. Corbin and the Iron Wok Pirates are invented.'),
  questions: [
    {
      title: tx('处刑台', 'The scaffold'),
      year: tx('大海贼时代元年', 'Great Pirate Era, year 1'),
      age: 17,
      scene: 'scaffold',
      place: tx('东海·罗格镇', 'East Blue · Loguetown'),
      text: tx('罗杰临死前笑着说，他的财宝全放在那个地方，想要就去找。广场先是一静，接着炸开了锅。身边的厨子多佛抓住你的胳膊。', 'Just before he dies, Roger laughs and says he left all his treasure in one place: go and find it. The square goes silent, then explodes. Beside you, Dover the cook grabs your arm.'),
      options: [
        {
          label: tx('「我们也出海吧！」', '“Let’s go to sea too!”'),
          result: tx('多佛把围裙一扔，说他当船长。你慢了一步，成了二把手。', 'Dover throws down his apron and says he’ll be captain. You are a second too slow, and end up first mate.'),
        },
        {
          label: tx('「先吃饭，吃完再说。」', '“Eat first. Then we’ll talk.”'),
          result: tx('多佛炒了一大锅饭。吃到锅底，你们已经商量好了船名。', 'Dover fries a great wok of rice. By the time you reach the bottom, you have agreed on the ship’s name.'),
          effects: { yi: 2 },
        },
        {
          label: tx('捡起罗杰脚边的一块碎木片', 'Pick up a splinter of wood from Roger’s feet'),
          result: tx('你把它穿上绳子挂在脖子上。多佛说，这就是我们的第一件宝物。', 'You hang it around your neck on a string. Dover says it is your first treasure.'),
          effects: { yi: 1 },
          memo: 'wood',
        },
      ],
      fact: tx('罗杰的遗言开启了大海贼时代，无数人出海寻找「大秘宝」ONE PIECE。', 'Roger’s last words began the Great Pirate Era, and countless people set out to find the One Piece.'),
    },
    {
      title: tx('第一面旗', 'The first flag'),
      year: tx('大海贼时代第 2 年', 'Great Pirate Era, year 2'),
      age: 18,
      scene: 'setsail',
      place: tx('东海', 'East Blue'),
      text: tx('你们有了一条旧渔船和五个人。多佛坚持把炒锅画在骷髅旗上。刚出港，就遇到一条被劫过的商船，船上还有人。', 'You have an old fishing boat and five people. Dover insists on painting his wok on the skull flag. Just out of port you meet a plundered merchant ship, with people still aboard.'),
      options: [
        {
          label: tx('救人，把粮食分一半给他们', 'Save them and share half your food'),
          result: tx('你们饿了四天。获救的船医没有下船，说这条船太需要她了。', 'You go hungry for four days. The ship’s doctor you saved never leaves. She says this boat needs her too badly.'),
          effects: { yi: 3 },
          memo: 'doctor',
        },
        {
          label: tx('救人，请他们付船费', 'Save them, and ask for a fare'),
          result: tx('你们有了第一笔收入。多佛买了一口新锅，旧的挂在桅杆上。', 'Your first earnings. Dover buys a new wok and hangs the old one on the mast.'),
          effects: { yi: 1 },
          memo: 'mast',
        },
        {
          label: tx('搬走剩下的货，赶紧离开', 'Take the cargo that’s left and go'),
          result: tx('货卖了好价钱。那几天，多佛做的饭都很咸。', 'The cargo brings a good price. For days, everything Dover cooks is too salty.'),
          effects: { yi: -2 },
        },
      ],
      fact: tx('每个海贼团都有自己的骷髅旗。对海贼来说，旗子代表信念，不能随便侮辱。', 'Every pirate crew has its own skull flag. To pirates it stands for what they believe in, and no one may insult it.'),
    },
    {
      title: tx('逆流而上的山', 'The sea that climbs a mountain'),
      year: tx('大海贼时代第 5 年', 'Great Pirate Era, year 5'),
      age: 21,
      scene: 'reverse',
      place: tx('颠倒山', 'Reverse Mountain'),
      text: tx('海水冲上山顶，再落进伟大航路。船太重，快要撞上石门了。你必须马上扔掉一样东西。', 'The sea rushes up the mountain and drops into the Grand Line. Your ship is too heavy and about to hit the gate. Something must go overboard now.'),
      options: [
        {
          label: tx('扔掉大炮', 'Throw out the cannon'),
          result: tx('船头一抬，擦着石门过去了。从此你们打架，全靠嗓门和跑得快。', 'The bow lifts and you scrape past. From now on you fight with loud voices and fast feet.'),
          effects: { yi: 1 },
          memo: 'unarmed',
        },
        {
          label: tx('扔掉攒下的金子', 'Throw out the gold you saved'),
          result: tx('金子落下去，亮了一下。多佛大笑，说海里也有人要花钱。', 'The gold flashes once as it sinks. Dover laughs: people down there need spending money too.'),
          effects: { yi: 2 },
          memo: 'poor',
        },
        {
          label: tx('扔掉大半粮食，保住金子', 'Throw out most of the food, keep the gold'),
          result: tx('你们喝了十二天鱼汤。到岸时，每个人都瘦了，金子一块没少。', 'You drink fish soup for twelve days. At landfall everyone is thinner, and not one coin is missing.'),
          memo: 'gold',
        },
      ],
      fact: tx('颠倒山的海水往高处流。山脚下有头叫拉布的鲸鱼，一直在等它的海贼伙伴回来。', 'On Reverse Mountain the sea flows uphill. At its foot a whale named Laboon still waits for his pirate friends to return.'),
    },
    {
      title: tx('难吃的果实', 'The awful fruit'),
      year: tx('大海贼时代第 9 年', 'Great Pirate Era, year 9'),
      age: 25,
      scene: 'fruit',
      place: tx('伟大航路·无名小岛', 'Grand Line · a nameless island'),
      text: tx('你们在沉船里捞到一颗恶魔果实。吃了会得到怪能力，但一辈子不能游泳。拿去卖，至少值一亿贝利。', 'In a wreck you find a Devil Fruit. Eat it and you gain a strange power, but can never swim again. Sold, it is worth at least a hundred million berries.'),
      echoes: [
        { when: ['poor'], text: tx('自从金子扔进海里，你们一直很穷。', 'You have been poor ever since the gold went overboard.') },
      ],
      options: [
        {
          label: tx('自己吃掉', 'Eat it yourself'),
          result: tx('味道像发霉的抹布。你发现自己能让锅变热，全船只有多佛觉得这很厉害。', 'It tastes like a mouldy rag. You find you can make woks hot. On the whole ship only Dover thinks this is great.'),
          flag: 'fruit',
        },
        {
          label: tx('卖掉，给大家换条好船', 'Sell it and buy a better ship'),
          result: tx('新船有六个房间。你选了离厨房最近的那一间。', 'The new ship has six cabins. You choose the one nearest the kitchen.'),
          effects: { yi: 2 },
        },
        {
          label: tx('扔回海里，免得招来强盗', 'Throw it back, so no one comes for it'),
          result: tx('当晚真有人找上门，翻遍全船，什么也没有找到。多佛一个月没理你。', 'That very night someone does come, searches the whole ship and finds nothing. Dover doesn’t speak to you for a month.'),
          effects: { yi: 1 },
        },
      ],
      fact: tx('恶魔果实再便宜也值一亿贝利。吃下的人会被大海讨厌，掉进水里就浑身无力。', 'Even the cheapest Devil Fruit is worth a hundred million berries. The sea hates whoever eats one, and in water they lose all strength.'),
    },
    {
      title: tx('拍卖场', 'The auction house'),
      year: tx('大海贼时代第 15 年', 'Great Pirate Era, year 15'),
      age: 31,
      scene: 'auction',
      place: tx('香波地群岛', 'Sabaody Archipelago'),
      text: tx('船要在这里镀膜，才能潜去海底。你路过拍卖场，台上在卖人。有个鱼人孩子看着你，前排坐着没人敢惹的天龙人。', 'Here ships are coated to travel under the sea. You pass an auction where people are sold. A fish-man child looks at you. In the front row sit the Celestial Dragons, whom no one dares cross.'),
      echoes: [
        { when: ['gold'], text: tx('当年保住的金子，还压在舱底。', 'The gold you once saved still lies in the hold.') },
      ],
      options: [
        {
          label: tx('半夜撬开笼子，带孩子走', 'Break the cage at midnight and take the child'),
          result: tx('你们连夜潜进海里，头顶全是军舰。孩子教会了你怎么跟鱼问路。', 'You dive that same night, warships overhead. The child teaches you how to ask fish for directions.'),
          effects: { yi: 3 },
          flag: 'wanted',
          memo: 'child',
        },
        {
          label: tx('出钱把孩子买下，再放走', 'Buy the child, then set them free'),
          result: tx('钱袋空了。孩子走出很远又跑回来，塞给你一片贝壳。', 'Your purse is empty. The child walks far off, runs back, and presses a shell into your hand.'),
          effects: { yi: 2 },
        },
        {
          label: tx('低头走开', 'Look down and walk on'),
          result: tx('你走得很快。那双眼睛跟了你很多年，比什么通缉令都难甩掉。', 'You walk fast. Those eyes follow you for years, harder to shake off than any wanted poster.'),
          effects: { yi: -2 },
          memo: 'eyes',
        },
      ],
      fact: tx('伤害天龙人，海军大将就会亲自出动。鱼人和人鱼常被抓来，高价卖作奴隶。', 'Harm a Celestial Dragon and a Navy admiral comes in person. Fish-men and merfolk are often caught and sold as slaves at high prices.'),
    },
    {
      title: tx('新世界的规矩', 'Rules of the New World'),
      year: tx('大海贼时代第 16 年', 'Great Pirate Era, year 16'),
      age: 32,
      scene: 'newworld',
      place: tx('伟大航路·新世界', 'Grand Line · the New World'),
      text: tx('后半段的海由四位皇帝般的大海贼占着。小船团要么投靠，要么东躲西藏。多佛问你：我们挂谁的旗？', 'Four great pirates rule the second half of the sea like emperors. A small crew joins one or keeps hiding. Dover asks: whose flag do we fly?'),
      options: [
        {
          label: tx('投到白胡子旗下', 'Join Whitebeard'),
          result: tx('他坐在那里像一座山，听完你们的名字，大笑着说锅不错。', 'He sits there like a mountain, listens to your names, and laughs: nice wok.'),
          effects: { yi: 1 },
          flag: 'white',
        },
        {
          label: tx('只挂自己的锅', 'Only our own wok'),
          result: tx('你们专走没人要的航线，认识了一百多个没人要的小岛。', 'You sail routes no one wants, and get to know more than a hundred islands no one wants.'),
          effects: { yi: 1 },
        },
        {
          label: tx('谁强就投靠谁', 'Join whoever is strongest'),
          result: tx('你备了三面旗，按天气换。有一回换错了，跑了整整两天。', 'You keep three flags and change them with the weather. Once you raise the wrong one, and run for two whole days.'),
          flag: 'turncoat',
          memo: 'flags',
        },
      ],
      fact: tx('白胡子、凯多、大妈、红发并称「四皇」。很多小岛靠挂他们的旗子保平安。', 'Whitebeard, Kaido, Big Mom and Red-Haired Shanks are the Four Emperors. Many small islands fly their flags for protection.'),
    },
    {
      title: tx('顶上战争', 'The Summit War'),
      year: tx('大海贼时代第 22 年', 'Great Pirate Era, year 22'),
      age: 38,
      scene: 'war',
      place: tx('香波地群岛', 'Sabaody Archipelago'),
      text: tx('海军要处死艾斯，白胡子带人去救，大屏幕正在直播这场仗。去马林梵多的船就要开了，多佛看着你。', 'The Navy will execute Ace, and Whitebeard has gone to save him. Giant screens show the battle live. A boat to Marineford is about to leave. Dover looks at you.'),
      echoes: [
        { when: ['white'], text: tx('你们挂着他的旗。', 'You fly his flag.') },
        { when: ['child'], text: tx('当年救下的鱼人孩子已经长大，第一个跳上了船。', 'The fish-man child you saved is grown now, and first to jump aboard.') },
        { when: ['eyes'], text: tx('拍卖场里那双眼睛，好像又在看你。', 'Those eyes from the auction seem to be watching you again.') },
        { when: ['flags'], text: tx('你那三面旗里，正好有一面是他的。', 'One of your three flags happens to be his.') },
      ],
      options: [
        {
          label: tx('去帮忙，能救一个是一个', 'Go and help, save whoever you can'),
          result: tx('你们没有靠近战场，只在外圈捞人，捞上来三十七个。两边的都有。', 'You don’t go near the fighting. At the edge you pull people from the water: thirty-seven, from both sides.'),
          effects: { yi: 3 },
          flag: 'wanted',
          instead: [{ when: ['fruit'], result: tx('你吃过果实，下不了水，就在船上拉绳子。你们在外圈捞上来三十七个，两边的都有。', 'You ate the fruit and can’t go into the water, so you haul the ropes. At the edge you pull out thirty-seven people, from both sides.') }],
        },
        {
          label: tx('留下，看到最后', 'Stay, and watch to the end'),
          result: tx('白胡子站着死去，说大秘宝真的存在。广场上，有人哭，有人开始买船。', 'Whitebeard dies on his feet, saying the One Piece is real. In the square some cry, and some start buying ships.'),
        },
        {
          label: tx('趁海军不在，去搬他们的仓库', 'The Navy is away: empty its warehouse'),
          result: tx('仓库里全是罐头和袜子。你们三年没有再买过袜子。', 'The warehouse holds nothing but tins and socks. You don’t buy socks again for three years.'),
        },
      ],
      fact: tx('白胡子和艾斯都死在马林梵多。白胡子临终喊出大秘宝真的存在，掀起新的出海潮。', 'Whitebeard and Ace both died at Marineford. Whitebeard’s last cry, that the One Piece is real, sent a new wave of people to sea.'),
    },
    {
      title: tx('没有旗子的岛', 'An island without a flag'),
      year: tx('大海贼时代第 22 年冬', 'Great Pirate Era, winter of year 22'),
      age: 38,
      scene: 'island',
      place: tx('伟大航路·新世界', 'Grand Line · the New World'),
      text: tx('白胡子死了，他保护过的岛没人管了。有个小岛的村长求你们留下。可是大妈的人也来了，每月要收十吨甜点。', 'Whitebeard is dead, and no one protects his islands. The mayor of a small one begs you to stay. But Big Mom’s people have come too: ten tons of sweets a month.'),
      echoes: [
        { when: ['white'], text: tx('这座岛和你们，挂过同一面旗。', 'This island once flew the same flag as you.') },
        { when: ['unarmed'], text: tx('可是你们船上，连一门炮都没有。', 'But your ship hasn’t a single cannon.') },
      ],
      options: [
        {
          label: tx('挂上锅旗，留下来守岛', 'Raise the wok flag and guard the island'),
          result: tx('你们打不过谁，只会放烟、敲锅、装作人很多。居然撑过了那个冬天。', 'You can’t beat anyone. You only make smoke, bang woks and pretend to be many. Somehow it lasts through the winter.'),
          effects: { yi: 3 },
        },
        {
          label: tx('教全村人做甜点', 'Teach the whole village to bake'),
          result: tx('多佛带着全村烤了一个月饼干。收账的人尝了一块，多坐了一会儿。', 'Dover and the village bake biscuits for a month. The collector tastes one, and stays a little longer.'),
          effects: { yi: 2 },
        },
        {
          label: tx('替大妈收甜点，从中抽一份', 'Collect sweets for Big Mom and take a cut'),
          result: tx('你有了新衣服和新名片。多佛不再让你进厨房。', 'You have new clothes and a new title. Dover no longer lets you into the kitchen.'),
          effects: { yi: -3 },
          flag: 'turncoat',
          memo: 'cut',
        },
      ],
      fact: tx('大妈用保护换甜点，每月十吨。交不上的国家，会被她的手下毁掉。', 'Big Mom trades protection for sweets, ten tons a month. Countries that can’t pay are destroyed.'),
    },
    {
      title: tx('船长的锅', 'The captain’s wok'),
      year: tx('大海贼时代第 23 年', 'Great Pirate Era, year 23'),
      age: 39,
      scene: 'captain',
      place: tx('伟大航路·新世界', 'Grand Line · the New World'),
      text: tx('多佛病了，再也握不住锅铲。他把那口旧锅推给你，说船长该换人了。船员们都看着你。', 'Dover is ill and can’t hold a ladle any more. He pushes the old wok towards you and says it’s time for a new captain. The crew are all looking at you.'),
      echoes: [
        { when: ['fruit'], text: tx('锅一到你手里，自己就热了。', 'The moment you hold the wok, it grows warm by itself.') },
        { when: ['cut'], text: tx('这一年来，他头一回让你进厨房。', 'It is the first time in a year that he lets you into the kitchen.') },
        { when: ['doctor'], text: tx('当年留下来的船医，对你摇了摇头。', 'The doctor who once stayed aboard shakes her head at you.') },
        { when: ['mast'], text: tx('那口锅，是他特意从桅杆上取下来的。', 'He had it taken down from the mast specially.') },
      ],
      options: [
        {
          label: tx('接过锅，当船长', 'Take the wok and be captain'),
          result: tx('你炒的第一锅饭糊了。没有人说话，全都吃完了。', 'You burn your first wok of rice. No one says a word, and they eat it all.'),
          flag: 'captain',
        },
        {
          label: tx('推给年轻人，自己还做二把手', 'Pass it to someone young, stay first mate'),
          result: tx('新船长是船上最年轻的舵手。她第一道命令，是让你去睡觉。', 'The new captain is the youngest helmsman aboard. Her first order is for you to get some sleep.'),
          effects: { yi: 2 },
          memo: 'mate',
        },
        {
          label: tx('掉转船头，送多佛回东海', 'Turn around and take Dover home to East Blue'),
          result: tx('走了七个月。他看见罗格镇的码头时，说：「哎，怎么这么小。」', 'It takes seven months. When he sees the docks of Loguetown he says, “Huh. Was it always this small?”'),
          effects: { yi: 1 },
          flag: 'home',
        },
      ],
      fact: tx('罗杰当年也得了治不好的病。他完成航行后解散船团，自己去向海军自首。', 'Roger too had an illness no one could cure. When his voyage was done he disbanded his crew and gave himself up to the Navy.'),
    },
    {
      title: tx('会沉没的世界', 'A sinking world'),
      year: tx('大海贼时代第 24 年', 'Great Pirate Era, year 24'),
      age: 40,
      scene: 'broadcast',
      place: tx('海上', 'At sea'),
      text: tx('天空中响起科学家贝加庞克的声音：海面还会上涨，世界将沉进海里。全船人停下手里的活，望着远处的小岛。', 'The voice of the scientist Vegapunk rings from the sky: the sea will rise again and the world will sink. All hands stop work and look at the small island in the distance.'),
      echoes: [
        { when: ['captain'], text: tx('大家都在等你这个船长开口。', 'Everyone is waiting for you, the captain, to speak.') },
        { when: ['mate'], text: tx('年轻的船长回过头，看着你。', 'The young captain turns round and looks at you.') },
        { when: ['home'], text: tx('你想，罗格镇的多佛应该也听见了。', 'Dover must be hearing this too, you think, in Loguetown.') },
        { when: ['wood'], text: tx('罗杰脚边的那块碎木片，还挂在你脖子上。', 'The splinter from Roger’s scaffold still hangs around your neck.') },
      ],
      options: [
        {
          label: tx('去小岛，教大家造船', 'Go to the island and teach them to build ships'),
          result: tx('你教的第一课是：先造厨房。孩子们学得比大人快。', 'Lesson one: build the galley first. The children learn faster than the grown-ups.'),
          effects: { yi: 2 },
        },
        {
          label: tx('全速前进，去找大秘宝', 'Full speed ahead to the One Piece'),
          result: tx('你升起满帆。如果世界真要沉，你想先看看罗杰到底在笑什么。', 'You set every sail. If the world really must sink, you want to know first what Roger was laughing about.'),
          flag: 'chase',
        },
        {
          label: tx('开饭，今天加两个菜', 'Dinner time. Two extra dishes today'),
          result: tx('大家边吃边吵世界哪天沉。吵到最后，决定先把碗洗了。', 'Everyone eats and argues about the day the world will sink. In the end you agree to do the dishes first.'),
          effects: { yi: 1 },
        },
      ],
      fact: tx('贝加庞克的遗言传遍世界。他说古代海面曾上涨两百米，而且那不是天灾。', 'Vegapunk’s last message went out to the whole world. He said the sea had once risen two hundred metres, and that it was no natural disaster.'),
    },
  ],
  endings: [
    {
      id: 'prison',
      title: tx('海底的牢房', 'A cell under the sea'),
      scene: 'e-prison',
      text: tx('海军翻出旧账，把你关进海底监狱推进城。隔壁的犯人问你犯了什么事，你说，救了几个不该救的人。那晚，有人从墙缝里递来半块面包。', 'The Navy digs up old charges and locks you in Impel Down, the prison under the sea. The man next door asks what you did. You say you saved a few people you weren’t supposed to. That night, half a loaf comes through a crack in the wall.'),
      hint: tx('救过不该救的人，又一直往风口浪尖上去。', 'Save those you shouldn’t, and keep sailing into the storm.'),
      when: (t) => has(t, 'wanted') && has(t, 'chase'),
    },
    {
      id: 'vassal',
      title: tx('别人的旗子', 'Someone else’s flag'),
      scene: 'e-vassal',
      text: tx('你手下有了六条船，每条都挂着别人的旗。宴会上你坐在很靠后的位子，菜很好，你总觉得少了点锅气。有天夜里，你在箱底翻出那面画着炒锅的旧旗。', 'You command six ships, each under someone else’s flag. At banquets you sit far from the top. The food is good, but always lacks something. One night, at the bottom of a chest, you find the old flag with the wok on it.'),
      hint: tx('谁强就跟谁走，总不会错。', 'Follow whoever is strongest. What could go wrong?'),
      when: (t) => has(t, 'turncoat') && yi(t) < 8,
    },
    {
      id: 'tavern',
      title: tx('罗格镇的小饭馆', 'A small place in Loguetown'),
      scene: 'e-tavern',
      text: tx('你在罗格镇开了一家小饭馆，墙上挂着那口旧锅。每天都有年轻人来问，伟大航路是什么样子。你说，先吃饭，吃完再说。然后你讲到打烊。', 'You open a small restaurant in Loguetown, with the old wok on the wall. Every day young people come to ask what the Grand Line is like. Eat first, you say, then we’ll talk. And you talk until closing time.'),
      hint: tx('有人想回到出发的地方，你陪他走了一趟。', 'Someone wanted to go back to where it began, and you went with him.'),
      when: (t) => has(t, 'home'),
    },
    {
      id: 'legend',
      title: tx('铁锅船长', 'The Iron Wok Captain'),
      scene: 'e-legend',
      text: tx('你没有找到大秘宝，报纸也从没登过你的照片。可是很多小岛的孩子都知道，看见画着炒锅的旗，就能跑去码头吃饭。他们叫你铁锅船长，说你比罗杰高。', 'You never found the One Piece, and no newspaper ever printed your face. But on many small islands children know that when a flag with a wok comes in, you run to the docks to eat. They call you the Iron Wok Captain, and say you are taller than Roger.'),
      hint: tx('接过那口锅，别弄丢了船上的人。', 'Take the wok, and don’t lose the people aboard.'),
      when: (t) => has(t, 'captain') && yi(t) >= 5,
    },
    {
      id: 'sail',
      title: tx('还在海上', 'Still at sea'),
      scene: 'e-sail',
      text: tx('后来的事，没有人写下来。有人说你们沉了，有人说在某个没有名字的岛边，见过一条冒着炊烟的船。风从那边吹来的时候，闻得到炒饭的味道。', 'No one wrote down what came next. Some say you sank. Others say that near an island without a name they saw a ship with smoke from its galley. When the wind blows from there, it smells of fried rice.'),
      hint: tx('不当英雄，也不下船。', 'Don’t be a hero, and don’t leave the ship.'),
      when: () => true,
    },
  ],
};
