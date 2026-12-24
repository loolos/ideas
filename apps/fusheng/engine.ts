import type { Echo, Ending, Life, Run, Tally } from './types';

export const newRun = (): Run => ({ choices: [], reading: false });

export function tally(life: Life, choices: number[]): Tally {
  const stats: Tally['stats'] = {};
  const flags: string[] = [];
  choices.forEach((c, i) => {
    const option = life.questions[i].options[c];
    for (const [key, delta] of Object.entries(option.effects ?? {})) stats[key] = (stats[key] ?? 0) + delta;
    if (option.flag) flags.push(option.flag);
  });
  return { stats, flags };
}

/** The echoes that apply after these choices, as one string. */
export function echoText(echoes: Echo[] | undefined, flags: string[]): string {
  return (echoes ?? [])
    .filter((e) => e.when.every((f) => flags.includes(f)) && !e.not?.some((f) => flags.includes(f)))
    .map((e) => e.text)
    .join('');
}

export function endingOf(life: Life, choices: number[]): Ending {
  const t = tally(life, choices);
  return life.endings.find((e) => e.when(t)) ?? life.endings[life.endings.length - 1];
}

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
