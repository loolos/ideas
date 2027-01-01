// Balance check for 文明对垒: computers play each other in every pairing, one process per CPU core.
// Usage: node tools/balance-clash.mjs [games per pairing, default 40] [only these plans, e.g. normal,rush]
import { fork } from 'node:child_process';
import { availableParallelism } from 'node:os';
import { createServer } from 'vite';

const n = Number(process.argv[2] ?? 40);
if (process.send) {
  const server = await createServer({ server: { middlewareMode: true, hmr: false, ws: false }, appType: 'custom', logLevel: 'error', optimizeDeps: { noDiscovery: true } });
  const { duel } = await server.ssrLoadModule('/apps/civ-clash/balance.ts');
  process.on('message', (job) => (job ? process.send(duel(...job, n)) : server.close().then(() => process.exit(0))));
  process.send(null);
} else {
  const jobs = [['rome', 'carthage', 'normal', 'normal'], ['rome', 'rome', 'normal', 'normal'], ['carthage', 'carthage', 'normal', 'normal']];
  for (const p of ['rush', 'greedy', 'turtle', 'only0', 'only1', 'only2']) jobs.push(['rome', 'carthage', p, 'normal'], ['carthage', 'rome', p, 'normal']);
  const only = process.argv[3]?.split(',');
  if (only) jobs.splice(0, jobs.length, ...jobs.filter((j) => only.includes(j[2])));
  for (let i = Math.min(availableParallelism(), jobs.length); i > 0; i--) {
    const child = fork(process.argv[1], [String(n)]);
    child.on('message', (line) => {
      if (line) console.log(line);
      child.send(jobs.shift() ?? null);
    });
  }
}
