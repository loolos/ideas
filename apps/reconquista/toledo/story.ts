import { tx } from '../../../shared/i18n';

/** The real events, folded until somebody wants them, and what the game invents. */
export const STORY: { name: string; year: string; text: string }[] = [
  {
    name: tx('在托莱多避难的国王', 'A king in exile'),
    year: '1072',
    text: tx(
      '阿方索六世输给哥哥桑乔，逃到托莱多，受那里的泰法国王马蒙庇护。同年桑乔被杀，他回去继承了莱昂和卡斯蒂利亚。',
      'Beaten by his brother Sancho, Alfonso VI found shelter in Toledo with its king, al-Mamun. Sancho was killed that same year, and Alfonso went home to rule both León and Castile.',
    ),
  },
  {
    name: tx('收贡金', 'Tribute'),
    year: tx('1070 年代起', 'from the 1070s'),
    text: tx(
      '哈里发国碎成许多泰法小国，互相争斗。阿方索向它们收贡金，叫“帕里亚”：交钱就保护你，不交就来打。',
      'The caliphate had broken into quarrelling taifa kingdoms. Alfonso made them pay parias: money for protection, or war.',
    ),
  },
  {
    name: tx('托莱多开城', 'Toledo opens its gates'),
    year: '1085',
    text: tx(
      '托莱多国王卡迪尔不得人心，1079 年靠阿方索才复位。1084 年秋，阿方索的军队在城南扎营；次年 5 月 6 日谈妥条件，25 日他进了城。卡迪尔后来被送去巴伦西亚当国王。',
      'Toledo’s unpopular king al-Qadir owed his throne to Alfonso since 1079. In autumn 1084 Alfonso camped south of the city. Terms were agreed on 6 May 1085 and he entered on the 25th. Al-Qadir was later made king of Valencia.',
    ),
  },
  {
    name: tx('请来穆拉比特', 'Calling the Almoravids'),
    year: '1086',
    text: tx(
      '托莱多一丢，泰法国王们慌了，塞维利亚等国向北非的穆拉比特求援。相传塞维利亚国王说：宁可去非洲赶骆驼，也不在卡斯蒂利亚放猪。优素福的大军在阿尔赫西拉斯登陆，10 月在萨拉卡大败阿方索。',
      'The fall of Toledo frightened the taifa kings, and Seville and others called in the Almoravids of North Africa. Better a camel-driver in Africa than a swineherd in Castile, its king is said to have remarked. Yusuf landed at Algeciras and crushed Alfonso at Sagrajas in October.',
    ),
  },
  {
    name: tx('托莱多守住了', 'Toledo holds'),
    year: '1090',
    text: tx(
      '优素福后来围过托莱多，没有攻下。穆拉比特转而吞掉请他们来的泰法，1091 年拿下塞维利亚。托莱多再没有丢。',
      'Yusuf later besieged Toledo and failed. The Almoravids swallowed the taifas that had invited them instead, Seville in 1091. Toledo was never lost again.',
    ),
  },
  {
    name: tx('游戏里的简化', 'What the game simplifies'),
    year: '',
    text: tx(
      '阿方索没有占领过巴达霍斯、科尔多瓦和巴伦西亚，当时科尔多瓦属于塞维利亚。大军也没有分三路直扑托莱多，围城是几年以后的事。',
      'Alfonso never held Badajoz, Córdoba or Valencia; Córdoba belonged to Seville. Nor did the Almoravids march on Toledo by three roads: the siege came years later.',
    ),
  },
];
