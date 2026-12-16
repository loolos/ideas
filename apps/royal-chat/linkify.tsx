import type { ReactNode } from 'react';
import { ALL_PEOPLE } from './people';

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
};

const KEYS: Record<string, string> = {};
for (const p of ALL_PEOPLE) {
  // Skip names with a bracketed qualifier; they never appear like that in text.
  if (!p.name.includes('（')) KEYS[p.name] = p.id;
}
for (const [k, v] of Object.entries(ALIASES)) KEYS[k] = v;

const escape = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
const PATTERN = new RegExp(
  Object.keys(KEYS)
    .sort((a, b) => b.length - a.length)
    .map(escape)
    .join('|'),
  'g',
);

export function linkify(text: string, onPerson: (id: string) => void): ReactNode {
  const out: ReactNode[] = [];
  let last = 0;
  for (const m of text.matchAll(PATTERN)) {
    const id = KEYS[m[0]];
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
