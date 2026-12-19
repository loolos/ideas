import { H, Mode, ROCK, W, WATER, type Agent, type Counts, type Sim } from './sim';
import { COLOR, KINDS, type Kind, type Sp } from './species';

type RGB = [number, number, number];

const SAND: RGB = [222, 204, 150];
const RICH: RGB = [104, 74, 44];
const LITTER: RGB = [70, 56, 40];
const GRASS: RGB[] = [
  [86, 176, 66],
  [112, 168, 56],
  [170, 160, 64],
  [146, 156, 112],
];

const mix = (a: RGB, b: RGB, t: number): RGB => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t];
const clamp = (v: number) => (v < 0 ? 0 : v > 1 ? 1 : v);

/** Cheap per-cell noise so the ground does not look like flat tiles. */
function noise(i: number) {
  const x = Math.sin(i * 12.9898) * 43758.5453;
  return x - Math.floor(x);
}

/** Paint soil, water, rock, dead matter and grass into a W×H pixel image. */
export function paintField(img: ImageData, sim: Sim) {
  const d = img.data;
  const season = sim.season;
  for (let i = 0; i < W * H; i++) {
    const n = noise(i) * 0.12 - 0.06;
    let c: RGB;
    if (sim.terrain[i] === WATER) c = [58 + n * 80, 126 + n * 80, 184 + n * 60];
    else if (sim.terrain[i] === ROCK) c = [140 + n * 120, 138 + n * 120, 134 + n * 120];
    else {
      c = mix(SAND, RICH, clamp(sim.nutrient[i] / 0.9));
      c = mix(c, LITTER, clamp(sim.detritus[i] * 0.45));
      const g = sim.grass[i];
      if (g > 0.01) c = mix(c, GRASS[season], clamp(Math.pow(g, 0.7) * 0.95));
      c = [c[0] * (1 + n), c[1] * (1 + n), c[2] * (1 + n)];
    }
    d[i * 4] = c[0];
    d[i * 4 + 1] = c[1];
    d[i * 4 + 2] = c[2];
    d[i * 4 + 3] = 255;
  }
}

const OUTLINE = 'rgba(30, 22, 14, 0.75)';

function ellipse(g: CanvasRenderingContext2D, x: number, y: number, rx: number, ry: number, fill: string) {
  g.beginPath();
  g.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2);
  g.fillStyle = fill;
  g.fill();
  g.stroke();
}

function tri(g: CanvasRenderingContext2D, pts: number[], fill: string) {
  g.beginPath();
  g.moveTo(pts[0], pts[1]);
  for (let k = 2; k < pts.length; k += 2) g.lineTo(pts[k], pts[k + 1]);
  g.closePath();
  g.fillStyle = fill;
  g.fill();
  g.stroke();
}

/**
 * Draw one creature, top-down, facing +x in a frame where 1 unit = 1 cell.
 * `grown` shrinks the young.
 */
export function drawCreature(g: CanvasRenderingContext2D, sp: Sp, grown: number, energy = 1) {
  g.lineWidth = 0.06;
  g.strokeStyle = OUTLINE;
  const s = 0.6 + 0.4 * grown;
  g.scale(s, s);
  if (sp === 'rabbit') {
    ellipse(g, 0.2, 0.1, 0.22, 0.06, '#c9ab86');
    ellipse(g, 0.2, -0.1, 0.22, 0.06, '#c9ab86');
    ellipse(g, -0.05, 0, 0.36, 0.26, '#dcc4a2');
    ellipse(g, 0.3, 0, 0.17, 0.15, '#d2b893');
    ellipse(g, -0.4, 0, 0.1, 0.1, '#fbf8f2');
  } else if (sp === 'deer') {
    ellipse(g, -0.62, 0, 0.1, 0.09, '#fbf5ea');
    ellipse(g, 0, 0, 0.62, 0.27, '#b07438');
    ellipse(g, 0.68, 0, 0.2, 0.15, '#9c6530');
    if (grown >= 1) {
      g.beginPath();
      g.moveTo(0.66, 0.1);
      g.lineTo(0.5, 0.42);
      g.lineTo(0.4, 0.5);
      g.moveTo(0.53, 0.35);
      g.lineTo(0.66, 0.48);
      g.moveTo(0.66, -0.1);
      g.lineTo(0.5, -0.42);
      g.lineTo(0.4, -0.5);
      g.moveTo(0.53, -0.35);
      g.lineTo(0.66, -0.48);
      g.strokeStyle = '#5b3b1c';
      g.lineWidth = 0.07;
      g.stroke();
      g.lineWidth = 0.06;
      g.strokeStyle = OUTLINE;
    }
  } else if (sp === 'fox') {
    ellipse(g, -0.62, 0, 0.3, 0.12, '#e3701e');
    ellipse(g, -0.9, 0, 0.08, 0.07, '#fbf7f0');
    ellipse(g, 0, 0, 0.42, 0.2, '#ee7c22');
    tri(g, [0.32, 0.17, 0.32, -0.17, 0.74, 0], '#f08a30');
    tri(g, [0.36, 0.12, 0.3, 0.27, 0.46, 0.14], '#3a2414');
    tri(g, [0.36, -0.12, 0.3, -0.27, 0.46, -0.14], '#3a2414');
  } else if (sp === 'wolf') {
    ellipse(g, -0.78, 0, 0.27, 0.1, '#6d747d');
    ellipse(g, 0, 0, 0.6, 0.27, '#8c949e');
    ellipse(g, 0.64, 0, 0.24, 0.17, '#7d858f');
    tri(g, [0.56, 0.12, 0.48, 0.3, 0.66, 0.16], '#59606a');
    tri(g, [0.56, -0.12, 0.48, -0.3, 0.66, -0.16], '#59606a');
    ellipse(g, 0.88, 0, 0.07, 0.06, '#2b2f35');
  } else if (sp === 'hawk') {
    // Spread wings across y, tail fan behind, hooked head in front.
    tri(g, [-0.35, 0, -0.85, 0.28, -0.85, -0.28], '#6b4a2e');
    g.beginPath();
    g.moveTo(0.18, 0.08);
    g.quadraticCurveTo(0.12, 0.62, -0.22, 0.98);
    g.lineTo(-0.3, 0.6);
    g.quadraticCurveTo(-0.22, 0.3, -0.2, 0.08);
    g.moveTo(0.18, -0.08);
    g.quadraticCurveTo(0.12, -0.62, -0.22, -0.98);
    g.lineTo(-0.3, -0.6);
    g.quadraticCurveTo(-0.22, -0.3, -0.2, -0.08);
    g.fillStyle = '#8a6240';
    g.fill();
    g.stroke();
    ellipse(g, -0.05, 0, 0.36, 0.13, '#7a5534');
    ellipse(g, 0.36, 0, 0.13, 0.11, '#efe6d6');
    tri(g, [0.46, 0.04, 0.46, -0.04, 0.56, 0], '#e2b230');
  } else {
    const k = 0.55 + 0.45 * Math.min(1, energy);
    g.scale(k, k);
    g.beginPath();
    g.rect(-0.1, -0.05, 0.2, 0.42);
    g.fillStyle = '#f1e8d6';
    g.fill();
    g.stroke();
    g.beginPath();
    g.ellipse(0, -0.05, 0.42, 0.32, 0, Math.PI, 0);
    g.closePath();
    g.fillStyle = '#d8433b';
    g.fill();
    g.stroke();
    g.fillStyle = '#fff6ea';
    for (const [x, y] of [
      [-0.18, -0.18],
      [0.12, -0.26],
      [0.22, -0.1],
    ]) {
      g.beginPath();
      g.arc(x, y, 0.06, 0, Math.PI * 2);
      g.fill();
    }
  }
}

function grownOf(a: Agent) {
  if (a.sp === 'mushroom') return 1;
  const adult = { rabbit: 600, deer: 2400, fox: 1800, wolf: 2400, hawk: 2400 }[a.sp] ?? 1;
  return Math.min(1, a.age / adult);
}

export interface FrameOpts {
  cs: number;
  field: HTMLCanvasElement;
  /** The creature under the magnifier, and where it has been. */
  sel?: Agent | null;
  trail?: { x: number; y: number }[];
}

/** Field image, burrows, mushrooms, then animals on top. */
export function drawFrame(g: CanvasRenderingContext2D, sim: Sim, o: FrameOpts) {
  const { cs } = o;
  g.imageSmoothingEnabled = false;
  g.drawImage(o.field, 0, 0, W * cs, H * cs);
  const dens = new Set<string>();
  for (const a of sim.agents) {
    if (a.sp !== 'rabbit' || a.dead) continue;
    const key = `${Math.round(a.denX)},${Math.round(a.denY)}`;
    if (dens.has(key)) continue;
    dens.add(key);
    g.beginPath();
    g.ellipse(a.denX * cs, a.denY * cs, cs * 0.45, cs * 0.32, 0, 0, Math.PI * 2);
    g.fillStyle = 'rgba(40, 26, 14, 0.7)';
    g.fill();
  }
  const { sel, trail } = o;
  if (sel && trail && trail.length > 1) {
    g.beginPath();
    g.moveTo(trail[0].x * cs, trail[0].y * cs);
    for (const p of trail) g.lineTo(p.x * cs, p.y * cs);
    g.strokeStyle = 'rgba(255, 255, 255, 0.55)';
    g.lineWidth = Math.max(1, cs * 0.18);
    g.setLineDash([cs * 0.4, cs * 0.3]);
    g.stroke();
    g.setLineDash([]);
  }
  const order: Sp[] = ['mushroom', 'rabbit', 'fox', 'deer', 'wolf', 'hawk'];
  for (const sp of order)
    for (const a of sim.agents) {
      if (a.sp !== sp || a.dead) continue;
      if (a.mode === Mode.Hide) continue;
      g.save();
      g.translate(a.x * cs, a.y * cs);
      // Drawn larger than a cell so they stay readable on a phone.
      g.scale(cs * 1.6, cs * 1.6);
      if (sp === 'hawk') {
        // Ground shadow, offset so the bird reads as flying above.
        g.beginPath();
        g.ellipse(0.35, 0.45, 0.5, 0.22, 0, 0, Math.PI * 2);
        g.fillStyle = 'rgba(0, 0, 0, 0.22)';
        g.fill();
      }
      if (sp !== 'mushroom') g.rotate(Math.atan2(a.hy, a.hx));
      drawCreature(g, sp, grownOf(a), a.e);
      g.restore();
    }
  if (sel) {
    const hidden = sel.mode === Mode.Hide;
    const x = (hidden ? sel.denX : sel.x) * cs;
    const y = (hidden ? sel.denY : sel.y) * cs;
    const r = cs * (sel.sp === 'deer' || sel.sp === 'wolf' ? 1.5 : 1.1);
    g.beginPath();
    g.arc(x, y, r, 0, Math.PI * 2);
    g.lineWidth = Math.max(1.5, cs * 0.2);
    g.strokeStyle = sel.dead ? 'rgba(40, 40, 40, 0.8)' : 'rgba(255, 255, 255, 0.95)';
    g.stroke();
    g.beginPath();
    g.arc(x, y, r + g.lineWidth, 0, Math.PI * 2);
    g.lineWidth = Math.max(1, cs * 0.08);
    g.strokeStyle = 'rgba(0, 0, 0, 0.5)';
    g.stroke();
  }
}

/** A small picture of a kind, for buttons and the legend. */
export function drawIcon(g: CanvasRenderingContext2D, kind: Kind, size: number) {
  g.clearRect(0, 0, size, size);
  g.save();
  g.translate(size / 2, size / 2);
  if (kind === 'grass') {
    g.strokeStyle = '#3f8f2f';
    g.lineWidth = size * 0.07;
    g.lineCap = 'round';
    for (const [dx, h, lean] of [
      [-0.22, 0.32, -0.12],
      [-0.08, 0.4, -0.04],
      [0.06, 0.36, 0.06],
      [0.2, 0.3, 0.14],
    ]) {
      g.beginPath();
      g.moveTo(dx * size, 0.3 * size);
      g.quadraticCurveTo(dx * size, (0.3 - h / 2) * size, (dx + lean) * size, (0.3 - h) * size);
      g.stroke();
    }
  } else {
    const cell = kind === 'deer' || kind === 'wolf' ? size / 1.9 : kind === 'mushroom' ? size / 1.1 : size / 1.4;
    g.scale(cell, cell);
    if (kind !== 'mushroom') {
      g.rotate(-Math.PI / 2);
      if (kind === 'fox') g.translate(0.12, 0);
      if (kind === 'wolf') g.translate(0.05, 0);
    } else g.translate(0, 0.08);
    drawCreature(g, kind, 1, 1);
  }
  g.restore();
}

/** Population lines, each scaled to its own peak so small and large populations both show. */
export function drawChart(
  g: CanvasRenderingContext2D,
  history: Counts[],
  w: number,
  h: number,
  opts: { pad: number; grid: string; perYear: number; yearOffset: number },
) {
  g.clearRect(0, 0, w, h);
  const { pad } = opts;
  const n = history.length;
  if (n < 2) return;
  const x = (k: number) => pad + (k / (n - 1)) * (w - pad * 2);
  if (opts.perYear > 0) {
    g.strokeStyle = opts.grid;
    g.lineWidth = 1;
    for (let k = opts.perYear - (opts.yearOffset % opts.perYear); k < n; k += opts.perYear) {
      g.beginPath();
      g.moveTo(Math.round(x(k)) + 0.5, pad);
      g.lineTo(Math.round(x(k)) + 0.5, h - pad);
      g.stroke();
    }
  }
  for (const kind of KINDS) {
    let max = 0;
    for (const c of history) if (c[kind] > max) max = c[kind];
    if (max === 0) continue;
    g.beginPath();
    for (let k = 0; k < n; k++) {
      const y = h - pad - ((history[k][kind] ?? 0) / max) * (h - pad * 2);
      if (k === 0) g.moveTo(x(k), y);
      else g.lineTo(x(k), y);
    }
    g.strokeStyle = COLOR[kind];
    g.lineWidth = kind === 'grass' ? 1.5 : 2;
    g.lineJoin = 'round';
    g.stroke();
  }
}
