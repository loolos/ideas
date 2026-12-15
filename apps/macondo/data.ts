// Content for the insomnia-plague game. All text is an original summary of
// episodes from Gabriel García Márquez's "One Hundred Years of Solitude"
// (chapter 3); nothing is quoted from a translation.

export interface Thing {
  id: string;
  emoji: string;
  name: string;
  /** 'thing' = object or sign, 'person' = a townsperson. */
  kind: 'thing' | 'person';
  /** What this is in the novel: shown on the info card. */
  story: string;
  /** The correct label. Wrong choices are drawn from other things' labels. */
  label: string;
}

export const THINGS: Thing[] = [
  {
    id: 'cow',
    emoji: '🐄',
    name: '牛',
    kind: 'thing',
    story:
      '书里最有名的一块标签就挂在牛脖子上。人们后来不光忘了东西叫什么，还忘了它有什么用，于是标签越写越长：这是牛，每天早上要挤奶，奶煮开了兑进咖啡，才有牛奶咖啡。',
    label: '这是牛，每天早上要挤奶，奶煮开兑咖啡',
  },
  {
    id: 'anvil',
    emoji: '⚒️',
    name: '砧子',
    kind: 'thing',
    story:
      '奥雷里亚诺在银器作坊里干活时，突然想不起手边这块铁叫什么。父亲告诉他叫“砧子”，他就写在纸条上贴到砧子底座上。这是全镇第一张标签，也是他发现大家正在失去记忆的时刻。',
    label: '这是砧子，打银器时垫在下面',
  },
  {
    id: 'clock',
    emoji: '🕰️',
    name: '钟',
    kind: 'thing',
    story:
      '奥雷里亚诺想出办法后，用蘸了墨水的小刷子给家里每样东西写上名字：桌子、椅子、钟、门、墙、床、锅。在一个没人睡觉的镇子里，钟成了唯一还在提醒“一天过去了”的东西。',
    label: '这是钟，告诉人现在是几点',
  },
  {
    id: 'candy',
    emoji: '🍭',
    name: '糖果小动物',
    kind: 'thing',
    story:
      '乌尔苏拉做糖果小动物（小公鸡、小鱼）拿到街上卖，这是家里的一门好生意。可失眠症藏在糖里，孩子大人吃了全都染上，瘟疫就这样从布恩迪亚家传遍了全镇。',
    label: '这是糖果小动物，乌尔苏拉做来卖的',
  },
  {
    id: 'macondo',
    emoji: '🪧',
    name: '“马孔多”路牌',
    kind: 'thing',
    story:
      '镇口进沼泽的路边立了一块大牌子，写着“马孔多”。万一大家连自己住在哪儿都忘了，至少还有这块牌子。',
    label: '马孔多（这是我们镇子的名字）',
  },
  {
    id: 'god',
    emoji: '⛪',
    name: '“上帝存在”',
    kind: 'thing',
    story:
      '主街上挂着另一块更大的牌子：“上帝存在”。人们怕自己连信仰都会忘掉，就把它也写下来挂在最显眼的地方。这块牌子是书里最让人记住的画面之一。',
    label: '上帝存在',
  },
  {
    id: 'founder',
    emoji: '🧔',
    name: '何塞·阿尔卡蒂奥·布恩迪亚',
    kind: 'person',
    story:
      '马孔多的创建者，一个痴迷发明和炼金的家长。瘟疫来时，他带头给全镇所有东西贴标签，后来还想造一台“记忆机器”：一部会转的字典，每天早上把一辈子学会的东西重新复习一遍。',
    label: '这是何塞·阿尔卡蒂奥·布恩迪亚，建了马孔多',
  },
  {
    id: 'ursula',
    emoji: '👵',
    name: '乌尔苏拉',
    kind: 'person',
    story:
      '何塞·阿尔卡蒂奥的妻子，整个家族一百年里真正撑着家的人。她勤快、务实，靠做糖果小动物赚钱，也因此无意中把瘟疫卖给了全镇。',
    label: '这是乌尔苏拉，他的妻子，管着整个家',
  },
  {
    id: 'aureliano',
    emoji: '🧑‍🔧',
    name: '奥雷里亚诺',
    kind: 'person',
    story:
      '布恩迪亚家的二儿子，沉默、专注，在作坊里做银器。是他想出了贴标签这个办法。后来他会成为书里最有名的人物：发动了三十二次起义的奥雷里亚诺上校。',
    label: '这是奥雷里亚诺，做银器的，想出了标签',
  },
  {
    id: 'rebeca',
    emoji: '👧',
    name: '雷贝卡',
    kind: 'person',
    story:
      '一个十一岁的孤女，被人送到布恩迪亚家，带着一个装着父母骨头、走路时咔咔作响的布袋。她不说话，偷吃泥土和墙上的石灰。瘟疫就是跟着她来到马孔多的。家里收养了她，后来她成了家里的女儿。',
    label: '这是雷贝卡，我们收养的女儿',
  },
  {
    id: 'visitacion',
    emoji: '👩',
    name: '维希塔西翁',
    kind: 'person',
    story:
      '布恩迪亚家的印第安女仆。她和弟弟卡塔乌雷原本是瓜希拉的王族，正是为了逃离老家的失眠症才流落到马孔多。她在雷贝卡眼中一眼认出了这种病，也是她警告大家：最可怕的不是睡不着，而是遗忘。',
    label: '这是维希塔西翁，家里的女仆，认得这种病',
  },
  {
    id: 'pilar',
    emoji: '🃏',
    name: '皮拉尔·特尔内拉',
    kind: 'person',
    story:
      '镇上会用纸牌算命的女人，和布恩迪亚家纠缠很深。失眠症最严重时，她反过来用纸牌“算过去”：告诉人们你父亲是四月初来的那个黑皮肤男人，你母亲是左手戴金戒指的那个女人。',
    label: '这是皮拉尔，会用纸牌算出过去',
  },
];

export interface Chapter {
  title: string;
  paragraphs: string[];
}

export const PROLOGUE: Chapter[] = [
  {
    title: '马孔多',
    paragraphs: [
      '《百年孤独》写的是一个叫马孔多的小镇，和建立它的布恩迪亚家族七代人的一百年。',
      '小镇刚建起来时只有二十来户人家，挨着一条清澈的河。创建者何塞·阿尔卡蒂奥·布恩迪亚和妻子乌尔苏拉带着孩子住在这里。每年三月，一个叫梅尔基亚德斯的吉卜赛老人会带来磁铁、放大镜和冰块这样的新奇玩意儿。',
    ],
  },
  {
    title: '瘟疫是怎么来的',
    paragraphs: [
      '一天，有人把十一岁的孤女雷贝卡送到布恩迪亚家。她带着一袋父母的骨头，不说话，偷吃泥土。',
      '家里的印第安女仆维希塔西翁看见她的眼睛，吓坏了：这是她当年逃出故乡时躲的那种病，失眠症。',
      '得了这种病的人再也睡不着，也不觉得累。真正可怕的在后面：失眠久了，人会慢慢忘掉东西的名字，再忘掉它们的用途，忘掉身边的人是谁，最后连自己是谁都忘了。',
    ],
  },
  {
    title: '怎么玩',
    paragraphs: [
      '你在马孔多，瘟疫已经开始。每天你有几滴墨水，可以给一样东西或一个人贴上标签。',
      '点开卡片先看看它在书里的故事，再挑出写对的那张标签。没贴标签的，每晚都会被忘掉一点；忘光了，就变成一个问号。',
      '撑过六个夜晚，看看你能替小镇留住多少记忆。',
    ],
  },
];

/** Story shown at the start of each day (index 0 = day 1). */
export const DAYS: Chapter[] = [
  {
    title: '第一天：没有人睡觉',
    paragraphs: [
      '起初谁也不担心。不睡觉多好啊，能干的活更多了。乌尔苏拉的糖果小动物照常卖到街上，失眠症也跟着糖果进了每户人家。',
    ],
  },
  {
    title: '第二天：砧子叫什么',
    paragraphs: [
      '奥雷里亚诺在作坊里突然想不起砧子叫什么。他把名字写在纸条上贴了上去。这就是标签的由来。',
    ],
  },
  {
    title: '第三天：全镇贴满标签',
    paragraphs: [
      '何塞·阿尔卡蒂奥·布恩迪亚让全镇照着做。外地人进镇要摇一只小铃铛，表示自己没染病。镇口立起“马孔多”，主街挂上“上帝存在”。',
    ],
  },
  {
    title: '第四天：字也开始褪色',
    paragraphs: [
      '标签管用了一阵，可人们渐渐连字都认不得了。从今晚起，已经贴好的标签也会褪色，需要重新描一遍。',
      '皮拉尔·特尔内拉开始用纸牌替大家“算过去”。',
    ],
  },
  {
    title: '第五天：记忆机器',
    paragraphs: [
      '何塞·阿尔卡蒂奥·布恩迪亚在造一台记忆机器：一部会转的字典，每天早上把学过的一切从头复习一遍。机器帮了点忙，今天你多一滴墨水。',
    ],
  },
  {
    title: '第六天：最后一天',
    paragraphs: [
      '镇上的人已经活在一个越来越模糊的世界里。今晚过后，就看你留住了多少。',
    ],
  },
];

export const INK_PER_DAY = [3, 3, 3, 3, 4, 3];
export const MAX_MEMORY = 3;
/** From this night (1-based) on, some existing labels fade each night. */
export const FADE_FROM_NIGHT = 4;
export const FADES_PER_NIGHT = 3;

export const EPILOGUE: Chapter[] = [
  {
    title: '梅尔基亚德斯回来了',
    paragraphs: [
      '第六晚，一个提着箱子的干瘦老人摇着铃铛走进镇子。何塞·阿尔卡蒂奥·布恩迪亚已经认不出他了。',
      '老人打开箱子，给他喝了一小瓶颜色柔和的药水。记忆像灯一样亮了起来：这是梅尔基亚德斯，那个吉卜赛老朋友。大家都以为他早就死了。',
      '他确实死过，可他受不了死亡的孤独，又回来了。药水分给全镇，失眠症就此治好。',
    ],
  },
  {
    title: '后来的故事',
    paragraphs: [
      '梅尔基亚德斯在布恩迪亚家住了下来，在一间小屋里写一卷谁也看不懂的羊皮纸。',
      '一百年后，家族最后一个奥雷里亚诺终于读懂了它：上面早就写好了这个家族的全部命运。他读到最后一行时，一阵飓风把马孔多从世界上抹去了。',
      '失眠症只是这部小说里的一小段，却是整本书的缩影：一个不断遗忘、不断重复自己的家族和小镇。',
    ],
  },
];

export function verdict(saved: number, total: number): { title: string; text: string } {
  if (saved === total)
    return { title: '马孔多完好无损', text: '你守住了每一样东西、每一个人。梅尔基亚德斯来的时候，镇子还记得他的名字。' };
  if (saved >= total * 0.66)
    return { title: '大半记忆还在', text: '有些东西变成了问号，但镇子的骨架还在。药水一喝，剩下的也都回来了。' };
  if (saved >= total * 0.33)
    return { title: '雾越来越浓', text: '马孔多只剩一半还认得。幸好梅尔基亚德斯来得及时。' };
  return { title: '几乎忘光了', text: '镇上的人对着一个个问号发呆。是梅尔基亚德斯的药水把一切从头找了回来。' };
}
