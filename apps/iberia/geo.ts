import { tx } from '../../shared/i18n';

/**
 * Geometry helpers for 双柱志. Political areas are rough [lon, lat] rings drawn in
 * paint order and clipped to the coastline, so a ring may run out to sea freely.
 * Africa and France are painted after Iberia, so Iberian rings may also overshoot
 * into them. Every border is approximate: the map is a sketch, not an atlas.
 */
export type LonLat = [number, number];
export type Ring = LonLat[];

/** The part of the world the map shows: [[west, south], [east, north]]. */
export const EXTENT: [LonLat, LonLat] = [
  [-10.2, 33.7],
  [4.7, 44.2],
];

/** Whole map, used as the bottom layer of an era. */
export const ALL: Ring = [
  [-12, 46],
  [6, 46],
  [6, 32],
  [-12, 32],
];

/** The Pyrenees watershed, west to east (modern border, close enough for every era). */
const PYRENEES: Ring = [
  [-1.78, 43.37],
  [-1.45, 43.05],
  [-0.75, 42.95],
  [0.0, 42.7],
  [0.7, 42.85],
  [1.45, 42.45],
  [2.0, 42.4],
  [3.17, 42.43],
];

/** Land north of the Pyrenees, painted on top of Iberia. */
export const FRANCE: Ring = [[-1.85, 46], [-1.85, 43.45], ...PYRENEES, [3.6, 42.43], [6, 42.6], [6, 46]];

/** Before 1659 Roussillon and Cerdagne belonged to Catalonia. */
export const FRANCE_OLD: Ring = [
  [-1.85, 46],
  [-1.85, 43.45],
  ...PYRENEES.slice(0, 5),
  [1.75, 42.6],
  [2.3, 42.85],
  [3.05, 42.93],
  [3.6, 42.95],
  [6, 42.95],
  [6, 46],
];

/** Visigothic Septimania (to 720s) stretched from the Pyrenees to the Rhône. */
export const FRANCE_SEPTIMANIA: Ring = [
  [-1.85, 46],
  [-1.85, 43.45],
  ...PYRENEES.slice(0, 5),
  [1.9, 43.2],
  [2.6, 43.55],
  [3.5, 43.95],
  [4.6, 44.0],
  [4.65, 43.5],
  [4.7, 43.0],
  [6, 43.0],
  [6, 46],
];

/** North Africa below the Strait: no Iberian coast falls inside. */
export const AFRICA: Ring = [
  [-12, 35.95],
  [-6.4, 35.98],
  [-5.9, 35.88],
  [-5.6, 35.92],
  [-5.33, 35.94],
  [-4.9, 35.8],
  [-2.3, 36.3],
  [-1.8, 36.4],
  [6, 37.3],
  [6, 32],
  [-12, 32],
];

/** Balearic Islands box. */
export const BALEARICS: Ring = [
  [1.0, 38.45],
  [1.0, 40.3],
  [4.6, 40.3],
  [4.6, 38.45],
];
export const MENORCA: Ring = [
  [3.7, 39.7],
  [3.7, 40.2],
  [4.6, 40.2],
  [4.6, 39.7],
];

/** Clip a ring by a convex clip ring (Sutherland–Hodgman). */
export function clip(subject: Ring, convex: Ring): Ring {
  let out = subject;
  const n = convex.length;
  // Orientation of the clip ring, so "inside" works either way round.
  let area = 0;
  for (let i = 0; i < n; i++) {
    const [x1, y1] = convex[i];
    const [x2, y2] = convex[(i + 1) % n];
    area += x1 * y2 - x2 * y1;
  }
  const sign = area > 0 ? 1 : -1;
  for (let i = 0; i < n && out.length; i++) {
    const a = convex[i];
    const b = convex[(i + 1) % n];
    const side = (p: LonLat) => sign * ((b[0] - a[0]) * (p[1] - a[1]) - (b[1] - a[1]) * (p[0] - a[0]));
    const input = out;
    out = [];
    for (let j = 0; j < input.length; j++) {
      const p = input[j];
      const q = input[(j + 1) % input.length];
      const sp = side(p);
      const sq = side(q);
      if (sp >= 0) out.push(p);
      if (sp >= 0 !== sq >= 0) {
        const t = sp / (sp - sq);
        out.push([p[0] + t * (q[0] - p[0]), p[1] + t * (q[1] - p[1])]);
      }
    }
  }
  return out;
}

/** Part of North Africa between two longitudes (and optionally latitudes). */
export function africa(west: number, east: number, south = 30, north = 38): Ring {
  return clip(AFRICA, [
    [west, south],
    [east, south],
    [east, north],
    [west, north],
  ]);
}

/** A small round area, for enclaves. Radius in degrees. */
export function dot([lon, lat]: LonLat, r = 0.06): Ring {
  const out: Ring = [];
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2;
    out.push([lon + (r * Math.cos(a)) / Math.cos((lat * Math.PI) / 180), lat + r * Math.sin(a)]);
  }
  return out;
}

/** Main rivers, west/source to mouth, simplified. */
export const RIVERS: { name: string; line: Ring }[] = [
  {
    name: tx('埃布罗河', 'Ebro'),
    line: [
      [-4.15, 43.0],
      [-2.95, 42.68],
      [-2.45, 42.47],
      [-1.6, 42.06],
      [-0.88, 41.65],
      [-0.04, 41.23],
      [0.3, 41.37],
      [0.52, 40.81],
      [0.86, 40.72],
    ],
  },
  {
    name: tx('杜罗河', 'Duero'),
    line: [
      [-2.6, 41.95],
      [-2.47, 41.77],
      [-3.69, 41.67],
      [-4.72, 41.6],
      [-5.0, 41.5],
      [-5.75, 41.5],
      [-6.27, 41.5],
      [-6.9, 41.05],
      [-7.8, 41.16],
      [-8.67, 41.14],
    ],
  },
  {
    name: tx('塔霍河', 'Tagus'),
    line: [
      [-1.9, 40.4],
      [-2.6, 40.3],
      [-3.6, 40.03],
      [-4.03, 39.86],
      [-4.83, 39.96],
      [-5.8, 39.8],
      [-6.88, 39.72],
      [-7.6, 39.6],
      [-8.2, 39.46],
      [-8.68, 39.23],
      [-9.0, 38.9],
      [-9.3, 38.68],
    ],
  },
  {
    name: tx('瓜迪亚纳河', 'Guadiana'),
    line: [
      [-2.9, 39.0],
      [-3.9, 39.0],
      [-5.2, 39.05],
      [-6.34, 38.92],
      [-6.97, 38.88],
      [-7.25, 38.5],
      [-7.45, 38.0],
      [-7.66, 37.64],
      [-7.4, 37.17],
    ],
  },
  {
    name: tx('瓜达尔基维尔河', 'Guadalquivir'),
    line: [
      [-2.9, 37.9],
      [-3.4, 37.95],
      [-4.06, 38.04],
      [-4.78, 37.88],
      [-5.4, 37.6],
      [-5.99, 37.38],
      [-6.1, 37.0],
      [-6.35, 36.78],
    ],
  },
  {
    name: tx('米尼奥河', 'Minho'),
    line: [
      [-7.55, 43.2],
      [-7.56, 43.0],
      [-7.86, 42.34],
      [-8.3, 42.1],
      [-8.87, 41.87],
    ],
  },
];
