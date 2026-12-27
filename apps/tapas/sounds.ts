// Every sound is made from a few notes and bits of noise, so there are no audio files to load.

export type SoundId =
  | 'tap'
  | 'pick'
  | 'place'
  | 'pair'
  | 'back'
  | 'serve'
  | 'fly'
  | 'eat'
  | 'love'
  | 'coin'
  | 'sigh'
  | 'angry'
  | 'end';

type Context = BaseAudioContext;

/** Steps of a major pentatonic scale, in semitones: any run of them sounds pleasant. */
const SCALE = [0, 2, 4, 7, 9];
const note = (step: number) => 523.25 * 2 ** ((SCALE[step % 5] + 12 * Math.floor(step / 5)) / 12);

interface Tone {
  at?: number;
  length: number;
  volume: number;
  type?: OscillatorType;
  /** Frequency the tone slides to. */
  to?: number;
}

function tone(ctx: Context, out: AudioNode, start: number, freq: number, { at = 0, length, volume, type = 'sine', to }: Tone) {
  const t = start + at;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, t);
  if (to) osc.frequency.exponentialRampToValueAtTime(to, t + length);
  gain.gain.setValueAtTime(0, t);
  gain.gain.linearRampToValueAtTime(volume, t + 0.005);
  gain.gain.exponentialRampToValueAtTime(0.0001, t + length);
  osc.connect(gain).connect(out);
  osc.start(t);
  osc.stop(t + length);
}

/** A puff of noise around one pitch: a clink of crockery, a crunch, a whoosh. */
function noise(ctx: Context, out: AudioNode, start: number, freq: number, { at = 0, length, volume, to }: Tone) {
  const t = start + at;
  const buffer = ctx.createBuffer(1, Math.ceil(ctx.sampleRate * length), ctx.sampleRate);
  const data = buffer.getChannelData(0);
  for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1;
  const source = ctx.createBufferSource();
  source.buffer = buffer;
  const filter = ctx.createBiquadFilter();
  filter.type = 'bandpass';
  filter.Q.value = 1.2;
  filter.frequency.setValueAtTime(freq, t);
  if (to) filter.frequency.exponentialRampToValueAtTime(to, t + length);
  const gain = ctx.createGain();
  gain.gain.setValueAtTime(0, t);
  gain.gain.linearRampToValueAtTime(volume, t + Math.min(0.01, length / 4));
  gain.gain.exponentialRampToValueAtTime(0.0001, t + length);
  source.connect(filter).connect(gain).connect(out);
  source.start(t);
}

/** Schedules a sound. `n` is the place in the chain for `coin`, and the stars for `end`, 4 for a perfect game. */
export function schedule(ctx: Context, out: AudioNode, t: number, id: SoundId, n = 1) {
  const tones = (freq: number, options: Tone) => tone(ctx, out, t, freq, options);
  const noises = (freq: number, options: Tone) => noise(ctx, out, t, freq, options);
  switch (id) {
    case 'tap':
      return tones(900, { length: 0.05, volume: 0.25, type: 'triangle' });
    case 'pick':
      return tones(520, { length: 0.09, volume: 0.35, type: 'triangle', to: 780 });
    case 'back':
      return tones(620, { length: 0.12, volume: 0.35, type: 'triangle', to: 330 });
    case 'place':
      // A plate on a wooden table: a low knock and a short clink.
      tones(190, { length: 0.12, volume: 0.7, to: 110 });
      tones(2300, { length: 0.09, volume: 0.12 });
      return noises(2600, { length: 0.05, volume: 0.35 });
    case 'pair':
      return [5, 7, 9].forEach((step, i) => tones(note(step), { at: 0.06 + i * 0.07, length: 0.3, volume: 0.22 }));
    case 'serve':
      // The bell on the kitchen counter, struck once.
      tones(2093, { length: 0.9, volume: 0.35 });
      tones(4186 * 1.01, { length: 0.45, volume: 0.12 });
      return tones(1046.5, { length: 0.5, volume: 0.12 });
    case 'fly':
      return noises(500, { length: 0.7, volume: 1.6, to: 2600 });
    case 'eat':
      noises(1500, { length: 0.07, volume: 1.4 });
      return noises(1100, { at: 0.1, length: 0.08, volume: 1.3 });
    case 'love':
      noises(1500, { length: 0.07, volume: 1.1 });
      tones(note(2), { at: 0.05, length: 0.2, volume: 0.3, type: 'triangle' });
      return tones(note(5), { at: 0.14, length: 0.35, volume: 0.3, type: 'triangle' });
    case 'coin': {
      // Each guest of a chain rings one note higher; from the third on, a second voice joins.
      const step = Math.min(n, 9) + 3;
      tones(note(step), { length: 0.1, volume: 0.22, type: 'square' });
      tones(note(step + 2), { at: 0.08, length: 0.4, volume: 0.22, type: 'square' });
      if (n > 2) tones(note(step - 5), { at: 0.08, length: 0.4, volume: 0.3, type: 'triangle' });
      return;
    }
    case 'sigh':
      // Paying without joy: a coin dropped on wood, then two notes that sag.
      noises(900, { length: 0.06, volume: 1 });
      tones(392, { at: 0.04, length: 0.2, volume: 0.4, type: 'triangle', to: 349 });
      return tones(311, { at: 0.24, length: 0.38, volume: 0.45, type: 'triangle', to: 220 });
    case 'angry':
      // A grumble and the door.
      tones(170, { length: 0.22, volume: 0.35, type: 'sawtooth', to: 120 });
      tones(150, { at: 0.24, length: 0.3, volume: 0.35, type: 'sawtooth', to: 80 });
      return noises(300, { at: 0.55, length: 0.12, volume: 1.2 });
    case 'end': {
      // One rising group of notes for each star, then a closing chord.
      const steps = Array.from({ length: 2 + n * 2 }, (_, i) => i);
      steps.forEach((step, i) => tones(note(step), { at: i * 0.12, length: 0.35, volume: 0.3, type: 'triangle' }));
      return [0, 2, 3, 5].forEach((step) => tones(note(step), { at: steps.length * 0.12, length: 1.2, volume: 0.2, type: 'triangle' }));
    }
  }
}

let ctx: AudioContext | null = null;
let master: AudioNode | null = null;
let muted = false;
let lastPlayed = 0;

/** Browsers, iOS above all, start audio only during a touch or click, so call this from one. */
export function unlockSound() {
  if (muted || typeof AudioContext === 'undefined') return;
  if (!ctx) {
    ctx = new AudioContext();
    const gain = ctx.createGain();
    gain.gain.value = 0.9;
    // Keeps overlapping sounds from crackling.
    gain.connect(ctx.createDynamicsCompressor()).connect(ctx.destination);
    master = gain;
  }
  if (ctx.state !== 'running') void ctx.resume().catch(() => {});
}

export function setMuted(value: boolean) {
  muted = value;
}

export function playSound(id: SoundId, n?: number) {
  if (muted) return;
  const asked = performance.now();
  lastPlayed = asked;
  if (!ctx || !master) return;
  const [audio, out] = [ctx, master];
  if (audio.state === 'running') {
    schedule(audio, out, audio.currentTime, id, n);
    return;
  }
  // The very first touch: wait for audio to start, but never play a sound late.
  void audio.resume().then(
    () => performance.now() - asked < 250 && schedule(audio, out, audio.currentTime, id, n),
    () => {},
  );
}

/** True when a sound was played a moment ago, so that a click does not get a second one. */
export const justPlayed = () => performance.now() - lastPlayed < 60;
