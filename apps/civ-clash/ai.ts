// The computer player. It gives the same orders a player can, and looks only at what a player
// sees. `plan` lets the balance script play one-sided strategies.
import { building, BUILDINGS, CIVS, unit, type BuildingId, type CivId, type Tag, type UnitId } from './data';
import { upgradeCost, type Game, type Order, type Side } from './engine';
import { H, W, ZONE } from './maps';

export interface Plan {
  markets: number;
  towers: number;
  /** Only this training building (index 0-2). */
  only?: number;
  /** Never looks at what the enemy builds. */
  blind?: boolean;
  /** Upgrades markets before anything else. */
  greedy?: boolean;
}
export const NORMAL: Plan = { markets: 5, towers: 0 };

const TRAINER = Object.fromEntries((Object.keys(BUILDINGS) as BuildingId[]).flatMap((b) => (building(b).trains ? [[building(b).trains, building(b).cost]] : []))) as Record<UnitId, number>;
const worth = (k: UnitId) => TRAINER[k];
/** How much the computer likes each of a civilisation's barracks, to build and to upgrade. */
const TASTE: Record<CivId, { build: number[]; upgrade: number[] }> = {
  rome: { build: [2, 1, 3], upgrade: [1, 4, 2] },
  carthage: { build: [2, 3, 2], upgrade: [1, 2, 3] },
};
/** Worth of enemies on this half of the field that counts as an attack: about seven ordinary soldiers. */
const ATTACK = 1500;

type Want = { build: BuildingId } | { upgrade: BuildingId };

export class Computer {
  private want: Want | null = null;
  constructor(private g: Game, private s: Side, private plan: Plan = NORMAL, private seed = 1) {}

  /** The row the barracks gather round, so that the soldiers arrive together. */
  private lane = 0;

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

  /**
   * A short list of rules, first match wins: defend when pressed, keep markets level with barracks,
   * fill the barracks with whatever beats the enemy, then upgrade.
   */
  private choose(): Want {
    const { g, s, plan } = this;
    const me = g.sides[s], foe = g.sides[s === 0 ? 1 : 0];
    const mine = me.buildings.filter((b) => b.k !== 'city');
    const count = (k: BuildingId) => mine.filter((b) => b.k === k).length;
    const troops = CIVS[me.civ].builds.filter((k) => building(k).trains);
    const camps = mine.filter((b) => building(b.k).trains).length;
    const open = (plan.only === undefined ? troops : [troops[plan.only]]).filter((k) => !g.maxed(s, k));

    // What the enemy has on the field, and how much of it is on this half.
    const seen: Partial<Record<Tag, number>> = {};
    let near = 0;
    const own = me.units.reduce((n, u) => n + worth(u.k), 0);
    if (!plan.blind) {
      for (const u of foe.units) {
        const w = worth(u.k);
        seen[unit(u.k).tag] = (seen[unit(u.k).tag] ?? 0) + w;
        if (s === 0 ? u.x < W / 2 : u.x >= W / 2) near += w;
      }
      for (const b of foe.buildings) { const t = building(b.k).trains; if (t) seen[unit(t).tag] = (seen[unit(t).tag] ?? 0) + building(b.k).cost * b.lv; }
    }
    // Someone who builds nothing but barracks strikes early: soldiers first, markets later.
    const rushed = !plan.blind && foe.buildings.filter((b) => building(b.k).trains).length > camps;
    const pressed = near > ATTACK && near > own;
    const city = me.buildings.find((b) => b.k === 'city');
    if (pressed && city && upgradeCost(city) !== null && camps >= 2) return { upgrade: 'city' };
    if (count('tower') < plan.towers + (pressed ? 1 : 0) && (camps >= 3 || pressed)) return { build: 'tower' };

    if (count('market') < Math.min(plan.markets, camps * 2 + 1) && !g.maxed(s, 'market') && !((pressed || rushed) && count('market') >= 2)) return { build: 'market' };
    const raise = (k: BuildingId) => mine.filter((b) => b.k === k && upgradeCost(b) !== null).sort((x, y) => x.lv - y.lv)[0];
    const market = raise('market');
    if (market && !pressed && (plan.greedy || market.lv === 1) && camps >= 2) return { upgrade: 'market' };

    // How well each kind of soldier does against what the enemy fields, and the other way round.
    const all = Object.values(seen).reduce((n, v) => n + v, 0) || 1;
    const fit = (k: BuildingId) => {
      const def = unit(building(k).trains!);
      let w = 1;
      for (const [tag, m] of Object.entries(def.vs ?? {})) w += ((seen[tag as Tag] ?? 0) / all) * (m - 1) * 1.5;
      for (const t of CIVS[foe.civ].builds) {
        const e = building(t).trains;
        const m = e ? unit(e).vs?.[def.tag] : undefined;
        if (m) w /= 1 + ((seen[unit(e!).tag] ?? 0) / all) * (m - 1);
      }
      return w;
    };
    const pick = (ks: BuildingId[], weigh: (k: BuildingId) => number) => {
      const weights = ks.map(weigh);
      let r = this.rnd() * weights.reduce((n, w) => n + w, 0);
      return ks[weights.findIndex((w) => (r -= w) < 0)] ?? ks[0];
    };
    if (open.length) {
      return { build: pick(open, (k) => {
        // Foot soldiers first: they hold the line for everybody else.
        const i = troops.indexOf(k);
        return (camps < 1 && i > 0 ? 0 : TASTE[me.civ].build[i]) * fit(k) ** 2 / (1 + count(k)) * (building(k).cost > 300 && camps < 2 ? 0 : 1) + 1e-6;
      }) };
    }
    const ready = [...new Set(mine.map((b) => b.k))].filter((k) => building(k).trains && raise(k));
    if (ready.length) return { upgrade: pick(ready, (k) => (TASTE[me.civ].upgrade[troops.indexOf(k)] * fit(k) ** 2) / raise(k).lv + 1e-6) };
    if (market) return { upgrade: 'market' };
    return raise('tower') && count('tower') > 3 ? { upgrade: 'tower' } : { build: 'tower' };
  }

  /** A free spot: markets at the back, the rest nearer the front, with a lane left around it. */
  private site(k: BuildingId): Order | null {
    const { g, s } = this;
    const [w, h] = building(k).size;
    this.lane ||= H / 2 - 6 + this.rnd() * 12;
    let best: Order | null = null, score = -1e9;
    for (let n = 0; n < 40; n++) {
      const depth = Math.floor(this.rnd() * (ZONE - w + 1));
      const y = Math.floor(this.rnd() * (H - h + 1));
      const x = s === 0 ? depth : W - depth - w;
      const crowded = g.sides[s].buildings.some((b) => x < b.x + b.w + 1 && x + w + 1 > b.x && y < b.y + b.h + 1 && y + h + 1 > b.y);
      if (crowded && n < 30) continue;
      const v = (k === 'market' ? -depth : depth - Math.abs(y + h / 2 - this.lane) * 2) - (crowded ? 20 : 0) + this.rnd() * 6;
      if (v > score && !g.blocked(s, k, x, y)) { score = v; best = { do: 'build', k, x, y }; }
    }
    return best;
  }
}
