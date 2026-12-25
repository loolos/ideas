import { tx } from '../../../shared/i18n';
import { has } from '../engine';
import type { CharacterDef } from '../types';

export const xiangling: CharacterDef = {
  id: 'xiangling',
  name: tx('香菱', 'Xiangling'),
  epithet: tx('苦吟学诗', 'The girl who studied poetry'),
  mechanic: tx('根并荷花一茎香', 'A lotus with one scented stem'),
  howTo:
    tx('你本是姑苏甄家的小姐英莲，被拐卖后跟了薛家。八回里每一回三种做法：学诗，认命，还是想起一点故乡的事。', 'You were Yinglian, a daughter of the Zhen family of Suzhou, kidnapped and then sold to the Xues. In eight parts you choose each time: learn poetry, accept your fate, or remember a little of home.'),
  stats: [
    { key: 'shi', label: tx('诗才', 'Poetry'), max: 100 },
    { key: 'chi', label: tx('痴念', 'Longing'), max: 100 },
    { key: 'chu', label: tx('处境', 'Standing'), max: 100, bad: 'low' },
  ],
  initial: { shi: 10, chi: 30, chu: 50 },
  whisper: (run) => (run.stats.chu <= 25 ? tx('你夜里躺着，听见夏金桂在那边屋里摔东西，一声一声，像是砸在心上。', 'At night you hear Xia Jingui smashing things next door. Every crash seems to hit your heart.') : null),
  events: [
    {
      id: 'guaimai',
      title: tx('元宵走失', 'Lost at the lantern festival'),
      chapter: tx('第一回', 'Chapter 1'),
      text: tx('那年元宵，家人霍启抱你去看社火花灯。人挤人，他放下你去小解，回来你就不见了。你那时才四岁，眉心有一点米粒大的胭脂痣。', 'A servant carried you to see the lanterns. In the crowd he put you down for a moment, and when he came back you were gone. You were four, with a tiny red mole between your brows.'),
      options: [
        {
          label: tx('拼命记住家乡的样子', 'Try hard to remember your home'),
          result: tx('后来的事你都记不清了，只记得葫芦庙旁边有一棵树，树下有一口井。', 'Later you forget the rest. You only remember a tree beside Gourd Temple, and a well beneath it.'),
          effects: { chi: 10 },
        },
        {
          label: tx('记住母亲的声音', 'Remember your mother’s voice'),
          result: tx('你记不得母亲的脸，只记得她叫你「英莲」时，尾音是往上扬的。', 'You can’t recall her face, only that when she called “Yinglian”, her voice rose at the end.'),
          effects: { chi: 8 },
        },
        {
          label: tx('什么也不去想了', 'Stop thinking of anything'),
          result: tx('拐子打你，你就不哭；拐子问你，你就说不记得了。日子好过了一点。', 'When the kidnapper hits you, you don’t cry. When he asks, you say you don’t remember. Life gets a little easier.'),
          effects: { chu: 4 },
        },
      ],
    },
    {
      id: 'duoqie',
      title: tx('薛蟠夺妾', 'Xue Pan takes you'),
      chapter: tx('第四回', 'Chapter 4'),
      text: tx('拐子把你养到十二三岁，先卖给了一个叫冯渊的公子。冯公子说三日后来接你，你头一回觉得，日子要好起来了。谁知又被一个姓薛的看上了。', 'The kidnapper raised you till you were twelve or so, and sold you to a young man named Feng Yuan, who would fetch you in three days. For the first time you thought life would be good. Then a man named Xue saw you too.'),
      options: [
        {
          label: tx('偷偷求冯公子早些来接', 'Secretly beg Feng Yuan to come sooner'),
          result: tx('冯公子来了，被薛家的豪奴活活打死。你被薛家带进了京。', 'He comes, and Xue’s men beat him to death. You are taken to the capital.'),
          effects: { chi: 3, chu: -5 },
        },
        {
          label: tx('认命，跟着薛家走', 'Accept your fate and go with the Xues'),
          result: tx('你随薛家进了京，住进了梨香院。薛姨妈待你倒还和气。', 'You go to the capital with them, to Pear Fragrance Court. Aunt Xue is quite kind to you.'),
          effects: { chu: 5 },
        },
        {
          label: tx('在路上留心记下每一处地名', 'Note every place name on the way'),
          result: tx('金陵、扬州、瓜洲……你一处一处记着，像是在给自己留一条回家的路。', 'Jinling, Yangzhou, Guazhou… You learn them one by one, as if leaving yourself a road home.'),
          effects: { chi: 6 },
        },
      ],
    },
    {
      id: 'xueshi',
      title: tx('慕雅女雅集苦吟诗', 'Learning to write poems'),
      chapter: tx('第四十八回', 'Chapter 48'),
      text: tx('薛蟠出门做生意去了，你随宝钗搬进园子。你早就想学作诗，只是没人教，如今满园子的姑娘都会作诗。', 'Xue Pan has gone off trading, and you move into the garden with Baochai. You always wanted to write poems, but no one would teach you. Here every girl can.'),
      options: [
        {
          label: tx('拜黛玉为师', 'Ask Daiyu to be your teacher'),
          canon: true,
          result: tx('黛玉笑道：「什么难事，也值得去学！不过是起承转合。」给了你一本王摩诘的五言律，叫你一首首细心揣摩。', '“It’s not so hard!” laughs Daiyu, and gives you a book of Wang Wei to study, poem by poem.'),
          effects: { shi: 10 },
        },
        {
          label: tx('先请宝姑娘教', 'Ask Baochai first'),
          result: tx('宝钗笑你「得陇望蜀」，却也教了你几句平仄。', 'She laughs that you are never satisfied, but teaches you the tone patterns.'),
          effects: { shi: 5, chu: 3 },
        },
        {
          label: tx('自己偷偷读，不敢开口', 'Read in secret, too shy to ask'),
          result: tx('你在灯下翻着一本旧诗集，好些字都不认得。', 'You turn the pages of an old book by the lamp. Many of the words you don’t know.'),
          effects: { shi: 3, chi: 2 },
        },
      ],
    },
    {
      id: 'yueshi',
      title: tx('咏月', 'A poem on the moon'),
      chapter: tx('第四十八至四十九回', 'Chapters 48–49'),
      text: tx('黛玉出了题目，叫你作一首咏月诗。你作了一首，被说措词不雅；又作一首，过于穿凿。你茶饭无心，坐卧不定，众人都笑你是诗魔了。', 'Daiyu gives you a theme: the moon. Your first poem is called inelegant, the second forced. You forget food and sleep, and they laugh that you are possessed.'),
      options: [
        {
          label: tx('夜里也不睡，在梦里作', 'Don’t sleep; write in your dreams'),
          canon: true,
          result: tx('天亮时你笑醒了，说梦里得了八句。众人一看，都说：「这首不但好，而且新巧有意趣。」', 'At dawn you wake laughing: you dreamed eight lines. They read them and say, “Not just good, but fresh and full of life!”'),
          effects: { shi: 10, chi: 3 },
        },
        {
          label: tx('放下几日再作', 'Leave it for a few days'),
          result: tx('你歇了几日，回头再看，竟比原先通了许多。', 'You rest, then look again, and it reads far better than before.'),
          effects: { shi: 5, chu: 2 },
        },
        {
          label: tx('请宝玉帮你改', 'Ask Baoyu to improve it'),
          result: tx('宝玉替你改了两个字，你看了却说不像自己的了，又改了回去。', 'He changes two words. You say it no longer sounds like you, and change them back.'),
          effects: { shi: 4, chi: 2 },
        },
      ],
    },
    {
      id: 'doucao',
      title: tx('呆香菱情解石榴裙', 'The pomegranate skirt'),
      chapter: tx('第六十二回', 'Chapter 62'),
      text: tx('你和几个小丫头斗草，你说有一枝「夫妻蕙」，众人笑你想汉子想疯了，推推搡搡，把你新穿的石榴红绫裙子跌在水洼里污了。', 'You and the little maids are playing with flowers and grasses. You say you have a “husband and wife orchid”, they tease you for wanting a man, and in the scuffle your new red skirt lands in a puddle.'),
      options: [
        {
          label: tx('让宝玉去找袭人借一条', 'Let Baoyu borrow one from Xiren'),
          canon: true,
          result: tx('袭人拿来一条一模一样的裙子给你换上。宝玉替你把那两枝蕙草埋了。', 'Xiren brings one exactly like it. Baoyu buries the two orchids for you.'),
          effects: { chu: 5 },
        },
        {
          label: tx('自己回去换，不麻烦人', 'Go and change; don’t trouble anyone'),
          result: tx('你提着湿裙子走回去，裙角一路滴着水。', 'You walk home holding up the wet skirt, which drips all the way.'),
          effects: { chi: 3 },
        },
        {
          label: tx('笑着跟她们闹回去', 'Laugh and push them back'),
          result: tx('你把那几个小丫头都推进了花丛里，闹得一身泥，倒笑得最开心。', 'You push all the little maids into the flowers. You are covered in mud, and laugh the loudest.'),
          effects: { chu: 3, shi: 2 },
        },
      ],
    },
    {
      id: 'gaiming',
      title: tx('美香菱屈受贪夫棒', 'The jealous wife'),
      chapter: tx('第七十九至八十回', 'Chapters 79–80'),
      text: tx('薛蟠娶了夏金桂。她问你的名字是谁起的，听说是宝姑娘，便冷笑：「菱角花哪里来的香？」要给你改名叫秋菱。', 'Xue Pan has married Xia Jingui. She asks who chose your name, which means “fragrant water chestnut”. Baochai did. She sneers, “Since when does that smell?” and wants to call you Qiuling.'),
      options: [
        {
          label: tx('顺着她，改就改', 'Go along with the new name'),
          canon: true,
          result: tx('「奶奶说哪里话，此刻连我一身一体俱属奶奶，何得换一名字反问我服不服。」', '“I belong to you, body and soul, madam. Why ask me if I agree?”'),
          effects: { chu: -5 },
        },
        {
          label: tx('小声分辩菱角也有香', 'Softly say that it does have a scent'),
          result: tx('你说菱角、鸡头、苇叶、芦根，得了风露，都有一股清香。夏金桂的脸沉了下来。', 'You say that chestnuts, reeds and lotus leaves smell clean and sweet in wind and dew. Her face darkens.'),
          effects: { chu: -10, chi: 5, shi: 2 },
          flag: 'bian',
        },
        {
          label: tx('求宝姑娘把你要过去', 'Ask Baochai to take you in'),
          result: tx('宝钗把你接到自己屋里，说是要人做伴。你总算有了一处安身。', 'Baochai says she needs company and takes you to her rooms. At last you have a place of safety.'),
          effects: { chu: 10 },
        },
      ],
    },
    {
      id: 'zhemo',
      title: tx('金桂之恨', 'Jingui’s hatred'),
      chapter: tx('第八十回', 'Chapter 80'),
      text: tx('夏金桂诬你在她枕头里藏了纸人，薛蟠拿着门闩打你。你病了，饮食懒进，请医服药也不效验。', 'Jingui claims you hid a cursed paper figure in her pillow, and Xue Pan beats you with a door bar. You fall ill, hardly eat, and no medicine helps.'),
      options: [
        {
          label: tx('把诗稿藏好，心里默默念诗', 'Hide your poems, and recite them silently'),
          result: tx('你躺在床上，一首一首地默念那些诗。念着念着，好像就没那么疼了。', 'In bed you say those poems to yourself, one after another. As you do, it seems to hurt less.'),
          effects: { shi: 4, chu: -4 },
        },
        {
          label: tx('托人去打听家乡的消息', 'Send someone to ask about your home'),
          result: tx('你托了一个出门的婆子，去姑苏打听葫芦庙边上，有没有一户姓甄的人家。', 'A woman is going south. You ask her to look for a family named Zhen by Gourd Temple in Suzhou.'),
          effects: { chi: 8, chu: -2 },
        },
        {
          label: tx('去求薛姨妈做主', 'Ask Aunt Xue to step in'),
          result: tx('薛姨妈骂了薛蟠一顿，叫你暂时跟着她住。', 'She scolds Xue Pan and lets you live with her for now.'),
          effects: { chu: 6 },
        },
      ],
    },
    {
      id: 'xiaoxi',
      title: tx('故乡的消息', 'News from home'),
      chapter: tx('第一百零三回前', 'Before chapter 103'),
      text: tx('一个从南边来的婆子说，姑苏有个封氏，丈夫多年前随一个跛足道人出家去了，她一个人守着，至今还在找她走丢的女儿。', 'A woman from the south tells of a Mrs Feng in Suzhou. Her husband left years ago with a lame priest. She lives alone, and is still looking for her lost daughter.'),
      options: [
        {
          label: tx('托人带信，去寻母亲', 'Send a letter to find your mother'),
          result: tx('你把眉心的胭脂痣、葫芦庙、那年的元宵，一样一样写进信里。', 'The red mole, Gourd Temple, that lantern festival: you put it all in the letter.'),
          flag: 'xunqin',
        },
        {
          label: tx('留在薛家，等大爷回来', 'Stay with the Xues and wait for Xue Pan'),
          canon: true,
          result: tx('你把那消息压在心底。如今这里才是你的家了。', 'You bury the news in your heart. This is your home now.'),
          flag: 'deng',
        },
        {
          label: tx('把这些心事都写成诗', 'Turn all of it into poems'),
          result: tx('你提起笔，头一回不是为了学，而是为了自己写。', 'You pick up the brush, for the first time not to learn, but to write for yourself.'),
          flag: 'xieshi',
        },
      ],
    },
  ],
  endings: [
    {
      id: 'fuzheng',
      title: tx('扶正', 'Made his wife'),
      source: tx('程高本', 'Full 120 chapters'),
      basis: tx('第一百零三、一百二十回', 'Chapters 103, 120'),
      hint: tx('每回选标着「原作」的，没标的选第一项。', 'Always choose “As in the novel” (if none is marked, the first option).'),
      text: tx('夏金桂想毒死你，反倒自己喝了那碗汤。薛蟠遇赦回家，把你扶了正。可没过多久，你难产而死，到底没能回到故乡。', 'Jingui tries to poison you and drinks the bowl herself. Xue Pan is pardoned, comes home and makes you his wife. But soon you die in childbirth, and never see your home again.'),
      verse: tx('平生遭际实堪伤，扶正之年梦一场。', 'A life so full of sorrow; the year of joy was but a dream.'),
    },
    {
      id: 'xianghun',
      title: tx('香魂返故乡', 'Her soul goes home'),
      source: tx('判词·脂批', 'Prophecy and notes'),
      basis: tx('据判词「自从两地生孤木，致使香魂返故乡」推测', 'A guess from her prophecy verse'),
      hint: tx('每回选标着「原作」的，没标的选第一项，只是「美香菱屈受贪夫棒」选「小声分辩菱角也有香」。', 'Always choose “As in the novel” (if none is marked, the first option), except: at “The jealous wife” choose “Softly say that it does have a scent”.'),
      text: tx('夏金桂进门之后，你一日比一日瘦下去，到底没有熬过那一年。临走时你说，想回姑苏去看看。人说你的魂是回去了。', 'After Jingui’s arrival you grow thinner every day, and do not live out the year. At the end you say you’d like to see Suzhou again. People say your soul did go home.'),
      verse: tx('自从两地生孤木，致使香魂返故乡。', 'Since that lone tree grew on foreign soil, her fragrant soul has gone back home.'),
    },
    {
      id: 'xunqin',
      title: tx('重寻甄英莲', 'Finding Zhen Yinglian'),
      source: tx('架空', 'What if'),
      basis: tx('痴念极深、决意寻亲时可得', 'For deep longing, and the will to find your family'),
      hint: tx('每回选标着「原作」的，没标的选第一项，只是「金桂之恨」选「托人去打听家乡的消息」，「故乡的消息」选「托人带信，去寻母亲」。', 'Always choose “As in the novel” (if none is marked, the first option), except: at “Jingui’s hatred” choose “Send someone to ask about your home”; at “News from home” choose “Send a letter to find your mother”.'),
      text: tx('那封信辗转到了封氏手里。她坐着船一路找到京城，见着你眉心的胭脂痣，抱着你哭得说不出话来。你又叫回了甄英莲，跟着母亲回了姑苏。', 'By many hands the letter reaches Mrs Feng. She takes a boat all the way to the capital, sees the red mole between your brows, and holds you, unable to speak for tears. You are Zhen Yinglian again, and go home with your mother.'),
      verse: tx('十年飘泊终归去，英莲原是故园花。', 'Ten years adrift, then home at last; the lotus was always a flower of this garden.'),
    },
    {
      id: 'shishe',
      title: tx('诗社香菱', 'Xiangling the poet'),
      source: tx('架空', 'What if'),
      basis: tx('诗才有成、以诗自处时可得', 'For a real gift, and living by your poems'),
      hint: tx('每回选标着「原作」的，没标的选第一项，只是「故乡的消息」选「把这些心事都写成诗」。', 'Always choose “As in the novel” (if none is marked, the first option), except: at “News from home” choose “Turn all of it into poems”.'),
      text: tx('你的诗传了出去，京里的诗社都来请你。黛玉说，你是她教过的最好的学生。后来你自己也收了几个女学生，教她们看王摩诘，看陶渊明，看那「大漠孤烟直」。', 'Your poems become known, and clubs all over the capital invite you. Daiyu says you are the best pupil she ever had. Later you teach some girls yourself, and have them read Wang Wei and Tao Yuanming.'),
      verse: tx('菱角原来也有香，一卷诗成换旧名。', 'The water chestnut has a scent after all; a book of poems won back her name.'),
    },
  ],
  resolveEnding: (run) => {
    const s = run.stats;
    if (has(run, 'xunqin') && s.chi >= 52) return 'xunqin';
    if (has(run, 'xieshi') && s.shi >= 28) return 'shishe';
    if (has(run, 'bian') && s.chu < 45) return 'xianghun';
    if (s.chu >= 35) return 'fuzheng';
    return 'xianghun';
  },
};
