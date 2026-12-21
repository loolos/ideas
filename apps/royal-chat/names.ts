import { getLang } from './i18n';
import { nameOf } from './people';
import { toYear } from './titles';
import type { Chapter } from './types';

/**
 * Names that change with a person's rank. A future king is not called by his
 * regnal name before he reigns: "纳瓦拉的亨利" until 1589, then "法王亨利四世".
 * Each entry is [from date or null for birth, Chinese, English]; the last one
 * matches the person's card name. In a chat the switch happens at a `nick`
 * message, so the name changes where the group sees it change.
 */
export const NAMES: Record<string, Array<[string | null, string, string]>> = {
  maximilian1: [[null, '马克西米利安大公', 'Archduke Maximilian'], ['1486-02-16', '马克西米利安一世', 'Maximilian I']],
  charles5: [[null, '勃艮第的查理', 'Charles of Burgundy'], ['1516-03-14', '卡洛斯一世', 'Charles I of Spain'], ['1519-06-28', '查理五世', 'Charles V']],
  ferdinand1: [[null, '斐迪南大公', 'Archduke Ferdinand'], ['1526-10-24', '斐迪南一世', 'Ferdinand I']],
  ferdinand3: [[null, '斐迪南大公', 'Archduke Ferdinand'], ['1637-02-15', '斐迪南三世', 'Ferdinand III']],
  philip2: [[null, '腓力王子', 'Prince Philip'], ['1556-01-16', '腓力二世', 'Philip II']],
  philip3: [[null, '腓力王子', 'Prince Philip'], ['1598-09-13', '腓力三世', 'Philip III']],
  philip4: [[null, '腓力王子', 'Prince Philip'], ['1621-03-31', '腓力四世', 'Philip IV']],
  leopold1: [[null, '利奥波德大公', 'Archduke Leopold'], ['1655-06-27', '利奥波德一世', 'Leopold I']],
  charles2: [[null, '卡洛斯王子', 'Prince Charles'], ['1665-09-17', '卡洛斯二世', 'Charles II']],
  philip5: [[null, '安茹公爵腓力', 'Philip, Duke of Anjou'], ['1700-11-16', '腓力五世', 'Philip V']],
  charles6: [[null, '查理大公', 'Archduke Charles'], ['1711-10-12', '查理六世', 'Charles VI']],
  joseph2: [[null, '约瑟夫大公', 'Archduke Joseph'], ['1765-08-18', '约瑟夫二世', 'Joseph II']],
  henry3France: [[null, '安茹公爵亨利', 'Henri, Duke of Anjou'], ['1574-05-30', '亨利三世', 'Henri III']],
  henry4France: [[null, '纳瓦拉的亨利', 'Henry of Navarre'], ['1589-08-02', '法王亨利四世', 'Henri IV']],
  francis2: [[null, '王太子弗朗索瓦', 'Dauphin Francis'], ['1559-07-10', '弗朗索瓦二世', 'Francis II']],
  louis13: [[null, '王太子路易', 'Dauphin Louis'], ['1610-05-14', '路易十三', 'Louis XIII']],
  louis14: [[null, '王太子路易-迪厄多内', 'Dauphin Louis-Dieudonné'], ['1643-05-14', '路易十四', 'Louis XIV']],
  louis15: [[null, '安茹公爵路易', 'Louis, Duke of Anjou'], ['1715-09-01', '路易十五', 'Louis XV']],
  louis16: [[null, '王太子路易-奥古斯特', 'Dauphin Louis-Auguste'], ['1774-05-10', '路易十六', 'Louis XVI']],
  edward4: [[null, '马奇伯爵爱德华', 'Edward, Earl of March'], ['1460-12-30', '约克公爵爱德华', 'Edward, Duke of York'], ['1461-03-04', '爱德华四世', 'Edward IV']],
  richard3: [[null, '格洛斯特公爵理查', 'Richard, Duke of Gloucester'], ['1483-06-26', '理查三世', 'Richard III']],
  henry7: [[null, '亨利·都铎', 'Henry Tudor'], ['1485-08-22', '亨利七世', 'Henry VII']],
  henry8: [[null, '亨利王子', 'Prince Henry'], ['1509-04-22', '亨利八世', 'Henry VIII']],
  edward6: [[null, '爱德华王子', 'Prince Edward'], ['1547-01-28', '爱德华六世', 'Edward VI']],
  maryI: [[null, '玛丽公主', 'Lady Mary'], ['1553-07-19', '玛丽一世', 'Mary I']],
  elizabethI: [[null, '伊丽莎白公主', 'Lady Elizabeth'], ['1558-11-17', '伊丽莎白一世', 'Elizabeth I']],
  james5: [[null, '詹姆斯王子', 'Prince James'], ['1513-09-09', '詹姆斯五世', 'James V']],
  james6: [[null, '詹姆斯王子', 'Prince James'], ['1567-07-24', '詹姆斯六世', 'James VI'], ['1603-03-24', '詹姆斯一世', 'James I']],
  napoleon3: [[null, '路易-拿破仑', 'Louis-Napoléon'], ['1852-12-02', '拿破仑三世', 'Napoleon III']],
  // Last Holy Roman Emperor; from 1806 only Emperor of Austria, as Francis I.
  francis2Austria: [[null, '弗朗茨二世', 'Francis II'], ['1806-08-06', '奥地利皇帝弗朗茨一世', 'Francis I of Austria']],
  bernadotte: [[null, '贝尔纳多特', 'Bernadotte'], ['1810-08-21', '瑞典王储卡尔·约翰', 'Crown Prince Charles John'], ['1818-02-05', '卡尔十四世·约翰', 'Charles XIV John']],
};

const day = (d: string) => {
  const [y, m, dd] = d.split('-').map(Number);
  return toYear(y, m, dd);
};

/** The name entry in force at time `when`; undefined `when` means the card name. */
export function nameAtTime(id: string, when: number | undefined): string {
  const list = NAMES[id];
  if (!list || when === undefined) return nameOf(id);
  let pick = list[0];
  for (const e of list) if (e[0] === null || day(e[0]) <= when) pick = e;
  return getLang() === 'en' ? pick[2] : pick[1];
}

/** Date a person's next name takes effect after `when`, if any. */
export function nextNameChange(id: string, when: number): string | undefined {
  return NAMES[id]?.find((e) => e[0] !== null && day(e[0]) > when)?.[0] ?? undefined;
}

/** A name lookup for one message. */
export type Namer = (id: string) => string;

/**
 * For each message of a chapter (and one more for the end), a name lookup.
 * Names are read at the chapter's opening date, moved on for a person by a
 * `join` (the date they join) or a `nick` (the date of the new name).
 */
export function chapterNamers(ch: Chapter, times: Array<number | undefined>): Namer[] {
  const start = times.find((x) => x !== undefined);
  const eff: Record<string, number> = {};
  const make = (snap: Record<string, number>): Namer => (id) => nameAtTime(id, id in snap ? snap[id] : start);
  const out: Namer[] = [];
  ch.msgs.forEach((m, i) => {
    if (m.k === 'join' && times[i] !== undefined) eff[m.who] = Math.max(times[i]!, eff[m.who] ?? -Infinity);
    if (m.k === 'nick') eff[m.who] = day(m.at);
    out.push(make({ ...eff }));
  });
  out.push(make({ ...eff }));
  return out;
}

/** "1589 年 8 月" / "August 1589" for a nick line. */
export function nickDate(at: string): string {
  const [y, m] = at.split('-').map(Number);
  const months = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
  return getLang() === 'en' ? `${months[m - 1]} ${y}` : `${y} 年 ${m} 月`;
}

/** The name in force just before `at`, for "X changed their name to Y". */
export function nameBefore(id: string, at: string): string {
  return nameAtTime(id, day(at) - 1e-6);
}
export function nameFrom(id: string, at: string): string {
  return nameAtTime(id, day(at));
}
