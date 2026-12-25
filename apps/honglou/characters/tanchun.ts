import { tx } from '../../../shared/i18n';
import { has } from '../engine';
import type { CharacterDef } from '../types';

export const tanchun: CharacterDef = {
  id: 'tanchun',
  name: tx('贾探春', 'Jia Tanchun'),
  epithet: tx('兴利除弊', 'Reform and thrift'),
  mechanic: tx('才自精明志自高', 'Gifted, clear, and proud of heart'),
  howTo:
    tx('你是贾府的三姑娘，庶出，却比谁都有主意。凤姐病了，太太叫你理家。七回里每一回三种做法：兴利，除弊，还是给人留情面。', 'You are the third young lady of the Jias, a concubine’s daughter with more sense than anyone. Xifeng is ill, and you are to run the house. In seven parts you choose each time: bring in money, root out waste, or spare people’s feelings.'),
  stats: [
    { key: 'shou', label: tx('收益', 'Income'), max: 100 },
    { key: 'xin', label: tx('人心', 'Goodwill'), max: 100, bad: 'low' },
    { key: 'xinren', label: tx('信任', 'Trust'), max: 100, bad: 'low' },
  ],
  initial: { shou: 5, xin: 50, xinren: 45 },
  whisper: (run) => {
    if (run.stats.xin <= 25) return tx('侍书悄悄回道：「姑娘，园子里的婆子们背地里说姑娘刻薄呢。」', 'Shishu murmurs, “Miss, the women in the garden call you harsh behind your back.”');
    if (run.stats.xinren <= 25) return tx('王夫人那边的人，近来见了你都只是淡淡的。', 'Lately Lady Wang’s people have been cool towards you.');
    return null;
  },
  events: [
    {
      id: 'shishe',
      title: tx('秋爽斋偶结海棠社', 'Founding the Crab-apple Club'),
      chapter: tx('第三十七回', 'Chapter 37'),
      text: tx('你病了几日，好了便想着一件事：园子里这些姐妹，何不起个诗社？你提笔给宝玉写了一个花笺，邀众人来秋爽斋商议。', 'You have been ill for some days, and now you have an idea: with so many girls in the garden, why not a poetry club? You write to Baoyu and invite everyone to your rooms.'),
      options: [
        {
          label: tx('自任社主，定下规矩', 'Lead it yourself and set the rules'),
          canon: true,
          result: tx('你立了社规，排了日子，又请李纨做社长。姐妹们都说三妹妹办事爽利。', 'You make rules, fix the dates and ask Li Wan to be chair. The girls say you get things done.'),
          effects: { xin: 6 },
        },
        {
          label: tx('先禀明太太，再起社', 'Ask Lady Wang first'),
          result: tx('太太听了，说姑娘们有正经消遣是好事，还叫人送了果子来。', 'She says a proper pastime is good for girls, and even sends fruit.'),
          effects: { xinren: 6 },
        },
        {
          label: tx('请宝钗出主意', 'Ask Baochai for ideas'),
          result: tx('宝钗替你们想了题目，又备了东道。诗社一开，就有模有样。', 'Baochai thinks up themes and helps with the food. From the first day the club is a success.'),
          effects: { xin: 3, xinren: 3 },
        },
      ],
    },
    {
      id: 'lijia',
      title: tx('辱亲女愚妾争闲气', 'A quarrel over twenty taels'),
      chapter: tx('第五十五回', 'Chapter 55'),
      text: tx('凤姐小产了，太太叫你和李纨暂管家务。头一件事，便是你舅舅赵国基死了，该赏多少银子。吴新登家的站在下面，等着看你的笑话。', 'Xifeng has miscarried, and you and Li Wan run the house. The first case: your uncle Zhao Guoji has died. How much should the family be given? The steward’s wife stands there, waiting for you to fail.'),
      options: [
        {
          label: tx('查旧例，只赏二十两', 'Check the rules, and give only twenty taels'),
          canon: true,
          result: tx('赵姨娘来哭闹：「你舅舅死了，你多给二三十两银子，难道太太就不依你？」你红了眼圈，到底照例办了。', 'Concubine Zhao comes weeping: “Your own uncle! Would twenty or thirty more hurt?” Your eyes redden, but you keep to the rule.'),
          effects: { xinren: 8, xin: 3 },
        },
        {
          label: tx('念着生母，多赏些', 'Give more, for your mother’s sake'),
          result: tx('赵姨娘满意了，可府里的人都说：到底是姨娘养的，偏着自己人。', 'Concubine Zhao is pleased, but everyone says a concubine’s child favours her own.'),
          effects: { xinren: -6, xin: -3 },
        },
        {
          label: tx('叫吴新登家的先把旧账拿来', 'First have the old accounts brought'),
          result: tx('你一页页翻了，一边翻一边问，吴新登家的出了一头汗。从此再没人敢糊弄你。', 'You turn page after page and ask question after question, and the woman begins to sweat. Nobody tries to fool you again.'),
          effects: { xinren: 4, xin: 2 },
        },
      ],
    },
    {
      id: 'xingli',
      title: tx('敏探春兴利除宿弊', 'Tanchun’s reforms'),
      chapter: tx('第五十六回', 'Chapter 56'),
      text: tx('你去赖大家的花园逛了一回，见他们园子里的花草竹木都包给了人，一年竟有二百两的出息。回来看大观园，这么大的地方，白白荒着。', 'You visited the steward’s garden. Every flower and bamboo there is leased out, and it earns two hundred taels a year. Your own garden is far larger, and lies there earning nothing.'),
      options: [
        {
          label: tx('把各处都包出去，越多越好', 'Lease out every part, the more the better'),
          result: tx('你算了一笔账，说给李纨和宝钗听。宝钗笑你「真真是个利害人」。', 'You work out the sums for Li Wan and Baochai. Baochai laughs that you are truly formidable.'),
          effects: { shou: 5, xin: -2 },
        },
        {
          label: tx('先挑两三处试一试', 'Try two or three places first'),
          result: tx('你不急着全包出去，先叫几个老成的婆子试着做。', 'You don’t rush. A few reliable women are to try it first.'),
          effects: { xin: 3 },
        },
        {
          label: tx('让宝钗想个周全法子', 'Ask Baochai for a plan that suits all'),
          canon: true,
          result: tx('宝钗说，包出去的人得了利，也该分些给园里不得差事的婆子。众人都说好。', 'Baochai says those who earn should share a little with the women who got no plot. Everyone agrees.'),
          effects: { xin: 5, xinren: 2 },
        },
      ],
    },
    {
      id: 'molifen',
      title: tx('茉莉粉替去蔷薇硝', 'The wrong powder'),
      chapter: tx('第六十回', 'Chapter 60'),
      text: tx('赵姨娘听说芳官拿茉莉粉充蔷薇硝哄了贾环，气冲冲地跑到怡红院，照着芳官脸上就是两个耳刮子。一群小戏子扑上来，把她围在当中。', 'Concubine Zhao has heard that Fangguan fooled Jia Huan with ordinary face powder. She storms in and slaps Fangguan twice. The little actresses throw themselves on her and surround her.'),
      options: [
        {
          label: tx('把赵姨娘请回去，好好说一番', 'Lead her away and talk to her calmly'),
          canon: true,
          result: tx('「那些小丫头子们原是些顽意儿，喜欢呢，和他说说笑笑；不喜欢便可以不理他。」赵姨娘闭了口，众人心里都服你。', '“Those girls are like toys: laugh with them if you like, or leave them be.” Concubine Zhao falls silent, and all respect you for it.'),
          effects: { xin: 6, xinren: 2 },
        },
        {
          label: tx('护着姨娘，责罚芳官', 'Take her side and punish Fangguan'),
          result: tx('你罚了芳官，赵姨娘得意洋洋地走了。可园子里的丫头们，看你的眼神都变了。', 'Fangguan is punished, and Concubine Zhao leaves in triumph. But the maids in the garden look at you differently.'),
          effects: { xin: -6, xinren: -2 },
        },
        {
          label: tx('躲开不管', 'Keep out of it'),
          result: tx('尤氏、李纨来劝开了。你在秋爽斋里坐着，心里堵得慌。', 'Lady You and Li Wan break it up. You sit in your room with a heavy heart.'),
          effects: { xin: -2 },
        },
      ],
    },
    {
      id: 'chaojian',
      title: tx('抄检大观园', 'Raid on the garden'),
      chapter: tx('第七十四回', 'Chapter 74'),
      text: tx('凤姐带着王善保家的抄到秋爽斋，你命众丫头秉烛开门而待。王善保家的仗着是邢夫人的陪房，竟伸手来拉你的衣襟。', 'Xifeng and Wang Shanbao’s wife come to search your rooms. You have your maids wait with candles lit and the door open. Wang Shanbao’s wife dares to tug at your clothes.'),
      options: [
        {
          label: tx('抬手就是一记耳光', 'Slap her across the face'),
          canon: true,
          result: tx('「你是什么东西，敢来拉扯我的衣裳！」满屋子鸦雀无声。你又说：「可知这样大族人家，若从外头杀来，一时是杀不死的……必须先从家里自杀自灭起来，才能一败涂地！」', '“Who are you to pull at my clothes!” The room is dead silent. Then you say, “A great house can’t be killed at once from outside. It must first destroy itself from within, and then it falls.”'),
          effects: { xin: 10, xinren: -4 },
        },
        {
          label: tx('由她们翻，一言不发', 'Let them search, and say nothing'),
          result: tx('她们把你的箱笼翻了一遍，什么也没找到。你坐在灯下，脸色冷得像冰。', 'They go through all your trunks and find nothing. You sit by the lamp, your face as cold as ice.'),
          effects: { xinren: 3, xin: -3 },
        },
        {
          label: tx('只许搜我，不许搜我的丫头', '“Search me, but not my maids”'),
          result: tx('「我的东西倒许你们搜阅，要想搜我的丫头，这却不能。」凤姐陪着笑，草草收了场。', '“My things you may look at. My maids’ you may not.” Xifeng smiles nervously and brings it to a quick end.'),
          effects: { xin: 6 },
        },
      ],
    },
    {
      id: 'zhuangyuan',
      title: tx('园中账目', 'The garden’s accounts'),
      chapter: tx('第五十六至七十五回', 'Chapters 56–75'),
      text: tx('包出去的地方年底要交账了。有婆子来说，承包的那几家不肯分利给旁人，园子里吵成一团。太太也问：这一年究竟省下多少银子？', 'The year’s accounts are due. Some of the women with leases won’t share their profit, and the garden is full of quarrels. Lady Wang wants to know how much was saved.'),
      options: [
        {
          label: tx('亲自查账，按约分利', 'Check the books, and share as agreed'),
          result: tx('你把账一笔笔对清，该分的分了，该罚的罚了。太太看了账本，点了点头。', 'You go through every item, pay what is due and fine who deserves it. Lady Wang looks at the books and nods.'),
          effects: { xinren: 6, xin: 3 },
        },
        {
          label: tx('多收些，好给太太交差', 'Collect more, to please Lady Wang'),
          result: tx('你叫承包的多交了一成。银子好看了，人心却散了些。', 'You have the leaseholders pay a tenth more. The sum looks good, but people turn away from you.'),
          effects: { shou: 8, xin: -6 },
        },
        {
          label: tx('少收些，让婆子们过个好年', 'Collect less, for a good New Year'),
          result: tx('婆子们念你的好，太太却说你心太软。', 'The women are grateful, but Lady Wang says you are too soft.'),
          effects: { xin: 6, xinren: -3 },
        },
      ],
    },
    {
      id: 'yuanjia',
      title: tx('远嫁之议', 'A marriage far away'),
      chapter: tx('第一百回', 'Chapter 100'),
      text: tx('老爷从外头来信，说海疆有一位镇守的官员，想为儿子求娶你。你听了，在窗下坐了很久，窗外的风筝线断了，一只凤凰风筝飘远了。', 'Your father writes that an official on the coast asks for you as his son’s wife. You sit at the window for a long time. Outside a kite string snaps, and a phoenix kite drifts away.'),
      options: [
        {
          label: tx('应下这门亲事', 'Accept the marriage'),
          canon: true,
          result: tx('「我若是个男人，可以出得去，我必早走了，立一番事业。」如今，也算出去了。', '“If I were a man and free to go, I’d have left long ago and done something great.” Now, in a way, you are going.'),
          flag: 'yuanjia',
        },
        {
          label: tx('求老太太把你留在家里', 'Ask Grandmother Jia to keep you here'),
          result: tx('你跪在老太太跟前，说家里正是用人的时候。', 'You kneel and say that this is when the family needs you.'),
          flag: 'stay',
        },
        {
          label: tx('自请远嫁，要去看看外头的天地', 'Ask to go, and see the wide world'),
          result: tx('你亲自去回了老爷：「这门亲事，女儿愿意。」', 'You go to your father yourself. “I want this marriage, Father.”'),
          flag: 'zi',
        },
      ],
    },
  ],
  endings: [
    {
      id: 'huijing',
      title: tx('远嫁海疆', 'Married to the coast'),
      source: tx('程高本', 'Full 120 chapters'),
      basis: tx('第一百、一百一十九回', 'Chapters 100, 119'),
      hint: tx('每回选标着「原作」的，没标的选第一项。', 'Always choose “As in the novel” (if none is marked, the first option).'),
      text: tx('你嫁给了海疆官员之子。几年后随夫回京省亲，丰采更胜往时。贾府已大不如前，你看着旧园子，只觉恍如隔世，住了几日，又回海疆去了。', 'You marry the official’s son. Years later you visit the capital with your husband, more splendid than ever. The Jias are not what they were. In the old garden it all seems another life. You stay a few days, then go back to the sea.'),
      verse: tx('才自精明志自高，生于末世运偏消。', 'Gifted, clear and proud of heart, but born too late, when luck had turned.'),
    },
    {
      id: 'qingming',
      title: tx('清明涕送', 'Tears by the river'),
      source: tx('判词·脂批', 'Prophecy and notes'),
      basis: tx('据判词「清明涕送江边望，千里东风一梦遥」推测', 'A guess from her prophecy verse'),
      hint: tx('每回选标着「原作」的，没标的选第一项，只是「辱亲女愚妾争闲气」选「念着生母，多赏些」。', 'Always choose “As in the novel” (if none is marked, the first option), except: at “A quarrel over twenty taels” choose “Give more, for your mother’s sake”.'),
      text: tx('清明时节，你在江边上了船，一家人站在岸上哭着送你。船走远了，故乡也远了。此后千里迢迢，你再没回来过。', 'In early spring, at the festival of the dead, you board a ship. The family stands weeping on the bank. The ship goes further, and home with it. You never return.'),
      verse: tx('清明涕送江边望，千里东风一梦遥。', 'Tears at the river in early spring; a thousand miles of east wind, a distant dream.'),
    },
    {
      id: 'dangjia',
      title: tx('当家三姑娘', 'Mistress at home'),
      source: tx('架空', 'What if'),
      basis: tx('留在家中，收益、人心、信任俱足时可得', 'For staying home with income, goodwill and trust'),
      hint: tx('每回选标着「原作」的，没标的选第一项，只是「敏探春兴利除宿弊」选「把各处都包出去，越多越好」，「远嫁之议」选「求老太太把你留在家里」。', 'Always choose “As in the novel” (if none is marked, the first option), except: at “Tanchun’s reforms” choose “Lease out every part, the more the better”; at “A marriage far away” choose “Ask Grandmother Jia to keep you here”.'),
      text: tx('老太太把对牌交到你手里。你把园子的法子推到了整个府里，裁冗员，清旧账，贾府竟一年年缓了过来。赵姨娘逢人便说：这是我养的女儿。', 'Grandmother Jia puts the household seals in your hand. You extend the garden’s rules to the whole house, cut idle posts and clear old debts, and year by year the Jias recover. Concubine Zhao tells everyone: that’s my daughter.'),
      verse: tx('一支对牌定乾坤，末世偏生补天人。', 'One seal sets the world to rights; a falling age finds one to mend its sky.'),
    },
    {
      id: 'wangfei',
      title: tx('海疆王妃', 'Lady of the coast'),
      source: tx('架空', 'What if'),
      basis: tx('自请远嫁、收益有成时可得', 'For asking to go, with reforms that worked'),
      hint: tx('每回选标着「原作」的，没标的选第一项，只是「敏探春兴利除宿弊」选「把各处都包出去，越多越好」，「远嫁之议」选「自请远嫁，要去看看外头的天地」。', 'Always choose “As in the novel” (if none is marked, the first option), except: at “Tanchun’s reforms” choose “Lease out every part, the more the better”; at “A marriage far away” choose “Ask to go, and see the wide world”.'),
      text: tx('你嫁到海疆，那边的人说你是从京里来的才女。你把在园子里学到的法子用在了海边的盐场和渔村，几年下来，一方百姓都念你的好。', 'You go to the coast, where they call you the scholar from the capital. What you learned in the garden you now use for salt works and fishing villages. After some years the people there bless your name.'),
      verse: tx('一帆风雨三千里，海上偏开稻香村。', 'Three thousand miles of wind and rain, and by the sea a new garden blooms.'),
    },
    {
      id: 'yibai',
      title: tx('一败涂地', 'Utter ruin'),
      source: tx('架空', 'What if'),
      basis: tx('人心与信任双双失尽时', 'For losing both goodwill and trust'),
      hint: tx('每回选标着「原作」的，没标的选第一项，只是「辱亲女愚妾争闲气」选「念着生母，多赏些」，「敏探春兴利除宿弊」选「把各处都包出去，越多越好」，「茉莉粉替去蔷薇硝」选「护着姨娘，责罚芳官」，「园中账目」选「多收些，好给太太交差」。', 'Always choose “As in the novel” (if none is marked, the first option), except: at “A quarrel over twenty taels” choose “Give more, for your mother’s sake”; at “Tanchun’s reforms” choose “Lease out every part, the more the better”; at “The wrong powder” choose “Take her side and punish Fangguan”; at “The garden’s accounts” choose “Collect more, to please Lady Wang”.'),
      text: tx('园子里的人都恨你刻薄，太太也不再信你。你说过的话应验了：这样大族人家，是从家里自杀自灭起来，才一败涂地的。只是你没想到，自己也在其中。', 'The garden hates you as harsh, and Lady Wang trusts you no more. Your own words come true: a great house destroys itself from within. You only didn’t think you would be part of it.'),
      verse: tx('兴利未成人先散，秋爽斋前月色寒。', 'The people left before the plan bore fruit; cold moonlight lies before her door.'),
    },
  ],
  resolveEnding: (run) => {
    const s = run.stats;
    if (s.xin < 50 && s.xinren < 42) return 'yibai';
    if (has(run, 'stay') && s.shou >= 10 && s.xin >= 55 && s.xinren >= 50) return 'dangjia';
    if (has(run, 'zi') && s.shou >= 10) return 'wangfei';
    if (s.xinren >= 50) return 'huijing';
    return 'qingming';
  },
};
