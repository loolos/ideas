import type { Person } from './types';

const BLACK = '#2b2b2b';
const DARK = '#4a3424';
const BLUE = '#2f4fa3';

/** Volume 2: the Bourbons of France (more people join as the volume grows). */
export const BOURBON: Person[] = [
  {
    id: 'henry4France', name: '亨利四世', orig: 'Henry IV of France', sex: 'm', dynasty: 'bourbon', born: 1553, died: 1610,
    reign: '纳瓦拉国王 1572–1610；法国国王 1589–1610', spouses: ['marieMedici'], epithet: '好国王亨利',
    bio: '波旁王朝的第一位法国国王。原是新教徒，为了巴黎改信天主教，据说说过「巴黎值得一场弥撒」。1610 年在巴黎街头被刺杀。',
    look: { hair: DARK, hairStyle: 'short', beard: 'full', hat: 'crown', collar: 'ruff', coat: BLUE },
  },
  {
    id: 'marieMedici', name: '玛丽·德·美第奇', orig: 'Marie de’ Medici', sex: 'f', dynasty: 'noble', born: 1575, died: 1642,
    reign: '法国王后 1600–1610；摄政 1610–1617', spouses: ['henry4France'],
    bio: '佛罗伦萨美第奇家族的女儿，亨利四世的第二任妻子。丈夫遇刺后替儿子路易十三摄政，后来和儿子翻脸，死在流亡中。',
    look: { hair: DARK, collar: 'ruff', coat: BLACK, extra: ['pearls', 'wide'] },
  },
  {
    id: 'louis13', name: '路易十三', orig: 'Louis XIII of France', sex: 'm', dynasty: 'bourbon', born: 1601, died: 1643,
    reign: '法国国王 1610–1643', father: 'henry4France', mother: 'marieMedici', spouses: ['anneAustria'], epithet: '正义者',
    bio: '8 岁即位，14 岁娶西班牙公主安娜。重用枢机主教黎塞留。结婚 23 年后才有了儿子路易十四。',
    look: { hair: DARK, hairStyle: 'long', beard: 'goatee', hat: 'crown', collar: 'plain', coat: BLUE },
  },
  {
    id: 'anneAustria', name: '奥地利的安妮', orig: 'Anne of Austria', sex: 'f', dynasty: 'habsburg', born: 1601, died: 1666,
    reign: '法国王后 1615–1643；摄政 1643–1651', father: 'philip3', mother: 'margaretStyria', spouses: ['louis13'],
    bio: '西班牙腓力三世的长女，叫「奥地利的」是因为她出身哈布斯堡家族。和路易十三同年同月出生，14 岁和他成婚。丈夫死后替 4 岁的路易十四摄政。',
    look: { hair: '#b5532a', hairStyle: 'curly', collar: 'square', coat: BLACK, extra: ['pearls'] },
  },
  {
    id: 'louis14', name: '路易十四', orig: 'Louis XIV of France', sex: 'm', dynasty: 'bourbon', born: 1638, died: 1715,
    reign: '法国国王 1643–1715', father: 'louis13', mother: 'anneAustria', spouses: ['mariaTheresaSpain'], epithet: '太阳王',
    bio: '4 岁即位，在位 72 年，欧洲史上最长。修了凡尔赛宫。母亲和妻子都是西班牙公主，所以他一直盯着西班牙王位。',
    look: { hair: '#2a1a10', hairStyle: 'curly', hat: 'crown', collar: 'fur', coat: BLUE },
  },
];
