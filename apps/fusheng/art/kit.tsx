import type { ReactNode } from 'react';

/** Every picture is drawn on this canvas. */
export const W = 350;
export const H = 200;

interface PersonProps {
  x: number;
  /** Where the feet stand. */
  y: number;
  /** 1 is about 40 units tall. */
  s?: number;
  c: string;
  hat?: 'straw' | 'official' | 'wizard' | 'bun' | 'brim';
  lean?: number;
  pack?: boolean;
  stick?: boolean;
  pole?: boolean;
  /** One arm raised to the right (use flip for the left). */
  arm?: boolean;
  sit?: boolean;
  flip?: boolean;
}

/** A silhouette in a long robe; hats and loads tell people apart. */
export function Person({ x, y, s = 1, c, hat, lean = 0, pack, stick, pole, arm, sit, flip }: PersonProps) {
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`} fill={c} stroke="none">
      <g transform={sit ? 'translate(0 9)' : undefined}>
        <circle cy={-34} r={5} />
        {hat === 'straw' && <path d="M-10-36 0-44 10-36z" />}
        {hat === 'official' && <path d="M-5-37v-5h10v5zM-17-38h34v2h-34z" />}
        {hat === 'wizard' && <path d="M-11-36h22l-7-3-3-13-6 13z" />}
        {hat === 'brim' && <path d="M-12-36.5q12 3 24 0v-2.5H7L6-47Q0-50-6-47L-7-39h-5z" />}
        {hat === 'bun' && <circle cy={-40} r={3} />}
        {arm && <path d="M3-26 17-34" stroke={c} strokeWidth={4} strokeLinecap="round" />}
      </g>
      {sit ? <path d="M-6-19Q0-22 6-19L13 0H-11z" /> : <path d="M-6-28Q0-31 6-28L9 0H-9z" transform={`rotate(${lean})`} />}
      {pack && <ellipse cx={-8} cy={-22} rx={6} ry={8} />}
      {stick && <path d="M11-30V0" stroke={c} strokeWidth={1.6} />}
      {pole && (
        <>
          <path d="M-20-27Q0-33 20-27M-20-27v12M20-27v12" fill="none" stroke={c} strokeWidth={1.6} />
          <path d="M-26-15h12l-2 9h-8zM14-15h12l-2 9h-8z" />
        </>
      )}
    </g>
  );
}

/** Fixed pseudo-random numbers in 0..1, so a picture looks the same every time. */
export function scatter(n: number, seed = 7): number[] {
  let s = seed;
  return Array.from({ length: n }, () => {
    s = (s * 16807) % 2147483647;
    return s / 2147483647;
  });
}

export function Stars({ n = 26, bottom = 60, c = '#cfd6ee' }: { n?: number; bottom?: number; c?: string }) {
  const r = scatter(n * 3, 11);
  return (
    <g fill={c}>
      {Array.from({ length: n }, (_, i) => (
        <circle key={i} cx={(r[i * 3] * W).toFixed(0)} cy={(r[i * 3 + 1] * bottom).toFixed(0)} r={(0.5 + r[i * 3 + 2] * 0.8).toFixed(1)} />
      ))}
    </g>
  );
}

/** A soft round light made of three flat discs, so no gradient ids are needed. */
export function Glow({ x, y, r, c = '#ffd97a' }: { x: number; y: number; r: number; c?: string }) {
  return (
    <g fill={c}>
      <circle cx={x} cy={y} r={r} opacity={0.1} />
      <circle cx={x} cy={y} r={r * 0.68} opacity={0.14} />
      <circle cx={x} cy={y} r={r * 0.38} opacity={0.2} />
    </g>
  );
}

export function Candle({ x, y, h = 14, c = '#efe4c4', lit = true }: { x: number; y: number; h?: number; c?: string; lit?: boolean }) {
  return (
    <g>
      {lit && <Glow x={x} y={y - h - 4} r={h * 1.6} />}
      <rect x={x - 2.5} y={y - h} width={5} height={h} fill={c} />
      {lit && <path d={`M${x} ${y - h - 10}q4 6 0 9q-4-3 0-9z`} fill="#f0a63c" />}
    </g>
  );
}

/** A sheet of paper with a few lines on it. */
export function Sheet({ x, y, w = 26, h = 34, r = 0, c = '#fbf3dc', ink = '#8a7a60', children }: { x: number; y: number; w?: number; h?: number; r?: number; c?: string; ink?: string; children?: ReactNode }) {
  const lines = Math.max(1, Math.floor((h - 8) / 6));
  return (
    <g transform={`translate(${x} ${y}) rotate(${r})`}>
      <rect width={w} height={h} fill={c} />
      {children ?? (
        <path d={Array.from({ length: lines }, (_, i) => `M4 ${6 + i * 6}h${w - 8 - (i % 3) * 3}`).join('')} stroke={ink} strokeWidth={1.2} />
      )}
    </g>
  );
}

/** Chinese characters painted on a sign, stacked or in a row. Keep `size` at 15 or more: that is 12px on a 320px phone. */
export function Sign({ x, y, text, size = 15, bg = '#e8cf95', fg = '#3a2a1c', vertical }: { x: number; y: number; text: string; size?: number; bg?: string; fg?: string; vertical?: boolean }) {
  const long = text.length * size * 1.15 + 6;
  const w = vertical ? size + 8 : long;
  const h = vertical ? long : size + 7;
  return (
    <g aria-hidden="true">
      <rect x={x - w / 2} y={y} width={w} height={h} rx={1} fill={bg} />
      {[...text].map((ch, i) => (
        <text
          key={i}
          x={vertical ? x : x - long / 2 + 3 + size * 1.15 * (i + 0.5)}
          y={vertical ? y + 3 + size * 1.15 * (i + 0.5) + size * 0.36 : y + h / 2 + size * 0.36}
          fontSize={size}
          textAnchor="middle"
          fill={fg}
          fontFamily="'Songti SC','Noto Serif SC','Noto Serif CJK SC',serif"
        >
          {ch}
        </text>
      ))}
    </g>
  );
}
