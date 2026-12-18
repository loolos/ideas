import { DAYS, EGGS, MAX_MEMORY, THINGS, type Thing } from './data';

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

export const TOTAL_DAYS = DAYS.length;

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

/** Name choices for a thing, as ids: its own and others of the same kind. */
export function nameChoices(thing: Thing, count: number, rand: () => number = Math.random): string[] {
  const others = THINGS.filter((t) => t.id !== thing.id && t.kind === thing.kind);
  const wrong = shuffle(others, rand).slice(0, count - 1).map((t) => t.id);
  return shuffle([thing.id, ...wrong], rand);
}

/** Dawn of `day` (1-based): the memory machine gives back one memory. */
export function runDawn(board: Board, day: number): Board {
  if (!DAYS[day - 1].restore) return board;
  return Object.fromEntries(
    Object.entries(board).map(([id, s]) => [id, s.memory > 0 ? { ...s, memory: Math.min(MAX_MEMORY, s.memory + 1) } : s]),
  );
}

/** Night after `day` (1-based), following that day's rule. */
export function runNight(board: Board, day: number, rand: () => number = Math.random): { board: Board; report: NightReport } {
  const rule = DAYS[day - 1];
  const next: Board = Object.fromEntries(Object.entries(board).map(([id, s]) => [id, { ...s }]));
  const report: NightReport = { dimmed: [], forgotten: [], faded: [] };

  let exposed = THINGS.filter((t) => next[t.id].memory > 0 && next[t.id].label !== 'fresh');
  if (rule.night === 'people') exposed = exposed.filter((t) => t.kind === 'person');
  if (rule.night === 'things') exposed = exposed.filter((t) => t.kind === 'thing');
  let hit = exposed.map((t) => t.id);
  if (rule.night === 'random') hit = shuffle(hit, rand).slice(0, rule.hits ?? 5);
  for (const id of hit) {
    next[id].memory -= 1;
    (next[id].memory === 0 ? report.forgotten : report.dimmed).push(id);
  }

  const fresh = THINGS.filter((t) => next[t.id].label === 'fresh').map((t) => t.id);
  for (const id of shuffle(fresh, rand).slice(0, rule.fades)) {
    next[id].label = 'faded';
    report.faded.push(id);
  }
  return { board: next, report };
}

export function remembered(board: Board): number {
  return THINGS.filter((t) => board[t.id].memory > 0).length;
}

/** Eggs that are complete on `day` and not in `found` yet. */
export function newEggs(board: Board, day: number, found: string[]): string[] {
  return EGGS.filter(
    (e) => !found.includes(e.id) && (e.day === undefined || e.day === day) && e.needs.every((id) => board[id].label !== 'none' && board[id].memory > 0),
  ).map((e) => e.id);
}
