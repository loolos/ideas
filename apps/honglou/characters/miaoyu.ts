import { tx } from '../../../shared/i18n';
import { has } from '../engine';
import type { CharacterDef } from '../types';

export const miaoyu: CharacterDef = {
  id: 'miaoyu',
  name: tx('妙玉', 'Miaoyu'),
  epithet: tx('槛外之人', 'One beyond the threshold'),
  mechanic: tx('欲洁何曾洁', 'Longing to be pure'),
  howTo:
    tx('你本是苏州读书仕宦人家的小姐，自小多病，带发修行，如今住在大观园的栊翠庵里。八回里每一回三种做法：守着清净，动一点凡心，还是索性由着性子。云空未必空，庵门关得住几年？', 'You were born to a family of scholars in Suzhou. Sickly from childhood, you became a nun who kept her hair, and now live in Green Lattice Convent in the garden. In eight parts you choose each time: stay pure, feel a little, or follow your heart. How long can a gate hold you?'),
  stats: [
    { key: 'jie', label: tx('孤洁', 'Purity'), max: 100 },
    { key: 'chen', label: tx('尘心', 'Worldliness'), max: 100 },
  ],
  initial: { jie: 50, chen: 20 },
  whisper: (run) => (run.stats.chen >= 50 ? tx('你打坐时总静不下来，耳边像有人在叫你的俗名。', 'You can’t find peace in meditation. Someone seems to call you by your childhood name.') : null),
  events: [
    {
      id: 'xiatie',
      title: tx('下帖请入园', 'An invitation to the garden'),
      chapter: tx('第十七至十八回', 'Chapters 17–18'),
      text: tx('贾府盖了省亲别墅，要请几位带发修行的尼姑住进去。林之孝家的来说，有个苏州来的姑娘，文墨极通，模样又好，只是性情古怪。太太叫人去请，你却说了一句话。', 'The Jias have built a garden for the Imperial Consort and want nuns to live in it. They hear of a girl from Suzhou, learned and lovely, but odd. Lady Wang sends for you, and you give your answer.'),
      options: [
        {
          label: tx('「侯门公府，必以贵势压人，我不去」', '“Great houses bully with rank. I won’t go.”'),
          canon: true,
          result: tx('王夫人听了，笑说她既是官宦小姐，自然骄傲些，便命人写了帖子去请。你见了帖子，方才进府住进栊翠庵。', 'Lady Wang smiles that an official’s daughter may be proud, and sends a written invitation. With that in hand, you move into the convent.'),
          effects: { jie: 8 },
        },
        {
          label: tx('既有缘法，随请随到', 'Come at once; it is fate'),
          result: tx('你当日就收拾了经卷搬进园来。婆子们背地里说，这位倒好说话。', 'You pack your sutras and arrive the same day. The servants say this one is easy to deal with.'),
          effects: { chen: 4, jie: -4 },
        },
        {
          label: tx('要庵里的一应器具都由自己带来', 'Insist on bringing your own things'),
          result: tx('你的茶具、经卷、蒲团，一件件都是从苏州带来的，不许旁人碰。', 'Your tea bowls, sutras and mat all come from Suzhou, and nobody else may touch them.'),
          effects: { jie: 6 },
        },
      ],
    },
    {
      id: 'pincha',
      title: tx('栊翠庵品茶', 'Tea at the convent'),
      chapter: tx('第四十一回', 'Chapter 41'),
      text: tx('老太太带着刘姥姥来庵里吃茶。你亲捧了成窑五彩小盖钟奉茶。散了，你又悄悄拉宝钗、黛玉到耳房吃体己茶，宝玉也跟了来。道婆收了上面的茶盏来，那只成窑杯是刘姥姥吃过的。', 'Grandmother Jia brings Granny Liu to tea, and you serve it in a rare porcelain cup. Then you take Baochai and Daiyu aside for special tea, and Baoyu follows. The servant brings back the cups. Granny Liu drank from the rare one.'),
      options: [
        {
          label: tx('那杯不要了，搁在外头', 'You don’t want that cup now; leave it out'),
          canon: true,
          result: tx('宝玉讨了那杯去给刘姥姥。你说：「幸而那杯子是我没吃过的。」又把自己日常吃茶的绿玉斗斟了茶递给他。', 'Baoyu asks for it, to give to Granny Liu. “Lucky I never drank from it,” you say, and pour his tea into your own green jade cup.'),
          effects: { jie: 8, chen: 4 },
        },
        {
          label: tx('叫道婆洗净了收回', 'Have it washed and put away'),
          result: tx('你皱了皱眉，到底叫人用滚水烫了三遍收起来。', 'You frown, have it scalded three times, and put it back.'),
          effects: { jie: -4 },
        },
        {
          label: tx('亲手把杯子送给姥姥', 'Give the cup to Granny yourself'),
          result: tx('刘姥姥千恩万谢。你回来净了半日的手，自己也说不清是嫌脏，还是心软。', 'She thanks you a thousand times. You wash your hands for a long while, unsure if it was disgust or a soft heart.'),
          effects: { chen: 6, jie: -2 },
        },
      ],
    },
    {
      id: 'hongmei',
      title: tx('乞红梅', 'Asking for red plum'),
      chapter: tx('第五十回', 'Chapter 50'),
      text: tx('芦雪庵联句，宝玉落了第，李纨罚他去栊翠庵讨一枝红梅来插瓶。雪地里，你听见有人叩门，是宝玉。', 'Baoyu came last in the snow poems, and Li Wan sends him to beg a branch of red plum from you. In the snow you hear a knock. It is he.'),
      options: [
        {
          label: tx('开门，由他折一枝最好的', 'Open, and let him pick the finest branch'),
          canon: true,
          result: tx('宝玉扛着一枝二尺来高的红梅回去，众人都说好。你立在门里，看他的脚印一路往山下去。', 'He carries it home and everyone admires it. You stand in the gate and watch his footprints go down the hill.'),
          effects: { chen: 8 },
        },
        {
          label: tx('叫小尼折一枝，隔着门递出去', 'Have a novice pass one through the door'),
          result: tx('你始终没有露面。宝玉在门外作揖道谢，你在里头敲了一声木鱼。', 'You never show yourself. Baoyu bows outside and thanks you. Inside, you strike the wooden fish once.'),
          effects: { jie: 4, chen: 2 },
        },
        {
          label: tx('闭门不理，说庵里的梅不给俗人', 'Stay shut: no plum for vulgar people'),
          result: tx('宝玉空手回去，被罚作诗。你坐在禅床上，半日没念出一句经。', 'He goes back with nothing and must write a poem for it. You sit on your bench and can’t recite a single line.'),
          effects: { jie: 8, chen: 3 },
        },
      ],
    },
    {
      id: 'baitie',
      title: tx('槛外人遥叩芳辰', 'A birthday note'),
      chapter: tx('第六十三回', 'Chapter 63'),
      text: tx('宝玉生日。你想了一夜，还是提起笔来。', 'It is Baoyu’s birthday. You have thought about it all night, and at last pick up the brush.'),
      options: [
        {
          label: tx('写一张粉笺：「槛外人妙玉恭肃遥叩芳辰」', '“Miaoyu, beyond the threshold, sends wishes”'),
          canon: true,
          result: tx('你叫人悄悄送到怡红院，放在宝玉的砚台底下。他找邢岫烟问了半日，才写了「槛内人」回你。', 'You have the pink note laid under his inkstone. He asks around for a long time what to reply, and signs himself “one within the threshold”.'),
          effects: { chen: 8 },
        },
        {
          label: tx('搁下笔，念一卷经', 'Put down the brush and read a sutra'),
          result: tx('你把那张粉笺夹进经卷里，没有送出去。', 'You slip the note into the sutra and never send it.'),
          effects: { jie: 6 },
        },
        {
          label: tx('送一枝梅花过去，不留名字', 'Send a plum branch without a name'),
          result: tx('宝玉见了那枝梅，就知道是谁送的了。', 'Baoyu sees the branch and knows at once who sent it.'),
          effects: { chen: 5, jie: 2 },
        },
      ],
    },
    {
      id: 'xushi',
      title: tx('续中秋联句', 'Finishing the moon poem'),
      chapter: tx('第七十六回', 'Chapter 76'),
      text: tx('中秋夜，你出来赏月，在凹晶馆外听见湘云、黛玉联句，联到「冷月葬花魂」。你转出山石来，说好诗，只是太悲凉了。', 'On Mid-Autumn night you hear Xiangyun and Daiyu linking verses by the water, up to “cold moon buries the flower’s soul”. You step out and say it is good, but too sad.'),
      options: [
        {
          label: tx('请她们回庵，把联句续完', 'Ask them in, and finish the poem'),
          canon: true,
          result: tx('你提笔一气续了十三韵，把颓败凄楚之句都翻了过来，黛玉、湘云都叹服。天快亮了，你亲自送她们到门外。', 'You write thirteen more rhymes in one go and turn all the gloom around. Both are full of admiration. Near dawn you see them to the gate yourself.'),
          effects: { jie: 4, chen: 4 },
        },
        {
          label: tx('劝她们早些回去歇着', 'Tell them to go home and rest'),
          result: tx('你看着两个人的背影走远，自己在月下又站了一会儿。', 'You watch the two walk away, and stand a while longer in the moonlight.'),
          effects: { jie: 3 },
        },
        {
          label: tx('只说一句「不祥」，转身回庵', 'Say “A bad omen” and go back in'),
          result: tx('你关了庵门。那一夜的月亮，你再没出去看。', 'You shut the gate, and do not look at the moon again that night.'),
          effects: { jie: 6, chen: -2 },
        },
      ],
    },
    {
      id: 'tingqin',
      title: tx('听琴', 'Listening to the zither'),
      chapter: tx('第八十七回', 'Chapter 87'),
      text: tx('你同宝玉走到潇湘馆外，听见黛玉在里头弹琴吟诗。忽听得君弦「嘣」的一声断了。你站起来就走，回到庵里打坐，却怎么也定不下心来。', 'You and Baoyu come by Daiyu’s rooms and hear her play and sing. Suddenly a string snaps. You get up and leave, and back at the convent you can’t calm your mind.'),
      options: [
        {
          label: tx('强自打坐，把心事压下去', 'Force yourself to meditate'),
          canon: true,
          result: tx('夜深了，你恍惚觉得禅床乱晃，有人要来劫你，有人要来娶你。道婆们听见你乱嚷，请了大夫来，说是走火入魔。', 'Late at night the bench seems to sway. Men come to seize you, men come to marry you. The servants hear you cry out and fetch a doctor, who says your meditation went astray.'),
          effects: { chen: 10, jie: 2 },
        },
        {
          label: tx('索性去潇湘馆看看林姑娘', 'Go and see Miss Lin after all'),
          result: tx('你敲开门，黛玉愣了一下，请你进去坐。两个人对着断了弦的琴，都没说话。', 'Daiyu is startled, then asks you in. You sit before the broken string, and neither of you speaks.'),
          effects: { chen: 4, jie: -4 },
        },
        {
          label: tx('把那张琴谱烧了', 'Burn the sheet of music'),
          result: tx('火光一跳一跳。你看着纸灰飞起来，心里倒松快了些。', 'The flame flickers. You watch the ash rise, and your heart feels a little lighter.'),
          effects: { jie: 6, chen: -4 },
        },
      ],
    },
    {
      id: 'xichun',
      title: tx('与惜春下棋', 'Chess with Xichun'),
      chapter: tx('第八十七、一百一十一回', 'Chapters 87, 111'),
      text: tx('惜春常来庵里同你下棋。贾府一日不如一日，她说她也想剃了头，跟你一处修行。', 'Xichun often comes to play chess. The Jias are sinking day by day, and she says she wants to shave her head and join you.'),
      options: [
        {
          label: tx('同她下完这盘棋，不置可否', 'Finish the game and say neither yes nor no'),
          canon: true,
          result: tx('你吃了她一角，她笑说你是「倒脱靴势」。棋下完了，话也就没再提。', 'You take a corner of hers and she laughs. The game is over, and nothing more is said about it.'),
          effects: { jie: 4 },
        },
        {
          label: tx('劝她：修行不是躲事', 'Tell her: a nun’s life is no hiding place'),
          result: tx('惜春低头想了半日，说：「我知道了。」', 'She looks down for a long time. “I understand.”'),
          effects: { chen: 4 },
        },
        {
          label: tx('答应她，将来一处作伴', 'Promise you will live together one day'),
          result: tx('惜春眼圈一红，握住你的手。', 'Her eyes redden, and she takes your hand.'),
          effects: { jie: 2, chen: 2 },
        },
      ],
    },
    {
      id: 'jienan',
      title: tx('府中无人', 'An empty house'),
      chapter: tx('第一百一十一至一百一十二回', 'Chapters 111–112'),
      text: tx('老太太没了，府里的人都送殡去了，只剩惜春和几个婆子看家。外头有人说，近来夜里常有生人在园墙外转。', 'Grandmother Jia is dead and all have gone to the burial. Only Xichun and a few servants are left. Strangers, they say, have been seen by the garden wall at night.'),
      options: [
        {
          label: tx('照旧守着栊翠庵，夜里打坐', 'Stay at the convent and meditate'),
          canon: true,
          result: tx('那夜你闻见一股香，身子便软了，眼睁睁看着几个人影翻墙进来。', 'That night you smell a strange perfume and your body goes limp. Helpless, you see figures climb over the wall.'),
          effects: { jie: 4 },
        },
        {
          label: tx('搬去和惜春同住，互相照应', 'Move in with Xichun for safety'),
          result: tx('你抱着经卷去了藕香榭。那一夜外头有响动，几个婆子拿着棍子守到天亮。', 'You take your sutras to her rooms. There are noises in the night, and the servants stand guard with sticks until dawn.'),
          effects: { chen: 2 },
          flag: 'tong',
        },
        {
          label: tx('收拾经卷，离开京城', 'Pack your sutras and leave the capital'),
          result: tx('你连夜雇了车，只带了一只绿玉斗和几卷经，往南去了。', 'You hire a cart that night, take only a jade cup and a few scrolls, and go south.'),
          effects: { chen: 6 },
          flag: 'leave',
        },
      ],
    },
  ],
  endings: [
    {
      id: 'jie',
      title: tx('遭劫', 'Carried off'),
      source: tx('程高本', 'Full 120 chapters'),
      basis: tx('第一百一十二回「活冤孽妙尼遭大劫」', 'Chapter 112'),
      hint: tx('每回选标着「原作」的。', 'Always choose “As in the novel”.'),
      text: tx('强盗用闷香迷倒了你，背出园去。从此再无下落。有人说你不屈死了，有人说你被带到海边去了。栊翠庵的门开着，蒲团上还放着一串念珠。', 'Robbers drug you and carry you out of the garden, and you are never seen again. Some say you resisted and died, some say you were taken to the coast. The convent gate stands open. A string of prayer beads lies on the mat.'),
      verse: tx('太高人愈妒，过洁世同嫌。', 'Too fine, and envied for it; too pure, and disliked by all.'),
    },
    {
      id: 'nini',
      title: tx('终陷淖泥', 'Fallen in the mud'),
      source: tx('判词·脂批', 'Prophecy and notes'),
      basis: tx('据判词「可怜金玉质，终陷淖泥中」与《世难容》推测', 'A guess from her prophecy verse and song'),
      hint: tx('每回选标着「原作」的，只是「府中无人」选「收拾经卷，离开京城」。', 'Always choose “As in the novel”, except: at “An empty house” choose “Pack your sutras and leave the capital”.'),
      text: tx('你出了京城，盘缠却在路上被人骗光了。一个清清白白的人，流落在南边的码头上，为了一碗饭，不得不低头。有一年冬天，有人认出了你，你转过脸去，说认错人了。', 'You leave the capital, but on the road you are cheated of your money. A woman so pure, stranded at a southern harbour, must bow her head for a bowl of rice. One winter someone recognises you. You turn away and say they are mistaken.'),
      verse: tx('可怜金玉质，终陷淖泥中。', 'Pity the gold and jade that sank at last in mud.'),
    },
    {
      id: 'suzhou',
      title: tx('归蟠香寺', 'Back to the old temple'),
      source: tx('架空', 'What if'),
      basis: tx('孤洁极盛、离京南归时可得', 'For great purity, and leaving for the south'),
      hint: tx('每回选标着「原作」的，只是「听琴」选「把那张琴谱烧了」，「府中无人」选「收拾经卷，离开京城」。', 'Always choose “As in the novel”, except: at “Listening to the zither” choose “Burn the sheet of music”; at “An empty house” choose “Pack your sutras and leave the capital”.'),
      text: tx('你回到苏州蟠香寺，重新落了发。从此只收梅花上的雪煮茶，一年见不了几个人。有个年轻人来寺里求见，说是从京里来的，你隔着门问了一声他家里可好，便再没开门。', 'You go back to your temple in Suzhou and take your vows anew. You brew tea with snow from plum blossom and see hardly anyone. A young man from the capital asks for you. Through the door you ask if his family is well, and you do not open it.'),
      verse: tx('一盏梅花雪，煮尽人间事。', 'A cup of snow from plum blossom boils away the world’s affairs.'),
    },
    {
      id: 'banxi',
      title: tx('青灯为伴', 'Company by the green lamp'),
      source: tx('架空', 'What if'),
      basis: tx('搬去与惜春同住、避过劫难时可得', 'For moving in with Xichun and escaping the raid'),
      hint: tx('每回选标着「原作」的，只是「府中无人」选「搬去和惜春同住，互相照应」。', 'Always choose “As in the novel”, except: at “An empty house” choose “Move in with Xichun for safety”.'),
      text: tx('那夜你没在庵里，躲过了一劫。后来惜春果然出了家，你们在城外一座小庵里住着，一个下棋，一个煮茶。你说她的棋长进了，她说你的脾气倒一点没改。', 'You weren’t at the convent that night, and were spared. Later Xichun does become a nun, and the two of you live in a small convent outside the city. One plays chess, one makes tea. You say her game has improved. She says your temper hasn’t changed a bit.'),
      verse: tx('一局残棋两盏茶，青灯古佛度年华。', 'An unfinished game, two cups of tea, and years go by under the green lamp.'),
    },
  ],
  resolveEnding: (run) => {
    const s = run.stats;
    if (has(run, 'leave')) return s.jie >= 70 && s.chen < 50 ? 'suzhou' : 'nini';
    if (has(run, 'tong')) return 'banxi';
    return 'jie';
  },
};
