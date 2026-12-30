// Battlefields. A map is a list of ellipses on the left half; the right half mirrors it, so
// both sides always get the same ground.
import { tx } from '../../shared/i18n';

/** Length (side to side), height, and the depth of each side's building zone. */
export const W = 150;
export const H = 50;
export const ZONE = 15;

export type Ground = 0 | 1 | 2;
export const ROCK = 1;
export const SEA = 2;

export interface MapDef {
  name: string;
  /** Centre x, centre y, radius x, radius y, ground. */
  shapes: [number, number, number, number, Ground][];
}

export const MAPS = {
  coast: {
    name: tx('西西里海岸', 'Coast of Sicily'),
    shapes: [
      [75, 0, 24, 13, SEA],
      [75, 28, 5, 5, ROCK],
      [56, 40, 5, 4, ROCK],
      [38, 18, 4, 5, ROCK],
      [32, 36, 3, 3, ROCK],
    ],
  },
} satisfies Record<string, MapDef>;
export type MapId = keyof typeof MAPS;

export function groundOf(id: MapId): Uint8Array {
  const g = new Uint8Array(W * H);
  for (const [cx, cy, rx, ry, kind] of (MAPS[id] as MapDef).shapes) {
    for (let y = 0; y < H; y++) {
      for (let x = 0; x < W / 2; x++) {
        if (((x - cx) / rx) ** 2 + ((y - cy) / ry) ** 2 > 1) continue;
        g[y * W + x] = kind;
        g[y * W + W - 1 - x] = kind;
      }
    }
  }
  return g;
}
