// Plays the game's sound effects through Web Audio. The context can only start after a
// tap, so unlock() is called from the first pointer or button press.
import { MIN_GAP, SOUNDS, VOLUME, type Sound } from './sounds';

export class Sfx {
  muted = false;
  private ctx: AudioContext | null = null;
  private buffers = new Map<Sound, AudioBuffer>();
  private last = new Map<Sound, number>();
  private loading = false;

  unlock() {
    if (!this.ctx) {
      const Ctx = window.AudioContext ?? (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
      if (!Ctx) return;
      this.ctx = new Ctx();
    }
    if (this.ctx.state === 'suspended') void this.ctx.resume();
    if (!this.loading) {
      this.loading = true;
      for (const [name, url] of Object.entries(SOUNDS) as Array<[Sound, string]>) {
        fetch(url)
          .then((r) => r.arrayBuffer())
          .then((data) => this.ctx!.decodeAudioData(data))
          .then((buf) => this.buffers.set(name, buf))
          .catch((err) => console.warn(`[xiaobing-rush] sound ${name} failed to load`, err));
      }
    }
  }

  play(name: Sound) {
    const ctx = this.ctx;
    const buf = this.buffers.get(name);
    if (this.muted || !ctx || !buf || ctx.state !== 'running') return;
    const now = ctx.currentTime;
    if (now - (this.last.get(name) ?? -1) < (MIN_GAP[name] ?? 0)) return;
    this.last.set(name, now);
    const src = ctx.createBufferSource();
    src.buffer = buf;
    const gain = ctx.createGain();
    gain.gain.value = VOLUME[name] ?? 0.8;
    src.connect(gain).connect(ctx.destination);
    src.start();
  }
}
