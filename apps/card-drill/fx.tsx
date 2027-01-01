import { useEffect, useRef } from 'react';

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  spin: number;
  color: string;
  life: number;
  total: number;
  text?: string;
}

const COLORS = ['#f2b632', '#3fa7a3', '#e8694a', '#58b46f', '#7b8be0'];
const any = () => COLORS[Math.floor(Math.random() * COLORS.length)];

let particles: Particle[] = [];
let wake: (() => void) | undefined;
const calm = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

function add(list: Particle[]) {
  if (calm()) return;
  particles.push(...list);
  wake?.();
}

/** Middle of the element marked `data-fx="key"`. Call it before the element goes away. */
function middle(key: string) {
  const r = document.querySelector(`[data-fx="${CSS.escape(key)}"]`)?.getBoundingClientRect();
  return r && { x: r.left + r.width / 2, y: r.top + r.height / 2 };
}

/** Sparks around an element; the longer the combo, the more of them. */
export function burst(key: string, combo: number) {
  const at = middle(key);
  if (!at) return;
  const count = Math.min(12 + combo, 32);
  add(
    Array.from({ length: count }, (_, i) => {
      const angle = (i / count) * Math.PI * 2;
      const speed = 90 + Math.random() * 190;
      const total = 0.45 + Math.random() * 0.3;
      return {
        ...at, vx: Math.cos(angle) * speed, vy: Math.sin(angle) * speed - 60,
        size: 4 + Math.random() * 5, spin: Math.random() * 6, color: any(), life: total, total,
      };
    }),
  );
}

/** A few big words in the middle of the screen, e.g. for a combo. */
export function shout(text: string) {
  add([{ x: innerWidth / 2, y: innerHeight * 0.36, vx: 0, vy: -50, size: 34, spin: 0, color: '#e08a12', life: 0.9, total: 0.9, text }]);
}

/** Small words that rise from an element, e.g. extra time. */
export function rise(key: string, text: string) {
  const at = middle(key);
  if (at) add([{ x: at.x, y: at.y + 34, vx: 0, vy: -26, size: 20, spin: 0, color: '#2f8a4c', life: 0.8, total: 0.8, text }]);
}

export function confetti() {
  add(
    Array.from({ length: 70 }, () => {
      const total = 1.4 + Math.random() * 1.1;
      return {
        x: Math.random() * innerWidth, y: -20 - Math.random() * 120, vx: (Math.random() - 0.5) * 120, vy: 120 + Math.random() * 160,
        size: 6 + Math.random() * 6, spin: Math.random() * 10, color: any(), life: total, total,
      };
    }),
  );
}

/** Shakes the whole game once. */
export function shake() {
  if (calm()) return;
  document.querySelector('.cd-game')?.animate(
    [0, -7, 6, -4, 2, 0].map((x) => ({ transform: `translateX(${x}px)` })),
    { duration: 300 },
  );
}

/** One canvas over the page, drawn only while something is moving. Taps go through it. */
export function FxLayer() {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = ref.current!;
    const g = canvas.getContext('2d')!;
    let frame = 0;
    let last = 0;
    const draw = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      g.clearRect(0, 0, innerWidth, innerHeight);
      particles = particles.filter((p) => (p.life -= dt) > 0);
      for (const p of particles) {
        p.x += p.vx * dt;
        p.y += p.vy * dt;
        if (!p.text) p.vy += 320 * dt;
        g.save();
        g.globalAlpha = Math.min(1, (p.life / p.total) * 2);
        g.translate(p.x, p.y);
        g.fillStyle = p.color;
        if (p.text) {
          g.font = `800 ${p.size}px system-ui, sans-serif`;
          g.textAlign = 'center';
          g.lineWidth = 6;
          g.strokeStyle = '#fff';
          g.strokeText(p.text, 0, 0);
          g.fillText(p.text, 0, 0);
        } else {
          g.rotate(p.spin + p.life * 8);
          g.fillRect(-p.size / 2, -p.size / 2, p.size, p.size * 0.7);
        }
        g.restore();
      }
      frame = particles.length ? requestAnimationFrame(draw) : 0;
    };
    wake = () => {
      if (frame) return;
      const scale = Math.min(2, devicePixelRatio);
      canvas.width = innerWidth * scale;
      canvas.height = innerHeight * scale;
      g.setTransform(scale, 0, 0, scale, 0, 0);
      last = performance.now();
      frame = requestAnimationFrame(draw);
    };
    return () => {
      cancelAnimationFrame(frame);
      wake = undefined;
      particles = [];
    };
  }, []);
  return <canvas ref={ref} className="cd-fx" aria-hidden="true" />;
}
