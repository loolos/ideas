import { has } from '../engine';
import type { CharacterDef } from '../types';

export const xiangling: CharacterDef = {
  id: 'xiangling',
  name: '香菱',
  epithet: '苦吟学诗',
  mechanic: '根并荷花一茎香',
  howTo:
    '你本是姑苏甄家的小姐英莲，被拐卖后跟了薛家。八回里每一回三种做法：学诗，认命，还是想起一点故乡的事。',
  stats: [
    { key: 'shi', label: '诗才', max: 100 },
    { key: 'chi', label: '痴念', max: 100 },
    { key: 'chu', label: '处境', max: 100, bad: 'low' },
  ],
  initial: { shi: 10, chi: 30, chu: 50 },
  whisper: (run) => (run.stats.chu <= 25 ? '你夜里躺着，听见夏金桂在那边屋里摔东西，一声一声，像是砸在心上。' : null),
  events: [
    {
      id: 'guaimai',
      title: '元宵走失',
      chapter: '第一回',
      text: '那年元宵，家人霍启抱你去看社火花灯。人挤人，他放下你去小解，回来你就不见了。你那时才四岁，眉心有一点米粒大的胭脂痣。',
      options: [
        {
          label: '拼命记住家乡的样子',
          result: '后来的事你都记不清了，只记得葫芦庙旁边有一棵树，树下有一口井。',
          effects: { chi: 10 },
        },
        {
          label: '记住母亲的声音',
          result: '你记不得母亲的脸，只记得她叫你「英莲」时，尾音是往上扬的。',
          effects: { chi: 8 },
        },
        {
          label: '什么也不去想了',
          result: '拐子打你，你就不哭；拐子问你，你就说不记得了。日子好过了一点。',
          effects: { chu: 4 },
        },
      ],
    },
    {
      id: 'duoqie',
      title: '薛蟠夺妾',
      chapter: '第四回',
      text: '拐子把你养到十二三岁，先卖给了一个叫冯渊的公子。冯公子说三日后来接你，你头一回觉得，日子要好起来了。谁知又被一个姓薛的看上了。',
      options: [
        {
          label: '偷偷求冯公子早些来接',
          result: '冯公子来了，被薛家的豪奴活活打死。你被薛家带进了京。',
          effects: { chi: 3, chu: -5 },
        },
        {
          label: '认命，跟着薛家走',
          result: '你随薛家进了京，住进了梨香院。薛姨妈待你倒还和气。',
          effects: { chu: 5 },
        },
        {
          label: '在路上留心记下每一处地名',
          result: '金陵、扬州、瓜洲……你一处一处记着，像是在给自己留一条回家的路。',
          effects: { chi: 6 },
        },
      ],
    },
    {
      id: 'xueshi',
      title: '慕雅女雅集苦吟诗',
      chapter: '第四十八回',
      text: '薛蟠出门做生意去了，你随宝钗搬进园子。你早就想学作诗，只是没人教，如今满园子的姑娘都会作诗。',
      options: [
        {
          label: '拜黛玉为师',
          canon: true,
          result: '黛玉笑道：「什么难事，也值得去学！不过是起承转合。」给了你一本王摩诘的五言律，叫你一首首细心揣摩。',
          effects: { shi: 10 },
        },
        {
          label: '先请宝姑娘教',
          result: '宝钗笑你「得陇望蜀」，却也教了你几句平仄。',
          effects: { shi: 5, chu: 3 },
        },
        {
          label: '自己偷偷读，不敢开口',
          result: '你在灯下翻着一本旧诗集，好些字都不认得。',
          effects: { shi: 3, chi: 2 },
        },
      ],
    },
    {
      id: 'yueshi',
      title: '咏月',
      chapter: '第四十八至四十九回',
      text: '黛玉出了题目，叫你作一首咏月诗。你作了一首，被说措词不雅；又作一首，过于穿凿。你茶饭无心，坐卧不定，众人都笑你是诗魔了。',
      options: [
        {
          label: '夜里也不睡，在梦里作',
          canon: true,
          result: '天亮时你笑醒了，说梦里得了八句。众人一看，都说：「这首不但好，而且新巧有意趣。」',
          effects: { shi: 10, chi: 3 },
        },
        {
          label: '放下几日再作',
          result: '你歇了几日，回头再看，竟比原先通了许多。',
          effects: { shi: 5, chu: 2 },
        },
        {
          label: '请宝玉帮你改',
          result: '宝玉替你改了两个字，你看了却说不像自己的了，又改了回去。',
          effects: { shi: 4, chi: 2 },
        },
      ],
    },
    {
      id: 'doucao',
      title: '呆香菱情解石榴裙',
      chapter: '第六十二回',
      text: '你和几个小丫头斗草，你说有一枝「夫妻蕙」，众人笑你想汉子想疯了，推推搡搡，把你新穿的石榴红绫裙子跌在水洼里污了。',
      options: [
        {
          label: '让宝玉去找袭人借一条',
          canon: true,
          result: '袭人拿来一条一模一样的裙子给你换上。宝玉替你把那两枝蕙草埋了。',
          effects: { chu: 5 },
        },
        {
          label: '自己回去换，不麻烦人',
          result: '你提着湿裙子走回去，裙角一路滴着水。',
          effects: { chi: 3 },
        },
        {
          label: '笑着跟她们闹回去',
          result: '你把那几个小丫头都推进了花丛里，闹得一身泥，倒笑得最开心。',
          effects: { chu: 3, shi: 2 },
        },
      ],
    },
    {
      id: 'gaiming',
      title: '美香菱屈受贪夫棒',
      chapter: '第七十九至八十回',
      text: '薛蟠娶了夏金桂。她问你的名字是谁起的，听说是宝姑娘，便冷笑：「菱角花哪里来的香？」要给你改名叫秋菱。',
      options: [
        {
          label: '顺着她，改就改',
          canon: true,
          result: '「奶奶说哪里话，此刻连我一身一体俱属奶奶，何得换一名字反问我服不服。」',
          effects: { chu: -5 },
        },
        {
          label: '小声分辩菱角也有香',
          result: '你说菱角、鸡头、苇叶、芦根，得了风露，都有一股清香。夏金桂的脸沉了下来。',
          effects: { chu: -10, chi: 5, shi: 2 },
          flag: 'bian',
        },
        {
          label: '求宝姑娘把你要过去',
          result: '宝钗把你接到自己屋里，说是要人做伴。你总算有了一处安身。',
          effects: { chu: 10 },
        },
      ],
    },
    {
      id: 'zhemo',
      title: '金桂之恨',
      chapter: '第八十回',
      text: '夏金桂诬你在她枕头里藏了纸人，薛蟠拿着门闩打你。你病了，饮食懒进，请医服药也不效验。',
      options: [
        {
          label: '把诗稿藏好，心里默默念诗',
          result: '你躺在床上，一首一首地默念那些诗。念着念着，好像就没那么疼了。',
          effects: { shi: 4, chu: -4 },
        },
        {
          label: '托人去打听家乡的消息',
          result: '你托了一个出门的婆子，去姑苏打听葫芦庙边上，有没有一户姓甄的人家。',
          effects: { chi: 8, chu: -2 },
        },
        {
          label: '去求薛姨妈做主',
          result: '薛姨妈骂了薛蟠一顿，叫你暂时跟着她住。',
          effects: { chu: 6 },
        },
      ],
    },
    {
      id: 'xiaoxi',
      title: '故乡的消息',
      chapter: '第一百零三回前',
      text: '一个从南边来的婆子说，姑苏有个封氏，丈夫多年前随一个跛足道人出家去了，她一个人守着，至今还在找她走丢的女儿。',
      options: [
        {
          label: '托人带信，去寻母亲',
          result: '你把眉心的胭脂痣、葫芦庙、那年的元宵，一样一样写进信里。',
          flag: 'xunqin',
        },
        {
          label: '留在薛家，等大爷回来',
          canon: true,
          result: '你把那消息压在心底。如今这里才是你的家了。',
          flag: 'deng',
        },
        {
          label: '把这些心事都写成诗',
          result: '你提起笔，头一回不是为了学，而是为了自己写。',
          flag: 'xieshi',
        },
      ],
    },
  ],
  endings: [
    {
      id: 'fuzheng',
      title: '扶正',
      source: '程高本',
      basis: '第一百零三、一百二十回',
      hint: '每回选标着「原作」的，没标的选第一项。',
      text: '夏金桂想毒死你，反倒自己喝了那碗汤。薛蟠遇赦回家，把你扶了正。可没过多久，你难产而死，到底没能回到故乡。',
      verse: '平生遭际实堪伤，扶正之年梦一场。',
    },
    {
      id: 'xianghun',
      title: '香魂返故乡',
      source: '判词·脂批',
      basis: '据判词「自从两地生孤木，致使香魂返故乡」推测',
      hint: '每回选标着「原作」的，没标的选第一项，只是「美香菱屈受贪夫棒」选「小声分辩菱角也有香」。',
      text: '夏金桂进门之后，你一日比一日瘦下去，到底没有熬过那一年。临走时你说，想回姑苏去看看。人说你的魂是回去了。',
      verse: '自从两地生孤木，致使香魂返故乡。',
    },
    {
      id: 'xunqin',
      title: '重寻甄英莲',
      source: '架空',
      basis: '痴念极深、决意寻亲时可得',
      hint: '每回选标着「原作」的，没标的选第一项，只是「金桂之恨」选「托人去打听家乡的消息」，「故乡的消息」选「托人带信，去寻母亲」。',
      text: '那封信辗转到了封氏手里。她坐着船一路找到京城，见着你眉心的胭脂痣，抱着你哭得说不出话来。你又叫回了甄英莲，跟着母亲回了姑苏。',
      verse: '十年飘泊终归去，英莲原是故园花。',
    },
    {
      id: 'shishe',
      title: '诗社香菱',
      source: '架空',
      basis: '诗才有成、以诗自处时可得',
      hint: '每回选标着「原作」的，没标的选第一项，只是「故乡的消息」选「把这些心事都写成诗」。',
      text: '你的诗传了出去，京里的诗社都来请你。黛玉说，你是她教过的最好的学生。后来你自己也收了几个女学生，教她们看王摩诘，看陶渊明，看那「大漠孤烟直」。',
      verse: '菱角原来也有香，一卷诗成换旧名。',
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
