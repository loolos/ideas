// Sprite manifest: the only place that names image files. The current strips are
// temporary placeholders, copied from the 小兵传 app; swap them by pointing these URLs
// at other files with the same layout.
//
//   mov.png  11 square frames: walk down ×2, walk up ×2, walk left ×2,
//            idle down, idle up, idle left, weak ×2
//   atk.png  12 square frames, 4/3 the size of a mov frame:
//            attack down ×4, attack up ×4, attack left ×4

// Each URL is written out in full so Vite can find and bundle the file.
export const SPRITES = {
  spear: new URL('./sprites/spear-blue/mov.png', import.meta.url).href,
  bow: new URL('./sprites/bow-blue/mov.png', import.meta.url).href,
  bowAtk: new URL('./sprites/bow-blue/atk.png', import.meta.url).href,
  foe: new URL('./sprites/spear-red/mov.png', import.meta.url).href,
  foeBow: new URL('./sprites/bow-red/mov.png', import.meta.url).href,
  horse: new URL('./sprites/horse-red/mov.png', import.meta.url).href,
  boss: new URL('./sprites/general-red/mov.png', import.meta.url).href,
} as const;

export const GROUND = new URL('./tiles/plain-0.png', import.meta.url).href;
export const TREES = [new URL('./tiles/forest-0.png', import.meta.url).href, new URL('./tiles/forest-1.png', import.meta.url).href, new URL('./tiles/forest-2.png', import.meta.url).href];

/** 10 square frames of flames, left to right. */
export const FIRE = new URL('./effects/fire.png', import.meta.url).href;
export const FIRE_FRAMES = 10;

export const MOV_FRAMES = 11;
export const ATK_FRAMES = 12;
/** First frame of each walk cycle in mov.png and of the up attack in atk.png. */
export const WALK_DOWN = 0;
export const WALK_UP = 2;
export const WALK_LEFT = 4;
export const IDLE_DOWN = 6;
export const ATTACK_UP = 4;
