import { has } from '../engine';
import type { CharacterDef } from '../types';

export const liwan: CharacterDef = {
  id: 'liwan',
  name: '李纨',
  epithet: '稻香老农',
  mechanic: '到头谁似一盆兰',
  howTo:
    '你是贾珠的遗孀，青春丧偶，守着儿子贾兰过日子。人都说大奶奶是尊菩萨，槁木死灰一般，什么也不管。八回里每一回三种做法：只顾教子，替自己攒下些什么，还是陪着姑娘们热闹一回。',
  stats: [
    { key: 'jiao', label: '教子', max: 100 },
    { key: 'xin', label: '心气', max: 100 },
    { key: 'qian', label: '积蓄', max: 100 },
  ],
  initial: { jiao: 30, xin: 20, qian: 20 },
  whisper: (run) => (run.stats.xin <= 10 ? '素云替你梳头，说奶奶今年才二十几岁，鬓边倒有了一根白的。' : null),
  events: [
    {
      id: 'shoujie',
      title: '守节教子',
      chapter: '第四回',
      text: '贾珠去后，你才二十出头。父亲李守中原只叫你读些《女四书》《列女传》，认得几个字罢了。如今你带着兰儿住在府里，居家处膏粱锦绣之中。',
      options: [
        {
          label: '只知侍亲养子，陪小姑们针线诵读',
          canon: true,
          result: '府里上下都说大奶奶贤惠，从不多一句话。你夜里看着兰儿写字，一盏灯点到三更。',
          effects: { jiao: 8 },
        },
        {
          label: '把自己的月钱存一半起来',
          result: '你叫素云每月悄悄存下一包银子，锁在箱底。',
          effects: { qian: 8 },
        },
        {
          label: '翻出旧日读过的诗来看',
          result: '你在灯下看了几页，又合上了。到底是喜欢的。',
          effects: { xin: 6 },
        },
      ],
    },
    {
      id: 'daoxiang',
      title: '分住稻香村',
      chapter: '第二十三回',
      text: '元妃命姐妹们和宝玉搬进大观园。你分得了稻香村：几间茅屋，一带黄泥矮墙，墙外是桑榆槿柘，篱下有几畦菜花。',
      options: [
        {
          label: '安然住下，倒合了心意',
          canon: true,
          result: '你在窗下种了几棵杏花，兰儿在篱笆外背书。日子清清静静的。',
          effects: { jiao: 4, xin: 2 },
        },
        {
          label: '把菜畦辟出来，种些瓜菜',
          result: '秋天收了几担瓜菜，卖给厨房，又攒下几两银子。',
          effects: { qian: 6 },
        },
        {
          label: '常请姐妹们来坐坐',
          result: '稻香村里第一次热闹起来，你泡的茶虽不讲究，大家都爱来。',
          effects: { xin: 6 },
        },
      ],
    },
    {
      id: 'lanshe',
      title: '兰儿射鹿',
      chapter: '第二十六回',
      text: '兰儿拿着一张小弓，追着两只小鹿从山坡上跑下来，说是闲着没事，演习演习骑射。',
      options: [
        {
          label: '叫他回去念书，不许贪顽',
          canon: true,
          result: '兰儿垂着头回去了。你在窗外站着，听见他背书的声音又响起来，才放了心。',
          effects: { jiao: 6 },
        },
        {
          label: '由着他练，请个教头来',
          result: '兰儿的弓越拉越满，书却放下了一些。',
          effects: { jiao: -2, xin: 2 },
        },
        {
          label: '陪他一起看那两只鹿',
          result: '你们母子蹲在草里看了半日，兰儿说你笑起来很好看。',
          effects: { xin: 6 },
        },
      ],
    },
    {
      id: 'shezhang',
      title: '自荐掌坛',
      chapter: '第三十七回',
      text: '探春发了花笺，要起诗社。众人到了秋爽斋，你笑着进来，说起诗社也该算你一个。',
      options: [
        {
          label: '自荐掌坛，号「稻香老农」',
          canon: true,
          result: '「我是不会作诗的，瞎乱些什么，因而也忘了，就没有说得。」话虽如此，评诗时你却最公道，众人都服。',
          effects: { xin: 8 },
        },
        {
          label: '推说要照看兰儿，只出份子',
          result: '你出了一份银子，诗社的事一概不问。',
          effects: { jiao: 4, qian: -3 },
        },
        {
          label: '只当个看热闹的',
          result: '她们作诗，你在一旁剥着莲子听，时不时笑一声。',
          effects: { xin: 3 },
        },
      ],
    },
    {
      id: 'yaoqian',
      title: '诗社要钱',
      chapter: '第四十五回',
      text: '诗社没了经费，你带着姑娘们去找凤姐，请她做个「监社御史」。凤姐一笑，掰着指头替你算起账来：你一个月十两银子，比别人多一倍，年下还有园子里的地租。',
      options: [
        {
          label: '笑骂她泼皮破落户，到底讨了五十两',
          canon: true,
          result: '「你们听听，我说了一句，他就疯了。」凤姐笑着应了，次日就叫人送了五十两来。',
          effects: { xin: 4, qian: 2 },
        },
        {
          label: '红了脸，自己掏钱补上',
          result: '你从箱底拿出一包银子。素云心疼，你说：「她们高兴就好。」',
          effects: { xin: 4, qian: -8 },
        },
        {
          label: '说诗社从简，不必花钱',
          result: '凤姐笑说大奶奶是个会过日子的。姑娘们有些扫兴。',
          effects: { qian: 4, xin: -3 },
        },
      ],
    },
    {
      id: 'lijia',
      title: '协同理家',
      chapter: '第五十五至五十六回',
      text: '凤姐小月，太太叫你同探春一处理家。下人们都说：大奶奶是个佛爷，三姑娘年轻，正好糊弄。',
      options: [
        {
          label: '处处随着三姑娘，只做个和事的',
          canon: true,
          result: '探春兴利除弊，你在一旁帮着说话。事情办得妥当，功劳都是三姑娘的。',
          effects: { xin: 2 },
        },
        {
          label: '趁机把稻香村的地租也包出去',
          result: '园子包出去，稻香村那一块分到你名下的进项最多。',
          effects: { qian: 8 },
        },
        {
          label: '借这差事，替兰儿在外头谋个先生',
          result: '你托人请了一位老举人来教兰儿，束脩是从公中出的。',
          effects: { jiao: 8 },
        },
      ],
    },
    {
      id: 'chaojia',
      title: '抄家',
      chapter: '第一百零五至一百零六回',
      text: '锦衣府抄了宁府，荣府这边也封了大房的东西。老太太把自己的体己拿出来分给众人，凤姐那边什么也不剩了。你这里倒没人来查。',
      options: [
        {
          label: '照旧过日子，一文也不多拿',
          canon: true,
          result: '老太太分给你的银子，你原样收着，叫兰儿多读几页书。',
          effects: { jiao: 4 },
        },
        {
          label: '把积蓄拿出来，帮凤姐周转',
          result: '你把箱底那几包银子都给了平儿。凤姐病中拉着你的手，半日说不出话。',
          effects: { qian: -12, xin: 6 },
          flag: 'zhou',
        },
        {
          label: '把积蓄藏得更深些',
          result: '你叫素云把银子缝进被褥里。夜里你睡不着，听着外头的哭声。',
          effects: { qian: 6, xin: -4 },
        },
      ],
    },
    {
      id: 'chang',
      title: '兰儿下场',
      chapter: '第一百一十九回',
      text: '乡试的日子到了。宝玉要下场，兰儿也要跟着去。府里的人都说，这一科若中了，贾府还有指望。',
      options: [
        {
          label: '送兰儿下场，跟着他宝二叔',
          canon: true,
          result: '你替他整了整衣襟，叮嘱他好生答卷。他回头看了你一眼，跟着宝玉走了。',
          effects: { jiao: 6 },
        },
        {
          label: '留他在家，守着这个家',
          result: '兰儿没去。宝玉一个人走了，再没回来。',
          effects: { xin: 4 },
          flag: 'liu',
        },
        {
          label: '叫他去投军，走另一条路',
          result: '兰儿换了戎装，给你磕了三个头，跟着一位老将军去了边上。',
          effects: { jiao: 2 },
          flag: 'jun',
        },
      ],
    },
  ],
  endings: [
    {
      id: 'zigui',
      title: '母以子贵',
      source: '程高本',
      basis: '第一百一十九回',
      hint: '每回选标着「原作」的。',
      text: '兰儿中了第一百三十名举人。报喜的人进门时，你正在稻香村里补一件旧衣裳。府里败了一大半，你这一房却熬出了头。人都说大奶奶好福气，你只说：「兰儿是他爹爹的儿子。」',
      verse: '镜里恩情，更那堪梦里功名。',
    },
    {
      id: 'xiaotan',
      title: '枉作笑谈',
      source: '判词·脂批',
      basis: '据判词「如冰水好空相妒，枉与他人作笑谈」与《晚韶华》推测',
      hint: '每回选标着「原作」的，只是「协同理家」选「趁机把稻香村的地租也包出去」，「抄家」选「把积蓄藏得更深些」。',
      text: '兰儿做了官，你戴上了珠冠，披上了凤袄。可那几年攒下的银子，一分也没舍得拿出来救亲戚；巧姐被人卖了，你也没有过问。凤冠戴上不到一年，你便病倒了，人都说大奶奶熬了一辈子，到头来不过是一场笑谈。',
      verse: '气昂昂头戴簪缨，也只是虚名儿与后人钦敬。',
    },
    {
      id: 'daoxiang',
      title: '稻香春深',
      source: '架空',
      basis: '留兰儿在家、不去赶考时可得',
      hint: '每回选标着「原作」的，只是「兰儿下场」选「留他在家，守着这个家」。',
      text: '兰儿没去赶考，留在家里种地读书。你把稻香村的篱笆修了修，又把当年诗社的诗稿抄了一遍。有一年杏花开的时候，你忽然提笔，自己也作了一首。',
      verse: '一畦春韭绿，十里稻花香。',
    },
    {
      id: 'jianglan',
      title: '将门兰芽',
      source: '架空',
      basis: '送兰儿投军时可得',
      hint: '每回选标着「原作」的，只是「兰儿下场」选「叫他去投军，走另一条路」。',
      text: '兰儿在边上立了功，做了游击将军。他来信说，那年在大观园里追的两只小鹿，他一直记得。你把信看了一遍又一遍，又叫人把那张小弓挂在了堂屋里。',
      verse: '莫笑当年射鹿儿，如今马上作男儿。',
    },
  ],
  resolveEnding: (run) => {
    const s = run.stats;
    if (has(run, 'jun')) return 'jianglan';
    if (has(run, 'liu')) return 'daoxiang';
    if (!has(run, 'zhou') && s.qian >= 35) return 'xiaotan';
    return 'zigui';
  },
};
