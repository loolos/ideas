import type { Chapter, ChoiceMsg, Msg, QuizMsg } from './types';

export interface ChapterProgress {
  /** Number of messages shown. */
  pos: number;
  /** Message index -> chosen option index. */
  picks: Record<number, number>;
}

export type Progress = Record<string, ChapterProgress>;

export const isQuestion = (m: Msg): m is ChoiceMsg | QuizMsg => m.k === 'choice' || m.k === 'quiz';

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

export function isRight(m: ChoiceMsg | QuizMsg, pick: number): boolean {
  return m.k === 'choice' ? !!m.options[pick]?.fact : !!m.options[pick]?.correct;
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
    if (m.k === 'choice') m.options.forEach((o) => ids.add(o.who));
  }
  return ids;
}
