// Balance report for 小兵冲阵: a bot plays every gate combination of each level
// (see apps/xiaobing-rush/bot.ts). Usage: node tools/balance-rush.mjs [levelIndex ...]
import { createServer } from 'vite';

const server = await createServer({ server: { middlewareMode: true }, appType: 'custom', logLevel: 'error' });
try {
  const { survey } = await server.ssrLoadModule('/apps/xiaobing-rush/bot.ts');
  const { LEVELS } = await server.ssrLoadModule('/apps/xiaobing-rush/level.ts');
  const pick = process.argv.slice(2).map(Number);
  for (const [i, level] of LEVELS.entries()) {
    if (pick.length && !pick.includes(i)) continue;
    const t = Date.now();
    const r = survey(level);
    console.log(`${i + 1}. ${level.name}: wins ${r.wins}/${r.total}, most left ${r.best.join(' ')}, median left ${r.median} (${((Date.now() - t) / 1000).toFixed(0)} s)`);
  }
} finally {
  await server.close();
}
