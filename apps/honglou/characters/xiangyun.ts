import { tx } from '../../../shared/i18n';
import { has } from '../engine';
import type { CharacterDef } from '../types';

export const xiangyun: CharacterDef = {
  id: 'xiangyun',
  name: tx('史湘云', 'Shi Xiangyun'),
  epithet: tx('英豪阔大', 'Open-hearted and bold'),
  mechanic: tx('湘江水逝楚云飞', 'River flows, clouds part'),
  howTo:
    tx('你是史家的大小姐湘云，自小没了爹娘，在叔婶家做针线做到三更，到了荣府却总是笑得最响的那一个。八回里每一回三种做法：豪爽，体贴，还是把心事藏起。那只金麒麟，最后会落在谁手里？', 'You are Xiangyun of the Shi family. Orphaned early, you sew till midnight in your aunt’s house, yet at the Rong mansion your laugh is the loudest. In eight parts you choose each time: be bold, be kind, or hide your worries. And who will end up with the golden unicorn?'),
  stats: [
    { key: 'hao', label: tx('豪气', 'Boldness'), max: 100 },
    { key: 'shi', label: tx('诗才', 'Poetry'), max: 100 },
    { key: 'chou', label: tx('心事', 'Worries'), max: 100 },
  ],
  initial: { hao: 40, shi: 30, chou: 20 },
  whisper: (run) => (run.stats.chou >= 50 ? tx('翠缕悄悄说：「姑娘近来笑得少了，夜里也睡不安稳。」', 'Cuilü whispers, “You smile less these days, miss, and you sleep badly.”') : null),
  events: [
    {
      id: 'aige',
      title: tx('咬舌叫「爱哥哥」', 'A lisp'),
      chapter: tx('第二十回', 'Chapter 20'),
      text: tx('你从史家来了，人还没进屋，声音先到：「二哥哥，林姐姐，你们天天一处顽，我好容易来了，也不理我一理儿。」黛玉笑你咬舌子，把「二」说成「爱」。', 'You have just arrived, and your voice is in the room before you: “You two play together every day, and I come so rarely, and you ignore me!” Daiyu teases you for your lisp.'),
      options: [
        {
          label: tx('笑着回嘴，说她专挑人的不是', 'Laugh and say she always finds fault'),
          canon: true,
          result: tx('「你敢挑宝姐姐的短处，就算你是好的。」一句话说得黛玉也笑了，满屋子热热闹闹。', '“Find fault with Baochai, if you dare!” Even Daiyu laughs, and the whole room is merry.'),
          effects: { hao: 6 },
        },
        {
          label: tx('红了脸，不再言语', 'Blush and fall silent'),
          result: tx('你低头摆弄衣带。宝玉忙过来岔开话头，你心里却记下了。', 'You fiddle with your sash. Baoyu quickly changes the subject, but you remember it.'),
          effects: { chou: 6 },
        },
        {
          label: tx('拉着林姐姐一同去看宝姐姐', 'Take Daiyu to see Baochai together'),
          result: tx('三个人说说笑笑去了梨香院，路上你已把方才的事忘了。', 'The three of you chat all the way there, and you have already forgotten it.'),
          effects: { hao: 3, shi: 2 },
        },
      ],
    },
    {
      id: 'xizi',
      title: tx('戏子像林妹妹', 'An actor who looks like Daiyu'),
      chapter: tx('第二十二回', 'Chapter 22'),
      text: tx('宝钗生日唱戏，凤姐指着一个小旦笑道：「这孩子扮上活像一个人，你们再看不出来。」宝钗心里知道，只一笑。你却脱口要说。', 'At Baochai’s birthday play Xifeng points at a young actor and laughs that he looks just like someone. Baochai knows and only smiles. The words are on the tip of your tongue.'),
      options: [
        {
          label: tx('直说：「倒像林妹妹的模样儿」', 'Say it: “Just like Cousin Lin!”'),
          canon: true,
          result: tx('众人一笑，黛玉变了脸。宝玉忙给你使眼色，你恼了：「我原不配说他，他是小姐主子，我是奴才丫头。」当晚就叫翠缕收拾东西要回家。', 'All laugh, and Daiyu’s face changes. Baoyu gives you a warning look, and you are hurt: “She’s a lady, and I’m only a servant, am I?” That night you have your things packed.'),
          effects: { hao: 6, chou: 4 },
        },
        {
          label: tx('笑着咽下，只说「看不出来」', 'Smile and say you can’t see it'),
          result: tx('你话到嘴边又咽了回去。散了戏，宝玉悄悄谢你。', 'You swallow the words. After the play Baoyu quietly thanks you.'),
          effects: { chou: 3 },
        },
        {
          label: tx('岔开去夸那小丑演得好', 'Praise the clown instead'),
          result: tx('你一句话把众人都逗笑了，没人再提那小旦。', 'One remark from you makes everybody laugh, and the young actor is forgotten.'),
          effects: { hao: 3 },
        },
      ],
    },
    {
      id: 'qilin',
      title: tx('因麒麟伏白首双星', 'The golden unicorn'),
      chapter: tx('第三十一回', 'Chapter 31'),
      text: tx('你同翠缕在蔷薇架下说阴阳，翠缕在花下拾着一个金晃晃的东西：一只文彩辉煌的金麒麟，比你身上佩的那只又大又有文彩。', 'You and Cuilü are talking under the roses when she picks up something bright: a golden unicorn, larger and finer than the one you wear.'),
      options: [
        {
          label: tx('认出是宝玉丢的，还给他', 'See that it’s Baoyu’s and return it'),
          canon: true,
          result: tx('宝玉正急得四处找。你把麒麟递过去，他欢喜得什么似的，说是特为你留的。', 'Baoyu is searching everywhere. You hand it over and he is overjoyed. He had been keeping it for you, he says.'),
          effects: { hao: 2 },
        },
        {
          label: tx('悄悄收着，与自己那只配成一对', 'Keep it quietly, as a pair with yours'),
          result: tx('你把两只麒麟并排放在手心里看了半日，用帕子包好，压在箱底。', 'You lay the two side by side in your palm and look for a long time, then wrap them up and hide them in your trunk.'),
          effects: { chou: 6 },
          flag: 'qilin',
        },
        {
          label: tx('交给老太太，由她处置', 'Hand it to Grandmother Jia'),
          result: tx('老太太笑说这是宝玉的东西，叫袭人收了去。', 'She laughs that it is Baoyu’s, and Xiren puts it away.'),
          effects: { chou: -2 },
        },
      ],
    },
    {
      id: 'jingji',
      title: tx('劝留心仕途经济', 'Advice on a career'),
      chapter: tx('第三十二回', 'Chapter 32'),
      text: tx('贾雨村又来了，老爷叫宝玉出去见客，宝玉一脸不情愿。你笑道：「如今大了，你就不愿读书去考举人进士的，也该常常地会会这些为官做宰的人们。」', 'Jia Yucun is visiting, and Baoyu must receive him, very unwillingly. You smile. “You’re grown up now. Even if you won’t take the exams, you should meet men in office.”'),
      options: [
        {
          label: tx('照直把话说完', 'Say all you have to say'),
          canon: true,
          result: tx('宝玉沉下脸：「姑娘请别的屋里坐坐，我这里仔细污了你知经济学问的。」袭人忙打圆场。你讪讪的，到底没往心里去。', 'His face falls. “Please sit in another room, miss. Mine might soil someone so wise.” Xiren smooths it over. You are embarrassed, but don’t take it to heart.'),
          effects: { hao: 4, chou: 2 },
        },
        {
          label: tx('见他不乐，转而说起诗社', 'See his mood and talk about poetry'),
          result: tx('一说起海棠社，宝玉立刻来了精神，拉着你商量下回的题目。', 'At once Baoyu is all eagerness, and plans the next theme with you.'),
          effects: { shi: 4 },
        },
        {
          label: tx('回头悄悄向宝姐姐诉家里的苦', 'Quietly tell Baochai of your troubles'),
          result: tx('你说起在家里做针线到三更，婶娘还嫌你费。宝钗握着你的手，半日没说话。', 'You tell her how you sew till midnight and your aunt still says you cost too much. Baochai holds your hand and is silent for a long time.'),
          effects: { chou: 8 },
        },
      ],
    },
    {
      id: 'pangxie',
      title: tx('螃蟹宴', 'The crab feast'),
      chapter: tx('第三十七至三十八回', 'Chapters 37–38'),
      text: tx('你入了海棠社，一高兴便说要做东道，回头才想起婶娘那里一个月不过几吊钱。宝钗悄悄来找你，说她家铺子里有极肥的螃蟹。', 'You have joined the poetry club and in your joy offered to host. Then you remember that you get only a few strings of cash a month. Baochai says her family’s shop has very fat crabs.'),
      options: [
        {
          label: tx('领了宝姐姐的情，办一席螃蟹宴', 'Accept her help and give a crab feast'),
          canon: true,
          result: tx('藕香榭里摆开螃蟹，老太太也来了。你作了《供菊》《对菊》两首，众人都说好。', 'Crabs are laid out by the water, and even Grandmother Jia comes. You write two chrysanthemum poems, and everyone praises them.'),
          effects: { shi: 8, hao: 3 },
        },
        {
          label: tx('不肯欠人情，只请一席清茶', 'Owe nothing; offer only tea'),
          result: tx('茶虽清淡，你那几首诗却压了全场。', 'The tea is thin, but your poems beat them all.'),
          effects: { shi: 6, chou: 4 },
        },
        {
          label: tx('把首饰当了，自己做东', 'Pawn your jewels and host it yourself'),
          result: tx('宴是办成了，回家时婶娘问起首饰，你只说丢了。', 'The feast is a success. At home your aunt asks for the jewels, and you say you lost them.'),
          effects: { hao: 8, chou: 6 },
        },
      ],
    },
    {
      id: 'lurou',
      title: tx('芦雪庵烤鹿肉', 'Roast venison in the snow'),
      chapter: tx('第四十九回', 'Chapter 49'),
      text: tx('下了一夜的雪。你同宝玉悄悄要了一块新鲜鹿肉，在芦雪庵生了火盆，自己烧着吃。黛玉笑道：「哪里找这一群花子去！」', 'Snow has fallen all night. You and Baoyu got hold of fresh venison and roast it yourselves over a fire. Daiyu laughs, “What a band of beggars!”'),
      options: [
        {
          label: tx('「是真名士自风流」，照吃不误', '“True genius does as it likes”: eat on'),
          canon: true,
          result: tx('你一面吃一面说：「这会子腥膻大吃大嚼，回来却是锦心绣口。」联句时果然抢得最多。', '“Now we stuff ourselves with meat, and later we’ll speak in silk and brocade.” And you do cap more lines than anyone.'),
          effects: { hao: 8, shi: 6 },
        },
        {
          label: tx('给姐妹们都分一块', 'Share it with all the girls'),
          result: tx('连宝琴也尝了，说比在家里吃的香。芦雪庵里笑成一片。', 'Even Baoqin tries it and says it beats the food at home. The whole house is laughing.'),
          effects: { hao: 4 },
        },
        {
          label: tx('听了林姐姐的话，罢了', 'Listen to Daiyu and stop'),
          result: tx('你搁下叉子，联句时却总也提不起兴致。', 'You put down the fork. When the verses begin, somehow you have no heart for it.'),
          effects: { chou: 4, hao: -4 },
        },
      ],
    },
    {
      id: 'zuimian',
      title: tx('憨湘云醉眠芍药裀', 'Xiangyun asleep among the peonies'),
      chapter: tx('第六十二回', 'Chapter 62'),
      text: tx('宝玉生日那天，你划拳喝了不少酒，趁着酒兴走开了。众人找了半日，有小丫头笑嘻嘻来说：「云姑娘在山子后头一块青石板凳上睡着了。」', 'On Baoyu’s birthday you play finger games, drink a good deal, and wander off. They look for you until a little maid says, laughing, “Miss Xiangyun is asleep on a stone bench behind the rocks!”'),
      options: [
        {
          label: tx('枕着芍药花瓣，睡个痛快', 'Sleep on, pillowed on peony petals'),
          canon: true,
          result: tx('香梦沉酣，四面芍药飞了一身，蜂蝶闹嚷嚷地围着。你口内犹作睡语说酒令。', 'You sleep deep and sweet, covered with petals, bees and butterflies humming round you, and mumble drinking rhymes in your dream.'),
          effects: { hao: 6 },
        },
        {
          label: tx('醒了，回去接着行令', 'Wake up and go back to the game'),
          result: tx('你又赢了宝琴两拳，众人笑你是个酒里的豪杰。', 'You beat Baoqin twice more, and they call you a hero of the cup.'),
          effects: { hao: 3, shi: 2 },
        },
        {
          label: tx('借着酒意，独自去看水', 'Go to the water alone, still tipsy'),
          result: tx('你在池边坐了一会儿，想起小时候在史家的事，眼睛一热。', 'You sit by the pond and think of your childhood. Your eyes grow hot.'),
          effects: { chou: 6, shi: 3 },
        },
      ],
    },
    {
      id: 'aojing',
      title: tx('凹晶馆联诗', 'Linking verses by the water'),
      chapter: tx('第七十六回', 'Chapter 76'),
      text: tx('中秋夜，众人散了，你同黛玉到凹晶馆联句。一只白鹤从池中飞起，直往藕香榭去了。', 'On Mid-Autumn night, when the others have gone, you and Daiyu link verses by the water. A white crane rises from the pond and flies away.'),
      options: [
        {
          label: tx('对出「寒塘渡鹤影」', '“Over cold water a crane’s shadow passes”'),
          canon: true,
          result: tx('黛玉拍手叫好，半日才对出「冷月葬花魂」。妙玉从山石后转出来，说太悲凉了，不必再往下联。', 'Daiyu claps, and only after a long time finds “Cold moon buries the flower’s soul”. Miaoyu steps out from the rocks and says it is too sad, and you should stop.'),
          effects: { shi: 10, chou: 4 },
        },
        {
          label: tx('说些家常话，不再联句', 'Stop the verses and just talk'),
          result: tx('你们说起各自的身世，月亮慢慢偏了西。', 'You tell each other of your lives, while the moon slowly sinks westward.'),
          effects: { chou: -4 },
        },
        {
          label: tx('拉黛玉回去，免得着凉', 'Take Daiyu home before she catches cold'),
          result: tx('你搀着她往回走，池里的月影碎了又圆。', 'You walk back arm in arm. The moon in the pond breaks and grows round again.'),
          effects: { hao: 2 },
        },
      ],
    },
    {
      id: 'huibing',
      title: tx('夫婿病重', 'Your husband falls ill'),
      chapter: tx('第一百零六至一百零九回', 'Chapters 106–109'),
      text: tx('你出了阁。姑爷人才极好，性情也好，偏偏不上一年便得了痨病，大夫说难治。荣府那边也被抄了家，自顾不暇。', 'You are married. He is gifted and gentle, but within a year he has consumption, and the doctors have little hope. The Jias have been raided and can’t help.'),
      options: [
        {
          label: tx('日夜守着他，尽人事听天命', 'Watch over him day and night'),
          canon: true,
          result: tx('你衣不解带地守在床前，药一碗碗地煎，人一天天地瘦。', 'You never leave his bed. Bowl after bowl of medicine is brewed, and he grows thinner every day.'),
          effects: { chou: 8 },
        },
        {
          label: tx('变卖嫁妆，带他南下求医', 'Sell your dowry and take him south'),
          result: tx('你把箱笼都卖了，雇一条船，带着他一路往江南去。', 'You sell your trunks, hire a boat, and set off with him for a doctor in the south.'),
          effects: { hao: 8 },
          flag: 'yi',
        },
        {
          label: tx('写信给宝姐姐，求她相助', 'Write to Baochai for help'),
          result: tx('宝钗回信只有几行字，叫你挺住，又托人送来一包银子和几本诗稿。', 'She answers with a few lines, telling you to hold on, and sends silver and some books of poems.'),
          effects: { shi: 4 },
          flag: 'xin',
        },
      ],
    },
  ],
  endings: [
    {
      id: 'shouguo',
      title: tx('早寡守节', 'A young widow'),
      source: tx('程高本', 'Full 120 chapters'),
      basis: tx('第一百零九、一百一十八回', 'Chapters 109, 118'),
      hint: tx('每回选标着「原作」的。', 'Always choose “As in the novel”.'),
      text: tx('姑爷终于没熬过那年冬天。你在夫家守着，再没回过荣府。老太太临终前念叨着你，你哭着赶去，只来得及在灵前磕一个头。从此那个睡在芍药花里的姑娘，只在旧人的话里还笑着。', 'Your husband does not live through the winter. You stay with his family and never go back. Grandmother Jia speaks of you as she dies. You hurry there in tears, just in time to bow before her coffin. The girl who slept among the peonies now laughs only in old stories.'),
      verse: tx('湘江水逝楚云飞，展眼吊斜晖。', 'The river runs on, the clouds fly off, and in a moment the sun is low.'),
    },
    {
      id: 'baishou',
      title: tx('白首双星', 'Grey-haired together'),
      source: tx('判词·脂批', 'Prophecy and notes'),
      basis: tx('据回目「因麒麟伏白首双星」与脂批推测', 'A guess from a chapter title about the unicorn and old notes'),
      hint: tx('每回选标着「原作」的，只是「因麒麟伏白首双星」选「悄悄收着，与自己那只配成一对」，「夫婿病重」选「变卖嫁妆，带他南下求医」。', 'Always choose “As in the novel”, except: at “The golden unicorn” choose “Keep it quietly, as a pair with yours”; at “Your husband falls ill” choose “Sell your dowry and take him south”.'),
      text: tx('南下的船上，他从怀里摸出一只金麒麟，竟与你箱底那一只是一对。江南的大夫把他从鬼门关拉了回来。后来家业都散了，你们在乡下种菜读书，两个人都白了头，还常为一句诗争得面红耳赤。', 'On the boat he takes from his coat a golden unicorn, the very match of the one in your trunk. A doctor in the south brings him back from death’s door. The fortune is lost, but you grow vegetables and read together. When both your heads are white, you still quarrel red-faced over a line of verse.'),
      verse: tx('金麒麟配成双，白首相看犹少年。', 'Two golden unicorns, a pair at last; white-haired, they look at each other, still young.'),
    },
    {
      id: 'yunyou',
      title: tx('一叶扁舟', 'A little boat'),
      source: tx('架空', 'What if'),
      basis: tx('豪气极盛、南下求医时可得', 'For great boldness, and going south for a doctor'),
      hint: tx('每回选标着「原作」的，只是「夫婿病重」选「变卖嫁妆，带他南下求医」。', 'Always choose “As in the novel”, except: at “Your husband falls ill” choose “Sell your dowry and take him south”.'),
      text: tx('他到底死在了船上。你没有回北边，就在江南住下，换了男装，一叶扁舟走遍苏杭。有人在西湖上见过一个喝酒联句的年轻公子，笑声豪爽，一问才知道是个女子。', 'He dies on the boat. You don’t go back north. You stay in the south, dress as a man, and roam its waters in a little boat. On West Lake people meet a young gentleman who drinks, caps verses and laughs out loud. Only when they ask do they learn it is a woman.'),
      verse: tx('是真名士自风流，一船风雪一船酒。', 'True genius does as it likes: a boat of wind and snow, a boat of wine.'),
    },
    {
      id: 'shiweng',
      title: tx('诗社旧主', 'The last of the club'),
      source: tx('架空', 'What if'),
      basis: tx('诗才有成、写信向宝钗求助时可得', 'For a poet’s gift, and asking Baochai for help'),
      hint: tx('每回选标着「原作」的，只是「夫婿病重」选「写信给宝姐姐，求她相助」。', 'Always choose “As in the novel”, except: at “Your husband falls ill” choose “Write to Baochai for help”.'),
      text: tx('宝钗把你接了过来。两府都败了，你们却在一处小院里把海棠社又起了起来，来的人一年比一年少，诗却一年比一年好。你说：「当年那些人里，总要有人替她们把诗记下来。」', 'Baochai takes you in. Both houses have fallen, but in a small courtyard you start the poetry club again. Fewer come each year, and the poems get better each year. “Someone must write down the poems of those who are gone,” you say.'),
      verse: tx('寒塘渡鹤影犹在，残社重开待故人。', 'The crane’s shadow still crosses the cold pond; the old club waits for its friends.'),
    },
  ],
  resolveEnding: (run) => {
    const s = run.stats;
    if (has(run, 'yi') && has(run, 'qilin')) return 'baishou';
    if (has(run, 'yi') && s.hao >= 75) return 'yunyou';
    if (has(run, 'xin') && s.shi >= 50) return 'shiweng';
    return 'shouguo';
  },
};
