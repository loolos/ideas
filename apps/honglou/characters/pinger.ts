import { tx } from '../../../shared/i18n';
import { has } from '../engine';
import type { CharacterDef } from '../types';

export const pinger: CharacterDef = {
  id: 'pinger',
  name: tx('平儿', 'Ping’er'),
  epithet: tx('俏平儿', 'Pretty Ping’er'),
  mechanic: tx('夹在中间的人', 'Caught in the middle'),
  howTo:
    tx('你是凤姐的陪房丫头，又是琏二爷的屋里人。一头是辣手的奶奶，一头是不着调的二爷，底下还有一府的人看着你。八回里每一回三种做法：替奶奶办事，替旁人留情，还是自己拿个主意。', 'You came with Xifeng as her maid, and are Jia Lian’s concubine too. Above you a hard mistress and a careless master, below you a houseful of eyes. In eight parts you choose each time: do as she wants, be kind to others, or decide for yourself.'),
  stats: [
    { key: 'zhong', label: tx('忠主', 'Loyalty'), max: 100 },
    { key: 'ren', label: tx('人缘', 'Goodwill'), max: 100 },
    { key: 'zhi', label: tx('主见', 'Own mind'), max: 100 },
  ],
  initial: { zhong: 40, ren: 40, zhi: 20 },
  whisper: (run) => (run.stats.ren <= 25 ? tx('你走过下房，听见婆子们压低了声音说：「平姑娘如今也跟奶奶一个样了。」', 'Passing the servants’ rooms you hear them whisper, “Miss Ping has become just like her mistress.”') : null),
  events: [
    {
      id: 'toufa',
      title: tx('俏平儿软语救贾琏', 'Covering for Jia Lian'),
      chapter: tx('第二十一回', 'Chapter 21'),
      text: tx('巧姐出痘，二爷在外书房斋戒了些日子才搬回来。你收拾他的铺盖，从枕套里抖出一绺青丝来。二爷一把抢了过去，你笑着不给。', 'Jia Lian slept in his study while Qiaojie had smallpox. Now, unpacking his bedding, you shake a lock of hair from the pillow. He snatches at it. You laugh and hold on.'),
      options: [
        {
          label: tx('替他藏起来，在奶奶跟前瞒过去', 'Hide it, and keep it from your mistress'),
          canon: true,
          result: tx('凤姐进来问可少了什么、多了什么，你笑说连一件也不多。二爷背地里说你是个好的。', 'Xifeng asks if anything is missing, or anything extra. “Not one thing,” you smile. Later Jia Lian calls you a good soul.'),
          effects: { ren: 6, zhong: -2 },
        },
        {
          label: tx('交给奶奶', 'Give it to your mistress'),
          result: tx('凤姐冷笑一声，二爷挨了半夜的骂，从此看你的眼神也冷了。', 'Xifeng laughs coldly and scolds him half the night. Since then he looks at you coldly too.'),
          effects: { zhong: 8, ren: -6 },
        },
        {
          label: tx('烧了它，谁也不告诉', 'Burn it and tell nobody'),
          result: tx('一绺头发在灯上嗤的一声没了。二爷愣了半日，到底没说话。', 'The hair hisses in the flame and is gone. Jia Lian stares, and in the end says nothing.'),
          effects: { zhi: 6 },
        },
      ],
    },
    {
      id: 'pocu',
      title: tx('变生不测凤姐泼醋', 'A birthday turned sour'),
      chapter: tx('第四十四回', 'Chapter 44'),
      text: tx('凤姐生日，二爷趁空同鲍二家的鬼混，被凤姐撞破。凤姐不敢打二爷，回手先打了你两下，二爷也踹了你一脚。你委屈得要寻死。', 'On Xifeng’s birthday Jia Lian is caught with Bao Er’s wife. Xifeng dares not hit him, so she hits you, and he kicks you as well. You are so hurt you want to die.'),
      options: [
        {
          label: tx('跟着李纨去了园子，在怡红院里理妆', 'Go with Li Wan, and tidy up at Baoyu’s'),
          canon: true,
          result: tx('宝玉替你挑了玉簪花棒的粉，又剪了一枝并蒂秋蕙替你簪上。第二日老太太叫凤姐和二爷都给你赔了不是。', 'Baoyu finds fine powder for you and pins an orchid in your hair. Next day Grandmother Jia makes both Xifeng and Jia Lian apologise to you.'),
          effects: { ren: 6 },
        },
        {
          label: tx('忍着，回去伺候奶奶', 'Bear it, and go back to serve her'),
          result: tx('你红着眼睛替凤姐卸了妆，凤姐看了你半日，叹了一声。', 'With red eyes you help Xifeng take off her make-up. She looks at you for a long time, and sighs.'),
          effects: { zhong: 8 },
        },
        {
          label: tx('去老太太跟前哭诉', 'Go and cry to Grandmother Jia'),
          result: tx('老太太当场叫了凤姐和二爷来，骂了一顿。凤姐脸上下不来，以后待你客气了，也远了。', 'She calls them both in and scolds them. Xifeng is shamed. From then on she is more polite to you, and further away.'),
          effects: { zhi: 6, zhong: -4 },
        },
      ],
    },
    {
      id: 'lijia',
      title: tx('帮三姑娘理家', 'Helping Tanchun'),
      chapter: tx('第五十五回', 'Chapter 55'),
      text: tx('凤姐小月，探春理家。下人们都想看三姑娘的笑话，凤姐也叫你去探探虚实。探春当着众人驳了凤姐的几件旧例，有人偷眼看你。', 'Xifeng is ill and Tanchun runs the house. The servants hope to see her fail, and Xifeng sends you to look. Tanchun openly overturns some of Xifeng’s old rules, and people glance at you.'),
      options: [
        {
          label: tx('处处替三姑娘说话', 'Speak up for Tanchun at every turn'),
          canon: true,
          result: tx('你回去对凤姐说：三姑娘是个厉害的，奶奶倒该帮着她才是。凤姐笑说：「好丫头，你倒明白。」', 'You tell Xifeng that Tanchun is formidable, and should be helped. Xifeng laughs. “Good girl, you understand.”'),
          effects: { ren: 6, zhong: 2 },
        },
        {
          label: tx('只听不说，回去一五一十学给奶奶', 'Just listen, and report every word'),
          result: tx('凤姐听完，脸色不大好看。探春那边以后防着你些。', 'Xifeng doesn’t look pleased. Tanchun is on her guard with you from now on.'),
          effects: { zhong: 6, ren: -4 },
        },
        {
          label: tx('自己出主意，帮着省下几项开销', 'Suggest some savings of your own'),
          result: tx('探春点头说平儿倒有些见识，众人从此不敢小看你。', 'Tanchun nods that you have good sense, and nobody underrates you after that.'),
          effects: { zhi: 8 },
        },
      ],
    },
    {
      id: 'juean',
      title: tx('判冤决狱平儿行权', 'Ping’er as judge'),
      chapter: tx('第六十一回', 'Chapter 61'),
      text: tx('王夫人房里丢了玫瑰露，又牵出茯苓霜来，柳家的被扣了。你心里明白，东西是彩云偷给贾环的，若是查到底，又要伤了探春的体面。', 'Rose essence is missing from Lady Wang’s rooms, and the cook Mrs Liu has been locked up. You know Caiyun stole it for Jia Huan. If it all comes out, Tanchun will be shamed.'),
      options: [
        {
          label: tx('叫宝玉应下来，息事宁人', 'Have Baoyu take the blame, for peace'),
          canon: true,
          result: tx('宝玉一口认了，说是他要来顽的。柳家的放了出来，彩云也不必挨打，三姑娘的脸面也保住了。', 'Baoyu says he took it for fun. The cook is freed, Caiyun escapes a beating, and Tanchun keeps her good name.'),
          effects: { ren: 8 },
        },
        {
          label: tx('回奶奶，照实查办', 'Tell your mistress and follow the rules'),
          result: tx('凤姐要叫人跪在瓷瓦子上审。你忙说也不必太狠，到底彩云被撵了出去。', 'Xifeng wants them to kneel on broken china. You plead for less, but Caiyun is still sent away.'),
          effects: { zhong: 6, ren: -6 },
        },
        {
          label: tx('把彩云叫来，私下了结', 'Settle it with Caiyun in private'),
          result: tx('彩云哭着认了，把剩下的东西交了出来。这事就这么悄悄过去了。', 'Caiyun cries, confesses and hands back what is left. The matter quietly passes.'),
          effects: { zhi: 8, ren: 2 },
        },
      ],
    },
    {
      id: 'erjie',
      title: tx('尤二姐', 'You Erjie'),
      chapter: tx('第六十九回', 'Chapter 69'),
      text: tx('尤二姐被凤姐接进府来，表面上姐姐妹妹的，背地里饭也不给吃饱。秋桐天天在窗外骂。你看着她一天天瘦下去。', 'Xifeng has taken You Erjie in. In public they are sisters; in private Erjie doesn’t get enough to eat, and Qiutong curses at her window every day. You watch her waste away.'),
      options: [
        {
          label: tx('偷偷拿了饭菜去给她', 'Bring her food in secret'),
          canon: true,
          result: tx('你趁没人，在园子里给她端去一碗热汤。二姐拉着你的手哭。后来被秋桐看见，告到凤姐那里，你挨了一顿骂。', 'You carry her a bowl of hot soup when no one is about. She holds your hand and weeps. Qiutong sees it and tells Xifeng, and you get a scolding.'),
          effects: { ren: 8, zhong: -4 },
        },
        {
          label: tx('不敢违了奶奶，装作不知', 'Obey your mistress and look away'),
          result: tx('二姐托人来找你，你推说身上不好，没去。', 'Erjie sends for you. You say you are unwell, and don’t go.'),
          effects: { zhong: 6, ren: -4 },
        },
        {
          label: tx('去回老太太，请个好大夫', 'Ask Grandmother Jia for a good doctor'),
          result: tx('老太太派了大夫来，二姐的病缓了几日。凤姐知道是你，好几日没叫你进屋。', 'The doctor comes, and for a few days Erjie is better. Xifeng knows it was you, and keeps you out of her room for days.'),
          effects: { zhi: 8, zhong: -6 },
        },
      ],
    },
    {
      id: 'shixin',
      title: tx('凤姐力诎失人心', 'Xifeng loses her grip'),
      chapter: tx('第一百一十回', 'Chapter 110'),
      text: tx('老太太没了，凤姐病着还要料理丧事，可银子不凑手，下人们支使不动。二爷冷眼看着，一句话也不帮。', 'Grandmother Jia is dead. Xifeng, ill, must arrange the funeral with too little silver and servants who won’t obey. Jia Lian looks on coldly and doesn’t help.'),
      options: [
        {
          label: tx('替奶奶跑前跑后，四处求情', 'Run everywhere and plead for her'),
          canon: true,
          result: tx('你一个个去求那些管事的，好话说尽。丧事到底办了下来，凤姐却累得吐了血。', 'You beg the stewards one by one. The funeral gets done, but Xifeng is so worn out that she coughs blood.'),
          effects: { zhong: 8 },
        },
        {
          label: tx('劝二爷出头', 'Get Jia Lian to step in'),
          result: tx('二爷被你说动了，出来张罗了几件事。凤姐知道了，没说什么。', 'He is persuaded and sees to a few things. Xifeng finds out and says nothing.'),
          effects: { ren: 4, zhi: 4 },
        },
        {
          label: tx('拿出自己的体己贴补', 'Pay with your own savings'),
          result: tx('你把攒下的几十两银子都拿了出来。凤姐握着你的手：「我知道你。」', 'You bring out all the silver you have saved. Xifeng holds your hand. “I know you.”'),
          effects: { zhong: 6, ren: 4 },
        },
      ],
    },
    {
      id: 'qiaojie',
      title: tx('救巧姐', 'Saving Qiaojie'),
      chapter: tx('第一百一十八至一百一十九回', 'Chapters 118–119'),
      text: tx('凤姐没了，二爷又出了远门。王仁、贾环、贾芸几个，竟商量着把巧姐卖给外藩做丫头，邢夫人也被说动了。巧姐抱着你哭。', 'Xifeng is dead and Jia Lian is away. Wang Ren, Jia Huan and Jia Yun plan to sell Qiaojie to a foreign prince as a maid, and Lady Xing has been talked round. Qiaojie clings to you and cries.'),
      options: [
        {
          label: tx('求刘姥姥，把巧姐藏到乡下去', 'Ask Granny Liu to hide her in the country'),
          canon: true,
          result: tx('刘姥姥带着巧姐和你，坐车出了城，躲到乡下她家里去了。', 'Granny Liu takes you both by cart out of the city, to her home in the village.'),
          effects: { zhong: 6, ren: 4 },
        },
        {
          label: tx('去求太太做主', 'Ask Lady Wang to step in'),
          result: tx('王夫人听了大怒，叫人把那几个人都骂了一顿。巧姐算是保住了，可邢夫人恨上了你。', 'Lady Wang is furious and scolds them all. Qiaojie is safe, but Lady Xing hates you now.'),
          effects: { zhi: 4, ren: -2 },
        },
        {
          label: tx('拿出体己，打点外头的人', 'Use your savings to buy people off'),
          result: tx('你把能当的都当了，托人去外藩那里搅了这桩买卖。', 'You pawn all you can, and pay someone to spoil the deal from the prince’s side.'),
          effects: { zhi: 6 },
        },
      ],
    },
    {
      id: 'fuzheng',
      title: tx('扶正之议', 'An offer of marriage'),
      chapter: tx('第一百二十回', 'Chapter 120'),
      text: tx('二爷回来，知道是你救了巧姐，当着众人说要把你扶了正。', 'Jia Lian comes back and learns that you saved Qiaojie. Before everyone he says he wants to make you his wife.'),
      options: [
        {
          label: tx('谢过二爷，应下来', 'Thank him and accept'),
          canon: true,
          result: tx('你磕了头。巧姐过来叫了你一声，你一把搂住了她。', 'You bow. Qiaojie calls out to you, and you pull her into your arms.'),
          effects: { zhong: 2 },
        },
        {
          label: tx('推辞，只求守着巧姐', 'Decline; you only want to raise Qiaojie'),
          result: tx('「我是奶奶的人，奶奶不在了，我就守着姐儿。」二爷叹了口气，没再勉强。', '“I belonged to my mistress. She is gone, so I will look after her child.” Jia Lian sighs and doesn’t insist.'),
          effects: { zhong: 4 },
          flag: 'ci',
        },
        {
          label: tx('求二爷放你出府，自己过日子', 'Ask him to set you free'),
          result: tx('二爷愣了半日，到底写了一张文书给你。', 'He is silent for a long time, and in the end writes you a paper.'),
          effects: { zhi: 6 },
          flag: 'li',
        },
      ],
    },
  ],
  endings: [
    {
      id: 'fuzheng',
      title: tx('扶正', 'Made his wife'),
      source: tx('程高本', 'Full 120 chapters'),
      basis: tx('第一百二十回', 'Chapter 120'),
      hint: tx('每回选标着「原作」的。', 'Always choose “As in the novel”.'),
      text: tx('你做了琏二奶奶。府里的旧人都说，平姑娘当家，比从前宽厚多了。巧姐嫁到乡下周家去，你亲自送了嫁妆，回来时在凤姐从前的屋里站了很久。', 'You are Jia Lian’s wife now. The old servants say things are far kinder than before. When Qiaojie marries into a farming family you bring her dowry yourself. Afterwards you stand for a long time in Xifeng’s old room.'),
      verse: tx('一生夹在两头里，到底平平安安过。', 'A life squeezed between two, and safe harbour in the end.'),
    },
    {
      id: 'shouqiao',
      title: tx('守着巧姐', 'With Qiaojie'),
      source: tx('架空', 'What if'),
      basis: tx('推掉扶正、只守着巧姐时可得', 'For declining the marriage to stay with Qiaojie'),
      hint: tx('每回选标着「原作」的，只是「扶正之议」选「推辞，只求守着巧姐」。', 'Always choose “As in the novel”, except: at “An offer of marriage” choose “Decline; you only want to raise Qiaojie”.'),
      text: tx('你没有扶正，跟着巧姐去了乡下。她嫁了人，你就住在她家隔壁，教她理家、看账，就像当年凤姐教你一样。巧姐的孩子叫你「平婆婆」，你笑得眼睛都眯起来。', 'You go to the country with Qiaojie. When she marries you live next door and teach her to run a house and keep accounts, as Xifeng taught you. Her children call you Granny Ping, and you smile until your eyes disappear.'),
      verse: tx('一点痴心报故主，乡间灯火照平生。', 'A faithful heart repays its mistress; a village lamp lights quiet years.'),
    },
    {
      id: 'zili',
      title: tx('自立门户', 'Her own front door'),
      source: tx('架空', 'What if'),
      basis: tx('求二爷放你出府时可得', 'For asking to be set free'),
      hint: tx('每回选标着「原作」的，只是「扶正之议」选「求二爷放你出府，自己过日子」。', 'Always choose “As in the novel”, except: at “An offer of marriage” choose “Ask him to set you free”.'),
      text: tx('你拿着文书出了府，用那些年学来的本事替人管账。没几年，城里好几家铺子都请你去理家。有人说你像极了当年的琏二奶奶，你说：「不像。她算计人，我只算账。」', 'With your paper you leave, and use all you learned to keep people’s accounts. In a few years half the shops in town want you. Someone says you are just like Xifeng. “No,” you say. “She reckoned with people. I only reckon with numbers.”'),
      verse: tx('一纸放书天地宽，从今只算自家账。', 'One sheet of paper, and the world is wide; from now on my accounts are my own.'),
    },
    {
      id: 'lengluo',
      title: tx('冷落', 'Left in the cold'),
      source: tx('架空', 'What if'),
      basis: tx('一味替奶奶办事、失了人心时', 'For always serving your mistress, and losing everyone’s goodwill'),
      hint: tx('每回选标着「原作」的，只是「帮三姑娘理家」选「只听不说，回去一五一十学给奶奶」，「判冤决狱平儿行权」选「回奶奶，照实查办」，「尤二姐」选「不敢违了奶奶，装作不知」，「救巧姐」选「去求太太做主」。', 'Always choose “As in the novel”, except: at “Helping Tanchun” choose “Just listen, and report every word”; at “Ping’er as judge” choose “Tell your mistress and follow the rules”; at “You Erjie” choose “Obey your mistress and look away”; at “Saving Qiaojie” choose “Ask Lady Wang to step in”.'),
      text: tx('二爷到底没扶你，扶了秋桐。府里的下人记着你当年跟着奶奶的那些事，见了你都绕着走。你搬到后院一间小屋里，每天替巧姐做针线，做到天黑。', 'Jia Lian doesn’t marry you. He marries Qiutong. The servants remember what you did for your mistress and avoid you. You move into a small back room and sew for Qiaojie every day until dark.'),
      verse: tx('替人作嫁半生忙，冷月孤灯照空房。', 'Half a life of sewing for others; cold moon, one lamp, an empty room.'),
    },
  ],
  resolveEnding: (run) => {
    const s = run.stats;
    if (has(run, 'li')) return 'zili';
    if (has(run, 'ci')) return 'shouqiao';
    if (s.ren < 40) return 'lengluo';
    return 'fuzheng';
  },
};
