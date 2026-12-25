import { tx } from '../../../shared/i18n';
import { has } from '../engine';
import type { CharacterDef } from '../types';

export const daiyu: CharacterDef = {
  id: 'daiyu',
  name: tx('林黛玉', 'Lin Daiyu'),
  epithet: tx('还泪之债', 'A debt of tears'),
  mechanic: tx('玉带林中挂', 'A jade belt in the wood'),
  howTo:
    tx('你自姑苏来，寄住在外祖母家。从初进荣府到焚稿那一夜，十回里每一回都有三种应法：说不说出口，哭不哭，留不留。原著里你怎么走，选项上标着「原作」。', 'You come from Suzhou to live in your grandmother’s house. From your arrival to the night the poems burn, ten parts give you three answers each: to speak or not, to weep or not, to stay or not. The novel’s own choices are marked.'),
  stats: [
    { key: 'lei', label: tx('泪', 'Tears'), max: 30, bad: 'low' },
    { key: 'ti', label: tx('体', 'Health'), max: 100, bad: 'low' },
    { key: 'shi', label: tx('诗名', 'Fame as a poet'), max: 100 },
    { key: 'zhi', label: tx('知心', 'Closeness'), max: 100 },
  ],
  initial: { lei: 30, ti: 60, shi: 0, zhi: 30 },
  perTurn: { ti: -3 },
  events: [
    {
      id: 'jinfu',
      title: tx('初进荣府', 'Arrival at the Rong mansion'),
      chapter: tx('第三回', 'Chapter 3'),
      text: tx('母亲去了，你随贾雨村上京，投奔外祖母家。下轿时便暗暗叮嘱自己：步步留心，时时在意，不肯轻易多说一句话，多行一步路。', 'Your mother is dead, and you travel to the capital to live with your grandmother. Stepping from the chair you tell yourself: watch every step, and never say a word too many.'),
      options: [
        {
          label: tx('处处留神，只陪着外祖母说话', 'Be careful, and stay by Grandmother'),
          result: tx('老太太搂着你心肝肉儿地哭。你吃饭、喝茶、漱口，样样学着这府里的规矩，倒也没出一点错。', 'She holds you and weeps, calling you her heart. You copy how this house eats, drinks and rinses, and make no mistake.'),
          effects: { ti: 3 },
        },
        {
          label: tx('见了宝玉，只觉眼熟得很', 'Meet Baoyu, who seems so familiar'),
          canon: true,
          result: tx('「这个妹妹我曾见过的。」他问你可有玉，你说没有，他便摔了那块玉。你夜里对着灯，第一回为他落了泪。', '“I have met this cousin before.” He asks if you have a jade too. You say no, and he hurls his own to the floor. That night, by the lamp, you shed your first tears for him.'),
          effects: { zhi: 6, lei: -1 },
        },
        {
          label: tx('说起自小吃人参养荣丸', 'Mention the ginseng pills you take'),
          result: tx('老太太说正好府里也配着，叫他们多配一料。你身子慢慢好了些。', 'Grandmother says they are made here too, and orders an extra batch. Little by little your health improves.'),
          effects: { ti: 6 },
        },
      ],
    },
    {
      id: 'xixiang',
      title: tx('共读西厢', 'Reading a forbidden play together'),
      chapter: tx('第二十三回', 'Chapter 23'),
      text: tx('沁芳闸桥边桃花底下，宝玉坐在石上看书。你扛着花锄走来，他慌忙把书往身后藏，说是《中庸》《大学》。', 'Under the peach blossom by the bridge, Baoyu sits reading. You come with your flower hoe, and he hides the book behind him. He says it is one of the Classics.'),
      options: [
        {
          label: tx('接过书来，一气看完', 'Take the book and read it all at once'),
          canon: true,
          result: tx('不顿饭时，十六出俱已看完，只觉词藻警人，余香满口。他说「我就是个多愁多病身」，你嗔他胡说，心里却记下了。', 'You finish all sixteen scenes, and the words stay sweet in your mouth. He quotes the lover’s lines at you. You scold him, but you remember them.'),
          effects: { zhi: 8, shi: 3 },
        },
        {
          label: tx('啐他一口：「你这该死的胡说！」', 'Snap at him: “What wicked nonsense!”'),
          result: tx('他赌咒发誓求饶，你扑哧一声笑了，眼圈却还红着。', 'He swears and begs for pardon. You burst out laughing, your eyes still red.'),
          effects: { zhi: 3, lei: -1 },
        },
        {
          label: tx('不理他，自回潇湘馆', 'Ignore him and go home'),
          result: tx('你独自走开。墙内飘出《牡丹亭》的曲子，「如花美眷，似水流年」，你听得站住了脚。', 'You walk off alone. Over the wall comes a song from The Peony Pavilion: “for you, fair as a flower, while the years flow by.” You stop and listen.'),
          effects: { ti: 2, shi: 2 },
        },
      ],
    },
    {
      id: 'zanghua',
      title: tx('葬花', 'Burying the flowers'),
      chapter: tx('第二十七回', 'Chapter 27'),
      text: tx('芒种节，众姐妹都在园中饯花神。昨夜你叫门，怡红院的丫头没给开，你在花荫下站了半宿。今早满地落红，无人收拾。', 'It is the day to bid the flowers farewell. Last night the maids at the Red Court would not open to you, and you stood half the night in the shadows. Now the ground is red with petals, and no one gathers them.'),
      options: [
        {
          label: tx('荷锄葬花，边葬边吟', 'Bury the petals, singing as you go'),
          canon: true,
          result: tx('「侬今葬花人笑痴，他年葬侬知是谁？」山坡那边，宝玉听得恸倒在地。', '“They laugh at me for burying flowers; who will bury me one day?” Beyond the slope, Baoyu hears and falls to the ground in grief.'),
          effects: { shi: 8, lei: -3, ti: -3 },
        },
        {
          label: tx('把花扫进沁芳溪，由它流去', 'Sweep them into the stream'),
          result: tx('水流到园外去，只怕又被人糟蹋。你叹了一口气，还是由它去了。', 'Outside the garden the water may turn foul. You sigh, and let them go.'),
          effects: { lei: -1 },
        },
        {
          label: tx('不出门了，在屋里歇着', 'Stay in your room and rest'),
          result: tx('你歪在床上一日不起。宝玉来了两回，你都叫紫鹃说睡着了。', 'You lie in bed all day. Baoyu comes twice, and each time you have Zijuan say you are asleep.'),
          effects: { ti: 4, zhi: -3 },
        },
      ],
    },
    {
      id: 'tipa',
      title: tx('题帕三绝', 'Poems on a handkerchief'),
      chapter: tx('第三十四回', 'Chapter 34'),
      text: tx('宝玉挨了打，躺在床上，却打发晴雯送来两条半新不旧的手帕。你拿着帕子，先是不解，继而心中五内沸然。', 'Baoyu, lying in bed after his beating, sends Qingwen to you with two old handkerchiefs. At first you are puzzled. Then your heart begins to burn.'),
      options: [
        {
          label: tx('研墨蘸笔，在帕上题诗三首', 'Grind ink and write three poems on them'),
          canon: true,
          result: tx('「眼空蓄泪泪空垂，暗洒闲抛却为谁？」写到后来，只觉浑身火热，面上作烧。', '“My eyes fill with idle tears; for whom do they fall in secret?” As you write, your whole body burns and your cheeks are hot.'),
          effects: { zhi: 10, shi: 5, lei: -2, ti: -3 },
        },
        {
          label: tx('收在枕边，一字不题', 'Keep them by your pillow, unwritten'),
          result: tx('你把帕子叠好压在枕下。有些话，不写出来也是明白的。', 'You fold them under your pillow. Some things are clear without being written.'),
          effects: { zhi: 4 },
        },
        {
          label: tx('叫晴雯带回去，说用不着', 'Send them back; you don’t need them'),
          result: tx('晴雯摸不着头脑地走了。你又后悔，又拉不下脸来叫她回来。', 'Qingwen leaves, baffled. Then you are sorry, but too proud to call her back.'),
          effects: { zhi: -6 },
        },
      ],
    },
    {
      id: 'juhua',
      title: tx('魁夺菊花诗', 'First prize for chrysanthemums'),
      chapter: tx('第三十七至三十八回', 'Chapters 37–38'),
      text: tx('海棠社开了第二回，以菊为题，十二首任人挑选。螃蟹宴还没散，姐妹们都在桌边冥思苦想。', 'The poetry club meets again: twelve chrysanthemum themes to choose from. The crab feast is not over, and the girls sit deep in thought.'),
      options: [
        {
          label: tx('一口气作《咏菊》《问菊》《菊梦》三首', 'Write three poems in one go'),
          canon: true,
          result: tx('李纨评定：《咏菊》第一，《问菊》第二，《菊梦》第三。潇湘妃子压了全场。', 'Li Wan judges: your three take first, second and third place. The River Queen has beaten them all.'),
          effects: { shi: 10, ti: -2 },
        },
        {
          label: tx('只作一首，留些余地给众人', 'Write just one, and leave room for others'),
          result: tx('你只交了一首，也得了好评。宝钗看你一眼，像是看明白了什么。', 'Your one poem is well liked. Baochai glances at you, as if she had understood something.'),
          effects: { shi: 5, ti: 1 },
        },
        {
          label: tx('替宝玉改诗', 'Improve Baoyu’s poem for him'),
          result: tx('他的《访菊》被你改了两个字，便活了。他乐得满屋子转。', 'You change two words and his poem comes alive. He dances round the room for joy.'),
          effects: { zhi: 5, shi: 2 },
        },
      ],
    },
    {
      id: 'lanyan',
      title: tx('兰言解疑癖', 'Kind words clear old doubts'),
      chapter: tx('第四十二、四十五回', 'Chapters 42, 45'),
      text: tx('行酒令时你随口说了两句《西厢》《牡丹亭》，宝钗事后私下叫住你，细细劝了一番。秋来你又咳嗽，她说每日一两燕窝最是养人。', 'In a drinking game you quoted two forbidden plays, and Baochai took you aside with kind advice. In autumn you cough again, and she says a little bird’s nest each day would do you good.'),
      options: [
        {
          label: tx('推心置腹，与她结为金兰', 'Open your heart and be sworn sisters'),
          canon: true,
          result: tx('「往日竟是我错了。」你们说了半夜的话，她每日打发人送燕窝来。', '“I was wrong about you all along.” You talk half the night, and every day she sends you bird’s nest.'),
          effects: { ti: 8 },
        },
        {
          label: tx('嘴上道谢，心里仍存着疑', 'Thank her, but keep your doubts'),
          result: tx('燕窝收下了，话却只说三分。', 'You take the bird’s nest, but tell her only a third of what you think.'),
          effects: { ti: 3 },
        },
        {
          label: tx('谢了好意，燕窝不要', 'Decline with thanks'),
          result: tx('你不想欠这个情。夜里咳得更厉害了，倒咳出两句好诗来。', 'You don’t want to owe her. The cough gets worse at night, though it brings you two good lines.'),
          effects: { ti: -3, shi: 3 },
        },
      ],
    },
    {
      id: 'qiuchuang',
      title: tx('秋窗风雨夕', 'Autumn window, wind and rain'),
      chapter: tx('第四十五回', 'Chapter 45'),
      text: tx('秋霖脉脉，阴晴不定。黄昏时天越发阴沉，雨滴竹梢，更觉凄凉。你拿起《乐府杂稿》，见有《秋闺怨》《别离怨》等词。', 'Endless autumn rain. At dusk the sky darkens, and drops fall from the bamboo. You pick up a book of old songs and find laments of autumn and parting.'),
      options: [
        {
          label: tx('挑灯拟作一篇《秋窗风雨夕》', 'Write a song of the autumn window'),
          canon: true,
          result: tx('「已觉秋窗秋不尽，那堪风雨助凄凉。」吟罢搁笔，方要安寝，丫鬟报说宝二爷来了。', '“The autumn at my window has no end; how can I bear the wind and rain as well?” You lay down the brush, and the maid announces Baoyu.'),
          effects: { shi: 8, lei: -2 },
        },
        {
          label: tx('宝玉戴着箬笠来访，留他说话', 'Baoyu comes in a straw hat; let him stay'),
          result: tx('你笑他像个渔翁，话一出口才觉不妥，羞得伏在桌上嗽个不住。他走时，你把自己的玻璃绣球灯给了他。', 'You laugh that he looks like a fisherman, then see what your words imply and hide your face, coughing. When he goes you give him your own glass lantern.'),
          effects: { zhi: 6 },
        },
        {
          label: tx('早早吹灯睡下', 'Put out the lamp and sleep early'),
          result: tx('雨声敲了一夜竹叶，你竟睡着了。', 'Rain taps the bamboo all night, and to your surprise you sleep.'),
          effects: { ti: 4 },
        },
      ],
    },
    {
      id: 'shiyu',
      title: tx('慧紫鹃情辞试莽玉', 'Zijuan tests Baoyu'),
      chapter: tx('第五十七回', 'Chapter 57'),
      text: tx('紫鹃哄宝玉说你要回苏州去，宝玉当了真，竟急得痴了，眼直手冷，口角流涎。府里乱成一团，老太太哭着骂紫鹃。', 'Zijuan tricked Baoyu by saying you will go back to Suzhou. He believed it and lost his wits: eyes fixed, hands cold. The house is in chaos, and Grandmother Jia weeps and scolds Zijuan.'),
      options: [
        {
          label: tx('托紫鹃把心意说给他听', 'Let Zijuan tell him how you feel'),
          result: tx('紫鹃悄悄对他说：姑娘哪里也不去。宝玉握着紫鹃的手：「活着，咱们一处活着；不活着，咱们一处化灰化烟。」', 'Zijuan tells him softly that you are going nowhere. He takes her hand. “If we live, we live together. If not, we’ll turn to ash and smoke together.”'),
          effects: { zhi: 10 },
          flag: 'zhiyan',
        },
        {
          label: tx('骂紫鹃多事，心里暗喜', 'Scold Zijuan, but be glad inside'),
          result: tx('你板着脸数落了紫鹃，夜里却翻来覆去睡不着，嘴角一直弯着。', 'You scold her with a stern face. That night you toss and turn, and can’t stop smiling.'),
          effects: { zhi: 5 },
        },
        {
          label: tx('越想越怕，哭了一夜', 'Grow afraid, and cry all night'),
          canon: true,
          result: tx('他这样待你，可你们终究做不得主。你把这一夜的泪都哭给了他。', 'He cares this much, yet neither of you can decide anything. You give him all of that night’s tears.'),
          effects: { lei: -3, zhi: 3 },
        },
      ],
    },
    {
      id: 'aojing',
      title: tx('凹晶馆联诗', 'Linking verses by the water'),
      chapter: tx('第七十六回', 'Chapter 76'),
      text: tx('中秋夜，众人散了，你和湘云走到凹晶馆，一池寒水，一轮冷月。湘云说，咱们联句罢。忽见池中黑影里飞起一只白鹤。', 'On Mid-Autumn night, after the others leave, you and Xiangyun walk to the cold pond under a cold moon. Xiangyun proposes linked verses. A white crane flies up from the dark water.'),
      options: [
        {
          label: tx('对出「冷月葬花魂」', 'Answer: “Cold moon buries the flower’s soul”'),
          canon: true,
          result: tx('湘云的「寒塘渡鹤影」刚落，你便接了这一句。她拍手叫好，又说：「诗固新奇，只是太颓丧了些。」', 'Xiangyun has just said “Over cold water a crane’s shadow passes,” and you reply. She claps. “Wonderful and new, but so very sad.”'),
          effects: { shi: 10, lei: -2, ti: -3 },
        },
        {
          label: tx('联到一半，收住不吟', 'Stop halfway'),
          result: tx('妙玉从山石后转出来，说好诗也不可过于悲凉，请你们去栊翠庵喝茶。', 'Miaoyu steps out from behind the rocks, says good verse should not be too sorrowful, and asks you both to her convent for tea.'),
          effects: { ti: 3 },
        },
        {
          label: tx('与湘云说些体己话', 'Talk heart to heart with Xiangyun'),
          result: tx('两个没娘的孩子，对着月亮说了半夜的话。', 'Two girls without mothers talk to the moon for half the night.'),
          effects: { ti: 3, shi: 3 },
        },
      ],
    },
    {
      id: 'diaobao',
      title: tx('风声', 'Rumours'),
      chapter: tx('第九十六回', 'Chapter 96'),
      text: tx('府里上下都在忙一桩喜事，人人见了你都躲着眼睛。沁芳桥边，傻大姐抽抽噎噎地说：宝二爷要娶宝姑娘了。', 'The house is busy with some happy event, and everyone avoids your eyes. By the bridge a simple maid sobs: Master Baoyu is going to marry Miss Baochai.'),
      options: [
        {
          label: tx('去怡红院，当面问个明白', 'Go and ask him to his face'),
          canon: true,
          result: tx('你脚下软绵绵的，像踩在棉花上，一径往怡红院去了。', 'Your legs are weak, as if you walked on cotton, but you go straight to the Red Court.'),
          flag: 'ask',
        },
        {
          label: tx('收拾诗稿，辞别贾府回苏州', 'Pack your poems and go home to Suzhou'),
          result: tx('你叫紫鹃把箱笼收拾起来，诗稿另装一箱。', 'You have Zijuan pack the trunks, with the poems in one of their own.'),
          flag: 'leave',
        },
        {
          label: tx('回潇湘馆，不言不语', 'Go back to your rooms in silence'),
          result: tx('你回到屋里，在窗下坐着，一句话也不说。', 'You sit down at the window and do not say a word.'),
        },
      ],
    },
  ],
  endings: [
    {
      id: 'fengao',
      title: tx('焚稿断痴情', 'Burning the poems'),
      source: tx('程高本', 'Full 120 chapters'),
      basis: tx('第九十六至九十八回', 'Chapters 96–98'),
      hint: tx('每回选标着「原作」的。', 'Always choose “As in the novel”.'),
      text: tx('掉包计成了。宝玉娶亲那夜，你把题过诗的旧帕、半生诗稿一一投进火盆。远远一阵细乐之声，你只说了一句「宝玉，宝玉，你好……」，便再没有下文。', 'The trick with the bride has worked. On Baoyu’s wedding night you drop the old handkerchiefs and half a lifetime of poems into the brazier. Music sounds far off. You say only, “Baoyu, Baoyu, you…” and then nothing more.'),
      verse: tx('一年三百六十日，风刀霜剑严相逼。', 'Three hundred and sixty days a year, the wind a knife, the frost a sword.'),
    },
    {
      id: 'leijin',
      title: tx('泪尽夭亡', 'The last tear'),
      source: tx('判词·脂批', 'Prophecy and notes'),
      basis: tx('据「绛珠还泪」之说与脂批推测，与掉包计无关', 'A guess from the tale of the debt of tears and old notes; no switched bride here'),
      hint: tx('每回选标着「原作」的，只是「风声」选「回潇湘馆，不言不语」。', 'Always choose “As in the novel”, except: at “Rumours” choose “Go back to your rooms in silence”.'),
      text: tx('你和他早已心意相通，可泪是有数的。宝玉不在身边的那个春末，你把最后一滴泪还了他。落花满地，潇湘馆竹影依旧。不是谁负了谁，只是债还完了。', 'You and he have long understood each other, but tears are numbered. At the end of a spring when he is away, you pay him the last one. Petals cover the ground, and the bamboo shadows are as before. Neither failed the other. The debt is simply paid.'),
      verse: tx('质本洁来还洁去，强于污淖陷渠沟。', 'Pure it came and pure shall go, not sink in mud and ditch.'),
    },
    {
      id: 'mushi',
      title: tx('木石前盟', 'The bond of wood and stone'),
      source: tx('架空', 'What if'),
      basis: tx('知心深、有直言、身子撑得住时可得', 'For a close bond, plain speaking, and enough strength'),
      hint: tx('每回选标着「原作」的，只是「初进荣府」选「处处留神，只陪着外祖母说话」，「慧紫鹃情辞试莽玉」选「托紫鹃把心意说给他听」，「凹晶馆联诗」选「联到一半，收住不吟」。', 'Always choose “As in the novel”, except: at “Arrival at the Rong mansion” choose “Be careful, and stay by Grandmother”; at “Zijuan tests Baoyu” choose “Let Zijuan tell him how you feel”; at “Linking verses by the water” choose “Stop halfway”.'),
      text: tx('你没有等别人替你做主，一径走进怡红院把话说明白了。宝玉跪到老太太跟前，死也不娶旁人。几番周折，竟成了。洞房那夜，你笑他呆，他笑你哭。泪还剩些，留着慢慢还罢。', 'You don’t wait for others to decide. You walk into the Red Court and say it plainly. Baoyu kneels to Grandmother Jia and swears to marry no one else, and after many turns it comes true. On the wedding night you laugh at his foolishness, he laughs at your tears. Some are left; you can pay them slowly.'),
      verse: tx('绛珠不必偿泪尽，木石原来也有缘。', 'The flower need not weep to the end; wood and stone can meet after all.'),
    },
    {
      id: 'xiaoxiang',
      title: tx('潇湘归去', 'Home to the bamboo rivers'),
      source: tx('架空', 'What if'),
      basis: tx('诗名有成、决意离府时可得', 'For a poet’s fame and the resolve to leave'),
      hint: tx('每回选标着「原作」的，只是「风声」选「收拾诗稿，辞别贾府回苏州」。', 'Always choose “As in the novel”, except: at “Rumours” choose “Pack your poems and go home to Suzhou”.'),
      text: tx('你把诗稿装了一箱，辞了外祖母，坐船回苏州。林家旧宅荒了，你收拾出一间书房。诗一首首传了出去，江南人都知道有个潇湘妃子。宝玉的信来过几回，你都收着，没有拆。', 'You pack your poems, bid your grandmother farewell and sail to Suzhou. The old Lin house is overgrown, but you clear a study. Your poems spread until the whole south knows the River Queen. Baoyu writes several times. You keep the letters, unopened.'),
      verse: tx('一帆风送潇湘去，诗名不待嫁衣成。', 'One sail of wind bears her home; a poet’s name needs no bridal gown.'),
    },
  ],
  whisper: (run) => {
    if (run.stats.lei <= 18) return tx('紫鹃替你拭泪，低声道：「姑娘，眼泪也有流干的时候。」', 'Zijuan wipes your tears and says softly, “Miss, even tears can run dry.”');
    if (run.stats.ti <= 25) return tx('夜里咳得厉害，帕子上见了红。', 'You cough badly in the night, and there is red on your handkerchief.');
    return null;
  },
  earlyEnd: (run) => {
    if (run.stats.lei > 0 && run.stats.ti > 0) return null;
    return run.stats.zhi >= 60 ? 'leijin' : 'fengao';
  },
  resolveEnding: (run) => {
    const s = run.stats;
    if (has(run, 'leave') && s.shi >= 25) return 'xiaoxiang';
    if (has(run, 'ask') && has(run, 'zhiyan') && s.zhi >= 55 && s.ti >= 35) return 'mushi';
    if (has(run, 'ask')) return 'fengao';
    if (s.zhi >= 50) return 'leijin';
    return 'fengao';
  },
};
