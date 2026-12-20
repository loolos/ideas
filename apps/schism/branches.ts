import type { BranchId, Fill } from './types';

export interface Branch {
  id: BranchId;
  name: string;
  color: string;
  parent: BranchId | 'root';
  /** Chapter in which it splits off. */
  chapter: number;
  /** Row on the tree: negative above the trunk, positive below. */
  lane: number;
  /** Chapter after which the branch fades out. */
  endsAt?: number;
  /** Where it is today, roughly. */
  today: string;
  note: string;
}

export const BRANCHES: Branch[] = [
  {
    id: 'judaism',
    name: '拉比犹太教',
    color: '#2a9d8f',
    parent: 'root',
    chapter: 1,
    lane: -5,
    today: '全世界约 1500 万犹太人，以色列和美国最多。',
    note: '圣殿被毁后，以经文、会堂和拉比学院为中心重建的犹太教。它和基督教是同一棵根上并行的两枝，不是被取代的旧枝。',
  },
  {
    id: 'islam',
    name: '伊斯兰教',
    color: '#4f8a5b',
    parent: 'root',
    chapter: 5,
    lane: -6,
    today: '全世界约 19 亿穆斯林，是第二大宗教。多数是逊尼派，什叶派约占一成到一成五。',
    note: '7 世纪在阿拉伯半岛兴起。它自认是恢复亚伯拉罕的纯正一神信仰，尊耶稣为先知和弥赛亚，但不认他是神的儿子。它不是基督教的一个派别，树上画成从同一个亚伯拉罕之根长出的另一枝。',
  },
  {
    id: 'trunk',
    name: '大公教会 · 天主教',
    color: '#d4a017',
    parent: 'root',
    chapter: 1,
    lane: 0,
    today: '天主教今天约 14 亿人，是最大的一枝。',
    note: '1054 年以前东西方同属一个“大公教会”；树上的主干在 1054 年后指以罗马主教为首的天主教会。',
  },
  {
    id: 'arian',
    name: '阿里乌派',
    color: '#9b7bb8',
    parent: 'trunk',
    chapter: 2,
    lane: -4,
    endsAt: 5,
    today: '已消失。589 年西哥特王国改宗后逐渐式微，7 世纪后基本绝迹。',
    note: '认为圣子是被造的、低于圣父。在哥特人、汪达尔人、伦巴第人中流行了两百多年。',
  },
  {
    id: 'east',
    name: '东方教会',
    color: '#a23b2c',
    parent: 'trunk',
    chapter: 3,
    lane: -3,
    today: '亚述东方教会与古东方教会，合计约数十万人，散居伊拉克、伊朗与海外。',
    note: '常被外人叫作“聂斯托利派”，它自称“东方教会”。中世纪曾从美索不达米亚传到印度、中亚和唐朝的长安（景教）。',
  },
  {
    id: 'oriental',
    name: '东方正统教会',
    color: '#e07b39',
    parent: 'trunk',
    chapter: 4,
    lane: -2,
    today: '约 6000 万人：埃塞俄比亚、科普特（埃及）、亚美尼亚、叙利亚、厄立特里亚、印度马兰卡拉。',
    note: '不接受迦克墩公会议的教会，自称“合一性”（Miaphysite），不是外人说的“一性论”。',
  },
  {
    id: 'orthodox',
    name: '东正教',
    color: '#3b6fb6',
    parent: 'trunk',
    chapter: 8,
    lane: -1,
    today: '约 2.2 亿到 2.6 亿人，俄罗斯、乌克兰、罗马尼亚、希腊、塞尔维亚等。',
    note: '以君士坦丁堡等宗主教区为中心、使用希腊语和斯拉夫语礼仪的一枝，没有一个统管全部的首领。',
  },
  {
    id: 'waldensian',
    name: '韦尔多派',
    color: '#7a9a3a',
    parent: 'trunk',
    chapter: 10,
    lane: 8,
    today: '约 4 万人，在意大利皮埃蒙特山谷和乌拉圭、阿根廷。',
    note: '12 世纪里昂商人韦尔多发起的守贫讲道运动，被绝罚后躲进阿尔卑斯山谷，1532 年加入改革宗。',
  },
  {
    id: 'hussite',
    name: '胡斯派 · 合一弟兄会',
    color: '#8e5a9e',
    parent: 'trunk',
    chapter: 12,
    lane: 7,
    today: '后继的摩拉维亚弟兄会约 100 万人，多数在东非；捷克还有几万胡斯派教会信徒。',
    note: '波希米亚的胡斯派在战争后保住了“饼酒同领”，其中一支 1457 年成立合一弟兄会。',
  },
  {
    id: 'lutheran',
    name: '路德宗',
    color: '#3a7d44',
    parent: 'trunk',
    chapter: 14,
    lane: 6,
    today: '约 7000 万到 8000 万人，德国、北欧、美国中西部、坦桑尼亚、埃塞俄比亚。',
    note: '以路德的“唯独信心、唯独圣经”和 1530 年《奥格斯堡信条》为本。',
  },
  {
    id: 'reformed',
    name: '改革宗（加尔文宗）',
    color: '#1f4e79',
    parent: 'trunk',
    chapter: 15,
    lane: 4,
    today: '数千万到约 1 亿人：长老会、荷兰改革宗、瑞士改革宗、韩国长老会等。',
    note: '从苏黎世的茨温利和日内瓦的加尔文发展而来，强调神的主权与预定，圣餐上与路德宗分道。',
  },
  {
    id: 'anabaptist',
    name: '再洗礼派',
    color: '#a0522d',
    parent: 'reformed',
    chapter: 15,
    lane: 5,
    today: '门诺会、阿米什、胡特尔派等，约 200 万人。',
    note: '1525 年从苏黎世改革圈子里分出：只给认信的成人施洗，不当兵、不起誓，政教分开。',
  },
  {
    id: 'anglican',
    name: '圣公会',
    color: '#b03060',
    parent: 'trunk',
    chapter: 16,
    lane: 1,
    today: '普世圣公宗约 8500 万人，英格兰、尼日利亚、乌干达、澳大利亚、美国等。',
    note: '由王权和国会脱离罗马而成，礼仪保留主教制，神学走中间路线；内部有高教会、低教会、广教会。',
  },
  {
    id: 'nonconformist',
    name: '不从国教者',
    color: '#6a5acd',
    parent: 'anglican',
    chapter: 19,
    lane: 3,
    today: '浸信会、公理会、贵格会等后来遍布世界，浸信会规模最大。',
    note: '1662 年后拒绝《公祷书》与主教制、被逐出国教会的各派。',
  },
  {
    id: 'methodist',
    name: '卫理宗',
    color: '#d0587e',
    parent: 'anglican',
    chapter: 20,
    lane: 2,
    today: '世界卫理公会协会口径约 8000 万人，美国、英国、韩国、非洲。',
    note: '约翰·卫斯理在国教会内发起的复兴运动，他死后脱离国教会。',
  },
  {
    id: 'lds',
    name: '末世圣徒（摩门教）',
    color: '#5b7f95',
    parent: 'trunk',
    chapter: 21,
    lane: 9,
    today: '最大的“耶稣基督后期圣徒教会”自称约 1700 万成员，一半以上在美国以外；留在中西部的“基督社区”约 25 万人。',
    note: '1830 年约瑟·斯密在美国纽约州创立。它自认是使徒时代原始教会的“复兴”，不属于天主教、东正教或新教任何一枝；因为不接受三位一体，多数基督教会不把它算作基督教，它自己则坚持自己是基督徒。',
  },
];

export const BRANCH: Record<BranchId, Branch> = Object.fromEntries(BRANCHES.map((b) => [b.id, b])) as Record<BranchId, Branch>;

/** Fill colours for map states; islam is also a branch but keeps a soft map colour. */
const OTHER: Partial<Record<Fill, { color: string; name: string }>> = {
  none: { color: 'var(--sc-land)', name: '尚无教会' },
  islam: { color: 'var(--sc-islam)', name: '伊斯兰统治' },
  rome: { color: '#9c7a1c', name: '支持罗马教宗' },
  avignon: { color: '#5d7fb8', name: '支持阿维尼翁教宗' },
  iconoclast: { color: '#8a8f99', name: '皇帝禁圣像（730–787、815–843）' },
  iconodule: { color: '#c9853a', name: '拒绝禁圣像' },
};

export function fillColor(f: Fill): string {
  return OTHER[f]?.color ?? BRANCH[f as BranchId].color;
}

export function fillName(f: Fill): string {
  return OTHER[f]?.name ?? BRANCH[f as BranchId].name;
}
