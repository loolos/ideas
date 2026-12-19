import { has } from '../engine';
import type { CharacterDef } from '../types';

export const keqing: CharacterDef = {
  id: 'keqing',
  name: '秦可卿',
  epithet: '兼美',
  mechanic: '情天情海幻情身',
  howTo:
    '你是宁国府的小蓉大奶奶，生得袅娜纤巧，行事又温柔和平，老太太说你是重孙媳妇中第一个得意之人。可宁府的门里，有些事是说不得的。八回里每一回三种做法：周全，隐忍，还是早早抽身。',
  stats: [
    { key: 'bing', label: '病', max: 100 },
    { key: 'jing', label: '警醒', max: 100 },
    { key: 'ming', label: '名声', max: 100 },
  ],
  initial: { bing: 20, jing: 20, ming: 60 },
  whisper: (run) => (run.stats.bing >= 50 ? '瑞珠替你掖被角，小声说：「奶奶，您又是一夜没睡。」' : null),
  events: [
    {
      id: 'shuifang',
      title: '宝玉午睡',
      chapter: '第五回',
      text: '宁府花园里梅花盛开，尤氏请老太太、太太们来赏花。宝玉倦了要歇中觉，嫌上房里挂着《燃藜图》和「世事洞明皆学问」的对联，不肯睡。',
      options: [
        {
          label: '笑着引他到自己房里睡',
          canon: true,
          result: '有个嬷嬷说叔叔怎么好往侄儿媳妇房里睡，你笑说：「他能多大呢，就忌讳这些个。」宝玉在你房里睡着，梦游了太虚幻境。',
          effects: { ming: -2, jing: -2 },
        },
        {
          label: '另收拾一间厢房给他',
          result: '宝玉在厢房里睡了一觉，醒来说做了个没头没尾的梦。',
          effects: { jing: 4 },
        },
        {
          label: '请袭人来照应，自己避开',
          result: '你陪着老太太们赏梅，众人都说蓉哥儿媳妇真是个周全人。',
          effects: { ming: 4, jing: 2 },
        },
      ],
    },
    {
      id: 'qinzhong',
      title: '宝玉会秦钟',
      chapter: '第七回',
      text: '凤姐带宝玉过来，你那兄弟秦钟正好也在。两个人一见，竟像是前世就认得的。宝玉回去就说要秦钟一同上学。',
      options: [
        {
          label: '由着他们好，托凤婶子照应',
          canon: true,
          result: '秦钟进了贾家家塾。你嘱咐他好生念书，别学那些混账的。',
          effects: { ming: 2 },
        },
        {
          label: '叫秦钟回家读书，不必掺和',
          result: '秦钟有些不乐意，到底听了你的话。',
          effects: { jing: 6 },
        },
        {
          label: '让他跟着宝玉，自己少管',
          result: '你笑着说男孩子们的事你不懂，转身回了屋。',
          effects: { bing: 2 },
        },
      ],
    },
    {
      id: 'jiaoda',
      title: '焦大醉骂',
      chapter: '第七回',
      text: '送凤姐出门时，老仆焦大喝醉了，在门口乱骂，什么话都骂出来了：「每日家偷狗戏鸡，爬灰的爬灰……」小厮们忙拿马粪塞了他一嘴。',
      options: [
        {
          label: '装作没听见，回屋去',
          canon: true,
          result: '你扶着丫头回了屋，在镜子前坐了很久，没叫人点灯。',
          effects: { bing: 8, jing: 2 },
        },
        {
          label: '叫人把焦大送去庄子上',
          result: '焦大被送走了。府里的人都说小蓉大奶奶也有厉害的时候。',
          effects: { jing: 4, ming: 2 },
        },
        {
          label: '去婆婆那里，探探她的口风',
          result: '尤氏只说焦大是老糊涂了。你看她的眼神，她不看你。',
          effects: { jing: 8, bing: 2 },
        },
      ],
    },
    {
      id: 'gonggong',
      title: '公公的殷勤',
      chapter: '第十回',
      text: '公公待你一向格外看重，近来更是三天两头打发人来问你要什么。婆婆尤氏看在眼里，什么也不说。府里的人背地里有些话，你都隐约听见了。',
      options: [
        {
          label: '一味隐忍，不言不语',
          canon: true,
          result: '你什么也没说，只是饭吃得越来越少，夜里也睡不着。',
          effects: { bing: 12 },
        },
        {
          label: '求婆婆替你挡一挡',
          result: '尤氏拉着你的手说：「我知道。」从此她常叫你去她屋里坐着。',
          effects: { jing: 8, bing: 2 },
        },
        {
          label: '回娘家住些日子',
          result: '你托说想家，回了秦家。父亲看你瘦了，叹了口气。',
          effects: { jing: 6, ming: -4 },
        },
      ],
    },
    {
      id: 'kanbing',
      title: '张太医论病细穷源',
      chapter: '第十回',
      text: '你病了，经期两月不来，日间懒怠，夜里发烧。换了几个大夫，都说的不一样。冯紫英荐了一位张友士来。',
      options: [
        {
          label: '请张先生诊脉，照方吃药',
          canon: true,
          result: '张先生说是忧虑伤脾、肝木忒旺，是个心性高强聪明不过的人，又说：「这病尚有三分治得。」你听了，倒笑了一笑。',
          effects: { bing: 4 },
        },
        {
          label: '把心事告诉大夫',
          result: '张先生听完，半日不语，只说：「心病还得心药医。」',
          effects: { jing: 6, bing: -4 },
        },
        {
          label: '不吃药了，听天由命',
          result: '药碗搁在桌上，渐渐凉了。',
          effects: { bing: 10 },
        },
      ],
    },
    {
      id: 'fengjie',
      title: '凤姐探病',
      chapter: '第十一回',
      text: '凤姐来看你。你拉着她的手，说这病怕是好不了了，「未必熬得过年去」。宝玉在旁边看着那幅《海棠春睡图》，眼泪掉了下来。',
      options: [
        {
          label: '把心里的话都压着，只说病',
          canon: true,
          result: '凤姐劝了你半日，出来对尤氏说：「这孩子想得太多了。」',
          effects: { bing: 6 },
        },
        {
          label: '悄悄对凤婶子说出府里的事',
          result: '凤姐的脸色变了，半日才说：「你放心，有我呢。」',
          effects: { jing: 8, ming: -2 },
          flag: 'gao',
        },
        {
          label: '托凤婶子早为两府打算',
          result: '「婶子，盛筵必散，月满则亏。」凤姐愣住了，半日才笑说你病糊涂了。',
          effects: { jing: 4, ming: 4 },
        },
      ],
    },
    {
      id: 'tuomeng',
      title: '病中嘱托',
      chapter: '第十三回前',
      text: '你知道自己的日子不多了。夜里你想起许多事：老太太的疼爱，婆婆的沉默，丈夫的冷淡，还有那些不能说的话。',
      options: [
        {
          label: '把嘱托都留给凤婶子',
          canon: true,
          result: '你想好了，祖茔附近多置田庄房舍地亩，以备祭祀供给之事。这些话，你要说给凤婶子听。',
          effects: { ming: 4 },
        },
        {
          label: '写一封信，留给婆婆',
          result: '你写了又撕，撕了又写，最后只留下一句：「媳妇不孝。」',
          effects: { jing: 4 },
        },
        {
          label: '叫瑞珠、宝珠收拾你的东西',
          result: '两个丫头一边收拾一边哭，你倒反过来劝她们。',
          effects: { bing: 4 },
        },
      ],
    },
    {
      id: 'tianxiang',
      title: '天香楼',
      chapter: '第十三回',
      text: '那日你在天香楼上更衣，忘了一根簪子。丫鬟瑞珠撞见了不该见的事，吓得跑了。你站在楼上，看着窗外的天一点点黑下去。',
      options: [
        {
          label: '回房躺下，听天由命',
          canon: true,
          result: '你回到床上躺下，一夜没有合眼，窗外的更鼓一声一声地敲。',
          effects: { bing: 10 },
        },
        {
          label: '解下汗巾，系在梁上',
          result: '你把那根簪子插好，理了理衣裳。',
          effects: { ming: -6 },
          flag: 'xuan',
        },
        {
          label: '连夜求婆婆，送你回娘家',
          result: '尤氏看了你半日，终于点头，叫人备车。',
          effects: { jing: 6 },
          flag: 'gui',
        },
      ],
    },
  ],
  endings: [
    {
      id: 'bingshi',
      title: '病逝托梦',
      source: '程高本',
      basis: '第十三回（程高本只写病故）',
      hint: '每回选标着「原作」的。',
      text: '你病故了。死前你托梦给凤姐，说月满则亏、水满则溢，叫她趁着荣时，在祖茔附近多置田庄，将来家道败落，子孙还有个退步。凤姐惊醒，只听二门上传事云板连叩四下。合族上下，无不纳罕，都有些疑心。',
      verse: '箕裘颓堕皆从敬，家事消亡首罪宁。',
    },
    {
      id: 'tianxianglou',
      title: '画梁春尽',
      source: '判词·脂批',
      basis: '据判词画中「美人悬梁自缢」与脂批所言删去的「天香楼」一节',
      hint: '每回选标着「原作」的，只是「天香楼」选「解下汗巾，系在梁上」。',
      text: '你在天香楼上自尽了。瑞珠触柱而死，宝珠认作义女，从此不肯回家。府里只说你是病故的。丧事办得极其奢华，公公哭得像个泪人，婆婆却推说胃疼旧疾发了，没有出来。',
      verse: '画梁春尽落香尘。擅风情，秉月貌，便是败家的根本。',
    },
    {
      id: 'guiqin',
      title: '归秦',
      source: '架空',
      basis: '连夜回娘家时可得',
      hint: '每回选标着「原作」的，只是「天香楼」选「连夜求婆婆，送你回娘家」。',
      text: '你回到秦家，大病了一场，却熬了过来。宁府那边说你病重不能理事，后来便没了音讯。你和秦钟守着老父亲过日子，粗茶淡饭，夜里倒睡得着了。窗外没有海棠，只有一棵老槐。',
      verse: '情海翻波归故里，一身清白胜繁华。',
    },
    {
      id: 'zhishi',
      title: '执掌宁府',
      source: '架空',
      basis: '把实情说给凤姐、有人撑腰、又不肯寻短见时可得',
      hint: '每回选标着「原作」的，只是「凤姐探病」选「悄悄对凤婶子说出府里的事」。',
      text: '凤姐把这事悄悄回了老太太。老太太把公公叫去，关起门来说了半日。从此宁府的家，由你和婆婆一同当着。你按自己想的，在祖茔旁置了田产、立了家塾。后来贾府被抄，宁府这一支，还有个退步。',
      verse: '月满则亏须早计，兼美原来是英才。',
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
