import { tx } from '../../../shared/i18n';
import type { Life, Tally } from '../types';

// Hidden leanings: yi = loyalty to the crew, gong = standing with the overseers.
const has = (t: Tally, flag: string) => t.flags.includes(flag);

/** 伊皮, an invented hauler who grows up on the building site of the Great Pyramid. */
export const ipi: Life = {
  id: 'ipi',
  name: tx('伊皮', 'Ipi'),
  role: tx('建大金字塔的工人', 'A builder of the Great Pyramid'),
  era: tx('古埃及 · 约公元前 2600 年', 'Ancient Egypt · about 2600 BC'),
  intro: tx('你十五岁，住在尼罗河边。法老胡夫要造一座山一样的陵墓，征工的船今天靠了岸。', 'You are fifteen and live by the Nile. The pharaoh Khufu wants a tomb like a mountain, and today the boat that collects workers has landed.'),
  theme: 'nile',
  cover: 'sledge',
  factLabel: tx('史实', 'History'),
  note: tx('伊皮是虚构的。年份为推算，学者对胡夫在位的年代仍有争论。', 'Ipi is invented. The years are estimates; scholars still debate when Khufu reigned.'),
  questions: [
    {
      title: tx('征工的船', 'The boat for workers'),
      year: tx('胡夫五年', 'Khufu, year 5'),
      age: 15,
      scene: 'levy',
      text: tx('每家要出一个人。名单上写的是你哥哥，可他刚有了孩子。船上的人在喊名字。', 'Every family must send one person. The list has your brother’s name, but he has just become a father. The man on the boat is calling names.'),
      options: [
        {
          label: tx('跳上船，说你就是他', 'Jump aboard and say you are him'),
          result: tx('文书看了你一眼，没有多问。哥哥追到水边，把自己的凉鞋扔给你。', 'The scribe looks at you and asks nothing. Your brother runs to the water’s edge and throws you his own sandals.'),
          effects: { yi: 2 },
        },
        {
          label: tx('和哥哥抽草秆决定', 'Draw straws with your brother'),
          result: tx('你抽到了短的。后来你才听说，哥哥手里的那根也折短了。', 'You draw the short one. Only later do you hear that your brother had broken his short as well.'),
          effects: { yi: 1 },
        },
        {
          label: tx('自己报名，去见见世面', 'Volunteer, to see the world'),
          result: tx('你站到了最前面。工头记住了这个不用人催的孩子。', 'You go and stand at the very front. The foreman remembers the boy who needed no pushing.'),
          effects: { gong: 2 },
        },
      ],
      fact: tx('许多学者认为，工人是轮班征来的，不是奴隶。当时人人都对上面负有劳役。', 'Many scholars think the workers were called up in shifts and were not slaves. Everyone then owed labour to those above them.'),
    },
    {
      title: tx('第一份活', 'First job'),
      year: tx('胡夫五年', 'Khufu, year 5'),
      age: 15,
      scene: 'bakery',
      text: tx('工地比你见过的任何村子都大。工头问你想去哪儿：拖石头、烤面包，还是给文书打下手？', 'The site is bigger than any village you have seen. The foreman asks where you want to go: hauling stone, baking bread, or helping the scribes?'),
      options: [
        {
          label: tx('拖石头，和大伙在一起', 'Haul stone with everyone else'),
          result: tx('第一天，你的肩膀就磨破了。旁边的赫努分给你半块布垫。', 'On the first day your shoulder is rubbed raw. Henu, next to you, gives you half his cloth pad.'),
          effects: { yi: 2 },
          memo: 'haul',
        },
        {
          label: tx('去面包房', 'The bakery'),
          result: tx('你学会了听声音判断面包熟没熟。全工地的人都认得你的脸。', 'You learn to tell by the sound if bread is done. Everyone on the site knows your face.'),
          effects: { yi: 1, gong: 1 },
          memo: 'bakery',
        },
        {
          label: tx('给文书打下手', 'Help the scribes'),
          result: tx('你认得了数字，也认得了自己的名字。赫努说你走路都变了。', 'You learn numbers, and what your own name looks like. Henu says you even walk differently.'),
          effects: { gong: 2 },
          flag: 'letters',
        },
      ],
      fact: tx('吉萨的工人镇出土了面包作坊和大量牛羊骨头，工人们吃得不差。', 'In the workers’ town at Giza archaeologists found bakeries and masses of cattle and sheep bones. The workers ate well.'),
    },
    {
      title: tx('湿沙子', 'Wet sand'),
      year: tx('胡夫八年', 'Khufu, year 8'),
      age: 18,
      scene: 'sledge',
      text: tx('你被派去拖石头。一罐水打翻在沙上，橇车忽然轻了一半。各队正在比赛，头名有赏布。', 'You are hauling stone. A jar of water spills on the sand, and suddenly the sledge is half as heavy. The gangs are racing, and the winner gets cloth.'),
      instead: [{ when: ['haul'], text: tx('你拖了三年石头。这天，一罐水打翻在沙上，橇车忽然轻了一半。各队正在比赛，头名有赏布。', 'You have hauled stone for three years. Today a jar of water spills on the sand, and suddenly the sledge is half as heavy. The gangs are racing, and the winner gets cloth.') }],
      options: [
        {
          label: tx('告诉所有的队', 'Tell every gang'),
          result: tx('那年没有哪队得头名，也没有人累倒。别的队见了你，会让出阴凉。', 'No gang came first that year, and no one dropped from exhaustion. When others see you now, they make room in the shade.'),
          effects: { yi: 3 },
        },
        {
          label: tx('只告诉自己队', 'Tell only your own gang'),
          result: tx('你们赢了三匹布。输掉的那队，往你们的绳子上抹了油。', 'You win three bolts of cloth. The losers rub grease on your ropes.'),
          effects: { yi: 1, gong: 1 },
        },
        {
          label: tx('报告监工，请他推广', 'Report it to the overseer for all to use'),
          result: tx('监工说这是他想出来的。不过从此，他有事总先找你。', 'The overseer says it was his idea. But from then on he comes to you first.'),
          effects: { gong: 3 },
        },
      ],
      fact: tx('后世的墓室壁画画了有人往橇车前倒水。实验证明，湿度合适时能省一半力气。', 'A later tomb painting shows someone pouring water in front of a sledge. Tests have shown that the right dampness halves the force needed.'),
    },
    {
      title: tx('滑落的石头', 'The sliding stone'),
      year: tx('胡夫十二年', 'Khufu, year 12'),
      age: 22,
      scene: 'accident',
      text: tx('坡道上，绳子断了一股，石头往回滑，压住了赫努的腿。你手里还拽着另一股绳。', 'On the ramp a rope snaps and the stone slides back onto Henu’s leg. You are still holding the other rope.'),
      echoes: [
        { when: ['bakery'], text: tx('赫努从前天天来面包房，找你要最硬的那块。', 'Henu used to come to your bakery every day and ask for the hardest loaf.') },
      ],
      options: [
        {
          label: tx('松手，冲过去拉他', 'Let go and run to pull him out'),
          result: tx('石头又滑了半步，你把他拖了出来。你的左手少了一截指头。', 'The stone slides another half step, and you drag him free. Your left hand is missing the tip of a finger.'),
          effects: { yi: 3, gong: -1 },
          memo: 'finger',
        },
        {
          label: tx('死死拽住，喊大家一起', 'Hold on, and shout for the others'),
          result: tx('十九个人拽住了那块石头。赫努的腿没保住，命保住了。', 'Nineteen people hold the stone. Henu loses his leg, and keeps his life.'),
          effects: { yi: 2, gong: 1 },
        },
        {
          label: tx('等监工的口令', 'Wait for the overseer’s order'),
          result: tx('口令来得不算慢。赫努后来从不提这件事，你也不提。', 'The order doesn’t take that long. Henu never speaks of it afterwards. Neither do you.'),
          effects: { gong: 2, yi: -1 },
          memo: 'waited',
        },
      ],
      fact: tx('工人墓里的骨头有接好的断骨。有个人截去一条腿后，又活了十四年。', 'Bones in the workers’ graves show set fractures. One man lived fourteen more years after losing a leg.'),
    },
    {
      title: tx('看不见的地方', 'Where no one will see'),
      year: tx('胡夫十五年', 'Khufu, year 15'),
      age: 25,
      scene: 'graffiti',
      text: tx('你在墓室顶上的夹层里干活，这里封上后，再没有人能进来。桶里还剩一点红颜料。', 'You are working in a space above the burial chamber. Once it is sealed, no one will ever come in again. There is a little red paint left in the bucket.'),
      echoes: [
        { when: ['finger'], text: tx('你的左手少了一截指头，端桶有点吃力。', 'Part of a finger is missing on your left hand, and the bucket is awkward to hold.') },
      ],
      options: [
        {
          label: tx('写上全队的名号', 'Write the name of your gang'),
          result: tx('你们叫「胡夫之友」。有人非要在旁边画一罐啤酒。', 'You are the “Friends of Khufu”. Someone insists on drawing a jar of beer beside it.'),
          effects: { yi: 2 },
          flag: 'mark',
        },
        {
          label: tx('写上赫努的名字', 'Write Henu’s name'),
          result: tx('赫努拄着拐杖在下面等你。你告诉他时，他假装眼睛进了沙。', 'Henu waits for you below on his crutch. When you tell him, he pretends there is sand in his eye.'),
          effects: { yi: 2 },
          flag: 'mark',
          instead: [{ when: ['waited'], result: tx('你告诉赫努时，他很久没有说话。后来他问：「写得直不直？」', 'When you tell Henu he says nothing for a long time. Then he asks, “Is it straight?”') }],
        },
        {
          label: tx('什么也不写，干完就走', 'Write nothing, finish and go'),
          result: tx('你把剩下的颜料交还库房。管库房的人很惊讶。', 'You return the rest of the paint. The storekeeper is astonished.'),
          effects: { gong: 2 },
        },
      ],
      fact: tx('大金字塔的夹层里真有工队用红颜料写的名号，1837 年才被人看到。', 'Gang names in red paint really are in the spaces above the Great Pyramid’s burial chamber. No one saw them until 1837.'),
    },
    {
      title: tx('少了的啤酒', 'Missing beer'),
      year: tx('胡夫十八年', 'Khufu, year 18'),
      age: 28,
      scene: 'beer',
      text: tx('这个月，每人的啤酒少了一罐，面包也小了。你带着二十个人，他们都看着你。', 'This month there is one jar of beer less for everyone, and the loaves are smaller. You lead twenty people, and they are all looking at you.'),
      echoes: [{ when: ['letters'], text: tx('你看得懂账板：数目对不上。', 'You can read the accounts: the numbers don’t match.') }],
      options: [
        {
          label: tx('全队坐下，不干了', 'The whole gang sits down and stops work'),
          result: tx('坐到中午，面包变回了原来的大小。监工记下了你的名字。', 'You sit until noon, and the loaves are their old size again. The overseer writes down your name.'),
          effects: { yi: 3, gong: -2 },
          memo: 'strike',
        },
        {
          label: tx('拿着账目去找管事的大人', 'Take the accounts to the official in charge'),
          result: tx('偷粮的人被换掉了。新来的人对你客客气气，不敢多话。', 'The thief is replaced. The new man is polite to you, and careful what he says.'),
          effects: { yi: 1, gong: 2 },
        },
        {
          label: tx('把自己那份分出去，劝大家忍', 'Give away your share, ask them to bear it'),
          result: tx('你瘦了一圈。大伙笑你傻，可谁都没有走。', 'You get thinner. They laugh at you for a fool, but no one leaves.'),
          effects: { yi: 2 },
        },
      ],
      fact: tx('面包和啤酒就是工钱。史上最早有记录的罢工，要到一千四百多年后。', 'Bread and beer were the wages. The first recorded strike in history came more than fourteen hundred years later.'),
    },
    {
      title: tx('裂缝', 'A crack'),
      year: tx('胡夫二十二年', 'Khufu, year 22'),
      age: 32,
      scene: 'crack',
      text: tx('法老墓室的花岗岩大梁上，有一条头发丝细的裂缝。只有你看见了。说出去，总要有人倒霉。', 'In a granite beam above the pharaoh’s chamber is a crack as thin as a hair. Only you have seen it. If you speak up, someone will be in trouble.'),
      echoes: [
        { when: ['mark'], text: tx('梁的上面，就是你写过红字的夹层。', 'Above the beam is the hidden space where you wrote in red.') },
        { when: ['strike'], text: tx('你的名字，早就在监工的本子上了。', 'Your name is already in the overseer’s book.') },
      ],
      options: [
        {
          label: tx('马上报告', 'Report it at once'),
          result: tx('大人们举着灯看了一夜。没有人倒霉，只是所有人都不许再提。', 'The great men study it by lamplight all night. No one gets into trouble, but no one may ever mention it again.'),
          effects: { gong: 2 },
        },
        {
          label: tx('用灰泥抹平，不声张', 'Smooth it over with plaster and say nothing'),
          result: tx('你抹得很平。之后每次走进那间屋子，你都先抬头看一眼。', 'You do it very neatly. Each time you enter that room afterwards, you look up first.'),
          effects: { yi: 1 },
        },
        {
          label: tx('先去问退下来的老石匠', 'First ask the old retired mason'),
          result: tx('老石匠摸了很久，说：「山也会裂，山还是山。」你这才睡着。', 'The old mason feels it for a long time and says, “Mountains crack too. They are still mountains.” Only then can you sleep.'),
          effects: { yi: 1, gong: 1 },
        },
      ],
      fact: tx('国王墓室的大梁今天仍有裂缝，那是墓室下沉几厘米造成的，至今没有塌。', 'The beams of the King’s Chamber are cracked to this day, because the chamber sank a few centimetres. It has never collapsed.'),
    },
    {
      title: tx('梅勒的船', 'Merer’s boat'),
      year: tx('胡夫二十六年', 'Khufu, year 26'),
      age: 36,
      scene: 'barge',
      text: tx('你调到梅勒的运石船上，从图拉运白石头。水涨得正高，工地催得紧。码头上，有个发烧的小工想搭船回家。', 'You now sail with Merer, carrying white stone from Tura. The river is high and the site is in a hurry. On the quay a boy with a fever asks for a ride home.'),
      echoes: [
        { when: ['waited'], text: tx('你想起坡道上，自己等口令的那一刻。', 'You think of the ramp, and of the moment you waited for the order.') },
      ],
      options: [
        {
          label: tx('多装两块石头', 'Load two stones more'),
          result: tx('船舷离水只剩一掌。你们到了，梅勒在日志里写：一切顺利。', 'The water is a hand’s breadth from the edge. You arrive, and Merer writes in his log: all went well.'),
          effects: { gong: 2, yi: -1 },
        },
        {
          label: tx('少装一块，捎上小工', 'Load one fewer and take the boy'),
          result: tx('他一路睡在石头的影子里。他母亲在岸上，给你们装了一篮无花果。', 'He sleeps all the way in the shade of the stones. On the bank his mother fills a basket with figs for you.'),
          effects: { yi: 3 },
        },
        {
          label: tx('照规矩装，一块不多不少', 'Load by the rule, no more, no less'),
          result: tx('四十个人，三十块石头，来回四天。你开始喜欢这条河的脾气。', 'Forty people, thirty stones, four days there and back. You begin to like this river’s moods.'),
          effects: { gong: 1 },
        },
      ],
      fact: tx('梅勒真有其人。他记录运石的日志 2013 年出土，是现存最早的有字纸草。', 'Merer was real. His log of the stone transports, found in 2013, is the oldest papyrus with writing we have.'),
    },
    {
      title: tx('法老走了', 'The pharaoh is gone'),
      year: tx('胡夫二十七年', 'Khufu, year 27'),
      age: 37,
      scene: 'funeral',
      text: tx('胡夫去世了，巨船拆开，埋进石坑。夜里，一个陌生人找到你，拿出一袋金子，想知道墓道怎么走。', 'Khufu has died, and his great ship is taken apart and buried in a pit. At night a stranger comes to you with a bag of gold. He wants to know the way through the passages.'),
      options: [
        {
          label: tx('告诉他', 'Tell him'),
          result: tx('金子比石头轻得多，可那晚你怎么也拿不稳。', 'Gold is much lighter than stone, yet that night you can’t hold it steady.'),
          flag: 'gold',
        },
        {
          label: tx('说不知道，请他走', 'Say you don’t know, and ask him to leave'),
          result: tx('他笑了笑，说总有人会说的。你把门闩了两道。', 'He smiles and says someone always talks. You bolt the door twice.'),
          effects: { yi: 1 },
        },
        {
          label: tx('向守卫告发', 'Report him to the guards'),
          result: tx('第二天，守卫多了一倍。你领到一匹细麻布，没舍得用。', 'Next day there are twice as many guards. You are given a bolt of fine linen, and can’t bring yourself to use it.'),
          effects: { gong: 2 },
        },
      ],
      fact: tx('埋船的石坑盖板上，写着继位的雷吉德夫的名字。船 1954 年重见天日。', 'The cover stones of the ship’s pit bear the name of Khufu’s successor Djedefre. The ship was found in 1954.'),
    },
    {
      title: tx('下一座山', 'The next mountain'),
      year: tx('雷吉德夫元年', 'Djedefre, year 1'),
      age: 38,
      scene: 'newsite',
      text: tx('新法老要去北边另造一座。工头们在收拾绳子和橇车。你在这里过了二十三年。', 'The new pharaoh will build his own farther north. The foremen are packing ropes and sledges. You have been here for twenty-three years.'),
      echoes: [
        { when: ['gold'], text: tx('那袋金子，还埋在你的床底下。', 'The bag of gold is still buried under your bed.') },
      ],
      options: [
        {
          label: tx('跟着去新工地', 'Go along to the new site'),
          result: tx('你把凉鞋系紧。走出很远回头看，那座山还是和刚离开时一样大。', 'You tie your sandals tight. Far along the road you look back. The mountain is as big as when you left.'),
          effects: { gong: 1 },
          flag: 'north',
        },
        {
          label: tx('留下，在山脚给自己修个小墓', 'Stay, and build yourself a small tomb at its foot'),
          result: tx('你用的是剩下的碎石和泥砖。老伙计们下了工，都来搭把手。', 'You use leftover stone and mud brick. After work your old mates all come and lend a hand.'),
          effects: { yi: 1 },
          flag: 'stay',
        },
        {
          label: tx('回老家种地', 'Go home and farm'),
          result: tx('船顺流走了两天。村口站着你哥哥，头发白了，正朝你挥手。', 'The boat drifts downstream for two days. At the village stands your brother, white-haired, waving at you.'),
          flag: 'home',
        },
      ],
      fact: tx('雷吉德夫的金字塔建在吉萨以北约八公里的阿布罗阿什，如今只剩底部。', 'Djedefre’s pyramid was built at Abu Rawash, about eight kilometres north of Giza. Only its base is left.'),
    },
  ],
  endings: [
    {
      id: 'gold',
      title: tx('太轻的金子', 'Gold too light'),
      scene: 'e-gold',
      text: tx('你有了房子和牛，却不敢说钱是哪来的。每逢有人提起那座山，你就起身去添水。到老你都在等，等有人来敲门。没有人来，这才是最难熬的。', 'You have a house and cattle and can’t say where the money came from. When anyone speaks of the mountain, you get up to fetch water. Into old age you wait for a knock at the door. No one comes, and that is the hardest part.'),
      hint: tx('有人出金子，买一条路。', 'Someone offers gold for a way in.'),
      when: (t) => has(t, 'gold') && (t.stats.yi ?? 0) < 12,
    },
    {
      id: 'overseer',
      title: tx('工头的手杖', 'The foreman’s staff'),
      scene: 'e-overseer',
      text: tx('你成了工头，手里有了手杖，身后有了跟班。新工地上有个十五岁的孩子，肩膀磨破了，不敢出声。你停下脚，撕下半幅衣襟，给他垫上。', 'You are a foreman, with a staff in your hand and helpers behind you. On the new site a boy of fifteen has rubbed his shoulder raw and doesn’t dare say so. You stop, tear a strip from your own shirt, and pad it for him.'),
      instead: [{ when: ['haul'], text: tx('你成了工头，手里有了手杖，身后有了跟班。新工地上有个十五岁的孩子，肩膀磨破了，不敢出声。你停下脚，从怀里摸出半块旧布垫。', 'You are a foreman, with a staff in your hand and helpers behind you. On the new site a boy of fifteen has rubbed his shoulder raw and doesn’t dare say so. You stop, and take half an old cloth pad from inside your shirt.') }],
      hint: tx('让监工信得过你，然后往北走。', 'Win the overseer’s trust, then go north.'),
      when: (t) => has(t, 'north') && (t.stats.gong ?? 0) >= 6,
    },
    {
      id: 'name',
      title: tx('石头里的名字', 'A name in the stone'),
      scene: 'e-name',
      text: tx('你死后，没有人再提起你。四千四百多年过去，有人举着灯爬进那间夹层，看见墙上的红字，颜色还像昨天写的。他念不准，但他念出了声。', 'After your death no one speaks of you again. More than four thousand four hundred years go by. Someone with a lamp climbs into the space above the chamber and sees red letters, as fresh as if painted yesterday. He can’t say them right, but he says them aloud.'),
      hint: tx('在没有人看得见的地方，留下一点什么。', 'Leave something where no one will see it.'),
      when: (t) => has(t, 'mark') && !has(t, 'home') && (t.stats.yi ?? 0) >= 14,
    },
    {
      id: 'tomb',
      title: tx('山脚下的小墓', 'A small tomb at the foot of the mountain'),
      scene: 'e-tomb',
      text: tx('你的墓只有几步宽，抬头就是那座山。门口刻着一句话：谁敢弄坏这里，就叫鳄鱼和河马来找他。识字的邻居念给大家听，大家都笑了，你也笑了。', 'Your tomb is only a few steps wide. Look up, and there is the mountain. Over the door is written: whoever harms this place, may crocodile and hippopotamus come for him. A neighbour who can read says it aloud. Everyone laughs, and so do you.'),
      hint: tx('留在山脚，哪儿也不去。', 'Stay at the foot of the mountain and go nowhere.'),
      when: (t) => has(t, 'stay'),
    },
    {
      id: 'river',
      title: tx('河边的田', 'The field by the river'),
      scene: 'e-river',
      text: tx('你又成了一个种地的人。河水每年涨一次，退一次。孙子不信你造过山，你就带他爬上土坡，等天晴，指给他看天边那个小小的尖角。', 'You are a farmer again. Every year the river rises once and falls once. Your grandson doesn’t believe you built a mountain. So on a clear day you take him up a mound and point to the tiny peak on the horizon.'),
      hint: tx('那座山是大家的，田是自己的。', 'The mountain belongs to everyone, the field is yours.'),
      when: () => true,
    },
  ],
};
