import { storage } from './mastery';

// Short synthesized sounds: nothing to download, nothing to license.
let ctx: AudioContext | undefined;
let on: boolean = storage.get('sound', true);

export const soundOn = () => on;
export function setSound(value: boolean) {
  on = value;
  storage.set('sound', value);
  if (value) sounds.hit(1);
}

function note(freq: number, at: number, length: number, type: OscillatorType = 'triangle', volume = 0.16, slideTo?: number) {
  if (!on) return;
  try {
    ctx ??= new AudioContext();
    if (ctx.state !== 'running') void ctx.resume();
    const start = ctx.currentTime + at;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, start);
    if (slideTo) osc.frequency.exponentialRampToValueAtTime(slideTo, start + length);
    gain.gain.setValueAtTime(0.0001, start);
    gain.gain.exponentialRampToValueAtTime(volume, start + 0.008);
    gain.gain.exponentialRampToValueAtTime(0.0001, start + length);
    osc.connect(gain).connect(ctx.destination);
    osc.start(start);
    osc.stop(start + length + 0.02);
  } catch {
    // No audio on this device: the game works without it.
  }
}

/** C major pentatonic from C5, so a growing combo climbs a pleasant scale. */
const SCALE = [0, 2, 4, 7, 9];
const pitch = (step: number) => 523.25 * 2 ** ((SCALE[step % 5] + 12 * Math.floor(step / 5)) / 12);

export const sounds = {
  hit(combo: number) {
    const step = Math.min(combo - 1, 11);
    note(pitch(step), 0, 0.16);
    note(pitch(step) * 2, 0.03, 0.12, 'sine', 0.06);
  },
  combo() {
    [5, 7, 9, 10].forEach((s, i) => note(pitch(s), 0.08 + i * 0.06, 0.18, 'square', 0.05));
  },
  miss() {
    note(200, 0, 0.2, 'sawtooth', 0.07, 110);
  },
  land() {
    note(150, 0, 0.35, 'sine', 0.3, 45);
    note(90, 0.02, 0.25, 'square', 0.05, 50);
  },
  select() {
    note(880, 0, 0.05, 'sine', 0.05);
  },
  tick() {
    note(1200, 0, 0.05, 'square', 0.03);
  },
  end(good: boolean) {
    (good ? [0, 2, 3, 5] : [3, 2, 0]).forEach((s, i) => note(pitch(s), i * 0.11, 0.3, 'triangle', 0.14));
  },
};
