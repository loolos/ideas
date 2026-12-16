import type { Chapter, ChoiceMsg, DowryMsg, ForwardMsg, Msg, QuizMsg, SpeakMsg } from './types';

export interface ChapterProgress {
  /** Number of messages shown. */
  pos: number;
  /** Message index -> chosen option index. */
  picks: Record<number, number>;
}

export type Progress = Record<string, ChapterProgress>;

export type Question = ChoiceMsg | QuizMsg | SpeakMsg | ForwardMsg;

/** Messages that earn a crown when answered as history went. */
export const isQuestion = (m: Msg): m is Question => m.k === 'choice' || m.k === 'quiz' || m.k === 'speak' || m.k === 'forward';

/** Messages that wait for the player before the chat goes on. */
export const isBlocking = (m: Msg): m is Question | DowryMsg => isQuestion(m) || m.k === 'dowry';

/** Group state (members, owner, name) after the first `pos` messages. */
export function groupState(ch: Chapter, pos: number) {
  const members = [...ch.members];
  let owner = ch.owner;
  let name = ch.group;
  let nameEn = ch.en?.group ?? ch.group;
  for (const m of ch.msgs.slice(0, pos)) {
    if (m.k === 'join' && !members.includes(m.who)) members.push(m.who);
    if (m.k === 'leave') {
      const i = members.indexOf(m.who);
      if (i >= 0) members.splice(i, 1);
    }
    if (m.k === 'owner') {
      owner = m.who;
      if (!members.includes(m.who)) members.push(m.who);
    }
    if (m.k === 'rename') {
      name = m.name;
      nameEn = m.en?.name ?? m.name;
    }
  }
  return { members, owner, name, nameEn };
}

export function isRight(m: Question, pick: number): boolean {
  if (m.k === 'choice') return !!m.options[pick]?.fact;
  if (m.k === 'speak') return !!m.options[pick]?.real;
  return !!m.options[pick]?.correct;
}

/** Indices of `say` lines struck by a later `recall`, once that recall is shown. */
export function recalledLines(ch: Chapter, pos: number): Set<number> {
  const out = new Set<number>();
  ch.msgs.slice(0, pos).forEach((m, i) => {
    if (m.k !== 'recall') return;
    for (let j = i - 1; j >= 0; j--) {
      const o = ch.msgs[j];
      if ((o.k === 'say' || o.k === 'speak') && o.who === m.who) {
        out.add(j);
        return;
      }
    }
  });
  return out;
}

/** Crowns earned and possible in a chapter. */
export function crowns(ch: Chapter, p: ChapterProgress | undefined) {
  let got = 0;
  let max = 0;
  ch.msgs.forEach((m, i) => {
    if (!isQuestion(m)) return;
    max++;
    const pick = p?.picks[i];
    if (pick !== undefined && isRight(m, pick)) got++;
  });
  return { got, max };
}

/** Everyone who appears in a chapter. */
export function chapterPeople(ch: Chapter): Set<string> {
  const ids = new Set(ch.members);
  ids.add(ch.owner);
  for (const m of ch.msgs) {
    if ('who' in m) ids.add(m.who);
    if (m.k === 'quiz') ids.add(m.asker);
    if (m.k === 'forward' || m.k === 'dowry') ids.add(m.from);
    if (m.k === 'forward') m.options.forEach((o) => o.who && ids.add(o.who));
    if (m.k === 'choice') m.options.forEach((o) => ids.add(o.who));
  }
  return ids;
}
