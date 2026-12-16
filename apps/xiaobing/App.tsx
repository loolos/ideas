import { useEffect, useState, useSyncExternalStore, type CSSProperties } from 'react';
import { createStorage } from '../../shared/storage';
import { AppShell, Button } from '../../shared/ui';
import { Game, H, NEW_HERO, ROLES, TERRAIN_NAME, W, key, xpNeeded, type Hero, type Snapshot, type Terrain, type Unit } from './engine';
import { UnitArt } from './Sprite';
import { EFFECTS, ICONS, SCENES, TILES } from './sprites';
import { STAGES } from './stages';
import './xiaobing.css';

const storage = createStorage('xiaobing');

interface Save {
  stage: number;
  hero: Hero;
}

/** Stage indexes in saves from before the archer and cavalry stages were added. */
const OLD_STAGE = [0, 1, 3, 5, 7, 8];

function loadSave(): Save | null {
  const s = storage.get<Save | null>('save2', null);
  if (s) return s;
  const old = storage.get<Save | null>('save', null);
  return old ? { ...old, stage: OLD_STAGE[old.stage] ?? 0 } : null;
}

export function App() {
  const [save, setSave] = useState<Save | null>(loadSave);
  const [game, setGame] = useState<Game | null>(null);
  const [briefing, setBriefing] = useState(false);

  const switchTo = (next: Game | null) => {
    game?.dispose();
    setGame(next);
  };

  /** Start a stage; the story screen comes first unless it is a retry. */
  const start = (stage: number, hero: Hero, brief = true) => {
    const s = { stage, hero };
    storage.set('save2', s);
    setSave(s);
    setBriefing(brief);
    switchTo(new Game(stage, hero));
  };

  return (
    <AppShell
      title="小兵传"
      actions={
        game && (
          <Button variant="ghost" className="xb-top-btn" onClick={() => switchTo(null)}>
            菜单
          </Button>
        )
      }
    >
      {game && briefing ? (
        <Story stage={game.stage} onGo={() => setBriefing(false)} />
      ) : game ? (
        <Battle
          game={game}
          onRetry={() => save && start(save.stage, save.hero, false)}
          onNext={(hero) => start(game.stage + 1, hero)}
          onMenu={() => switchTo(null)}
        />
      ) : (
        <Menu save={save} onNew={() => start(0, NEW_HERO)} onContinue={() => save && start(save.stage, save.hero)} />
      )}
    </AppShell>
  );
}

function Story({ stage, onGo }: { stage: number; onGo: () => void }) {
  const st = STAGES[stage];
  return (
    <article className="xb-story">
      {SCENES[stage] && <img className="xb-story__scene" src={SCENES[stage]} alt="" />}
      <p className="xb-story__when">
        {st.year} · {st.event}
      </p>
      <h2 className="xb-story__title">
        第 {stage + 1} 关 · {st.name}
      </h2>
      {st.story.map((line) => (
        <p key={line}>{line}</p>
      ))}
      <p className="xb-story__role">
        <span className={`xb-role xb-role--${st.role}`}>{ROLES[st.role].name}</span>
        {ROLES[st.role].help}
      </p>
      <Button variant="primary" className="xb-story__go" onClick={onGo}>
        出战
      </Button>
    </article>
  );
}

function Menu({ save, onNew, onContinue }: { save: Save | null; onNew: () => void; onContinue: () => void }) {
  return (
    <div className="xb-menu">
      <div className="xb-menu__hero">
        <UnitArt kind="spear" side="blue" pose="idle" facing="down" weak={false} />
      </div>
      <p className="xb-lead">
        你叫阿牛，曹营里一名无名小兵。黄巾、董卓、吕布、官渡、乌桓、赤壁、潼关，三国的大事你都在场，可你碰上的全是小事。你当过步兵，也当过弓兵和骑兵。
      </p>
      <p className="xb-lead xb-lead--small">点格子移动，靠近敌人按「攻击」。你动一下，敌人动一下：每个敌人会移动或攻击一次。</p>
      <ul className="xb-rules">
        <li>每回合只能做一件事：移动（点亮着的格子，或用方向键走 1 格）、攻击，或者用兵种的本事：步兵防御、弓兵瞄准、骑兵冲锋。</li>
        <li>树林、山丘能减少受到的伤害，站在村庄每回合回血。</li>
        <li>打倒敌人得经验，升级后更强。共 {STAGES.length} 关。</li>
      </ul>
      <div className="xb-menu__row">
        {save && save.stage > 0 && (
          <Button variant="primary" onClick={onContinue}>
            继续第 {save.stage + 1} 关（Lv{save.hero.level}）
          </Button>
        )}
        <Button variant={save && save.stage > 0 ? 'default' : 'primary'} onClick={onNew}>
          {save && save.stage > 0 ? '从头开始' : '开始'}
        </Button>
      </div>
    </div>
  );
}

/** Direction pad: label, dx, dy, grid area (also the arrow's rotation). */
const PAD: Array<[string, number, number, 'up' | 'left' | 'right' | 'down']> = [
  ['上', 0, -1, 'up'],
  ['左', -1, 0, 'left'],
  ['右', 1, 0, 'right'],
  ['下', 0, 1, 'down'],
];

interface BattleProps {
  game: Game;
  onRetry: () => void;
  onNext: (hero: Hero) => void;
  onMenu: () => void;
}

function Battle({ game, onRetry, onNext, onMenu }: BattleProps) {
  const s = useSyncExternalStore(game.subscribe, game.getSnapshot);
  const me = s.units.find((u) => u.id === 'me')!;
  const busy = s.phase !== 'player';

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const dirs: Record<string, [number, number]> = {
        ArrowUp: [0, -1],
        ArrowDown: [0, 1],
        ArrowLeft: [-1, 0],
        ArrowRight: [1, 0],
      };
      if (dirs[e.key]) {
        e.preventDefault();
        game.step(...dirs[e.key]);
      } else if (e.key === 'a' || e.key === 'A' || e.key === ' ') {
        e.preventDefault();
        game.pressAttack();
      } else if (e.key === 'd' || e.key === 'D') {
        game.pressSpecial();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [game]);

  const stage = STAGES[s.stage];
  const last = s.stage === STAGES.length - 1;

  return (
    <div className="xb-play">
      <div className="xb-status">
        <div className="xb-status__stage">
          第 {s.stage + 1} 关 · {stage.name}
          <span className="xb-status__turn">回合 {s.turn}</span>
        </div>
        <div className="xb-status__hero">
          <span className={`xb-tag xb-role--${s.role}`}>
            {ROLES[s.role].name} Lv{s.hero.level}
          </span>
          <Bar value={me.hp} max={me.maxHp} tone="hp" label={`兵力 ${me.hp}/${me.maxHp}`} />
          <Bar value={s.hero.xp} max={xpNeeded(s.hero.level)} tone="xp" label="经验" />
          <span className="xb-stats">
            攻{me.atk} 防{me.def}
          </span>
        </div>
      </div>

      <Board s={s} onTap={(x, y) => game.tapCell(x, y)} />

      <p className={`xb-log${busy && s.phase === 'busy' ? ' xb-log--enemy' : ''}`} aria-live="polite">
        {s.phase === 'busy' ? <strong>敌军行动中… </strong> : null}
        {s.log}
      </p>

      <div className="xb-controls">
        <div className="xb-pad" role="group" aria-label="方向">
          {PAD.map(([label, dx, dy, area]) => (
            <button
              key={area}
              type="button"
              className={`xb-pad__btn xb-pad__btn--${area}`}
              aria-label={label}
              disabled={busy}
              onClick={() => game.step(dx, dy)}
            >
              <svg viewBox="0 0 20 20" aria-hidden="true">
                <path d="M10 4 L16 13 H4 Z" />
              </svg>
            </button>
          ))}
        </div>
        <Button
          className={`xb-ctl xb-ctl--guard${s.mode === 'charge' || s.aim ? ' is-active' : ''}`}
          onClick={() => game.pressSpecial()}
          disabled={busy}
        >
          {ROLES[s.role].special}
        </Button>
        <Button
          variant="primary"
          className={`xb-ctl xb-ctl--attack${s.mode === 'target' ? ' is-active' : ''}`}
          onClick={() => game.pressAttack()}
          disabled={busy}
        >
          攻击
        </Button>
      </div>

      {(s.phase === 'won' || s.phase === 'lost') && (
        <div className="xb-overlay" role="dialog" aria-label={s.phase === 'won' ? '胜利' : '失败'}>
          <div className="xb-result">
            <div className="xb-result__art">
              <UnitArt kind="spear" side="blue" pose={s.phase === 'won' ? 'cheer' : 'dead'} facing="down" weak={false} />
            </div>
            {s.phase === 'won' ? (
              <>
                <h2>{last ? '全剧终' : '胜利！'}</h2>
                <div className="xb-result__story">
                  {stage.ending.map((line) => (
                    <p key={line}>{line}</p>
                  ))}
                </div>
                <p className="xb-result__note">{last ? `阿牛最终等级 Lv${s.hero.level}。` : '兵力回满，经验保留。'}</p>
                {last ? (
                  <Button variant="primary" onClick={onMenu}>
                    回到菜单
                  </Button>
                ) : (
                  <Button variant="primary" onClick={() => onNext(game.heroAfter())}>
                    下一关：{STAGES[s.stage + 1].name}
                  </Button>
                )}
              </>
            ) : (
              <>
                <h2>战败</h2>
                <p>阿牛倒下了。还好这只是他做的一个噩梦。胜败乃兵家常事，换个打法再来。</p>
                <Button variant="primary" onClick={onRetry}>
                  重打这一关
                </Button>
                <Button onClick={onMenu}>菜单</Button>
              </>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

function Bar({ value, max, tone, label }: { value: number; max: number; tone: 'hp' | 'xp'; label: string }) {
  return (
    <span className={`xb-bar xb-bar--${tone}`} title={label}>
      <span className="xb-bar__fill" style={{ width: `${Math.max(0, Math.min(100, (value / max) * 100))}%` }} />
      {tone === 'hp' && <span className="xb-bar__text">{label}</span>}
    </span>
  );
}

function Board({ s, onTap }: { s: Snapshot; onTap: (x: number, y: number) => void }) {
  const reach = new Set(s.reach);
  const targets = new Set(s.targets);
  const cells = [];
  for (let y = 0; y < H; y++) {
    for (let x = 0; x < W; x++) {
      const t = s.map[y][x];
      const u = s.units.find((v) => v.hp > 0 && v.x === x && v.y === y);
      const trig = s.triggers.find((g) => g.x === x && g.y === y);
      const label = `${TERRAIN_NAME[t]}${trig ? `，${trig.name}` : ''}${u ? `，${u.id === 'me' ? '你' : u.name}` : ''}${reach.has(key(x, y)) ? '，可移动' : ''}`;
      cells.push(
        <button
          key={key(x, y)}
          type="button"
          className={`xb-cell${reach.has(key(x, y)) ? ' is-reach' : ''}${u && targets.has(u.id) ? ' is-target' : ''}`}
          aria-label={label}
          onClick={() => onTap(x, y)}
        />,
      );
    }
  }
  return (
    <div className="xb-board">
      <Terrain map={s.map} />
      <div className="xb-cells">{cells}</div>
      <div className="xb-units">
        {s.triggers.flatMap((t) =>
          t.area.map(([x, y]) => <span key={`a${t.x},${t.y}-${x},${y}`} className={`xb-area xb-area--${t.kind}`} style={cellStyle(x, y)} />),
        )}
        {s.triggers.map((t) => (
          <span key={`t${t.x},${t.y}`} className="xb-trigger" style={cellStyle(t.x, t.y)} title={t.name}>
            <img src={ICONS[t.icon]} alt="" />
          </span>
        ))}
        {s.units.map((u) => (
          <UnitView key={u.id} u={u} />
        ))}
        {s.shots.map((sh) => (
          <span
            key={sh.id}
            className="xb-shot"
            style={
              {
                ...cellStyle(sh.x1, sh.y1),
                '--sx': sh.x2 - sh.x1,
                '--sy': sh.y2 - sh.y1,
                '--angle': `${Math.atan2(sh.y2 - sh.y1, sh.x2 - sh.x1)}rad`,
              } as CSSProperties
            }
          >
            <svg viewBox="0 0 40 8" aria-hidden="true">
              <line x1="4" y1="4" x2="32" y2="4" stroke="#5a3a1c" strokeWidth="2" />
              <path d="M32 1 L39 4 L32 7 Z" fill="#d9dee4" />
              <path d="M4 4 L0 1 M4 4 L0 7" stroke="#e8e2d0" strokeWidth="1.5" />
            </svg>
          </span>
        ))}
        {s.effects.flatMap((e) =>
          e.cells.map((c) => (
            <span
              key={`${e.id}-${c.x},${c.y}`}
              className="xb-effect"
              style={
                {
                  ...cellStyle(c.x, c.y),
                  backgroundImage: `url(${EFFECTS[e.kind].src})`,
                  backgroundSize: `${EFFECTS[e.kind].frames * 100}% 100%`,
                  '--frames': EFFECTS[e.kind].frames - 1,
                } as CSSProperties
              }
            />
          )),
        )}
        {s.fx.map((f) => (
          <span key={f.id} className={`xb-fx xb-fx--${f.tone}`} style={cellStyle(f.x, f.y)}>
            {f.text}
          </span>
        ))}
      </div>
    </div>
  );
}

function cellStyle(x: number, y: number): CSSProperties {
  return { left: `${(x / W) * 100}%`, top: `${(y / H) * 100}%`, width: `${100 / W}%`, height: `${100 / H}%` };
}

function UnitView({ u }: { u: Unit }) {
  if (u.hp <= 0 && u.pose !== 'dead') return null;
  const weak = u.hp > 0 && u.hp / u.maxHp < 0.3;
  const style = { ...cellStyle(u.x, u.y), '--dx': u.lunge.dx, '--dy': u.lunge.dy } as CSSProperties;
  return (
    <div className={`xb-unit xb-unit--${u.side} is-${u.pose}${weak ? ' is-weak' : ''}`} style={style}>
      <div className="xb-unit__hp">
        <span style={{ width: `${(u.hp / u.maxHp) * 100}%` }} />
      </div>
      <div className="xb-unit__body">
        <UnitArt kind={u.kind} side={u.side} pose={u.pose} facing={u.facing} weak={weak} />
      </div>
    </div>
  );
}

const TERRAIN_FILL: Record<Terrain, string> = {
  plain: '#a9c46c',
  forest: '#86aa52',
  hill: '#b7a26a',
  rock: '#8d8a83',
  water: '#4f8fc4',
  bridge: '#4f8fc4',
  village: '#b9c97c',
};

/** The battlefield drawn as one SVG, 10 units per cell. */
function Terrain({ map }: { map: Terrain[][] }) {
  const parts = [];
  for (let y = 0; y < H; y++) {
    for (let x = 0; x < W; x++) {
      const t = map[y][x];
      const ox = x * 10;
      const oy = y * 10;
      const k = key(x, y);
      const tiles = TILES[t];
      if (tiles?.length) {
        parts.push(
          <image
            key={`i${k}`}
            href={tiles[(x * 7 + y * 3) % tiles.length]}
            x={ox}
            y={oy}
            width="10.05"
            height="10.05"
            preserveAspectRatio="none"
          />,
        );
        continue;
      }
      parts.push(<rect key={`b${k}`} x={ox} y={oy} width="10" height="10" fill={TERRAIN_FILL[t]} opacity={(x + y) % 2 ? 1 : 0.93} />);
      if (t === 'plain' && (x * 7 + y * 3) % 4 === 0) {
        parts.push(<path key={`g${k}`} d={`M${ox + 3} ${oy + 7} l0.6 -1.4 M${ox + 3.8} ${oy + 7} l0.2 -1.6 M${ox + 6.5} ${oy + 4} l0.5 -1.3`} stroke="#7d9a45" strokeWidth="0.35" />);
      }
      if (t === 'forest') {
        parts.push(
          <g key={`f${k}`}>
            <rect x={ox + 2.6} y={oy + 5.5} width="0.9" height="2.5" fill="#5a3a1c" />
            <circle cx={ox + 3} cy={oy + 4.4} r="2.4" fill="#3f7a35" />
            <rect x={ox + 6.6} y={oy + 6.5} width="0.9" height="2.5" fill="#5a3a1c" />
            <circle cx={ox + 7} cy={oy + 5.4} r="2.3" fill="#4b8a3b" />
          </g>,
        );
      }
      if (t === 'hill') {
        parts.push(<path key={`h${k}`} d={`M${ox + 0.8} ${oy + 8.5} Q${ox + 5} ${oy + 1.5} ${ox + 9.2} ${oy + 8.5} Z`} fill="#9c8650" />);
      }
      if (t === 'rock') {
        parts.push(
          <g key={`r${k}`}>
            <path d={`M${ox + 0.5} ${oy + 9.5} L${ox + 4} ${oy + 1.5} L${ox + 6} ${oy + 5} L${ox + 7.3} ${oy + 3} L${ox + 9.5} ${oy + 9.5} Z`} fill="#6b6863" />
            <path d={`M${ox + 4} ${oy + 1.5} L${ox + 5} ${oy + 3.8} L${ox + 3.4} ${oy + 3.2} Z`} fill="#e9e6e0" />
          </g>,
        );
      }
      if (t === 'water' || t === 'bridge') {
        parts.push(<path key={`w${k}`} d={`M${ox + 1} ${oy + 3} q1.5 -1 3 0 t3 0 M${ox + 3} ${oy + 7} q1.5 -1 3 0 t3 0`} stroke="#9cc6ea" strokeWidth="0.45" fill="none" />);
      }
      if (t === 'bridge') {
        parts.push(
          <g key={`br${k}`}>
            <rect x={ox + 1.5} y={oy} width="7" height="10" fill="#a0723f" />
            {[1.5, 3.5, 5.5, 7.5, 9.5].map((d) => (
              <line key={d} x1={ox + 1.5} x2={ox + 8.5} y1={oy + d} y2={oy + d} stroke="#6e4a22" strokeWidth="0.3" />
            ))}
          </g>,
        );
      }
      if (t === 'village') {
        parts.push(
          <g key={`v${k}`}>
            <rect x={ox + 2.5} y={oy + 4.5} width="5" height="3.8" fill="#e9dcc0" />
            <path d={`M${ox + 1.5} ${oy + 4.8} L${ox + 5} ${oy + 2} L${ox + 8.5} ${oy + 4.8} Z`} fill="#8b3a2a" />
            <rect x={ox + 4.4} y={oy + 6} width="1.3" height="2.3" fill="#5a3a1c" />
          </g>,
        );
      }
    }
  }
  return (
    <svg className="xb-terrain" viewBox={`0 0 ${W * 10} ${H * 10}`} preserveAspectRatio="none" aria-hidden="true">
      {parts}
    </svg>
  );
}
