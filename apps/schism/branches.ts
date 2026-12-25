import { tx } from '../../shared/i18n';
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
    name: tx('拉比犹太教', 'Rabbinic Judaism'),
    color: '#2a9d8f',
    parent: 'root',
    chapter: 1,
    lane: -5,
    today: tx('全世界约 1500 万犹太人，以色列和美国最多。', 'About 15 million Jews worldwide, most in Israel and the United States.'),
    note: tx('圣殿被毁后，以经文、会堂和拉比学院为中心重建的犹太教。它和基督教是同一棵根上并行的两枝，不是被取代的旧枝。', 'Judaism as rebuilt around scripture, synagogue and rabbinic academies after the Temple fell. It and Christianity are two parallel branches from one root; it is not an old branch that was replaced.'),
  },
  {
    id: 'islam',
    name: tx('伊斯兰教', 'Islam'),
    color: '#4f8a5b',
    parent: 'root',
    chapter: 5,
    lane: -6,
    today: tx('全世界约 19 亿穆斯林，是第二大宗教。多数是逊尼派，什叶派约占一成到一成五。', 'About 1.9 billion Muslims, the second largest religion. Most are Sunni; Shia are some 10–15 percent.'),
    note: tx('7 世纪在阿拉伯半岛兴起。它自认是恢复亚伯拉罕的纯正一神信仰，尊耶稣为先知和弥赛亚，但不认他是神的儿子。它不是基督教的一个派别，树上画成从同一个亚伯拉罕之根长出的另一枝。', 'It arose in Arabia in the 7th century. It sees itself as restoring Abraham’s pure faith in one God. It honours Jesus as prophet and Messiah, but not as God’s son. It is not a Christian denomination, so the tree shows another branch from the same root of Abraham.'),
  },
  {
    id: 'trunk',
    name: tx('大公教会 · 天主教', 'The Catholic Church'),
    color: '#d4a017',
    parent: 'root',
    chapter: 1,
    lane: 0,
    today: tx('天主教今天约 14 亿人，是最大的一枝。', 'About 1.4 billion Catholics today, the largest branch.'),
    note: tx('1054 年以前东西方同属一个“大公教会”；树上的主干在 1054 年后指以罗马主教为首的天主教会。', 'Before 1054 East and West belonged to one “catholic”, that is universal, church. After 1054 the trunk on this tree stands for the Catholic Church under the Bishop of Rome.'),
  },
  {
    id: 'arian',
    name: tx('阿里乌派', 'Arians'),
    color: '#9b7bb8',
    parent: 'trunk',
    chapter: 2,
    lane: -4,
    endsAt: 5,
    today: tx('已消失。589 年西哥特王国改宗后逐渐式微，7 世纪后基本绝迹。', 'Gone. They declined after the Visigothic kingdom converted in 589, and had all but vanished after the 7th century.'),
    note: tx('认为圣子是被造的、低于圣父。在哥特人、汪达尔人、伦巴第人中流行了两百多年。', 'They held that the Son was created and lower than the Father. Their faith lived on for over two hundred years among Goths, Vandals and Lombards.'),
  },
  {
    id: 'east',
    name: tx('东方教会', 'Church of the East'),
    color: '#a23b2c',
    parent: 'trunk',
    chapter: 3,
    lane: -3,
    today: tx('亚述东方教会与古东方教会，合计约数十万人，散居伊拉克、伊朗与海外。', 'The Assyrian Church of the East and the Ancient Church of the East: a few hundred thousand people in Iraq, Iran and abroad.'),
    note: tx('常被外人叫作“聂斯托利派”，它自称“东方教会”。中世纪曾从美索不达米亚传到印度、中亚和唐朝的长安（景教）。', 'Outsiders often called it “Nestorian”; it calls itself the Church of the East. In the Middle Ages it reached India, Central Asia and Chang’an, the capital of Tang China.'),
  },
  {
    id: 'oriental',
    name: tx('东方正统教会', 'Oriental Orthodox churches'),
    color: '#e07b39',
    parent: 'trunk',
    chapter: 4,
    lane: -2,
    today: tx('约 6000 万人：埃塞俄比亚、科普特（埃及）、亚美尼亚、叙利亚、厄立特里亚、印度马兰卡拉。', 'About 60 million: Ethiopian, Coptic (Egypt), Armenian, Syriac, Eritrean, and Malankara in India.'),
    note: tx('不接受迦克墩公会议的教会，自称“合一性”（Miaphysite），不是外人说的“一性论”。', 'The churches that did not accept the Council of Chalcedon. They call themselves Miaphysite (“one united nature”), not “Monophysite” as outsiders say.'),
  },
  {
    id: 'orthodox',
    name: tx('东正教', 'Eastern Orthodox Church'),
    color: '#3b6fb6',
    parent: 'trunk',
    chapter: 8,
    lane: -1,
    today: tx('约 2.2 亿到 2.6 亿人，俄罗斯、乌克兰、罗马尼亚、希腊、塞尔维亚等。', 'About 220 to 260 million people in Russia, Ukraine, Romania, Greece, Serbia and elsewhere.'),
    note: tx('以君士坦丁堡等宗主教区为中心、使用希腊语和斯拉夫语礼仪的一枝，没有一个统管全部的首领。', 'The branch around Constantinople and other patriarchates, with Greek and Slavonic liturgies and no single head over all.'),
  },
  {
    id: 'waldensian',
    name: tx('韦尔多派', 'Waldensians'),
    color: '#7a9a3a',
    parent: 'trunk',
    chapter: 10,
    lane: 8,
    today: tx('约 4 万人，在意大利皮埃蒙特山谷和乌拉圭、阿根廷。', 'About 40,000, in the valleys of Piedmont in Italy, and in Uruguay and Argentina.'),
    note: tx('12 世纪里昂商人韦尔多发起的守贫讲道运动，被绝罚后躲进阿尔卑斯山谷，1532 年加入改革宗。', 'A movement of poverty and preaching begun by Waldo, a merchant of Lyon, in the 12th century. Excommunicated, they hid in Alpine valleys and joined the Reformed in 1532.'),
  },
  {
    id: 'hussite',
    name: tx('胡斯派 · 合一弟兄会', 'Hussites · Unity of the Brethren'),
    color: '#8e5a9e',
    parent: 'trunk',
    chapter: 12,
    lane: 7,
    today: tx('后继的摩拉维亚弟兄会约 100 万人，多数在东非；捷克还有几万胡斯派教会信徒。', 'Their heirs, the Moravian Church, number about a million, most in East Africa. Tens of thousands belong to the Hussite Church in Czechia.'),
    note: tx('波希米亚的胡斯派在战争后保住了“饼酒同领”，其中一支 1457 年成立合一弟兄会。', 'After the wars the Hussites of Bohemia kept communion in both bread and wine. One group founded the Unity of the Brethren in 1457.'),
  },
  {
    id: 'lutheran',
    name: tx('路德宗', 'Lutherans'),
    color: '#3a7d44',
    parent: 'trunk',
    chapter: 14,
    lane: 6,
    today: tx('约 7000 万到 8000 万人，德国、北欧、美国中西部、坦桑尼亚、埃塞俄比亚。', 'About 70 to 80 million, in Germany, the Nordic countries, the American Midwest, Tanzania and Ethiopia.'),
    note: tx('以路德的“唯独信心、唯独圣经”和 1530 年《奥格斯堡信条》为本。', 'Founded on Luther’s “faith alone, scripture alone” and the Augsburg Confession of 1530.'),
  },
  {
    id: 'reformed',
    name: tx('改革宗（加尔文宗）', 'Reformed (Calvinist)'),
    color: '#1f4e79',
    parent: 'trunk',
    chapter: 15,
    lane: 4,
    today: tx('数千万到约 1 亿人：长老会、荷兰改革宗、瑞士改革宗、韩国长老会等。', 'Tens of millions, up to about 100 million: Presbyterians and the Dutch, Swiss and Korean Reformed among them.'),
    note: tx('从苏黎世的茨温利和日内瓦的加尔文发展而来，强调神的主权与预定，圣餐上与路德宗分道。', 'Grown from Zwingli in Zurich and Calvin in Geneva. They stress God’s sovereignty and predestination, and part from the Lutherans over communion.'),
  },
  {
    id: 'anabaptist',
    name: tx('再洗礼派', 'Anabaptists'),
    color: '#a0522d',
    parent: 'reformed',
    chapter: 15,
    lane: 5,
    today: tx('门诺会、阿米什、胡特尔派等，约 200 万人。', 'Mennonites, Amish, Hutterites and others, about 2 million.'),
    note: tx('1525 年从苏黎世改革圈子里分出：只给认信的成人施洗，不当兵、不起誓，政教分开。', 'They broke from the Zurich reformers in 1525. They baptise only adults who profess faith, bear no arms, swear no oaths, and keep church and state apart.'),
  },
  {
    id: 'anglican',
    name: tx('圣公会', 'Anglicans'),
    color: '#b03060',
    parent: 'trunk',
    chapter: 16,
    lane: 1,
    today: tx('普世圣公宗约 8500 万人，英格兰、尼日利亚、乌干达、澳大利亚、美国等。', 'The Anglican Communion counts about 85 million, in England, Nigeria, Uganda, Australia, the United States and elsewhere.'),
    note: tx('由王权和国会脱离罗马而成，礼仪保留主教制，神学走中间路线；内部有高教会、低教会、广教会。', 'Crown and Parliament took it out of the Roman church. It kept bishops in its liturgy and a middle way in theology, with High, Low and Broad wings.'),
  },
  {
    id: 'nonconformist',
    name: tx('不从国教者', 'Nonconformists'),
    color: '#6a5acd',
    parent: 'anglican',
    chapter: 19,
    lane: 3,
    today: tx('浸信会、公理会、贵格会等后来遍布世界，浸信会规模最大。', 'Baptists, Congregationalists, Quakers and others later spread worldwide. Baptists are the largest group.'),
    note: tx('1662 年后拒绝《公祷书》与主教制、被逐出国教会的各派。', 'The groups that refused the Book of Common Prayer and bishops after 1662 and were driven out of the national church.'),
  },
  {
    id: 'methodist',
    name: tx('卫理宗', 'Methodists'),
    color: '#d0587e',
    parent: 'anglican',
    chapter: 20,
    lane: 2,
    today: tx('世界卫理公会协会口径约 8000 万人，美国、英国、韩国、非洲。', 'About 80 million by the World Methodist Council’s count, in the United States, Britain, Korea and Africa.'),
    note: tx('约翰·卫斯理在国教会内发起的复兴运动，他死后脱离国教会。', 'A revival begun by John Wesley inside the Church of England. It left that church after his death.'),
  },
  {
    id: 'lds',
    name: tx('末世圣徒（摩门教）', 'Latter-day Saints (Mormons)'),
    color: '#5b7f95',
    parent: 'trunk',
    chapter: 21,
    lane: 9,
    today: tx('最大的“耶稣基督后期圣徒教会”自称约 1700 万成员，一半以上在美国以外；留在中西部的“基督社区”约 25 万人。', 'The largest body, The Church of Jesus Christ of Latter-day Saints, reports about 17 million members, over half outside the United States. The Community of Christ, which stayed in the Midwest, has about 250,000.'),
    note: tx('1830 年约瑟·斯密在美国纽约州创立。它自认是使徒时代原始教会的“复兴”，不属于天主教、东正教或新教任何一枝；因为不接受三位一体，多数基督教会不把它算作基督教，它自己则坚持自己是基督徒。', 'Founded by Joseph Smith in New York State in 1830. It sees itself as the original church of the apostles restored, not as a branch of Catholicism, Orthodoxy or Protestantism. As it rejects the Trinity, most churches don’t count it as Christian. Its members insist that they are.'),
  },
];

export const BRANCH: Record<BranchId, Branch> = Object.fromEntries(BRANCHES.map((b) => [b.id, b])) as Record<BranchId, Branch>;

/** Fill colours for map states; islam is also a branch but keeps a soft map colour. */
const OTHER: Partial<Record<Fill, { color: string; name: string }>> = {
  none: { color: 'var(--sc-land)', name: tx('尚无教会', 'No church yet') },
  islam: { color: 'var(--sc-islam)', name: tx('伊斯兰统治', 'Under Islamic rule') },
  rome: { color: '#9c7a1c', name: tx('支持罗马教宗', 'For the pope in Rome') },
  avignon: { color: '#5d7fb8', name: tx('支持阿维尼翁教宗', 'For the pope in Avignon') },
  iconoclast: { color: '#8a8f99', name: tx('皇帝禁圣像（730–787、815–843）', 'Icons banned by the emperor (730–787, 815–843)') },
  iconodule: { color: '#c9853a', name: tx('拒绝禁圣像', 'Refused the ban on icons') },
};

export function fillColor(f: Fill): string {
  return OTHER[f]?.color ?? BRANCH[f as BranchId].color;
}

export function fillName(f: Fill): string {
  return OTHER[f]?.name ?? BRANCH[f as BranchId].name;
}
