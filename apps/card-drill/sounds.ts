import { storage } from './mastery';

// Short synthesized sounds: nothing to download, nothing to license.
let ctx: AudioContext | undefined;
let out: AudioNode | undefined;
let on: boolean = storage.get('sound', true);

export const soundOn = () => on;
export function setSound(value: boolean) {
  on = value;
  storage.set('sound', value);
  if (value) sounds.hit(1);
}

function open(): AudioContext {
  // iOS can leave a context dead after a call or a switch of apps: then start a new one.
  if (!ctx || ctx.state === 'closed') {
    ctx = new AudioContext();
    // Loud enough for a phone speaker; the compressor keeps sounds that overlap from crackling.
    const gain = ctx.createGain();
    gain.gain.value = 2.2;
    const limiter = ctx.createDynamicsCompressor();
    gain.connect(limiter).connect(ctx.destination);
    out = gain;
  }
  return ctx;
}

/** Runs `make` once the audio is really running; notes set before that are lost on iPhones. */
function play(make: (audio: AudioContext, out: AudioNode) => void) {
  if (!on) return;
  try {
    const audio = open();
    if (audio.state === 'running') make(audio, out!);
    else {
      // Without a touch the resume can hang; a sound that comes late is worse than none.
      const asked = performance.now();
      void audio.resume().then(() => {
        if (audio === ctx && performance.now() - asked < 300) make(audio, out!);
      }, () => undefined);
    }
  } catch {
    // No audio on this device: the game works without it.
  }
}

/** Drops the audio; the next touch or sound opens a new one. */
function reset() {
  void ctx?.close().catch(() => undefined);
  ctx = undefined;
}

let lastTouch = 0;
let lastClock = -1;

/** Browsers only allow sound after a touch, so every touch checks that the audio is alive. */
function wake() {
  if (!on) return;
  const now = performance.now();
  if (now - lastTouch > 250) {
    // After coming back to the app, iOS may say "running" while its clock stands still.
    if (ctx?.state === 'running' && ctx.currentTime === lastClock) reset();
    lastTouch = now;
    lastClock = ctx?.currentTime ?? -1;
  }
  if (ctx?.state !== 'running') play(() => undefined);
}

if (typeof document !== 'undefined') {
  for (const type of ['pointerdown', 'pointerup', 'touchend', 'click', 'keydown']) {
    document.addEventListener(type, wake, { capture: true, passive: true });
  }
  // Leaving the app kills the audio on iPhones, often for good. Start fresh after it.
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) reset();
  });
  window.addEventListener('pagehide', reset);
}

/** A short swish of filtered noise, like a card being turned. */
function swish(from: number, to: number, length: number, volume: number) {
  play((audio, target) => {
    const buffer = audio.createBuffer(1, Math.ceil(audio.sampleRate * length), audio.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < data.length; i++) data[i] = (Math.random() * 2 - 1) * (1 - i / data.length);
    const source = audio.createBufferSource();
    source.buffer = buffer;
    const filter = audio.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(from, audio.currentTime);
    filter.frequency.exponentialRampToValueAtTime(to, audio.currentTime + length);
    const gain = audio.createGain();
    gain.gain.value = volume;
    source.connect(filter).connect(gain).connect(target);
    source.start();
  });
}

function note(freq: number, at: number, length: number, type: OscillatorType = 'triangle', volume = 0.16, slideTo?: number) {
  play((audio, target) => {
    const start = audio.currentTime + at;
    const osc = audio.createOscillator();
    const gain = audio.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, start);
    if (slideTo) osc.frequency.exponentialRampToValueAtTime(slideTo, start + length);
    gain.gain.setValueAtTime(0.0001, start);
    gain.gain.exponentialRampToValueAtTime(volume, start + 0.008);
    gain.gain.exponentialRampToValueAtTime(0.0001, start + length);
    osc.connect(gain).connect(target);
    osc.start(start);
    osc.stop(start + length + 0.02);
  });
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
    note(880, 0, 0.07, 'triangle', 0.12);
  },
  /** Quiz: a new question pops up. */
  ask() {
    note(392, 0, 0.09, 'triangle', 0.1, 587);
  },
  /** Quiz: a bright ding-dong on top of the climbing note. */
  correct() {
    note(1318.5, 0.05, 0.14, 'sine', 0.12);
    note(1760, 0.13, 0.22, 'sine', 0.1);
  },
  /** Matching: each column has its own pick-up sound. */
  pick(col: number) {
    note(col === 0 ? 587 : 784, 0, 0.08, 'triangle', 0.14);
  },
  /** Matching: two halves click together. */
  join() {
    swish(1200, 4200, 0.12, 0.35);
    note(1174.7, 0.06, 0.12, 'square', 0.04);
  },
  /** Picking up or turning a tile. */
  flip() {
    swish(900, 3200, 0.11, 0.5);
    note(660, 0.02, 0.08, 'triangle', 0.14);
  },
  /** Two wrong tiles turn back. */
  flipBack() {
    swish(2600, 700, 0.14, 0.4);
  },
  /** Tiles laid out at the start. */
  deal() {
    [0, 1, 2, 3].forEach((i) => note(pitch(i) / 2, i * 0.06, 0.09, 'triangle', 0.12));
  },
  gift() {
    [0, 4, 7, 9, 12].forEach((s, i) => note(pitch(s), i * 0.05, 0.22, 'triangle', 0.12));
  },
  bonus() {
    note(1046, 0.09, 0.09, 'sine', 0.08);
    note(1568, 0.15, 0.14, 'sine', 0.08);
  },
  /** Cannon: a deep thump with a hiss. */
  boom() {
    note(170, 0, 0.3, 'sine', 0.34, 40);
    swish(1800, 200, 0.28, 0.6);
  },
  /** Cannon: metal that does not move. */
  jam() {
    note(310, 0, 0.06, 'square', 0.09);
    note(230, 0.09, 0.12, 'square', 0.09, 170);
  },
  /** Cannon: the dial passes a word. */
  click() {
    note(1500, 0, 0.03, 'square', 0.05);
  },
  /** Cannon: a fruit on the ground. */
  splat() {
    swish(700, 180, 0.16, 0.35);
  },
  tick() {
    note(1200, 0, 0.05, 'square', 0.03);
  },
  end(good: boolean) {
    (good ? [0, 2, 3, 5] : [3, 2, 0]).forEach((s, i) => note(pitch(s), i * 0.11, 0.3, 'triangle', 0.14));
  },
};
