import { tx } from '../../../shared/i18n';
import { has } from '../engine';
import type { CharacterDef } from '../types';

export const liwan: CharacterDef = {
  id: 'liwan',
  name: tx('李纨', 'Li Wan'),
  epithet: tx('稻香老农', 'The Old Farmer of Sweet Rice'),
  mechanic: tx('到头谁似一盆兰', 'One pot of orchids at the end'),
  howTo:
    tx('你是贾珠的遗孀，青春丧偶，守着儿子贾兰过日子。人都说大奶奶是尊菩萨，槁木死灰一般，什么也不管。八回里每一回三种做法：只顾教子，替自己攒下些什么，还是陪着姑娘们热闹一回。', 'You are Jia Zhu’s young widow and live for your son Jia Lan. People call you a saint, quiet as cold ash, who meddles in nothing. In eight parts you choose each time: think only of your son, save something for yourself, or enjoy life with the girls.'),
  stats: [
    { key: 'jiao', label: tx('教子', 'Teaching'), max: 100 },
    { key: 'xin', label: tx('心气', 'Spirit'), max: 100 },
    { key: 'qian', label: tx('积蓄', 'Savings'), max: 100 },
  ],
  initial: { jiao: 30, xin: 20, qian: 20 },
  whisper: (run) => (run.stats.xin <= 10 ? tx('素云替你梳头，说奶奶今年才二十几岁，鬓边倒有了一根白的。', 'As Suyun combs your hair she says you are only in your twenties, and already there is a white one.') : null),
  events: [
    {
      id: 'shoujie',
      title: tx('守节教子', 'A widow and her son'),
      chapter: tx('第四回', 'Chapter 4'),
      text: tx('贾珠去后，你才二十出头。父亲李守中原只叫你读些《女四书》《列女传》，认得几个字罢了。如今你带着兰儿住在府里，居家处膏粱锦绣之中。', 'You were barely twenty when Jia Zhu died. Your father had you read only a few books on virtue, just enough to know your letters. Now you live with Lan in this house, amid silk and fine food.'),
      options: [
        {
          label: tx('只知侍亲养子，陪小姑们针线诵读', 'Serve your elders, raise your son, and sew'),
          canon: true,
          result: tx('府里上下都说大奶奶贤惠，从不多一句话。你夜里看着兰儿写字，一盏灯点到三更。', 'Everyone calls you virtuous; you never say a word too many. At night you watch Lan write, and the lamp burns until midnight.'),
          effects: { jiao: 8 },
        },
        {
          label: tx('把自己的月钱存一半起来', 'Save half of your allowance'),
          result: tx('你叫素云每月悄悄存下一包银子，锁在箱底。', 'Each month Suyun quietly puts away a packet of silver at the bottom of your trunk.'),
          effects: { qian: 8 },
        },
        {
          label: tx('翻出旧日读过的诗来看', 'Take out the poems you used to read'),
          result: tx('你在灯下看了几页，又合上了。到底是喜欢的。', 'You read a few pages by the lamp and close the book. You do still love them.'),
          effects: { xin: 6 },
        },
      ],
    },
    {
      id: 'daoxiang',
      title: tx('分住稻香村', 'Moving to Sweet Rice Village'),
      chapter: tx('第二十三回', 'Chapter 23'),
      text: tx('元妃命姐妹们和宝玉搬进大观园。你分得了稻香村：几间茅屋，一带黄泥矮墙，墙外是桑榆槿柘，篱下有几畦菜花。', 'The Imperial Consort lets the girls and Baoyu move into the garden. You get Sweet Rice Village: a few thatched rooms, a low mud wall, mulberries outside, and vegetable beds by the fence.'),
      options: [
        {
          label: tx('安然住下，倒合了心意', 'Settle in; it suits you'),
          canon: true,
          result: tx('你在窗下种了几棵杏花，兰儿在篱笆外背书。日子清清静静的。', 'You plant apricot trees by the window, and Lan recites beyond the fence. The days are clear and quiet.'),
          effects: { jiao: 4, xin: 2 },
        },
        {
          label: tx('把菜畦辟出来，种些瓜菜', 'Dig the beds and grow vegetables'),
          result: tx('秋天收了几担瓜菜，卖给厨房，又攒下几两银子。', 'In autumn you sell a few loads to the kitchen and save some more silver.'),
          effects: { qian: 6 },
        },
        {
          label: tx('常请姐妹们来坐坐', 'Often ask the girls to visit'),
          result: tx('稻香村里第一次热闹起来，你泡的茶虽不讲究，大家都爱来。', 'For the first time it is lively here. Your tea is nothing special, but they all love to come.'),
          effects: { xin: 6 },
        },
      ],
    },
    {
      id: 'lanshe',
      title: tx('兰儿射鹿', 'Lan and the deer'),
      chapter: tx('第二十六回', 'Chapter 26'),
      text: tx('兰儿拿着一张小弓，追着两只小鹿从山坡上跑下来，说是闲着没事，演习演习骑射。', 'Lan comes running down the slope with a little bow, chasing two young deer. He had nothing to do, he says, so he is practising.'),
      options: [
        {
          label: tx('叫他回去念书，不许贪顽', 'Send him back to his books'),
          canon: true,
          result: tx('兰儿垂着头回去了。你在窗外站着，听见他背书的声音又响起来，才放了心。', 'He goes with his head down. You stand outside the window until you hear him recite again, and are at ease.'),
          effects: { jiao: 6 },
        },
        {
          label: tx('由着他练，请个教头来', 'Let him practise, and hire a teacher'),
          result: tx('兰儿的弓越拉越满，书却放下了一些。', 'He draws his bow further every day, and his books are left lying a little.'),
          effects: { jiao: -2, xin: 2 },
        },
        {
          label: tx('陪他一起看那两只鹿', 'Watch the deer with him'),
          result: tx('你们母子蹲在草里看了半日，兰儿说你笑起来很好看。', 'You sit in the grass together for a long time. Lan says you look nice when you smile.'),
          effects: { xin: 6 },
        },
      ],
    },
    {
      id: 'shezhang',
      title: tx('自荐掌坛', 'Chair of the poetry club'),
      chapter: tx('第三十七回', 'Chapter 37'),
      text: tx('探春发了花笺，要起诗社。众人到了秋爽斋，你笑着进来，说起诗社也该算你一个。', 'Tanchun has sent out invitations to start a poetry club. You walk in smiling and say they must count you in.'),
      options: [
        {
          label: tx('自荐掌坛，号「稻香老农」', 'Offer to be chair, as “Old Farmer”'),
          canon: true,
          result: tx('「我是不会作诗的，瞎乱些什么，因而也忘了，就没有说得。」话虽如此，评诗时你却最公道，众人都服。', 'You say you can’t write poems yourself. But as a judge you are the fairest, and all accept your word.'),
          effects: { xin: 8 },
        },
        {
          label: tx('推说要照看兰儿，只出份子', 'Plead your son, and only pay your share'),
          result: tx('你出了一份银子，诗社的事一概不问。', 'You give some silver and ask nothing more about the club.'),
          effects: { jiao: 4, qian: -3 },
        },
        {
          label: tx('只当个看热闹的', 'Just come and watch the fun'),
          result: tx('她们作诗，你在一旁剥着莲子听，时不时笑一声。', 'They write, you sit shelling lotus seeds and laugh now and then.'),
          effects: { xin: 3 },
        },
      ],
    },
    {
      id: 'yaoqian',
      title: tx('诗社要钱', 'Money for the club'),
      chapter: tx('第四十五回', 'Chapter 45'),
      text: tx('诗社没了经费，你带着姑娘们去找凤姐，请她做个「监社御史」。凤姐一笑，掰着指头替你算起账来：你一个月十两银子，比别人多一倍，年下还有园子里的地租。', 'The club has no money, so you and the girls ask Xifeng to be its “inspector”. She laughs and counts up your income on her fingers: ten taels a month, twice what others get, plus rent from the garden.'),
      options: [
        {
          label: tx('笑骂她泼皮破落户，到底讨了五十两', 'Call her a rascal, and get fifty taels'),
          canon: true,
          result: tx('「你们听听，我说了一句，他就疯了。」凤姐笑着应了，次日就叫人送了五十两来。', '“Listen to her! I say one thing and she goes mad.” Xifeng laughs and agrees, and next day sends fifty taels.'),
          effects: { xin: 4, qian: 2 },
        },
        {
          label: tx('红了脸，自己掏钱补上', 'Blush, and pay it yourself'),
          result: tx('你从箱底拿出一包银子。素云心疼，你说：「她们高兴就好。」', 'You take a packet of silver from your trunk. Suyun is sorry to see it go. “As long as they’re happy,” you say.'),
          effects: { xin: 4, qian: -8 },
        },
        {
          label: tx('说诗社从简，不必花钱', 'Say the club can do without money'),
          result: tx('凤姐笑说大奶奶是个会过日子的。姑娘们有些扫兴。', 'Xifeng laughs that you know how to save. The girls are a little let down.'),
          effects: { qian: 4, xin: -3 },
        },
      ],
    },
    {
      id: 'lijia',
      title: tx('协同理家', 'Sharing the household'),
      chapter: tx('第五十五至五十六回', 'Chapters 55–56'),
      text: tx('凤姐小月，太太叫你同探春一处理家。下人们都说：大奶奶是个佛爷，三姑娘年轻，正好糊弄。', 'Xifeng is ill, and Lady Wang has you and Tanchun run the house. The servants say you are a saint and Tanchun is young: easy to fool.'),
      options: [
        {
          label: tx('处处随着三姑娘，只做个和事的', 'Follow Tanchun, and keep the peace'),
          canon: true,
          result: tx('探春兴利除弊，你在一旁帮着说话。事情办得妥当，功劳都是三姑娘的。', 'Tanchun brings in reforms, and you speak up for her. All goes well, and the credit is hers.'),
          effects: { xin: 2 },
        },
        {
          label: tx('趁机把稻香村的地租也包出去', 'Lease out Sweet Rice Village’s land too'),
          result: tx('园子包出去，稻香村那一块分到你名下的进项最多。', 'The garden is leased out, and the biggest share under your name comes from your own plot.'),
          effects: { qian: 8 },
        },
        {
          label: tx('借这差事，替兰儿在外头谋个先生', 'Use the post to find Lan a teacher'),
          result: tx('你托人请了一位老举人来教兰儿，束脩是从公中出的。', 'You find an old scholar to teach Lan, paid from the common purse.'),
          effects: { jiao: 8 },
        },
      ],
    },
    {
      id: 'chaojia',
      title: tx('抄家', 'The raid'),
      chapter: tx('第一百零五至一百零六回', 'Chapters 105–106'),
      text: tx('锦衣府抄了宁府，荣府这边也封了大房的东西。老太太把自己的体己拿出来分给众人，凤姐那边什么也不剩了。你这里倒没人来查。', 'The Embroidered Guard has raided the Ning mansion and sealed part of yours. Grandmother Jia shares out her own savings. Xifeng has nothing left. Nobody has searched your rooms.'),
      options: [
        {
          label: tx('照旧过日子，一文也不多拿', 'Live as before, and take not a coin more'),
          canon: true,
          result: tx('老太太分给你的银子，你原样收着，叫兰儿多读几页书。', 'You keep what Grandmother Jia gave you as it is, and have Lan read a few more books.'),
          effects: { jiao: 4 },
        },
        {
          label: tx('把积蓄拿出来，帮凤姐周转', 'Give your savings to help Xifeng'),
          result: tx('你把箱底那几包银子都给了平儿。凤姐病中拉着你的手，半日说不出话。', 'You hand Ping’er all your packets of silver. Xifeng, ill in bed, holds your hand and can’t speak.'),
          effects: { qian: -12, xin: 6 },
          flag: 'zhou',
        },
        {
          label: tx('把积蓄藏得更深些', 'Hide your savings deeper'),
          result: tx('你叫素云把银子缝进被褥里。夜里你睡不着，听着外头的哭声。', 'You have Suyun sew the silver into the quilts. At night you lie awake and listen to the weeping outside.'),
          effects: { qian: 6, xin: -4 },
        },
      ],
    },
    {
      id: 'chang',
      title: tx('兰儿下场', 'Lan’s examination'),
      chapter: tx('第一百一十九回', 'Chapter 119'),
      text: tx('乡试的日子到了。宝玉要下场，兰儿也要跟着去。府里的人都说，这一科若中了，贾府还有指望。', 'The day of the examination has come. Baoyu is to go, and Lan wants to go too. If they pass, people say, there is still hope for the Jias.'),
      options: [
        {
          label: tx('送兰儿下场，跟着他宝二叔', 'Send Lan, along with his uncle Baoyu'),
          canon: true,
          result: tx('你替他整了整衣襟，叮嘱他好生答卷。他回头看了你一眼，跟着宝玉走了。', 'You straighten his collar and tell him to write with care. He looks back at you once, and follows Baoyu.'),
          effects: { jiao: 6 },
        },
        {
          label: tx('留他在家，守着这个家', 'Keep him home to mind the house'),
          result: tx('兰儿没去。宝玉一个人走了，再没回来。', 'Lan does not go. Baoyu leaves alone, and never returns.'),
          effects: { xin: 4 },
          flag: 'liu',
        },
        {
          label: tx('叫他去投军，走另一条路', 'Send him to the army instead'),
          result: tx('兰儿换了戎装，给你磕了三个头，跟着一位老将军去了边上。', 'In a soldier’s dress Lan bows to you three times, then follows an old general to the border.'),
          effects: { jiao: 2 },
          flag: 'jun',
        },
      ],
    },
  ],
  endings: [
    {
      id: 'zigui',
      title: tx('母以子贵', 'Honoured through her son'),
      source: tx('程高本', 'Full 120 chapters'),
      basis: tx('第一百一十九回', 'Chapter 119'),
      hint: tx('每回选标着「原作」的。', 'Always choose “As in the novel”.'),
      text: tx('兰儿中了第一百三十名举人。报喜的人进门时，你正在稻香村里补一件旧衣裳。府里败了一大半，你这一房却熬出了头。人都说大奶奶好福气，你只说：「兰儿是他爹爹的儿子。」', 'Lan passes in one hundred and thirtieth place. When the news comes you are mending an old dress. Half the house has fallen, but your branch has come through. People say you are blessed. You say only, “Lan is his father’s son.”'),
      verse: tx('镜里恩情，更那堪梦里功名。', 'Love was a face in the mirror; honour, a dream within a dream.'),
    },
    {
      id: 'xiaotan',
      title: tx('枉作笑谈', 'A joke for others'),
      source: tx('判词·脂批', 'Prophecy and notes'),
      basis: tx('据判词「如冰水好空相妒，枉与他人作笑谈」与《晚韶华》推测', 'A guess from her prophecy verse and song'),
      hint: tx('每回选标着「原作」的，只是「协同理家」选「趁机把稻香村的地租也包出去」，「抄家」选「把积蓄藏得更深些」。', 'Always choose “As in the novel”, except: at “Sharing the household” choose “Lease out Sweet Rice Village’s land too”; at “The raid” choose “Hide your savings deeper”.'),
      text: tx('兰儿做了官，你戴上了珠冠，披上了凤袄。可那几年攒下的银子，一分也没舍得拿出来救亲戚；巧姐被人卖了，你也没有过问。凤冠戴上不到一年，你便病倒了，人都说大奶奶熬了一辈子，到头来不过是一场笑谈。', 'Lan becomes an official, and you wear the pearl crown and phoenix robe. But you never spent a coin of your savings on your kin, and when Qiaojie was sold you asked no questions. Within a year of the crown you fall ill. People say you endured all your life, and it came to a joke.'),
      verse: tx('气昂昂头戴簪缨，也只是虚名儿与后人钦敬。', 'Crown and tassel, held so proudly: an empty name for others to admire.'),
    },
    {
      id: 'daoxiang',
      title: tx('稻香春深', 'Deep spring in Sweet Rice'),
      source: tx('架空', 'What if'),
      basis: tx('留兰儿在家、不去赶考时可得', 'For keeping Lan home from the examination'),
      hint: tx('每回选标着「原作」的，只是「兰儿下场」选「留他在家，守着这个家」。', 'Always choose “As in the novel”, except: at “Lan’s examination” choose “Keep him home to mind the house”.'),
      text: tx('兰儿没去赶考，留在家里种地读书。你把稻香村的篱笆修了修，又把当年诗社的诗稿抄了一遍。有一年杏花开的时候，你忽然提笔，自己也作了一首。', 'Lan stays, farms and reads. You mend the fence and copy out all the poems of the old club. One year, when the apricots bloom, you suddenly pick up the brush and write one of your own.'),
      verse: tx('一畦春韭绿，十里稻花香。', 'A field of spring leeks is green; for ten miles the rice flowers smell sweet.'),
    },
    {
      id: 'jianglan',
      title: tx('将门兰芽', 'An orchid among soldiers'),
      source: tx('架空', 'What if'),
      basis: tx('送兰儿投军时可得', 'For sending Lan to the army'),
      hint: tx('每回选标着「原作」的，只是「兰儿下场」选「叫他去投军，走另一条路」。', 'Always choose “As in the novel”, except: at “Lan’s examination” choose “Send him to the army instead”.'),
      text: tx('兰儿在边上立了功，做了游击将军。他来信说，那年在大观园里追的两只小鹿，他一直记得。你把信看了一遍又一遍，又叫人把那张小弓挂在了堂屋里。', 'Lan wins honours on the border and becomes a commander. He writes that he has never forgotten the two deer in the garden. You read the letter again and again, and hang the little bow in the hall.'),
      verse: tx('莫笑当年射鹿儿，如今马上作男儿。', 'Don’t laugh at the boy who chased the deer; today he rides to war.'),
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
