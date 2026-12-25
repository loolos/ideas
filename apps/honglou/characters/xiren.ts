import { tx } from '../../../shared/i18n';
import { has } from '../engine';
import type { CharacterDef } from '../types';

export const xiren: CharacterDef = {
  id: 'xiren',
  name: tx('袭人', 'Xiren'),
  epithet: tx('温柔和顺', 'Gentle and yielding'),
  mechanic: tx('枉自温柔和顺', 'Gentle and kind, in vain'),
  howTo:
    tx('你本姓花，原是老太太的丫头，后来给了宝玉，是怡红院里最稳妥的那一个。八回里每一回三种做法：一心替二爷打算，替自己留条后路，还是顺着自己的情分。到头来，谁又是你的终身？', 'You were Grandmother Jia’s maid, then Baoyu’s, and are the most dependable one in the Red Court. In eight parts you choose each time: think only of him, leave yourself a way out, or follow your feelings. Who will you spend your life with in the end?'),
  stats: [
    { key: 'zhong', label: tx('尽心', 'Devotion'), max: 100 },
    { key: 'qing', label: tx('情分', 'Affection'), max: 100 },
    { key: 'ji', label: tx('为己', 'Self'), max: 100 },
  ],
  initial: { zhong: 40, qing: 30, ji: 20 },
  whisper: (run) => (run.stats.ji >= 50 ? tx('你夜里算着太太给的月钱，心里踏实，又有些说不出的空。', 'At night you count the allowance from Lady Wang. You feel safe, and somehow empty.') : null),
  events: [
    {
      id: 'yunyu',
      title: tx('贴身服侍', 'In his service'),
      chapter: tx('第六回', 'Chapter 6'),
      text: tx('宝玉在秦氏房里午睡，醒来便有些恍惚，拉着你说梦里的事。你本是老太太给了宝玉的人，从此待他更比别人不同。', 'Baoyu wakes from his nap in Keqing’s room rather dazed, and tells you what he dreamed. Grandmother Jia gave you to him, and from now on you treat him as no one else does.'),
      options: [
        {
          label: tx('心里认定了，将来就是他的人', 'Decide that you will be his for life'),
          canon: true,
          result: tx('自此你待宝玉越发尽心，宝玉待你也与别个不同。', 'From then on you serve him with all your heart, and he treats you differently from the rest.'),
          effects: { qing: 8, zhong: 4 },
        },
        {
          label: tx('只当是小孩子话，照旧服侍', 'Take it for childish talk and carry on'),
          result: tx('你笑着替他系好衣带，催他去给老太太请安。', 'You smile, tie his sash, and send him off to greet his grandmother.'),
          effects: { zhong: 4 },
        },
        {
          label: tx('去回老太太，求个名分', 'Ask Grandmother Jia for a proper place'),
          result: tx('老太太笑说你是个懂事的，赏了你两件衣裳，别的话却没提。', 'She calls you a sensible girl and gives you two dresses. Of the other thing she says nothing.'),
          effects: { ji: 8 },
        },
      ],
    },
    {
      id: 'yuefa',
      title: tx('情切切良宵花解语', 'Three promises'),
      chapter: tx('第十九回', 'Chapter 19'),
      text: tx('你回家吃年茶，听母亲哥哥说要把你赎出去。回来见宝玉，你索性假说家里要赎你，看他怎么样。宝玉急得眼泪都要掉下来，问你怎样才肯留下。', 'At home your mother and brother spoke of buying you free. Back with Baoyu, you pretend it is settled, to see what he does. Close to tears, he asks how he can make you stay.'),
      options: [
        {
          label: tx('趁机和他约法三章', 'Seize the chance and make him promise'),
          canon: true,
          result: tx('不许再说死呀活的，要作出个爱读书的样子，不许再吃人嘴上的胭脂。宝玉一一都应了。', 'No more talk of dying, at least look as if you study, and no more tasting the maids’ lip rouge. He agrees to everything.'),
          effects: { zhong: 8, qing: 4 },
        },
        {
          label: tx('实说：家里是有这个意思', 'Tell the truth: they are considering it'),
          result: tx('宝玉愣了半日，说你若要走，他也不拦。你倒先哭了。', 'He is silent for a long time, then says he won’t stop you if you want to go. It is you who cries first.'),
          effects: { ji: 6, qing: -2 },
        },
        {
          label: tx('笑说哄他的，哪里都不去', 'Laugh that it was a joke; you’re staying'),
          result: tx('宝玉转悲为喜，拉着你又说了半夜的话。', 'His sorrow turns to joy, and he talks with you half the night.'),
          effects: { qing: 6 },
        },
      ],
    },
    {
      id: 'hanjin',
      title: tx('茜香罗', 'The red sash'),
      chapter: tx('第二十八回', 'Chapter 28'),
      text: tx('宝玉吃酒回来，腰里系着一条大红汗巾子，说是北静王府里一个唱小旦的琪官送的。你原系着的那条松花汗巾，他已拿去换给了人家，夜里悄悄系在了你腰上。', 'Baoyu comes home wearing a scarlet sash from the actor Qiguan. In return he gave away the green one that was yours, and at night he quietly ties the red one round your waist.'),
      options: [
        {
          label: tx('嗔他拿你的东西做人情，把红汗巾撂在箱子里', 'Scold him and throw it in a chest'),
          canon: true,
          result: tx('「我不希罕这行子，趁早儿拿了去！」话虽这么说，那条红汗巾你到底没舍得扔，收在箱子底下。', '“I don’t want the thing, take it away!” But you never do throw it out. It stays at the bottom of the chest.'),
          effects: { zhong: 2 },
        },
        {
          label: tx('扔了它，不要戏子的东西', 'Get rid of an actor’s gift'),
          result: tx('你把那条汗巾丢进了火盆。宝玉跺脚说可惜了。', 'You drop it into the brazier. Baoyu stamps his foot and says what a pity.'),
          effects: { zhong: 4, qing: -2 },
          flag: 'reng',
        },
        {
          label: tx('笑着系上，不说什么', 'Smile, wear it, and say nothing'),
          result: tx('大红汗巾系在你腰上，倒也好看。宝玉笑说果然配你。', 'The red sash looks good on you. Baoyu laughs that it suits you.'),
          effects: { qing: 4 },
        },
      ],
    },
    {
      id: 'jinyan',
      title: tx('进言王夫人', 'Advice to Lady Wang'),
      chapter: tx('第三十四回', 'Chapter 34'),
      text: tx('宝玉挨了打，太太叫你过去问话。你想起这一年园子里的种种，又想起二爷和姑娘们的亲近，心里早有一番话。', 'Baoyu has been beaten, and Lady Wang sends for you. You think of all that happened in the garden this year, and of how close he is to the girls. You have long had something to say.'),
      options: [
        {
          label: tx('劝太太想个法子，叫二爷搬出园外', 'Suggest that he move out of the garden'),
          canon: true,
          result: tx('「如今二爷也大了，里头姑娘们也大了……」太太听了，拉着你的手叫「我的儿」，从此你的月钱从太太的份例里出，一两二两地都照姨娘的数。', '“He is grown now, and so are the young ladies…” Lady Wang takes your hand and calls you “my child”. From then on your allowance is that of a concubine.'),
          effects: { ji: 10, zhong: 4 },
        },
        {
          label: tx('只说是自己服侍不周', 'Say only that you served him badly'),
          result: tx('太太叹口气，叫你回去好生伺候。', 'Lady Wang sighs and tells you to go and look after him.'),
          effects: { zhong: 4 },
        },
        {
          label: tx('替二爷说情，说老爷打得太重', 'Say his father beat him too hard'),
          result: tx('太太红了眼圈，却没再问你别的话。', 'Her eyes redden, but she asks you nothing more.'),
          effects: { qing: 6 },
        },
      ],
    },
    {
      id: 'qingwen',
      title: tx('晴雯被撵', 'Qingwen is driven out'),
      chapter: tx('第七十七回', 'Chapter 77'),
      text: tx('太太亲来怡红院，把晴雯、芳官、四儿都撵了出去。宝玉哭着问你：「怎么人人的不是，太太都知道，单不挑出你和麝月秋纹来？」', 'Lady Wang has come herself and sent away Qingwen, Fangguan and Si’er. Baoyu asks you, weeping, “How does Mother know everyone’s faults, but not yours, or Sheyue’s, or Qiuwen’s?”'),
      options: [
        {
          label: tx('哭着辩白，再悄悄送晴雯的东西出去', 'Defend yourself, then send her things on'),
          canon: true,
          result: tx('你说太太许是看她太伶俐了。夜里你把晴雯的衣裳簪环都包好，托人送了出去。宝玉看着你，到底没再说什么。', 'You say she was perhaps too clever. At night you pack up Qingwen’s clothes and jewels and have them taken to her. Baoyu looks at you, and says no more.'),
          effects: { zhong: 4, qing: -2 },
        },
        {
          label: tx('一句不辩，由他疑去', 'Say nothing and let him suspect you'),
          result: tx('宝玉一夜没理你。你坐在灯下，眼泪落在针线上。', 'He doesn’t speak to you all night. You sit by the lamp, and tears fall on your sewing.'),
          effects: { qing: -6, ji: 2 },
        },
        {
          label: tx('陪宝玉偷偷去看晴雯', 'Go with Baoyu to see her in secret'),
          result: tx('你在门外替他望风，听见里头晴雯哭着说她担了虚名。', 'You keep watch outside, and hear Qingwen sob that she is blamed for something she never did.'),
          effects: { qing: 8 },
        },
      ],
    },
    {
      id: 'diaobao',
      title: tx('回明掉包', 'Speaking up about the trick'),
      chapter: tx('第九十六回', 'Chapter 96'),
      text: tx('老太太、太太定了要给宝玉娶宝姑娘，又怕他不依，商量着拿宝姑娘假充林姑娘。你在旁听着，心里一惊：二爷的心思，只有你最清楚。', 'The elders want Baoyu to marry Baochai. As he may refuse, they plan to pass her off as Miss Lin. Your heart sinks. No one knows his heart as well as you do.'),
      options: [
        {
          label: tx('去回太太：二爷心里只有林姑娘', 'Tell Lady Wang he loves only Miss Lin'),
          canon: true,
          result: tx('太太听了，半日没言语，到底还是照凤姐的主意办了。只是这话，你从此再不敢在林姑娘跟前提。', 'She is silent for a long time, but in the end they follow Xifeng’s plan. You never dare speak of it to Miss Lin.'),
          effects: { zhong: 6 },
        },
        {
          label: tx('闭口不说，听凭上头安排', 'Keep quiet and let them arrange it'),
          result: tx('你低头做针线，耳边只听见外头在搭喜棚。', 'You bend over your sewing. Outside they are putting up the wedding awning.'),
          effects: { ji: 4 },
        },
        {
          label: tx('悄悄告诉紫鹃', 'Quietly tell Zijuan'),
          result: tx('紫鹃白了脸，转身就往潇湘馆去了。', 'Zijuan turns white, and runs straight to Daiyu’s rooms.'),
          effects: { qing: 6, zhong: -4 },
        },
      ],
    },
    {
      id: 'chujia',
      title: tx('二爷出家', 'Baoyu is gone'),
      chapter: tx('第一百一十九回', 'Chapter 119'),
      text: tx('宝玉中了举，却在考场外走失了，有人说看见他随一僧一道去了。你病倒在床上，昏昏沉沉，梦见他披着大红猩猩毡斗篷，向你一拜。', 'He passed the examination, then vanished outside the hall. Some saw him leave with a monk and a priest. You lie ill, and dream that he bows to you in a great red cloak.'),
      options: [
        {
          label: tx('强撑着起来，伺候宝二奶奶', 'Get up and look after Baochai'),
          canon: true,
          result: tx('你拖着病身子，替宝钗料理屋里的事。宝钗拉着你的手说：「你也是个苦命的。」', 'Ill as you are, you see to her rooms. She takes your hand. “You have a hard fate too.”'),
          effects: { zhong: 6 },
        },
        {
          label: tx('托人去城外寺庙里找他', 'Have the temples searched for him'),
          result: tx('你把这些年攒的体己都给了焙茗，叫他去寻。焙茗跑了几个月，空手回来。', 'You give Beiming all your savings and send him out. After months he returns empty-handed.'),
          effects: { qing: 8, ji: -6 },
        },
        {
          label: tx('开始盘算自己往后的日子', 'Begin to think of your own future'),
          result: tx('你把太太赏的东西都清点了一遍，又托人捎信给哥哥。', 'You count up everything Lady Wang gave you, and send word to your brother.'),
          effects: { ji: 8 },
        },
      ],
    },
    {
      id: 'chufu',
      title: tx('许嫁', 'A husband for Xiren'),
      chapter: tx('第一百二十回', 'Chapter 120'),
      text: tx('太太说：宝玉既出了家，不好叫你守着，叫你哥哥花自芳来领你回去，另配人家。听说是城南蒋家，家里有房有地，铺面也有。你原想一死，又怕害了太太和哥哥。', 'Lady Wang says you can’t be left waiting for a monk. Your brother is to take you home and marry you off, to a Mr Jiang in the south of the city who has land, a house and shops. You thought of dying, but that would bring trouble on them all.'),
      options: [
        {
          label: tx('含泪应了，上了花轿', 'Agree in tears and get into the bridal chair'),
          canon: true,
          result: tx('你哭着出了荣府的门，一路上只想着到了那里再寻死。', 'You leave the Rong mansion weeping, meaning to end your life once you are there.'),
          effects: { qing: 2 },
        },
        {
          label: tx('跪求太太，留在府里伺候宝二奶奶', 'Beg to stay and serve Baochai'),
          result: tx('太太叹了口气，到底答应了。', 'Lady Wang sighs, and at last agrees.'),
          effects: { zhong: 6 },
          flag: 'liu',
        },
        {
          label: tx('回了花家，自己做主嫁人', 'Go home, and choose for yourself'),
          result: tx('你谢了太太，跟着哥哥回家，说婚事要自己看一看再定。', 'You thank Lady Wang and go home with your brother. You want to see the man before you decide.'),
          effects: { ji: 6 },
          flag: 'zi',
        },
      ],
    },
  ],
  endings: [
    {
      id: 'jiaqi',
      title: tx('嫁与琪官', 'Married to the actor'),
      source: tx('程高本', 'Full 120 chapters'),
      basis: tx('第一百二十回', 'Chapter 120'),
      hint: tx('每回选标着「原作」的。', 'Always choose “As in the novel”.'),
      text: tx('洞房那夜，姑爷蒋玉菡打开你的箱子，看见一条松花绿汗巾，又看你腰里那条大红的，方知你是宝二爷的屋里人。你也才知道，他就是当年的琪官。两人对着两条汗巾，半日说不出话。原来一切早有定数，你到底没有死成。', 'On the wedding night your husband Jiang Yuhan opens your chest, finds a red sash, and shows you his own green one, once yours. So he learns that you served Baoyu, and you that he is the actor Qiguan. You both look at the two sashes, speechless. It was all arranged long ago, and you do not die.'),
      verse: tx('堪羡优伶有福，谁知公子无缘。', 'How lucky the actor, to win such a bride; how sad that the young lord had no part in it.'),
    },
    {
      id: 'gongfeng',
      title: tx('供奉旧主', 'Caring for her old master'),
      source: tx('判词·脂批', 'Prophecy and notes'),
      basis: tx('据脂批「琪官虽系优人，后同与袭人供奉玉兰终身」推测', 'A guess from an old note that the actor and Xiren later supported Baoyu'),
      hint: tx('每回选标着「原作」的，只是「二爷出家」选「托人去城外寺庙里找他」。', 'Always choose “As in the novel”, except: at “Baoyu is gone” choose “Have the temples searched for him”.'),
      text: tx('你嫁到蒋家没几年，荣府彻底败了。宝玉、宝钗落到穷街陋巷里，冬天连炭也买不起。你同蒋玉菡商量了，每月送柴米去，逢年过节还请他们来家里坐。宝玉见了你，叫一声「袭人姐姐」，你转过身去擦眼泪。', 'Some years after your wedding the Rong house falls for good. Baoyu and Baochai live in a poor alley and can’t afford coal in winter. You and your husband send rice and firewood every month, and invite them on feast days. “Sister Xiren,” says Baoyu, and you turn away to wipe your eyes.'),
      verse: tx('温柔和顺空云似，犹记当年汗巾香。', 'Gentle and kind, and not in vain; the sash still holds its scent of long ago.'),
    },
    {
      id: 'shouyuan',
      title: tx('守着空院', 'Keeper of the empty court'),
      source: tx('架空', 'What if'),
      basis: tx('一心尽忠、留府伺候宝钗时可得', 'For pure loyalty, staying to serve Baochai'),
      hint: tx('每回选标着「原作」的，只是「许嫁」选「跪求太太，留在府里伺候宝二奶奶」。', 'Always choose “As in the novel”, except: at “A husband for Xiren” choose “Beg to stay and serve Baochai”.'),
      text: tx('你没有出府。宝钗生下一个哥儿，你替她带着，夜里哄睡了，就坐在宝玉从前的书桌前做针线。哥儿会说话了，管你叫「花姨」。你笑着应了，觉得这辈子总算没有白过。', 'You stay. Baochai has a son, and you look after him. When he sleeps at night you sew at Baoyu’s old desk. He learns to talk and calls you Auntie Hua. You smile, and feel your life was not for nothing.'),
      verse: tx('一院梨花一盏灯，花姨夜夜守书声。', 'A court of pear blossom and one lamp; each night she listens to a child read.'),
    },
    {
      id: 'huajia',
      title: tx('自主终身', 'A life of her own'),
      source: tx('架空', 'What if'),
      basis: tx('为自己打算得多、回花家自择婚事时可得', 'For thinking of yourself, and choosing your own husband'),
      hint: tx('每回选标着「原作」的，只是「二爷出家」选「开始盘算自己往后的日子」，「许嫁」选「回了花家，自己做主嫁人」。', 'Always choose “As in the novel”, except: at “Baoyu is gone” choose “Begin to think of your own future”; at “A husband for Xiren” choose “Go home, and choose for yourself”.'),
      text: tx('你回了花家，推了蒋家的亲事，用这些年的积蓄在城外买了几亩地，后来嫁了一个老实的读书人。日子不富，却清净。有人问起你从前在荣府的事，你只说：「那是上辈子的事了。」', 'You go home, turn down the match, buy a few acres with your savings, and later marry an honest scholar. You aren’t rich, but there is peace. When people ask about the Rong mansion you say, “That was another life.”'),
      verse: tx('花气袭人知昼暖，自家门户自家春。', 'The scent of flowers says the day is warm; her own front door, her own spring.'),
    },
  ],
  resolveEnding: (run) => {
    const s = run.stats;
    if (has(run, 'liu')) return s.zhong >= 60 ? 'shouyuan' : 'jiaqi';
    if (has(run, 'zi')) return s.ji >= 40 ? 'huajia' : 'jiaqi';
    if (!has(run, 'reng') && s.qing >= 45) return 'gongfeng';
    return 'jiaqi';
  },
};
