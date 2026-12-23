import { useEffect, useMemo, useState, useSyncExternalStore, type CSSProperties } from 'react';
import { makeT, useLang, type Lang } from '../../shared/i18n';
import { createStorage, usePersistentState } from '../../shared/storage';
import { AppShell, Button } from '../../shared/ui';
import {
  Game,
  H,
  NEW_HERO,
  ROLE_TEXT,
  SKILL_TEXT,
  TERRAIN_NAME,
  W,
  key,
  skillChoices,
  xpNeeded,
  type Hero,
  type SkillId,
  type Snapshot,
  type Terrain,
  type Unit,
} from './engine';
import { UnitArt } from './Sprite';
import { EFFECTS, ICONS, SCENES, TILES } from './sprites';
import { setMuted, unlockSound } from './sounds';
import { stagesFor } from './stages-en';
import './xiaobing.css';

const storage = createStorage('xiaobing');

const strings = {
  title: { zh: '小兵传', en: 'Footsoldier' },
  menu: { zh: '菜单', en: 'Menu' },
  switchLang: { zh: 'EN', en: '中文' },
  soundOn: { zh: '声音：开', en: 'Sound: on' },
  soundOff: { zh: '声音：关', en: 'Sound: off' },
  stageNo: { zh: '第 {n} 关', en: 'Battle {n}' },
  go: { zh: '出战', en: 'To battle' },
  lead: {
    zh: '你叫阿牛，曹营里一名无名小兵。黄巾、董卓、吕布、官渡、乌桓、赤壁、潼关，三国的大事你都在场，可你碰上的全是小事。你当过步兵，也当过弓兵和骑兵。',
    en: 'You are Ah Niu, a nameless soldier in Cao Cao’s army. The Yellow Turbans, Dong Zhuo, Lü Bu, Guandu, the Wuhuan, Red Cliffs, Tong Pass: you were there for every big event of the Three Kingdoms, but only ever ran into the small things. You served as a spearman, an archer and a rider.',
  },
  hook: {
    zh: '你是曹营小兵阿牛。每回合做一件事：移动、攻击或用本事，然后轮到敌人。',
    en: 'You are Ah Niu, a footsoldier. Do one thing per turn (move, attack or use a skill), then the enemies act.',
  },
  storyAndRules: { zh: '故事与玩法', en: 'Story and rules' },
  leadSmall: {
    zh: '点格子移动，靠近敌人按「攻击」。你动一下，敌人动一下：每个敌人会移动或攻击一次。',
    en: 'Tap a cell to move and press Attack next to an enemy. You act once, then every enemy moves or attacks once.',
  },
  rule1: {
    zh: '每回合只能做一件事：移动（点亮着的格子，或用方向键走 1 格）、攻击，或者用兵种的本事：步兵防御、弓兵瞄准、骑兵冲锋。',
    en: 'One action per turn: move (tap a lit cell, or step 1 cell with the arrows), attack, or use your role’s skill: Guard as spearman, Aim as archer, Charge as rider.',
  },
  rule2: {
    zh: '树林、山丘能减少受到的伤害，站在村庄每回合回血。',
    en: 'Forest and hills cut the damage you take; standing in a village heals you each turn.',
  },
  rule3: {
    zh: '打倒敌人得经验，升级后更强。共 {n} 关。',
    en: 'Defeating enemies earns experience, and levelling up makes you stronger. {n} battles.',
  },
  continue: { zh: '继续第 {n} 关（Lv{lv}）', en: 'Continue battle {n} (Lv{lv})' },
  restart: { zh: '从头开始', en: 'Start over' },
  start: { zh: '开始', en: 'Start' },
  up: { zh: '上', en: 'Up' },
  left: { zh: '左', en: 'Left' },
  right: { zh: '右', en: 'Right' },
  down: { zh: '下', en: 'Down' },
  dpad: { zh: '方向', en: 'Direction' },
  turn: { zh: '回合 {n}', en: 'Turn {n}' },
  strength: { zh: '兵力 {a}/{b}', en: 'HP {a}/{b}' },
  xp: { zh: '经验', en: 'XP' },
  stats: { zh: '攻{a} 防{d}', en: 'Atk {a} Def {d}' },
  enemyTurn: { zh: '敌军行动中… ', en: 'Enemies acting… ' },
  attack: { zh: '攻击', en: 'Attack' },
  victory: { zh: '胜利', en: 'Victory' },
  defeat: { zh: '失败', en: 'Defeat' },
  theEnd: { zh: '全剧终', en: 'The End' },
  won: { zh: '胜利！', en: 'Victory!' },
  finalLevel: { zh: '阿牛最终等级 Lv{lv}。', en: 'Ah Niu’s final level: Lv{lv}.' },
  healed: { zh: '兵力回满，经验保留。', en: 'Health restored, experience kept.' },
  backToMenu: { zh: '回到菜单', en: 'Back to menu' },
  next: { zh: '下一关：{name}', en: 'Next: {name}' },
  lostTitle: { zh: '战败', en: 'Defeated' },
  lostText: {
    zh: '阿牛倒下了。还好这只是他做的一个噩梦。胜败乃兵家常事，换个打法再来。',
    en: 'Ah Niu falls. Luckily it was only a nightmare. Victory and defeat are all part of war: try another approach.',
  },
  retry: { zh: '重打这一关', en: 'Retry this battle' },
  you: { zh: '你', en: 'you' },
  burning: { zh: '着火', en: 'on fire' },
  wind: { zh: '风', en: 'Wind' },
  skillsOwned: { zh: '你的本事：', en: 'Your skills: ' },
  pickTitle: { zh: '升级奖励：挑一样本事', en: 'Level-up reward: pick a skill' },
  pickLeft: { zh: '还能再挑 {n} 样', en: '{n} more to pick' },
  canMove: { zh: '可移动', en: 'can move' },
};

type Key = keyof typeof strings;
type T = (key: Key, vars?: Record<string, string | number>) => string;

function useT(lang: Lang): T {
  const t = makeT(strings, lang);
  return (key, vars) => t(key).replace(/\{(\w+)\}/g, (_, k: string) => String(vars?.[k] ?? ''));
}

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
  const [lang, setLang] = useLang();
  const t = useT(lang);
  const [sound, setSound] = usePersistentState<boolean>(storage, 'sound', true);

  useEffect(() => setMuted(!sound), [sound]);
  // Audio may only start after a tap, so the first tap anywhere switches it on.
  useEffect(() => {
    window.addEventListener('pointerdown', unlockSound);
    window.addEventListener('keydown', unlockSound);
    return () => {
      window.removeEventListener('pointerdown', unlockSound);
      window.removeEventListener('keydown', unlockSound);
    };
  }, []);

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
    switchTo(new Game(stage, hero, lang));
  };

  return (
    <AppShell
      title={t('title')}
      actions={
        <>
          <Button
            variant="ghost"
            className="xb-top-btn"
            onClick={() => setSound(!sound)}
            aria-label={sound ? t('soundOn') : t('soundOff')}
            aria-pressed={sound}
            title={sound ? t('soundOn') : t('soundOff')}
          >
            <span aria-hidden="true">{sound ? '🔊' : '🔇'}</span>
          </Button>
          {game ? (
            <Button variant="ghost" className="xb-top-btn" onClick={() => switchTo(null)}>
              {t('menu')}
            </Button>
          ) : (
            <Button variant="ghost" className="xb-top-btn" onClick={() => setLang(lang === 'zh' ? 'en' : 'zh')} aria-label="language">
              {t('switchLang')}
            </Button>
          )}
        </>
      }
    >
      {game && briefing ? (
        <Story stage={game.stage} skills={save?.hero.skills ?? []} lang={lang} t={t} onGo={() => setBriefing(false)} />
      ) : game ? (
        <Battle
          game={game}
          lang={lang}
          t={t}
          onRetry={() => save && start(save.stage, save.hero, false)}
          onNext={(hero) => start(game.stage + 1, hero)}
          onMenu={() => switchTo(null)}
        />
      ) : (
        <Menu t={t} save={save} onNew={() => start(0, NEW_HERO)} onContinue={() => save && start(save.stage, save.hero)} />
      )}
    </AppShell>
  );
}

function Story({ stage, skills, lang, t, onGo }: { stage: number; skills: SkillId[]; lang: Lang; t: T; onGo: () => void }) {
  const st = stagesFor(lang)[stage];
  const role = ROLE_TEXT[lang][st.role];
  return (
    <article className="xb-story">
      {SCENES[stage] && <img className="xb-story__scene" src={SCENES[stage]} alt="" />}
      <p className="xb-story__when">
        {st.year} · {st.event}
      </p>
      <h2 className="xb-story__title">
        {t('stageNo', { n: stage + 1 })} · {st.name}
      </h2>
      {st.story.map((line) => (
        <p key={line}>{line}</p>
      ))}
      <p className="xb-story__role">
        <span className={`xb-role xb-role--${st.role}`}>{role.name}</span>
        {role.help}
      </p>
      {skills.length > 0 && (
        <p className="xb-story__skills">
          {t('skillsOwned')}
          {skills.map((k) => SKILL_TEXT[lang][k].name).join(lang === 'zh' ? '、' : ', ')}
        </p>
      )}
      <Button variant="primary" className="xb-story__go" onClick={onGo}>
        {t('go')}
      </Button>
    </article>
  );
}

function Menu({ t, save, onNew, onContinue }: { t: T; save: Save | null; onNew: () => void; onContinue: () => void }) {
  return (
    <div className="xb-menu">
      <div className="xb-menu__hero">
        <UnitArt kind="spear" side="blue" pose="idle" facing="down" weak={false} />
      </div>
      <p className="xb-lead">{t('hook')}</p>
      <div className="xb-menu__row">
        {save && save.stage > 0 && (
          <Button variant="primary" onClick={onContinue}>
            {t('continue', { n: save.stage + 1, lv: save.hero.level })}
          </Button>
        )}
        <Button variant={save && save.stage > 0 ? 'default' : 'primary'} onClick={onNew}>
          {save && save.stage > 0 ? t('restart') : t('start')}
        </Button>
      </div>
      <details className="xb-about">
        <summary>{t('storyAndRules')}</summary>
        <p className="xb-lead">{t('lead')}</p>
        <p className="xb-lead xb-lead--small">{t('leadSmall')}</p>
        <ul className="xb-rules">
          <li>{t('rule1')}</li>
          <li>{t('rule2')}</li>
          <li>{t('rule3', { n: stagesFor('zh').length })}</li>
        </ul>
      </details>
    </div>
  );
}

/** Direction pad: label, dx, dy, grid area (also the arrow's rotation). */
const PAD: Array<[Key, number, number, 'up' | 'left' | 'right' | 'down']> = [
  ['up', 0, -1, 'up'],
  ['left', -1, 0, 'left'],
  ['right', 1, 0, 'right'],
  ['down', 0, 1, 'down'],
];

interface BattleProps {
  game: Game;
  lang: Lang;
  t: T;
  onRetry: () => void;
  onNext: (hero: Hero) => void;
  onMenu: () => void;
}

function Battle({ game, lang, t, onRetry, onNext, onMenu }: BattleProps) {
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

  const stages = stagesFor(lang);
  const stage = stages[s.stage];
  const last = s.stage === stages.length - 1;
  const role = ROLE_TEXT[lang][s.role];
  // The hero to carry on with, once the battle is won; skill picks change it.
  const [picked, setAfter] = useState<Hero | null>(null);
  const after = picked ?? (s.phase === 'won' ? s.hero : null);

  return (
    <div className="xb-play">
      <div className="xb-status">
        <div className="xb-status__stage">
          {t('stageNo', { n: s.stage + 1 })} · {stage.name}
          <span className="xb-status__turn">
            {s.wind && (
              <span className="xb-wind" title={t('wind')}>
                <span className={`xb-wind__arrow xb-wind__arrow--${s.wind}`} aria-hidden="true">
                  ↑
                </span>
                {t('wind')}
              </span>
            )}
            {t('turn', { n: s.turn })}
          </span>
        </div>
        <div className="xb-status__hero">
          <span className={`xb-tag xb-role--${s.role}`}>
            {role.name} Lv{s.hero.level}
          </span>
          <Bar value={me.hp} max={me.maxHp} tone="hp" label={t('strength', { a: me.hp, b: me.maxHp })} />
          <Bar value={s.hero.xp} max={xpNeeded(s.hero.level)} tone="xp" label={t('xp')} />
          <span className="xb-stats">
            {t('stats', { a: me.atk, d: me.def })}
          </span>
        </div>
      </div>

      <Board s={s} lang={lang} t={t} onTap={(x, y) => game.tapCell(x, y)} />

      <p className={`xb-log${busy && s.phase === 'busy' ? ' xb-log--enemy' : ''}`} aria-live="polite">
        {s.phase === 'busy' ? <strong>{t('enemyTurn')}</strong> : null}
        {s.log}
      </p>

      <div className="xb-controls">
        <div className="xb-pad" role="group" aria-label={t('dpad')}>
          {PAD.map(([label, dx, dy, area]) => (
            <button
              key={area}
              type="button"
              className={`xb-pad__btn xb-pad__btn--${area}`}
              aria-label={t(label)}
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
          {role.special}
        </Button>
        <Button
          variant="primary"
          className={`xb-ctl xb-ctl--attack${s.mode === 'target' ? ' is-active' : ''}`}
          onClick={() => game.pressAttack()}
          disabled={busy}
        >
          {t('attack')}
        </Button>
      </div>

      {(s.phase === 'won' || s.phase === 'lost') && (
        <div className="xb-overlay" role="dialog" aria-label={s.phase === 'won' ? t('victory') : t('defeat')}>
          <div className="xb-result">
            <div className="xb-result__art">
              <UnitArt kind="spear" side="blue" pose={s.phase === 'won' ? 'cheer' : 'dead'} facing="down" weak={false} />
            </div>
            {s.phase === 'won' ? (
              <>
                <h2>{last ? t('theEnd') : t('won')}</h2>
                <div className="xb-result__story">
                  {stage.ending.map((line) => (
                    <p key={line}>{line}</p>
                  ))}
                </div>
                <p className="xb-result__note">{last ? t('finalLevel', { lv: s.hero.level }) : t('healed')}</p>
                {!last && after && (after.picks ?? 0) > 0 && s.stage >= SKILLS_FROM ? (
                  <SkillPick hero={after} lang={lang} t={t} onPick={setAfter} />
                ) : last ? (
                  <Button variant="primary" onClick={onMenu}>
                    {t('backToMenu')}
                  </Button>
                ) : (
                  <Button variant="primary" onClick={() => onNext(after ?? game.heroAfter())}>
                    {t('next', { name: stages[s.stage + 1].name })}
                  </Button>
                )}
              </>
            ) : (
              <>
                <h2>{t('lostTitle')}</h2>
                <p>{t('lostText')}</p>
                <Button variant="primary" onClick={onRetry}>
                  {t('retry')}
                </Button>
                <Button onClick={onMenu}>{t('menu')}</Button>
              </>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

/** Skill picks start after this stage index, so the first battles stay simple. */
const SKILLS_FROM = 2;

function SkillPick({ hero, lang, t, onPick }: { hero: Hero; lang: Lang; t: T; onPick: (h: Hero) => void }) {
  const owned = hero.skills ?? [];
  // Keyed on the skill list, so re-renders don't reshuffle the offer.
  const ownedKey = owned.join(',');
  const choices = useMemo(() => skillChoices(ownedKey ? (ownedKey.split(',') as SkillId[]) : []), [ownedKey]);
  if (choices.length === 0) return null;
  const left = (hero.picks ?? 0) - 1;
  return (
    <div className="xb-pick">
      <h3 className="xb-pick__title">{t('pickTitle')}</h3>
      {choices.map((k) => (
        <button
          key={k}
          type="button"
          className="xb-pick__btn"
          onClick={() => {
            const skills = [...owned, k];
            onPick({ ...hero, skills, picks: skills.length >= SKILL_COUNT ? 0 : left });
          }}
        >
          <strong>{SKILL_TEXT[lang][k].name}</strong>
          <span>{SKILL_TEXT[lang][k].help}</span>
        </button>
      ))}
      {left > 0 && <p className="xb-pick__left">{t('pickLeft', { n: left })}</p>}
    </div>
  );
}

const SKILL_COUNT = Object.keys(SKILL_TEXT.en).length;

function Bar({ value, max, tone, label }: { value: number; max: number; tone: 'hp' | 'xp'; label: string }) {
  return (
    <span className={`xb-bar xb-bar--${tone}`} title={label}>
      <span className="xb-bar__fill" style={{ width: `${Math.max(0, Math.min(100, (value / max) * 100))}%` }} />
      {tone === 'hp' && <span className="xb-bar__text">{label}</span>}
    </span>
  );
}

function Board({ s, lang, t, onTap }: { s: Snapshot; lang: Lang; t: T; onTap: (x: number, y: number) => void }) {
  const sep = lang === 'zh' ? '，' : ', ';
  const reach = new Set(s.reach);
  const targets = new Set(s.targets);
  const burning = new Set(s.burning);
  const cells = [];
  for (let y = 0; y < H; y++) {
    for (let x = 0; x < W; x++) {
      const tile = s.map[y][x];
      const u = s.units.find((v) => v.hp > 0 && v.x === x && v.y === y);
      const trig = s.triggers.find((g) => g.x === x && g.y === y);
      const fire = burning.has(key(x, y));
      const label = `${TERRAIN_NAME[lang][tile]}${fire ? sep + t('burning') : ''}${trig ? sep + trig.name : ''}${u ? sep + (u.id === 'me' ? t('you') : u.name) : ''}${reach.has(key(x, y)) ? sep + t('canMove') : ''}`;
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
        {s.burning.map((k) => {
          const [x, y] = k.split(',').map(Number);
          return (
            <span
              key={`fire${k}`}
              className="xb-effect xb-effect--loop"
              style={
                {
                  ...cellStyle(x, y),
                  backgroundImage: `url(${EFFECTS.fire.src})`,
                  backgroundSize: `${EFFECTS.fire.frames * 100}% 100%`,
                  '--frames': EFFECTS.fire.frames - 1,
                } as CSSProperties
              }
            />
          );
        })}
        {s.triggers.flatMap((g) =>
          g.area.map(([x, y]) => <span key={`a${g.x},${g.y}-${x},${y}`} className={`xb-area xb-area--${g.kind}`} style={cellStyle(x, y)} />),
        )}
        {s.triggers.map((g) => (
          <span key={`t${g.x},${g.y}`} className="xb-trigger" style={cellStyle(g.x, g.y)} title={g.name}>
            <img src={ICONS[g.icon]} alt="" />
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
  ford: '#7fb0d6',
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
      if (t === 'ford') {
        // Shallow water: the river tile, lightened, with stepping stones.
        const water = TILES.water;
        parts.push(
          <g key={`s${k}`}>
            {water?.length ? (
              <image href={water[0]} x={ox} y={oy} width="10.05" height="10.05" preserveAspectRatio="none" />
            ) : (
              <rect x={ox} y={oy} width="10" height="10" fill={TERRAIN_FILL.ford} />
            )}
            <rect x={ox} y={oy} width="10.05" height="10.05" fill="#d8c48e" opacity="0.4" />
            <ellipse cx={ox + 3} cy={oy + 3} rx="1.6" ry="1" fill="#9a958a" />
            <ellipse cx={ox + 6.5} cy={oy + 5.5} rx="1.5" ry="0.9" fill="#9a958a" />
            <ellipse cx={ox + 3.5} cy={oy + 8} rx="1.4" ry="0.9" fill="#9a958a" />
          </g>,
        );
        continue;
      }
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
