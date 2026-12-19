import { has } from '../engine';
import type { CharacterDef } from '../types';

export const xiangyun: CharacterDef = {
  id: 'xiangyun',
  name: '史湘云',
  epithet: '英豪阔大',
  mechanic: '湘江水逝楚云飞',
  howTo:
    '你是史家的大小姐湘云，自小没了爹娘，在叔婶家做针线做到三更，到了荣府却总是笑得最响的那一个。八回里每一回三种做法：豪爽，体贴，还是把心事藏起。那只金麒麟，最后会落在谁手里？',
  stats: [
    { key: 'hao', label: '豪气', max: 100 },
    { key: 'shi', label: '诗才', max: 100 },
    { key: 'chou', label: '心事', max: 100 },
  ],
  initial: { hao: 40, shi: 30, chou: 20 },
  whisper: (run) => (run.stats.chou >= 50 ? '翠缕悄悄说：「姑娘近来笑得少了，夜里也睡不安稳。」' : null),
  events: [
    {
      id: 'aige',
      title: '咬舌叫「爱哥哥」',
      chapter: '第二十回',
      text: '你从史家来了，人还没进屋，声音先到：「二哥哥，林姐姐，你们天天一处顽，我好容易来了，也不理我一理儿。」黛玉笑你咬舌子，把「二」说成「爱」。',
      options: [
        {
          label: '笑着回嘴，说她专挑人的不是',
          canon: true,
          result: '「你敢挑宝姐姐的短处，就算你是好的。」一句话说得黛玉也笑了，满屋子热热闹闹。',
          effects: { hao: 6 },
        },
        {
          label: '红了脸，不再言语',
          result: '你低头摆弄衣带。宝玉忙过来岔开话头，你心里却记下了。',
          effects: { chou: 6 },
        },
        {
          label: '拉着林姐姐一同去看宝姐姐',
          result: '三个人说说笑笑去了梨香院，路上你已把方才的事忘了。',
          effects: { hao: 3, shi: 2 },
        },
      ],
    },
    {
      id: 'xizi',
      title: '戏子像林妹妹',
      chapter: '第二十二回',
      text: '宝钗生日唱戏，凤姐指着一个小旦笑道：「这孩子扮上活像一个人，你们再看不出来。」宝钗心里知道，只一笑。你却脱口要说。',
      options: [
        {
          label: '直说：「倒像林妹妹的模样儿」',
          canon: true,
          result: '众人一笑，黛玉变了脸。宝玉忙给你使眼色，你恼了：「我原不配说他，他是小姐主子，我是奴才丫头。」当晚就叫翠缕收拾东西要回家。',
          effects: { hao: 6, chou: 4 },
        },
        {
          label: '笑着咽下，只说「看不出来」',
          result: '你话到嘴边又咽了回去。散了戏，宝玉悄悄谢你。',
          effects: { chou: 3 },
        },
        {
          label: '岔开去夸那小丑演得好',
          result: '你一句话把众人都逗笑了，没人再提那小旦。',
          effects: { hao: 3 },
        },
      ],
    },
    {
      id: 'qilin',
      title: '因麒麟伏白首双星',
      chapter: '第三十一回',
      text: '你同翠缕在蔷薇架下说阴阳，翠缕在花下拾着一个金晃晃的东西：一只文彩辉煌的金麒麟，比你身上佩的那只又大又有文彩。',
      options: [
        {
          label: '认出是宝玉丢的，还给他',
          canon: true,
          result: '宝玉正急得四处找。你把麒麟递过去，他欢喜得什么似的，说是特为你留的。',
          effects: { hao: 2 },
        },
        {
          label: '悄悄收着，与自己那只配成一对',
          result: '你把两只麒麟并排放在手心里看了半日，用帕子包好，压在箱底。',
          effects: { chou: 6 },
          flag: 'qilin',
        },
        {
          label: '交给老太太，由她处置',
          result: '老太太笑说这是宝玉的东西，叫袭人收了去。',
          effects: { chou: -2 },
        },
      ],
    },
    {
      id: 'jingji',
      title: '劝留心仕途经济',
      chapter: '第三十二回',
      text: '贾雨村又来了，老爷叫宝玉出去见客，宝玉一脸不情愿。你笑道：「如今大了，你就不愿读书去考举人进士的，也该常常地会会这些为官做宰的人们。」',
      options: [
        {
          label: '照直把话说完',
          canon: true,
          result: '宝玉沉下脸：「姑娘请别的屋里坐坐，我这里仔细污了你知经济学问的。」袭人忙打圆场。你讪讪的，到底没往心里去。',
          effects: { hao: 4, chou: 2 },
        },
        {
          label: '见他不乐，转而说起诗社',
          result: '一说起海棠社，宝玉立刻来了精神，拉着你商量下回的题目。',
          effects: { shi: 4 },
        },
        {
          label: '回头悄悄向宝姐姐诉家里的苦',
          result: '你说起在家里做针线到三更，婶娘还嫌你费。宝钗握着你的手，半日没说话。',
          effects: { chou: 8 },
        },
      ],
    },
    {
      id: 'pangxie',
      title: '螃蟹宴',
      chapter: '第三十七至三十八回',
      text: '你入了海棠社，一高兴便说要做东道，回头才想起婶娘那里一个月不过几吊钱。宝钗悄悄来找你，说她家铺子里有极肥的螃蟹。',
      options: [
        {
          label: '领了宝姐姐的情，办一席螃蟹宴',
          canon: true,
          result: '藕香榭里摆开螃蟹，老太太也来了。你作了《供菊》《对菊》两首，众人都说好。',
          effects: { shi: 8, hao: 3 },
        },
        {
          label: '不肯欠人情，只请一席清茶',
          result: '茶虽清淡，你那几首诗却压了全场。',
          effects: { shi: 6, chou: 4 },
        },
        {
          label: '把首饰当了，自己做东',
          result: '宴是办成了，回家时婶娘问起首饰，你只说丢了。',
          effects: { hao: 8, chou: 6 },
        },
      ],
    },
    {
      id: 'lurou',
      title: '芦雪庵烤鹿肉',
      chapter: '第四十九回',
      text: '下了一夜的雪。你同宝玉悄悄要了一块新鲜鹿肉，在芦雪庵生了火盆，自己烧着吃。黛玉笑道：「哪里找这一群花子去！」',
      options: [
        {
          label: '「是真名士自风流」，照吃不误',
          canon: true,
          result: '你一面吃一面说：「这会子腥膻大吃大嚼，回来却是锦心绣口。」联句时果然抢得最多。',
          effects: { hao: 8, shi: 6 },
        },
        {
          label: '给姐妹们都分一块',
          result: '连宝琴也尝了，说比在家里吃的香。芦雪庵里笑成一片。',
          effects: { hao: 4 },
        },
        {
          label: '听了林姐姐的话，罢了',
          result: '你搁下叉子，联句时却总也提不起兴致。',
          effects: { chou: 4, hao: -4 },
        },
      ],
    },
    {
      id: 'zuimian',
      title: '憨湘云醉眠芍药裀',
      chapter: '第六十二回',
      text: '宝玉生日那天，你划拳喝了不少酒，趁着酒兴走开了。众人找了半日，有小丫头笑嘻嘻来说：「云姑娘在山子后头一块青石板凳上睡着了。」',
      options: [
        {
          label: '枕着芍药花瓣，睡个痛快',
          canon: true,
          result: '香梦沉酣，四面芍药飞了一身，蜂蝶闹嚷嚷地围着。你口内犹作睡语说酒令。',
          effects: { hao: 6 },
        },
        {
          label: '醒了，回去接着行令',
          result: '你又赢了宝琴两拳，众人笑你是个酒里的豪杰。',
          effects: { hao: 3, shi: 2 },
        },
        {
          label: '借着酒意，独自去看水',
          result: '你在池边坐了一会儿，想起小时候在史家的事，眼睛一热。',
          effects: { chou: 6, shi: 3 },
        },
      ],
    },
    {
      id: 'aojing',
      title: '凹晶馆联诗',
      chapter: '第七十六回',
      text: '中秋夜，众人散了，你同黛玉到凹晶馆联句。一只白鹤从池中飞起，直往藕香榭去了。',
      options: [
        {
          label: '对出「寒塘渡鹤影」',
          canon: true,
          result: '黛玉拍手叫好，半日才对出「冷月葬花魂」。妙玉从山石后转出来，说太悲凉了，不必再往下联。',
          effects: { shi: 10, chou: 4 },
        },
        {
          label: '说些家常话，不再联句',
          result: '你们说起各自的身世，月亮慢慢偏了西。',
          effects: { chou: -4 },
        },
        {
          label: '拉黛玉回去，免得着凉',
          result: '你搀着她往回走，池里的月影碎了又圆。',
          effects: { hao: 2 },
        },
      ],
    },
    {
      id: 'huibing',
      title: '夫婿病重',
      chapter: '第一百零六至一百零九回',
      text: '你出了阁。姑爷人才极好，性情也好，偏偏不上一年便得了痨病，大夫说难治。荣府那边也被抄了家，自顾不暇。',
      options: [
        {
          label: '日夜守着他，尽人事听天命',
          canon: true,
          result: '你衣不解带地守在床前，药一碗碗地煎，人一天天地瘦。',
          effects: { chou: 8 },
        },
        {
          label: '变卖嫁妆，带他南下求医',
          result: '你把箱笼都卖了，雇一条船，带着他一路往江南去。',
          effects: { hao: 8 },
          flag: 'yi',
        },
        {
          label: '写信给宝姐姐，求她相助',
          result: '宝钗回信只有几行字，叫你挺住，又托人送来一包银子和几本诗稿。',
          effects: { shi: 4 },
          flag: 'xin',
        },
      ],
    },
  ],
  endings: [
    {
      id: 'shouguo',
      title: '早寡守节',
      source: '程高本',
      basis: '第一百零九、一百一十八回',
      hint: '每回选标着「原作」的。',
      text: '姑爷终于没熬过那年冬天。你在夫家守着，再没回过荣府。老太太临终前念叨着你，你哭着赶去，只来得及在灵前磕一个头。从此那个睡在芍药花里的姑娘，只在旧人的话里还笑着。',
      verse: '湘江水逝楚云飞，展眼吊斜晖。',
    },
    {
      id: 'baishou',
      title: '白首双星',
      source: '判词·脂批',
      basis: '据回目「因麒麟伏白首双星」与脂批推测',
      hint: '每回选标着「原作」的，只是「因麒麟伏白首双星」选「悄悄收着，与自己那只配成一对」，「夫婿病重」选「变卖嫁妆，带他南下求医」。',
      text: '南下的船上，他从怀里摸出一只金麒麟，竟与你箱底那一只是一对。江南的大夫把他从鬼门关拉了回来。后来家业都散了，你们在乡下种菜读书，两个人都白了头，还常为一句诗争得面红耳赤。',
      verse: '金麒麟配成双，白首相看犹少年。',
    },
    {
      id: 'yunyou',
      title: '一叶扁舟',
      source: '架空',
      basis: '豪气极盛、南下求医时可得',
      hint: '每回选标着「原作」的，只是「夫婿病重」选「变卖嫁妆，带他南下求医」。',
      text: '他到底死在了船上。你没有回北边，就在江南住下，换了男装，一叶扁舟走遍苏杭。有人在西湖上见过一个喝酒联句的年轻公子，笑声豪爽，一问才知道是个女子。',
      verse: '是真名士自风流，一船风雪一船酒。',
    },
    {
      id: 'shiweng',
      title: '诗社旧主',
      source: '架空',
      basis: '诗才有成、写信向宝钗求助时可得',
      hint: '每回选标着「原作」的，只是「夫婿病重」选「写信给宝姐姐，求她相助」。',
      text: '宝钗把你接了过来。两府都败了，你们却在一处小院里把海棠社又起了起来，来的人一年比一年少，诗却一年比一年好。你说：「当年那些人里，总要有人替她们把诗记下来。」',
      verse: '寒塘渡鹤影犹在，残社重开待故人。',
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
