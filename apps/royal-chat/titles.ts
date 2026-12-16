import { getLang } from './i18n';

/**
 * What each person was at a given moment, shown in chat as "安茹的玛格丽特（王后）".
 * Each entry starts on its date and lasts until the next one; null shows nothing.
 * Only offices and royal ranks the name itself does not already say.
 */
const TITLES: Record<string, Array<[string, string | null]>> = {
  henry6: [['1422-09-01', '国王'], ['1461-03-04', '被废的国王'], ['1470-10-03', '国王（复位）'], ['1471-04-11', '阶下囚']],
  margaretAnjou: [['1445-04-23', '王后'], ['1461-03-04', '流亡王后'], ['1470-10-03', '王后'], ['1471-05-04', '俘虏']],
  richardYork: [
    ['1411-01-01', null],
    ['1454-03-27', '护国公'],
    ['1455-02-25', null],
    ['1455-11-19', '护国公'],
    ['1456-02-25', null],
    ['1460-10-31', '王位继承人、护国公'],
  ],
  edward4: [['1442-01-01', '马奇伯爵'], ['1460-12-30', '约克公爵'], ['1461-03-04', '国王'], ['1470-10-02', '流亡国王'], ['1471-04-11', '国王']],
  cecily: [['1429-01-01', '约克公爵夫人'], ['1461-03-04', '国王之母']],
  salisbury: [['1454-04-02', '大法官'], ['1455-03-07', null]],
  woodville: [
    ['1437-01-01', '格雷爵士遗孀'],
    ['1464-09-14', '王后'],
    ['1483-04-09', '王太后'],
    ['1483-06-25', '前王后'],
    ['1486-01-18', '王太后'],
  ],
  edward5: [['1470-11-02', '王子'], ['1483-04-09', '国王'], ['1483-06-26', '被废的国王']],
  richard3: [['1461-11-01', '格洛斯特公爵'], ['1483-05-10', '护国公'], ['1483-06-26', '国王']],
  stanley: [['1459-01-01', '斯坦利勋爵'], ['1485-10-27', '德比伯爵']],
  henry7: [['1457-01-28', '里士满伯爵'], ['1485-08-22', '国王']],
  margaretBeaufort: [['1472-06-01', '斯坦利夫人'], ['1485-08-22', '国王之母']],
  elizabethYork: [['1466-02-11', '公主'], ['1486-01-18', '王后']],
  henry8: [['1494-11-01', '约克公爵'], ['1504-02-18', '威尔士亲王'], ['1509-04-21', '国王']],
  catherineAragon: [['1501-11-14', '威尔士王妃'], ['1502-04-02', '亲王遗孀'], ['1509-06-11', '王后'], ['1533-05-23', '亲王遗孀']],
  anneBoleyn: [['1522-01-01', '王后的侍女'], ['1532-09-01', '彭布罗克女侯爵'], ['1533-05-28', '王后'], ['1536-05-17', '被废王后']],
  catherineParr: [['1534-01-01', '拉蒂默勋爵夫人'], ['1543-07-12', '王后'], ['1544-07-11', '王后、摄政'], ['1544-09-30', '王后'], ['1547-01-28', '王太后']],
  edward6: [['1537-10-12', '王子'], ['1547-01-28', '国王']],
  janeGrey: [['1553-07-10', '女王'], ['1553-07-19', '被废女王']],
  maryI: [['1516-02-18', '公主'], ['1533-09-07', '被废公主'], ['1553-07-19', '女王']],
  elizabethI: [['1533-09-07', '公主'], ['1536-05-17', '被废公主'], ['1558-11-17', '女王']],
  philip2: [['1527-05-21', '西班牙王子'], ['1554-07-25', '英格兰共治国王'], ['1556-01-16', '西班牙国王、英格兰共治国王'], ['1558-11-17', '西班牙国王']],
  charles5: [['1516-01-23', '西班牙国王'], ['1519-06-28', '神圣罗马皇帝'], ['1556-01-16', '退位的皇帝']],
  ferdinand2: [['1479-01-20', '阿拉贡国王']],
  margaretTudor: [['1489-11-28', '英格兰公主'], ['1503-08-08', '苏格兰王后'], ['1513-09-09', '太后、摄政'], ['1514-09-18', '苏格兰太后']],
  maryTudor: [['1496-03-18', '英格兰公主'], ['1514-10-09', '法国王后'], ['1515-01-01', '法国王太后'], ['1515-03-03', '法国王太后、萨福克公爵夫人']],
  brandon: [['1514-02-01', null]],
  edwardSeymour: [['1537-10-18', '赫特福德伯爵'], ['1547-01-31', '护国公']],
  arran: [['1543-01-03', '摄政'], ['1554-04-12', null]],
  louis12: [['1498-04-07', '法国国王']],
  wolsey: [['1515-12-24', '大法官'], ['1529-10-18', '失宠']],
  cromwell: [['1534-04-01', '国务大臣'], ['1540-06-10', '阶下囚']],
  janeSeymour: [['1530-01-01', '王后的侍女'], ['1536-05-30', '王后']],
  anneCleves: [['1540-01-06', '王后'], ['1540-07-09', '国王的好妹妹']],
  catherineHoward: [['1539-12-01', '王后的侍女'], ['1540-07-28', '王后'], ['1541-11-23', '被废王后']],
  james4: [['1488-06-11', '苏格兰国王']],
  james5: [['1513-09-09', '苏格兰国王']],
  maryGuise: [['1538-06-12', '苏格兰王后'], ['1542-12-14', '苏格兰太后'], ['1554-04-12', '摄政']],
  maryQoS: [
    ['1542-12-14', '苏格兰女王'],
    ['1558-04-24', '苏格兰女王、法国王太子妃'],
    ['1559-07-10', '苏格兰女王、法国王后'],
    ['1560-12-05', '苏格兰女王'],
    ['1567-07-24', '被废女王'],
  ],
  francis2: [['1547-03-31', '法国王太子'], ['1559-07-10', '法国国王']],
  darnley: [['1565-07-29', '王夫，称国王']],
  bothwell: [['1567-05-15', '女王的丈夫'], ['1567-06-15', '逃亡中']],
  moray: [['1567-08-22', '摄政']],
  lennox: [['1570-07-12', '摄政']],
  margaretDouglas: [['1544-07-06', '伦诺克斯伯爵夫人']],
  james6: [['1567-07-24', '苏格兰国王'], ['1603-03-24', '英格兰及苏格兰国王']],
  robertCecil: [['1596-07-05', '国务大臣']],
};

/** English for every title above. A missing entry falls back to the Chinese. */
const TITLE_EN: Record<string, string> = {
  亲王遗孀: 'Dowager Princess', 伦诺克斯伯爵夫人: 'Countess of Lennox', 俘虏: 'Prisoner', 公主: 'Princess', 前王后: 'Former Queen',
  国务大臣: 'Secretary of State', 国王: 'King', 国王之母: 'King’s Mother', 国王的好妹妹: 'King’s Beloved Sister', '国王（复位）': 'King, restored',
  大法官: 'Lord Chancellor', '太后、摄政': 'Queen Mother, Regent', 失宠: 'Disgraced', 女王: 'Queen', 女王的丈夫: 'Queen’s Husband',
  威尔士亲王: 'Prince of Wales', 威尔士王妃: 'Princess of Wales', 彭布罗克女侯爵: 'Marquess of Pembroke', 德比伯爵: 'Earl of Derby',
  护国公: 'Lord Protector', 拉蒂默勋爵夫人: 'Lady Latimer', 摄政: 'Regent', 斯坦利勋爵: 'Lord Stanley', 斯坦利夫人: 'Lady Stanley',
  格洛斯特公爵: 'Duke of Gloucester', 格雷爵士遗孀: 'Widow of Sir John Grey', 法国国王: 'King of France', 法国王后: 'Queen of France',
  法国王太后: 'Dowager Queen of France', '法国王太后、萨福克公爵夫人': 'Dowager Queen of France, Duchess of Suffolk', 法国王太子: 'Dauphin',
  流亡国王: 'King in exile', 流亡王后: 'Queen in exile', '王位继承人、护国公': 'Heir to the throne, Lord Protector', 王后: 'Queen',
  '王后、摄政': 'Queen, Regent', 王后的侍女: 'Lady-in-waiting', 王太后: 'Queen Mother', '王夫，称国王': 'King consort', 王子: 'Prince',
  神圣罗马皇帝: 'Holy Roman Emperor', 约克公爵: 'Duke of York', 约克公爵夫人: 'Duchess of York', 苏格兰国王: 'King of Scots',
  苏格兰太后: 'Queen Mother of Scots', 苏格兰女王: 'Queen of Scots', '苏格兰女王、法国王后': 'Queen of Scots and of France',
  '苏格兰女王、法国王太子妃': 'Queen of Scots, Dauphine of France', 苏格兰王后: 'Queen of Scots', 英格兰公主: 'Princess of England',
  英格兰共治国王: 'King of England (by marriage)', 英格兰及苏格兰国王: 'King of England and Scotland', 被废公主: 'Princess, demoted',
  被废女王: 'Deposed Queen', 被废王后: 'Queen, cast off', 被废的国王: 'Deposed King', 西班牙国王: 'King of Spain',
  '西班牙国王、英格兰共治国王': 'King of Spain and of England (by marriage)', 西班牙王子: 'Prince of Spain', 赫特福德伯爵: 'Earl of Hertford',
  退位的皇帝: 'Emperor, abdicated', 逃亡中: 'On the run', 里士满伯爵: 'Earl of Richmond', 阶下囚: 'Prisoner', 阿拉贡国王: 'King of Aragon',
  马奇伯爵: 'Earl of March',
};

/** A date as a fractional year, so "1461 年 3 月 4 日" and "1461-03-04" compare. */
function toYear(y: number, m = 1, d = 1): number {
  return y + (m - 1) / 12 + (d - 1) / 372;
}

/** Reads the year, and month and day if given, from a chat date line such as "1485 年 8 月 22 日". */
function parseChatDate(text: string): number | undefined {
  const r = /(\d{3,4}) 年(?:\s*(\d{1,2}) 月)?(?:\s*(\d{1,2}) 日)?/.exec(text);
  if (!r) return undefined;
  if (r[2]) return toYear(Number(r[1]), Number(r[2]), r[3] ? Number(r[3]) : 1);
  // Seasons and feasts written in words.
  const rest = text.slice(r.index + r[0].length);
  const words: Array<[RegExp, number, number]> = [
    [/^圣诞/, 12, 25],
    [/^春/, 4, 1],
    [/^夏/, 7, 1],
    [/^秋/, 10, 1],
    [/^冬/, 12, 1],
  ];
  for (const [re, m, d] of words) if (re.test(rest)) return toYear(Number(r[1]), m, d);
  return toYear(Number(r[1]));
}

const PARSED: Record<string, Array<[number, string | null]>> = Object.fromEntries(
  Object.entries(TITLES).map(([id, list]) => [
    id,
    list.map(([d, t]) => {
      const [y, m, day] = d.split('-').map(Number);
      return [toYear(y, m, day), t] as [number, string | null];
    }),
  ]),
);

/** The person's title at that time in the current language, or null. */
export function titleAt(id: string, when: number | undefined): string | null {
  const t = titleZh(id, when);
  return t && getLang() === 'en' ? (TITLE_EN[t] ?? t) : t;
}

function titleZh(id: string, when: number | undefined): string | null {
  if (when === undefined) return null;
  let found: string | null = null;
  for (const [from, t] of PARSED[id] ?? []) {
    if (from <= when) found = t;
    else break;
  }
  return found;
}

/** Story time at each message of a chapter: the latest date line at or before it. */
export function messageTimes(msgs: ReadonlyArray<{ k: string; text?: string }>): Array<number | undefined> {
  const out: Array<number | undefined> = [];
  // Lines before the first date belong to the chapter's opening date.
  let t: number | undefined;
  for (const m of msgs) {
    if (m.k === 'date' && m.text) t ??= parseChatDate(m.text);
  }
  for (const m of msgs) {
    if (m.k === 'date' && m.text) t = parseChatDate(m.text) ?? t;
    out.push(t);
  }
  return out;
}

/** False when the person has a dated title list and holds no crown at that time. */
export function wearsCrown(id: string, when: number | undefined): boolean {
  if (when === undefined || !PARSED[id]) return true;
  const t = titleZh(id, when);
  return !!t && /国王|女王|王后|皇帝|太后/.test(t) && !/被废|前王后|退位/.test(t);
}

/** Wedding dates, so "亲爱的" is not used before a couple is married. */
const WEDDINGS: Array<[string, string, string]> = [
  ['henry8', 'catherineAragon', '1509-06-11'],
  ['henry8', 'anneBoleyn', '1533-01-25'],
  ['henry8', 'janeSeymour', '1536-05-30'],
  ['henry8', 'anneCleves', '1540-01-06'],
  ['henry8', 'catherineHoward', '1540-07-28'],
  ['henry8', 'catherineParr', '1543-07-12'],
  ['maryTudor', 'louis12', '1514-10-09'],
  ['maryTudor', 'brandon', '1515-03-03'],
  ['edward4', 'woodville', '1464-05-01'],
  ['james4', 'margaretTudor', '1503-08-08'],
  ['angus', 'margaretTudor', '1514-08-06'],
  ['james5', 'maryGuise', '1538-06-12'],
  ['philip2', 'maryI', '1554-07-25'],
  ['maryQoS', 'francis2', '1558-04-24'],
  ['maryQoS', 'darnley', '1565-07-29'],
  ['maryQoS', 'bothwell', '1567-05-15'],
];

/** False if the two marry later than `when`. */
export function marriedBy(a: string, b: string, when: number | undefined): boolean {
  const w = WEDDINGS.find(([x, y]) => (x === a && y === b) || (x === b && y === a));
  if (!w || when === undefined) return true;
  const [y, m, d] = w[2].split('-').map(Number);
  return when >= toYear(y, m, d);
}
