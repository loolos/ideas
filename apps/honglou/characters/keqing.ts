import { tx } from '../../../shared/i18n';
import { has } from '../engine';
import type { CharacterDef } from '../types';

export const keqing: CharacterDef = {
  id: 'keqing',
  name: tx('秦可卿', 'Qin Keqing'),
  epithet: tx('兼美', 'Both kinds of beauty'),
  mechanic: tx('情天情海幻情身', 'A dream of love and sorrow'),
  howTo:
    tx('你是宁国府的小蓉大奶奶，生得袅娜纤巧，行事又温柔和平，老太太说你是重孙媳妇中第一个得意之人。可宁府的门里，有些事是说不得的。八回里每一回三种做法：周全，隐忍，还是早早抽身。', 'You are the young wife of the Ning mansion, graceful and gentle, and Grandmother Jia’s favourite. But behind these doors there are things no one may speak of. In eight parts you choose each time: smooth it over, endure, or get out in time.'),
  stats: [
    { key: 'bing', label: tx('病', 'Illness'), max: 100 },
    { key: 'jing', label: tx('警醒', 'Alertness'), max: 100 },
    { key: 'ming', label: tx('名声', 'Good name'), max: 100 },
  ],
  initial: { bing: 20, jing: 20, ming: 60 },
  whisper: (run) => (run.stats.bing >= 50 ? tx('瑞珠替你掖被角，小声说：「奶奶，您又是一夜没睡。」', 'Ruizhu tucks you in and whispers, “Madam, you haven’t slept again.”') : null),
  events: [
    {
      id: 'shuifang',
      title: tx('宝玉午睡', 'Baoyu’s nap'),
      chapter: tx('第五回', 'Chapter 5'),
      text: tx('宁府花园里梅花盛开，尤氏请老太太、太太们来赏花。宝玉倦了要歇中觉，嫌上房里挂着《燃藜图》和「世事洞明皆学问」的对联，不肯睡。', 'The plums are in bloom, and Lady You has invited the ladies. Baoyu is tired and wants a nap, but hates the guest room with its picture and its motto about hard study.'),
      options: [
        {
          label: tx('笑着引他到自己房里睡', 'Take him, smiling, to your own room'),
          canon: true,
          result: tx('有个嬷嬷说叔叔怎么好往侄儿媳妇房里睡，你笑说：「他能多大呢，就忌讳这些个。」宝玉在你房里睡着，梦游了太虚幻境。', 'A nurse asks if that is proper for an uncle. You laugh. “How old is he? Why worry about that?” Baoyu sleeps in your room and dreams of the Land of Illusion.'),
          effects: { ming: -2, jing: -2 },
        },
        {
          label: tx('另收拾一间厢房给他', 'Have a side room made ready'),
          result: tx('宝玉在厢房里睡了一觉，醒来说做了个没头没尾的梦。', 'Baoyu sleeps there and wakes from a dream without beginning or end.'),
          effects: { jing: 4 },
        },
        {
          label: tx('请袭人来照应，自己避开', 'Ask Xiren to look after him, and leave'),
          result: tx('你陪着老太太们赏梅，众人都说蓉哥儿媳妇真是个周全人。', 'You join the ladies among the plum blossom, and all agree you think of everything.'),
          effects: { ming: 4, jing: 2 },
        },
      ],
    },
    {
      id: 'qinzhong',
      title: tx('宝玉会秦钟', 'Baoyu meets Qin Zhong'),
      chapter: tx('第七回', 'Chapter 7'),
      text: tx('凤姐带宝玉过来，你那兄弟秦钟正好也在。两个人一见，竟像是前世就认得的。宝玉回去就说要秦钟一同上学。', 'Xifeng has brought Baoyu along, and your brother Qin Zhong happens to be here. The two take to each other as if they had met in another life. Baoyu wants Qin Zhong to join him at school.'),
      options: [
        {
          label: tx('由着他们好，托凤婶子照应', 'Let them be friends; ask Xifeng to help'),
          canon: true,
          result: tx('秦钟进了贾家家塾。你嘱咐他好生念书，别学那些混账的。', 'Qin Zhong joins the Jia school. You tell him to study hard and keep away from bad company.'),
          effects: { ming: 2 },
        },
        {
          label: tx('叫秦钟回家读书，不必掺和', 'Send Qin Zhong home to study'),
          result: tx('秦钟有些不乐意，到底听了你的话。', 'He isn’t happy, but he listens to you.'),
          effects: { jing: 6 },
        },
        {
          label: tx('让他跟着宝玉，自己少管', 'Let him go with Baoyu, and stay out of it'),
          result: tx('你笑着说男孩子们的事你不懂，转身回了屋。', 'You laugh that you don’t understand boys, and go back to your room.'),
          effects: { bing: 2 },
        },
      ],
    },
    {
      id: 'jiaoda',
      title: tx('焦大醉骂', 'Old Jiao Da’s curses'),
      chapter: tx('第七回', 'Chapter 7'),
      text: tx('送凤姐出门时，老仆焦大喝醉了，在门口乱骂，什么话都骂出来了：「每日家偷狗戏鸡，爬灰的爬灰……」小厮们忙拿马粪塞了他一嘴。', 'As you see Xifeng off, the old servant Jiao Da is drunk and shouting at the gate about the filthy secrets of this house, a father-in-law’s among them. The grooms stuff his mouth with horse dung.'),
      options: [
        {
          label: tx('装作没听见，回屋去', 'Pretend you didn’t hear, and go in'),
          canon: true,
          result: tx('你扶着丫头回了屋，在镜子前坐了很久，没叫人点灯。', 'A maid helps you to your room. You sit before the mirror for a long time and have no lamp lit.'),
          effects: { bing: 8, jing: 2 },
        },
        {
          label: tx('叫人把焦大送去庄子上', 'Have Jiao Da sent to the farm'),
          result: tx('焦大被送走了。府里的人都说小蓉大奶奶也有厉害的时候。', 'He is taken away. People say the young mistress can be stern too.'),
          effects: { jing: 4, ming: 2 },
        },
        {
          label: tx('去婆婆那里，探探她的口风', 'Go and sound out your mother-in-law'),
          result: tx('尤氏只说焦大是老糊涂了。你看她的眼神，她不看你。', 'Lady You says only that Jiao Da is a senile old man. You look at her eyes. She doesn’t look at you.'),
          effects: { jing: 8, bing: 2 },
        },
      ],
    },
    {
      id: 'gonggong',
      title: tx('公公的殷勤', 'Your father-in-law’s attentions'),
      chapter: tx('第十回', 'Chapter 10'),
      text: tx('公公待你一向格外看重，近来更是三天两头打发人来问你要什么。婆婆尤氏看在眼里，什么也不说。府里的人背地里有些话，你都隐约听见了。', 'Your father-in-law has always thought highly of you, and lately he sends every few days to ask what you need. Lady You sees it and says nothing. You have half heard what people whisper.'),
      options: [
        {
          label: tx('一味隐忍，不言不语', 'Endure it and say nothing'),
          canon: true,
          result: tx('你什么也没说，只是饭吃得越来越少，夜里也睡不着。', 'You say nothing. But you eat less and less, and can’t sleep at night.'),
          effects: { bing: 12 },
        },
        {
          label: tx('求婆婆替你挡一挡', 'Ask your mother-in-law to protect you'),
          result: tx('尤氏拉着你的手说：「我知道。」从此她常叫你去她屋里坐着。', 'Lady You takes your hand. “I know.” From then on she often calls you to sit with her.'),
          effects: { jing: 8, bing: 2 },
        },
        {
          label: tx('回娘家住些日子', 'Go home to your family for a while'),
          result: tx('你托说想家，回了秦家。父亲看你瘦了，叹了口气。', 'You say you are homesick and go. Your father sees how thin you are, and sighs.'),
          effects: { jing: 6, ming: -4 },
        },
      ],
    },
    {
      id: 'kanbing',
      title: tx('张太医论病细穷源', 'Doctor Zhang’s opinion'),
      chapter: tx('第十回', 'Chapter 10'),
      text: tx('你病了，经期两月不来，日间懒怠，夜里发烧。换了几个大夫，都说的不一样。冯紫英荐了一位张友士来。', 'You are ill: two months out of order, weary by day, feverish by night. Every doctor says something else. Now a friend has recommended a Doctor Zhang.'),
      options: [
        {
          label: tx('请张先生诊脉，照方吃药', 'Let him examine you, and take his medicine'),
          canon: true,
          result: tx('张先生说是忧虑伤脾、肝木忒旺，是个心性高强聪明不过的人，又说：「这病尚有三分治得。」你听了，倒笑了一笑。', 'He says it comes from worry, in someone proud and too clever. “There is still three parts’ hope.” At that you smile a little.'),
          effects: { bing: 4 },
        },
        {
          label: tx('把心事告诉大夫', 'Tell the doctor what weighs on you'),
          result: tx('张先生听完，半日不语，只说：「心病还得心药医。」', 'He listens and is silent for a long time. “An illness of the heart needs medicine for the heart.”'),
          effects: { jing: 6, bing: -4 },
        },
        {
          label: tx('不吃药了，听天由命', 'Stop the medicine and leave it to fate'),
          result: tx('药碗搁在桌上，渐渐凉了。', 'The bowl stands on the table and slowly grows cold.'),
          effects: { bing: 10 },
        },
      ],
    },
    {
      id: 'fengjie',
      title: tx('凤姐探病', 'Xifeng’s visit'),
      chapter: tx('第十一回', 'Chapter 11'),
      text: tx('凤姐来看你。你拉着她的手，说这病怕是好不了了，「未必熬得过年去」。宝玉在旁边看着那幅《海棠春睡图》，眼泪掉了下来。', 'Xifeng comes to see you. You take her hand and say you may not live past the new year. Beside you, Baoyu looks at the painting on the wall, and tears run down his face.'),
      options: [
        {
          label: tx('把心里的话都压着，只说病', 'Speak only of the illness'),
          canon: true,
          result: tx('凤姐劝了你半日，出来对尤氏说：「这孩子想得太多了。」', 'Xifeng comforts you for a long time. Outside she tells Lady You, “That child thinks too much.”'),
          effects: { bing: 6 },
        },
        {
          label: tx('悄悄对凤婶子说出府里的事', 'Tell Xifeng quietly what goes on here'),
          result: tx('凤姐的脸色变了，半日才说：「你放心，有我呢。」', 'Xifeng’s face changes. After a long pause she says, “Don’t worry. You have me.”'),
          effects: { jing: 8, ming: -2 },
          flag: 'gao',
        },
        {
          label: tx('托凤婶子早为两府打算', 'Urge Xifeng to plan ahead for the family'),
          result: tx('「婶子，盛筵必散，月满则亏。」凤姐愣住了，半日才笑说你病糊涂了。', '“Aunt, every feast must end, and the full moon wanes.” Xifeng stares, then laughs that you are feverish.'),
          effects: { jing: 4, ming: 4 },
        },
      ],
    },
    {
      id: 'tuomeng',
      title: tx('病中嘱托', 'Last wishes'),
      chapter: tx('第十三回前', 'Before chapter 13'),
      text: tx('你知道自己的日子不多了。夜里你想起许多事：老太太的疼爱，婆婆的沉默，丈夫的冷淡，还有那些不能说的话。', 'You know there is not much time. At night you think of many things: Grandmother Jia’s love, Lady You’s silence, your husband’s coldness, and the words that can’t be said.'),
      options: [
        {
          label: tx('把嘱托都留给凤婶子', 'Leave your advice to Xifeng'),
          canon: true,
          result: tx('你想好了，祖茔附近多置田庄房舍地亩，以备祭祀供给之事。这些话，你要说给凤婶子听。', 'You have worked it out: buy land by the family graves, to pay for the rites and the school. You will tell Xifeng.'),
          effects: { ming: 4 },
        },
        {
          label: tx('写一封信，留给婆婆', 'Write a letter to your mother-in-law'),
          result: tx('你写了又撕，撕了又写，最后只留下一句：「媳妇不孝。」', 'You write and tear up, write and tear up. In the end one line is left: “I have been a bad daughter-in-law.”'),
          effects: { jing: 4 },
        },
        {
          label: tx('叫瑞珠、宝珠收拾你的东西', 'Have your maids pack your things'),
          result: tx('两个丫头一边收拾一边哭，你倒反过来劝她们。', 'The two maids cry as they pack, and it is you who comforts them.'),
          effects: { bing: 4 },
        },
      ],
    },
    {
      id: 'tianxiang',
      title: tx('天香楼', 'The Tower of Celestial Fragrance'),
      chapter: tx('第十三回', 'Chapter 13'),
      text: tx('那日你在天香楼上更衣，忘了一根簪子。丫鬟瑞珠撞见了不该见的事，吓得跑了。你站在楼上，看着窗外的天一点点黑下去。', 'You were changing your clothes in the tower, and left a hairpin there. The maid Ruizhu saw what she should not have seen, and ran. You stand up there and watch the sky slowly turn dark.'),
      options: [
        {
          label: tx('回房躺下，听天由命', 'Go to bed and leave it to fate'),
          canon: true,
          result: tx('你回到床上躺下，一夜没有合眼，窗外的更鼓一声一声地敲。', 'You lie down and don’t sleep all night. Outside, the watch drum beats, hour after hour.'),
          effects: { bing: 10 },
        },
        {
          label: tx('解下汗巾，系在梁上', 'End your life in the tower'),
          result: tx('你把那根簪子插好，理了理衣裳。', 'You put the hairpin back in place and straighten your clothes.'),
          effects: { ming: -6 },
          flag: 'xuan',
        },
        {
          label: tx('连夜求婆婆，送你回娘家', 'Beg your mother-in-law to send you home'),
          result: tx('尤氏看了你半日，终于点头，叫人备车。', 'Lady You looks at you for a long time. At last she nods and calls for a carriage.'),
          effects: { jing: 6 },
          flag: 'gui',
        },
      ],
    },
  ],
  endings: [
    {
      id: 'bingshi',
      title: tx('病逝托梦', 'A dream of warning'),
      source: tx('程高本', 'Full 120 chapters'),
      basis: tx('第十三回（程高本只写病故）', 'Chapter 13 (the printed novel only says illness)'),
      hint: tx('每回选标着「原作」的。', 'Always choose “As in the novel”.'),
      text: tx('你病故了。死前你托梦给凤姐，说月满则亏、水满则溢，叫她趁着荣时，在祖茔附近多置田庄，将来家道败落，子孙还有个退步。凤姐惊醒，只听二门上传事云板连叩四下。合族上下，无不纳罕，都有些疑心。', 'You die of illness. Before that you come to Xifeng in a dream: the full moon wanes, the full cup spills. Buy land by the family graves while times are good, so the children have something left. Xifeng wakes to four strokes of the death chime. The whole clan is surprised, and a little suspicious.'),
      verse: tx('箕裘颓堕皆从敬，家事消亡首罪宁。', 'The ruin of the house began with those who lost respect; the first blame lies with Ning.'),
    },
    {
      id: 'tianxianglou',
      title: tx('画梁春尽', 'Spring ends in the tower'),
      source: tx('判词·脂批', 'Prophecy and notes'),
      basis: tx('据判词画中「美人悬梁自缢」与脂批所言删去的「天香楼」一节', 'From the picture beside her prophecy verse, and old notes on a chapter that was cut'),
      hint: tx('每回选标着「原作」的，只是「天香楼」选「解下汗巾，系在梁上」。', 'Always choose “As in the novel”, except: at “The Tower of Celestial Fragrance” choose “End your life in the tower”.'),
      text: tx('你在天香楼上自尽了。瑞珠触柱而死，宝珠认作义女，从此不肯回家。府里只说你是病故的。丧事办得极其奢华，公公哭得像个泪人，婆婆却推说胃疼旧疾发了，没有出来。', 'You die in the tower. Ruizhu takes her own life too, and Baozhu mourns as your adopted daughter and never returns. The family says it was illness. The funeral is lavish. Your father-in-law weeps like a child, while your mother-in-law says she is ill and stays in her room.'),
      verse: tx('画梁春尽落香尘。擅风情，秉月貌，便是败家的根本。', 'Spring ends, and fragrant dust falls from the painted beams.'),
    },
    {
      id: 'guiqin',
      title: tx('归秦', 'Home to the Qins'),
      source: tx('架空', 'What if'),
      basis: tx('连夜回娘家时可得', 'For going home that very night'),
      hint: tx('每回选标着「原作」的，只是「天香楼」选「连夜求婆婆，送你回娘家」。', 'Always choose “As in the novel”, except: at “The Tower of Celestial Fragrance” choose “Beg your mother-in-law to send you home”.'),
      text: tx('你回到秦家，大病了一场，却熬了过来。宁府那边说你病重不能理事，后来便没了音讯。你和秦钟守着老父亲过日子，粗茶淡饭，夜里倒睡得着了。窗外没有海棠，只有一棵老槐。', 'You go home, fall badly ill, and live. The Ning mansion says you are too sick for your duties, and later sends no word at all. You and Qin Zhong look after your old father. The food is plain, and at night you sleep. There are no crab-apples at the window, only an old locust tree.'),
      verse: tx('情海翻波归故里，一身清白胜繁华。', 'The sea of love turned back toward home; a clean life beats all their splendour.'),
    },
    {
      id: 'zhishi',
      title: tx('执掌宁府', 'Mistress of the Ning mansion'),
      source: tx('架空', 'What if'),
      basis: tx('把实情说给凤姐、有人撑腰、又不肯寻短见时可得', 'For telling Xifeng the truth, having support, and choosing to live'),
      hint: tx('每回选标着「原作」的，只是「凤姐探病」选「悄悄对凤婶子说出府里的事」。', 'Always choose “As in the novel”, except: at “Xifeng’s visit” choose “Tell Xifeng quietly what goes on here”.'),
      text: tx('凤姐把这事悄悄回了老太太。老太太把公公叫去，关起门来说了半日。从此宁府的家，由你和婆婆一同当着。你按自己想的，在祖茔旁置了田产、立了家塾。后来贾府被抄，宁府这一支，还有个退步。', 'Xifeng quietly tells Grandmother Jia, who calls in your father-in-law and shuts the door for a long time. From then on you and Lady You run the house. You buy land by the graves and set up a school, as you had planned. When the Jias are raided, this branch has something to fall back on.'),
      verse: tx('月满则亏须早计，兼美原来是英才。', 'The full moon wanes, so plan in time; she had talent as well as beauty.'),
    },
  ],
  resolveEnding: (run) => {
    const s = run.stats;
    if (has(run, 'xuan')) return 'tianxianglou';
    if (has(run, 'gui')) return 'guiqin';
    if (has(run, 'gao') && s.ming >= 55 && s.bing < 60) return 'zhishi';
    return 'bingshi';
  },
};
