import { tx } from '../../../shared/i18n';
import type { Life, Tally } from '../types';

// Hidden leaning: ji = keeping hold of the truth, against the town's gift for forgetting.
const has = (t: Tally, flag: string) => t.flags.includes(flag);
const ji = (t: Tally) => t.stats.ji ?? 0;

/** 塔德奥, an invented townsman of Macondo in García Márquez's One Hundred Years of Solitude. */
export const tadeo: Life = {
  id: 'tadeo',
  name: tx('塔德奥', 'Tadeo'),
  role: tx('马孔多的镇民', 'A townsman of Macondo'),
  era: tx('《百年孤独》世界 · 从建村到大雨', 'The world of One Hundred Years of Solitude · from the founding to the rain'),
  intro: tx('你的父母跟着布恩迪亚一家翻过山，在河边建了马孔多。村子很年轻，还没有一个人死去。', 'Your parents crossed the mountains with the Buendías and founded Macondo by the river. The village is so young that no one has died in it yet.'),
  theme: 'macondo',
  cover: 'ice',
  factLabel: tx('书中设定', 'From the book'),
  note: tx('非官方同人作品，背景取自加西亚·马尔克斯的《百年孤独》，会透露情节。塔德奥和他的故事是虚构的，年龄为推算。', 'Unofficial fan work set in the world of Gabriel García Márquez’s One Hundred Years of Solitude; it reveals the plot. Tadeo and his story are invented, and ages are estimates.'),
  questions: [
    {
      title: tx('一块冰', 'A block of ice'),
      year: tx('吉卜赛人来的那年', 'The year the gypsies came'),
      age: 8,
      scene: 'ice',
      text: tx('吉卜赛人的帐篷里，箱子一打开，冒出一股寒气。他们说这是冰。看一眼要钱，摸一下还要加钱。你只有一枚硬币。', 'In the gypsies’ tent a chest is opened and cold breath rises from it. They say this is ice. Looking costs money, touching costs more. You have a single coin.'),
      options: [
        {
          label: tx('全花掉，摸一下', 'Spend it all and touch it'),
          result: tx('你喊了一声：「它在烧！」那种烫，你一辈子都没忘。', 'You shout, “It’s burning!” You never forget that heat in all your life.'),
          effects: { ji: 1 },
        },
        {
          label: tx('去听白胡子老人讲远方', 'Hear the white-bearded man talk of far places'),
          result: tx('老人叫梅尔基亚德斯。他说世界很大，你听完，夜里梦见了海。', 'The old man is called Melquíades. He says the world is very large. That night you dream of the sea.'),
          flag: 'far',
        },
        {
          label: tx('把硬币带回家给母亲', 'Take the coin home to your mother'),
          result: tx('母亲把它缝进你的衣角。你后来问过很多人，冰是什么样子。', 'Your mother sews it into the hem of your shirt. Later you ask many people what ice is like.'),
          effects: { ji: 1 },
          memo: 'noice',
        },
      ],
      fact: tx('书里，布恩迪亚带儿子去看冰，说那是「这个时代最伟大的发明」。', 'In the book Buendía takes his sons to see ice and calls it “the great invention of our time”.'),
    },
    {
      title: tx('失眠症', 'The insomnia plague'),
      year: tx('失眠症那年', 'The year of insomnia'),
      age: 15,
      scene: 'labels',
      text: tx('全村人都睡不着了，接着开始忘事：先忘东西的名字，再忘用处。有人给每样东西贴标签。你也拿起了刷子。', 'No one in the village can sleep, and then people begin to forget: first the names of things, then what they are for. Someone puts labels on everything. You pick up a brush too.'),
      options: [
        {
          label: tx('先写邻居们的名字', 'First write the neighbours’ names'),
          result: tx('你挨家挨户问，写好贴在门上。有个老人每天出门，都要先念一遍自己。', 'You go from house to house, ask, and stick names on the doors. One old man reads himself aloud each time he goes out.'),
          effects: { ji: 2 },
          memo: 'doors',
        },
        {
          label: tx('先写牛和木薯怎么用', 'First write how to use the cow and the cassava'),
          result: tx('你写：这是牛，每天早上要挤奶。那头牛被你写得很有学问。', 'You write: this is the cow, it must be milked every morning. On your label the cow looks very learned.'),
          effects: { ji: 1 },
        },
        {
          label: tx('不写了，忘掉也很轻松', 'Stop writing: forgetting is easy too'),
          result: tx('你躺在院子里，天空没有名字，很好看。可你也想不起母亲叫什么。', 'You lie in the yard. The sky has no name and is beautiful. But you can’t remember your mother’s name either.'),
          effects: { ji: -2 },
          memo: 'forgot',
        },
      ],
      fact: tx('书里，村民靠标签留住记忆，还在村口写上「马孔多」。最后是梅尔基亚德斯治好了大家。', 'In the book the villagers hold on to memory with labels and even put up a sign saying “Macondo”. In the end Melquíades cures them all.'),
    },
    {
      title: tx('蓝色的命令', 'A blue order'),
      year: tx('里正来的那年', 'The year the magistrate came'),
      age: 17,
      scene: 'bluehouse',
      text: tx('政府派来一位里正，叫莫斯科特。他的第一道命令，是把所有房子刷成蓝色。可村里的房子，一直都是白的。', 'The government sends a magistrate named Moscote. His first order: paint every house blue. But the houses of the village have always been white.'),
      options: [
        {
          label: tx('刷成蓝色，省得麻烦', 'Paint it blue, to avoid trouble'),
          result: tx('全村只有你家是蓝的。鸟绕着你家飞，大概以为那是天。', 'Yours is the only blue house in the village. Birds circle it, perhaps taking it for sky.'),
          effects: { ji: -1 },
          memo: 'blue',
        },
        {
          label: tx('重新刷一遍白的', 'Paint it white again'),
          result: tx('你刷得比原来还白。里正路过时，用手挡了挡眼睛。', 'You make it whiter than before. When the magistrate passes, he shades his eyes with his hand.'),
          effects: { ji: 1 },
        },
        {
          label: tx('去问布恩迪亚怎么办', 'Ask Buendía what to do'),
          result: tx('他正揪着里正的领子往村口走。你跟在后面，拿着里正的帽子。', 'He is just carrying the magistrate out of the village by the collar. You follow behind with the magistrate’s hat.'),
          effects: { ji: 1 },
          memo: 'hat',
        },
      ],
      fact: tx('布恩迪亚把里正提到了村口。后来里正获准留下，房子爱刷什么颜色就刷什么颜色。', 'Buendía carried the magistrate to the edge of the village. Later he was allowed to stay, and everyone painted their houses any colour they liked.'),
    },
    {
      title: tx('数选票的夜里', 'The night of the count'),
      year: tx('战争开始那年', 'The year the war began'),
      age: 24,
      scene: 'ballots',
      text: tx('选举那晚，你帮忙搬票箱，看见里正把红票抽走，换成蓝票。几周后，奥雷里亚诺带着二十一个人要去打仗。', 'On election night you help carry the ballot box and see the magistrate take out red votes and put in blue ones. Weeks later Aureliano goes to war with twenty-one men.'),
      echoes: [
        { when: ['blue'], text: tx('里正见了你就笑，全村只有你家是蓝的。', 'The magistrate always smiles at you. Yours is still the only blue house.') },
      ],
      options: [
        {
          label: tx('拿上菜刀，跟他走', 'Take a kitchen knife and go with him'),
          result: tx('你们用菜刀拿下了兵营。天亮时，他让大家叫他上校。', 'With kitchen knives you take the barracks. At dawn he tells everyone to call him Colonel.'),
          flag: 'soldier',
        },
        {
          label: tx('把换票的事讲给全村听', 'Tell the whole village about the votes'),
          result: tx('有人叹气，有人说早就知道。第二天，没有人再提起。', 'Some sigh, and some say they always knew. Next day no one mentions it again.'),
          effects: { ji: 2 },
          memo: 'told',
        },
        {
          label: tx('回家，把门闩好', 'Go home and bolt the door'),
          result: tx('你听着枪声数到四十，又听见了鸡叫。', 'You count the shots up to forty, and then you hear the cock crow.'),
          effects: { ji: -1 },
        },
      ],
      fact: tx('书中自由派投红票，保守派投蓝票。上校后来发动三十二次起义，全都失败了。', 'In the book Liberals vote red and Conservatives blue. The Colonel later led thirty-two uprisings and lost them all.'),
    },
    {
      title: tx('小暴君', 'The little tyrant'),
      year: tx('战争第二年', 'The second year of the war'),
      age: 25,
      scene: 'arcadio',
      text: tx('上校走后，他的侄子阿尔卡蒂奥管镇子。他每天贴新告示，不听话就关人、枪毙。今天，他要枪毙老里正。', 'With the Colonel gone, his nephew Arcadio rules the town. Every day there is a new notice, and whoever disobeys is locked up or shot. Today he wants to shoot the old magistrate.'),
      echoes: [
        { when: ['soldier'], text: tx('你腿上中了一枪，刚被送回来养伤。', 'You took a bullet in the leg and have just been sent home to recover.') },
        { when: ['hat'], text: tx('当年里正被提出村口，是你替他拿的帽子。', 'When the magistrate was carried out of the village, you held his hat.') },
      ],
      options: [
        {
          label: tx('跑去告诉他祖母乌尔苏拉', 'Run and tell his grandmother Úrsula'),
          result: tx('老太太提着鞭子冲进兵营，从院子这头抽到那头。从那天起，镇上听她的。', 'The old lady storms into the barracks with a whip and drives him from one end of the yard to the other. From that day the town listens to her.'),
          effects: { ji: 1 },
        },
        {
          label: tx('把每张告示都抄一份藏好', 'Copy every notice and hide the copies'),
          result: tx('你抄了满满一箱。后来他被枪毙了，只有你还记得第四号告示。', 'You fill a whole box. When he is later shot, only you still remember notice number four.'),
          effects: { ji: 2 },
          memo: 'notices',
        },
        {
          label: tx('穿上他发的制服', 'Put on the uniform he hands out'),
          result: tx('制服上有金穗子。乌尔苏拉看见你，说：「你妈妈知道吗？」', 'It has gold braid. Úrsula sees you and says, “Does your mother know?”'),
          effects: { ji: -1 },
          memo: 'uniform',
        },
      ],
      fact: tx('乌尔苏拉用鞭子救下里正，接管了镇子。阿尔卡蒂奥后来被保守派军队枪决。', 'Úrsula saved the magistrate with her whip and took charge of the town. Arcadio was later shot by the Conservative army.'),
    },
    {
      title: tx('停战', 'Armistice'),
      year: tx('签和约那年', 'The year of the treaty'),
      age: 44,
      scene: 'treaty',
      text: tx('打了快二十年，上校签了停战和约。政府答应给老兵发养老金，要登记名字。人们说，那笔钱要等很久。', 'After nearly twenty years of war the Colonel signs an armistice. The government promises the old soldiers a pension, and names must be registered. They say the money will take a long time.'),
      echoes: [
        { when: ['soldier'], text: tx('你的名字也在老兵册子上。', 'Your name is on the soldiers’ list too.') },
        { when: ['uniform'], text: tx('那件金穗子制服，早就改成了孩子的被面。', 'The uniform with the gold braid was made into a child’s quilt long ago.') },
      ],
      options: [
        {
          label: tx('帮老兵们填表、写信', 'Help the old soldiers with forms and letters'),
          result: tx('你写了两百多封信。邮差每周五来，每次都摇头。', 'You write over two hundred letters. The postman comes every Friday, and shakes his head every time.'),
          effects: { ji: 1 },
          flag: 'letters',
        },
        {
          label: tx('劝大家别等了，种地吧', 'Tell them to stop waiting and plant'),
          result: tx('有人听了你的话，有人和你绝交。那年玉米长得很好。', 'Some listen to you, and some never speak to you again. The maize is very good that year.'),
        },
        {
          label: tx('向上校买一条小金鱼', 'Buy a little gold fish from the Colonel'),
          result: tx('他收下金币，又把金币熔了做成新的鱼。你把小鱼挂在脖子上。', 'He takes your gold coin and melts it down for the next fish. You wear the little fish around your neck.'),
          memo: 'fish',
        },
      ],
      fact: tx('书中老兵的养老金始终没有发下来。上校晚年一直做小金鱼，做好了又熔掉。', 'In the book the pension never comes. In old age the Colonel makes little gold fishes and melts them down again.'),
    },
    {
      title: tx('黄色的火车', 'The yellow train'),
      year: tx('火车来的那年', 'The year the train came'),
      age: 50,
      scene: 'train',
      text: tx('火车开进了马孔多，带来电灯和电影院。昨天片子里死掉的人，今天又活着演别人。观众觉得上当，要砸椅子。', 'The train comes to Macondo, and with it electric light and a cinema. The man who died in yesterday’s film is alive today, playing someone else. The audience feels cheated and wants to smash the chairs.'),
      echoes: [
        { when: ['noice'], text: tx('镇上也有了冰厂，你总算摸到了冰。', 'The town has an ice factory now, and at last you have touched ice.') },
      ],
      options: [
        {
          label: tx('一起砸', 'Smash them too'),
          result: tx('你砸了两把，出了一身汗。后来那种椅子，全镇家家都有半把。', 'You smash two and work up a sweat. Later every home in town has half of one of those chairs.'),
        },
        {
          label: tx('向大家解释，那都是假的', 'Explain that it is all pretend'),
          result: tx('大家听完更生气了：自己家的伤心事还哭不过来，谁要为假的哭？', 'Now they are really angry: we have more sorrows of our own than we can cry for, so who would cry over false ones?'),
          effects: { ji: 1 },
        },
        {
          label: tx('去车站，看火车往哪里开', 'Go to the station and see where the train goes'),
          result: tx('站长说，一直坐下去能到海边。你把时刻表背了下来。', 'If you stay on, says the stationmaster, you reach the sea. You learn the timetable by heart.'),
          flag: 'far',
        },
      ],
      fact: tx('书里真有这一幕。镇长只好出告示，说电影是「幻觉的机器」。', 'This scene really is in the book. The mayor has to put up a notice saying that the cinema is a “machine of illusions”.'),
    },
    {
      title: tx('香蕉公司', 'The banana company'),
      year: tx('香蕉公司来的那年', 'The year the banana company came'),
      age: 52,
      scene: 'banana',
      text: tx('外国人在铁轨对面盖了带铁丝网的房子，河也被他们挪了地方。种香蕉给的工钱是券，只能在公司的店里换火腿。', 'Foreigners build houses behind wire across the tracks, and have even moved the river. Growing bananas is paid in vouchers, good only for ham in the company’s shop.'),
      options: [
        {
          label: tx('去种植园干活', 'Work on the plantation'),
          result: tx('你领到一沓券和一条火腿。孩子们第一次吃饱，你的背再也没有直起来过。', 'You get a pile of vouchers and a ham. For the first time the children are full. Your back is never straight again.'),
          flag: 'worker',
        },
        {
          label: tx('把家里改成客栈', 'Turn your house into an inn'),
          result: tx('床不够，就挂吊床；吊床不够，就轮流睡。你学会了七种语言的「没房了」。', 'When there aren’t enough beds you hang hammocks; when there aren’t enough hammocks, people sleep in turns. You learn to say “no rooms” in seven languages.'),
          flag: 'inn',
        },
        {
          label: tx('谁的钱也不挣，照旧种玉米', 'Take no one’s money, go on growing maize'),
          result: tx('邻居说你傻。夜里，香蕉园的灯把你的玉米照得睡不着。', 'The neighbours call you a fool. At night the plantation lights keep your maize awake.'),
          effects: { ji: 1 },
          memo: 'maize',
        },
      ],
      fact: tx('书中香蕉公司给工人发券，只能换公司的火腿。这取材于哥伦比亚的真实历史。', 'In the book the company pays in vouchers good only for its own ham. This comes from real Colombian history.'),
    },
    {
      title: tx('车站广场', 'The square by the station'),
      year: tx('大罢工那年', 'The year of the great strike'),
      age: 70,
      scene: 'square',
      text: tx('工人罢工了，三千多人聚在车站等消息，有老人也有孩子。士兵架起机枪，限大家五分钟内离开。你也在人群里。', 'The workers are on strike, and more than three thousand people wait at the station for news, old people and children among them. Soldiers set up machine guns and give everyone five minutes to leave. You are in the crowd.'),
      echoes: [
        { when: ['worker'], text: tx('身边都是你在园子里的老工友。', 'All around you are old mates from the plantation.') },
        { when: ['inn'], text: tx('你的房客们几乎都来了。', 'Nearly all your lodgers have come.') },
        { when: ['maize'], text: tx('你是来给他们送玉米的。', 'You came to bring them maize.') },
      ],
      options: [
        {
          label: tx('扛起身边的孩子往外挤', 'Lift the child next to you and push your way out'),
          result: tx('枪响时，你刚挤到街角。孩子问你那是什么声音，你说不出话。', 'You have just reached the corner when the shots come. The child asks what that noise is. You can’t speak.'),
          effects: { ji: 1 },
          flag: 'saw',
        },
        {
          label: tx('留在原地，和大家一起', 'Stay where you are, with the others'),
          result: tx('你醒在一列没有灯的火车上，周围的人都是凉的。你跳了下去，走了一夜。', 'You wake on a train without lights, and everyone around you is cold. You jump off and walk all night.'),
          effects: { ji: 2 },
          flag: 'saw',
          memo: 'dead',
        },
        {
          label: tx('听话离开，马上回家', 'Do as you are told and go home at once'),
          result: tx('你关上窗。枪声很远，你告诉自己，那是在放鞭炮。', 'You close the window. The shots are far away. Those are fireworks, you tell yourself.'),
          effects: { ji: -2 },
        },
      ],
      fact: tx('小说取材于 1928 年的香蕉工人惨案。死了多少人，至今没有定论。', 'The novel draws on the banana workers’ massacre of 1928. How many died is disputed to this day.'),
    },
    {
      title: tx('雨', 'Rain'),
      year: tx('下雨的第四年', 'The fourth year of rain'),
      age: 74,
      scene: 'rain',
      text: tx('罢工之后就开始下雨，一直没停。公司走了，政府说：没有人死，工人都高高兴兴回家了。邻居们也都这么说。', 'After the strike it began to rain and has not stopped since. The company has gone. The government says no one died and the workers all went home happy. The neighbours say so too.'),
      echoes: [
        { when: ['saw'], text: tx('可是你当时在场。', 'But you were there.') },
        { not: ['saw'], text: tx('那天你听见了枪声，却没有回头看。', 'That day you heard the shots, and didn’t look back.') },
        { when: ['told'], text: tx('上一次你说出真相，第二天就没有人提了。', 'The last time you told the truth, no one mentioned it the next day.') },
        { when: ['forgot'], text: tx('你年轻时就知道，忘掉很轻松。', 'You have known since you were young how easy forgetting is.') },
        { when: ['doors'], text: tx('你当年写在各家门上的名字，早被雨泡没了。', 'The names you once wrote on the doors have long been washed away.') },
        { when: ['far'], text: tx('你又想起了那片没见过的海。', 'You think again of the sea you have never seen.') },
        { when: ['inn'], text: tx('你的客栈里，只剩墙上的霉花。', 'In your inn there is nothing left but mould on the walls.') },
        { when: ['notices'], text: tx('箱子里，还有你偷偷抄下的告示。', 'In your box are still the notices you secretly copied.') },
        { when: ['fish'], text: tx('挂在脖子上的小金鱼，摸着总是湿的。', 'The little gold fish around your neck is always wet.') },
      ],
      options: [
        {
          label: tx('一家家去说：死了很多人', 'Go house to house and say: many people died'),
          result: tx('人们给你端来热咖啡，很客气，像对待一个病人。你说完，又去敲下一家。', 'They bring you hot coffee, very politely, as if you were ill. When you have finished, you knock at the next door.'),
          effects: { ji: 2 },
          flag: 'tell',
        },
        {
          label: tx('收拾行李，坐末班火车走', 'Pack your things and take the last train'),
          result: tx('车厢里只有你和一篮发霉的面包。车开了很久，雨才停。', 'In the carriage are only you and a basket of mouldy bread. The train runs a long time before the rain stops.'),
          flag: 'leave',
          instead: [{ when: ['dead'], result: tx('你又坐上了火车。这一次车里有灯，身边是一篮发霉的面包。车开了很久，雨才停。', 'Once again you are on a train. This time there is light, and beside you a basket of mouldy bread. It runs a long time before the rain stops.') }],
        },
        {
          label: tx('修好屋顶，等雨停', 'Mend the roof and wait for the rain to end'),
          result: tx('你补了又补。有天早上忽然很安静，你还以为自己聋了。', 'You patch it again and again. One morning it is suddenly so quiet you think you have gone deaf.'),
        },
      ],
      fact: tx('书里，这场雨下了四年十一个月零两天。官方始终说，没有人死在车站。', 'In the book it rains for four years, eleven months and two days. Officially, no one ever died at the station.'),
    },
  ],
  endings: [
    {
      id: 'witness',
      title: tx('只有你还记得', 'Only you remember'),
      scene: 'e-witness',
      text: tx('你说到老，说到再没有人开门。最后肯听的，是一个不爱出门的小男孩。他认真地问你有多少人，你说，三千多。很多年后，全镇只有他还这么说。', 'You tell it until you are old, until no one opens the door any more. The last to listen is a little boy who hardly ever goes out. Gravely he asks you how many there were. More than three thousand, you say. Many years later he is the only one in town who still says so.'),
      hint: tx('大家都说没有发生过的事，你偏要说。', 'Everyone says it never happened. You say it anyway.'),
      when: (t) => has(t, 'tell') && ji(t) >= 6,
    },
    {
      id: 'sea',
      title: tx('时刻表的尽头', 'The end of the timetable'),
      scene: 'e-sea',
      text: tx('你在海边住了下来，给人修船。别人问你从哪里来，你说马孔多。没有人听过这个名字，地图上也找不到。你有时也会怀疑，便去摸一摸旧车票。', 'You settle by the sea and mend boats. When people ask where you come from, you say Macondo. No one knows the name, and it isn’t on any map. Sometimes you doubt it yourself, and then you touch the old train ticket.'),
      hint: tx('雨一直不停，末班车还等在站上。', 'The rain won’t stop, and the last train is still waiting at the station.'),
      when: (t) => has(t, 'leave'),
    },
    {
      id: 'inn',
      title: tx('没有客人的客栈', 'The inn without guests'),
      scene: 'e-inn',
      text: tx('你的客栈还开着，每天铺好十二张床。红蚂蚁搬走了门槛，杂草从地板里长出来。有一晚，真的有人敲门，说只住一夜。你高兴得忘了收钱。', 'Your inn is still open, and every day you make twelve beds. Red ants have carried off the threshold, and weeds grow through the floor. One night there really is a knock. Just one night, says the voice. You are so happy you forget to ask for money.'),
      hint: tx('热闹的时候开门，冷清的时候也不关。', 'Open in the lively times, and don’t close in the quiet ones.'),
      when: (t) => has(t, 'inn'),
    },
    {
      id: 'friday',
      title: tx('星期五的邮差', 'The Friday postman'),
      scene: 'e-friday',
      text: tx('每个星期五，你都换上干净衬衫，去等邮差。老朋友们一个个不来了，长凳慢慢空出来。信始终没有到。可你说，等的那一会儿，天气总是很好。', 'Every Friday you put on a clean shirt and go to wait for the postman. One by one your old friends stop coming, and the bench slowly empties. The letter never arrives. But you say that while you waited, the weather was always lovely.'),
      hint: tx('打过仗，或者替打过仗的人写过信。', 'You went to war, or wrote letters for those who had.'),
      when: (t) => (has(t, 'soldier') || has(t, 'letters')),
    },
    {
      id: 'wind',
      title: tx('风带走的名字', 'Names on the wind'),
      scene: 'e-wind',
      text: tx('你平平常常地老了，走的那天，有人在你床头放了一朵小黄花。很多年后，一阵大风把马孔多从地上抹去。风经过时，好像把每个人的名字都念了一遍。', 'You grow old, plainly and quietly. On the day you die someone lays a small yellow flower by your bed. Many years later a great wind wipes Macondo from the earth. As it passes, it seems to read out every name once more.'),
      hint: tx('没有做什么大事，小镇却也算上了你。', 'You did nothing great, but the town counts you among its own.'),
      when: () => true,
    },
  ],
};
