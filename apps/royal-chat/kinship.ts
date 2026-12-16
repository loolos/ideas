import { getLang } from './i18n';
import { PEOPLE, childrenOf, nameOf, spousesOf } from './people';

/**
 * Works out what A is to B in Chinese kinship terms ("A 是 B 的 X"), from the
 * parent and spouse links in people.ts, so that no relation is typed by hand.
 */

type Code = 'F' | 'M' | 'S' | 'D' | 'H' | 'W' | 'B' | 'Z';
interface Step {
  code: Code;
  id: string;
}

const isUp = (c: Code) => c === 'F' || c === 'M';
const isDown = (c: Code) => c === 'S' || c === 'D';
const isSib = (c: Code) => c === 'B' || c === 'Z';

function edges(id: string, withSpouses: boolean): Step[] {
  const p = PEOPLE[id];
  if (!p) return [];
  const out: Step[] = [];
  if (p.father) out.push({ code: 'F', id: p.father });
  if (p.mother) out.push({ code: 'M', id: p.mother });
  for (const c of childrenOf(id)) out.push({ code: c.sex === 'm' ? 'S' : 'D', id: c.id });
  if (withSpouses) for (const s of spousesOf(id)) out.push({ code: s.sex === 'm' ? 'H' : 'W', id: s.id });
  return out;
}

/**
 * Shortest chain of steps from `from` to `to`, at most `max` long. In blood mode
 * there are no spouse steps and no going up after going down, so two people
 * linked only through a shared child do not count as blood relatives.
 */
function path(from: string, to: string, max: number, withSpouses: boolean): Step[] | null {
  type Node = { id: string; down: boolean };
  const key = (n: Node) => `${n.id}|${n.down ? 1 : 0}`;
  const prev = new Map<string, { from: Node; step: Step }>();
  const start: Node = { id: from, down: false };
  const seen = new Set([key(start)]);
  let frontier = [start];
  for (let depth = 0; depth < max && frontier.length; depth++) {
    const next: Node[] = [];
    for (const cur of frontier) {
      for (const e of edges(cur.id, withSpouses)) {
        const up = isUp(e.code);
        if (!withSpouses && up && cur.down) continue;
        const node: Node = { id: e.id, down: withSpouses ? false : cur.down || isDown(e.code) };
        const k = key(node);
        if (seen.has(k)) continue;
        seen.add(k);
        prev.set(k, { from: cur, step: e });
        if (e.id === to) {
          const steps: Step[] = [];
          let at = node;
          while (key(at) !== key(start)) {
            const p = prev.get(key(at))!;
            steps.unshift(p.step);
            at = p.from;
          }
          return steps;
        }
        next.push(node);
      }
    }
    frontier = next;
  }
  return null;
}

/** Turns parent-then-child (not back to the start) into a sibling step. */
function compress(start: string, steps: Step[]): Step[] {
  const out: Step[] = [];
  let at = start;
  for (let i = 0; i < steps.length; i++) {
    const s = steps[i];
    const n = steps[i + 1];
    if ((s.code === 'F' || s.code === 'M') && n && (n.code === 'S' || n.code === 'D') && n.id !== at) {
      out.push({ code: n.code === 'S' ? 'B' : 'Z', id: n.id });
      at = n.id;
      i++;
      continue;
    }
    out.push(s);
    at = s.id;
  }
  return out;
}

const older = (a: string, b: string) => PEOPLE[a].born < PEOPLE[b].born;
const male = (id: string) => PEOPLE[id].sex === 'm';

function siblingWord(of: string, sib: string): string {
  const a = PEOPLE[of];
  const b = PEOPLE[sib];
  const base = b.sex === 'm' ? (older(sib, of) ? '哥哥' : '弟弟') : older(sib, of) ? '姐姐' : '妹妹';
  const sameF = !!a.father && a.father === b.father;
  const sameM = !!a.mother && a.mother === b.mother;
  if (sameF && sameM) return base;
  if (sameF) return `同父异母的${base}`;
  if (sameM) return `同母异父的${base}`;
  return base;
}

const WORD: Record<Exclude<Code, 'B' | 'Z'>, string> = {
  F: '父亲', M: '母亲', S: '儿子', D: '女儿', H: '丈夫', W: '妻子',
};

function plain(start: string, steps: Step[]): string {
  let at = start;
  const words = steps.map((s) => {
    const w = s.code === 'B' || s.code === 'Z' ? siblingWord(at, s.id) : WORD[s.code];
    at = s.id;
    return w;
  });
  return words.join('的');
}

function cousinWord(start: string, s: Step[]): string {
  // s = [F|M, B|Z, S|D]
  const tang = s[0].code === 'F' && s[1].code === 'B';
  const c = s[2].id;
  const w = male(c) ? (older(c, start) ? '哥' : '弟') : older(c, start) ? '姐' : '妹';
  return (tang ? '堂' : '表') + w;
}


function named(start: string, s: Step[]): string | null {
  const key = s.map((x) => x.code).join('');
  const last = s[s.length - 1].id;
  const m = male(last);
  const table: Record<string, string> = {
    FF: '祖父', FM: '祖母', MF: '外祖父', MM: '外祖母',
    SS: '孙子', SD: '孙女', DS: '外孙', DD: '外孙女',
    FZ: '姑母', MB: '舅舅', MZ: '姨母',
    BS: '侄子', BD: '侄女', ZS: '外甥', ZD: '外甥女',
    HF: '公公', HM: '婆婆', WF: '岳父', WM: '岳母',
    SW: '儿媳', DH: '女婿', ZH: older(s[0].id, start) ? '姐夫' : '妹夫', BW: older(s[0].id, start) ? '嫂子' : '弟媳',
    HB: older(last, s[0].id) ? '大伯子' : '小叔子', HZ: older(last, s[0].id) ? '大姑子' : '小姑子',
    WB: older(last, s[0].id) ? '内兄' : '内弟', WZ: older(last, s[0].id) ? '大姨子' : '小姨子',
    FW: '继母', MH: '继父', HS: '继子', HD: '继女', WS: '继子', WD: '继女',
    BSS: '侄孙', BSD: '侄孙女', BDS: '侄外孙', BDD: '侄外孙女',
    ZSS: '外甥孙', ZSD: '外甥孙女', ZDS: '外甥外孙', ZDD: '外甥外孙女',
    FFB: older(last, s[0].id) ? '伯祖父' : '叔祖父', FFZ: '姑祖母', FMB: '舅公', FMZ: '姨祖母',
    MFB: '外叔祖父', MFZ: '外姑祖母', MMB: '外舅公', MMZ: '外姨祖母',
  };
  if (key === 'FB') return older(last, s[0].id) ? '伯父' : '叔父';
  if (table[key]) return table[key];
  if (s.length >= 3 && s.every((x) => isUp(x.code))) {
    if (s.length > 4) return `上 ${s.length} 代祖先`;
    return (s[0].code === 'F' ? '' : '外') + (s.length === 3 ? '曾祖' : '高祖') + (m ? '父' : '母');
  }
  if (s.length >= 3 && s.every((x) => isDown(x.code))) {
    if (s.length > 4) return `第 ${s.length} 代后裔`;
    return (s[0].code === 'S' ? '' : '外') + (s.length === 3 ? '曾孙' : '玄孙') + (m ? '' : '女');
  }
  if (s.length === 3 && isUp(s[0].code) && isSib(s[1].code) && isDown(s[2].code)) return cousinWord(start, s);
  if (s.length === 4 && isUp(s[0].code) && isSib(s[1].code) && isDown(s[2].code) && isDown(s[3].code)) {
    const tang = s[0].code === 'F' && s[1].code === 'B' && s[2].code === 'S';
    return (tang ? '堂' : '表') + (m ? '侄' : '侄女');
  }
  if (s.length === 4 && isUp(s[0].code) && isUp(s[1].code) && isSib(s[2].code) && isDown(s[3].code)) {
    const parent = s[0];
    const cousin = s[3].id;
    const tang = s[1].code === 'F' && s[2].code === 'B';
    if (parent.code === 'F') {
      if (!m) return tang ? '堂姑' : '表姑';
      const w = older(cousin, parent.id) ? '伯' : '叔';
      return (tang ? '堂' : '表') + w;
    }
    return m ? '表舅' : '表姨';
  }
  return null;
}

/** The person where a blood path turns from going up to going down. */
function commonAncestor(start: string, raw: Step[]): string {
  let top = start;
  for (const s of raw) {
    if (!isUp(s.code)) break;
    top = s.id;
  }
  return top;
}

/** What A is to B, e.g. "表弟" or "first cousin", or null when no link is known. */
export function relation(a: string, b: string): string | null {
  if (getLang() === 'en') return relationEn(a, b);
  if (a === b) return '本人';
  if (spousesOf(b).some((p) => p.id === a)) {
    const word = PEOPLE[a].sex === 'm' ? '丈夫' : '妻子';
    const also = bloodRelation(a, b);
    return also && !also.startsWith('远房') ? `${word}（也是${also}）` : word;
  }
  return bloodRelation(a, b) ?? inLaw(a, b);
}

function bloodRelation(a: string, b: string): string | null {
  const blood = path(b, a, 12, false);
  if (blood) {
    const s = compress(b, blood);
    const n = named(b, s);
    if (n) return n;
    if (s.length <= 4) return plain(b, s);
    const top = commonAncestor(b, blood);
    if (top !== a && top !== b) return `远房亲戚（共同祖先：${PEOPLE[top].name}）`;
    return plain(b, s);
  }
  return null;
}

function inLaw(a: string, b: string): string | null {
  const raw = path(b, a, 3, true);
  if (!raw) return null;
  const s = compress(b, raw);
  return named(b, s) ?? plain(b, s);
}

/** "A 是 B 的 X" as a sentence, or a note that they are not related. */
export function relationSentence(a: string, b: string): string {
  const r = relation(a, b);
  const an = nameOf(a);
  const bn = nameOf(b);
  if (getLang() === 'en') return r ? `${an} is ${bn}’s ${r}` : `${an} and ${bn} have no recorded family link`;
  return r ? `${an}是${bn}的${r}` : `${an}和${bn}没有记录在册的亲戚关系`;
}

/** Terms for a younger generation: elders call them by name, not by the term. */
const YOUNGER = /^(儿子|女儿|孙|外孙|曾孙|外曾孙|玄孙|侄|外甥|堂侄|表侄|继子|继女|儿媳|女婿|第)/;

/**
 * How `speaker` addresses `target` when replying to them: a kinship term such
 * as 姑父 or 表姐, 亲爱的 for a spouse, the name for a younger relative, or
 * null when they are not (closely) related.
 */
export function addressTerm(speaker: string, target: string): string | null {
  // English lines carry their own form of address.
  if (speaker === target || getLang() === 'en') return null;
  if (spousesOf(speaker).some((p) => p.id === target)) return '亲爱的';
  const r = relation(target, speaker)?.replace(/（.*）/, '');
  if (!r || r.includes('的') || r.startsWith('远房') || r.startsWith('上 ')) return null;
  if (YOUNGER.test(r)) return null;
  return r.replace(/^同[父母]异[父母]的/, '');
}

// ---------- English ----------

const ORDINAL = ['', 'first', 'second', 'third', 'fourth', 'fifth', 'sixth', 'seventh', 'eighth', 'ninth', 'tenth'];
const TIMES = ['', 'once', 'twice', 'three times', 'four times', 'five times', 'six times'];
const greats = (n: number) => 'great-'.repeat(Math.max(0, n));

/** A's blood relation to B in English, from the number of steps up and down. */
function bloodEn(a: string, b: string): string | null {
  const raw = path(b, a, 14, false);
  if (!raw) return null;
  const up = raw.filter((x) => isUp(x.code)).length;
  const down = raw.length - up;
  const m = male(a);
  if (up === 0) {
    if (down === 1) return m ? 'son' : 'daughter';
    return greats(down - 2) + (m ? 'grandson' : 'granddaughter');
  }
  if (down === 0) {
    if (up === 1) return m ? 'father' : 'mother';
    return greats(up - 2) + (m ? 'grandfather' : 'grandmother');
  }
  if (up === 1 && down === 1) {
    const pa = PEOPLE[a];
    const pb = PEOPLE[b];
    const both = !!pa.father && pa.father === pb.father && !!pa.mother && pa.mother === pb.mother;
    return (both ? '' : 'half-') + (m ? 'brother' : 'sister');
  }
  if (up === 1) return (down === 2 ? '' : greats(down - 3) + 'grand') + (m ? 'nephew' : 'niece');
  if (down === 1) return (up === 2 ? '' : greats(up - 3) + 'great-') + (m ? 'uncle' : 'aunt');
  const degree = Math.min(up, down) - 1;
  const removed = Math.abs(up - down);
  const ord = ORDINAL[degree] ?? `${degree}th`;
  return `${ord} cousin` + (removed ? ` ${TIMES[removed] ?? `${removed} times`} removed` : '');
}

const IN_LAW_EN: Record<string, [string, string]> = {
  HF: ['father-in-law', ''], WF: ['father-in-law', ''], HM: ['', 'mother-in-law'], WM: ['', 'mother-in-law'],
  SW: ['', 'daughter-in-law'], DH: ['son-in-law', ''],
  ZH: ['brother-in-law', ''], BW: ['', 'sister-in-law'], HB: ['brother-in-law', ''], WB: ['brother-in-law', ''],
  HZ: ['', 'sister-in-law'], WZ: ['', 'sister-in-law'],
  FW: ['', 'stepmother'], MH: ['stepfather', ''], HS: ['stepson', ''], WS: ['stepson', ''], HD: ['', 'stepdaughter'], WD: ['', 'stepdaughter'],
};

function relationEn(a: string, b: string): string | null {
  if (a === b) return 'self';
  if (spousesOf(b).some((p) => p.id === a)) {
    const word = male(a) ? 'husband' : 'wife';
    const also = bloodEn(a, b);
    return also ? `${word} (also ${also})` : word;
  }
  const blood = bloodEn(a, b);
  if (blood) return blood;
  const raw = path(b, a, 3, true);
  if (!raw) return null;
  const key = compress(b, raw)
    .map((x) => x.code)
    .join('');
  const pair = IN_LAW_EN[key];
  if (pair) return pair[male(a) ? 0 : 1] || pair[0] || pair[1];
  return 'relative by marriage';
}
