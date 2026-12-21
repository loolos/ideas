import type { ReactNode } from 'react';
import { getLang, type Lang } from './i18n';
import { NAMES } from './names';
import { ALL_PEOPLE } from './people';
import { PEOPLE_EN } from './people-en';

/**
 * Turns mentions of important people in chat text into links to their cards.
 * Full names come from people.ts; a few common short forms are added here.
 */
const ALIASES: Record<string, string> = {
  亨利·都铎: 'henry7',
  达恩利: 'darnley',
  玛丽·都铎: 'maryTudor',
  博斯韦尔: 'bothwell',
  沃里克: 'warwick',
  克拉伦斯公爵: 'clarence',
  阿贝拉: 'arbella',
  詹姆斯一世: 'james6',
  玛丽·斯图亚特: 'maryQoS',
  简·西摩: 'janeSeymour',
  伊丽莎白·伍德维尔: 'woodville',
  莫里: 'moray',
  查理大公: 'charles6',
  安茹公爵腓力: 'philip5',
  王太子路易: 'grandDauphin',
};
// Chapter text writes U+2060 inside a name that must not link to a namesake (the two Maria Theresas).

/** English names that appear in text without being anyone's display name. */
const ALIASES_EN: Record<string, string> = {
  'Henry Tudor': 'henry7',
  'Mary Stuart': 'maryQoS',
  'James I': 'james6',
  'Richard of Gloucester': 'richard3',
  'Lord Darnley': 'darnley',
  'the Kingmaker': 'warwick',
  'Dauphin Louis': 'grandDauphin',
};

/** Earlier names (纳瓦拉的亨利) link too, when only one person ever bore them and they are not a bare "prince". */
function addEarlierNames(keys: Record<string, string>, col: 1 | 2) {
  const count: Record<string, number> = {};
  for (const list of Object.values(NAMES)) for (const e of list) count[e[col]] = (count[e[col]] ?? 0) + 1;
  for (const [id, list] of Object.entries(NAMES))
    for (const e of list) {
      const n = e[col];
      if (count[n] === 1 && !(n in keys) && !/王子|公主|Prince|Lady/.test(n)) keys[n] = id;
    }
}

function buildKeys(lang: Lang): Record<string, string> {
  const keys: Record<string, string> = {};
  if (lang === 'en') {
    for (const [id, p] of Object.entries(PEOPLE_EN)) keys[p.name] = id;
    addEarlierNames(keys, 2);
    for (const [k, v] of Object.entries(ALIASES_EN)) keys[k] = v;
    return keys;
  }
  for (const p of ALL_PEOPLE) {
    // Skip names with a bracketed qualifier; they never appear like that in text.
    if (!p.name.includes('（')) keys[p.name] = p.id;
  }
  addEarlierNames(keys, 1);
  for (const [k, v] of Object.entries(ALIASES)) keys[k] = v;
  return keys;
}

const escape = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

const CACHE: Partial<Record<Lang, { keys: Record<string, string>; pattern: RegExp }>> = {};

function matcher(lang: Lang) {
  let c = CACHE[lang];
  if (!c) {
    const keys = buildKeys(lang);
    const alt = Object.keys(keys)
      .sort((a, b) => b.length - a.length)
      .map(escape)
      .join('|');
    // In English a name must not run on into a longer word ("James I" in "James IV").
    const pattern = lang === 'en' ? new RegExp(`(?<![A-Za-z])(?:${alt})(?![A-Za-z])`, 'g') : new RegExp(alt, 'g');
    c = { keys, pattern };
    CACHE[lang] = c;
  }
  return c;
}

export function linkify(text: string, onPerson: (id: string) => void): ReactNode {
  const out: ReactNode[] = [];
  let last = 0;
  const { keys, pattern } = matcher(getLang());
  for (const m of text.matchAll(pattern)) {
    const id = keys[m[0]];
    if (!id) continue;
    if (m.index > last) out.push(text.slice(last, m.index));
    out.push(
      <button type="button" key={m.index} className="rc-name-link rc-name-link--inline" onClick={() => onPerson(id)}>
        {m[0]}
      </button>,
    );
    last = m.index + m[0].length;
  }
  if (!out.length) return text;
  out.push(text.slice(last));
  return out;
}
