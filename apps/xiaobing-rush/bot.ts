// A headless test player used to balance levels (run with `node tools/balance-rush.mjs`).
// It is not imported by the app, so it never ships in the bundle.
//
// The bot plays like a careful human: it picks the gates it is told to, dodges arrow
// rain, fire and the cavalry captain's charges, lets its archers thin out a squad before the spearmen
// go in, charges banner bearers at once, and at a city wall keeps to the ram.
import { BLAZE_H, CAV_RANGE, RAM_COVER, W, World, fireBurning, fireWarning, type Squad } from './engine';
import type { Level } from './level';

const STEP = 1 / 60;
const VIEW_H = 620;
const ARCHER_RANGE = 200;

export interface RunResult {
  won: boolean;
  left: number;
  time: number;
}

/** Plays one run. Bit k of mask picks the right-hand gate in the k-th row of gates. */
export function play(level: Level, mask: number, cautious: boolean): RunResult {
  const w = new World(level);
  w.viewH = VIEW_H;
  const rows = [...new Set(level.events.filter((e) => e.gates).map((e) => e.y))].sort((a, b) => a - b);
  for (let i = 0; i < 60 * 200 && w.status === 'playing'; i++) {
    if (i % 3 === 0) steer(w, rows, mask, cautious);
    w.step(STEP);
  }
  return { won: w.status === 'won', left: w.soldiers.length, time: Math.round(w.time) };
}

function steer(w: World, rows: number[], mask: number, cautious: boolean) {
  const r = w.armyRadius;
  let gx = w.ax;
  let gy = w.camY + 0.3 * w.viewH;

  // 1. The next gate row: walk through the chosen gate.
  const gate = w.gates.filter((g) => !g.used && g.y > w.ay).sort((a, b) => a.y - b.y)[0];
  if (gate) {
    const k = rows.indexOf(gate.y);
    const row = w.gates.filter((g) => g.y === gate.y).sort((a, b) => a.x - b.x);
    gx = row[(mask >> k) & 1].x;
    gy = gate.y + 40;
  }

  // 2. Enemies on the ground that are closer than the gate.
  const target = nearestThreat(w, gate ? gate.y : Infinity);
  if (target) [gx, gy] = engage(w, target, cautious);

  // Granaries nearby and no fight on: go and set them alight.
  if (!target) {
    const g = w.granaries.find((o) => o.alive && o.y > w.ay - 20 && o.y < w.ay + 200 && (!gate || o.y < gate.y));
    if (g) {
      gx = g.x;
      gy = g.y;
    }
  }

  // 3. The boss.
  const b = w.boss;
  if (b && b.alive && !target) {
    if (b.kind === 'gate' || b.kind === 'depot') {
      gx = b.x;
      gy = b.y;
    } else if (b.kind === 'guard' || b.phase === 'rest') {
      gx = b.x;
      gy = b.y;
    } else {
      // Step sideways out of his line: away from the line from him to his mark.
      const lx = b.aimX - b.x;
      const ly = b.aimY - b.y;
      const l = Math.hypot(lx, ly) || 1;
      const side = (w.ax - b.x) * ly - (w.ay - b.y) * lx > 0 ? 1 : -1;
      gx = w.ax + (side * ly * 120) / l;
      gy = w.ay - (side * lx * 120) / l;
      if (gx < 30 || gx > W - 30) {
        gx = w.ax - (side * ly * 120) / l;
        gy = w.ay + (side * lx * 120) / l;
      }
    }
  }

  // Don't run up the screen to meet trouble: squads march down to you anyway, and
  // charging ahead drags the army into fights the archers have not softened up.
  const bossNear = b && b.alive && !target && b.y < w.camY + w.viewH;
  if (!bossNear) gy = Math.min(gy, w.camY + (cautious ? 0.4 : 0.55) * w.viewH);

  // 4. Hazards override: arrow rain about to land, and fire ahead.
  for (const rn of w.rains) {
    if (rn.t <= 0) continue;
    const d = Math.hypot(w.ax - rn.x, w.ay - rn.y);
    if (d > rn.r + r + 4) continue;
    // A ram takes the arrows for those around it: stay put if it covers the drop.
    if (w.ram && w.ram.hp > 2 && Math.hypot(w.ram.x - rn.x, w.ram.y - rn.y) < RAM_COVER) continue;
    const dir = rn.x > W / 2 ? -1 : 1;
    gx = rn.x + dir * (rn.r + r + 20);
  }
  for (const f of w.fires) {
    if (f.ours || !(fireBurning(f) || fireWarning(f))) continue;
    if (f.y0 > w.ay + r + 80 || f.y1 < w.ay - r) continue;
    const left = f.x0 - r - 10;
    const right = f.x1 + r + 10;
    if (gx > f.x0 - r && gx < f.x1 + r) {
      if (left > 16 && (right > W - 16 || Math.abs(gx - left) < Math.abs(gx - right))) gx = left;
      else if (right < W - 16) gx = right;
      else gy = Math.min(gy, f.y0 - r - 20); // no way round: wait for it to die down
    }
  }

  // Mud ahead: walk round it through a gap if there is one.
  for (const m of w.muds) {
    if (m.y0 > w.ay + r + 120 || m.y1 < w.ay - r) continue;
    if (gx + r < m.x0 || gx - r > m.x1) continue;
    const left = m.x0 - r - 6;
    const right = m.x1 + r + 6;
    if (left > 16 && (right > W - 16 || Math.abs(gx - left) < Math.abs(gx - right))) gx = left;
    else if (right < W - 16) gx = right;
  }
  // A retreat: keep the whole army clear of the fire along the bottom of the screen.
  if (w.level.blaze) gy = Math.max(gy, w.camY + BLAZE_H + r + 30);

  w.tx = Math.max(r, Math.min(W - r, gx));
  w.tyScreen = Math.max(0.06, Math.min(0.9, (gy - w.camY) / w.viewH));
}

/** The nearest squad worth dealing with before the next gate. */
function nearestThreat(w: World, gateY: number): Squad | null {
  let best: Squad | null = null;
  let bestD = Infinity;
  for (const sq of w.squads) {
    if (!sq.awake || sq.foes.length === 0) continue;
    if (sq.y > gateY + 20 || sq.y < w.ay - 60) continue;
    const d = Math.hypot(sq.x - w.ax, sq.y - w.ay);
    if (d > 340) continue;
    // Archers on a wall cannot be reached: leave them to our own archers.
    if (sq.bow && w.boss && w.boss.kind === 'gate' && sq.y > w.boss.y) continue;
    if (d < bestD) {
      bestD = d;
      best = sq;
    }
  }
  return best;
}

/** Where to stand against a squad: go in, or hold at bow range while the archers shoot. */
function engage(w: World, sq: Squad, cautious: boolean): [number, number] {
  const strength = sq.foes.reduce((n, f) => n + f.hp, 0);
  const archers = w.archers;
  const spears = w.infantry;
  if (sq.banner || sq.bow) return [sq.x, sq.y];
  if (sq.cav && !sq.foes.some((f) => f.charging)) {
    // Stand just outside their charge range so the archers get free volleys.
    if (cautious && archers > 0) return [sq.x, sq.y - (CAV_RANGE + w.armyRadius + 12)];
    return [sq.x, sq.y];
  }
  if (cautious && archers > 0 && strength > spears * 1.2) return [sq.x, sq.y - Math.min(ARCHER_RANGE - 20, 170)];
  return [sq.x, sq.y];
}

/** Every gate combination, each played both ways; returns the best run per combination. */
export function survey(level: Level): { wins: number; total: number; best: number[]; median: number } {
  const rows = new Set(level.events.filter((e) => e.gates).map((e) => e.y)).size;
  const total = 1 << rows;
  const left: number[] = [];
  for (let m = 0; m < total; m++) {
    const a = play(level, m, true);
    const c = play(level, m, false);
    const won = [a, c].filter((x) => x.won).map((x) => x.left);
    if (won.length) left.push(Math.max(...won));
  }
  left.sort((a, b) => b - a);
  return { wins: left.length, total, best: left.slice(0, 5), median: left[Math.floor(left.length / 2)] ?? 0 };
}
