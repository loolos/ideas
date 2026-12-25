import { tx } from '../../../shared/i18n';
import { has } from '../engine';
import type { CharacterDef } from '../types';

export const qingwen: CharacterDef = {
  id: 'qingwen',
  name: tx('晴雯', 'Qingwen'),
  epithet: tx('心比天高', 'Heart higher than the sky'),
  mechanic: tx('风流灵巧招人怨', 'Bright, and hated for it'),
  howTo:
    tx('你是怡红院里最伶俐的丫头，针线第一，嘴也第一。八回里每一回三种做法：顶回去，忍下来，还是另想法子。谗言一句一句地攒着，你听得见。', 'You are the sharpest maid in the Red Court, first with the needle and first with the tongue. In eight parts you choose each time: talk back, bear it, or find another way. The slander piles up word by word. You can hear it.'),
  stats: [
    { key: 'qi', label: tx('心气', 'Spirit'), max: 100 },
    { key: 'chan', label: tx('谗言', 'Slander'), max: 12, bad: 'high' },
    { key: 'yi', label: tx('手艺', 'Skill'), max: 100 },
    { key: 'bao', label: tx('补裘', 'The cloak'), max: 1, hidden: true },
    { key: 'zhu', label: tx('被逐', 'Sent away'), max: 1, hidden: true },
  ],
  initial: { qi: 40, chan: 1, yi: 40, bao: 0, zhu: 0 },
  events: [
    {
      id: 'sishan',
      title: tx('撕扇子作千金一笑', 'A fan for a smile'),
      chapter: tx('第三十一回', 'Chapter 31'),
      text: tx('端午节下，宝玉心里不自在。你替他换衣裳，失手把扇子跌在地下，将股子跌折。他叹道：「蠢才，蠢才！将来怎么样？」', 'Baoyu is in a bad mood. As you help him change you drop his fan, and the ribs break. He sighs. “Clumsy girl! What will become of you?”'),
      options: [
        {
          label: tx('顶回去：「二爷近来气大得很」', 'Talk back: “What a temper you have lately”'),
          canon: true,
          result: tx('你冷笑着把话一句句顶回去，袭人来劝也被你噎住。晚间宝玉却笑嘻嘻地递来扇子，由你撕着玩，嗤嗤几声，好不痛快。', 'You answer every word with a cold laugh, and even Xiren falls silent. But at night Baoyu smiles, hands you fans, and lets you tear them. Rip, rip, what joy!'),
          effects: { qi: 10, chan: 1 },
        },
        {
          label: tx('低头认个错', 'Bow your head and say sorry'),
          result: tx('你忍着委屈说是自己不小心。宝玉反倒不好意思，夜里又来哄你。', 'You swallow it and say you were careless. Baoyu feels bad and comes to cheer you up that night.'),
          effects: { qi: -5 },
        },
        {
          label: tx('一句不说，转身出去', 'Walk out without a word'),
          result: tx('你扭头走了，在廊下站了半日。这一场气，谁也没赢。', 'You stand on the porch for a long time. Nobody won that quarrel.'),
          effects: { qi: 3 },
        },
      ],
    },
    {
      id: 'yongyi',
      title: tx('胡庸医乱用虎狼药', 'A quack’s strong medicine'),
      chapter: tx('第五十一回', 'Chapter 51'),
      text: tx('冬夜你只穿着小袄出去吓麝月，受了风寒，次日便发起烧来。宝玉怕太太知道，悄悄从后门请了个大夫来，方子上却开着枳实、麻黄。', 'One winter night you ran out in a thin jacket to scare Sheyue, and now you have a fever. Baoyu fears Lady Wang will hear, and lets a doctor in by the back gate. The prescription is far too strong.'),
      options: [
        {
          label: tx('叫宝玉把方子撕了，另请王太医', 'Have it torn up, and send for Doctor Wang'),
          canon: true,
          result: tx('宝玉一看也恼了，另请了王太医。药换了，病慢慢好起来，只是闹得院里人人都知道。', 'Baoyu is angry too and calls Doctor Wang. You get well slowly, but now everybody knows.'),
          effects: { qi: 4, chan: 1 },
        },
        {
          label: tx('悄悄挨着，别惊动上头', 'Bear it quietly; don’t alarm anyone'),
          result: tx('你蒙着被子发汗，一声不吭。病好得慢些，倒没人嚼舌头。', 'You sweat it out under the quilt without a sound. It takes longer, but no one gossips.'),
          effects: { qi: -3, yi: -3 },
        },
        {
          label: tx('强撑着起来做活', 'Force yourself up to work'),
          result: tx('你烧得两颊通红，还在灯下赶针线。袭人回来看见，夺了你手里的绷子。', 'Your cheeks burn as you sew by the lamp. Xiren comes home and takes the frame from your hands.'),
          effects: { yi: 6, qi: 2 },
        },
      ],
    },
    {
      id: 'zhuier',
      title: tx('坠儿偷镯', 'Zhui’er and the bracelet'),
      chapter: tx('第五十二回', 'Chapter 52'),
      text: tx('平儿悄悄来说，丢的那只虾须镯是你们院里的小丫头坠儿偷的，又嘱咐别声张，怕宝玉没脸。你听了，气得蛾眉倒蹙，凤眼圆睁。', 'Ping’er tells you in private that the missing bracelet was stolen by Zhui’er, one of your own maids, and asks you to keep quiet for Baoyu’s sake. You are furious.'),
      options: [
        {
          label: tx('叫坠儿进来，拿簪子戳她的手，撵出去', 'Stab her hand with a hairpin and dismiss her'),
          canon: true,
          result: tx('你一把拉过坠儿，拿一丈青向她手上乱戳，当日便叫她娘领了出去。坠儿娘临走嘴里不干不净。', 'You grab her, jab at her hand, and have her mother take her away that same day. The mother leaves cursing.'),
          effects: { qi: 8, chan: 2 },
        },
        {
          label: tx('告诉麝月，悄悄处置', 'Tell Sheyue, and settle it quietly'),
          result: tx('麝月寻个由头把坠儿打发了，院里没起风波。', 'Sheyue finds a pretext to send her off, and there is no fuss.'),
          effects: { qi: 2 },
        },
        {
          label: tx('依平儿的话，瞒下不提', 'Do as Ping’er says and keep silent'),
          result: tx('你憋着一口气，看坠儿照旧进进出出，心里像扎了根刺。', 'You hold it in. Every time she walks past, it is like a thorn in your heart.'),
          effects: { qi: -4, chan: -1 },
        },
      ],
    },
    {
      id: 'queqiu',
      title: tx('勇晴雯病补雀金裘', 'Mending the peacock cloak'),
      chapter: tx('第五十二回', 'Chapter 52'),
      text: tx('老太太给宝玉的雀金裘烧了个洞，外头的能干织补匠人都不认得这是什么，明日偏偏又要穿。你病还没好，听了这话，翻身坐起来。', 'There is a hole burned in the peacock cloak Grandmother Jia gave Baoyu. No tailor in town knows the work, and he must wear it tomorrow. You are still ill, but you sit up in bed.'),
      options: [
        {
          label: tx('拿来，我来补', '“Give it here. I’ll mend it.”'),
          canon: true,
          result: tx('你挽了头发，披了衣裳，界线、织补，补两针看看，歇一歇。直补到自鸣钟敲了四下，「补虽补了，到底不像，我也再不能了」，便身不由己倒下了。', 'You tie up your hair and weave, two stitches, a look, a rest, until the clock strikes four. “It’s done, though not quite like it. I can’t do more.” And you collapse.'),
          effects: { yi: 15, qi: 6 },
        },
        {
          label: tx('指点麝月去补', 'Teach Sheyue to do it'),
          result: tx('你躺在床上一针一线地教，麝月补得歪歪扭扭，总算能穿出去。', 'You guide her from your bed, stitch by stitch. It comes out crooked, but he can wear it.'),
          effects: { yi: 5 },
        },
        {
          label: tx('病着呢，叫他另想法子', '“I’m ill. Find another way.”'),
          result: tx('宝玉只好告病不出门。老太太那里问起来，好在没人怪到你头上。', 'Baoyu stays home and says he is ill. Grandmother Jia asks, but luckily no one blames you.'),
          effects: { qi: -4 },
        },
      ],
    },
    {
      id: 'yeyan',
      title: tx('寿怡红群芳开夜宴', 'The night party'),
      chapter: tx('第六十三回', 'Chapter 63'),
      text: tx('宝玉生日，怡红院的丫头们凑了份子，关了院门，请姑娘们来行花名签酒令。你是凑钱最多的一个，这会儿正坐在炕沿上掷骰子。', 'It is Baoyu’s birthday. You maids have put money together, shut the gate, and invited the young ladies to a drinking game. You gave the most, and sit on the edge of the bed throwing the dice.'),
      options: [
        {
          label: tx('尽兴喝个够，唱曲占花名', 'Drink your fill, sing and draw lots'),
          canon: true,
          result: tx('直闹到四更天，横七竖八睡了一屋子。第二日林之孝家的来查夜，脸色不大好看。', 'It goes on until four, and you all fall asleep in a heap. Next day the steward’s wife who checks the rooms does not look pleased.'),
          effects: { qi: 8, chan: 1 },
        },
        {
          label: tx('早些散了，收拾干净', 'End it early and tidy up'),
          result: tx('你张罗着散了席，杯盘收得齐齐整整，查夜的妈妈挑不出错。', 'You see to it that all is neat, and the night watch finds no fault.'),
          effects: { chan: -1 },
        },
        {
          label: tx('借着酒兴，绣个荷包送宝玉', 'Tipsy, embroider a purse for Baoyu'),
          result: tx('旁人都睡了，你还在灯下绣荷包。针脚细密，宝玉拿着爱不释手。', 'The others sleep while you sew by the lamp. The stitches are so fine that Baoyu can’t put it down.'),
          effects: { yi: 6 },
        },
      ],
    },
    {
      id: 'zhaojian',
      title: tx('王夫人召见', 'Called before Lady Wang'),
      chapter: tx('第七十四回', 'Chapter 74'),
      text: tx('王善保家的在太太跟前说，宝玉屋里有个晴雯，仗着生得模样儿比别人标致，一张巧嘴，天天打扮得像个西施。太太当即叫你过去。你才睡了中觉起来，钗軃鬓松。', 'Wang Shanbao’s wife has told Lady Wang about a Qingwen who is prettier than the rest, has a sharp tongue, and dresses up like a famous beauty. Lady Wang sends for you at once. You have just woken from a nap, hair loose.'),
      options: [
        {
          label: tx('就这样去，不必收拾', 'Go as you are'),
          canon: true,
          result: tx('太太一见你这钗軃鬓松、衫垂带褪的样子，便冷笑道：「好个美人！真像个病西施了。」', 'Lady Wang sees your loose hair and rumpled dress and laughs coldly. “What a beauty! Quite the languishing lady.”'),
          effects: { qi: 6, chan: 2 },
        },
        {
          label: tx('换件素净衣裳再去', 'Change into something plain first'),
          result: tx('你收拾了一番才过去，低着头一句话也不多说。太太看了半日，没挑出什么来。', 'You go with your eyes lowered and say little. She looks at you for a long time and finds nothing wrong.'),
          effects: { chan: -1 },
        },
        {
          label: tx('说自己不大到宝玉跟前去', 'Say you are seldom near Baoyu'),
          result: tx('「我原是跟老太太的人，宝玉屋里的事我不大管。」太太的脸色松了些。', '“I came from Grandmother Jia, and have little to do with his rooms.” Her face softens a bit.'),
          effects: { qi: -4, chan: -1 },
        },
      ],
    },
    {
      id: 'chaojian',
      title: tx('抄检大观园', 'Raid on the garden'),
      chapter: tx('第七十四回', 'Chapter 74'),
      text: tx('夜里王善保家的带着人抄到怡红院，袭人她们都自己打开了箱子。轮到你的，那几个婆子已经往这边来了。', 'At night the search party reaches the Red Court. Xiren and the others open their own trunks. Now the women are coming towards yours.'),
      options: [
        {
          label: tx('挽着头发闯进来，把箱子倒个底朝天', 'Burst in and tip out your trunk'),
          canon: true,
          result: tx('豁啷一声，箱子底朝天，东西尽数倒出。王善保家的讨了个没趣，紫涨了脸。', 'With a crash everything falls to the floor. Wang Shanbao’s wife is put to shame and turns purple.'),
          effects: { qi: 12, chan: 2 },
        },
        {
          label: tx('自己打开，由她们翻', 'Open it, and let them look'),
          result: tx('她们翻了一遍，没翻出什么来。你站在一旁，手攥得发白。', 'They turn everything over and find nothing. You stand by with white knuckles.'),
          effects: {},
        },
        {
          label: tx('赔着笑，请妈妈们手下留情', 'Smile, and ask them to go easy'),
          result: tx('王善保家的得了脸，随手翻了两下便走了。你回身，眼泪掉在箱盖上。', 'Wang Shanbao’s wife is flattered, glances in and leaves. You turn away, and a tear falls on the lid.'),
          effects: { qi: -8, chan: -2 },
        },
      ],
    },
    {
      id: 'fengsheng',
      title: tx('病中风声', 'Whispers at the sickbed'),
      chapter: tx('第七十七回', 'Chapter 77'),
      text: tx('你又病了，四五日水米不曾沾牙。院里悄悄传着，太太要来亲查怡红院，凡是长得好的、嘴巧的，一个也不留。', 'You are ill again and have eaten nothing for days. They whisper that Lady Wang will come herself, and that no maid who is pretty or quick of tongue will be allowed to stay.'),
      options: [
        {
          label: tx('求宝玉去太太跟前说情', 'Ask Baoyu to plead with Lady Wang'),
          result: tx('宝玉答应着去了。你躺在枕上，听着外头的脚步声来来去去。', 'He promises and goes. You lie and listen to the footsteps outside, coming and going.'),
          flag: 'qiu',
        },
        {
          label: tx('拿出攒下的体己，自己赎身', 'Buy your freedom with your savings'),
          result: tx('你把这些年攒的银子、首饰都翻出来，托人去问赎身的价钱。', 'You bring out all your silver and jewels, and send someone to ask the price.'),
          flag: 'shu',
        },
        {
          label: tx('不求人，自己收拾了出去', 'Ask no one; pack up and leave'),
          result: tx('「我不等她们来撵。」你挣扎着起来，叫人收拾东西。', '“I won’t wait for them to throw me out.” You struggle up and have your things packed.'),
          flag: 'leave',
        },
      ],
    },
  ],
  endings: [
    {
      id: 'furong',
      title: tx('芙蓉女儿', 'Spirit of the hibiscus'),
      source: tx('原著', 'The novel'),
      basis: tx('第七十七至七十八回，程高本与判词一致', 'Chapters 77–78; printed novel and prophecy agree'),
      hint: tx('每回选标着「原作」的，没标的选第一项。', 'Always choose “As in the novel” (if none is marked, the first option).'),
      text: tx('太太亲来，把你从炕上拉下来，只许穿贴身衣裳出去。你在姑舅哥哥家的芦席土炕上，喝了一碗咸涩的茶，把两根葱管似的指甲咬下来给了宝玉。当夜便去了。宝玉听小丫头说你做了芙蓉花神，作了一篇长长的诔文。', 'Lady Wang has you dragged from your bed and sent off in your underclothes. On a mat at your cousin’s house you drink a bowl of bitter tea, bite off two long nails and give them to Baoyu. You die that night. A little maid says you became the spirit of the hibiscus, and Baoyu writes you a long lament.'),
      verse: tx('心比天高，身为下贱。风流灵巧招人怨。', 'Heart higher than the sky, born so low; bright and clever, and hated for it.'),
    },
    {
      id: 'xiufang',
      title: tx('绣坊娘子', 'Mistress of needles'),
      source: tx('架空', 'What if'),
      basis: tx('手艺极好、自行赎身时可得', 'For great skill, and buying your freedom'),
      hint: tx('每回选标着「原作」的，没标的选第一项，只是「王夫人召见」选「换件素净衣裳再去」，「抄检大观园」选「自己打开，由她们翻」，「病中风声」选「拿出攒下的体己，自己赎身」。', 'Always choose “As in the novel” (if none is marked, the first option), except: at “Called before Lady Wang” choose “Change into something plain first”; at “Raid on the garden” choose “Open it, and let them look”; at “Whispers at the sickbed” choose “Buy your freedom with your savings”.'),
      text: tx('你凭着一手好针线赎了身。在城南赁了两间铺面，门口挂一块小匾：晴记绣坊。雀金裘那样的活计，满京城只你一家接得。宝玉偶尔来坐坐，你照旧骂他呆，只是不再看谁的脸色。', 'Your needle buys your freedom. You rent two rooms in the south of the city and hang up a small sign: Qing’s Embroidery. No one else in the capital can do work like the peacock cloak. Baoyu drops in sometimes. You still call him a fool, but you need please nobody.'),
      verse: tx('一针补得天边月，从此心高不为奴。', 'One needle mends the moon in the sky; so proud a heart serves no one now.'),
    },
    {
      id: 'yihong',
      title: tx('怡红之主', 'Lady of the Red Court'),
      source: tx('架空', 'What if'),
      basis: tx('谗言少、肯低头求情时可得', 'For little slander, and being ready to plead'),
      hint: tx('每回选标着「原作」的，没标的选第一项，只是「王夫人召见」选「换件素净衣裳再去」，「抄检大观园」选「赔着笑，请妈妈们手下留情」。', 'Always choose “As in the novel” (if none is marked, the first option), except: at “Called before Lady Wang” choose “Change into something plain first”; at “Raid on the garden” choose “Smile, and ask them to go easy”.'),
      text: tx('宝玉跪在太太跟前替你求了情，老太太也说你是她给宝玉的人。这一回没撵成，后来你被收在房里，做了姨娘。只是从此说话做事，总要先想一想。', 'Baoyu kneels to Lady Wang for you, and Grandmother Jia says she gave you to him herself. You stay, and later become his concubine. But from now on you have to think before every word.'),
      verse: tx('收起锋芒随分过，霁月难逢也是晴。', 'She put away her sharp edge; even so, a clear sky is rare.'),
    },
    {
      id: 'ningzhe',
      title: tx('宁折不弯', 'Break, not bend'),
      source: tx('架空', 'What if'),
      basis: tx('心气极高、自请出府时可得', 'For great pride, and leaving of your own accord'),
      hint: tx('每回选标着「原作」的，没标的选第一项，只是「王夫人召见」选「换件素净衣裳再去」，「抄检大观园」选「自己打开，由她们翻」，「病中风声」选「不求人，自己收拾了出去」。', 'Always choose “As in the novel” (if none is marked, the first option), except: at “Called before Lady Wang” choose “Change into something plain first”; at “Raid on the garden” choose “Open it, and let them look”; at “Whispers at the sickbed” choose “Ask no one; pack up and leave”.'),
      text: tx('你没等人来撵，自己收拾了出去。走时没回头，也没哭。后来有人说在城外见过你，有人说你病好了，也有人说没好。宝玉问遍了人，没有一个说得准。', 'You don’t wait to be driven out. You pack and go, without looking back or crying. Later some say they saw you outside the city, some that you got well, some that you didn’t. Baoyu asks everyone, and nobody knows for sure.'),
      verse: tx('霁月难逢彩云散，宁折不肯向人弯。', 'The bright cloud scattered, the clear moon gone: she would break, but never bend.'),
    },
  ],
  earlyEnd: (run) => (run.stats.zhu >= 1 ? 'furong' : null),
  resolveEnding: (run) => {
    const s = run.stats;
    if (s.chan >= 6) return 'furong';
    if (has(run, 'shu') && s.yi >= 55) return 'xiufang';
    if (has(run, 'leave') && s.qi >= 60) return 'ningzhe';
    if (has(run, 'qiu') && s.chan <= 3) return 'yihong';
    return 'furong';
  },
};
