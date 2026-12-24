import type { Life, Tally } from '../types';

// Hidden leanings: ren = humanity, sheng = career.
const has = (t: Tally, flag: string) => t.flags.includes(flag);

/** 艾蒂安·杜瓦尔, an invented staff officer who carries Napoleon's orders from Cairo to Waterloo. */
export const etienne: Life = {
  id: 'etienne',
  name: '艾蒂安·杜瓦尔',
  role: '拿破仑手下的参谋',
  era: '法国 · 1798—1815',
  intro: '你二十岁，字写得又快又清楚，因此进了参谋部。将军的命令，要经过你的笔才会变成枪声。',
  theme: 'empire',
  cover: 'austerlitz',
  factLabel: '史实',
  note: '艾蒂安是虚构的，他经过的战役、公报和命令都有史料可查。',
  questions: [
    {
      title: '开罗的抉择',
      year: '1798 年',
      place: '埃及·开罗',
      age: 20,
      scene: 'cairo',
      text: '波拿巴将军占领了开罗。他带来的不只是军队，还有一百多位学者。参谋部、骑兵队和学者们都缺人手。',
      options: [
        {
          label: '跟学者去测量古迹',
          result: '你爬上大金字塔量石头，在缝里摸到一截磨断的旧绳子。老学者说，将来没人记得这场仗，会记得这些图。',
          effects: { ren: 1 },
          flag: 'notes',
        },
        {
          label: '留在参谋部抄命令',
          result: '贝尔蒂埃将军看了你的字，点点头。你从此睡在地图旁边。',
          effects: { sheng: 2 },
        },
        {
          label: '去骑兵队当传令官',
          result: '你学会了在马上吃饭、睡觉和看地图。只是地图上常常没有水井。',
          effects: { sheng: 1 },
        },
      ],
      fact: '远征的学者后来编成巨著《埃及记述》。罗塞塔石碑也在 1799 年被法军发现。',
    },
    {
      title: '雅法的俘虏',
      year: '1799 年 3 月',
      place: '奥斯曼帝国·雅法（今以色列）',
      age: 21,
      scene: 'jaffa',
      text: '雅法城破，两千多人已经投降。粮食不够，将军下令全部处决。命令要你誊写，再送到海边。',
      options: [
        {
          label: '誊写，送去',
          result: '你的字仍然很清楚。回来的路上，你一直听着海浪，不敢听别的。',
          effects: { sheng: 2, ren: -2 },
        },
        {
          label: '请求换别人去送',
          result: '换了别人去送。长官没有责备你，只在本子上写了两个字：心软。',
          effects: { ren: 1, sheng: -1 },
        },
        {
          label: '拖到天黑，盼着有人改主意',
          result: '没有人改主意。那一夜，你记下了能打听到的每一个数字。',
          effects: { ren: 2, sheng: -1 },
          flag: 'notes',
        },
      ],
      fact: '处决持续了几天，人数从两千多到四千说法不一，至今仍受谴责。',
    },
    {
      title: '圣克卢的窗户',
      year: '1799 年 11 月',
      place: '法国·圣克卢（巴黎近郊）',
      age: 21,
      scene: 'brumaire',
      text: '你随将军回了国。议会里，议员们大喊「打倒独裁者」。鼓声响了，掷弹兵要进去清场。',
      options: [
        {
          label: '跟着士兵冲进去',
          result: '大厅几分钟就空了，地上留着几件红袍。有人拍了拍你的肩膀。',
          effects: { sheng: 2 },
        },
        {
          label: '守在门外，不进去',
          result: '你听见里面的喊声越来越小。共和国是什么时候没的，你说不准是哪一分钟。',
          effects: { ren: 1 },
        },
        {
          label: '替跳窗的议员扶一把',
          result: '一位老议员踩着你的肩膀下来，说：「年轻人，你站错了边。」',
          effects: { ren: 2, sheng: -1 },
        },
      ],
      fact: '雾月政变中，士兵清空了五百人院，不少议员跳窗逃走。',
    },
    {
      title: '签名簿',
      year: '1804 年',
      place: '法国·巴黎',
      age: 26,
      scene: 'register',
      text: '波拿巴要当皇帝，全国投票。没有票箱，只有两本簿子，赞成或反对，都要签上名字。上司在旁边看着。',
      options: [
        {
          label: '签赞成',
          result: '你的名字挤在一长串名字里，很难找到。这正合你意。',
          effects: { sheng: 2 },
        },
        {
          label: '签反对',
          result: '那一页几乎是空的。你的字写得太清楚，隔着桌子都能看见。',
          effects: { ren: 1, sheng: -2 },
          flag: 'no',
        },
        {
          label: '借口送信，躲开了',
          result: '你在城外骑了一整天的马。回来时，有人已经替你签了赞成。',
          effects: { ren: 1 },
        },
      ],
      fact: '官方结果：赞成三百五十二万，反对两千五百多。一般认为数字动过手脚。',
    },
    {
      title: '两万个淹死的人',
      year: '1805 年 12 月',
      place: '奥地利·奥斯特里茨（今捷克）',
      age: 27,
      scene: 'austerlitz',
      text: '奥斯特里茨大胜。公报要写：两万敌军淹死在冰湖里。你刚从湖边回来，只看见几具尸体。',
      options: [
        {
          label: '照写两万',
          result: '巴黎为这一句欢呼。多年后，还有人向你打听那片湖。',
          effects: { sheng: 2, ren: -1 },
        },
        {
          label: '写上自己数到的数目',
          result: '那一页被退回来重抄。你重抄了公报，把原来那页收进了皮包。',
          effects: { ren: 1, sheng: -1 },
          flag: 'notes',
        },
        {
          label: '写「许多人」，不写数字',
          result: '长官自己拿笔添上了两万。他没有骂你，只说你不懂公报。',
          effects: { ren: 1 },
        },
      ],
      fact: '第三十号公报真的写了两万。后来湖水抽干，只找到两具尸体。',
    },
    {
      title: '大雪',
      year: '1807 年 2 月',
      place: '普鲁士·埃劳（今俄罗斯）',
      age: 29,
      scene: 'eylau',
      text: '埃劳的雪大得看不见马头。奥热罗元帅的军团走偏了，正撞向俄军的大炮。你带着命令，也迷了路。',
      options: [
        {
          label: '顺着炮声冲过去找他们',
          result: '你找到时，整团的人已经倒在雪里，队形还是整齐的。你带回了三个活的。',
          effects: { ren: 1, sheng: 1 },
          flag: 'brave',
        },
        {
          label: '停下，先把伤兵拖到树后',
          result: '命令没有送到。那天，送到也没有用了。有七个人记得你的脸。',
          effects: { ren: 2, sheng: -1 },
        },
        {
          label: '回去报告找不到路',
          result: '你说的是实话。司令部里人人都在说实话，没有人听。',
          effects: { sheng: 1 },
        },
      ],
      fact: '不到半小时，奥热罗军团死伤约五千人。内伊叹道：「多大的屠杀，毫无结果！」',
    },
    {
      title: '一把剪刀',
      year: '1808 年 5 月',
      place: '西班牙·马德里',
      age: 30,
      scene: 'madrid',
      text: '马德里起义被镇压了。命令说，带武器的一律枪决。你核对名单：有个裁缝学徒，他的「武器」是一把剪刀。',
      options: [
        {
          label: '把他的名字划掉',
          result: '你告诉卫兵抄错了一行。那孩子跑过街角时，剪刀还别在腰上。',
          effects: { ren: 3 },
        },
        {
          label: '照名单办',
          result: '那晚山坡上点着一盏大灯笼。你后来再也没有进过裁缝店。',
          effects: { sheng: 2, ren: -2 },
        },
        {
          label: '去求将军改判',
          result: '将军在吃晚饭，叫你等一等。你等到了天亮。',
          effects: { ren: 1 },
        },
      ],
      fact: '第二天，数百人被枪决，有人只因身上带着剪刀或菜刀。戈雅画下了这一幕。',
    },
    {
      title: '烧桥的时刻',
      year: '1812 年 11 月',
      place: '俄国·别列津纳（今白俄罗斯）',
      age: 34,
      scene: 'berezina',
      text: '从莫斯科撤退，到了别列津纳河。俄军快到了，命令八点半烧桥。对岸还有几千人，冻得不肯动。',
      options: [
        {
          label: '劝工兵再等一等',
          result: '多等的半个钟头里，过来了几百人。火点着时，你转过了身。',
          effects: { ren: 2 },
        },
        {
          label: '准时点火',
          result: '桥烧得很快。军团保住了。有人在对岸喊一个名字，听着像你的。',
          effects: { sheng: 2, ren: -1 },
        },
        {
          label: '跑回对岸，把人一个个喊起来',
          result: '你喊哑了嗓子。最后跟你过桥的，有一个抱着鼓的孩子。',
          effects: { ren: 2, sheng: -1 },
          flag: 'brave',
        },
      ],
      fact: '负责架桥的埃布莱将军拖到九点前后才点火，想让掉队的人多过几个。',
    },
    {
      title: '他又回来了',
      year: '1815 年 3 月',
      place: '法国·巴黎',
      age: 37,
      scene: 'laffrey',
      text: '皇帝退位后，国王只给你半份薪水。如今皇帝逃出小岛，正朝巴黎走来。你向国王宣过誓。',
      echoes: [{ when: ['no'], text: '当年那本簿子上，你签的是反对。' }],
      options: [
        {
          label: '连夜骑马去投奔他',
          result: '他认出了你，叫对了你的名字。你忽然明白，大家为什么总是跟他走。',
          effects: { sheng: 2 },
          flag: 'rejoin',
        },
        {
          label: '守着誓言，直到国王逃走',
          result: '国王半夜坐车走了，没有告诉你们。你守着一座空宫殿，直到换旗。',
          effects: { sheng: -1, ren: 1 },
        },
        {
          label: '待在家里，等着看',
          result: '你修好了花园的篱笆。第三个星期，征召的信还是送来了。',
        },
      ],
      fact: '内伊元帅答应国王，要把拿破仑关进铁笼带回来。不到一周，他也倒戈了。',
    },
    {
      title: '最后一道命令',
      year: '1815 年 6 月 18 日',
      place: '尼德兰·滑铁卢（今比利时）',
      age: 37,
      scene: 'waterloo',
      text: '滑铁卢。参谋长已换成苏尔特。皇帝要格鲁希的三万人赶回来，命令在你手里。路很远，敌人的骑兵在游荡。',
      options: [
        {
          label: '抄三份，派三个人走三条路',
          result: '这是贝尔蒂埃教你的老办法。有一份送到了，只是已经太晚。',
          effects: { sheng: 1 },
        },
        {
          label: '照吩咐，派一个人去',
          result: '那个年轻人向你敬礼，和你二十岁时一样快活。你没有再见到他。',
          effects: { ren: -1 },
        },
        {
          label: '自己上马去送',
          result: '你把皮包塞给文书，跑进了麦田。雨后的泥，一直溅到马肚子。',
          effects: { ren: 1 },
          flag: 'ride',
        },
      ],
      fact: '格鲁希没能赶回来。拿破仑后来说：「要是贝尔蒂埃在，我不会遭此不幸。」',
    },
  ],
  endings: [
    {
      id: 'ride',
      title: '麦田里的信使',
      scene: 'e-ride',
      text: '你没有跑到。傍晚，一个农夫在麦田里找到你的马，它站着不肯走。命令还在你怀里，字迹清清楚楚。农夫不识字，把它垫在了你的头下。',
      hint: '不止一次迎着危险去，最后又亲自上马。',
      when: (t) => has(t, 'ride') && has(t, 'brave'),
    },
    {
      id: 'memoir',
      title: '皮包里的数字',
      scene: 'e-memoir',
      text: '你把皮包里的纸片整理成一本书，写下每一仗真正死了多少人。没有书商敢印。你抄了三份，寄给三个朋友。你死后四十年，其中一份印了出来。',
      hint: '公报说一套，你悄悄记下另一套。',
      when: (t) => has(t, 'notes') && (t.stats.ren ?? 0) >= 5,
    },
    {
      id: 'exile',
      title: '大洋对岸',
      scene: 'e-exile',
      text: '国王又回来了，投奔过皇帝的人都上了名单。你半夜坐船去了美洲，在河边开了一所学校，教孩子画地图。他们问地图上哪里是家，你总是先指错。',
      hint: '皇帝归来时，第一个去迎接他。',
      when: (t) => has(t, 'rejoin'),
    },
    {
      id: 'baron',
      title: '男爵先生',
      scene: 'e-baron',
      text: '你有爵位，有年金，新朝廷也用得着字写得好的人。客厅里挂着你的画像，胸前全是勋章。小孙女问哪一枚最重，你说，最重的那一枚，没有挂出来。',
      hint: '命令写得清楚，办得准时，从不多问。',
      when: (t) => (t.stats.sheng ?? 0) >= 7,
    },
    {
      id: 'halfpay',
      title: '半薪军官',
      scene: 'e-halfpay',
      text: '你领着半份薪水，每天在同一家咖啡馆坐到打烊。老兵们用糖块摆战场，总有人说，要是那天没下雨就好了。你从不争辩，只把糖块一颗颗放回罐子里。',
      hint: '没有做绝，也没有走远。',
      when: () => true,
    },
  ],
};
