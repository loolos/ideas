import { has } from '../engine';
import type { CharacterDef } from '../types';

export const pinger: CharacterDef = {
  id: 'pinger',
  name: '平儿',
  epithet: '俏平儿',
  mechanic: '夹在中间的人',
  howTo:
    '你是凤姐的陪房丫头，又是琏二爷的屋里人。一头是辣手的奶奶，一头是不着调的二爷，底下还有一府的人看着你。八回里每一回三种做法：替奶奶办事，替旁人留情，还是自己拿个主意。',
  stats: [
    { key: 'zhong', label: '忠主', max: 100 },
    { key: 'ren', label: '人缘', max: 100 },
    { key: 'zhi', label: '主见', max: 100 },
  ],
  initial: { zhong: 40, ren: 40, zhi: 20 },
  whisper: (run) => (run.stats.ren <= 25 ? '你走过下房，听见婆子们压低了声音说：「平姑娘如今也跟奶奶一个样了。」' : null),
  events: [
    {
      id: 'toufa',
      title: '俏平儿软语救贾琏',
      chapter: '第二十一回',
      text: '巧姐出痘，二爷在外书房斋戒了些日子才搬回来。你收拾他的铺盖，从枕套里抖出一绺青丝来。二爷一把抢了过去，你笑着不给。',
      options: [
        {
          label: '替他藏起来，在奶奶跟前瞒过去',
          canon: true,
          result: '凤姐进来问可少了什么、多了什么，你笑说连一件也不多。二爷背地里说你是个好的。',
          effects: { ren: 6, zhong: -2 },
        },
        {
          label: '交给奶奶',
          result: '凤姐冷笑一声，二爷挨了半夜的骂，从此看你的眼神也冷了。',
          effects: { zhong: 8, ren: -6 },
        },
        {
          label: '烧了它，谁也不告诉',
          result: '一绺头发在灯上嗤的一声没了。二爷愣了半日，到底没说话。',
          effects: { zhi: 6 },
        },
      ],
    },
    {
      id: 'pocu',
      title: '变生不测凤姐泼醋',
      chapter: '第四十四回',
      text: '凤姐生日，二爷趁空同鲍二家的鬼混，被凤姐撞破。凤姐不敢打二爷，回手先打了你两下，二爷也踹了你一脚。你委屈得要寻死。',
      options: [
        {
          label: '跟着李纨去了园子，在怡红院里理妆',
          canon: true,
          result: '宝玉替你挑了玉簪花棒的粉，又剪了一枝并蒂秋蕙替你簪上。第二日老太太叫凤姐和二爷都给你赔了不是。',
          effects: { ren: 6 },
        },
        {
          label: '忍着，回去伺候奶奶',
          result: '你红着眼睛替凤姐卸了妆，凤姐看了你半日，叹了一声。',
          effects: { zhong: 8 },
        },
        {
          label: '去老太太跟前哭诉',
          result: '老太太当场叫了凤姐和二爷来，骂了一顿。凤姐脸上下不来，以后待你客气了，也远了。',
          effects: { zhi: 6, zhong: -4 },
        },
      ],
    },
    {
      id: 'lijia',
      title: '帮三姑娘理家',
      chapter: '第五十五回',
      text: '凤姐小月，探春理家。下人们都想看三姑娘的笑话，凤姐也叫你去探探虚实。探春当着众人驳了凤姐的几件旧例，有人偷眼看你。',
      options: [
        {
          label: '处处替三姑娘说话',
          canon: true,
          result: '你回去对凤姐说：三姑娘是个厉害的，奶奶倒该帮着她才是。凤姐笑说：「好丫头，你倒明白。」',
          effects: { ren: 6, zhong: 2 },
        },
        {
          label: '只听不说，回去一五一十学给奶奶',
          result: '凤姐听完，脸色不大好看。探春那边以后防着你些。',
          effects: { zhong: 6, ren: -4 },
        },
        {
          label: '自己出主意，帮着省下几项开销',
          result: '探春点头说平儿倒有些见识，众人从此不敢小看你。',
          effects: { zhi: 8 },
        },
      ],
    },
    {
      id: 'juean',
      title: '判冤决狱平儿行权',
      chapter: '第六十一回',
      text: '王夫人房里丢了玫瑰露，又牵出茯苓霜来，柳家的被扣了。你心里明白，东西是彩云偷给贾环的，若是查到底，又要伤了探春的体面。',
      options: [
        {
          label: '叫宝玉应下来，息事宁人',
          canon: true,
          result: '宝玉一口认了，说是他要来顽的。柳家的放了出来，彩云也不必挨打，三姑娘的脸面也保住了。',
          effects: { ren: 8 },
        },
        {
          label: '回奶奶，照实查办',
          result: '凤姐要叫人跪在瓷瓦子上审。你忙说也不必太狠，到底彩云被撵了出去。',
          effects: { zhong: 6, ren: -6 },
        },
        {
          label: '把彩云叫来，私下了结',
          result: '彩云哭着认了，把剩下的东西交了出来。这事就这么悄悄过去了。',
          effects: { zhi: 8, ren: 2 },
        },
      ],
    },
    {
      id: 'erjie',
      title: '尤二姐',
      chapter: '第六十九回',
      text: '尤二姐被凤姐接进府来，表面上姐姐妹妹的，背地里饭也不给吃饱。秋桐天天在窗外骂。你看着她一天天瘦下去。',
      options: [
        {
          label: '偷偷拿了饭菜去给她',
          canon: true,
          result: '你趁没人，在园子里给她端去一碗热汤。二姐拉着你的手哭。后来被秋桐看见，告到凤姐那里，你挨了一顿骂。',
          effects: { ren: 8, zhong: -4 },
        },
        {
          label: '不敢违了奶奶，装作不知',
          result: '二姐托人来找你，你推说身上不好，没去。',
          effects: { zhong: 6, ren: -4 },
        },
        {
          label: '去回老太太，请个好大夫',
          result: '老太太派了大夫来，二姐的病缓了几日。凤姐知道是你，好几日没叫你进屋。',
          effects: { zhi: 8, zhong: -6 },
        },
      ],
    },
    {
      id: 'shixin',
      title: '凤姐力诎失人心',
      chapter: '第一百一十回',
      text: '老太太没了，凤姐病着还要料理丧事，可银子不凑手，下人们支使不动。二爷冷眼看着，一句话也不帮。',
      options: [
        {
          label: '替奶奶跑前跑后，四处求情',
          canon: true,
          result: '你一个个去求那些管事的，好话说尽。丧事到底办了下来，凤姐却累得吐了血。',
          effects: { zhong: 8 },
        },
        {
          label: '劝二爷出头',
          result: '二爷被你说动了，出来张罗了几件事。凤姐知道了，没说什么。',
          effects: { ren: 4, zhi: 4 },
        },
        {
          label: '拿出自己的体己贴补',
          result: '你把攒下的几十两银子都拿了出来。凤姐握着你的手：「我知道你。」',
          effects: { zhong: 6, ren: 4 },
        },
      ],
    },
    {
      id: 'qiaojie',
      title: '救巧姐',
      chapter: '第一百一十八至一百一十九回',
      text: '凤姐没了，二爷又出了远门。王仁、贾环、贾芸几个，竟商量着把巧姐卖给外藩做丫头，邢夫人也被说动了。巧姐抱着你哭。',
      options: [
        {
          label: '求刘姥姥，把巧姐藏到乡下去',
          canon: true,
          result: '刘姥姥带着巧姐和你，坐车出了城，躲到乡下她家里去了。',
          effects: { zhong: 6, ren: 4 },
        },
        {
          label: '去求太太做主',
          result: '王夫人听了大怒，叫人把那几个人都骂了一顿。巧姐算是保住了，可邢夫人恨上了你。',
          effects: { zhi: 4, ren: -2 },
        },
        {
          label: '拿出体己，打点外头的人',
          result: '你把能当的都当了，托人去外藩那里搅了这桩买卖。',
          effects: { zhi: 6 },
        },
      ],
    },
    {
      id: 'fuzheng',
      title: '扶正之议',
      chapter: '第一百二十回',
      text: '二爷回来，知道是你救了巧姐，当着众人说要把你扶了正。',
      options: [
        {
          label: '谢过二爷，应下来',
          canon: true,
          result: '你磕了头。巧姐过来叫了你一声，你一把搂住了她。',
          effects: { zhong: 2 },
        },
        {
          label: '推辞，只求守着巧姐',
          result: '「我是奶奶的人，奶奶不在了，我就守着姐儿。」二爷叹了口气，没再勉强。',
          effects: { zhong: 4 },
          flag: 'ci',
        },
        {
          label: '求二爷放你出府，自己过日子',
          result: '二爷愣了半日，到底写了一张文书给你。',
          effects: { zhi: 6 },
          flag: 'li',
        },
      ],
    },
  ],
  endings: [
    {
      id: 'fuzheng',
      title: '扶正',
      source: '程高本',
      basis: '第一百二十回',
      hint: '每回选标着「原作」的。',
      text: '你做了琏二奶奶。府里的旧人都说，平姑娘当家，比从前宽厚多了。巧姐嫁到乡下周家去，你亲自送了嫁妆，回来时在凤姐从前的屋里站了很久。',
      verse: '一生夹在两头里，到底平平安安过。',
    },
    {
      id: 'shouqiao',
      title: '守着巧姐',
      source: '架空',
      basis: '推掉扶正、只守着巧姐时可得',
      hint: '每回选标着「原作」的，只是「扶正之议」选「推辞，只求守着巧姐」。',
      text: '你没有扶正，跟着巧姐去了乡下。她嫁了人，你就住在她家隔壁，教她理家、看账，就像当年凤姐教你一样。巧姐的孩子叫你「平婆婆」，你笑得眼睛都眯起来。',
      verse: '一点痴心报故主，乡间灯火照平生。',
    },
    {
      id: 'zili',
      title: '自立门户',
      source: '架空',
      basis: '求二爷放你出府时可得',
      hint: '每回选标着「原作」的，只是「扶正之议」选「求二爷放你出府，自己过日子」。',
      text: '你拿着文书出了府，用那些年学来的本事替人管账。没几年，城里好几家铺子都请你去理家。有人说你像极了当年的琏二奶奶，你说：「不像。她算计人，我只算账。」',
      verse: '一纸放书天地宽，从今只算自家账。',
    },
    {
      id: 'lengluo',
      title: '冷落',
      source: '架空',
      basis: '一味替奶奶办事、失了人心时',
      hint: '每回选标着「原作」的，只是「帮三姑娘理家」选「只听不说，回去一五一十学给奶奶」，「判冤决狱平儿行权」选「回奶奶，照实查办」，「尤二姐」选「不敢违了奶奶，装作不知」，「救巧姐」选「去求太太做主」。',
      text: '二爷到底没扶你，扶了秋桐。府里的下人记着你当年跟着奶奶的那些事，见了你都绕着走。你搬到后院一间小屋里，每天替巧姐做针线，做到天黑。',
      verse: '替人作嫁半生忙，冷月孤灯照空房。',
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
