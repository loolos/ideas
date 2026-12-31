/** The end of a month, told step by step: which steps there are, how long each takes and how it sounds. */
import type { SoundId } from '../sounds';
import { SIDES, deed, type Game, type Gift, type Outcome, type Report, type SideId } from './engine';

/**
 * `clash` and `result`: the player and one side. `war`: a front between the two. `gift`: a side gives
 * a city away. `cool`: the stronger side likes the player less. `gold`: what the economy brings.
 */
export type Step = { ms: number; sound: SoundId } & ({ kind: 'clash' | 'result'; line: SideId } | { kind: 'war'; front: number } | { kind: 'gift'; gift: Gift } | { kind: 'cool'; line: SideId } | { kind: 'gold' });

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
  if (o.type === 'march') return o.foe ? 'retreat' : 'advance';
  return 'hold';
}

export function tell(before: Game, report: Report): Play {
  const steps: Step[] = [];
  for (const line of SIDES) {
    const o = report.lines[line];
    if (o.type === 'quiet') continue;
    const falls = (o.type === 'siege' || o.type === 'besieged') && o.falls;
    steps.push({ kind: 'clash', line, ms: 400, sound: 'clash' });
    steps.push({ kind: 'result', line, ms: falls ? 1100 : o.type === 'hold' ? 300 : 560, sound: soundOf(o) });
  }
  report.fronts.forEach((o, front) => steps.push({ kind: 'war', front, ms: o.type === 'siege' && o.falls ? 1000 : 480, sound: o.type === 'siege' ? (o.falls ? 'breach' : 'siege') : 'clash' }));
  for (const gift of report.gifts) steps.push({ kind: 'gift', gift, ms: 2100, sound: 'gain' });
  if (report.cooled) steps.push({ kind: 'cool', line: report.cooled, ms: 700, sound: 'retreat' });
  if (report.after.gold !== before.gold) steps.push({ kind: 'gold', ms: 380, sound: 'coin' });
  return { before, report, steps, at: 0, last: report.after.result ?? 'roll' };
}

export const toldSteps = (play: Play) => play.steps.slice(0, play.at + 1);
export const isTold = (play: Play, line: SideId) => toldSteps(play).some((s) => s.kind === 'result' && s.line === line);
export const isFought = (play: Play, front: number) => toldSteps(play).some((s) => s.kind === 'war' && s.front === front);

/** The game as it looks at this point of the story. */
export function scene(play: Play): Game {
  const { before, report } = play;
  const { after } = report;
  const told = toldSteps(play);
  const begun = told.some((s) => s.kind === 'result');
  const owner = { ...before.owner };
  for (const { line, front, capture } of report.captures) if (line ? isTold(play, line) : isFought(play, front!)) owner[capture.city] = capture.to;
  const gifts = told.flatMap((s) => (s.kind === 'gift' ? [s.gift] : []));
  for (const g of gifts) owner[g.city] = 'castile';
  const side = (id: SideId) => {
    const settled = gifts.some((g) => g.from === id) || told.some((s) => s.kind === 'cool');
    return {
      ...before.sides[id],
      favour: settled ? after.sides[id].favour : before.sides[id].favour + (begun ? deed(before, id) : 0),
      ...(isTold(play, id) && { pos: after.sides[id].pos, siege: after.sides[id].siege, threat: after.sides[id].threat }),
    };
  };
  return {
    ...before,
    owner,
    sides: { cordoba: side('cordoba'), berbers: side('berbers') },
    fronts: before.fronts.map((f, i) => (isFought(play, i) ? { ...f, pos: after.fronts[i].pos, siege: after.fronts[i].siege } : f)),
    ...(told.some((s) => s.kind === 'gold') && { gold: after.gold }),
  };
}

/** One sound for a whole month, for those who skip the animation: the most important thing that happened. */
export function summary(play: Play): SoundId {
  if (play.last !== 'roll') return play.last;
  const heard = play.steps.map((s) => s.sound);
  return (['fall', 'gain', 'breach', 'siege', 'advance', 'retreat'] as const).find((id) => heard.includes(id)) ?? 'roll';
}
