// Sound manifest: the only place that names sound files. They are placeholders copied
// from the asset library (assets/sanguo-ccz/10_音频/音效); the original file is noted on
// each line so a sound can be swapped for another from the library.
export const SOUNDS = {
  arrow: new URL('./sounds/arrow.wav', import.meta.url).href, // Se07
  clash: new URL('./sounds/clash.wav', import.meta.url).href, // Se09
  gateGood: new URL('./sounds/gate-good.wav', import.meta.url).href, // Se39
  gateBad: new URL('./sounds/gate-bad.wav', import.meta.url).href, // Se16
  recruit: new URL('./sounds/recruit.wav', import.meta.url).href, // Se41
  charge: new URL('./sounds/charge.wav', import.meta.url).href, // Se05
  banner: new URL('./sounds/banner.wav', import.meta.url).href, // Se28
  bossHit: new URL('./sounds/boss-hit.wav', import.meta.url).href, // Se06
  slam: new URL('./sounds/gate-bad.wav', import.meta.url).href, // Se16, the boss's sweep
  win: new URL('./sounds/win.wav', import.meta.url).href, // Se13
  lose: new URL('./sounds/lose.wav', import.meta.url).href, // Se12
} as const;

export type Sound = keyof typeof SOUNDS;

/** Shortest gap between two plays of the same sound, so a big fight is not a wall of noise. */
export const MIN_GAP: Partial<Record<Sound, number>> = {
  arrow: 0.3,
  clash: 0.12,
  bossHit: 0.15,
};

export const VOLUME: Partial<Record<Sound, number>> = {
  arrow: 0.5,
  clash: 0.45,
  bossHit: 0.6,
};
