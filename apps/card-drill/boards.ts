import { tx } from '../../shared/i18n';
import { decks } from './decks';
import type { GameId, Result } from './engine';
import { storage } from './mastery';

/** The face-down tile game is much slower, so it has its own list. */
export type BoardId = GameId | 'tiles-down';

export interface Entry {
  /** Quiz and tiles: seconds, less is better. Rain and siege: points. Cannon: fruits hit. Match: pairs. */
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

/** Which decks were mixed, e.g. "hiragana+katakana", always in the order of `decks`. */
export const mixOf = (groups: string[]) =>
  decks.filter((d) => groups.some((g) => g.startsWith(`${d.id}/`))).map((d) => d.id).join('+');

/** Verbs are never mixed with other decks. */
export const isVerbs = (mix: string) => decks.some((d) => d.id === mix && d.verbs);

export const mixName = (mix: string) =>
  mix.split('+').map((id) => decks.find((d) => d.id === id)?.name ?? id).join(' + ');

/** Every mix of decks has its own lists: mixed rounds are harder than single ones. */
function load(): Record<string, Boards> {
  const saved = storage.get<Record<string, Boards> | null>('boards-by-mix', null);
  if (saved) return saved;
  // Earlier releases had one list for everything (and before that one best tile time).
  // They did not note the decks; the ones chosen now are the best guess.
  const old = storage.get<Boards>('boards', {});
  const best = storage.get<{ tiles?: number }>('bests', {}).tiles;
  if (!old.tiles && best !== undefined) old.tiles = [{ score: best, right: 8, seconds: best, at: Date.now() }];
  const mix = mixOf(storage.get<string[]>('groups', [])) || decks[0].id;
  const all = Object.keys(old).length ? { [mix]: old } : {};
  storage.set('boards-by-mix', all);
  storage.remove('boards');
  storage.remove('bests');
  return all;
}

const boards = load();

export const entriesOf = (mix: string, id: BoardId): Entry[] => boards[mix]?.[id] ?? [];

/** Mixes that have results, single decks first. */
export const playedMixes = () =>
  Object.keys(boards).sort((a, b) => a.split('+').length - b.split('+').length);

/** Adds a finished round. Returns its place (0 = first), or -1 when it is not on the list. */
export function enter(mix: string, id: BoardId, result: Result): number {
  if (timed(id) ? !result.cleared : result.right === 0) return -1;
  const entry: Entry = {
    score: timed(id) ? Math.round(result.seconds * 10) / 10 : (result.points ?? result.right),
    right: result.right,
    seconds: result.seconds,
    at: Date.now(),
  };
  const list = [...entriesOf(mix, id), entry].sort(
    (a, b) => (timed(id) ? a.score - b.score : b.score - a.score || a.seconds - b.seconds) || a.at - b.at,
  );
  const top = list.slice(0, SIZE);
  boards[mix] = { ...boards[mix], [id]: top };
  storage.set('boards-by-mix', boards);
  return top.indexOf(entry);
}

export function scoreText(id: BoardId, score: number): string {
  if (timed(id)) return tx(`${score.toFixed(1)} 秒`, `${score.toFixed(1)} s`);
  if (id === 'rain' || id === 'siege') return tx(`${score} 分`, `${score} points`);
  if (id === 'cannon') return tx(`${score} 个`, `${score} hit`);
  return tx(`${score} 对`, `${score} pairs`);
}

export function bestText(mix: string, id: BoardId): string | undefined {
  const [first] = entriesOf(mix, id);
  return first && `${timed(id) ? tx('最快', 'Best') : tx('最好', 'Best')} ${scoreText(id, first.score)}`;
}
