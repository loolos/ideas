// Plays computers against each other. Run with: node tools/balance-clash.mjs [games]
import { Computer, NORMAL, type Plan } from './ai';
import type { CivId } from './data';
import { Game } from './engine';

export const PLANS: Record<string, Plan> = {
  normal: NORMAL,
  rush: { markets: 0, towers: 0, upgradeAt: 12 },
  econ: { markets: 7, towers: 1, upgradeAt: 9 },
  greedy: { markets: 5, towers: 1, upgradeAt: 6, greedy: true },
  notower: { ...NORMAL, towers: 0 },
  towers: { ...NORMAL, towers: 4 },
  turtle: { markets: 4, towers: 6, upgradeAt: 9 },
  only0: { ...NORMAL, only: 0 },
  only1: { ...NORMAL, only: 1 },
  only2: { ...NORMAL, only: 2 },
};

/** Win share of `a` with plan `pa`, over n games each pair of games on the same seeds with the sides swapped. */
export function duel(a: CivId, b: CivId, pa: string, pb: string, n: number, rate = 1) {
  let wins = 0, time = 0;
  const turns: number[] = [];
  for (let i = 1; i <= n; i++) {
    const me = i % 2 ? 0 : 1;
    const seed = (i + 1) >> 1;
    const g = Game.start(me === 0 ? [a, b] : [b, a]);
    g.sides[me === 0 ? 0 : 1].rate = rate;
    const c = [new Computer(g, 0, PLANS[me === 0 ? pa : pb], seed * 7919), new Computer(g, 1, PLANS[me === 0 ? pb : pa], seed * 104729)];
    while (!g.state.over) { c[0].play(); c[1].play(); g.step(); }
    if (g.state.over.winner === me) wins++;
    else if (g.state.over.winner === null) wins += 0.5;
    if (g.state.over.reason === 'time') time++;
    turns.push(g.state.turn);
  }
  turns.sort((x, y) => x - y);
  return `${a} ${pa} vs ${b} ${pb}`.padEnd(36) + ` win ${((wins / n) * 100).toFixed(0).padStart(3)}%  at limit ${((time / n) * 100).toFixed(0).padStart(3)}%  turns ${turns[n >> 1]} (${turns[Math.floor(n * 0.1)]}-${turns[Math.floor(n * 0.9)]})`;
}
