import { C_DUG, C_SOIL, DAY, G, H, NIGHT_FROM, W, sunPos, type Ant, type FoodKind, type RoomKind, type Sim } from './sim';

/** Stable per-cell noise in [0, 1). */
function hash(i: number) {
  let x = (i * 2654435761) >>> 0;
  x ^= x >>> 15;
  x = Math.imul(x, 2246822519) >>> 0;
  x ^= x >>> 13;
  return (x >>> 0) / 4294967296;
}

const mix = (a: number[], b: number[], t: number) => a.map((v, k) => Math.round(v + (b[k] - v) * t));
const rgb = (c: number[]) => `rgb(${c[0]},${c[1]},${c[2]})`;

const SOIL_TOP = [150, 112, 74];
const SOIL_DEEP = [92, 64, 44];
const TUNNEL = '#22160f';
const MOUND = [182, 144, 98];

/** Draws soil, tunnels and the mound to an offscreen canvas. Redrawn only when they change. */
export function drawTerrain(g: CanvasRenderingContext2D, sim: Sim, cs: number) {
  g.clearRect(0, 0, W * cs, H * cs);
  for (let y = 0; y < H; y++)
    for (let x = 0; x < W; x++) {
      const i = y * W + x;
      const c = sim.cells[i];
      if (c === C_SOIL) {
        const h = hash(i);
        const base = mix(SOIL_TOP, SOIL_DEEP, (y - G) / (H - G));
        g.fillStyle = rgb(base.map((v) => v + (h - 0.5) * 18));
        g.fillRect(x * cs, y * cs, cs + 0.5, cs + 0.5);
        if (h > 0.9) {
          g.fillStyle = 'rgba(40,28,20,0.35)';
          g.beginPath();
          g.arc((x + hash(i + 7)) * cs, (y + hash(i + 3)) * cs, cs * 0.18, 0, Math.PI * 2);
          g.fill();
        } else if (h < 0.06) {
          g.fillStyle = 'rgba(230,210,170,0.25)';
          g.fillRect((x + 0.3) * cs, (y + 0.4) * cs, cs * 0.25, cs * 0.25);
        }
      }
    }
  // The mound is drawn as a smooth outline through the top of each column.
  g.beginPath();
  g.moveTo(0, G * cs);
  for (let x = 0; x < W; x++) g.lineTo((x + 0.5) * cs, (G - sim.mound[x]) * cs);
  g.lineTo(W * cs, (G - sim.mound[W - 1]) * cs);
  g.lineTo(W * cs, G * cs + 1);
  g.lineTo(0, G * cs + 1);
  g.closePath();
  g.fillStyle = rgb(MOUND);
  g.fill();
  g.save();
  g.clip();
  for (let k = 0; k < 260; k++) {
    g.fillStyle = hash(k + 900) > 0.5 ? 'rgba(90,60,30,0.3)' : 'rgba(255,240,200,0.3)';
    g.fillRect(hash(k) * W * cs, (G - 1 - hash(k + 300) * 8) * cs, cs * 0.25, cs * 0.25);
  }
  g.restore();
  // Tunnels: slightly oversized rounded cells so bends look dug rather than pixelated.
  g.fillStyle = TUNNEL;
  for (let i = G * W; i < W * H; i++) {
    if (sim.cells[i] !== C_DUG) continue;
    const x = i % W;
    const y = Math.floor(i / W);
    g.beginPath();
    g.roundRect((x - 0.12) * cs, (y - 0.12) * cs, cs * 1.24, cs * 1.24, cs * 0.45);
    g.fill();
  }
  // Grass along bare ground.
  g.strokeStyle = '#5c9a3c';
  g.lineWidth = Math.max(1, cs * 0.12);
  for (let x = 0; x < W; x++) {
    if (sim.mound[x] > 0 || x === sim.E) continue;
    for (let k = 0; k < 3; k++) {
      const gx = (x + 0.15 + k * 0.33) * cs;
      const hgt = cs * (0.35 + hash(x * 3 + k) * 0.55);
      g.beginPath();
      g.moveTo(gx, G * cs);
      g.lineTo(gx + (hash(x + k * 11) - 0.5) * cs * 0.4, G * cs - hgt);
      g.stroke();
    }
  }
}

export interface DrawOpts {
  labels: boolean;
  zh: boolean;
  reduced: boolean;
  foot?: { x: number; k: number };
}

const ROOM_TINT: Record<RoomKind, string> = {
  queen: 'rgba(220,170,60,0.22)',
  nursery: 'rgba(240,160,200,0.2)',
  food: 'rgba(130,200,90,0.2)',
  rest: 'rgba(120,150,220,0.2)',
};
const ROOM_NAME: Record<RoomKind, [string, string]> = {
  queen: ['Royal', '王室'],
  nursery: ['Nursery', '育婴室'],
  food: ['Pantry', '粮仓'],
  rest: ['Rest', '休息室'],
};
const ROLE_COLOR: Record<string, string> = {
  nurse: '#ff9fcb',
  dig: '#ffc74d',
  forage: '#8be36b',
  rest: '#9db4ff',
  eat: '#9db4ff',
  idle: '#9db4ff',
  fight: '#ff4d4d',
  plug: '#ffc74d',
};
const FOOD_COLOR: Record<FoodKind, string> = { 0: '#c9a25a', 1: '#e3be78', 2: '#fbfbf5', 3: '#4a4630', 4: '#3a2f38' };

function daylight(t: number) {
  if (t < 0.05) return t / 0.05;
  if (t < NIGHT_FROM - 0.05) return 1;
  if (t < NIGHT_FROM) return (NIGHT_FROM - t) / 0.05;
  return 0;
}

export function drawFrame(g: CanvasRenderingContext2D, sim: Sim, cs: number, terrain: HTMLCanvasElement, o: DrawOpts) {
  const t = (sim.tick % DAY) / DAY;
  const light = daylight(t);
  const skyH = G * cs;

  // Sky
  const sky = g.createLinearGradient(0, 0, 0, skyH);
  sky.addColorStop(0, rgb(mix([12, 20, 48], [110, 182, 236], light)));
  sky.addColorStop(1, rgb(mix([40, 46, 80], [200, 230, 246], light)));
  g.fillStyle = sky;
  g.fillRect(0, 0, W * cs, skyH);
  const sun = sunPos(sim.tick);
  if (sun) {
    const sx = sun.x * cs;
    const sy = sun.y * cs;
    g.fillStyle = '#ffd95a';
    g.beginPath();
    g.arc(sx, sy, cs * 1.3, 0, Math.PI * 2);
    g.fill();
    if (sim.shadesT > 0) {
      // Easter egg: the sun puts on sunglasses.
      g.fillStyle = '#141414';
      g.beginPath();
      g.ellipse(sx - cs * 0.5, sy - cs * 0.15, cs * 0.45, cs * 0.32, 0, 0, Math.PI * 2);
      g.ellipse(sx + cs * 0.5, sy - cs * 0.15, cs * 0.45, cs * 0.32, 0, 0, Math.PI * 2);
      g.fill();
      g.fillRect(sx - cs * 0.6, sy - cs * 0.3, cs * 1.2, cs * 0.12);
      g.strokeStyle = '#8a5a00';
      g.lineWidth = Math.max(1, cs * 0.12);
      g.beginPath();
      g.arc(sx, sy + cs * 0.2, cs * 0.5, 0.3, Math.PI - 0.3);
      g.stroke();
    }
  } else {
    const p = (t - NIGHT_FROM) / (1 - NIGHT_FROM);
    g.fillStyle = '#e8ecf5';
    g.beginPath();
    g.arc(p * W * cs, skyH * (0.8 - Math.sin(p * Math.PI) * 0.6), cs * 1.0, 0, Math.PI * 2);
    g.fill();
    g.fillStyle = 'rgba(255,255,255,0.7)';
    for (let k = 0; k < 18; k++) g.fillRect(hash(k) * W * cs, hash(k + 50) * skyH * 0.7, 1.2, 1.2);
  }

  if (sim.rainbowT > 0) {
    g.save();
    g.globalAlpha = Math.min(1, sim.rainbowT / 120) * 0.55;
    g.lineWidth = cs * 0.45;
    ['#ff4b4b', '#ff9e3d', '#ffe14d', '#5fd35f', '#4da6ff', '#7a5cff'].forEach((c, k) => {
      g.strokeStyle = c;
      g.beginPath();
      g.arc(W * cs * 0.5, skyH * 1.05, W * cs * 0.42 - k * cs * 0.45, Math.PI, 0);
      g.stroke();
    });
    g.restore();
  }

  g.drawImage(terrain, 0, 0, W * cs, H * cs);

  // Flood water
  g.fillStyle = 'rgba(70,150,235,0.62)';
  g.beginPath();
  for (let i = G * W; i < W * H; i++) if (sim.water[i]) g.rect((i % W) * cs - 0.5, Math.floor(i / W) * cs - 0.5, cs + 1, cs + 1);
  g.fill();

  if (o.labels) {
    for (const r of sim.rooms) {
      g.fillStyle = ROOM_TINT[r.kind];
      for (const c of r.cells) if (sim.cells[c] === C_DUG) g.fillRect((c % W) * cs, Math.floor(c / W) * cs, cs, cs);
    }
    for (let x = 0; x < W; x++) {
      if (sim.pher[x] < 0.05) continue;
      g.fillStyle = `rgba(120,240,120,${Math.min(0.8, sim.pher[x] / 4)})`;
      g.fillRect(x * cs, (sim.surfY(x) + 0.85) * cs, cs, cs * 0.18);
    }
  }

  // Stored food
  for (let i = G * W; i < W * H; i++) {
    const n = sim.food[i];
    if (!n) continue;
    const x = i % W;
    const y = Math.floor(i / W);
    g.fillStyle = FOOD_COLOR[sim.foodKind[i] as FoodKind];
    for (let k = 0; k < n; k++) {
      g.beginPath();
      g.arc((x + 0.25 + (k % 2) * 0.5) * cs, (y + 0.75 - Math.floor(k / 2) * 0.4) * cs, cs * 0.2, 0, Math.PI * 2);
      g.fill();
    }
  }

  // Brood
  const slot = new Map<number, number>();
  for (const b of sim.brood) {
    if (b.carrier) continue;
    const k = slot.get(b.cell) ?? 0;
    slot.set(b.cell, k + 1);
    drawBrood(g, (b.cell % W + 0.3 + (k % 2) * 0.45) * cs, (Math.floor(b.cell / W) + 0.65 - Math.floor(k / 2) * 0.35) * cs, cs, b.stage, b.fed);
  }

  // Soil falling or rolling down the mound
  g.fillStyle = '#a07a52';
  for (const gr of sim.grains) {
    g.beginPath();
    g.arc(gr.x * cs, gr.y * cs, cs * 0.32, 0, Math.PI * 2);
    g.fill();
  }

  // Food on the surface
  for (const it of sim.items) {
    const x = (it.x + 0.5) * cs;
    const y = (sim.surfY(it.x) + 1) * cs;
    const s = cs * (0.8 + Math.sqrt(it.amount / it.max));
    drawItem(g, x, y, s, it.kind);
  }

  // Queen
  const q = sim.queen;
  const qf = Math.min(1, q.mt / 7);
  const qx = (q.px + (q.x - q.px) * qf + 0.5) * cs;
  const qy = (q.py + (q.y - q.py) * qf + 0.5) * cs + (q.y < G ? cs * 0.25 : 0);
  drawAnt(g, qx, qy, q.ang, cs * 2.1, '#7c2a12', q.phase === 'land' || q.phase === 'dig' ? (q.x + q.y) * 0.7 : 0, true, q.phase === 'land');
  if (sim.crowned) drawCrown(g, qx + Math.cos(q.ang) * cs * 0.55, qy - cs * 0.45, cs);

  // Workers
  const legsT = o.reduced ? 0 : performance.now() / 70;
  for (const a of sim.ants) drawWorker(g, a, cs, o.labels, legsT, sim.period(a));

  if (sim.spider) drawSpider(g, sim, cs, legsT);

  // Night dims the outside world, rain greys it.
  if (light < 1) {
    g.fillStyle = `rgba(5,10,30,${(1 - light) * 0.4})`;
    g.fillRect(0, 0, W * cs, skyH);
  }
  if (sim.rain > 0) {
    g.fillStyle = 'rgba(60,70,90,0.35)';
    g.fillRect(0, 0, W * cs, skyH);
    g.strokeStyle = 'rgba(200,220,255,0.75)';
    g.lineWidth = 1;
    const now = o.reduced ? 0 : performance.now() / 4;
    g.beginPath();
    for (let k = 0; k < 70; k++) {
      const x = hash(k) * W * cs;
      const y = (hash(k + 99) * skyH + now * (0.6 + hash(k + 7) * 0.4)) % skyH;
      g.moveTo(x, y);
      g.lineTo(x - cs * 0.2, y + cs * 0.9);
    }
    g.stroke();
  }
  if (sim.partyT > 0) {
    const now = o.reduced ? 0 : performance.now() / 300;
    for (let k = 0; k < 24; k++) {
      g.fillStyle = ['#ff6fb5', '#ffd24d', '#6fd3ff', '#9cff6f'][k % 4];
      const x = (sim.E + Math.sin(now + k * 1.7) * 8) * cs;
      const y = (G - 2 - ((k * 0.7 + now * 2) % 8)) * cs;
      g.fillRect(x, y, cs * 0.35, cs * 0.35);
    }
  }
  if (o.foot) drawFoot(g, o.foot, cs);

  if (o.labels) {
    g.font = `600 ${Math.max(12, cs * 1.4)}px system-ui, sans-serif`;
    g.textAlign = 'center';
    g.textBaseline = 'bottom';
    for (const r of sim.rooms) {
      if (!r.cells.some((c) => sim.cells[c] === C_DUG)) continue;
      const name = ROOM_NAME[r.kind][o.zh ? 1 : 0];
      const top = Math.min(...r.cells.map((c) => Math.floor(c / W)));
      g.lineWidth = 3;
      g.strokeStyle = 'rgba(0,0,0,0.6)';
      g.strokeText(name, (r.cx + 0.5) * cs, top * cs - 1);
      g.fillStyle = '#fff';
      g.fillText(name, (r.cx + 0.5) * cs, top * cs - 1);
    }
  }
}

function drawCrown(g: CanvasRenderingContext2D, x: number, y: number, cs: number) {
  g.fillStyle = '#ffcf33';
  g.strokeStyle = '#8a6000';
  g.lineWidth = 1;
  g.beginPath();
  g.moveTo(x - cs * 0.5, y);
  g.lineTo(x - cs * 0.5, y - cs * 0.6);
  g.lineTo(x - cs * 0.25, y - cs * 0.3);
  g.lineTo(x, y - cs * 0.7);
  g.lineTo(x + cs * 0.25, y - cs * 0.3);
  g.lineTo(x + cs * 0.5, y - cs * 0.6);
  g.lineTo(x + cs * 0.5, y);
  g.closePath();
  g.fill();
  g.stroke();
}

function drawSpider(g: CanvasRenderingContext2D, sim: Sim, cs: number, legsT: number) {
  const sp = sim.spider!;
  const f = Math.min(1, sp.mt / 7);
  const x = (sp.px + (sp.x - sp.px) * f + 0.5) * cs;
  const ground = (sim.surfY(sp.x) + 1) * cs;
  const y = ground - cs * 1.2;
  g.strokeStyle = '#1d1a1f';
  g.lineWidth = Math.max(1.2, cs * 0.16);
  g.lineCap = 'round';
  for (let k = 0; k < 4; k++)
    for (const side of [-1, 1]) {
      const wig = Math.sin(legsT * 0.7 + k * 1.3 + side) * cs * 0.25;
      const kx = x + side * cs * (0.3 + k * 0.15);
      g.beginPath();
      g.moveTo(x + side * cs * 0.2, y);
      g.lineTo(kx + side * cs * 0.9, y - cs * (1 - k * 0.15) + wig);
      g.lineTo(kx + side * cs * (1.4 + k * 0.2), ground);
      g.stroke();
    }
  g.fillStyle = '#2a2430';
  g.beginPath();
  g.ellipse(x - sp.dir * cs * 0.75, y - cs * 0.1, cs * 1.0, cs * 0.8, 0, 0, Math.PI * 2);
  g.fill();
  g.beginPath();
  g.arc(x + sp.dir * cs * 0.45, y, cs * 0.5, 0, Math.PI * 2);
  g.fill();
  g.fillStyle = '#c8282d';
  g.beginPath();
  g.arc(x - sp.dir * cs * 0.75, y - cs * 0.15, cs * 0.28, 0, Math.PI * 2);
  g.fill();
  g.fillStyle = '#ff5050';
  g.fillRect(x + sp.dir * cs * 0.6, y - cs * 0.2, cs * 0.15, cs * 0.15);
  // health bar
  g.fillStyle = 'rgba(0,0,0,0.5)';
  g.fillRect(x - cs * 1.2, y - cs * 1.9, cs * 2.4, cs * 0.3);
  g.fillStyle = '#ff5a4d';
  g.fillRect(x - cs * 1.2, y - cs * 1.9, cs * 2.4 * (sp.hp / sp.max), cs * 0.3);
}

function drawFoot(g: CanvasRenderingContext2D, fx: { x: number; k: number }, cs: number) {
  // k runs 0..1: the foot comes down fast, then lifts away.
  const k = fx.k < 0.25 ? fx.k / 0.25 : 1 - (fx.k - 0.25) / 0.75;
  const bottom = G * cs * Math.min(1, k);
  const x = (fx.x + 0.5) * cs;
  g.fillStyle = 'rgba(60,45,40,0.92)';
  g.beginPath();
  g.roundRect(x - cs * 3, bottom - cs * 14, cs * 6, cs * 14, cs * 2);
  g.fill();
  g.fillStyle = 'rgba(30,22,20,0.95)';
  g.fillRect(x - cs * 3.2, bottom - cs * 1.2, cs * 6.4, cs * 1.2);
}

function drawWorker(g: CanvasRenderingContext2D, a: Ant, cs: number, labels: boolean, legsT: number, period: number) {
  const f = Math.min(1, a.mt / Math.max(1, period));
  const x = (a.px + (a.x - a.px) * f + 0.5) * cs;
  const y = (a.py + (a.y - a.py) * f + 0.5) * cs + (a.y < G ? cs * 0.3 : 0);
  if (a.dead) {
    g.globalAlpha = Math.min(1, a.dead / 200) * 0.7;
    drawAnt(g, x, y, a.ang, cs * 1.5 * a.size, '#5a4a40', 0, false, false, true);
    g.globalAlpha = 1;
    return;
  }
  const moving = a.x !== a.px || a.y !== a.py;
  drawAnt(g, x, y, a.ang, cs * 1.5 * a.size, '#c2491d', moving ? legsT + a.id : 0, false, false, false, labels ? ROLE_COLOR[a.task] : undefined);
  if (a.carry) {
    const hx = x + Math.cos(a.ang) * cs * 0.75 * a.size;
    const hy = y + Math.sin(a.ang) * cs * 0.75 * a.size;
    if (a.carry === 1) {
      g.fillStyle = '#9b7550';
      g.beginPath();
      g.arc(hx, hy, cs * 0.3, 0, Math.PI * 2);
      g.fill();
    } else if (a.carry === 2) {
      g.fillStyle = FOOD_COLOR[a.carryKind as FoodKind];
      g.beginPath();
      g.arc(hx, hy, cs * 0.26, 0, Math.PI * 2);
      g.fill();
    } else {
      drawBrood(g, hx, hy, cs * 0.9, 0, 0);
    }
  }
}

/** A side-view ant: abdomen, thorax, head, six legs and antennae, pointing along `ang`. */
function drawAnt(
  g: CanvasRenderingContext2D,
  x: number,
  y: number,
  ang: number,
  s: number,
  color: string,
  legPhase: number,
  queen: boolean,
  wings: boolean,
  dead = false,
  tint?: string,
) {
  g.save();
  g.translate(x, y);
  // Keep ants upright when walking left.
  const left = Math.cos(ang) < -0.01;
  g.rotate(left ? ang + Math.PI : ang);
  if (left) g.scale(-1, 1);
  if (dead) g.scale(1, -1);
  g.strokeStyle = color;
  g.lineWidth = Math.max(0.8, s * 0.05);
  g.lineCap = 'round';
  // legs
  for (let k = -1; k <= 1; k++) {
    const sw = Math.sin(legPhase + k * 2.1) * s * 0.08;
    g.beginPath();
    g.moveTo(k * s * 0.07, 0);
    g.lineTo(k * s * 0.16 + sw, s * 0.24);
    g.stroke();
    g.beginPath();
    g.moveTo(k * s * 0.07, 0);
    g.lineTo(k * s * 0.16 - sw, -s * 0.2);
    g.stroke();
  }
  // antennae
  g.beginPath();
  g.moveTo(s * 0.36, -s * 0.05);
  g.lineTo(s * 0.47, -s * 0.2);
  g.lineTo(s * 0.56, -s * 0.12);
  g.stroke();
  g.fillStyle = color;
  const ab = queen ? 0.3 : 0.2;
  g.beginPath();
  g.ellipse(-s * (queen ? 0.3 : 0.24), 0, s * ab, s * (queen ? 0.15 : 0.13), 0, 0, Math.PI * 2);
  g.fill();
  if (tint) {
    g.fillStyle = tint;
    g.beginPath();
    g.ellipse(-s * 0.24, 0, s * 0.12, s * 0.08, 0, 0, Math.PI * 2);
    g.fill();
    g.fillStyle = color;
  }
  g.beginPath();
  g.ellipse(0, 0, s * 0.12, s * 0.075, 0, 0, Math.PI * 2);
  g.fill();
  g.beginPath();
  g.arc(s * 0.27, 0, s * 0.1, 0, Math.PI * 2);
  g.fill();
  if (wings) {
    g.fillStyle = 'rgba(230,240,255,0.65)';
    g.beginPath();
    g.ellipse(-s * 0.3, -s * 0.18, s * 0.38, s * 0.1, -0.25, 0, Math.PI * 2);
    g.fill();
  }
  g.restore();
}

function drawBrood(g: CanvasRenderingContext2D, x: number, y: number, cs: number, stage: number, fed: number) {
  g.beginPath();
  if (stage === 0) {
    g.fillStyle = '#fffdf2';
    g.ellipse(x, y, cs * 0.16, cs * 0.11, 0.4, 0, Math.PI * 2);
  } else if (stage === 1) {
    g.fillStyle = '#f5ead2';
    g.ellipse(x, y, cs * (0.2 + fed * 0.05), cs * (0.14 + fed * 0.025), 0.2, 0, Math.PI * 2);
  } else {
    g.fillStyle = '#e0c48e';
    g.ellipse(x, y, cs * 0.36, cs * 0.18, 0, 0, Math.PI * 2);
  }
  g.fill();
}

function drawItem(g: CanvasRenderingContext2D, x: number, y: number, s: number, kind: FoodKind) {
  g.fillStyle = FOOD_COLOR[kind];
  g.strokeStyle = 'rgba(0,0,0,0.35)';
  g.lineWidth = 1;
  g.beginPath();
  if (kind === 2) {
    g.rect(x - s / 2, y - s, s, s);
  } else if (kind === 3 || kind === 4) {
    g.ellipse(x, y - s * 0.35, s * 0.6, s * 0.35, 0, 0, Math.PI * 2);
  } else if (kind === 1) {
    g.moveTo(x - s * 0.6, y);
    g.lineTo(x - s * 0.3, y - s * 0.7);
    g.lineTo(x + s * 0.5, y - s * 0.55);
    g.lineTo(x + s * 0.6, y);
    g.closePath();
  } else {
    g.ellipse(x, y - s * 0.2, s * 0.3, s * 0.2, 0, 0, Math.PI * 2);
  }
  g.fill();
  g.stroke();
  if (kind === 3 || kind === 4) {
    g.strokeStyle = FOOD_COLOR[kind];
    for (let k = kind === 4 ? -2 : -1; k <= (kind === 4 ? 2 : 1); k++) {
      g.beginPath();
      g.moveTo(x + k * s * 0.3, y - s * 0.3);
      g.lineTo(x + k * s * 0.4, y);
      g.stroke();
    }
  }
}
