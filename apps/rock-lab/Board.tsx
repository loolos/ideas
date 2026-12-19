import { useEffect, useRef, useState, type KeyboardEvent } from 'react';
import { H, W, at, type World } from './engine';
import { ROCKS, type Pattern } from './rocks';

const dark = () => window.matchMedia?.('(prefers-color-scheme: dark)').matches ?? false;

/** Small deterministic noise so textures do not shimmer between draws. */
function rand(seed: number) {
  let x = (seed * 2654435761) >>> 0;
  return () => {
    x ^= x << 13;
    x ^= x >>> 17;
    x ^= x << 5;
    return ((x >>> 0) % 1000) / 1000;
  };
}

function texture(g: CanvasRenderingContext2D, p: Pattern, x: number, y: number, s: number, ink: string, seed: number) {
  const r = rand(seed + 1);
  g.strokeStyle = ink;
  g.fillStyle = ink;
  g.lineWidth = Math.max(1, s / 22);
  const line = (x1: number, y1: number, x2: number, y2: number) => {
    g.beginPath();
    g.moveTo(x + x1 * s, y + y1 * s);
    g.lineTo(x + x2 * s, y + y2 * s);
    g.stroke();
  };
  const dot = (cx: number, cy: number, rad: number) => {
    g.beginPath();
    g.arc(x + cx * s, y + cy * s, rad * s, 0, Math.PI * 2);
    g.fill();
  };
  switch (p) {
    case 'dots':
      for (let i = 0; i < 7; i++) dot(0.1 + r() * 0.8, 0.1 + r() * 0.8, 0.045);
      break;
    case 'dashes':
      for (let i = 0; i < 3; i++) {
        const yy = 0.2 + i * 0.3;
        const xx = r() * 0.3;
        line(xx, yy, xx + 0.4, yy);
        line(xx + 0.55, yy, Math.min(1, xx + 0.85), yy);
      }
      break;
    case 'pebbles':
    case 'stretched':
      for (let i = 0; i < 4; i++) {
        g.beginPath();
        const ry = p === 'stretched' ? 0.06 : 0.12;
        g.ellipse(x + (0.2 + r() * 0.6) * s, y + (0.2 + r() * 0.6) * s, 0.13 * s, ry * s, 0, 0, Math.PI * 2);
        g.stroke();
      }
      break;
    case 'shells':
      for (let i = 0; i < 3; i++) {
        g.beginPath();
        g.arc(x + (0.2 + r() * 0.6) * s, y + (0.3 + r() * 0.5) * s, 0.12 * s, Math.PI, 0);
        g.stroke();
      }
      break;
    case 'streaks':
      for (let i = 0; i < 4; i++) {
        const yy = 0.15 + i * 0.22;
        line(0.05, yy, 0.95, yy + (r() - 0.5) * 0.1);
      }
      break;
    case 'specks':
      for (let i = 0; i < 10; i++) g.fillRect(x + r() * s * 0.9, y + r() * s * 0.9, s * 0.07, s * 0.07);
      break;
    case 'columns':
      line(0.33, 0, 0.33, 1);
      line(0.66, 0, 0.66, 1);
      line(0, 0.5, 0.33, 0.5);
      line(0.66, 0.35, 1, 0.35);
      break;
    case 'pillows':
      g.beginPath();
      g.ellipse(x + 0.3 * s, y + 0.35 * s, 0.24 * s, 0.17 * s, 0, 0, Math.PI * 2);
      g.ellipse(x + 0.7 * s, y + 0.72 * s, 0.24 * s, 0.17 * s, 0, 0, Math.PI * 2);
      g.stroke();
      break;
    case 'crystals':
      for (let i = 0; i < 4; i++) g.fillRect(x + (0.1 + r() * 0.7) * s, y + (0.1 + r() * 0.7) * s, s * 0.14, s * 0.08);
      break;
    case 'crosses':
      for (let i = 0; i < 4; i++) {
        const cx = 0.15 + r() * 0.7;
        const cy = 0.15 + r() * 0.7;
        line(cx - 0.08, cy, cx + 0.08, cy);
        line(cx, cy - 0.08, cx, cy + 0.08);
      }
      break;
    case 'bricks':
      line(0, 0.5, 1, 0.5);
      line(0.5, 0, 0.5, 0.5);
      line(0.15, 0.5, 0.15, 1);
      line(0.85, 0.5, 0.85, 1);
      break;
    case 'diagonal':
      for (let i = -1; i < 4; i++) line(i * 0.3, 1, i * 0.3 + 0.5, 0);
      break;
    case 'waves':
      for (let i = 0; i < 3; i++) {
        const yy = 0.2 + i * 0.3;
        g.beginPath();
        g.moveTo(x, y + yy * s);
        g.quadraticCurveTo(x + 0.25 * s, y + (yy - 0.12) * s, x + 0.5 * s, y + yy * s);
        g.quadraticCurveTo(x + 0.75 * s, y + (yy + 0.12) * s, x + s, y + yy * s);
        g.stroke();
      }
      break;
    case 'bands':
      g.globalAlpha = 0.55;
      g.fillRect(x, y + 0.15 * s, s, 0.18 * s);
      g.fillRect(x, y + 0.6 * s, s, 0.14 * s);
      g.globalAlpha = 1;
      break;
    case 'veins':
      g.beginPath();
      g.moveTo(x, y + r() * s);
      g.bezierCurveTo(x + 0.3 * s, y + r() * s, x + 0.6 * s, y + r() * s, x + s, y + r() * s);
      g.stroke();
      break;
    case 'glow': {
      const grad = g.createRadialGradient(x + s / 2, y + s / 2, 0, x + s / 2, y + s / 2, s * 0.6);
      grad.addColorStop(0, ink);
      grad.addColorStop(1, 'transparent');
      g.fillStyle = grad;
      g.fillRect(x, y, s, s);
      break;
    }
    case 'crust':
      for (let i = 0; i < 3; i++) line(r(), r(), r(), r());
      break;
    case 'hollow':
      // Dark void with a rough rim.
      g.fillStyle = ink;
      for (let i = 0; i < 5; i++) g.fillRect(x + r() * s * 0.85, y + (r() < 0.5 ? 0 : 0.88) * s, s * 0.15, s * 0.12);
      break;
    case 'drips':
      // Stalactites hang from the roof, stalagmites rise from the floor.
      g.fillStyle = ink;
      for (const [cx, len] of [
        [0.2, 0.45],
        [0.5, 0.3],
        [0.8, 0.4],
      ]) {
        g.beginPath();
        g.moveTo(x + (cx - 0.09) * s, y);
        g.lineTo(x + (cx + 0.09) * s, y);
        g.lineTo(x + cx * s, y + len * s);
        g.fill();
      }
      for (const [cx, len] of [
        [0.33, 0.35],
        [0.66, 0.5],
      ]) {
        g.beginPath();
        g.moveTo(x + (cx - 0.1) * s, y + s);
        g.lineTo(x + (cx + 0.1) * s, y + s);
        g.lineTo(x + cx * s, y + (1 - len) * s);
        g.fill();
      }
      break;
    case 'cubes':
      for (let i = 0; i < 4; i++) {
        const sz = 0.14 + r() * 0.08;
        g.strokeRect(x + (0.1 + r() * 0.65) * s, y + (0.1 + r() * 0.65) * s, sz * s, sz * s);
      }
      break;
    case 'crossbeds':
      // Sloping beds cut by flat ones, like wind-blown dunes.
      line(0, 0.35, 1, 0.35);
      for (let i = 0; i < 4; i++) line(i * 0.28, 0.35, i * 0.28 + 0.35, 1);
      for (let i = 0; i < 3; i++) line(i * 0.35, 0, i * 0.35 + 0.3, 0.35);
      break;
    case 'jumble':
      for (let i = 0; i < 6; i++) {
        const rad = 0.03 + r() * 0.12;
        g.beginPath();
        g.arc(x + (0.12 + r() * 0.76) * s, y + (0.12 + r() * 0.76) * s, rad * s, 0, Math.PI * 2);
        if (r() < 0.5) g.fill();
        else g.stroke();
      }
      break;
    case 'plain':
      break;
  }
}

function bone(g: CanvasRenderingContext2D, x: number, y: number, s: number) {
  g.save();
  g.translate(x + s / 2, y + s / 2);
  g.rotate(-0.5);
  g.fillStyle = '#fffaf0';
  g.strokeStyle = '#3a2f25';
  g.lineWidth = Math.max(1, s / 30);
  const k = s / 100;
  g.beginPath();
  g.rect(-22 * k, -5 * k, 44 * k, 10 * k);
  for (const [cx, cy] of [
    [-24, -7],
    [-24, 7],
    [24, -7],
    [24, 7],
  ])
    g.arc(cx * k, cy * k, 8 * k, 0, Math.PI * 2);
  g.fill();
  g.restore();
}

const GLOW_MS = 700;

export const reducedMotion = () => window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;

const key = (v: ReturnType<typeof at>) => (v === null ? 'air' : v === 'water' ? 'water' : `${v.m}${v.f ? 'f' : ''}`);

/** Cells (row, col) that look different between two worlds. */
function changedCells(a: World, b: World): Array<[number, number]> {
  const out: Array<[number, number]> = [];
  for (let r = 0; r < H; r++) for (let c = 0; c < W; c++) if (key(at(a, r, c)) !== key(at(b, r, c))) out.push([r, c]);
  return out;
}

/** Draws a world into a canvas of the given CSS width. */
function paint(
  canvas: HTMLCanvasElement,
  w: World,
  width: number,
  opts: { cursor?: [number, number]; glow?: { cells: Array<[number, number]>; alpha: number } } = {},
) {
  const s = width / W;
  const height = s * H;
  const ratio = window.devicePixelRatio || 1;
  canvas.width = Math.round(width * ratio);
  canvas.height = Math.round(height * ratio);
  canvas.style.height = `${height}px`;
  const g = canvas.getContext('2d');
  if (!g) return;
  g.setTransform(ratio, 0, 0, ratio, 0, 0);
  const night = dark();
  const sky = g.createLinearGradient(0, 0, 0, height);
  sky.addColorStop(0, night ? '#0f1a2b' : '#bfe0ff');
  sky.addColorStop(1, night ? '#1d2c40' : '#eaf5ff');
  g.fillStyle = sky;
  g.fillRect(0, 0, width, height);

  for (let c = 0; c < W; c++) {
    for (let r = 0; r < H; r++) {
      const x = c * s;
      const y = r * s;
      const v = at(w, r, c);
      if (v === null) continue;
      if (v === 'water') {
        const surface = at(w, r - 1, c) === null || r === 0;
        g.fillStyle = night ? '#1f5b8f' : '#4f9ee0';
        g.fillRect(x, y, s + 0.5, s + 0.5);
        if (surface) {
          g.strokeStyle = night ? '#7fb8e6' : '#d9efff';
          g.lineWidth = Math.max(1, s / 18);
          g.beginPath();
          g.moveTo(x, y + s * 0.15);
          g.quadraticCurveTo(x + s * 0.25, y, x + s * 0.5, y + s * 0.15);
          g.quadraticCurveTo(x + s * 0.75, y + s * 0.3, x + s, y + s * 0.15);
          g.stroke();
        }
        continue;
      }
      const info = ROCKS[v.m];
      g.fillStyle = info.color;
      g.fillRect(x, y, s + 0.5, s + 0.5);
      texture(g, info.pattern, x, y, s, info.ink, c * 31 + r * 7 + v.m.length);
      if (v.f) bone(g, x, y, s);
    }
  }

  // Faint grid so cells are easy to aim at.
  g.strokeStyle = night ? 'rgba(255,255,255,0.08)' : 'rgba(0,0,0,0.08)';
  g.lineWidth = 1;
  for (let c = 1; c < W; c++) {
    g.beginPath();
    g.moveTo(c * s, 0);
    g.lineTo(c * s, height);
    g.stroke();
  }
  if (opts.glow && opts.glow.alpha > 0) {
    // Cells that just changed light up and fade, so each step is easy to follow.
    g.fillStyle = `rgba(255, 236, 140, ${0.65 * opts.glow.alpha})`;
    for (const [r, c] of opts.glow.cells) g.fillRect(c * s, r * s, s, s);
  }
  if (opts.cursor) {
    const [r, c] = opts.cursor;
    g.strokeStyle = night ? '#ffd166' : '#d9480f';
    g.lineWidth = 1;
    g.strokeRect(c * s + 0.5, 0.5, s - 1, height - 1);
    g.lineWidth = 3;
    g.strokeRect(c * s + 1.5, r * s + 1.5, s - 3, s - 3);
  }
}

interface BoardProps {
  world: World;
  onTap?: (row: number, col: number) => void;
  label: string;
  cursor?: [number, number];
  onKey?: (e: KeyboardEvent) => void;
  /** A cell the tutorial points at. */
  pointAt?: [number, number] | null;
}

/** The interactive cross-section. Sized from its container's width. */
export function Board({ world, onTap, label, cursor, onKey, pointAt }: BoardProps) {
  const wrap = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const [width, setWidth] = useState(0);

  useEffect(() => {
    const el = wrap.current;
    if (!el) return;
    const ro = new ResizeObserver(() => setWidth(el.clientWidth));
    ro.observe(el);
    setWidth(el.clientWidth);
    return () => ro.disconnect();
  }, []);

  // Remember the last world drawn, to light up what changed.
  const shown = useRef<World | null>(null);
  const [glow, setGlow] = useState<{ cells: Array<[number, number]>; alpha: number } | null>(null);

  useEffect(() => {
    const prev = shown.current;
    shown.current = world;
    if (!prev || prev === world || reducedMotion()) return;
    const cells = changedCells(prev, world);
    if (!cells.length) return;
    const start = performance.now();
    let raf = 0;
    const tick = (now: number) => {
      const alpha = Math.max(0, 1 - (now - start) / GLOW_MS);
      setGlow({ cells, alpha });
      if (alpha > 0) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [world]);

  useEffect(() => {
    if (canvas.current && width > 0) paint(canvas.current, world, width, { cursor, glow: glow ?? undefined });
  }, [world, width, cursor, glow]);

  return (
    <div ref={wrap} className="rl-board">
      <canvas
        ref={canvas}
        className="rl-board__canvas"
        role="img"
        aria-label={label}
        tabIndex={0}
        onKeyDown={onKey}
        onPointerUp={(e) => {
          if (!onTap || !width) return;
          const rect = e.currentTarget.getBoundingClientRect();
          const s = rect.width / W;
          const col = Math.min(W - 1, Math.max(0, Math.floor((e.clientX - rect.left) / s)));
          const row = Math.min(H - 1, Math.max(0, Math.floor((e.clientY - rect.top) / s)));
          onTap(row, col);
        }}
      />
      {pointAt && width > 0 && (
        <div
          className="rl-point"
          aria-hidden="true"
          style={{ left: pointAt[1] * (width / W), top: pointAt[0] * (width / W), width: width / W, height: width / W }}
        >
          <span className="rl-point__hand">👆</span>
        </div>
      )}
    </div>
  );
}

/** A small static picture of a world (the level's target). */
export function Thumb({ world, width, label }: { world: World; width: number; label: string }) {
  const canvas = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    if (canvas.current) paint(canvas.current, world, width);
  }, [world, width]);
  return <canvas ref={canvas} className="rl-thumb" style={{ width }} role="img" aria-label={label} />;
}
