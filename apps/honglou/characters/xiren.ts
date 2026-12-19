import { has } from '../engine';
import type { CharacterDef } from '../types';

export const xiren: CharacterDef = {
  id: 'xiren',
  name: '袭人',
  epithet: '温柔和顺',
  mechanic: '枉自温柔和顺',
  howTo:
    '你本姓花，原是老太太的丫头，后来给了宝玉，是怡红院里最稳妥的那一个。八回里每一回三种做法：一心替二爷打算，替自己留条后路，还是顺着自己的情分。到头来，谁又是你的终身？',
  stats: [
    { key: 'zhong', label: '尽心', max: 100 },
    { key: 'qing', label: '情分', max: 100 },
    { key: 'ji', label: '为己', max: 100 },
  ],
  initial: { zhong: 40, qing: 30, ji: 20 },
  whisper: (run) => (run.stats.ji >= 50 ? '你夜里算着太太给的月钱，心里踏实，又有些说不出的空。' : null),
  events: [
    {
      id: 'yunyu',
      title: '贴身服侍',
      chapter: '第六回',
      text: '宝玉在秦氏房里午睡，醒来便有些恍惚，拉着你说梦里的事。你本是老太太给了宝玉的人，从此待他更比别人不同。',
      options: [
        {
          label: '心里认定了，将来就是他的人',
          canon: true,
          result: '自此你待宝玉越发尽心，宝玉待你也与别个不同。',
          effects: { qing: 8, zhong: 4 },
        },
        {
          label: '只当是小孩子话，照旧服侍',
          result: '你笑着替他系好衣带，催他去给老太太请安。',
          effects: { zhong: 4 },
        },
        {
          label: '去回老太太，求个名分',
          result: '老太太笑说你是个懂事的，赏了你两件衣裳，别的话却没提。',
          effects: { ji: 8 },
        },
      ],
    },
    {
      id: 'yuefa',
      title: '情切切良宵花解语',
      chapter: '第十九回',
      text: '你回家吃年茶，听母亲哥哥说要把你赎出去。回来见宝玉，你索性假说家里要赎你，看他怎么样。宝玉急得眼泪都要掉下来，问你怎样才肯留下。',
      options: [
        {
          label: '趁机和他约法三章',
          canon: true,
          result: '不许再说死呀活的，要作出个爱读书的样子，不许再吃人嘴上的胭脂。宝玉一一都应了。',
          effects: { zhong: 8, qing: 4 },
        },
        {
          label: '实说：家里是有这个意思',
          result: '宝玉愣了半日，说你若要走，他也不拦。你倒先哭了。',
          effects: { ji: 6, qing: -2 },
        },
        {
          label: '笑说哄他的，哪里都不去',
          result: '宝玉转悲为喜，拉着你又说了半夜的话。',
          effects: { qing: 6 },
        },
      ],
    },
    {
      id: 'hanjin',
      title: '茜香罗',
      chapter: '第二十八回',
      text: '宝玉吃酒回来，腰里系着一条大红汗巾子，说是北静王府里一个唱小旦的琪官送的。你原系着的那条松花汗巾，他已拿去换给了人家，夜里悄悄系在了你腰上。',
      options: [
        {
          label: '嗔他拿你的东西做人情，把红汗巾撂在箱子里',
          canon: true,
          result: '「我不希罕这行子，趁早儿拿了去！」话虽这么说，那条红汗巾你到底没舍得扔，收在箱子底下。',
          effects: { zhong: 2 },
        },
        {
          label: '扔了它，不要戏子的东西',
          result: '你把那条汗巾丢进了火盆。宝玉跺脚说可惜了。',
          effects: { zhong: 4, qing: -2 },
          flag: 'reng',
        },
        {
          label: '笑着系上，不说什么',
          result: '大红汗巾系在你腰上，倒也好看。宝玉笑说果然配你。',
          effects: { qing: 4 },
        },
      ],
    },
    {
      id: 'jinyan',
      title: '进言王夫人',
      chapter: '第三十四回',
      text: '宝玉挨了打，太太叫你过去问话。你想起这一年园子里的种种，又想起二爷和姑娘们的亲近，心里早有一番话。',
      options: [
        {
          label: '劝太太想个法子，叫二爷搬出园外',
          canon: true,
          result: '「如今二爷也大了，里头姑娘们也大了……」太太听了，拉着你的手叫「我的儿」，从此你的月钱从太太的份例里出，一两二两地都照姨娘的数。',
          effects: { ji: 10, zhong: 4 },
        },
        {
          label: '只说是自己服侍不周',
          result: '太太叹口气，叫你回去好生伺候。',
          effects: { zhong: 4 },
        },
        {
          label: '替二爷说情，说老爷打得太重',
          result: '太太红了眼圈，却没再问你别的话。',
          effects: { qing: 6 },
        },
      ],
    },
    {
      id: 'qingwen',
      title: '晴雯被撵',
      chapter: '第七十七回',
      text: '太太亲来怡红院，把晴雯、芳官、四儿都撵了出去。宝玉哭着问你：「怎么人人的不是，太太都知道，单不挑出你和麝月秋纹来？」',
      options: [
        {
          label: '哭着辩白，再悄悄送晴雯的东西出去',
          canon: true,
          result: '你说太太许是看她太伶俐了。夜里你把晴雯的衣裳簪环都包好，托人送了出去。宝玉看着你，到底没再说什么。',
          effects: { zhong: 4, qing: -2 },
        },
        {
          label: '一句不辩，由他疑去',
          result: '宝玉一夜没理你。你坐在灯下，眼泪落在针线上。',
          effects: { qing: -6, ji: 2 },
        },
        {
          label: '陪宝玉偷偷去看晴雯',
          result: '你在门外替他望风，听见里头晴雯哭着说她担了虚名。',
          effects: { qing: 8 },
        },
      ],
    },
    {
      id: 'diaobao',
      title: '回明掉包',
      chapter: '第九十六回',
      text: '老太太、太太定了要给宝玉娶宝姑娘，又怕他不依，商量着拿宝姑娘假充林姑娘。你在旁听着，心里一惊：二爷的心思，只有你最清楚。',
      options: [
        {
          label: '去回太太：二爷心里只有林姑娘',
          canon: true,
          result: '太太听了，半日没言语，到底还是照凤姐的主意办了。只是这话，你从此再不敢在林姑娘跟前提。',
          effects: { zhong: 6 },
        },
        {
          label: '闭口不说，听凭上头安排',
          result: '你低头做针线，耳边只听见外头在搭喜棚。',
          effects: { ji: 4 },
        },
        {
          label: '悄悄告诉紫鹃',
          result: '紫鹃白了脸，转身就往潇湘馆去了。',
          effects: { qing: 6, zhong: -4 },
        },
      ],
    },
    {
      id: 'chujia',
      title: '二爷出家',
      chapter: '第一百一十九回',
      text: '宝玉中了举，却在考场外走失了，有人说看见他随一僧一道去了。你病倒在床上，昏昏沉沉，梦见他披着大红猩猩毡斗篷，向你一拜。',
      options: [
        {
          label: '强撑着起来，伺候宝二奶奶',
          canon: true,
          result: '你拖着病身子，替宝钗料理屋里的事。宝钗拉着你的手说：「你也是个苦命的。」',
          effects: { zhong: 6 },
        },
        {
          label: '托人去城外寺庙里找他',
          result: '你把这些年攒的体己都给了焙茗，叫他去寻。焙茗跑了几个月，空手回来。',
          effects: { qing: 8, ji: -6 },
        },
        {
          label: '开始盘算自己往后的日子',
          result: '你把太太赏的东西都清点了一遍，又托人捎信给哥哥。',
          effects: { ji: 8 },
        },
      ],
    },
    {
      id: 'chufu',
      title: '许嫁',
      chapter: '第一百二十回',
      text: '太太说：宝玉既出了家，不好叫你守着，叫你哥哥花自芳来领你回去，另配人家。听说是城南蒋家，家里有房有地，铺面也有。你原想一死，又怕害了太太和哥哥。',
      options: [
        {
          label: '含泪应了，上了花轿',
          canon: true,
          result: '你哭着出了荣府的门，一路上只想着到了那里再寻死。',
          effects: { qing: 2 },
        },
        {
          label: '跪求太太，留在府里伺候宝二奶奶',
          result: '太太叹了口气，到底答应了。',
          effects: { zhong: 6 },
          flag: 'liu',
        },
        {
          label: '回了花家，自己做主嫁人',
          result: '你谢了太太，跟着哥哥回家，说婚事要自己看一看再定。',
          effects: { ji: 6 },
          flag: 'zi',
        },
      ],
    },
  ],
  endings: [
    {
      id: 'jiaqi',
      title: '嫁与琪官',
      source: '程高本',
      basis: '第一百二十回',
      hint: '每回选标着「原作」的。',
      text: '洞房那夜，姑爷蒋玉菡打开你的箱子，看见一条松花绿汗巾，又看你腰里那条大红的，方知你是宝二爷的屋里人。你也才知道，他就是当年的琪官。两人对着两条汗巾，半日说不出话。原来一切早有定数，你到底没有死成。',
      verse: '堪羡优伶有福，谁知公子无缘。',
    },
    {
      id: 'gongfeng',
      title: '供奉旧主',
      source: '判词·脂批',
      basis: '据脂批「琪官虽系优人，后同与袭人供奉玉兰终身」推测',
      hint: '每回选标着「原作」的，只是「二爷出家」选「托人去城外寺庙里找他」。',
      text: '你嫁到蒋家没几年，荣府彻底败了。宝玉、宝钗落到穷街陋巷里，冬天连炭也买不起。你同蒋玉菡商量了，每月送柴米去，逢年过节还请他们来家里坐。宝玉见了你，叫一声「袭人姐姐」，你转过身去擦眼泪。',
      verse: '温柔和顺空云似，犹记当年汗巾香。',
    },
    {
      id: 'shouyuan',
      title: '守着空院',
      source: '架空',
      basis: '一心尽忠、留府伺候宝钗时可得',
      hint: '每回选标着「原作」的，只是「许嫁」选「跪求太太，留在府里伺候宝二奶奶」。',
      text: '你没有出府。宝钗生下一个哥儿，你替她带着，夜里哄睡了，就坐在宝玉从前的书桌前做针线。哥儿会说话了，管你叫「花姨」。你笑着应了，觉得这辈子总算没有白过。',
      verse: '一院梨花一盏灯，花姨夜夜守书声。',
    },
    {
      id: 'huajia',
      title: '自主终身',
      source: '架空',
      basis: '为自己打算得多、回花家自择婚事时可得',
      hint: '每回选标着「原作」的，只是「二爷出家」选「开始盘算自己往后的日子」，「许嫁」选「回了花家，自己做主嫁人」。',
      text: '你回了花家，推了蒋家的亲事，用这些年的积蓄在城外买了几亩地，后来嫁了一个老实的读书人。日子不富，却清净。有人问起你从前在荣府的事，你只说：「那是上辈子的事了。」',
      verse: '花气袭人知昼暖，自家门户自家春。',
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
