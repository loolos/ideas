// Every sound is made from a few notes and bits of noise, so there are no audio files to load.

export type SoundId = 'roll' | 'clash' | 'advance' | 'retreat' | 'hold' | 'siege' | 'fall' | 'breach' | 'unpaid' | 'coin' | 'ambush' | 'ambushed' | 'relief' | 'place' | 'take' | 'buy' | 'gain' | 'won' | 'lost' | 'drum' | 'omen' | 'landing' | 'tramp' | 'more' | 'dawn';

interface Shape {
  at?: number;
  length: number;
  volume: number;
  type?: OscillatorType;
  /** Frequency it slides to. */
  to?: number;
}

function envelope(ctx: BaseAudioContext, t: number, { length, volume }: Shape) {
  const gain = ctx.createGain();
  gain.gain.setValueAtTime(0, t);
  gain.gain.linearRampToValueAtTime(volume, t + 0.005);
  gain.gain.exponentialRampToValueAtTime(0.0001, t + length);
  return gain;
}

function tone(ctx: BaseAudioContext, out: AudioNode, start: number, freq: number, shape: Shape) {
  const t = start + (shape.at ?? 0);
  const osc = ctx.createOscillator();
  osc.type = shape.type ?? 'sine';
  osc.frequency.setValueAtTime(freq, t);
  if (shape.to) osc.frequency.exponentialRampToValueAtTime(shape.to, t + shape.length);
  osc.connect(envelope(ctx, t, shape)).connect(out);
  osc.start(t);
  osc.stop(t + shape.length);
}

/** A puff of noise around one pitch: a knock, a crash, falling stones. */
function noise(ctx: BaseAudioContext, out: AudioNode, start: number, freq: number, shape: Shape) {
  const t = start + (shape.at ?? 0);
  const buffer = ctx.createBuffer(1, Math.ceil(ctx.sampleRate * shape.length), ctx.sampleRate);
  const data = buffer.getChannelData(0);
  for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1;
  const source = ctx.createBufferSource();
  source.buffer = buffer;
  const filter = ctx.createBiquadFilter();
  filter.type = 'bandpass';
  filter.frequency.setValueAtTime(freq, t);
  if (shape.to) filter.frequency.exponentialRampToValueAtTime(shape.to, t + shape.length);
  source.connect(filter).connect(envelope(ctx, t, shape)).connect(out);
  source.start(t);
}

/** Schedules a sound at time `t`. */
export function schedule(ctx: BaseAudioContext, out: AudioNode, t: number, id: SoundId) {
  const tones = (freq: number, shape: Shape) => tone(ctx, out, t, freq, shape);
  const noises = (freq: number, shape: Shape) => noise(ctx, out, t, freq, shape);
  const drum = (at: number, volume = 0.8) => tones(150, { at, length: 0.16, volume, to: 60 });
  switch (id) {
    case 'roll':
      // Dice on a wooden table, slowing down.
      return [0, 0.06, 0.13, 0.22, 0.34].forEach((at, i) => noises(1500 + (i % 2) * 500, { at, length: 0.05, volume: 1.1 - i * 0.15 }));
    case 'clash':
      // Two blades: a hard click and a short metal ring.
      noises(3200, { length: 0.07, volume: 0.9 });
      tones(1480, { length: 0.22, volume: 0.13, type: 'square' });
      return tones(2230, { length: 0.16, volume: 0.09, type: 'square' });
    case 'advance':
      drum(0);
      drum(0.13);
      tones(392, { at: 0.02, length: 0.16, volume: 0.25, type: 'triangle' });
      return tones(523, { at: 0.15, length: 0.28, volume: 0.28, type: 'triangle' });
    case 'retreat':
      tones(330, { length: 0.18, volume: 0.3, type: 'triangle' });
      return tones(247, { at: 0.16, length: 0.32, volume: 0.3, type: 'triangle', to: 196 });
    case 'hold':
      return drum(0, 0.5);
    case 'siege':
      // A stone hits the wall, and rubble follows.
      drum(0, 0.9);
      noises(420, { length: 0.22, volume: 1.4, to: 180 });
      return noises(1100, { at: 0.16, length: 0.2, volume: 0.5, to: 500 });
    case 'fall':
      noises(500, { length: 0.6, volume: 1.6, to: 120 });
      drum(0, 1);
      return [392, 523, 659, 784].forEach((f, i) => tones(f, { at: 0.18 + i * 0.1, length: i === 3 ? 0.7 : 0.2, volume: 0.28, type: 'triangle' }));
    case 'breach':
      // The wall comes down on the wrong side.
      noises(420, { length: 0.6, volume: 1.6, to: 110 });
      drum(0, 1);
      return [392, 311, 233].forEach((f, i) => tones(f, { at: 0.15 + i * 0.17, length: i === 2 ? 0.6 : 0.22, volume: 0.28, type: 'triangle' }));
    case 'ambush':
    case 'ambushed':
      // Arrows whistle down, then the die cracks.
      [0, 0.07, 0.15, 0.21, 0.28, 0.33].forEach((at) => {
        noises(3600, { at, length: 0.16, volume: 0.5, to: 1500 });
        noises(900, { at: at + 0.16, length: 0.05, volume: 0.9 });
      });
      noises(2600, { at: 0.62, length: 0.09, volume: 1.4 });
      noises(700, { at: 0.64, length: 0.4, volume: 1.4, to: 160 });
      tones(150, { at: 0.62, length: 0.2, volume: 0.9, to: 55 });
      return (id === 'ambush' ? [523, 659, 784] : [330, 277, 208]).forEach((f, i) => tones(f, { at: 0.82 + i * 0.12, length: i === 2 ? 0.55 : 0.18, volume: 0.28, type: 'triangle' }));
    case 'relief':
      // Marching feet, then a low horn.
      [0, 0.2, 0.4, 0.6, 0.8].forEach((at) => {
        tones(95, { at, length: 0.12, volume: 0.8, to: 50 });
        noises(500, { at: at + 0.1, length: 0.06, volume: 0.6 });
      });
      return [196, 147].forEach((f, i) => tones(f, { at: 0.9 + i * 0.22, length: i ? 0.6 : 0.24, volume: 0.35, type: 'sawtooth' }));
    case 'unpaid':
      tones(150, { length: 0.16, volume: 0.25, type: 'sawtooth' });
      return tones(120, { at: 0.2, length: 0.28, volume: 0.25, type: 'sawtooth' });
    case 'coin':
      tones(988, { length: 0.08, volume: 0.14, type: 'square' });
      return tones(1319, { at: 0.07, length: 0.3, volume: 0.14, type: 'square' });
    case 'place':
      // A die set down on wood.
      noises(1900, { length: 0.05, volume: 1 });
      return tones(210, { length: 0.09, volume: 0.45, to: 120 });
    case 'take':
      return noises(1300, { length: 0.05, volume: 0.6 });
    case 'buy':
      schedule(ctx, out, t, 'coin');
      return schedule(ctx, out, t + 0.18, 'roll');
    case 'gain':
      // Something new appears.
      return [784, 988, 1175, 1568].forEach((f, i) => tones(f, { at: i * 0.07, length: i === 3 ? 0.6 : 0.15, volume: 0.2, type: 'triangle' }));
    case 'drum':
      // A war drum far away: two dull beats.
      tones(78, { length: 0.5, volume: 0.5, to: 38 });
      return tones(72, { at: 0.24, length: 0.6, volume: 0.35, to: 36 });
    case 'omen':
      // Over the sea a horn answers, and the drum.
      tones(98, { length: 1.2, volume: 0.32, type: 'sawtooth', to: 92 });
      tones(147, { at: 0.35, length: 0.9, volume: 0.18, type: 'sawtooth', to: 139 });
      return [0, 0.5, 1].forEach((at) => tones(70, { at, length: 0.45, volume: 0.9, to: 34 }));
    case 'landing':
      // Silence, horns, then the dice crash down one by one and the drums set in.
      tones(73, { at: 0.5, length: 1.6, volume: 0.34, type: 'sawtooth', to: 71 });
      tones(110, { at: 1, length: 1.3, volume: 0.24, type: 'sawtooth', to: 104 });
      for (let i = 0; i < 13; i++) {
        noises(260, { at: 2.25 + i * 0.14, length: 0.16, volume: 1.2, to: 110 });
        tones(82, { at: 2.25 + i * 0.14, length: 0.22, volume: 0.8, to: 36 });
      }
      return [4.3, 4.6, 4.9, 5.05, 5.2].forEach((at) => tones(75, { at, length: 0.5, volume: 1, to: 34 }));
    case 'tramp':
      // Thousands of feet.
      return [0, 0.17, 0.34, 0.51, 0.68, 0.85].forEach((at) => {
        tones(88, { at, length: 0.13, volume: 0.75, to: 45 });
        noises(380, { at: at + 0.05, length: 0.08, volume: 0.6 });
      });
    case 'more':
      return [0.2, 0.42].forEach((at) => {
        noises(260, { at, length: 0.18, volume: 1.3, to: 110 });
        tones(82, { at, length: 0.25, volume: 0.9, to: 36 });
      });
    case 'dawn':
      // The drum fades and a bright chord opens.
      [0, 0.45, 1].forEach((at, i) => tones(70, { at, length: 0.4, volume: 0.6 - i * 0.2, to: 36 }));
      return [262, 330, 392, 523].forEach((f, i) => tones(f, { at: 0.9 + i * 0.2, length: 1.4, volume: 0.17, type: 'triangle' }));
    case 'won':
      return [523, 659, 784, 1047, 784, 1047].forEach((f, i) => tones(f, { at: i * 0.13, length: i === 5 ? 1 : 0.25, volume: 0.28, type: 'triangle' }));
    case 'lost':
      return [392, 330, 262].forEach((f, i) => tones(f, { at: i * 0.24, length: 0.45, volume: 0.28, type: 'triangle' }));
  }
}

let ctx: AudioContext | null = null;
let master: AudioNode | null = null;

/** Browsers, iOS above all, start audio only during a touch or click, so call this from one. */
export function unlockSound() {
  if (typeof AudioContext === 'undefined') return;
  if (!ctx) {
    ctx = new AudioContext();
    // Keeps overlapping sounds from crackling.
    const mix = ctx.createDynamicsCompressor();
    mix.connect(ctx.destination);
    master = mix;
  }
  if (ctx.state !== 'running') void ctx.resume().catch(() => {});
}

export function playSound(id: SoundId) {
  if (!ctx || !master) return;
  const [audio, out] = [ctx, master];
  if (audio.state === 'running') return schedule(audio, out, audio.currentTime, id);
  // The very first click: wait for audio to start, but never play a sound late.
  const asked = performance.now();
  void audio.resume().then(
    () => {
      if (performance.now() - asked < 250) schedule(audio, out, audio.currentTime, id);
    },
    () => {},
  );
}
