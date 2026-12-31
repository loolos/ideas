// The computer player. It gives the same orders a player can, and looks only at what a player
// sees. `plan` lets the balance script play one-sided strategies.
import { building, CIVS, LEVELS, unit, type BuildingId, type Tag } from './data';
import { upgradeCost, type Game, type Order, type Side } from './engine';
import { H, W, ZONE } from './maps';

export interface Plan {
  markets: number;
  towers: number;
  /** Only this training building (index 0-2). */
  only?: number;
  /** Never looks at what the enemy builds. */
  blind?: boolean;
  /** Buildings before upgrades start. */
  upgradeAt: number;
  /** Upgrades markets before anything else. */
  greedy?: boolean;
}
export const NORMAL: Plan = { markets: 4, towers: 1, upgradeAt: 8 };

type Want = { build: BuildingId } | { upgrade: BuildingId };

export class Computer {
  private want: Want | null = null;
  constructor(private g: Game, private s: Side, private plan: Plan = NORMAL, private seed = 1) {}

  private rnd() {
    this.seed = (Math.imul(this.seed, 1103515245) + 12345) & 0x7fffffff;
    return this.seed / 0x7fffffff;
  }

  /** Called once a turn, before step(). */
  play() {
    const me = this.g.sides[this.s];
    for (let guard = 0; guard < 3; guard++) {
      this.want ??= this.choose();
      const w = this.want;
      let order: Order | null = null;
      if ('upgrade' in w) {
        const b = me.buildings.filter((v) => v.k === w.upgrade && upgradeCost(v) !== null).sort((a, c) => a.lv - c.lv)[0];
        if (b && me.gold < upgradeCost(b)!) return;
        if (b) order = { do: 'upgrade', id: b.id };
      } else {
        if (me.gold < building(w.build).cost) return;
        order = this.site(w.build);
      }
      this.want = null;
      if (order) this.g.order(this.s, order);
    }
  }

  private choose(): Want {
    const { g, s, plan } = this;
    const me = g.sides[s], foe = g.sides[s === 0 ? 1 : 0];
    const count = (k: BuildingId) => me.buildings.filter((b) => b.k === k).length;
    const strength = (side: typeof me) => side.buildings.reduce((n, b) => n + (building(b.k).trains ? building(b.k).cost / LEVELS.every[b.lv - 1] : 0), 0);
    const troops = CIVS[me.civ].builds.filter((k) => building(k).trains);
    const mine = strength(me), theirs = plan.blind ? mine : strength(foe);
    const behind = theirs > mine + 120;
    const total = me.buildings.length - 1;

    if (count('market') < plan.markets && !g.maxed(s, 'market') && total >= 1 && !behind && (count('market') + 1) * 1.4 <= total + 0.5) return { build: 'market' };
    // Soldiers at the gates: a tower helps at once.
    const pressed = !plan.blind && foe.units.filter((u) => (s === 0 ? u.x < ZONE + 20 : u.x >= W - ZONE - 20)).length > me.units.length * 0.6 + 2;
    const city = me.buildings.find((b) => b.k === 'city');
    if (pressed && city && upgradeCost(city) !== null && this.rnd() < 0.5) return { upgrade: 'city' };
    if (count('tower') < plan.towers + (pressed ? 2 : 0) && (total >= 4 || pressed)) return { build: 'tower' };
    const open = (plan.only === undefined ? troops : [troops[plan.only]]).filter((k) => !g.maxed(s, k));
    if (plan.greedy && total >= 2) {
      const m = me.buildings.filter((b) => b.k === 'market' && upgradeCost(b) !== null);
      if (m.length) return { upgrade: 'market' };
    }
    if (!open.length || (total >= plan.upgradeAt && this.rnd() < 0.6)) {
      const can = me.buildings.filter((b) => upgradeCost(b) !== null);
      const c = can.filter((b) => building(b.k).trains || this.rnd() < 0.3);
      if (c.length) return { upgrade: c[Math.floor(this.rnd() * c.length)].k };
      if (!open.length) return can.length ? { upgrade: can[0].k } : { build: 'tower' };
    }
    if (plan.only !== undefined) return { build: open[0] };

    // Weigh each kind of soldier by how well it does against what the enemy fields.
    const seen: Partial<Record<Tag, number>> = {};
    let all = 0;
    if (!plan.blind) {
      for (const b of foe.buildings) { const t = building(b.k).trains; if (t) { const c = building(b.k).cost; seen[unit(t).tag] = (seen[unit(t).tag] ?? 0) + c; all += c; } }
    }
    const weights = troops.map((k, i) => {
      if (!open.includes(k)) return 0;
      const def = unit(building(k).trains!);
      let w = [3, 2, 2][i] / (1 + count(k) * 0.35);
      // Early on, or when outnumbered, soldiers now beat a dear building later.
      if (building(k).cost > 300 && (total < 4 || behind)) w *= 0.25;
      if (total < 2 && i > 0) w *= 0.3;
      for (const [tag, m] of Object.entries(def.vs ?? {})) w *= 1 + ((seen[tag as Tag] ?? 0) / (all || 1)) * (m - 1) * 1.5;
      return w;
    });
    let r = this.rnd() * weights.reduce((a, b) => a + b, 0);
    return { build: troops[weights.findIndex((w) => (r -= w) < 0)] ?? open[0] };
  }

  /** A free spot: markets at the back, the rest nearer the front, with a lane left around it. */
  private site(k: BuildingId): Order | null {
    const { g, s } = this;
    const [w, h] = building(k).size;
    let best: Order | null = null, score = -1e9;
    for (let n = 0; n < 40; n++) {
      const depth = Math.floor(this.rnd() * (ZONE - w + 1));
      const y = Math.floor(this.rnd() * (H - h + 1));
      const x = s === 0 ? depth : W - depth - w;
      const crowded = g.sides[s].buildings.some((b) => x < b.x + b.w + 1 && x + w + 1 > b.x && y < b.y + b.h + 1 && y + h + 1 > b.y);
      if (crowded && n < 30) continue;
      const v = (k === 'market' ? -depth : depth) - (k === 'tower' ? Math.abs(y + h / 2 - H / 2) * 0.5 : 0) - (crowded ? 20 : 0) + this.rnd() * 6;
      if (v > score && !g.blocked(s, k, x, y)) { score = v; best = { do: 'build', k, x, y }; }
    }
    return best;
  }
}
