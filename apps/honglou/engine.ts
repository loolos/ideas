import type { CharacterDef, RunState, Stats } from './types';

export function newRun(def: CharacterDef): RunState {
  return { charId: def.id, turn: 0, stats: { ...def.initial }, flags: [], phase: 'event' };
}

/** Adds effects to stats, clamped to 0..max of each stat. */
function applyEffects(def: CharacterDef, stats: Stats, effects: Stats = {}): Stats {
  const next = { ...stats };
  for (const [key, delta] of Object.entries(effects)) {
    const max = def.stats.find((s) => s.key === key)?.max ?? 100;
    next[key] = Math.max(0, Math.min(max, (next[key] ?? 0) + delta));
  }
  return next;
}

function addEffects(a: Stats = {}, b: Stats = {}): Stats {
  const out = { ...a };
  for (const [k, v] of Object.entries(b)) out[k] = (out[k] ?? 0) + v;
  return out;
}

/** The player picked option `index` of the current event. */
export function choose(def: CharacterDef, run: RunState, index: number): RunState {
  const option = def.events[run.turn].options[index];
  return {
    ...run,
    stats: applyEffects(def, run.stats, option.effects),
    flags: option.flag ? [...run.flags, option.flag] : run.flags,
    phase: 'result',
    choice: index,
    lastDelta: option.effects,
    lastNote: option.result,
  };
}

/** After reading the result: on to the next turn. */
export function afterResult(def: CharacterDef, run: RunState): RunState {
  return endTurn(def, run, {}, '');
}

/** Applies the per-turn drift and any extra effects, then moves on. */
function endTurn(def: CharacterDef, run: RunState, effects: Stats, note: string): RunState {
  const delta = addEffects(effects, def.perTurn);
  const after: RunState = { ...run, stats: applyEffects(def, run.stats, delta), lastDelta: delta, lastNote: note };
  const early = def.earlyEnd?.(after);
  if (early) return { ...after, phase: 'ending', endingId: early };
  const turn = run.turn + 1;
  if (turn >= def.events.length) return { ...after, phase: 'ending', endingId: def.resolveEnding(after) };
  return { ...after, turn, phase: 'event', choice: undefined };
}

export const has = (run: RunState, flag: string) => run.flags.includes(flag);

/** Help towards unseen endings (hints, marks) starts once at least half of a character's endings are seen. */
export function halfSeen(def: CharacterDef, seen: string[]): boolean {
  return def.endings.filter((e) => seen.includes(`${def.id}:${e.id}`)).length * 2 >= def.endings.length;
}

/** How many of the ways to go on from this run end in one of `wanted`. A run that ends early counts for every turn it skips. */
function waysTo(def: CharacterDef, run: RunState, wanted: Set<string>, known: Map<string, number>): number {
  if (run.phase === 'ending') {
    return wanted.has(run.endingId ?? '') ? def.events.slice(run.turn + 1).reduce((n, e) => n * e.options.length, 1) : 0;
  }
  // Runs with the same turn, stats and flags go on alike.
  const id = `${run.turn}|${Object.values(run.stats).join()}|${[...new Set(run.flags)].sort().join()}`;
  let ways = known.get(id);
  if (ways === undefined) {
    ways = 0;
    for (const i of def.events[run.turn].options.keys()) ways += waysTo(def, afterResult(def, choose(def, run, i)), wanted, known);
    known.set(id, ways);
  }
  return ways;
}

/**
 * The options of the current event to mark as leading to an ending not seen yet: those with the most ways to one.
 * Following the marks from the start always reaches a new ending. Null before `halfSeen`, or when all are seen;
 * empty when no unseen ending can be reached any more.
 */
export function newEndingOptions(def: CharacterDef, run: RunState, seen: string[]): number[] | null {
  const wanted = new Set(def.endings.map((e) => e.id).filter((id) => !seen.includes(`${def.id}:${id}`)));
  if (run.phase !== 'event' || wanted.size === 0 || !halfSeen(def, seen)) return null;
  const known = new Map<string, number>();
  const ways = def.events[run.turn].options.map((_, i) => waysTo(def, afterResult(def, choose(def, run, i)), wanted, known));
  const best = Math.max(...ways);
  return best === 0 ? [] : ways.flatMap((w, i) => (w === best ? [i] : []));
}
