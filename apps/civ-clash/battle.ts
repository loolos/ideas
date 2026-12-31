// One battle on screen: the clock, the computer player, the build cursor and the saved game.
// React only shows what is here and calls its methods.
import { tx } from '../../shared/i18n';
import { createStorage } from '../../shared/storage';
import { Computer } from './ai';
import { building, CIVS, DIFFICULTY, RULES, trainable, unit, type BuildingId, type CivId, type Difficulty } from './data';
import { Game, upgradeCost, type Building, type GameState, type Side } from './engine';
import { H, W, ZONE } from './maps';
import type { Ghost } from './view';

export const storage = createStorage('civ-clash');

export interface Saved { state: GameState; difficulty: Difficulty }
/** A finished or unreadable save counts as none. */
export function loadSaved(): Saved | null {
  const s = storage.get<Saved | null>('battle-v1', null);
  return s && s.state?.sides && !s.state.over ? s : null;
}

type TipId = 'build' | 'market' | 'counter' | 'upgrade' | 'full' | 'city';

export class Battle {
  readonly game: Game;
  readonly difficulty: Difficulty;
  paused = false;
  speed: 1 | 2 | 4 = 1;
  ghost: Ghost | null = null;
  picked: number | null = null;
  tip: string | null = null;
  /** The city that has just come under attack, for the alert. */
  alarm: Side | null = null;
  /** A field x the view should jump to; the view clears it. */
  lookAt: number | null = null;
  /** A build card held under the finger, before it reaches the field. */
  held: BuildingId | null = null;
  /** Goes up whenever something React shows may have changed. */
  version = 0;
  private ai: Computer;
  private acc = 0;
  private listeners = new Set<() => void>();
  private tipsSeen = new Set(storage.get<TipId[]>('tips', []));
  private tipUntil = 0;
  private tipAbout: TipId | null = null;
  private lastHit: [number, number] = [-99, -99];

  constructor(from: { civ: CivId; difficulty: Difficulty } | Saved) {
    this.difficulty = from.difficulty;
    if ('state' in from) this.game = new Game(from.state);
    else this.game = Game.start([from.civ, from.civ === 'rome' ? 'carthage' : 'rome'], 'coast', DIFFICULTY[from.difficulty].income);
    this.ai = new Computer(this.game, 1, undefined, (Date.now() % 1e6) + 1);
    this.paused = 'state' in from;
    this.teach();
  }

  subscribe = (f: () => void) => {
    this.listeners.add(f);
    return () => void this.listeners.delete(f);
  };
  getVersion = () => this.version;
  private changed() {
    this.version++;
    this.listeners.forEach((f) => f());
  }

  get me() {
    return this.game.sides[0];
  }
  /** The clock starts with the player's first building. */
  get waiting() {
    return this.game.state.turn === 0 && this.me.buildings.length === 1;
  }

  /** Advances by dt seconds; returns how far the current turn has been played (0-1). */
  tick(dt: number): number {
    const st = this.game.state;
    if (this.paused || this.waiting || st.over) return st.over || this.waiting ? 1 : this.acc;
    this.acc += (dt * this.speed) / RULES.secondsPerTurn;
    if (this.acc >= 1) {
      this.acc = Math.min(this.acc - 1, 0.99);
      this.ai.play();
      this.game.step();
      if (this.picked !== null && !this.find(this.picked)) this.picked = null;
      if (this.ghost) this.placeGhost(this.ghost.k, this.ghost.x, this.ghost.y);
      this.watchCities();
      this.teach();
      if (st.over) this.finish();
      else if (st.turn % 10 === 0) this.save();
      this.changed();
    }
    return this.acc;
  }

  /** Raises the alert when a city is hit after a quiet spell. */
  private watchCities() {
    const { turn, sides } = this.game.state;
    for (const s of [0, 1] as Side[]) {
      const city = sides[s].buildings.find((b) => b.k === 'city');
      if (!city || !this.game.shots.some((v) => v.hit === city.id)) continue;
      if (turn - this.lastHit[s] > 30) this.alarm = s;
      this.lastHit[s] = turn;
    }
    if (this.alarm !== null && turn - this.lastHit[this.alarm] > 8) this.alarm = null;
  }
  showAlarm() {
    if (this.alarm !== null) this.lookAt = this.alarm === 0 ? 0 : W;
    this.alarm = null;
    this.changed();
  }
  get full() {
    return this.me.units.length >= RULES.cap;
  }

  save() {
    if (!this.game.state.over && !this.waiting) storage.set('battle-v1', { state: this.game.state, difficulty: this.difficulty } satisfies Saved);
  }
  private finish() {
    this.ghost = null;
    this.picked = null;
    this.tip = null;
    storage.remove('battle-v1');
    if (this.game.state.over?.winner === 0) {
      const wins = storage.get<string[]>('wins', []);
      const key = `${this.me.civ}-${this.difficulty}`;
      if (!wins.includes(key)) storage.set('wins', [...wins, key]);
    }
  }

  setPaused(p: boolean) {
    this.paused = p;
    if (p) this.save();
    this.changed();
  }
  toggleSpeed() {
    this.speed = this.speed === 1 ? 2 : this.speed === 2 ? 4 : 1;
    this.changed();
  }

  // ---- building ----

  find(id: number): Building | undefined {
    return this.game.sides[0].buildings.find((b) => b.id === id) ?? this.game.sides[1].buildings.find((b) => b.id === id);
  }

  /** Starts placing at a free spot near the middle: soldiers and towers in front, markets behind. */
  choose(k: BuildingId) {
    // No more of these may be built: open the one to upgrade next.
    if (this.game.maxed(0, k)) {
      this.ghost = null;
      this.picked = this.me.buildings.filter((b) => b.k === k).sort((a, b) => a.lv - b.lv)[0].id;
      this.changed();
      return;
    }
    const [w, h] = building(k).size;
    const spots: [number, number, number][] = [];
    for (let x = 0; x <= ZONE - w; x++) {
      for (let y = 0; y <= H - h; y++) spots.push([(building(k).income ? x : ZONE - w - x) * 1.5 + Math.abs(y + h / 2 - H / 2), x, y]);
    }
    spots.sort((a, b) => a[0] - b[0]);
    const [, x, y] = spots.find((p) => !this.game.blocked(0, k, p[1], p[2])) ?? spots[0];
    this.picked = null;
    this.placeGhost(k, x, y);
    this.changed();
  }
  private placeGhost(k: BuildingId, x: number, y: number) {
    const [w, h] = building(k).size;
    x = Math.max(0, Math.min(ZONE - w, Math.round(x)));
    y = Math.max(0, Math.min(H - h, Math.round(y)));
    this.ghost = { k, x, y, ok: !this.game.blocked(0, k, x, y) };
  }
  hold(k: BuildingId) {
    this.held = this.game.maxed(0, k) ? null : k;
  }
  release() {
    this.held = null;
  }
  takeLook(): number {
    const x = this.lookAt ?? 0;
    this.lookAt = null;
    return x;
  }
  moveGhost(x: number, y: number) {
    if (!this.ghost) return;
    const { x: a, y: b } = this.ghost;
    this.placeGhost(this.ghost.k, x, y);
    if (this.ghost.x !== a || this.ghost.y !== b) this.changed();
  }
  cancel() {
    this.ghost = null;
    this.picked = null;
    this.changed();
  }
  build() {
    const g = this.ghost;
    if (!g || !this.game.order(0, { do: 'build', k: g.k, x: g.x, y: g.y })) return;
    this.ghost = null;
    this.tip = null;
    this.save();
    this.teach();
    this.changed();
  }
  pick(x: number, y: number) {
    const hit = this.game.sides.flatMap((s) => s.buildings).find((b) => x >= b.x && x < b.x + b.w && y >= b.y && y < b.y + b.h);
    this.picked = hit?.id ?? null;
    this.changed();
  }
  upgrade() {
    if (this.picked !== null && this.game.order(0, { do: 'upgrade', id: this.picked })) {
      this.save();
      this.changed();
    }
  }

  // ---- hints: each once, one idea, when it first matters ----

  get hints() {
    return storage.get<boolean>('hints', true);
  }
  setHints(on: boolean) {
    storage.set('hints', on);
    if (!on) this.tip = null;
    this.changed();
  }
  /** A tap on the hint about the city also opens the city: the hint can lie right over it. */
  closeTip() {
    if (this.tipAbout === 'city' && !this.ghost) this.picked = this.me.buildings.find((b) => b.k === 'city')?.id ?? null;
    this.tip = null;
    this.changed();
  }
  private teach() {
    const { turn } = this.game.state;
    if (this.tip && turn > this.tipUntil) this.tip = null;
    if (this.tip || !this.hints) return;
    const say = (id: TipId, text: string) => {
      this.tip = text;
      this.tipAbout = id;
      this.tipUntil = turn + 16;
      this.tipsSeen.add(id);
      storage.set('tips', [...this.tipsSeen]);
    };
    const mine = this.me.buildings;
    if (this.waiting) {
      if (!this.tipsSeen.has('build')) say('build', tx('把下面的兵营拖进沙地，再点“建造”。', 'Drag a barracks from below onto the sand, then tap Build.'));
      return;
    }
    if (!this.tipsSeen.has('market') && mine.some((b) => trainable(b.k)) && turn > 6) {
      say('market', tx('兵会自己出战。有余钱就造市场，收入更多。', 'Soldiers fight on their own. Spare coins? A market earns more.'));
      return;
    }
    if (!this.tipsSeen.has('counter') && turn > 40) {
      const foe = this.game.sides[1].buildings.map((b) => trainable(b.k)).filter((k) => k !== undefined);
      for (const k of foe) {
        const answer = CIVS[this.me.civ].builds.map(trainable).find((m) => m && unit(m).vs?.[unit(k).tag]);
        if (!answer) continue;
        say('counter', tx(`对手在出${unit(k).name}，用${unit(answer).name}克制它。`, `The enemy trains: ${unit(k).name}. Your counter: ${unit(answer).name}.`));
        return;
      }
    }
    if (!this.tipsSeen.has('full') && this.full) {
      say('full', tx('兵满了，再造兵营没用。升级兵营，让新兵更强。', 'Your army is full. Upgrade barracks to get stronger soldiers.'));
      return;
    }
    const city = mine.find((b) => b.k === 'city');
    if (!this.tipsSeen.has('city') && city?.lv === 1 && this.me.gold >= upgradeCost(city)! && this.game.sides[1].units.filter((u) => u.x < ZONE + 20).length > 5) {
      say('city', tx('敌军压过来了。点主城升级，打得更远更勤。', 'They are closing in. Tap your city to upgrade its defence.'));
      return;
    }
    if (!this.tipsSeen.has('upgrade') && turn > 80 && mine.some((b) => trainable(b.k) && (upgradeCost(b) ?? Infinity) <= this.me.gold)) {
      say('upgrade', tx('点自己的建筑可以升级，出兵更快，新兵更强。', 'Tap your own building to upgrade it: faster and stronger soldiers.'));
    }
  }
}

