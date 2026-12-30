// Soldiers and buildings drawn in code, side view, in a box of 1 × 1 with the feet at the
// bottom middle. Shape tells the kind apart, colour tells the side.
import type { BuildingId, UnitId } from './data';

type Ctx = CanvasRenderingContext2D;
const SKIN = '#e8bd8f';
const LINE = '#2b2118';

function rider(c: Ctx, x: number, y: number, color: string) {
  c.fillStyle = color;
  c.fillRect(x - 0.1, y - 0.24, 0.2, 0.26);
  dot(c, x, y - 0.32, 0.095, SKIN);
}
function dot(c: Ctx, x: number, y: number, r: number, fill: string) {
  c.beginPath();
  c.arc(x, y, r, 0, Math.PI * 2);
  c.fillStyle = fill;
  c.fill();
}
function line(c: Ctx, x1: number, y1: number, x2: number, y2: number, w: number, color: string) {
  c.beginPath();
  c.moveTo(x1, y1);
  c.lineTo(x2, y2);
  c.lineWidth = w;
  c.strokeStyle = color;
  c.stroke();
}
/** Legs and body of someone on foot; `step` 0 or 1 swaps the legs. */
function walker(c: Ctx, color: string, dark: string, step: number) {
  const k = step ? 0.09 : -0.09;
  line(c, 0, -0.32, k, 0, 0.09, LINE);
  line(c, 0, -0.32, -k, 0, 0.09, LINE);
  c.fillStyle = color;
  c.fillRect(-0.16, -0.66, 0.32, 0.38);
  c.fillStyle = dark;
  c.fillRect(-0.16, -0.36, 0.32, 0.08);
  dot(c, 0, -0.77, 0.14, SKIN);
}

const UNIT_ART: Record<UnitId, (c: Ctx, color: string, dark: string, step: number) => void> = {
  legion(c, color, dark, step) {
    walker(c, color, dark, step);
    // Helmet with a crest, tall shield, short sword.
    c.fillStyle = '#c9a24a';
    c.fillRect(-0.15, -0.93, 0.3, 0.13);
    c.fillStyle = color;
    c.fillRect(-0.05, -1.05, 0.1, 0.14);
    line(c, 0.2, -0.45, 0.45, -0.62, 0.06, '#e8edf2');
    c.fillStyle = dark;
    c.fillRect(0.04, -0.68, 0.24, 0.46);
    dot(c, 0.16, -0.45, 0.06, '#e8c35a');
  },
  velite(c, color, dark, step) {
    walker(c, color, dark, step);
    c.fillStyle = '#8a8f94';
    c.fillRect(-0.15, -0.94, 0.3, 0.1);
    line(c, -0.35, -0.62, 0.42, -0.98, 0.055, '#f1e3b8');
    dot(c, -0.12, -0.48, 0.13, '#d9c9a0');
  },
  equite(c, color, _dark, step) {
    horse(c, '#7a4f2c', step);
    rider(c, 0, -0.62, color);
    line(c, 0.05, -0.7, 0.55, -0.82, 0.05, '#f1e3b8');
  },
  libyan(c, color, dark, step) {
    walker(c, color, dark, step);
    c.fillStyle = '#b9b2a2';
    c.beginPath();
    c.moveTo(-0.15, -0.82);
    c.lineTo(0, -1.05);
    c.lineTo(0.15, -0.82);
    c.fill();
    line(c, -0.35, -0.42, 0.68, -0.56, 0.055, '#f1e3b8');
    dot(c, 0.1, -0.45, 0.17, '#f0eee6');
    dot(c, 0.1, -0.45, 0.07, dark);
  },
  slinger(c, color, dark, step) {
    walker(c, color, dark, step);
    c.beginPath();
    c.arc(0.16, -1, 0.2, Math.PI * 0.9, Math.PI * 2.1);
    c.lineWidth = 0.05;
    c.strokeStyle = LINE;
    c.stroke();
    dot(c, 0.36, -0.97, 0.07, '#9a9a94');
  },
  elephant(c, color, dark, step) {
    const k = step ? 0.05 : -0.05;
    c.fillStyle = '#6d6a6b';
    for (const x of [-0.32, -0.12, 0.12, 0.28]) c.fillRect(x - 0.06 + (x < 0 ? k : -k), -0.3, 0.13, 0.3);
    c.fillStyle = '#8c898a';
    c.beginPath();
    c.ellipse(-0.04, -0.46, 0.42, 0.27, 0, 0, Math.PI * 2);
    c.fill();
    dot(c, 0.36, -0.55, 0.19, '#8c898a');
    dot(c, 0.27, -0.54, 0.13, '#6d6a6b');
    c.beginPath();
    c.moveTo(0.5, -0.5);
    c.quadraticCurveTo(0.62, -0.25, 0.52, -0.08);
    c.lineWidth = 0.08;
    c.strokeStyle = '#8c898a';
    c.stroke();
    line(c, 0.44, -0.42, 0.62, -0.4, 0.045, '#fff');
    c.fillStyle = color;
    c.fillRect(-0.26, -0.98, 0.36, 0.26);
    c.fillStyle = dark;
    c.fillRect(-0.3, -0.74, 0.44, 0.12);
    dot(c, -0.08, -1.05, 0.08, SKIN);
  },
};

function horse(c: Ctx, coat: string, step: number) {
  const k = step ? 0.08 : -0.08;
  for (const [x, d] of [[-0.26, k], [-0.2, -k], [0.18, -k], [0.24, k]]) line(c, x, -0.3, x + d, 0, 0.065, LINE);
  c.fillStyle = coat;
  c.beginPath();
  c.ellipse(0, -0.42, 0.34, 0.17, 0, 0, Math.PI * 2);
  c.fill();
  line(c, 0.26, -0.46, 0.44, -0.72, 0.15, coat);
  line(c, 0.42, -0.72, 0.56, -0.64, 0.11, coat);
  line(c, -0.32, -0.45, -0.46, -0.22, 0.06, LINE);
}

/** Height of each soldier in cells. */
export const TALL: Record<UnitId, number> = { legion: 2, velite: 1.9, equite: 2.5, libyan: 2, slinger: 1.9, elephant: 3.6 };

export function drawUnit(c: Ctx, k: UnitId, x: number, y: number, size: number, color: string, dark: string, step: number, flip: boolean) {
  c.save();
  c.translate(x, y);
  c.scale(flip ? -size : size, size);
  UNIT_ART[k](c, color, dark, step);
  c.restore();
}

/** Picture on a building's roof, centred in a 1 × 1 box. */
export function drawBadge(c: Ctx, k: BuildingId, x: number, y: number, size: number, color: string, dark: string) {
  c.save();
  c.translate(x, y);
  c.scale(size, size);
  if (k === 'market') {
    dot(c, -0.12, 0.08, 0.26, '#b8861f');
    dot(c, 0.12, -0.06, 0.28, '#f0c23c');
    dot(c, 0.12, -0.06, 0.16, '#d9a426');
  } else if (k === 'tower') {
    c.fillStyle = '#d8cdb8';
    c.fillRect(-0.24, -0.25, 0.48, 0.65);
    for (const i of [-0.3, -0.08, 0.14]) c.fillRect(i, -0.42, 0.16, 0.2);
    c.fillStyle = LINE;
    c.fillRect(-0.05, -0.08, 0.1, 0.25);
  } else if (k === 'city') {
    // A temple front.
    c.fillStyle = '#f4ecd8';
    c.beginPath();
    c.moveTo(-0.46, -0.14);
    c.lineTo(0, -0.42);
    c.lineTo(0.46, -0.14);
    c.fill();
    for (const i of [-0.38, -0.16, 0.06, 0.28]) c.fillRect(i, -0.1, 0.1, 0.38);
    c.fillRect(-0.46, 0.3, 0.92, 0.1);
  } else {
    c.translate(-0.03, 0.44);
    c.scale(0.86, 0.86);
    UNIT_ART[k](c, color, dark, 0);
  }
  c.restore();
}
