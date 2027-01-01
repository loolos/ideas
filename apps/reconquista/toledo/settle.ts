/** The end of a month, told step by step: which steps there are, how long each takes and how it sounds. */
import type { SoundId } from '../sounds';
import { BUFFERS, CITIES, COUNTDOWN, HOST, owns, type CityId, type Game, type Outcome, type Report } from './engine';

/**
 * `clash` and `result`: the dice at one city. `omen`: a city was taken and the countdown jumps.
 * `tick`: the countdown of the month. `landing`: the Almoravids come. `march`: their armies move.
 * `held`: Toledo stood another month. `more`: new black dice. `dawn`: they give up.
 */
export type Step = { ms: number; sound: SoundId } & ({ kind: 'clash' | 'result' | 'omen'; line: CityId } | { kind: 'tick' | 'landing' | 'march' | 'held' | 'more' | 'dawn' | 'gold' });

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
  if (o.type === 'march') return o.back ? 'retreat' : 'advance';
  if (o.type === 'slip') return 'retreat';
  return o.type === 'ease' ? 'advance' : 'hold';
}

export function tell(before: Game, report: Report): Play {
  const steps: Step[] = [];
  const { after } = report;
  // Toledo last: everything hangs on it.
  for (const line of [...BUFFERS, 'toledo' as const]) {
    const o = report.lines[line];
    if (!o || o.type === 'quiet') continue;
    const falls = (o.type === 'siege' || o.type === 'besieged') && o.falls;
    steps.push({ kind: 'clash', line, ms: 400, sound: 'clash' });
    steps.push({ kind: 'result', line, ms: falls ? 1300 : o.type === 'hold' ? 320 : 600, sound: soundOf(o) });
    if (o.type === 'siege' && o.falls) steps.push({ kind: 'omen', line, ms: 1500, sound: 'omen' });
  }
  if (after.gold !== before.gold) steps.push({ kind: 'gold', ms: 380, sound: 'coin' });
  if (before.phase === 'taifas') {
    steps.push({ kind: 'tick', ms: 350, sound: 'take' });
    if (report.landing) steps.push({ kind: 'landing', ms: 5600, sound: 'landing' });
  } else {
    if (BUFFERS.some((r) => report.moves[r] !== 0)) steps.push({ kind: 'march', ms: 1000, sound: 'tramp' });
    if (after.result !== 'lost') steps.push({ kind: 'held', ms: 800, sound: 'gain' });
    if (after.result === 'won') steps.push({ kind: 'dawn', ms: 3000, sound: 'dawn' });
    if (!after.result) steps.push({ kind: 'more', ms: 1300, sound: 'more' });
  }
  return { before, report, steps, at: 0, last: after.result ?? 'roll' };
}

export const toldSteps = (play: Play) => play.steps.slice(0, play.at + 1);
export const isTold = (play: Play, line: CityId) => toldSteps(play).some((s) => s.kind === 'result' && s.line === line);

/** The game as it looks at this point of the story. */
export function scene(play: Play): Game {
  const { before, report } = play;
  const { after } = report;
  const told = toldSteps(play);
  const has = (kind: Step['kind']) => told.some((s) => s.kind === kind);
  const lines = CITIES.filter((c) => isTold(play, c));
  const omens = told.filter((s) => s.kind === 'omen').length;
  return {
    ...before,
    owned: [...before.owned.filter((c) => !(lines.includes(c) && report.lost.includes(c))), ...report.taken.filter((c) => lines.includes(c))],
    roads: Object.fromEntries(CITIES.map((c) => [c, lines.includes(c) ? { ...after.roads[c], from: before.roads[c].from } : before.roads[c]])) as Game['roads'],
    threat: Object.fromEntries(CITIES.map((c) => [c, (lines.includes(c) ? after : before).threat[c]])) as Game['threat'],
    countdown: has('tick') ? after.countdown : Math.min(COUNTDOWN.full, before.countdown + omens * COUNTDOWN.city),
    ...(has('march') && { routes: after.routes }),
    ...(has('held') && { held: after.held }),
    ...(has('more') && { host: before.host + HOST.more }),
    ...(has('gold') && { gold: after.gold }),
    ...(has('landing') && { phase: after.phase, host: after.host }),
  };
}

/** Lost to the Almoravids, unlike a city that never was the player's. */
export const isBlack = (g: Game, c: CityId) => g.phase === 'host' && !owns(g, c) && g.threat[c] > 0;

/** One sound for a whole month, for those who skip the animation: the most important thing that happened. */
export function summary(play: Play): SoundId {
  if (play.last !== 'roll') return play.last;
  const heard = play.steps.map((s) => s.sound);
  return (['landing', 'fall', 'breach', 'siege', 'advance', 'retreat', 'tramp'] as const).find((id) => heard.includes(id)) ?? 'roll';
}
