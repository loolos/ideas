import { has } from '../engine';
import type { CharacterDef } from '../types';

export const yuanyang: CharacterDef = {
  id: 'yuanyang',
  name: '鸳鸯',
  epithet: '誓绝鸳鸯偶',
  mechanic: '老太太跟前第一人',
  howTo:
    '你是老太太身边最得力的大丫头，老太太的箱笼钥匙、牌桌上的眼色、一府上下的人情，都在你手里。八回里每一回三种做法：硬气到底，替人周全，还是退一步。大老爷看上了你，这一关，你怎么过？',
  stats: [
    { key: 'gang', label: '刚烈', max: 100 },
    { key: 'en', label: '恩义', max: 100 },
    { key: 'ren', label: '人缘', max: 100 },
  ],
  initial: { gang: 40, en: 40, ren: 40 },
  whisper: (run) => (run.stats.gang >= 70 ? '你夜里摸着枕边那把剪子，心里倒踏实。' : null),
  events: [
    {
      id: 'yapai',
      title: '金鸳鸯三宣牙牌令',
      chapter: '第四十回',
      text: '老太太带着刘姥姥逛园子，在缀锦阁摆了酒。凤姐和你早商量好了要拿刘姥姥取笑，众人叫你做令官，行牙牌令。',
      options: [
        {
          label: '做令官，照商量的逗刘姥姥',
          canon: true,
          result: '刘姥姥一句「大火烧了毛毛虫」，满座笑得东倒西歪。散了，你悄悄给刘姥姥赔不是，她笑说：「姑娘说哪里话，咱们哄着老太太开个心儿。」',
          effects: { ren: 6, en: 4 },
        },
        {
          label: '做令官，只是不拿姥姥取笑',
          result: '令行得规规矩矩，老太太也高兴，只凤姐嫌你不凑趣。',
          effects: { gang: 4 },
        },
        {
          label: '推给凤姐，自己在旁边伺候',
          result: '你站在老太太身后递茶递帕子，一眼不错地看着。',
          effects: { en: 6 },
        },
      ],
    },
    {
      id: 'shuoqin',
      title: '大太太说亲',
      chapter: '第四十六回',
      text: '大太太亲自来找你，拉着你的手夸了半日，末了说：大老爷看上了你，要讨你去做姨娘，一进门就开了脸，和姨娘们一样。',
      options: [
        {
          label: '红着脸，一句话也不答',
          canon: true,
          result: '大太太只当你害臊，笑着走了，说回头叫你嫂子来跟你说。你转身就进了园子。',
          effects: { gang: 4 },
        },
        {
          label: '当面回绝：「我不去」',
          result: '大太太的脸立刻沉下来，冷笑说：「看你能硬到几时。」',
          effects: { gang: 10, ren: -4 },
        },
        {
          label: '低头说凭太太们做主',
          result: '大太太满意地走了。你坐在那里，手心里全是汗。',
          effects: { gang: -8 },
          flag: 'rao',
        },
      ],
    },
    {
      id: 'saozi',
      title: '嫂子来劝',
      chapter: '第四十六回',
      text: '你在园子里碰见平儿和袭人，正说着，你嫂子找来了，一脸喜气，说是天大的喜事。',
      options: [
        {
          label: '指着她的脸骂回去',
          canon: true,
          result: '「什么喜事！状元痘儿灌的浆儿又满是喜事！」你骂得她臊着脸走了。平儿、袭人在一旁劝你，你说：「我横竖不嫁人就完了。」',
          effects: { gang: 8, ren: 2 },
        },
        {
          label: '叫平儿袭人替你出主意',
          result: '袭人说去求老太太，平儿说先拖着。你听了，心里有了底。',
          effects: { ren: 6 },
        },
        {
          label: '不理她，回老太太屋里',
          result: '你一声不响地走开，嫂子在后头跺脚。',
          effects: { en: 4 },
        },
      ],
    },
    {
      id: 'jiaofa',
      title: '鸳鸯女誓绝鸳鸯偶',
      chapter: '第四十六回',
      text: '你哥哥又来逼你，说大老爷发了话：你不去，是想着宝玉，或是想着外头的人；就是嫁了人，也逃不出他的手心。你拉着嫂子，到老太太跟前跪下。',
      options: [
        {
          label: '当众起誓，拿剪子铰头发',
          canon: true,
          result: '「我这一辈子，莫说是宝玉，便是宝金宝银宝天王，我也不嫁！」你一手打开头发就铰，众人忙拉住，已剪下半绺来。老太太气得浑身乱战，当着众人把大太太数落了一顿。',
          effects: { gang: 12, en: 6 },
        },
        {
          label: '哭着求老太太做主',
          result: '老太太把你拉起来，叫人去回大老爷：鸳鸯她要留着使唤。这事算是压下去了。',
          effects: { en: 8 },
        },
        {
          label: '忍了，认命',
          result: '你终究没有开口。老太太看了你一眼，叹了口气。',
          effects: { gang: -10 },
          flag: 'rao',
        },
      ],
    },
    {
      id: 'siqi',
      title: '撞见司棋',
      chapter: '第七十一至七十二回',
      text: '夜里你去园子里，在山石后头撞见司棋和她表弟潘又安。司棋跪下来求你，说你若说出去，她就是个死。',
      options: [
        {
          label: '起誓不说，还去看望她',
          canon: true,
          result: '你说：「我告诉一个人，立刻现死现报。」后来司棋病了，你特意去瞧她，叫她安心养着。',
          effects: { ren: 8 },
        },
        {
          label: '回了老太太',
          result: '司棋被撵出去了。园子里的丫头们见了你，都有些躲着。',
          effects: { en: 6, ren: -8 },
        },
        {
          label: '劝她趁早断了，不然误了终身',
          result: '司棋哭着点头。你走出很远，还听见她在哭。',
          effects: { gang: 4, ren: 2 },
        },
      ],
    },
    {
      id: 'jiedang',
      title: '借当',
      chapter: '第七十二回',
      text: '二爷来找你，赔着笑说外头急等银子使，求你把老太太一时用不着的金银家伙偷着运出一箱子来，暂押千数两银子。',
      options: [
        {
          label: '应下，替他周全',
          canon: true,
          result: '你悄悄运了一箱出去。二爷千恩万谢，大太太那边却不知怎么也听说了。',
          effects: { ren: 4, en: -4 },
        },
        {
          label: '回绝：老太太的东西不能动',
          result: '二爷讪讪地走了。你把箱子的钥匙收得更紧了。',
          effects: { gang: 6, en: 4 },
        },
        {
          label: '去回老太太，让她定夺',
          result: '老太太笑骂了二爷一句，到底叫你开了箱子，借了他一箱。',
          effects: { en: 6 },
        },
      ],
    },
    {
      id: 'songzhong',
      title: '送老太太',
      chapter: '第一百一十回',
      text: '老太太没了。你跪在灵前，想起自己这些年的话：老太太在一日，我伺候一日；老太太不在了，我也有个去处。大老爷那边，早就有人放话出来了。',
      options: [
        {
          label: '一心料理老太太的后事',
          canon: true,
          result: '你求太太们把丧事办得体面些。凤姐银子不凑手，你急得只是哭。',
          effects: { en: 8 },
        },
        {
          label: '找平儿、袭人商量后路',
          result: '平儿握着你的手说：「你别想不开，总有法子的。」',
          effects: { ren: 6 },
        },
        {
          label: '把老太太赏你的东西收拾好',
          result: '一包衣裳，几件首饰，还有老太太年轻时用过的一把扇子。',
          effects: { gang: 4 },
        },
      ],
    },
    {
      id: 'xunzhu',
      title: '鸳鸯殉主',
      chapter: '第一百一十一回',
      text: '送殡的前一夜，你独自走进老太太的套间。灯影里，你恍惚看见一个女人拿着汗巾子，像是东府的小蓉大奶奶，向你招手。',
      options: [
        {
          label: '解下汗巾，随老太太去',
          canon: true,
          result: '你把剪下的那绺头发揣在怀里，拴好了汗巾。',
          effects: { gang: 4 },
        },
        {
          label: '剃了头，去庵里出家',
          result: '天亮前你拿剪子把头发都铰了，跪在老太太灵前磕了三个头。',
          effects: { gang: 6 },
          flag: 'ni',
        },
        {
          label: '收拾东西，离府回南',
          result: '你拿着老太太赏的银子，托人写了一张赎身的文书。',
          effects: { ren: 4 },
          flag: 'nan',
        },
      ],
    },
  ],
  endings: [
    {
      id: 'xunzhu',
      title: '殉主',
      source: '程高本',
      basis: '第一百一十一回「鸳鸯女殉主登太虚」',
      hint: '每回选标着「原作」的。',
      text: '第二日一早，琥珀发现你吊在老太太的套间里。众人都说你是个有志气的，老爷亲自来上了三炷香，叫拿出银子来好生发送，与老太太一同出殡。太虚幻境里，可卿把你引进了痴情司。',
      verse: '誓绝鸳鸯偶，一缕随主归。',
    },
    {
      id: 'zhanfa',
      title: '剪发为尼',
      source: '架空',
      basis: '刚烈到底、剃发出家时可得',
      hint: '每回选标着「原作」的，只是「鸳鸯殉主」选「剃了头，去庵里出家」。',
      text: '你在城外一座小庵里落了发。大老爷派人来闹过一回，你隔着门说：「我早就不是这世上的人了。」从此每年老太太的忌日，你都在佛前点一盏灯。',
      verse: '一把剪刀断尘缘，青灯长伴老祖宗。',
    },
    {
      id: 'huinan',
      title: '回南',
      source: '架空',
      basis: '赎身离府、回南时可得',
      hint: '每回选标着「原作」的，只是「鸳鸯殉主」选「收拾东西，离府回南」。',
      text: '平儿和袭人替你凑了盘缠。你回了金陵老家，自梳了头，一个人过日子，替人做针线、管账。巷子里的孩子都知道，鸳鸯姑姑的话最作数。',
      verse: '不作鸳鸯不作妾，一身清白下江南。',
    },
    {
      id: 'shoufang',
      title: '落入虎口',
      source: '架空',
      basis: '一再退让、不肯抗争时',
      hint: '每回选标着「原作」的，只是「嫂子来劝」选「叫平儿袭人替你出主意」，「鸳鸯女誓绝鸳鸯偶」选「忍了，认命」。',
      text: '老太太一闭眼，大老爷那边就派人来领你了。你没有铰头发，也没有寻死。进了那个院子，你再没出过门。有人说在后院见过你，眼睛直直的，什么话也不说。',
      verse: '一念退时千般苦，金鸳鸯折在冷巢。',
    },
  ],
  resolveEnding: (run) => {
    const s = run.stats;
    if (has(run, 'rao') && s.gang < 40) return 'shoufang';
    if (has(run, 'ni')) return 'zhanfa';
    if (has(run, 'nan')) return 'huinan';
    return 'xunzhu';
  },
};
