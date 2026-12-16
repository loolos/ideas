import { useMemo, useState, type KeyboardEvent } from 'react';
import { makeT, pick, useLang, type Lang, type Localized } from '../../shared/i18n';
import { createStorage, usePersistentState } from '../../shared/storage';
import { AppShell, Button } from '../../shared/ui';
import { Board, Thumb } from './Board';
import { H, W, apply, at, goalMet, goalText, materialsIn, type Note, type Tool, type World } from './engine';
import { LEVELS, SANDBOX, type Level } from './levels';
import { ALL_MATS, KIND_NAME, ROCKS, type Kind, type Mat } from './rocks';
import './rocklab.css';

const storage = createStorage('rock-lab');

const strings = {
  title: { en: 'Rock Lab', zh: '造岩工坊' },
  levels: { en: 'Levels', zh: '关卡' },
  atlas: { en: 'Rocks', zh: '岩石图鉴' },
  sandbox: { en: 'Sandbox', zh: '自由沙盒' },
  intro: {
    en: 'A cross-section of the Earth. Use volcanoes, water, weathering, life, plate movement and time to make the rocks and landscape each level asks for.',
    zh: '这是一块地层横截面。用火山、水流、风化、生物、板块挤压和拉伸，以及时间流逝，造出每关要求的地形和岩石。',
  },
  goals: { en: 'Goals', zh: '目标' },
  target: { en: 'One way it can look', zh: '参考样子' },
  undo: { en: 'Undo', zh: '撤销' },
  restart: { en: 'Restart', zh: '重来' },
  moves: { en: 'Moves', zh: '步数' },
  years: { en: 'Time', zh: '时间' },
  myr: { en: 'million years', zh: '百万年' },
  won: { en: 'Done!', zh: '完成！' },
  next: { en: 'Next level', zh: '下一关' },
  back: { en: 'All levels', zh: '关卡列表' },
  par: { en: 'Par', zh: '标准步数' },
  hintLook: {
    en: 'Tap a cell to see what rock it is. Pick a tool to change the ground.',
    zh: '点格子查看它是什么岩石；选一个工具再点格子来改变地层。',
  },
  hintTool: { en: 'Tap the tool again to put it down.', zh: '再点一次工具可取消选择。' },
  hintCol: { en: 'Tap a column.', zh: '点一列。' },
  hintVolcano: {
    en: 'Tap the surface to erupt, or a buried cell for an intrusion.',
    zh: '点地表让火山喷发，点地下的格子让岩浆侵入。',
  },
  seen: { en: 'seen', zh: '已见' },
  how: { en: 'In this game', zh: '游戏中' },
  locked: { en: 'Finish the level before to unlock.', zh: '完成上一关解锁。' },
  boardLabel: { en: 'Cross-section of the ground', zh: '地层横截面' },
  fossil: { en: 'Contains fossils.', zh: '含有化石。' },
  air: { en: 'Air', zh: '空气' },
  water: { en: 'Water', zh: '水' },
  waterAbout: {
    en: 'Water carries sediment and lets it settle into layers.',
    zh: '水会搬运沉积物，让它们一层层沉积下来。',
  },
} satisfies Record<string, Localized>;

const TOOLS: Record<Tool, { icon: string; name: Localized }> = {
  look: { icon: '🔍', name: { en: 'Look', zh: '查看' } },
  volcano: { icon: '🌋', name: { en: 'Volcano', zh: '火山' } },
  water: { icon: '💧', name: { en: 'Water', zh: '水流' } },
  weather: { icon: '🌬️', name: { en: 'Weather', zh: '风化' } },
  life: { icon: '🦴', name: { en: 'Life', zh: '生物' } },
  compress: { icon: '⏩⏪', name: { en: 'Squeeze', zh: '挤压' } },
  extend: { icon: '⏪⏩', name: { en: 'Stretch', zh: '延展' } },
  time: { icon: '⏳', name: { en: 'Time', zh: '时间' } },
};

type Screen = { kind: 'menu' } | { kind: 'atlas' } | { kind: 'play'; level: Level };

export function App() {
  const [lang, setLang] = useLang();
  const t = makeT(strings, lang);
  const [screen, setScreen] = useState<Screen>({ kind: 'menu' });
  const [stars, setStars] = usePersistentState<Record<string, number>>(storage, 'stars', {});
  const [seen, setSeen] = usePersistentState<Mat[]>(storage, 'seen', []);

  const remember = (w: World) => {
    const found = [...materialsIn(w)].filter((m) => !seen.includes(m));
    if (found.length) setSeen((s) => [...new Set([...s, ...found])]);
  };

  return (
    <AppShell
      title={t('title')}
      actions={
        <>
          {screen.kind !== 'menu' && (
            <Button variant="ghost" onClick={() => setScreen({ kind: 'menu' })}>
              {t('levels')}
            </Button>
          )}
          <Button variant="ghost" onClick={() => setLang(lang === 'zh' ? 'en' : 'zh')} aria-label="language">
            {lang === 'zh' ? 'EN' : '中文'}
          </Button>
        </>
      }
    >
      {screen.kind === 'menu' && (
        <Menu
          lang={lang}
          stars={stars}
          onPlay={(level) => setScreen({ kind: 'play', level })}
          onAtlas={() => setScreen({ kind: 'atlas' })}
        />
      )}
      {screen.kind === 'atlas' && <Atlas lang={lang} seen={seen} />}
      {screen.kind === 'play' && (
        <Play
          key={screen.level.id}
          lang={lang}
          level={screen.level}
          best={stars[screen.level.id] ?? 0}
          onSeen={remember}
          onWin={(n) => setStars((s) => ({ ...s, [screen.level.id]: Math.max(s[screen.level.id] ?? 0, n) }))}
          onNext={() => {
            const i = LEVELS.findIndex((l) => l.id === screen.level.id);
            setScreen(i >= 0 && i + 1 < LEVELS.length ? { kind: 'play', level: LEVELS[i + 1] } : { kind: 'menu' });
          }}
          onBack={() => setScreen({ kind: 'menu' })}
        />
      )}
    </AppShell>
  );
}

function Menu({
  lang,
  stars,
  onPlay,
  onAtlas,
}: {
  lang: Lang;
  stars: Record<string, number>;
  onPlay: (l: Level) => void;
  onAtlas: () => void;
}) {
  const t = makeT(strings, lang);
  return (
    <div className="rl-menu">
      <p className="rl-lead">{t('intro')}</p>
      <div className="rl-menu__row">
        <Button variant="primary" onClick={onAtlas}>
          📖 {t('atlas')}
        </Button>
        <Button onClick={() => onPlay(SANDBOX)}>🏝️ {t('sandbox')}</Button>
      </div>
      <ol className="rl-levels">
        {LEVELS.map((l, i) => {
          // A level already won stays open even if a new level was inserted before it.
          const open = i === 0 || (stars[LEVELS[i - 1].id] ?? 0) > 0 || (stars[l.id] ?? 0) > 0;
          const n = stars[l.id] ?? 0;
          return (
            <li key={l.id}>
              <button className="rl-level" disabled={!open} onClick={() => onPlay(l)} title={open ? undefined : t('locked')}>
                <span className="rl-level__num">{i + 1}</span>
                <span className="rl-level__name">{pick(l.title, lang)}</span>
                <span className="rl-level__stars" aria-label={`${n}/3`}>
                  {open ? '★'.repeat(n) + '☆'.repeat(3 - n) : '🔒'}
                </span>
              </button>
            </li>
          );
        })}
      </ol>
    </div>
  );
}

function RockName({ m, lang }: { m: Mat; lang: Lang }) {
  const n = ROCKS[m].name;
  return (
    <span className="rl-name">
      <span className="rl-swatch" style={{ background: ROCKS[m].color }} />
      <strong>{lang === 'zh' ? n.zh : n.en}</strong> <span className="rl-name__alt">{lang === 'zh' ? n.en : n.zh}</span>
    </span>
  );
}

function Atlas({ lang, seen }: { lang: Lang; seen: Mat[] }) {
  const t = makeT(strings, lang);
  const kinds: Kind[] = ['igneous', 'sedimentary', 'metamorphic', 'cave', 'loose', 'melt'];
  return (
    <div className="rl-atlas">
      <p className="rl-lead">
        {t('seen')} {seen.length} / {ALL_MATS.length}
      </p>
      {kinds.map((k) => (
        <section key={k}>
          <h2 className="rl-h2">
            {pick(KIND_NAME[k], lang)} <span className="rl-name__alt">{lang === 'zh' ? KIND_NAME[k].en : KIND_NAME[k].zh}</span>
          </h2>
          {ALL_MATS.filter((m) => ROCKS[m].kind === k).map((m) => (
            <article key={m} className={`rl-rock ${seen.includes(m) ? '' : 'rl-rock--new'}`}>
              <div className="rl-rock__head">
                <RockName m={m} lang={lang} />
                {seen.includes(m) && <span className="rl-rock__seen">✓</span>}
              </div>
              <p>{pick(ROCKS[m].about, lang)}</p>
              <p className="rl-rock__how">
                {t('how')}: {pick(ROCKS[m].recipe, lang)}
              </p>
            </article>
          ))}
        </section>
      ))}
    </div>
  );
}

function starsFor(moves: number, par: number) {
  if (moves <= par) return 3;
  if (moves <= par + 3) return 2;
  return 1;
}

function Play({
  lang,
  level,
  best,
  onSeen,
  onWin,
  onNext,
  onBack,
}: {
  lang: Lang;
  level: Level;
  best: number;
  onSeen: (w: World) => void;
  onWin: (stars: number) => void;
  onNext: () => void;
  onBack: () => void;
}) {
  const t = makeT(strings, lang);
  const [history, setHistory] = useState<World[]>(() => [level.start()]);
  const world = history[history.length - 1];
  // No tool selected means tapping a cell shows what it is.
  const [tool, setTool] = useState<Tool | null>(null);
  const [notes, setNotes] = useState<Note[]>([]);
  const [looked, setLooked] = useState<[number, number] | null>(null);
  const [cursor, setCursor] = useState<[number, number]>([0, Math.floor(W / 2)]);
  const [result, setResult] = useState<number | null>(null);

  const target = useMemo(() => {
    let w = level.start();
    for (const [tl, r = 0, c = 0] of level.solution) w = apply(w, tl, r, c).world;
    return w;
  }, [level]);

  const par = level.solution.length;
  const moves = history.length - 1;

  const act = (tl: Tool, row: number, col: number) => {
    // After the level is won the board stays readable: any tap shows the rock.
    if (tl === 'look' || result !== null) {
      if (tl === 'time') return;
      setLooked([row, col]);
      return;
    }
    const r = apply(world, tl, row, col);
    setNotes(r.notes);
    setLooked(null);
    if (!r.ok) return;
    const next = [...history, r.world];
    setHistory(next);
    onSeen(r.world);
    if (level.goals.length && level.goals.every((g) => goalMet(r.world, g))) {
      const n = starsFor(next.length - 1, par);
      setResult(n);
      onWin(n);
    }
  };

  const onKey = (e: KeyboardEvent) => {
    const [r, c] = cursor;
    const moveTo: Record<string, [number, number]> = {
      ArrowLeft: [r, Math.max(0, c - 1)],
      ArrowRight: [r, Math.min(W - 1, c + 1)],
      ArrowUp: [Math.max(0, r - 1), c],
      ArrowDown: [Math.min(H - 1, r + 1), c],
    };
    if (moveTo[e.key]) {
      e.preventDefault();
      setCursor(moveTo[e.key]);
    } else if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      act(tool ?? 'look', r, c);
    }
  };

  const hint = tool === null ? t('hintLook') : tool === 'volcano' ? t('hintVolcano') : t('hintCol');
  const lookedCell = looked ? at(world, looked[0], looked[1]) : undefined;

  return (
    <div className="rl-play">
      <header className="rl-play__head">
        <h2 className="rl-h2">{pick(level.title, lang)}</h2>
        <p className="rl-intro">{pick(level.intro, lang)}</p>
      </header>

      {level.goals.length > 0 && (
        <div className="rl-goals">
          <ul className="rl-goals__list" aria-label={t('goals')}>
            {level.goals.map((g, i) => {
              const ok = goalMet(world, g);
              return (
                <li key={i} className={ok ? 'rl-goal rl-goal--ok' : 'rl-goal'}>
                  <span aria-hidden="true">{ok ? '✅' : '⬜'}</span> {pick(goalText(g), lang)}
                </li>
              );
            })}
          </ul>
          <figure className="rl-goals__target">
            <Thumb world={target} width={84} label={t('target')} />
            <figcaption>{t('target')}</figcaption>
          </figure>
        </div>
      )}

      <Board
        world={world}
        label={t('boardLabel')}
        cursor={cursor}
        onKey={onKey}
        onTap={(row, col) => {
          setCursor([row, col]);
          act(tool ?? 'look', row, col);
        }}
      />

      {lookedCell !== undefined && (
        <div className="rl-info">
          {lookedCell === null ? (
            <strong>{t('air')}</strong>
          ) : lookedCell === 'water' ? (
            <>
              <strong>{t('water')}</strong>
              <p>{t('waterAbout')}</p>
            </>
          ) : (
            <>
              <RockName m={lookedCell.m} lang={lang} />
              <span className="rl-info__kind">{pick(KIND_NAME[ROCKS[lookedCell.m].kind], lang)}</span>
              <p>
                {pick(ROCKS[lookedCell.m].about, lang)}
                {lookedCell.f && ` 🦴 ${t('fossil')}`}
              </p>
            </>
          )}
        </div>
      )}

      <div className="rl-status">
        <span>
          {t('moves')} {moves}
          {level.goals.length > 0 && ` · ${t('par')} ${par}`}
        </span>
        <span>
          {t('years')} {world.eras * 10} {t('myr')}
        </span>
      </div>

      {result !== null ? (
        <div className="rl-win" role="status">
          <div className="rl-win__stars">{'★'.repeat(result) + '☆'.repeat(3 - result)}</div>
          <p>
            <strong>{t('won')}</strong> {t('moves')} {moves} · {t('par')} {par}
            {best > result && ` · ★${best}`}
          </p>
          <div className="rl-menu__row">
            <Button variant="primary" onClick={onNext}>
              {t('next')}
            </Button>
            <Button onClick={onBack}>{t('back')}</Button>
          </div>
        </div>
      ) : (
        <>
          <div className="rl-tools" role="toolbar">
            {level.tools.map((tl) => (
              <button
                key={tl}
                className={`rl-tool ${tool === tl ? 'rl-tool--on' : ''} ${tl === 'time' ? 'rl-tool--time' : ''}`}
                aria-pressed={tl === 'time' ? undefined : tool === tl}
                onClick={() => (tl === 'time' ? act('time', 0, 0) : setTool(tool === tl ? null : tl))}
              >
                <span className="rl-tool__icon" aria-hidden="true">
                  {TOOLS[tl].icon}
                </span>
                <span className="rl-tool__name">{pick(TOOLS[tl].name, lang)}</span>
              </button>
            ))}
          </div>
          <p className="rl-hint">
            {hint}
            {tool !== null && ` ${t('hintTool')}`}
          </p>
        </>
      )}

      {notes.length > 0 && (
        <ul className="rl-notes" aria-live="polite">
          {notes.map((n, i) => (
            <li key={i}>{pick(n, lang)}</li>
          ))}
        </ul>
      )}

      <div className="rl-menu__row">
        <Button
          disabled={history.length < 2 || result !== null}
          onClick={() => {
            setHistory((h) => h.slice(0, -1));
            setNotes([]);
          }}
        >
          ↩ {t('undo')}
        </Button>
        <Button
          variant="danger"
          disabled={history.length < 2}
          onClick={() => {
            setHistory([level.start()]);
            setNotes([]);
            setResult(null);
          }}
        >
          ⟲ {t('restart')}
        </Button>
      </div>
    </div>
  );
}
