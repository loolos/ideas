// Draws the battle on a canvas. On a tall screen the field stands upright, with the player's
// side at the bottom, and scrolls; on a wide one the whole field lies flat.
import { building, gunOf, CIVS, trainable, type BuildingId, type UnitId } from './data';
import { trainTime, upgradeCost, type Building, type Game, type Shot, type Soldier } from './engine';
import { H, ROCK, SEA, W, ZONE } from './maps';
import { drawBadge, drawUnit, TALL } from './sprites';

/** Width of the overview strip on the right of an upright field. */
export const STRIP = 30;

export interface Ghost { k: BuildingId; x: number; y: number; ok: boolean }

export class View {
  upright = true;
  /** Pixels per cell. */
  cell = 7;
  width = 0;
  height = 0;
  /** Upright: board pixels scrolled above the bottom edge (0 = the player's city in view). */
  scroll = 0;
  private c: CanvasRenderingContext2D;
  private dpr = 1;
  private ground: HTMLCanvasElement | null = null;
  private pictures = new Map<string, HTMLCanvasElement>();

  constructor(private canvas: HTMLCanvasElement, private game: Game) {
    this.c = canvas.getContext('2d')!;
  }

  setGame(g: Game) {
    this.game = g;
    this.ground = null;
  }

  resize(w: number, h: number) {
    this.dpr = Math.min(3, window.devicePixelRatio || 1);
    this.width = w;
    this.height = h;
    this.upright = w < h * 1.5;
    this.cell = this.upright ? (w - STRIP) / H : Math.min(w / W, h / H);
    // A tall desktop window: do not blow the field up beyond need.
    if (this.upright) this.cell = Math.min(this.cell, 12);
    this.canvas.width = Math.round(w * this.dpr);
    this.canvas.height = Math.round(h * this.dpr);
    this.ground = null;
    this.pictures.clear();
    this.scrollTo(this.scroll);
  }

  get maxScroll() {
    return this.upright ? Math.max(0, W * this.cell - this.height) : 0;
  }
  scrollTo(v: number) {
    this.scroll = Math.max(0, Math.min(this.maxScroll, v));
  }
  /** Centre the view on a field x. */
  lookAt(x: number) {
    this.scrollTo(x * this.cell - this.height / 2);
  }
  private get left() {
    return this.upright ? (this.width - STRIP - H * this.cell) / 2 : (this.width - W * this.cell) / 2;
  }
  private get top() {
    return this.upright ? 0 : (this.height - H * this.cell) / 2;
  }

  /** Field point (cell corners are whole numbers) to screen. */
  toScreen(x: number, y: number): [number, number] {
    return this.upright
      ? [this.left + y * this.cell, this.height - x * this.cell + this.scroll]
      : [this.left + x * this.cell, this.top + y * this.cell];
  }
  toField(sx: number, sy: number): [number, number] {
    return this.upright
      ? [(this.height + this.scroll - sy) / this.cell, (sx - this.left) / this.cell]
      : [(sx - this.left) / this.cell, (sy - this.top) / this.cell];
  }
  inStrip(sx: number) {
    return this.upright && sx > this.width - STRIP;
  }
  stripToX(sy: number) {
    return (1 - sy / this.height) * W;
  }

  /** Screen rectangle of a block of cells. */
  private rect(x: number, y: number, w: number, h: number): [number, number, number, number] {
    const [a, b] = this.toScreen(x, y), [c, d] = this.toScreen(x + w, y + h);
    return [Math.min(a, c), Math.min(b, d), Math.abs(c - a), Math.abs(d - b)];
  }

  /** `t` runs from 0 to 1 within the current turn. */
  draw(t: number, ghost: Ghost | null, picked: number | null, showUpgrades = false) {
    const { c, game: g } = this;
    c.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);
    c.fillStyle = '#6f7f4a';
    c.fillRect(0, 0, this.width, this.height);
    this.ground ??= this.paintGround();
    const [gx, gy] = this.rect(0, 0, W, H);
    c.drawImage(this.ground, gx, gy, (this.upright ? H : W) * this.cell, (this.upright ? W : H) * this.cell);

    const zone = this.rect(0, 0, ZONE, H);
    c.strokeStyle = ghost ? '#fff' : 'rgba(255,255,255,.45)';
    c.lineWidth = ghost ? 2 : 1;
    c.setLineDash([5, 5]);
    c.strokeRect(...zone);
    c.strokeRect(...this.rect(W - ZONE, 0, ZONE, H));
    c.setLineDash([]);

    for (const s of g.sides) for (const b of s.buildings) this.building(b, b.id === picked);
    if (showUpgrades) {
      for (const b of g.sides[0].buildings) if (trainable(b.k) && (upgradeCost(b) ?? Infinity) <= g.sides[0].gold) this.arrow(b);
    }
    this.ring(ghost, picked);
    if (ghost) this.ghost(ghost);

    const hit = new Set(t > 0.35 && t < 0.65 ? g.shots.map((v) => v.hit) : []);
    const aim = new Map(g.shots.map((v) => [v.by, v]));
    const all = [...g.sides[0].units, ...g.sides[1].units]
      .map((u) => ({ u, at: this.toScreen(u.px + (u.x - u.px) * t + 0.5, u.py + (u.y - u.py) * t + 0.5) }))
      .filter(({ at }) => at[1] > -20 && at[1] < this.height + 40)
      .sort((a, b) => a.at[1] - b.at[1]);
    for (const { u, at } of all) {
      const shot = aim.get(u.id);
      this.soldier(u, at, t, shot ? this.toScreen(shot.to[0] + 0.5, shot.to[1] + 0.5) : null, !!shot?.ranged, hit.has(u.id));
    }
    for (const f of g.fallen) {
      const [x, y] = this.toScreen(f.x + 0.5, f.y + 0.5);
      c.globalAlpha = 1 - t;
      c.beginPath();
      c.arc(x, y, this.cell * (0.5 + t) * (f.k === 'elephant' ? 2 : 1), 0, Math.PI * 2);
      c.fillStyle = '#efe6d0';
      c.fill();
      c.globalAlpha = 1;
    }
    if (t < 0.5) {
      for (const s of g.shots) {
        if (!s.ranged || s.blast) continue;
        const a = this.toScreen(s.from[0] + 0.5, s.from[1] + 0.5), b = this.toScreen(s.to[0] + 0.5, s.to[1] + 0.5);
        const p = t * 2, q = Math.min(1, p + 0.15), lift = (v: number) => Math.sin(v * Math.PI) * this.cell * 1.2;
        c.beginPath();
        c.moveTo(a[0] + (b[0] - a[0]) * p, a[1] + (b[1] - a[1]) * p - this.cell - lift(p));
        c.lineTo(a[0] + (b[0] - a[0]) * q, a[1] + (b[1] - a[1]) * q - this.cell - lift(q));
        c.strokeStyle = '#2b2118';
        c.lineWidth = Math.max(1.2, this.cell * 0.2);
        c.stroke();
      }
    }
    for (const s of g.shots) if (s.blast) this.stones(s, s.blast, t);
    if (this.upright) this.strip();
  }

  /** The city's shot: a handful of loose stones that spread out and patter down all over the area it hurts. */
  private stones(s: Shot, r: number, t: number) {
    const { c } = this;
    const a = this.toScreen(s.from[0] + 0.5, s.from[1] + 0.5);
    const count = r * 6;
    for (let i = 0; i < count; i++) {
      // Even but irregular: the same shot always scatters the same way.
      const u = (i * 0.7549 + s.to[0] * 0.37 + this.game.state.turn * 0.23) % 1, v = (i * 0.5698 + s.to[1] * 0.41) % 1;
      const b = this.toScreen(s.to[0] + 0.5 + (u * 2 - 1) * r, s.to[1] + 0.5 + (v * 2 - 1) * r);
      const p = (t - (i % 5) * 0.04) / 0.55;
      const size = Math.max(1.3, this.cell * (0.16 + (i % 3) * 0.07));
      c.beginPath();
      if (p < 0) continue;
      if (p < 1) {
        c.arc(a[0] + (b[0] - a[0]) * p, a[1] + (b[1] - a[1]) * p - this.cell * (1 - p) - Math.sin(p * Math.PI) * this.cell * 3, size, 0, Math.PI * 2);
        c.fillStyle = i % 2 ? '#4a4238' : '#6d6355';
      } else {
        const q = Math.min(1, (p - 1) / 0.5);
        c.globalAlpha = 0.7 * (1 - q);
        c.arc(b[0], b[1], size * (1 + q * 2), 0, Math.PI * 2);
        c.fillStyle = '#efe0b8';
      }
      c.fill();
      c.globalAlpha = 1;
    }
  }

  private color(s: 0 | 1) {
    return CIVS[this.game.sides[s].civ];
  }

  private soldier(u: Soldier, [x, y]: [number, number], t: number, target: [number, number] | null, ranged: boolean, hurt: boolean) {
    const { c } = this;
    const { color, dark } = this.color(u.s);
    const size = TALL[u.k] * this.cell;
    let dx = 0, dy = 0;
    if (target) {
      // Lunge at the target, or lean back for a throw.
      const n = Math.hypot(target[0] - x, target[1] - y) || 1;
      const k = Math.sin(Math.min(1, t * 2) * Math.PI) * this.cell * (ranged ? -0.25 : 0.5);
      dx = ((target[0] - x) / n) * k;
      dy = ((target[1] - y) / n) * k;
    }
    const moving = u.x !== u.px || u.y !== u.py;
    const from = this.toScreen(u.px, u.py), to = this.toScreen(u.x, u.y);
    const way = target ? target[0] - x : to[0] - from[0];
    const flip = Math.abs(way) > 0.5 ? way < 0 : u.s === 1;
    c.beginPath();
    c.ellipse(x, y + this.cell * 0.45, size * 0.24, size * 0.09, 0, 0, Math.PI * 2);
    c.fillStyle = 'rgba(0,0,0,.25)';
    c.fill();
    this.stamp(u.k, x + dx, y + dy + this.cell * 0.45, size, hurt ? '#fff' : color, dark, moving && t > 0.5 ? 1 : 0, flip);
    if (u.hp < u.max) this.bar(x - this.cell * 0.8, y - size * 0.98, this.cell * 1.6, 2, u.hp / u.max, u.s);
  }

  /** Soldiers are drawn once per look and then copied: a full field has hundreds of them. */
  private stamp(k: UnitId, x: number, y: number, size: number, color: string, dark: string, step: number, flip: boolean) {
    const key = `${k}${color}${step}${flip}`;
    let pic = this.pictures.get(key);
    if (!pic) {
      pic = document.createElement('canvas');
      pic.width = pic.height = Math.ceil(size * 1.6 * this.dpr);
      const c = pic.getContext('2d')!;
      c.scale(this.dpr, this.dpr);
      drawUnit(c, k, size * 0.8, size * 1.4, size, color, dark, step, flip);
      this.pictures.set(key, pic);
    }
    const side = pic.width / this.dpr;
    this.c.drawImage(pic, x - size * 0.8, y - size * 1.4, side, side);
  }

  private bar(x: number, y: number, w: number, h: number, share: number, s: 0 | 1) {
    const { c } = this;
    c.fillStyle = 'rgba(20,16,12,.75)';
    c.fillRect(x - 0.5, y - 0.5, w + 1, h + 1);
    c.fillStyle = s === 0 ? '#7fd36b' : '#ff9d5c';
    c.fillRect(x, y, w * Math.max(0, share), h);
  }

  private building(b: Building, picked: boolean) {
    const { c } = this;
    const { color, dark } = this.color(b.s);
    const [x, y, w, h] = this.rect(b.x, b.y, b.w, b.h);
    if (y > this.height + 5 || y + h < -5) return;
    this.block(b.k, x, y, w, h, color, dark);
    if (picked) {
      c.strokeStyle = '#ffe27a';
      c.lineWidth = 3;
      c.strokeRect(x - 1, y - 1, w + 2, h + 2);
    }
    // Level pips, training progress, health.
    // Past level 3 the dots no longer fit: a number instead.
    if (b.lv > 3) {
      c.font = 'bold 12px system-ui, sans-serif';
      c.textAlign = 'right';
      c.textBaseline = 'top';
      c.lineWidth = 3;
      c.strokeStyle = '#2b2118';
      c.strokeText(String(b.lv), x + w - 1, y);
      c.fillStyle = '#ffd84a';
      c.fillText(String(b.lv), x + w - 1, y);
    } else for (let i = 1; i < b.lv; i++) {
      c.fillStyle = '#ffd84a';
      c.beginPath();
      c.arc(x + w - 4 - (i - 1) * 6, y + 4, 2.4, 0, Math.PI * 2);
      c.fill();
    }
    if (trainable(b.k)) {
      const share = b.t / trainTime(b.k, b.lv);
      c.fillStyle = 'rgba(0,0,0,.45)';
      c.fillRect(x + 2, y + h - 4, w - 4, 2.5);
      c.fillStyle = '#fff';
      c.fillRect(x + 2, y + h - 4, (w - 4) * Math.min(1, share), 2.5);
    }
    if (b.hp < b.max) this.bar(x, y - 4, w, 3, b.hp / b.max, b.s);
  }

  private block(k: BuildingId, x: number, y: number, w: number, h: number, color: string, dark: string) {
    const { c } = this;
    c.fillStyle = dark;
    c.fillRect(x, y, w, h);
    c.fillStyle = k === 'market' ? '#cda869' : k === 'tower' ? '#8d8371' : color;
    c.fillRect(x + 1.5, y + 1.5, w - 3, h - 3);
    c.fillStyle = 'rgba(255,255,255,.22)';
    const size = Math.min(w, h) * (k === 'tower' ? 1.05 : 0.88);
    if (k !== 'tower') {
      c.beginPath();
      c.arc(x + w / 2, y + h / 2, size * 0.48, 0, Math.PI * 2);
      c.fill();
    }
    drawBadge(c, k, x + w / 2, y + h / 2, size * (k === 'city' || k === 'tower' || k === 'market' ? 0.9 : 0.85), color, dark);
  }

  /** Marks a building the player can upgrade now. */
  private arrow(b: Building) {
    const { c } = this;
    const [x, y, w] = this.rect(b.x, b.y, b.w, b.h);
    const r = Math.max(6, this.cell);
    c.fillStyle = '#ffd84a';
    c.strokeStyle = '#2b2118';
    c.lineWidth = 1.5;
    c.beginPath();
    c.moveTo(x + w / 2, y - r * 1.3);
    c.lineTo(x + w / 2 + r, y);
    c.lineTo(x + w / 2 - r, y);
    c.closePath();
    c.fill();
    c.stroke();
  }

  /** Reach of a tower that is being placed or looked at. */
  private ring(ghost: Ghost | null, picked: number | null) {
    const b = this.game.sides.flatMap((s) => s.buildings).find((v) => v.id === picked);
    const k = ghost?.k ?? b?.k;
    const gun = k && gunOf(k, ghost ? 1 : b!.lv);
    if (!k || !gun) return;
    const at = ghost ?? b!;
    const [w, h] = building(k).size;
    const { c } = this;
    c.strokeStyle = 'rgba(255,255,255,.75)';
    c.fillStyle = 'rgba(255,255,255,.12)';
    c.lineWidth = 1;
    const r = this.rect(at.x - gun.range, at.y - gun.range, w + 2 * gun.range, h + 2 * gun.range);
    c.fillRect(...r);
    c.strokeRect(...r);
  }

  private ghost(v: Ghost) {
    const { c } = this;
    const [w, h] = building(v.k).size;
    const r = this.rect(v.x, v.y, w, h);
    const { color, dark } = this.color(0);
    c.globalAlpha = 0.8;
    this.block(v.k, ...r, color, dark);
    c.globalAlpha = 1;
    c.fillStyle = v.ok ? 'rgba(90,220,110,.35)' : 'rgba(255,50,40,.5)';
    c.fillRect(...r);
    c.strokeStyle = v.ok ? '#b9ffb0' : '#ff5a4a';
    c.lineWidth = 2.5;
    c.strokeRect(...r);
  }

  private strip() {
    const { c, game: g } = this;
    const x0 = this.width - STRIP, k = this.height / W, m = STRIP / H;
    c.fillStyle = '#39422a';
    c.fillRect(x0, 0, STRIP, this.height);
    for (let y = 0; y < H; y += 2) {
      for (let x = 0; x < W; x += 2) {
        const v = g.ground[y * W + x];
        if (!v) continue;
        c.fillStyle = v === SEA ? '#4a86a8' : '#8b8878';
        c.fillRect(x0 + y * m, this.height - (x + 2) * k, 2 * m + 0.5, 2 * k + 0.5);
      }
    }
    for (const s of [0, 1] as const) {
      c.fillStyle = this.color(s).color;
      for (const b of g.sides[s].buildings) c.fillRect(x0 + b.y * m, this.height - (b.x + b.w) * k, b.h * m, b.w * k);
      c.fillStyle = s === 0 ? '#ff8f86' : '#9cc3ff';
      for (const u of g.sides[s].units) c.fillRect(x0 + u.y * m - 0.75, this.height - u.x * k - 1.5, 2.5, 2.5);
    }
    const h = (this.height / this.cell) * k;
    c.strokeStyle = '#fff';
    c.lineWidth = 1.5;
    c.strokeRect(x0 + 1, this.height - (this.scroll / this.cell) * k - h + 1, STRIP - 2, h - 2);
  }

  private paintGround(): HTMLCanvasElement {
    const out = document.createElement('canvas');
    const k = Math.max(2, Math.round(this.cell * this.dpr));
    out.width = (this.upright ? H : W) * k;
    out.height = (this.upright ? W : H) * k;
    const c = out.getContext('2d')!;
    const at = (x: number, y: number): [number, number] => (this.upright ? [y * k, (W - 1 - x) * k] : [x * k, y * k]);
    // A fixed scatter, so the grass does not flicker when the ground is painted again.
    const noise = (x: number, y: number) => { const v = Math.sin(x * 127.1 + y * 311.7) * 43758.5453; return v - Math.floor(v); };
    for (let y = 0; y < H; y++) {
      for (let x = 0; x < W; x++) {
        const v = this.game.ground[y * W + x], n = noise(x, y), p = at(x, y);
        const home = x < ZONE || x >= W - ZONE;
        c.fillStyle = v === SEA ? (n > 0.85 ? '#5b9cbd' : '#4a8bad') : home ? (n > 0.5 ? '#b9a873' : '#b4a26c') : n > 0.5 ? '#9aa864' : '#95a35f';
        c.fillRect(p[0], p[1], k, k);
        if (!v && !home && n > 0.965) { c.fillStyle = '#7d8f4c'; c.fillRect(p[0] + k * 0.3, p[1] + k * 0.2, k * 0.4, k * 0.6); }
      }
    }
    // Shore and rocks, rounded.
    for (let y = 0; y < H; y++) {
      for (let x = 0; x < W; x++) {
        if (this.game.ground[y * W + x] !== ROCK) continue;
        const p = at(x, y), n = noise(y, x);
        c.fillStyle = '#6f6b5e';
        c.beginPath();
        c.arc(p[0] + k / 2, p[1] + k * 0.65, k * 0.75, 0, Math.PI * 2);
        c.fill();
        c.fillStyle = n > 0.5 ? '#a19c8c' : '#949080';
        c.beginPath();
        c.arc(p[0] + k / 2, p[1] + k * 0.4, k * 0.68, 0, Math.PI * 2);
        c.fill();
      }
    }
    return out;
  }
}
