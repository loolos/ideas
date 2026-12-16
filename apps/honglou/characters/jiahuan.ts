import { has } from '../engine';
import type { CharacterDef } from '../types';

export const jiahuan: CharacterDef = {
  id: 'jiahuan',
  name: '贾环',
  epithet: '庶出之怨',
  mechanic: '赵姨娘之子',
  howTo:
    '你是赵姨娘生的贾环，府里谁都看不上你。七回里每一回三种做法：使坏，忍着，还是自己争口气。怨气越攒越深，人就越走越偏。',
  stats: [
    { key: 'chu', label: '出息', max: 100 },
    { key: 'yuan', label: '怨气', max: 100, bad: 'high' },
  ],
  initial: { chu: 20, yuan: 30 },
  whisper: (run) => (run.stats.yuan >= 60 ? '赵姨娘在耳边念叨：「他们都欺负咱们娘儿俩，你倒是争口气啊！」' : null),
  events: [
    {
      id: 'ganweiqi',
      title: '赶围棋',
      chapter: '第二十回',
      text: '你到宝钗那里，和莺儿、香菱几个赶围棋作耍。头一回你赢了，心里十分欢喜；后来接连输了几盘，便有些着急。这一盘掷骰子，你明明是个幺，偏说是个六。',
      options: [
        {
          label: '一口咬定是六，拿了钱就走',
          canon: true,
          result: '莺儿不服，嘟囔着「一个作爷的，还赖我们这几个钱」。你哭着回去了，赵姨娘又骂了你一顿。',
          effects: { yuan: 6 },
        },
        {
          label: '认了输，把钱给莺儿',
          result: '宝钗赞了你一句「好兄弟」，又叫莺儿别多嘴。',
          effects: { chu: 4 },
        },
        {
          label: '把棋盘一推，不玩了',
          result: '你走了，背后几个丫头笑成一团。',
          effects: { yuan: 3 },
        },
      ],
    },
    {
      id: 'dengmi',
      title: '制灯谜',
      chapter: '第二十二回',
      text: '元宵节宫里送出灯谜来，叫各人猜了，再各做一个送进去。你的那一个，太监带出话来说：三爷说的这个不通，娘娘也没猜，叫我带回问三爷是个什么。',
      options: [
        {
          label: '照原样交上去，说就是枕头兽头',
          canon: true,
          result: '众人看了，大发一笑。你脸上火辣辣的。',
          effects: { yuan: 5 },
        },
        {
          label: '重新想一个好的',
          result: '你憋了一夜，想了一个「一物生来身自直」，探春说比原先强多了。',
          effects: { chu: 6 },
        },
        {
          label: '去请教探春',
          result: '探春教了你几个做谜的法子，又说：「你只肯用心，哪里就比别人差了。」',
          effects: { chu: 4, yuan: -2 },
        },
      ],
    },
    {
      id: 'youdeng',
      title: '油灯',
      chapter: '第二十五回',
      text: '王夫人叫你抄《金刚咒》，你坐在炕上抄着。宝玉吃了酒回来，滚在王夫人怀里，又拉着彩霞说笑。那盏油汪汪的蜡灯，就在你手边。',
      options: [
        {
          label: '装作失手，把灯推过去',
          canon: true,
          result: '满满一盏热油泼在宝玉脸上，左边起了一溜燎泡。王夫人当着众人骂赵姨娘：「养出这样黑心不知道理的下流种子来！」',
          effects: { yuan: 10, chu: -6 },
        },
        {
          label: '低头抄经，不去看他',
          result: '你抄得一笔不错，王夫人看了，难得地点了点头。',
          effects: { chu: 5 },
        },
        {
          label: '故意把灯挪远了些',
          result: '你挪开灯，彩霞看了你一眼，悄悄给你添了杯茶。',
          effects: { chu: 2, yuan: -3 },
          flag: 'caixia',
        },
      ],
    },
    {
      id: 'gaozhuang',
      title: '诬告金钏',
      chapter: '第三十三回',
      text: '贾政正为琪官的事气得发抖，你跑着撞上来。他喝问你乱跑什么，你心里一转，想到前几日跳井的金钏儿。',
      options: [
        {
          label: '跪下说是宝玉强奸不遂，逼死了她',
          canon: true,
          result: '贾政气得面如金纸，宝玉被打得皮开肉绽。你躲在门外听着，说不清是痛快还是害怕。',
          effects: { yuan: 10, chu: -8 },
        },
        {
          label: '只说井里淹死了个丫头，吓着了',
          result: '贾政骂了你几句没规矩，就放你走了。',
          effects: { chu: 2 },
        },
        {
          label: '什么也不说，低头认错',
          result: '贾政哼了一声，叫你回去读书。',
          effects: { chu: 3, yuan: -2 },
        },
      ],
    },
    {
      id: 'lijia',
      title: '探春理家',
      chapter: '第五十五回',
      text: '探春管了家，你舅舅赵国基死了，她只照旧例给了二十两。赵姨娘气得要去找她，拉着你一同去。',
      options: [
        {
          label: '跟着姨娘一同去闹',
          result: '你们娘儿俩在议事厅闹了一场，探春哭了，满屋子的人都看着。',
          effects: { yuan: 6, chu: -3 },
        },
        {
          label: '劝姨娘算了',
          result: '「三姐姐也是按规矩办事。」赵姨娘瞪了你半天，到底没去。',
          effects: { chu: 5, yuan: -5 },
        },
        {
          label: '私下去找探春说话',
          result: '探春拉着你说了半日，末了塞给你几两银子，叫你买些笔墨。',
          effects: { chu: 4 },
        },
      ],
    },
    {
      id: 'zuoshi',
      title: '中秋作诗',
      chapter: '第七十五回',
      text: '中秋家宴上击鼓传花，贾政叫宝玉作诗，又叫你也作一首。你一向不爱读正经书，偏爱些诗词杂说，这会儿倒有了几分底气。',
      options: [
        {
          label: '提笔就写，写得豪气些',
          canon: true,
          result: '贾赦看了大赞：「这诗据我看甚是有骨气。想来咱们这样人家，原不必寒窗萤火。」还拍着你说：「以后就这么做去，这世袭的前程定跑不了你袭呢。」',
          effects: { chu: 8, yuan: -3 },
        },
        {
          label: '推说不会，让给宝玉',
          result: '众人的目光又都落在宝玉身上了。你在一旁吃着月饼。',
          effects: { yuan: 3 },
        },
        {
          label: '仔细斟酌，写一首稳当的',
          result: '贾政看了，只说「也还罢了」。可这是他头一回没骂你。',
          effects: { chu: 5 },
        },
      ],
    },
    {
      id: 'shouchang',
      title: '树倒猢狲散',
      chapter: '第一百一十七至一百一十九回',
      text: '贾府抄了家，老太太没了，贾琏出门去了，宝玉、贾兰进场考试。府里一时没了主事的人。王仁、贾芸来找你，说外藩要买个丫头，巧姐正合适。',
      options: [
        {
          label: '和王仁合计，把巧姐卖了',
          canon: true,
          result: '你们瞒着王夫人，说是给巧姐说了一门好亲事。',
          flag: 'mai',
        },
        {
          label: '闭门苦读，去赶这一科',
          result: '你把王仁他们轰了出去，搬了书到自己屋里。',
          flag: 'du',
        },
        {
          label: '去找彩云，带着姨娘出府过日子',
          result: '你托人给彩云捎了信，又去求王夫人放你们母子出去。',
          flag: 'cai',
        },
      ],
    },
  ],
  endings: [
    {
      id: 'maiqiao',
      title: '卖巧姐',
      source: '程高本',
      basis: '第一百一十七至一百一十九回',
      hint: '每回选标着「原作」的，没标的选第一项。',
      text: '平儿得了信，带着巧姐连夜逃到了刘姥姥家。外藩的人来看，说是要买的不是这样的人家的姑娘。事情败露，贾琏回来要找你算账，你躲在外头，再也不敢进府。',
      verse: '一念贪心坑骨肉，从今无处见家人。',
    },
    {
      id: 'luojing',
      title: '落井下石',
      source: '判词·脂批',
      basis: '判词无贾环，据前八十回的走向推测，属推测',
      hint: '每回选标着「原作」的，没标的选第一项，只是「树倒猢狲散」选「闭门苦读，去赶这一科」。',
      text: '府里败了，你趁乱把能拿的都拿了，又去外头说了些贾家的阴私。人人都说贾家的三爷是个白眼狼。你得了些银子，却没一个人愿意再和你说话。',
      verse: '冷眼看人人看冷，一生怨气到头空。',
    },
    {
      id: 'dengke',
      title: '庶子登科',
      source: '架空',
      basis: '出息高、怨气低、发奋苦读时可得',
      hint: '每回选标着「原作」的，没标的选第一项，只是「油灯」选「低头抄经，不去看他」，「诬告金钏」选「只说井里淹死了个丫头，吓着了」，「探春理家」选「劝姨娘算了」，「树倒猢狲散」选「闭门苦读，去赶这一科」。',
      text: '那一科，你和宝玉、贾兰一同中了。放榜那天，赵姨娘哭得说不出话。你带着她搬出了府，在外头立了门户。从此再没人叫你「环哥儿」，人人都称你一声贾老爷。',
      verse: '休道庶出无前程，一朝题名天下闻。',
    },
    {
      id: 'caiyun',
      title: '与彩云归',
      source: '架空',
      basis: '怨气未深、带着母亲出府时可得',
      hint: '每回选标着「原作」的，没标的选第一项，只是「探春理家」选「劝姨娘算了」，「树倒猢狲散」选「去找彩云，带着姨娘出府过日子」。',
      text: '你娶了彩云，带着赵姨娘搬到城外，赁了一处小院。你在街上替人写信，彩云做些针线，日子不宽裕，可再没人看不起你。',
      verse: '彩云不散人相守，粗茶淡饭也是春。',
    },
  ],
  resolveEnding: (run) => {
    const s = run.stats;
    if (has(run, 'du') && s.chu >= 35 && s.yuan < 45) return 'dengke';
    if (has(run, 'cai') && s.yuan < 55) return 'caiyun';
    if (has(run, 'mai')) return 'maiqiao';
    return s.yuan >= 45 ? 'luojing' : 'caiyun';
  },
};
