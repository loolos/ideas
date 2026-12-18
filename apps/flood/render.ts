// Canvas drawing for 洪水来了: an isometric block view (rotatable) and a flat
// top-down view. Both also answer "which cell is under this point?".
import { D, FLOOD_DEPTH, W, idx, seaLevel, solid, type Cell, type World } from './sim';

export type ViewMode = 'iso' | 'top';

export interface View {
  mode: ViewMode;
  rot: number; // 0..3, quarter turns of the iso view
  width: number; // css px
}

interface Layout {
  hw: number; // half tile width
  hh: number; // half tile height
  hz: number; // px per block of height
  ox: number;
  oy: number;
  height: number;
  cell: number; // top view cell size
}

const ISO_MAX_Z = 9;

export function layout(v: View): Layout {
  if (v.mode === 'top') {
    const cell = Math.min(64, Math.floor(v.width / W));
    return { hw: 0, hh: 0, hz: 0, ox: Math.floor((v.width - cell * W) / 2), oy: 0, height: cell * D + Math.ceil(cell * 0.7), cell };
  }
  const hw = Math.min(40, Math.floor(v.width / (W + D)));
  const hh = hw / 2;
  const hz = hw * 0.55;
  const top = ISO_MAX_Z * hz + 6;
  const [nu, nv] = rotDims(v.rot);
  return {
    hw,
    hh,
    hz,
    ox: v.width / 2 - ((nu - nv) / 2) * hw,
    oy: top,
    height: Math.ceil(top + (W + D) * hh + hw * 1.2 + 6),
    cell: 0,
  };
}

/** Size of the grid after rotation: [columns along u, rows along v]. */
function rotDims(rot: number): [number, number] {
  return rot % 2 === 0 ? [W, D] : [D, W];
}

/** Map rotated coordinates (u, v) back to world (x, y). */
function toWorld(rot: number, u: number, v: number): [number, number] {
  switch (rot) {
    case 1:
      return [v, D - 1 - u];
    case 2:
      return [W - 1 - u, D - 1 - v];
    case 3:
      return [W - 1 - v, u];
    default:
      return [u, v];
  }
}

function groundColor(g: number, light: number): string {
  // Low ground green, high ground brown then grey rock.
  const t = Math.min(1, g / 12);
  const h = 100 - t * 70;
  const s = 38 - t * 18;
  const l = (34 + t * 14) * light;
  return `hsl(${h} ${s}% ${l}%)`;
}

function waterColor(depth: number, alpha = 1): string {
  const a = Math.min(0.85, 0.35 + depth * 0.18) * alpha;
  return `rgba(40, 120, 220, ${a.toFixed(3)})`;
}

function poly(ctx: CanvasRenderingContext2D, pts: number[], fill: string) {
  ctx.beginPath();
  ctx.moveTo(pts[0], pts[1]);
  for (let i = 2; i < pts.length; i += 2) ctx.lineTo(pts[i], pts[i + 1]);
  ctx.closePath();
  ctx.fillStyle = fill;
  ctx.fill();
}

/** Draw an iso prism from z0 to z1 at screen centre (cx, cy) of the cell's ground plane. */
function prism(
  ctx: CanvasRenderingContext2D,
  L: Layout,
  cx: number,
  cy: number,
  z0: number,
  z1: number,
  top: string,
  left: string,
  right: string,
) {
  const { hw, hh, hz } = L;
  const y0 = cy - z0 * hz;
  const y1 = cy - z1 * hz;
  if (z1 > z0) {
    poly(ctx, [cx - hw, y1, cx, y1 + hh, cx, y0 + hh, cx - hw, y0], left);
    poly(ctx, [cx + hw, y1, cx, y1 + hh, cx, y0 + hh, cx + hw, y0], right);
  }
  poly(ctx, [cx, y1 - hh, cx + hw, y1, cx, y1 + hh, cx - hw, y1], top);
}

function drawHouse(ctx: CanvasRenderingContext2D, cx: number, cy: number, s: number, c: Cell) {
  if (c.house < 0) {
    ctx.fillStyle = '#6f6a63';
    ctx.fillRect(cx - s * 0.5, cy - s * 0.2, s, s * 0.25);
    ctx.fillStyle = '#8b5a3c';
    ctx.fillRect(cx - s * 0.2, cy - s * 0.35, s * 0.45, s * 0.15);
    return;
  }
  const w = s * 0.9;
  const h = s * 0.6;
  ctx.fillStyle = c.house === 1 ? '#c9b9a0' : '#f3e6cc';
  ctx.fillRect(cx - w / 2, cy - h, w, h);
  poly(ctx, [cx - w / 2 - 2, cy - h, cx, cy - h - s * 0.55, cx + w / 2 + 2, cy - h], c.house === 1 ? '#8e4a3c' : '#c4452f');
  ctx.fillStyle = '#5a3b26';
  ctx.fillRect(cx - w * 0.12, cy - h * 0.55, w * 0.24, h * 0.55);
}

export function draw(
  ctx: CanvasRenderingContext2D,
  w: World,
  v: View,
  sel: number | null,
  maxDepth: Float32Array | null,
) {
  const L = layout(v);
  ctx.clearRect(0, 0, v.width, L.height);
  if (v.mode === 'top') return drawTop(ctx, w, L, sel, maxDepth);
  const [nu, nv] = rotDims(v.rot);
  const inlet = new Set(w.inlets.flat());
  for (let s = 0; s < nu + nv - 1; s++) {
    for (let u = 0; u < nu; u++) {
      const vv = s - u;
      if (vv < 0 || vv >= nv) continue;
      const [x, y] = toWorld(v.rot, u, vv);
      const i = idx(x, y);
      const c = w.cells[i];
      const cx = L.ox + (u - vv) * L.hw;
      const cy = L.oy + (u + vv) * L.hh;
      if (c.soft !== undefined) prism(ctx, L, cx, cy, 0, c.ground, '#a08a6c', '#7f6c54', '#6a5945');
      else prism(ctx, L, cx, cy, 0, c.ground, groundColor(c.ground, 1), groundColor(c.ground, 0.75), groundColor(c.ground, 0.6));
      let top = c.ground;
      if (c.dam) {
        const open = c.gateOpen;
        prism(ctx, L, cx, cy, c.ground, c.ground + c.dam, open ? '#9fb0bd' : '#b9c1c8', '#8a949c', '#737d86');
        if (open) {
          // Dark slot: the open sluice.
          ctx.fillStyle = 'rgba(30,60,110,0.85)';
          ctx.fillRect(cx - L.hw * 0.25, cy - (c.ground + c.dam * 0.6) * L.hz, L.hw * 0.5, c.dam * 0.6 * L.hz);
        }
        top = c.ground + c.dam;
      }
      if (c.water > 0.03 && !(c.dam && c.gateOpen)) {
        const z0 = solid(c);
        const z1 = z0 + c.water;
        prism(ctx, L, cx, cy, z0, z1, waterColor(c.water), waterColor(c.water, 0.8), waterColor(c.water, 0.7));
        top = Math.max(top, z1);
      }
      if (c.house) drawHouse(ctx, cx, cy - c.ground * L.hz + L.hh * 0.4, L.hw * 1.1, c);
      if (inlet.has(i)) {
        ctx.fillStyle = 'rgba(255,255,255,0.8)';
        ctx.beginPath();
        ctx.arc(cx, cy - top * L.hz, Math.max(2, L.hw * 0.18), 0, Math.PI * 2);
        ctx.fill();
      }
      if (maxDepth && c.house > 0 && maxDepth[i] > FLOOD_DEPTH) {
        ctx.strokeStyle = '#ff3b30';
        ctx.lineWidth = 2;
        ctx.strokeRect(cx - L.hw * 0.6, cy - c.ground * L.hz - L.hw * 1.1, L.hw * 1.2, L.hw * 1.2);
      }
      if (sel === i) {
        const y1 = cy - top * L.hz;
        ctx.strokeStyle = '#ffd400';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(cx, y1 - L.hh);
        ctx.lineTo(cx + L.hw, y1);
        ctx.lineTo(cx, y1 + L.hh);
        ctx.lineTo(cx - L.hw, y1);
        ctx.closePath();
        ctx.stroke();
      }
    }
  }
  drawOutletArrows(ctx, w, L, v.rot);
}

/** Rotated (u, v) of a world point; works for fractional coordinates. */
function toRot(rot: number, x: number, y: number): [number, number] {
  switch (rot) {
    case 1:
      return [D - 1 - y, x];
    case 2:
      return [W - 1 - x, D - 1 - y];
    case 3:
      return [y, W - 1 - x];
    default:
      return [x, y];
  }
}

function arrow(ctx: CanvasRenderingContext2D, x0: number, y0: number, x1: number, y1: number, head: number) {
  const a = Math.atan2(y1 - y0, x1 - x0);
  ctx.beginPath();
  ctx.moveTo(x0, y0);
  ctx.lineTo(x1, y1);
  ctx.moveTo(x1, y1);
  ctx.lineTo(x1 - head * Math.cos(a - 0.5), y1 - head * Math.sin(a - 0.5));
  ctx.moveTo(x1, y1);
  ctx.lineTo(x1 - head * Math.cos(a + 0.5), y1 - head * Math.sin(a + 0.5));
  ctx.stroke();
}

/** Arrows past the downstream edge: the only edge where water leaves the map. */
function drawOutletArrows(ctx: CanvasRenderingContext2D, w: World, L: Layout, rot: number) {
  const scr = (x: number, y: number, z: number): [number, number] => {
    const [u, vv] = toRot(rot, x, y);
    return [L.ox + (u - vv) * L.hw, L.oy + (u + vv) * L.hh - z * L.hz];
  };
  ctx.lineCap = 'round';
  const surge = (seaLevel(w) ?? 0) >= 1;
  for (const [color, width] of [['rgba(255,255,255,0.9)', 4], [surge ? '#d9480f' : '#0b57c9', 2]] as const) {
    ctx.strokeStyle = color;
    ctx.lineWidth = width;
    for (let x = 0; x < W; x++) {
      const c = w.cells[idx(x, D - 1)];
      const z = solid(c) + c.water;
      const [x0, y0] = scr(x, D - 1 + 0.35, z);
      const [x1, y1] = scr(x, D - 1 + 1.05, z);
      if (surge) arrow(ctx, x1, y1, x0, y0, L.hw * 0.45);
      else arrow(ctx, x0, y0, x1, y1, L.hw * 0.45);
    }
  }
}

function drawTop(ctx: CanvasRenderingContext2D, w: World, L: Layout, sel: number | null, maxDepth: Float32Array | null) {
  const s = L.cell;
  ctx.font = `${Math.max(12, Math.floor(s * 0.42))}px system-ui, sans-serif`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  for (let y = 0; y < D; y++) {
    for (let x = 0; x < W; x++) {
      const i = idx(x, y);
      const c = w.cells[i];
      const px = L.ox + x * s;
      const py = y * s;
      ctx.fillStyle = c.soft !== undefined ? '#a08a6c' : groundColor(c.ground, 1);
      ctx.fillRect(px, py, s, s);
      if (c.dam) {
        ctx.fillStyle = c.gateOpen ? '#9fb0bd' : '#c2cad1';
        ctx.fillRect(px + 2, py + 2, s - 4, s - 4);
        if (c.gateOpen) {
          ctx.fillStyle = 'rgba(30,60,110,0.85)';
          ctx.fillRect(px + s * 0.35, py + 2, s * 0.3, s - 4);
        }
      }
      if (c.water > 0.03 && !(c.dam && c.gateOpen)) {
        ctx.fillStyle = waterColor(c.water);
        ctx.fillRect(px, py, s, s);
      }
      if (c.house) drawHouse(ctx, px + s / 2, py + s * 0.85, s * 0.8, c);
      else if (s >= 18 && !c.dam) {
        ctx.fillStyle = 'rgba(255,255,255,0.55)';
        ctx.fillText(String(Math.round(c.ground)), px + s / 2, py + s / 2 + 1);
      }
      if (maxDepth && c.house > 0 && maxDepth[i] > FLOOD_DEPTH) {
        ctx.strokeStyle = '#ff3b30';
        ctx.lineWidth = 2;
        ctx.strokeRect(px + 1, py + 1, s - 2, s - 2);
      }
    }
  }
  ctx.strokeStyle = 'rgba(0,0,0,0.12)';
  ctx.lineWidth = 1;
  for (let x = 0; x <= W; x++) {
    ctx.beginPath();
    ctx.moveTo(L.ox + x * s + 0.5, 0);
    ctx.lineTo(L.ox + x * s + 0.5, D * s);
    ctx.stroke();
  }
  for (let y = 0; y <= D; y++) {
    ctx.beginPath();
    ctx.moveTo(L.ox, y * s + 0.5);
    ctx.lineTo(L.ox + W * s, y * s + 0.5);
    ctx.stroke();
  }
  ctx.fillStyle = 'rgba(255,255,255,0.9)';
  for (const i of w.inlets.flat()) ctx.fillText('↓', L.ox + (i % W) * s + s / 2, s / 2);
  // Outlet strip below the last row: water leaves the map only here.
  ctx.lineCap = 'round';
  const surge = (seaLevel(w) ?? 0) >= 1;
  for (const [color, width] of [['rgba(255,255,255,0.9)', 4], [surge ? '#d9480f' : '#0b57c9', 2]] as const) {
    ctx.strokeStyle = color;
    ctx.lineWidth = width;
    for (let x = 0; x < W; x++) {
      const cx = L.ox + x * s + s / 2;
      if (surge) arrow(ctx, cx, D * s + s * 0.6, cx, D * s + 2, s * 0.25);
      else arrow(ctx, cx, D * s + 2, cx, D * s + s * 0.6, s * 0.25);
    }
  }
  if (sel !== null) {
    ctx.strokeStyle = '#ffd400';
    ctx.lineWidth = 3;
    ctx.strokeRect(L.ox + (sel % W) * s + 1.5, Math.floor(sel / W) * s + 1.5, s - 3, s - 3);
  }
}

/** Cell under the point (css px relative to the canvas), or null. */
export function pick(w: World, v: View, px: number, py: number): number | null {
  const L = layout(v);
  if (v.mode === 'top') {
    const x = Math.floor((px - L.ox) / L.cell);
    const y = Math.floor(py / L.cell);
    return x >= 0 && x < W && y >= 0 && y < D ? idx(x, y) : null;
  }
  const [nu, nv] = rotDims(v.rot);
  // Front-most cells first: highest u + v.
  for (let s = nu + nv - 2; s >= 0; s--) {
    for (let u = nu - 1; u >= 0; u--) {
      const vv = s - u;
      if (vv < 0 || vv >= nv) continue;
      const [x, y] = toWorld(v.rot, u, vv);
      const i = idx(x, y);
      const c = w.cells[i];
      let top = c.ground + c.dam;
      if (!(c.dam && c.gateOpen)) top = Math.max(top, solid(c) + (c.water > 0.03 ? c.water : 0));
      const cx = L.ox + (u - vv) * L.hw;
      const cy = L.oy + (u + vv) * L.hh - top * L.hz;
      // Hit test: top diamond plus the column front below it.
      const dx = Math.abs(px - cx) / L.hw;
      const dyTop = Math.abs(py - cy) / L.hh;
      if (dx + dyTop <= 1) return i;
      if (dx <= 1 && py > cy && py < cy + top * L.hz + L.hh * (1 - dx)) return i;
    }
  }
  return null;
}
