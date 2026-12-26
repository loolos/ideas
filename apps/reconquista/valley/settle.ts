/** The end of a month, told road by road: which steps there are, how long each takes and how it sounds. */
import type { SoundId } from '../sounds';
import { ROADS, type Game, type Outcome, type Report, type RoadId } from './engine';

/** `clash`: the dice are compared. `result`: what comes of it. `gold`: income and supplies. `relief`: a new enemy die. */
export type Step = { kind: 'clash' | 'result'; road: RoadId; ms: number; sound: SoundId } | { kind: 'gold' | 'relief'; ms: number; sound: SoundId };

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
  if ((o.type === 'retreat' || o.type === 'besieged') && o.loses !== undefined) return 'ambushed';
  if (o.type === 'besieged') return o.falls ? 'breach' : 'siege';
  if (o.type === 'advance') return o.kill ? 'ambush' : 'advance';
  if (o.type === 'regain') return o.done ? 'fall' : 'advance';
  if (o.type === 'ease') return o.foe ? 'advance' : 'retreat';
  return o.type === 'done' ? 'hold' : o.type;
}

export function tell(before: Game, report: Report): Play {
  const steps: Step[] = [];
  for (const road of ROADS) {
    const o = report.roads[road];
    if (o.type === 'done') continue;
    const ambush = (o.type === 'advance' && o.kill) || ((o.type === 'retreat' || o.type === 'besieged') && o.loses !== undefined);
    const big = (o.type === 'regain' && o.done) || ((o.type === 'siege' || o.type === 'besieged') && o.falls);
    steps.push({ kind: 'clash', road, ms: 430, sound: 'clash' });
    steps.push({ kind: 'result', road, ms: ambush ? 1700 : big ? 1000 : o.type === 'hold' ? 260 : 560, sound: soundOf(o) });
  }
  if (report.after.gold !== before.gold) steps.push({ kind: 'gold', ms: 380, sound: 'coin' });
  if (report.relief) steps.push({ kind: 'relief', ms: 1600, sound: 'relief' });
  return { before, report, steps, at: 0, last: report.after.result ?? 'roll' };
}

/** The game as it looks at this point of the story. */
export function scene({ before, report, steps, at }: Play): Game {
  const told = steps.slice(0, at + 1);
  const has = (test: (s: Step) => boolean) => told.some(test);
  const { after } = report;
  const west = has((s) => s.kind === 'result' && s.road === 'west');
  const south = has((s) => s.kind === 'result' && s.road === 'south');
  const relief = has((s) => s.kind === 'relief');
  return {
    ...before,
    ...(west && { west: after.west, siege: after.siege, foes: after.foes - Number(report.relief && !relief), relief: after.relief }),
    ...(south && { south: after.south, amaya: after.amaya, amayaTaken: after.amayaTaken, town: after.town, townStands: after.townStands, cave: after.cave }),
    ...(has((s) => s.kind === 'gold') && { gold: after.gold }),
  };
}

/** One sound for a whole month, for those who skip the animation: the most important thing that happened. */
export function summary(play: Play): SoundId {
  if (play.last !== 'roll') return play.last;
  const heard = play.steps.map((s) => s.sound);
  return (['fall', 'breach', 'ambushed', 'ambush', 'relief', 'unpaid', 'siege', 'advance', 'retreat'] as const).find((id) => heard.includes(id)) ?? 'roll';
}
