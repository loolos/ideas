import { tx } from '../../shared/i18n';
import type { Condition, Ending, Life, Option, Question, Run, Tally } from './types';

export const newRun = (): Run => ({ choices: [], reading: false });

export function tally(life: Life, choices: number[]): Tally {
  const stats: Tally['stats'] = {};
  const flags: string[] = [];
  choices.forEach((c, i) => {
    const option = life.questions[i].options[c];
    for (const [key, delta] of Object.entries(option.effects ?? {})) stats[key] = (stats[key] ?? 0) + delta;
    if (option.flag) flags.push(option.flag);
    if (option.memo) flags.push(option.memo);
  });
  return { stats, flags };
}

const holds = (c: Condition, flags: string[]) => (c.when ?? []).every((f) => flags.includes(f)) && !c.not?.some((f) => flags.includes(f));

/** More than this many remembered sentences would bury the question. */
const MAX_ECHOES = 2;

/** The text of a question or an ending as it reads after these choices. */
export function textOf(page: Pick<Question | Ending, 'text' | 'instead' | 'echoes'>, flags: string[]): string {
  const text = page.instead?.find((e) => holds(e, flags))?.text ?? page.text;
  const echoes = (page.echoes ?? []).filter((e) => holds(e, flags)).slice(0, MAX_ECHOES);
  return [text, ...echoes.map((e) => e.text)].join(tx('', ' '));
}

/** The label and result of an option as they read after these choices. */
export function wordingOf(option: Option, flags: string[]): { label: string; result: string } {
  const other = option.instead?.find((w) => holds(w, flags));
  return { label: other?.label ?? option.label, result: other?.result ?? option.result };
}

const endingFor = (life: Life, t: Tally): Ending => life.endings.find((e) => e.when(t)) ?? life.endings[life.endings.length - 1];

export const endingOf = (life: Life, choices: number[]): Ending => endingFor(life, tally(life, choices));

export const isOver = (life: Life, run: Run) => run.choices.length >= life.questions.length && !run.reading;

export interface TurningPoint {
  /** Index of the question. */
  question: number;
  /** Another option there that, on its own, would have led to a different ending. */
  other: number;
}

/** Questions where one different choice, all else equal, would have changed the ending. */
export function turningPoints(life: Life, choices: number[]): TurningPoint[] {
  const reached = endingOf(life, choices).id;
  const out: TurningPoint[] = [];
  choices.forEach((chosen, question) => {
    const other = [0, 1, 2].find((o) => {
      if (o === chosen) return false;
      return endingOf(life, choices.map((c, i) => (i === question ? o : c))).id !== reached;
    });
    if (other !== undefined) out.push({ question, other });
  });
  return out;
}

/** How many of the ways to go on from these choices end in one of `wanted`. Equal states are merged, so this stays fast from question one. */
function waysTo(life: Life, choices: number[], wanted: Set<string>): number {
  // A state is a list of numbers: one per stat, then how often each flag was set.
  const options = life.questions.flatMap((q) => q.options);
  const statKeys = [...new Set(options.flatMap((o) => Object.keys(o.effects ?? {})))];
  const flagKeys = [...new Set(options.flatMap((o) => o.flag ?? []))];
  const now = tally(life, choices);
  const start = [...statKeys.map((k) => now.stats[k] ?? 0), ...flagKeys.map((k) => now.flags.filter((f) => f === k).length)];
  let states = new Map([[start.join(), { state: start, ways: 1 }]]);
  for (const q of life.questions.slice(choices.length)) {
    const steps = q.options.map((o) => [...statKeys.map((k) => o.effects?.[k] ?? 0), ...flagKeys.map((k) => (o.flag === k ? 1 : 0))]);
    const merged: typeof states = new Map();
    for (const { state, ways } of states.values()) {
      for (const step of steps) {
        const next = state.map((n, i) => n + step[i]);
        const id = next.join();
        const same = merged.get(id);
        if (same) same.ways += ways;
        else merged.set(id, { state: next, ways });
      }
    }
    states = merged;
  }
  let sum = 0;
  for (const { state, ways } of states.values()) {
    const stats = Object.fromEntries(statKeys.map((k, i) => [k, state[i]]));
    const flags = flagKeys.flatMap((k, i) => Array<string>(state[statKeys.length + i]).fill(k));
    if (wanted.has(endingFor(life, { stats, flags }).id)) sum += ways;
  }
  return sum;
}

/**
 * The options of the next question to mark as leading to an ending not seen yet: those with the most ways to one.
 * Following the marks from the start always reaches a new ending. Null while fewer than half are found, or when all are;
 * empty when no unseen ending can be reached any more.
 */
export function newEndingOptions(life: Life, choices: number[], seenIds: string[]): number[] | null {
  const wanted = new Set(life.endings.map((e) => e.id).filter((id) => !seenIds.includes(id)));
  const found = life.endings.length - wanted.size;
  if (wanted.size === 0 || found * 2 < life.endings.length || choices.length >= life.questions.length) return null;
  const ways = life.questions[choices.length].options.map((_, i) => waysTo(life, [...choices, i], wanted));
  const best = Math.max(...ways);
  return best === 0 ? [] : ways.flatMap((w, i) => (w === best ? [i] : []));
}
