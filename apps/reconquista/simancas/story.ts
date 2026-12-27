import { tx } from '../../../shared/i18n';

/** The real events, folded until somebody wants them, and what the game invents. */
export const STORY: { name: string; year: string; text: string }[] = [
  {
    name: tx('哈里发亲征', 'The caliph marches'),
    year: '939',
    text: tx(
      '科尔多瓦的阿卜杜拉赫曼三世 929 年自称哈里发。萨拉戈萨总督倒向莱昂后，他先逼萨拉戈萨归顺，又让纳瓦拉的托达称臣，再率大军直指杜罗河。',
      'Abd al-Rahman III of Córdoba had called himself caliph since 929. When the governor of Zaragoza went over to León, he forced the city back, made Toda of Navarre his vassal, and then led a great army to the Duero.',
    ),
  },
  {
    name: tx('三方联军', 'The allies'),
    year: '939',
    text: tx(
      '莱昂国王拉米罗二世，卡斯蒂利亚伯爵费尔南·冈萨雷斯，纳瓦拉国王加西亚·桑切斯一世，都派兵来了。其实他们在西曼卡斯一起打，各守一条战线、各攻一座敌堡是游戏的简化。',
      'Ramiro II of León, Count Fernán González of Castile and King García Sánchez I of Navarre all sent men. They really fought together at Simancas; a line and an enemy fort for each of them are how this game simplifies it.',
    ),
  },
  {
    name: tx('日食', 'The eclipse'),
    year: tx('939 年 7 月 19 日', '19 July 939'),
    text: tx('开战前不久发生日食，两边的史书都记了下来。', 'Shortly before the battle the sun went dark. Chronicles of both sides mention it.'),
  },
  {
    name: tx('西曼卡斯', 'Simancas'),
    year: tx('939 年夏', 'summer 939'),
    text: tx(
      '城外连打了几天，哈里发的军队败退。史书对日期和伤亡说法不一。',
      'After several days of fighting outside the city the caliph’s army fell back. The sources disagree on the dates and the losses.',
    ),
  },
  {
    name: tx('丢掉的大营', 'The lost camp'),
    year: '939',
    text: tx(
      '败军南撤时，在阿尔汉德加的山沟里又遭截击。哈里发逃了出来，王帐和里面的东西都丢了。此后他再没有亲自领兵。',
      'On the way south the beaten army was caught again in a ravine at Alhándega. The caliph escaped, but his royal camp and all it held were lost. He never led an army in person again.',
    ),
  },
  {
    name: tx('南进到托尔梅斯河', 'On to the Tormes'),
    year: '939–941',
    text: tx(
      '莱昂趁势向南，在萨拉曼卡、莱德斯马一带安置居民。后来费尔南·冈萨雷斯为卡斯蒂利亚争自主，盟友又成了对手。',
      'León pushed on and settled people around Salamanca and Ledesma. Later Fernán González sought independence for Castile, and the ally became a rival.',
    ),
  },
];
