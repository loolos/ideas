// Sound manifest and player: the only place that names sound files. The current
// files are temporary placeholders converted from assets/sanguo-ccz/10_音频/音效
// (picked from their waveforms, not by ear: to swap one, replace its file in sounds/).
//
//   step Se26   swing Se08   arrow Se32   hit Se28    crit Se09   block Se15
//   miss Se06   fall Se16    charge Se21  aim Se30    level Se14  heal Se39
//   fire Se_m_35  rocks Se_m_20  flood Se_m_09  win Se41  lose Se22

export type SoundId =
  | 'step'
  | 'swing'
  | 'arrow'
  | 'hit'
  | 'crit'
  | 'block'
  | 'miss'
  | 'fall'
  | 'charge'
  | 'aim'
  | 'level'
  | 'heal'
  | 'fire'
  | 'rocks'
  | 'flood'
  | 'win'
  | 'lose';

const url = (name: SoundId) => new URL(`./sounds/${name}.mp3`, import.meta.url).href;

const FILES: Record<SoundId, string> = {
  step: url('step'),
  swing: url('swing'),
  arrow: url('arrow'),
  hit: url('hit'),
  crit: url('crit'),
  block: url('block'),
  miss: url('miss'),
  fall: url('fall'),
  charge: url('charge'),
  aim: url('aim'),
  level: url('level'),
  heal: url('heal'),
  fire: url('fire'),
  rocks: url('rocks'),
  flood: url('flood'),
  win: url('win'),
  lose: url('lose'),
};

/** Per-sound volume, 0–1. Footsteps are frequent, so they are quiet. */
const VOLUME: Partial<Record<SoundId, number>> = { step: 0.25, swing: 0.6, arrow: 0.6 };

let ctx: AudioContext | null = null;
const buffers = new Map<SoundId, AudioBuffer>();
let loading: Promise<void> | null = null;
let muted = false;

/**
 * Create the audio context. Browsers (iOS above all) only allow that from a user
 * gesture, so call it from a tap handler; later calls just resume it.
 */
export function unlockSound() {
  if (typeof AudioContext === 'undefined') return;
  if (!ctx) ctx = new AudioContext();
  if (ctx.state === 'suspended') void ctx.resume();
  if (!loading) {
    const c = ctx;
    loading = Promise.all(
      (Object.keys(FILES) as SoundId[]).map(async (id) => {
        try {
          const res = await fetch(FILES[id]);
          buffers.set(id, await c.decodeAudioData(await res.arrayBuffer()));
        } catch {
          // A missing or undecodable file just stays silent.
        }
      }),
    ).then(() => undefined);
  }
}

export function setMuted(value: boolean) {
  muted = value;
}

/** Play a sound now, if sound is on and the file has loaded. */
export function playSound(id: SoundId) {
  if (muted || !ctx || ctx.state !== 'running') return;
  const buf = buffers.get(id);
  if (!buf) return;
  const src = ctx.createBufferSource();
  src.buffer = buf;
  const gain = ctx.createGain();
  gain.gain.value = VOLUME[id] ?? 0.8;
  src.connect(gain).connect(ctx.destination);
  src.start();
}
