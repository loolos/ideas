/** The end of a week, told line by line: which steps there are, how long each takes and how it sounds. */
import type { SoundId } from '../sounds';
import { FOES, LINES, isAlly, isMassed, type AllyId, type Game, type LineId, type Outcome, type Report } from './engine';

/**
 * `clash`: the dice are compared. `result`: what comes of it. `gold`: what the economy brings. `relief`: a new enemy die.
 * `fort`: a stronghold falls and the enemy before it is routed. `massed`: both have, and he brings his main army. */
export type Step = { kind: 'clash' | 'result'; line: LineId; ms: number; sound: SoundId } | { kind: 'fort'; ally: AllyId; ms: number; sound: SoundId } | { kind: 'gold' | 'relief' | 'massed'; ms: number; sound: SoundId };

export interface Play {
  /** The week as it was when the player ended it; it stays on screen until the steps are over. */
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

export function tell(before: Game, report: Report): Play {
  const steps: Step[] = [];
  // The allies first: the week ends with the player's own line.
  for (const line of [...LINES.slice(1), 'main'] as LineId[]) {
    const o = report.lines[line];
    if (o.type === 'done') continue;
    const joins = isAlly(line) && report.joined.includes(line);
    const big = joins || ((o.type === 'siege' || o.type === 'besieged') && o.falls);
    steps.push({ kind: 'clash', line, ms: 400, sound: 'clash' });
    steps.push({ kind: 'result', line, ms: big ? 1000 : o.type === 'hold' ? 260 : 560, sound: joins ? 'gain' : soundOf(o) });
    if (joins && !report.after.result) steps.push({ kind: 'fort', ally: line, ms: 2100, sound: 'ambush' });
  }
  if (report.joined.length && isMassed(report.after) && !report.after.result) steps.push({ kind: 'massed', ms: 2300, sound: 'relief' });
  if (report.after.gold !== before.gold) steps.push({ kind: 'gold', ms: 380, sound: 'coin' });
  if (report.relief) steps.push({ kind: 'relief', ms: 1600, sound: 'relief' });
  return { before, report, steps, at: 0, last: report.after.result ?? 'roll' };
}

export const isTold = (play: Play, line: LineId) => play.steps.slice(0, play.at + 1).some((s) => s.kind === 'result' && s.line === line);

/** The game as it looks at this point of the story. */
export function scene(play: Play): Game {
  const { before, report } = play;
  const { after } = report;
  const ally = (id: 'castile' | 'navarre') => {
    if (!isTold(play, id)) return before.allies[id];
    const { hearts, pos, siege, city } = after.allies[id];
    return { ...before.allies[id], hearts, pos, siege, city };
  };
  const told = play.steps.slice(0, play.at + 1);
  return {
    ...before,
    foes: before.foes - FOES.routed * told.filter((s) => s.kind === 'fort').length + told.filter((s) => s.kind === 'relief').length,
    allies: { castile: ally('castile'), navarre: ally('navarre') },
    ...(isTold(play, 'main') && { pos: after.pos, camp: after.camp, city: after.city }),
    ...(told.some((s) => s.kind === 'gold') && { gold: after.gold }),
  };
}

/** One sound for a whole week, for those who skip the animation: the most important thing that happened. */
export function summary(play: Play): SoundId {
  if (play.last !== 'roll') return play.last;
  const heard = play.steps.map((s) => s.sound);
  return (['fall', 'breach', 'gain', 'relief', 'siege', 'advance', 'retreat'] as const).find((id) => heard.includes(id)) ?? 'roll';
}
