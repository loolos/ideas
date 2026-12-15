// Sprite manifest: the only place that names image files. To swap the art, drop new
// strips into sprites/<kind>-<side>/ with the same layout (or point these URLs at
// other files). A unit with no entry here falls back to the SVG drawing in Sprite.tsx.
//
// Strip layout (frames side by side, all facing left or toward the viewer; right-facing
// frames are drawn by mirroring the left ones):
//   mov.png  11 frames, square: walk down ×2, walk up ×2, walk left ×2,
//            idle down, idle up, idle left, weak ×2
//   atk.png  12 frames, square, 4/3 the size of a mov frame:
//            attack down ×4, attack up ×4, attack left ×4
//   spc.png  5 frames, square: guard down, guard up, guard left, hit, cheer
//
// The current strips are temporary placeholders (48 px frames, 64 px attack frames).
import type { Side } from './engine';
import type { Kind } from './stages';

export interface SpriteSet {
  mov: string;
  atk: string;
  spc: string;
}

const set = (dir: string): SpriteSet => ({
  mov: new URL(`./sprites/${dir}/mov.png`, import.meta.url).href,
  atk: new URL(`./sprites/${dir}/atk.png`, import.meta.url).href,
  spc: new URL(`./sprites/${dir}/spc.png`, import.meta.url).href,
});

export const SPRITES: Partial<Record<`${Kind}-${Side}`, SpriteSet>> = {
  'spear-blue': set('spear-blue'),
  'spear-red': set('spear-red'),
  'bow-red': set('bow-red'),
  'horse-red': set('horse-red'),
  'general-red': set('general-red'),
};

export const FRAMES = { mov: 11, atk: 12, spc: 5 } as const;
