import { tx } from '../../../shared/i18n';
import { has } from '../engine';
import type { CharacterDef } from '../types';

export const yuanyang: CharacterDef = {
  id: 'yuanyang',
  name: tx('鸳鸯', 'Yuanyang'),
  epithet: tx('誓绝鸳鸯偶', 'Never to be a bride'),
  mechanic: tx('老太太跟前第一人', 'First at the Old Lady’s side'),
  howTo:
    tx('你是老太太身边最得力的大丫头，老太太的箱笼钥匙、牌桌上的眼色、一府上下的人情，都在你手里。八回里每一回三种做法：硬气到底，替人周全，还是退一步。大老爷看上了你，这一关，你怎么过？', 'You are Grandmother Jia’s most trusted maid. Her keys, her hints at the card table, the favours of the whole house all pass through your hands. In eight parts you choose each time: stand firm, smooth things over, or give way. Now the old master Jia She wants you. How will you get through this?'),
  stats: [
    { key: 'gang', label: tx('刚烈', 'Resolve'), max: 100 },
    { key: 'en', label: tx('恩义', 'Loyalty and favours'), max: 100 },
    { key: 'ren', label: tx('人缘', 'Goodwill'), max: 100 },
  ],
  initial: { gang: 40, en: 40, ren: 40 },
  whisper: (run) => (run.stats.gang >= 70 ? tx('你夜里摸着枕边那把剪子，心里倒踏实。', 'At night you feel the scissors by your pillow, and your heart is at ease.') : null),
  events: [
    {
      id: 'yapai',
      title: tx('金鸳鸯三宣牙牌令', 'Mistress of the drinking game'),
      chapter: tx('第四十回', 'Chapter 40'),
      text: tx('老太太带着刘姥姥逛园子，在缀锦阁摆了酒。凤姐和你早商量好了要拿刘姥姥取笑，众人叫你做令官，行牙牌令。', 'Grandmother Jia shows Granny Liu the garden, and there is a feast. You and Xifeng have agreed to have some fun with the old woman, and you are asked to lead the domino game.'),
      options: [
        {
          label: tx('做令官，照商量的逗刘姥姥', 'Lead it, and tease Granny as planned'),
          canon: true,
          result: tx('刘姥姥一句「大火烧了毛毛虫」，满座笑得东倒西歪。散了，你悄悄给刘姥姥赔不是，她笑说：「姑娘说哪里话，咱们哄着老太太开个心儿。」', 'One of Granny Liu’s rhymes has everyone rolling with laughter. Later you quietly apologise. “Not at all, miss,” she smiles. “We made the Old Lady happy.”'),
          effects: { ren: 6, en: 4 },
        },
        {
          label: tx('做令官，只是不拿姥姥取笑', 'Lead it, but don’t make fun of her'),
          result: tx('令行得规规矩矩，老太太也高兴，只凤姐嫌你不凑趣。', 'All is neat and proper, and Grandmother Jia enjoys it. Only Xifeng finds you no fun.'),
          effects: { gang: 4 },
        },
        {
          label: tx('推给凤姐，自己在旁边伺候', 'Leave it to Xifeng and wait on the Old Lady'),
          result: tx('你站在老太太身后递茶递帕子，一眼不错地看着。', 'You stand behind her with tea and napkins, and miss nothing.'),
          effects: { en: 6 },
        },
      ],
    },
    {
      id: 'shuoqin',
      title: tx('大太太说亲', 'Lady Xing’s proposal'),
      chapter: tx('第四十六回', 'Chapter 46'),
      text: tx('大太太亲自来找你，拉着你的手夸了半日，末了说：大老爷看上了你，要讨你去做姨娘，一进门就开了脸，和姨娘们一样。', 'Lady Xing comes herself, takes your hand and praises you at length. Then she says it: her husband Jia She has noticed you, and wants you as his concubine, with full honours from the first day.'),
      options: [
        {
          label: tx('红着脸，一句话也不答', 'Blush and say nothing'),
          canon: true,
          result: tx('大太太只当你害臊，笑着走了，说回头叫你嫂子来跟你说。你转身就进了园子。', 'She thinks you are shy and goes off smiling, to send your sister-in-law to you. You slip away into the garden.'),
          effects: { gang: 4 },
        },
        {
          label: tx('当面回绝：「我不去」', 'Refuse to her face: “I won’t go”'),
          result: tx('大太太的脸立刻沉下来，冷笑说：「看你能硬到几时。」', 'Her face falls at once. “We’ll see how long you hold out,” she says coldly.'),
          effects: { gang: 10, ren: -4 },
        },
        {
          label: tx('低头说凭太太们做主', 'Say the ladies must decide'),
          result: tx('大太太满意地走了。你坐在那里，手心里全是汗。', 'She leaves content. You sit there, your palms wet with sweat.'),
          effects: { gang: -8 },
          flag: 'rao',
        },
      ],
    },
    {
      id: 'saozi',
      title: tx('嫂子来劝', 'Your sister-in-law’s visit'),
      chapter: tx('第四十六回', 'Chapter 46'),
      text: tx('你在园子里碰见平儿和袭人，正说着，你嫂子找来了，一脸喜气，说是天大的喜事。', 'In the garden you meet Ping’er and Xiren. As you talk, your sister-in-law finds you, beaming, with news of a great blessing.'),
      options: [
        {
          label: tx('指着她的脸骂回去', 'Point at her and curse her'),
          canon: true,
          result: tx('「什么喜事！状元痘儿灌的浆儿又满是喜事！」你骂得她臊着脸走了。平儿、袭人在一旁劝你，你说：「我横竖不嫁人就完了。」', '“A blessing? Keep your blessing!” You shame her until she leaves. Ping’er and Xiren try to calm you. “I simply won’t marry at all,” you say.'),
          effects: { gang: 8, ren: 2 },
        },
        {
          label: tx('叫平儿袭人替你出主意', 'Ask Ping’er and Xiren for advice'),
          result: tx('袭人说去求老太太，平儿说先拖着。你听了，心里有了底。', 'Xiren says go to Grandmother Jia, Ping’er says play for time. Now you know what to do.'),
          effects: { ren: 6 },
        },
        {
          label: tx('不理她，回老太太屋里', 'Ignore her and go back to the Old Lady'),
          result: tx('你一声不响地走开，嫂子在后头跺脚。', 'You walk away in silence, while she stamps her foot behind you.'),
          effects: { en: 4 },
        },
      ],
    },
    {
      id: 'jiaofa',
      title: tx('鸳鸯女誓绝鸳鸯偶', 'The oath'),
      chapter: tx('第四十六回', 'Chapter 46'),
      text: tx('你哥哥又来逼你，说大老爷发了话：你不去，是想着宝玉，或是想着外头的人；就是嫁了人，也逃不出他的手心。你拉着嫂子，到老太太跟前跪下。', 'Your brother presses you too. The old master has said you must be hoping for Baoyu or some other man, and that even married you won’t escape him. You take your sister-in-law to Grandmother Jia, and kneel.'),
      options: [
        {
          label: tx('当众起誓，拿剪子铰头发', 'Swear an oath and cut your hair'),
          canon: true,
          result: tx('「我这一辈子，莫说是宝玉，便是宝金宝银宝天王，我也不嫁！」你一手打开头发就铰，众人忙拉住，已剪下半绺来。老太太气得浑身乱战，当着众人把大太太数落了一顿。', '“I will never marry, not Baoyu, not a prince, not the Emperor of Heaven!” You loosen your hair and cut. They stop you, but half a lock is gone. Trembling with anger, Grandmother Jia tells Lady Xing off before everyone.'),
          effects: { gang: 12, en: 6 },
        },
        {
          label: tx('哭着求老太太做主', 'Weep and beg her to decide'),
          result: tx('老太太把你拉起来，叫人去回大老爷：鸳鸯她要留着使唤。这事算是压下去了。', 'She lifts you up and sends word to Jia She: she needs Yuanyang herself. The matter is put to rest.'),
          effects: { en: 8 },
        },
        {
          label: tx('忍了，认命', 'Bear it and accept your fate'),
          result: tx('你终究没有开口。老太太看了你一眼，叹了口气。', 'In the end you don’t speak. Grandmother Jia looks at you, and sighs.'),
          effects: { gang: -10 },
          flag: 'rao',
        },
      ],
    },
    {
      id: 'siqi',
      title: tx('撞见司棋', 'Siqi’s secret'),
      chapter: tx('第七十一至七十二回', 'Chapters 71–72'),
      text: tx('夜里你去园子里，在山石后头撞见司棋和她表弟潘又安。司棋跪下来求你，说你若说出去，她就是个死。', 'At night in the garden you come upon Siqi and her cousin Pan You’an behind the rocks. She kneels and begs. If you tell, she is as good as dead.'),
      options: [
        {
          label: tx('起誓不说，还去看望她', 'Swear to keep silent, and visit her later'),
          canon: true,
          result: tx('你说：「我告诉一个人，立刻现死现报。」后来司棋病了，你特意去瞧她，叫她安心养着。', '“If I tell a soul, may I drop dead on the spot.” When Siqi falls ill you go to see her, and tell her to rest easy.'),
          effects: { ren: 8 },
        },
        {
          label: tx('回了老太太', 'Tell Grandmother Jia'),
          result: tx('司棋被撵出去了。园子里的丫头们见了你，都有些躲着。', 'Siqi is sent away. The maids in the garden keep their distance from you now.'),
          effects: { en: 6, ren: -8 },
        },
        {
          label: tx('劝她趁早断了，不然误了终身', 'Urge her to end it before it ruins her'),
          result: tx('司棋哭着点头。你走出很远，还听见她在哭。', 'She nods, weeping. You are already far off, and can still hear her cry.'),
          effects: { gang: 4, ren: 2 },
        },
      ],
    },
    {
      id: 'jiedang',
      title: tx('借当', 'Something to pawn'),
      chapter: tx('第七十二回', 'Chapter 72'),
      text: tx('二爷来找你，赔着笑说外头急等银子使，求你把老太太一时用不着的金银家伙偷着运出一箱子来，暂押千数两银子。', 'Jia Lian comes with a smile. He needs silver badly, and asks you to smuggle out a chest of Grandmother Jia’s gold and silver, to pawn it for a thousand taels or so.'),
      options: [
        {
          label: tx('应下，替他周全', 'Agree, and help him out'),
          canon: true,
          result: tx('你悄悄运了一箱出去。二爷千恩万谢，大太太那边却不知怎么也听说了。', 'You secretly send out a chest. He thanks you a thousand times. Somehow Lady Xing hears of it too.'),
          effects: { ren: 4, en: -4 },
        },
        {
          label: tx('回绝：老太太的东西不能动', 'Refuse: her things are not to be touched'),
          result: tx('二爷讪讪地走了。你把箱子的钥匙收得更紧了。', 'He leaves, embarrassed. You guard the keys more closely.'),
          effects: { gang: 6, en: 4 },
        },
        {
          label: tx('去回老太太，让她定夺', 'Let Grandmother Jia decide'),
          result: tx('老太太笑骂了二爷一句，到底叫你开了箱子，借了他一箱。', 'She laughs and scolds him, but in the end has you open a chest and lend it to him.'),
          effects: { en: 6 },
        },
      ],
    },
    {
      id: 'songzhong',
      title: tx('送老太太', 'Farewell to the Old Lady'),
      chapter: tx('第一百一十回', 'Chapter 110'),
      text: tx('老太太没了。你跪在灵前，想起自己这些年的话：老太太在一日，我伺候一日；老太太不在了，我也有个去处。大老爷那边，早就有人放话出来了。', 'Grandmother Jia is dead. Kneeling before her, you remember your own words: as long as she lives, I serve her; when she is gone, I know where to go. Jia She’s people have already made their threats.'),
      options: [
        {
          label: tx('一心料理老太太的后事', 'See to her funeral with all your heart'),
          canon: true,
          result: tx('你求太太们把丧事办得体面些。凤姐银子不凑手，你急得只是哭。', 'You beg the ladies to do it with honour. Xifeng has too little silver, and you can only weep.'),
          effects: { en: 8 },
        },
        {
          label: tx('找平儿、袭人商量后路', 'Talk to Ping’er and Xiren about your future'),
          result: tx('平儿握着你的手说：「你别想不开，总有法子的。」', 'Ping’er holds your hand. “Don’t despair. There is always a way.”'),
          effects: { ren: 6 },
        },
        {
          label: tx('把老太太赏你的东西收拾好', 'Put away what the Old Lady gave you'),
          result: tx('一包衣裳，几件首饰，还有老太太年轻时用过的一把扇子。', 'A bundle of clothes, a few jewels, and a fan she used when she was young.'),
          effects: { gang: 4 },
        },
      ],
    },
    {
      id: 'xunzhu',
      title: tx('鸳鸯殉主', 'Yuanyang’s choice'),
      chapter: tx('第一百一十一回', 'Chapter 111'),
      text: tx('送殡的前一夜，你独自走进老太太的套间。灯影里，你恍惚看见一个女人拿着汗巾子，像是东府的小蓉大奶奶，向你招手。', 'The night before the burial you go alone into Grandmother Jia’s inner room. In the lamplight you seem to see a woman beckon. She looks like young Mistress Keqing.'),
      options: [
        {
          label: tx('解下汗巾，随老太太去', 'Follow the Old Lady in death'),
          canon: true,
          result: tx('你把剪下的那绺头发揣在怀里，拴好了汗巾。', 'You tuck the lock of cut hair into your dress. Your mind is made up.'),
          effects: { gang: 4 },
        },
        {
          label: tx('剃了头，去庵里出家', 'Shave your head and become a nun'),
          result: tx('天亮前你拿剪子把头发都铰了，跪在老太太灵前磕了三个头。', 'Before dawn you cut off all your hair and bow three times before the coffin.'),
          effects: { gang: 6 },
          flag: 'ni',
        },
        {
          label: tx('收拾东西，离府回南', 'Pack your things and go home south'),
          result: tx('你拿着老太太赏的银子，托人写了一张赎身的文书。', 'With the silver Grandmother Jia gave you, you have a paper of freedom drawn up.'),
          effects: { ren: 4 },
          flag: 'nan',
        },
      ],
    },
  ],
  endings: [
    {
      id: 'xunzhu',
      title: tx('殉主', 'Faithful unto death'),
      source: tx('程高本', 'Full 120 chapters'),
      basis: tx('第一百一十一回「鸳鸯女殉主登太虚」', 'Chapter 111'),
      hint: tx('每回选标着「原作」的。', 'Always choose “As in the novel”.'),
      text: tx('第二日一早，琥珀发现你吊在老太太的套间里。众人都说你是个有志气的，老爷亲自来上了三炷香，叫拿出银子来好生发送，与老太太一同出殡。太虚幻境里，可卿把你引进了痴情司。', 'In the morning they find that you have followed your mistress. All praise your spirit. The master himself lights three sticks of incense, and has you buried with honours beside her. In the Land of Illusion, Keqing leads you to the Hall of Love’s Folly.'),
      verse: tx('誓绝鸳鸯偶，一缕随主归。', 'She swore never to be a bride, and one lock of hair went home with her mistress.'),
    },
    {
      id: 'zhanfa',
      title: tx('剪发为尼', 'The cut hair'),
      source: tx('架空', 'What if'),
      basis: tx('刚烈到底、剃发出家时可得', 'For firm resolve to the end, and becoming a nun'),
      hint: tx('每回选标着「原作」的，只是「鸳鸯殉主」选「剃了头，去庵里出家」。', 'Always choose “As in the novel”, except: at “Yuanyang’s choice” choose “Shave your head and become a nun”.'),
      text: tx('你在城外一座小庵里落了发。大老爷派人来闹过一回，你隔着门说：「我早就不是这世上的人了。」从此每年老太太的忌日，你都在佛前点一盏灯。', 'You take your vows at a small convent outside the city. Jia She sends men to make trouble. Through the door you say, “I left this world long ago.” Every year, on the day Grandmother Jia died, you light a lamp before the Buddha.'),
      verse: tx('一把剪刀断尘缘，青灯长伴老祖宗。', 'One pair of scissors cut the ties of dust; a green lamp keeps the old lady company.'),
    },
    {
      id: 'huinan',
      title: tx('回南', 'Home to the south'),
      source: tx('架空', 'What if'),
      basis: tx('赎身离府、回南时可得', 'For buying your freedom and going home'),
      hint: tx('每回选标着「原作」的，只是「鸳鸯殉主」选「收拾东西，离府回南」。', 'Always choose “As in the novel”, except: at “Yuanyang’s choice” choose “Pack your things and go home south”.'),
      text: tx('平儿和袭人替你凑了盘缠。你回了金陵老家，自梳了头，一个人过日子，替人做针线、管账。巷子里的孩子都知道，鸳鸯姑姑的话最作数。', 'Ping’er and Xiren put money together for the journey. Back in Jinling you put up your own hair, live alone, and earn your keep by sewing and keeping accounts. Every child in the lane knows: what Auntie Yuanyang says, counts.'),
      verse: tx('不作鸳鸯不作妾，一身清白下江南。', 'No man’s bride and no man’s concubine, she went south with a spotless name.'),
    },
    {
      id: 'shoufang',
      title: tx('落入虎口', 'In the tiger’s mouth'),
      source: tx('架空', 'What if'),
      basis: tx('一再退让、不肯抗争时', 'For giving way again and again'),
      hint: tx('每回选标着「原作」的，只是「嫂子来劝」选「叫平儿袭人替你出主意」，「鸳鸯女誓绝鸳鸯偶」选「忍了，认命」。', 'Always choose “As in the novel”, except: at “Your sister-in-law’s visit” choose “Ask Ping’er and Xiren for advice”; at “The oath” choose “Bear it and accept your fate”.'),
      text: tx('老太太一闭眼，大老爷那边就派人来领你了。你没有铰头发，也没有寻死。进了那个院子，你再没出过门。有人说在后院见过你，眼睛直直的，什么话也不说。', 'As soon as Grandmother Jia closes her eyes, Jia She sends for you. You didn’t cut your hair, and you didn’t fight. Once inside his court you never leave it. Some say they saw you in the back yard, staring straight ahead and saying nothing.'),
      verse: tx('一念退时千般苦，金鸳鸯折在冷巢。', 'One step back brought a thousand sorrows; the golden bird lies broken in a cold nest.'),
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
