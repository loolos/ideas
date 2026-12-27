// Draws a World on a canvas. Everything is in world units (the road is W wide);
// one transform scales them to the canvas, and Y() turns world y into screen y.
import { tx } from '../../shared/i18n';
import { BLAZE_H, BOSS_REACH, CAV_RANGE, RAIN_WARN, DEPOT_R, GATE_HALF, GRANARY_R, RAM_COVER, RAM_HP, W, fireBurning, fireWarning, type Fire, type World } from './engine';
import { ATK_FRAMES, ATTACK_UP, FIRE, FIRE_FRAMES, GROUND, IDLE_DOWN, MOV_FRAMES, SPRITES, TREES, WALK_DOWN, WALK_LEFT, WALK_UP } from './sprites';

const SIZE = 22; // soldier sprite size
const TILE = 40;

function load(src: string) {
  const img = new Image();
  img.src = src;
  return img;
}

const IMG = {
  spear: load(SPRITES.spear),
  bow: load(SPRITES.bow),
  bowAtk: load(SPRITES.bowAtk),
  foe: load(SPRITES.foe),
  foeBow: load(SPRITES.foeBow),
  fire: load(FIRE),
  horse: load(SPRITES.horse),
  boss: load(SPRITES.boss),
  ground: load(GROUND),
  trees: TREES.map(load),
};

const ready = (img: HTMLImageElement) => img.complete && img.naturalWidth > 0;

/** Cheap stable hash for picking decorations per tile. */
const hash = (a: number, b: number) => {
  let h = (a * 374761393 + b * 668265263) | 0;
  h = Math.imul(h ^ (h >>> 13), 1274126177);
  return ((h ^ (h >>> 16)) >>> 0) / 4294967296;
};

export class Renderer {
  private ctx: CanvasRenderingContext2D;
  scale = 1;

  constructor(private canvas: HTMLCanvasElement) {
    this.ctx = canvas.getContext('2d')!;
  }

  /** Fit the canvas to its box; returns the visible world height. */
  resize(cssW: number, cssH: number): number {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    this.canvas.width = Math.round(cssW * dpr);
    this.canvas.height = Math.round(cssH * dpr);
    this.scale = cssW / W;
    this.ctx.setTransform(this.scale * dpr, 0, 0, this.scale * dpr, 0, 0);
    this.ctx.imageSmoothingEnabled = false;
    return cssH / this.scale;
  }

  draw(w: World, now: number) {
    const ctx = this.ctx;
    const vh = w.viewH;
    const Y = (y: number) => vh - (y - w.camY);

    this.ground(w, Y);
    for (const m of w.muds) this.mud(m, Y, vh);
    if (w.finishY < Infinity) this.finish(Y(w.finishY), vh);
    for (const f of w.fires) this.fire(f, Y, now, vh);
    // Night darkens only the ground, so units, gates and warnings stay easy to read.
    if (w.level.night) this.night(w, Y);

    // Waiting riders show how close you can get before they charge.
    for (const sq of w.squads) {
      if (!sq.cav || sq.foes.some((f) => f.charging)) continue;
      ctx.fillStyle = 'rgba(200,40,30,0.08)';
      ctx.strokeStyle = 'rgba(200,40,30,0.75)';
      ctx.setLineDash([8, 6]);
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(sq.x, Y(sq.y), CAV_RANGE, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.setLineDash([]);
    }

    const wb = w.boss;
    if (wb && wb.kind === 'gate') this.wall(wb, Y(wb.y));

    // Gates
    for (const g of w.gates) {
      const sy = Y(g.y);
      if (sy < -40 || sy > vh + 40) continue;
      const bad = 'op' in g.fx && g.fx.op === '-';
      ctx.globalAlpha = g.taken ? 0.25 : g.used ? 0.35 : 0.92;
      const x0 = g.x - g.w / 2;
      ctx.fillStyle = '#6b4423';
      ctx.fillRect(x0 - 3, sy - 26, 6, 30);
      ctx.fillRect(x0 + g.w - 3, sy - 26, 6, 30);
      ctx.fillStyle = bad ? '#c83a3a' : g.fx.kind === 'ram' ? '#8a5a2b' : g.fx.kind === 'fire' ? '#e2561b' : g.fx.kind === 'arrow' ? '#d98a1c' : '#2f6fde';
      ctx.fillRect(x0, sy - 24, g.w, 22);
      ctx.strokeStyle = 'rgba(255,255,255,0.7)';
      ctx.lineWidth = 1.5;
      ctx.strokeRect(x0 + 2, sy - 22, g.w - 4, 18);
      ctx.fillStyle = '#fff';
      ctx.font = 'bold 15px system-ui, sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(gateLabel(g.fx), g.x, sy - 12.5);
      ctx.globalAlpha = 1;
    }

    // Units, far ones first so near ones overlap them.
    type Item = { y: number; draw: () => void };
    const items: Item[] = [];
    const step = Math.floor(now * 6) % 2;
    for (const s of w.soldiers) {
      const img = s.kind === 0 ? IMG.spear : IMG.bow;
      items.push({
        y: s.y,
        draw: () => {
          if (s.kind === 1 && s.shoot > 0 && ready(IMG.bowAtk)) {
            const f = ATTACK_UP + Math.min(3, Math.floor((0.35 - s.shoot) / 0.09));
            this.frame(IMG.bowAtk, ATK_FRAMES, f, s.x, Y(s.y), SIZE * 4 / 3);
          } else this.frame(img, MOV_FRAMES, WALK_UP + step, s.x, Y(s.y), SIZE);
        },
      });
    }
    for (const sq of w.squads) {
      for (const f of sq.foes) {
        const sy = Y(f.y);
        if (sy < -30 || sy > vh + 30) continue;
        items.push({
          y: f.y,
          draw: () => {
            if (f.horse) {
              const vx = f.vx ?? 0;
              const vy = f.vy ?? 0;
              const side = Math.abs(vx) > Math.abs(vy);
              const i = !f.charging ? IDLE_DOWN : side ? WALK_LEFT + step : vy > 0 ? WALK_UP + step : WALK_DOWN + step;
              this.frame(IMG.horse, MOV_FRAMES, i, f.x, sy, 32, side && vx > 0);
              if (f.hp < 3) this.bar(f.x, sy - 20, 20, f.hp / 3, '#c83a3a');
              return;
            }
            this.frame(sq.bow ? IMG.foeBow : IMG.foe, MOV_FRAMES, WALK_DOWN + step, f.x, sy, SIZE);
            if (f.bearer) this.flag(f.x, sy, sq.recruit);
            else if (f.hp >= 2) this.chevrons(f.x, sy - SIZE / 2 - 2, f.hp - 1);
          },
        });
      }
    }
    for (const g of w.granaries) {
      if (g.alive) items.push({ y: g.y, draw: () => this.granary(g.x, Y(g.y), GRANARY_R * 1.3, g.hp / g.maxHp, g.hurt > 0) });
    }
    const ram = w.ram;
    if (ram) items.push({ y: ram.y, draw: () => this.ram(ram, Y(ram.y)) });
    const b = w.boss;
    if (b && b.alive && b.kind === 'depot') {
      items.push({
        y: b.y,
        draw: () => {
          const sy = Y(b.y);
          this.granary(b.x, sy, DEPOT_R, b.hp / b.maxHp, b.hurt > 0);
        },
      });
    }
    if (b && b.alive && b.kind !== 'gate' && b.kind !== 'depot') {
      items.push({
        y: b.y,
        draw: () => {
          const sy = Y(b.y);
          if (b.slam > 0) {
            // The blade sweep: a ring that flashes out to his reach.
            const p = 1 - b.slam / 0.4;
            ctx.strokeStyle = `rgba(255,80,40,${1 - p})`;
            ctx.lineWidth = 4;
            ctx.beginPath();
            ctx.arc(b.x, sy, BOSS_REACH * (0.5 + 0.5 * p), 0, Math.PI * 2);
            ctx.stroke();
          }
          if (b.kind === 'rider' && b.phase === 'aim') {
            // Where he is about to charge: a dashed line to his mark.
            ctx.strokeStyle = 'rgba(255,60,40,0.85)';
            ctx.lineWidth = 3;
            ctx.setLineDash([10, 8]);
            ctx.beginPath();
            ctx.moveTo(b.x, sy);
            ctx.lineTo(b.aimX, Y(b.aimY));
            ctx.stroke();
            ctx.setLineDash([]);
          }
          if (b.hurt > 0) ctx.globalAlpha = 0.5;
          if (b.kind === 'rider') {
            const side = Math.abs(b.vx) > Math.abs(b.vy);
            const i = b.phase !== 'charge' ? IDLE_DOWN : side ? WALK_LEFT + step : b.vy > 0 ? WALK_UP + step : WALK_DOWN + step;
            this.frame(IMG.horse, MOV_FRAMES, i, b.x, sy, 46, b.phase === 'charge' && side && b.vx > 0);
          } else this.frame(IMG.boss, MOV_FRAMES, WALK_DOWN + step, b.x, sy, 36);
          ctx.globalAlpha = 1;
          this.bar(b.x, sy - 30, 64, b.hp / b.maxHp, '#c83a3a');
          this.text(b.name, b.x, sy - 40, 12, '#fff');
          if (b.kind === 'rider' && b.phase === 'rest') this.text(tx('破绽！', 'Now!'), b.x, sy + 30, 13, '#fff27a');
        },
      });
    }
    items.sort((a, c) => c.y - a.y);
    for (const it of items) it.draw();
    // The great granary's name and health stay on top of the crowd around it.
    if (b && b.alive && b.kind === 'depot') {
      const sy = Y(b.y);
      this.bar(b.x, sy - DEPOT_R - 10, 80, b.hp / b.maxHp, '#ff8a1c');
      this.text(b.name, b.x, sy - DEPOT_R - 22, 12, '#fff');
    }

    // Banner squads show their head count, which keeps growing.
    for (const sq of w.squads) {
      if (!sq.awake || sq.foes.length === 0) continue;
      const top = Math.max(...sq.foes.map((f) => f.y));
      const sy = Y(top) - (sq.hasBearer ? 50 : 20);
      if (sq.banner) this.text(tx(`${sq.foes.length}人`, `${sq.foes.length}`), sq.x, sy - 4, 12, '#ffe7a8');
    }

    // Arrows fly in a low arc.
    ctx.strokeStyle = '#2b1d10';
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    for (const a of w.arrows) {
      if (a.t < 0) continue;
      const p = Math.min(1, a.t / a.dur);
      const x = a.x0 + (a.x1 - a.x0) * p;
      const y = Y(a.y0 + (a.y1 - a.y0) * p) - Math.sin(Math.PI * p) * 14;
      const dx = a.x1 - a.x0;
      const dy = -(a.y1 - a.y0) - Math.cos(Math.PI * p) * 14 * Math.PI;
      const l = Math.hypot(dx, dy) || 1;
      ctx.moveTo(x, y);
      ctx.lineTo(x - (dx / l) * 8, y - (dy / l) * 8);
    }
    ctx.stroke();

    // Enemy arrow rain: a red circle filling up, then a shower of strokes.
    for (const rn of w.rains) {
      const sy = Y(rn.y);
      if (rn.t > 0) {
        const p = 1 - rn.t / RAIN_WARN;
        ctx.fillStyle = `rgba(220,30,20,${0.12 + 0.18 * p})`;
        ctx.strokeStyle = 'rgba(255,60,40,0.9)';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(rn.x, sy, rn.r, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(rn.x, sy, rn.r * p, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(255,60,40,0.25)';
        ctx.fill();
      } else {
        ctx.strokeStyle = '#2b1d10';
        ctx.lineWidth = 1.4;
        ctx.beginPath();
        for (let i = 0; i < 10; i++) {
          const ox = (hash(i, Math.round(rn.x)) - 0.5) * rn.r * 1.6;
          const oy = (hash(Math.round(rn.y), i) - 0.5) * rn.r * 1.6;
          const d = (rn.fall / 0.35) * 20;
          ctx.moveTo(rn.x + ox, sy + oy - d - 8);
          ctx.lineTo(rn.x + ox, sy + oy - d);
        }
        ctx.stroke();
      }
    }

    // Death puffs
    for (const p of w.puffs) {
      ctx.globalAlpha = 1 - p.t / 0.4;
      ctx.fillStyle = p.red ? '#ffb0a0' : '#ffffff';
      ctx.beginPath();
      ctx.arc(p.x, Y(p.y), 4 + p.t * 22, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.globalAlpha = 1;

    // Army count badge
    if (w.soldiers.length > 0) {
      // Above the front soldier, or above the ram rolling ahead of them.
      const top = Math.max(...w.soldiers.map((s) => s.y), w.ram ? w.ram.y + 22 : -Infinity);
      const label = tx(`步 ${w.infantry} · 弓 ${w.archers}${w.arrowMult > 1 ? ` · 箭×${w.arrowMult}` : ''}`, `Inf ${w.infantry} · Arch ${w.archers}${w.arrowMult > 1 ? ` · Arrows×${w.arrowMult}` : ''}`);
      ctx.font = 'bold 13px system-ui, sans-serif';
      const tw = ctx.measureText(label).width + 14;
      const bx = Math.max(tw / 2 + 2, Math.min(W - tw / 2 - 2, w.ax));
      const by = Math.max(12, Y(top) - SIZE / 2 - 14);
      ctx.fillStyle = 'rgba(20,40,90,0.85)';
      roundRect(ctx, bx - tw / 2, by - 10, tw, 20, 10);
      ctx.fill();
      this.text(label, bx, by, 13, '#fff', false);
    }

    // A retreat: the wall of fire along the bottom of the screen.
    if (w.level.blaze) this.blaze(vh, now);

    // Floating texts
    for (const f of w.floats) {
      ctx.globalAlpha = Math.min(1, 2 * (1.4 - f.t));
      this.text(f.text, Math.max(50, Math.min(W - 50, f.x)), Y(f.y), 17, f.good ? '#fff7c2' : '#ffc2c2');
    }
    ctx.globalAlpha = 1;

    // Progress along the level
    const end = w.level.events[w.level.events.length - 1].y;
    ctx.fillStyle = 'rgba(0,0,0,0.25)';
    ctx.fillRect(0, 0, W, 4);
    ctx.fillStyle = '#ffd34d';
    ctx.fillRect(0, 0, W * Math.min(1, (w.camY + vh * 0.8) / end), 4);

    if (b && b.alive && b.kind === 'depot' && b.y < w.camY + vh) {
      const left = Math.max(0, Math.ceil(b.pt));
      ctx.fillStyle = 'rgba(0,0,0,0.6)';
      roundRect(ctx, W / 2 - 78, 10, 156, 26, 13);
      ctx.fill();
      const label = left > 0 ? tx(`袁军援兵 ${left} 秒后到`, `Relief in ${left} s`) : tx('袁军援兵杀到！', 'Relief troops are here!');
      this.text(label, W / 2, 23, 14, left <= 5 ? '#ff8a7a' : '#ffe7a8', false);
    }

    if (w.time < 4 && w.status === 'playing') {
      ctx.globalAlpha = Math.min(1, 4 - w.time);
      this.text(tx('点屏幕或按住拖动，指挥队伍走位', 'Tap or hold and drag to lead the squad'), W / 2, vh * 0.55, 15, '#fff');
      ctx.globalAlpha = 1;
    }
  }

  private ground(w: World, Y: (y: number) => number) {
    const ctx = this.ctx;
    const vh = w.viewH;
    ctx.fillStyle = '#8fae5a';
    ctx.fillRect(0, 0, W, vh);
    const first = Math.floor(w.camY / TILE);
    const rows = Math.ceil(vh / TILE) + 1;
    const cols = Math.ceil(W / TILE);
    for (let r = first; r <= first + rows; r++) {
      const sy = Y((r + 1) * TILE);
      for (let c = 0; c < cols; c++) {
        if (ready(IMG.ground)) ctx.drawImage(IMG.ground, c * TILE, sy, TILE + 0.5, TILE + 0.5);
        // A few trees along the two edges, for a sense of speed.
        const edge = c === 0 || c === cols - 1;
        if (edge && hash(r, c) < 0.35) {
          const t = IMG.trees[Math.floor(hash(c, r) * IMG.trees.length)];
          if (ready(t)) {
            ctx.globalAlpha = 0.9;
            ctx.drawImage(t, c === 0 ? -TILE / 2 : W - TILE / 2, sy, TILE, TILE);
            ctx.globalAlpha = 1;
          }
        }
      }
    }
  }

  private frame(img: HTMLImageElement, frames: number, i: number, x: number, y: number, size: number, flip = false) {
    if (!ready(img)) {
      this.ctx.fillStyle = img === IMG.foe || img === IMG.boss || img === IMG.horse ? '#c83a3a' : '#2f5fb8';
      this.ctx.beginPath();
      this.ctx.arc(x, y, size / 3, 0, Math.PI * 2);
      this.ctx.fill();
      return;
    }
    const fw = img.naturalWidth / frames;
    if (flip) {
      this.ctx.save();
      this.ctx.translate(x, y);
      this.ctx.scale(-1, 1);
      this.ctx.drawImage(img, i * fw, 0, fw, img.naturalHeight, -size / 2, -size / 2, size, size);
      this.ctx.restore();
      return;
    }
    this.ctx.drawImage(img, i * fw, 0, fw, img.naturalHeight, x - size / 2, y - size / 2, size, size);
  }

  private flag(x: number, y: number, recruit: number) {
    const ctx = this.ctx;
    ctx.strokeStyle = '#5a3a1a';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(x + 6, y + 6);
    ctx.lineTo(x + 6, y - 34);
    ctx.stroke();
    ctx.fillStyle = '#e8c23a';
    ctx.fillRect(x + 7, y - 34, 18, 14);
    ctx.fillStyle = '#7a1a10';
    ctx.font = 'bold 11px system-ui, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('黄', x + 16, y - 27);
    this.bar(x + 8, y - 42, 34, recruit, '#ff8a1c');
    this.text(tx('招兵', 'Recruiting'), x - 20, y - 42, 12, '#ffd9a8');
  }

  private fire(f: Fire, Y: (y: number) => number, now: number, vh: number) {
    const ctx = this.ctx;
    const top = Y(f.y1);
    const bot = Y(f.y0);
    if (bot < -20 || top > vh + 20) return;
    const burning = fireBurning(f);
    if (!burning) {
      // Embers: scorched ground, flickering red just before it flares up again.
      const warn = fireWarning(f) && Math.floor(now * 8) % 2 === 0;
      ctx.fillStyle = warn ? 'rgba(220,60,20,0.45)' : 'rgba(40,25,15,0.35)';
      ctx.fillRect(f.x0, top, f.x1 - f.x0, bot - top);
      return;
    }
    ctx.fillStyle = f.ours ? 'rgba(255,120,30,0.25)' : 'rgba(255,90,20,0.3)';
    ctx.fillRect(f.x0, top, f.x1 - f.x0, bot - top);
    if (!ready(IMG.fire)) return;
    const size = f.ours ? 20 : 28;
    for (let y = top + size / 2; y < bot; y += size * 0.8) {
      for (let x = f.x0 + size / 2; x <= f.x1 - size / 3; x += size * 0.8) {
        const i = Math.floor(now * 12 + hash(Math.round(x), Math.round(y)) * 10) % FIRE_FRAMES;
        this.frame(IMG.fire, FIRE_FRAMES, i, x, y, size);
      }
    }
  }

  private night(w: World, Y: (y: number) => number) {
    const ctx = this.ctx;
    ctx.save();
    ctx.globalCompositeOperation = 'multiply';
    ctx.fillStyle = 'rgb(95,105,165)';
    ctx.fillRect(0, 0, W, w.viewH);
    ctx.globalCompositeOperation = 'lighter';
    const glow = (x: number, y: number, r: number, a: number) => {
      const g = ctx.createRadialGradient(x, y, 0, x, y, r);
      g.addColorStop(0, `rgba(255,150,60,${a})`);
      g.addColorStop(1, 'rgba(255,150,60,0)');
      ctx.fillStyle = g;
      ctx.fillRect(x - r, y - r, r * 2, r * 2);
    };
    for (const f of w.fires) {
      if (!fireBurning(f)) continue;
      const cx = (f.x0 + f.x1) / 2;
      const cy = Y((f.y0 + f.y1) / 2);
      glow(cx, cy, Math.max(f.x1 - f.x0, f.y1 - f.y0) * 0.8, f.ours ? 0.2 : 0.35);
    }
    if (w.soldiers.length > 0) glow(w.ax, Y(w.ay), 90, 0.18);
    ctx.restore();
  }

  /** The city wall across the road, the gate in the middle with its hit points. */
  private wall(b: NonNullable<World['boss']>, sy: number) {
    const ctx = this.ctx;
    const top = sy - 46;
    ctx.fillStyle = '#7d7466';
    ctx.fillRect(0, top, W, 52);
    ctx.fillStyle = '#958b7b';
    for (let x = 0; x < W; x += 24) ctx.fillRect(x, top - 8, 14, 10);
    ctx.strokeStyle = 'rgba(0,0,0,0.25)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    for (let row = 0; row < 4; row++) {
      const y = top + 6 + row * 12;
      ctx.moveTo(0, y);
      ctx.lineTo(W, y);
      for (let x = (row % 2) * 12; x < W; x += 24) {
        ctx.moveTo(x, y);
        ctx.lineTo(x, y + 12);
      }
    }
    ctx.stroke();
    if (!b.alive) {
      ctx.fillStyle = '#1b130c';
      ctx.fillRect(b.x - GATE_HALF, sy - 34, GATE_HALF * 2, 40);
      return;
    }
    // Doors shake when the ram hits them.
    const shake = b.slam > 0 ? Math.sin(b.slam * 80) * 2 : 0;
    ctx.fillStyle = b.hurt > 0 ? '#a5683a' : '#6b4423';
    ctx.fillRect(b.x - GATE_HALF + shake, sy - 34, GATE_HALF * 2, 40);
    ctx.strokeStyle = '#3a2410';
    ctx.lineWidth = 2;
    ctx.strokeRect(b.x - GATE_HALF + shake, sy - 34, GATE_HALF * 2, 40);
    ctx.beginPath();
    ctx.moveTo(b.x + shake, sy - 34);
    ctx.lineTo(b.x + shake, sy + 6);
    ctx.stroke();
    ctx.fillStyle = '#d9b44a';
    for (const dx of [-GATE_HALF / 2, GATE_HALF / 2]) {
      for (const dy of [-24, -12, 0]) {
        ctx.beginPath();
        ctx.arc(b.x + dx + shake, sy + dy - 2, 2, 0, Math.PI * 2);
        ctx.fill();
      }
    }
    this.bar(b.x, sy - 56, 90, b.hp / b.maxHp, '#c83a3a');
    this.text(b.name, b.x, sy - 68, 12, '#fff');
  }

  /** The battering ram: a roofed cart with a log, and the shelter it gives. */
  private ram(r: NonNullable<World['ram']>, sy: number) {
    const ctx = this.ctx;
    ctx.strokeStyle = 'rgba(255,230,160,0.35)';
    ctx.setLineDash([4, 5]);
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.arc(r.x, sy, RAM_COVER, 0, Math.PI * 2);
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.fillStyle = r.hurt > 0 ? '#c88a5a' : '#7a4f25';
    ctx.fillRect(r.x - 13, sy - 8, 26, 18);
    ctx.fillStyle = '#5a3a1a';
    ctx.beginPath();
    ctx.moveTo(r.x - 16, sy - 8);
    ctx.lineTo(r.x, sy - 18);
    ctx.lineTo(r.x + 16, sy - 8);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = '#4a3018';
    ctx.fillRect(r.x - 3, sy - 26, 6, 12);
    ctx.fillStyle = '#2b1d10';
    for (const dx of [-11, 11]) {
      ctx.beginPath();
      ctx.arc(r.x + dx, sy + 10, 4, 0, Math.PI * 2);
      ctx.fill();
    }
    this.bar(r.x, sy + 18, 28, r.hp / RAM_HP, '#ffd34d');
  }

  /** A granary: a round thatched store, its health bar, smoke when it is catching fire. */
  private granary(x: number, sy: number, r: number, p: number, hurt: boolean) {
    const ctx = this.ctx;
    ctx.fillStyle = hurt ? '#e0a050' : '#b98a4a';
    ctx.fillRect(x - r * 0.8, sy - r * 0.3, r * 1.6, r);
    ctx.strokeStyle = '#6b4a22';
    ctx.lineWidth = 1.5;
    ctx.strokeRect(x - r * 0.8, sy - r * 0.3, r * 1.6, r);
    ctx.fillStyle = '#d8b45a';
    ctx.beginPath();
    ctx.moveTo(x - r, sy - r * 0.25);
    ctx.lineTo(x, sy - r);
    ctx.lineTo(x + r, sy - r * 0.25);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#4a3018';
    ctx.fillRect(x - r * 0.18, sy + r * 0.2, r * 0.36, r * 0.5);
    if (p < 1) {
      // Smoke thickens as it burns down.
      ctx.fillStyle = `rgba(60,55,50,${0.25 + 0.4 * (1 - p)})`;
      ctx.beginPath();
      ctx.arc(x + r * 0.3, sy - r * 1.1, r * 0.35 * (1.5 - p), 0, Math.PI * 2);
      ctx.fill();
    }
    this.bar(x, sy - r - 10, Math.max(30, r * 1.6), p, '#ff8a1c');
  }

  /** Mud: dark wet ground with a few puddles. */
  private mud(m: World['muds'][number], Y: (y: number) => number, vh: number) {
    const ctx = this.ctx;
    const top = Y(m.y1);
    const bot = Y(m.y0);
    if (bot < -10 || top > vh + 10) return;
    ctx.fillStyle = 'rgba(92,64,38,0.82)';
    ctx.fillRect(m.x0, top, m.x1 - m.x0, bot - top);
    ctx.fillStyle = 'rgba(140,110,80,0.55)';
    for (let i = 0; i < 6; i++) {
      const x = m.x0 + 14 + hash(i, Math.round(m.y0)) * Math.max(0, m.x1 - m.x0 - 28);
      const y = top + 10 + hash(Math.round(m.x0), i) * Math.max(0, bot - top - 20);
      ctx.beginPath();
      ctx.ellipse(x, y, 12, 5, 0, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  /** The way out of a retreat: a line across the road with a label. */
  private finish(sy: number, vh: number) {
    const ctx = this.ctx;
    if (sy < -20 || sy > vh + 20) return;
    for (let x = 0; x < W; x += 20) {
      ctx.fillStyle = (x / 20) % 2 ? '#ffffff' : '#222222';
      ctx.fillRect(x, sy - 4, 20, 8);
    }
    this.text(tx('出口', 'Way out'), W / 2, sy - 16, 14, '#fff27a');
  }

  /** Flames along the bottom of the screen, where stragglers burn. */
  private blaze(vh: number, now: number) {
    const ctx = this.ctx;
    const g = ctx.createLinearGradient(0, vh, 0, vh - BLAZE_H - 30);
    g.addColorStop(0, 'rgba(255,90,20,0.85)');
    g.addColorStop(0.6, 'rgba(255,140,40,0.35)');
    g.addColorStop(1, 'rgba(255,140,40,0)');
    ctx.fillStyle = g;
    ctx.fillRect(0, vh - BLAZE_H - 30, W, BLAZE_H + 30);
    if (!ready(IMG.fire)) return;
    for (let x = 12; x < W; x += 24) {
      const i = Math.floor(now * 12 + hash(x, 7) * 10) % FIRE_FRAMES;
      this.frame(IMG.fire, FIRE_FRAMES, i, x, vh - BLAZE_H / 2, 32);
    }
  }

  private chevrons(x: number, y: number, n: number) {
    const ctx = this.ctx;
    ctx.strokeStyle = '#ffd34d';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    for (let i = 0; i < n; i++) {
      ctx.moveTo(x - 4, y - i * 3);
      ctx.lineTo(x, y - 3 - i * 3);
      ctx.lineTo(x + 4, y - i * 3);
    }
    ctx.stroke();
  }

  private bar(x: number, y: number, w: number, p: number, color: string) {
    const ctx = this.ctx;
    ctx.fillStyle = 'rgba(0,0,0,0.55)';
    ctx.fillRect(x - w / 2 - 1, y - 3, w + 2, 6);
    ctx.fillStyle = color;
    ctx.fillRect(x - w / 2, y - 2, w * Math.max(0, Math.min(1, p)), 4);
  }

  private text(s: string, x: number, y: number, size: number, color: string, outline = true) {
    const ctx = this.ctx;
    ctx.font = `bold ${size}px system-ui, sans-serif`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    if (outline) {
      ctx.strokeStyle = 'rgba(0,0,0,0.75)';
      ctx.lineWidth = 3;
      ctx.lineJoin = 'round';
      ctx.strokeText(s, x, y);
    }
    ctx.fillStyle = color;
    ctx.fillText(s, x, y);
  }
}

export function gateLabel(fx: World['gates'][number]['fx']): string {
  if (fx.kind === 'arrow') return tx(`箭数 +${fx.n}`, `Arrows +${fx.n}`);
  if (fx.kind === 'fire') return tx('火箭', 'Fire');
  if (fx.kind === 'ram') return tx('冲车', 'Ram');
  const name = fx.kind === 'inf' ? tx('步兵', 'Infantry') : tx('弓兵', 'Archers');
  return `${name} ${fx.op === 'x' ? '×' : fx.op === '+' ? '+' : '−'}${fx.n}`;
}

function roundRect(ctx: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, r: number) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}
