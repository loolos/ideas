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
// Terrain tiles and story scenes are listed at the end of this file.
import type { Side, Terrain } from './engine';
import type { Kind, Trigger } from './stages';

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
  'spear-yellow': set('spear-yellow'),
  'horse-yellow': set('horse-yellow'),
  'bow-blue': set('bow-blue'),
  'horse-blue': set('horse-blue'),
  'bow-red': set('bow-red'),
  'horse-red': set('horse-red'),
  'general-red': set('general-red'),
  'shield-red': set('shield-red'),
};

export const FRAMES = { mov: 11, atk: 12, spc: 5 } as const;

// Terrain tiles: square images, one or more variants per terrain, picked by cell position.
// Scenes: one picture per stage for its story screen, in stage order. Placeholders too.
const tile = (name: string) => new URL(`./tiles/${name}.png`, import.meta.url).href;

export const TILES: Partial<Record<Terrain, string[]>> = {
  plain: [tile('plain-0')],
  forest: [tile('forest-0'), tile('forest-1'), tile('forest-2')],
  hill: [tile('hill-0'), tile('hill-1')],
  rock: [tile('rock-0'), tile('rock-1')],
  water: [tile('water-0'), tile('water-1')],
  bridge: [tile('bridge-0')],
  village: [tile('village-0'), tile('village-1')],
};

export const SCENES: string[] = [0, 1, 2, 3, 4, 5, 6, 7, 8].map(
  (i) => new URL(`./scenes/${i}.jpg`, import.meta.url).href,
);

// Trigger markers (square icons) and the one-off animations they play: each
// effect is a strip of square frames side by side.
const icon = (name: string) => new URL(`./icons/${name}.png`, import.meta.url).href;

export const ICONS: Record<Trigger['icon'], string> = {
  pot: icon('pot'),
  food: icon('food'),
  oil: icon('oil'),
  hay: icon('hay'),
  rock: icon('rock'),
  gate: icon('gate'),
  blade: icon('blade'),
};

export const EFFECTS: Record<Trigger['kind'], { src: string; frames: number }> = {
  heal: { src: new URL('./effects/heal.png', import.meta.url).href, frames: 20 },
  fire: { src: new URL('./effects/fire.png', import.meta.url).href, frames: 10 },
  rocks: { src: new URL('./effects/rocks.png', import.meta.url).href, frames: 10 },
  flood: { src: new URL('./effects/flood.png', import.meta.url).href, frames: 19 },
};
