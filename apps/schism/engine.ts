import { CHAPTERS } from './chapters';
import { DOTS, ORDERS } from './places';
import type { OrderMark } from './MapView';
import type { BranchId, Fill } from './types';

export interface ChapterResult {
  sortRight: number;
  sortTotal: number;
  predRight: number;
  predTotal: number;
  /** Index of the chosen vote option, or -1 for 说不清. */
  vote: number;
}

export type Progress = Record<string, ChapterResult>;

/** Region fills as the player sees them in chapter `no`, before or after its reveal. */
export function mapAt(no: number, revealed: boolean): Record<string, Fill> {
  const out: Record<string, Fill> = {};
  for (const ch of CHAPTERS) {
    if (ch.no > no) break;
    Object.assign(out, ch.mapStart);
    if (ch.no < no || revealed) Object.assign(out, ch.mapEnd);
  }
  return out;
}

export function dotsAt(no: number) {
  return DOTS.filter((d) => d.from <= no && (d.to === undefined || d.to >= no));
}

export function ordersAt(no: number): OrderMark[] {
  return ORDERS.flatMap((o) =>
    o.places.filter((p) => p.from <= no && (p.to === undefined || p.to >= no)).map((p) => ({ at: p.at, icon: o.icon, color: o.color, name: o.name })),
  );
}

export interface PathStep {
  no: number;
  from: BranchId;
  to: BranchId;
  /** The vote counted only as "if you had stayed". */
  hypothetical: boolean;
}

/** Follow the player's votes down the tree. */
export function walk(progress: Progress): { mine: BranchId; steps: PathStep[] } {
  let mine: BranchId = 'trunk';
  const steps: PathStep[] = [];
  for (const ch of CHAPTERS) {
    const r = progress[ch.id];
    if (!r || r.vote < 0) continue;
    const target = ch.vote.options[r.vote]?.branch ?? null;
    if (!target) continue;
    const eligible = ch.vote.from.includes(mine);
    steps.push({ no: ch.no, from: mine, to: target, hypothetical: !eligible });
    if (eligible) mine = target;
  }
  return { mine, steps };
}

export function totals(progress: Progress) {
  let sr = 0;
  let st = 0;
  let pr = 0;
  let pt = 0;
  for (const r of Object.values(progress)) {
    sr += r.sortRight;
    st += r.sortTotal;
    pr += r.predRight;
    pt += r.predTotal;
  }
  return { sortRight: sr, sortTotal: st, predRight: pr, predTotal: pt };
}
