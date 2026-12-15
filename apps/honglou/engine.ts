import type { CharacterDef, RunState, Stats } from './types';

export function newRun(def: CharacterDef): RunState {
  return { charId: def.id, turn: 0, stats: { ...def.initial }, flags: [], phase: 'event' };
}

/** Adds effects to stats, clamped to 0..max of each stat. */
export function applyEffects(def: CharacterDef, stats: Stats, effects: Stats = {}): Stats {
  const next = { ...stats };
  for (const [key, delta] of Object.entries(effects)) {
    const max = def.stats.find((s) => s.key === key)?.max ?? 100;
    next[key] = Math.max(0, Math.min(max, (next[key] ?? 0) + delta));
  }
  return next;
}

export function addEffects(a: Stats = {}, b: Stats = {}): Stats {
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

/** After reading the result: go to the mini game, or straight on. */
export function afterResult(def: CharacterDef, run: RunState): RunState {
  if (def.events[run.turn].noMini) return endTurn(def, run, {}, '');
  return { ...run, phase: 'mini' };
}

/** Applies the mini game's effects and the per-turn drift, then moves on. */
export function endTurn(def: CharacterDef, run: RunState, effects: Stats, note: string): RunState {
  const delta = addEffects(effects, def.perTurn);
  const after: RunState = { ...run, stats: applyEffects(def, run.stats, delta), lastDelta: delta, lastNote: note };
  const early = def.earlyEnd?.(after);
  if (early) return { ...after, phase: 'ending', endingId: early };
  const turn = run.turn + 1;
  if (turn >= def.events.length) return { ...after, phase: 'ending', endingId: def.resolveEnding(after) };
  return { ...after, turn, phase: 'event', choice: undefined };
}

export const has = (run: RunState, flag: string) => run.flags.includes(flag);
