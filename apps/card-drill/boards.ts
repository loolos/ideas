import { tx } from '../../shared/i18n';
import type { GameId, Result } from './engine';
import { storage } from './mastery';

/** The face-down tile game is much slower, so it has its own list. */
export type BoardId = GameId | 'tiles-down';

export interface Entry {
  /** Quiz and tiles: seconds, less is better. Rain and siege: points. Match: pairs. */
  score: number;
  right: number;
  seconds: number;
  /** When it was played, ms since 1970. */
  at: number;
}

const SIZE = 5;
/** Games won by being fast; an unfinished round does not count. */
export const timed = (id: BoardId) => id === 'choice' || id === 'tiles' || id === 'tiles-down';

type Boards = Partial<Record<BoardId, Entry[]>>;

function load(): Boards {
  const saved = storage.get<Boards | null>('boards', null);
  if (saved) return saved;
  // The first release kept one best score per game. The other games had other rules then.
  const old = storage.get<Partial<Record<GameId, number>>>('bests', {});
  const boards: Boards = {};
  if (old.tiles !== undefined) boards.tiles = [{ score: old.tiles, right: 8, seconds: old.tiles, at: Date.now() }];
  storage.set('boards', boards);
  storage.remove('bests');
  return boards;
}

const boards = load();

export const entriesOf = (id: BoardId): Entry[] => boards[id] ?? [];

/** Adds a finished round. Returns its place (0 = first), or -1 when it is not on the list. */
export function enter(id: BoardId, result: Result): number {
  if (timed(id) ? !result.cleared : result.right === 0) return -1;
  const entry: Entry = {
    score: timed(id) ? Math.round(result.seconds * 10) / 10 : (result.points ?? result.right),
    right: result.right,
    seconds: result.seconds,
    at: Date.now(),
  };
  const list = [...entriesOf(id), entry].sort(
    (a, b) => (timed(id) ? a.score - b.score : b.score - a.score || a.seconds - b.seconds) || a.at - b.at,
  );
  boards[id] = list.slice(0, SIZE);
  storage.set('boards', boards);
  return boards[id].indexOf(entry);
}

export function scoreText(id: BoardId, score: number): string {
  if (timed(id)) return tx(`${score.toFixed(1)} 秒`, `${score.toFixed(1)} s`);
  if (id === 'rain' || id === 'siege') return tx(`${score} 分`, `${score} points`);
  return tx(`${score} 对`, `${score} pairs`);
}

export function bestText(id: BoardId): string | undefined {
  const [first] = entriesOf(id);
  return first && `${timed(id) ? tx('最快', 'Best') : tx('最好', 'Best')} ${scoreText(id, first.score)}`;
}
