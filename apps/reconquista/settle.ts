/** The end of a month, told front by front: which steps there are, how long each takes and how it sounds. */
import { frontIds, isActive, type Game, type Outcome, type Report } from './engine';
import type { FrontId } from './campaign';
import type { SoundId } from './sounds';

/** `clash`: the dice are compared. `result`: the army moves or the siege goes on. `gold`: income and supplies. */
export type Step = { kind: 'clash' | 'result'; front: FrontId; ms: number; sound: SoundId } | { kind: 'gold'; ms: number; sound: SoundId };

export interface Play {
  /** The month as it was when the player ended it; it stays on screen until the steps are over. */
  before: Game;
  report: Report;
  steps: Step[];
  at: number;
  /** Heard when the last step is over. */
  last: SoundId;
}

function soundOf(o: Outcome): SoundId {
  if (o.type === 'siege') return o.falls ? 'fall' : 'siege';
  if (o.type === 'besieged') return o.falls ? 'breach' : 'siege';
  if (o.type === 'ease') return o.foe ? 'advance' : 'retreat';
  return o.type === 'done' ? 'hold' : o.type;
}

export function tell(before: Game, after: Game, report: Report): Play {
  const steps: Step[] = [];
  for (const front of frontIds(before).filter((id) => isActive(before, id))) {
    const o = report.fronts[front]!;
    steps.push({ kind: 'clash', front, ms: 430, sound: 'clash' });
    steps.push({ kind: 'result', front, ms: o.type === 'hold' ? 260 : (o.type === 'siege' || o.type === 'besieged') && o.falls ? 900 : 560, sound: soundOf(o) });
  }
  if (report.gold !== before.gold) steps.push({ kind: 'gold', ms: 380, sound: 'coin' });
  return { before, report, steps, at: 0, last: after.result ?? 'roll' };
}

/** The fronts whose result has been shown so far. */
export const shown = (play: Play): FrontId[] => play.steps.slice(0, play.at + 1).flatMap((s) => (s.kind === 'result' ? [s.front] : []));

/** One sound for a whole month, for those who skip the animation: the most important thing that happened. */
export function summary(play: Play): SoundId {
  if (play.last !== 'roll') return play.last;
  const heard = play.steps.map((s) => s.sound);
  return (['fall', 'breach', 'unpaid', 'siege', 'advance', 'retreat'] as const).find((id) => heard.includes(id)) ?? 'roll';
}
