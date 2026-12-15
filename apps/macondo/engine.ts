import { FADE_FROM_NIGHT, FADES_PER_NIGHT, MAX_MEMORY, THINGS, type Thing } from './data';

export type LabelState = 'none' | 'fresh' | 'faded';

export interface ItemState {
  memory: number;
  label: LabelState;
}

export type Board = Record<string, ItemState>;

export interface NightReport {
  dimmed: string[];
  forgotten: string[];
  faded: string[];
}

export const TOTAL_DAYS = 6;

export function newBoard(): Board {
  return Object.fromEntries(THINGS.map((t) => [t.id, { memory: MAX_MEMORY, label: 'none' as LabelState }]));
}

function shuffle<T>(list: T[], rand: () => number): T[] {
  const out = [...list];
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}

/** Three label choices for a thing: its own and two from things of the same kind. */
export function labelChoices(thing: Thing, rand: () => number = Math.random): string[] {
  const others = THINGS.filter((t) => t.id !== thing.id && t.kind === thing.kind);
  const wrong = shuffle(others, rand).slice(0, 2).map((t) => t.label);
  return shuffle([thing.label, ...wrong], rand);
}

/**
 * Night `night` (1-based) falls. Unprotected things lose one memory: on the first
 * two nights only up to four of them, afterwards all. From FADE_FROM_NIGHT on,
 * some fresh labels fade (not on the last night, since the game ends).
 */
export function runNight(board: Board, night: number, rand: () => number = Math.random): { board: Board; report: NightReport } {
  const next: Board = Object.fromEntries(Object.entries(board).map(([id, s]) => [id, { ...s }]));
  const report: NightReport = { dimmed: [], forgotten: [], faded: [] };

  const exposed = THINGS.filter((t) => next[t.id].memory > 0 && next[t.id].label !== 'fresh').map((t) => t.id);
  const hit = night <= 2 ? shuffle(exposed, rand).slice(0, 4) : exposed;
  for (const id of hit) {
    next[id].memory -= 1;
    (next[id].memory === 0 ? report.forgotten : report.dimmed).push(id);
  }

  if (night >= FADE_FROM_NIGHT && night < TOTAL_DAYS) {
    const fresh = THINGS.filter((t) => next[t.id].label === 'fresh' && next[t.id].memory > 0).map((t) => t.id);
    for (const id of shuffle(fresh, rand).slice(0, FADES_PER_NIGHT)) {
      next[id].label = 'faded';
      report.faded.push(id);
    }
  }
  return { board: next, report };
}

export function remembered(board: Board): number {
  return THINGS.filter((t) => board[t.id].memory > 0).length;
}
