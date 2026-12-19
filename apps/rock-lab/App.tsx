import { useEffect, useMemo, useRef, useState, type KeyboardEvent } from 'react';
import { makeT, pick, useLang, type Lang, type Localized } from '../../shared/i18n';
import { createStorage, usePersistentState } from '../../shared/storage';
import { AppShell, Button } from '../../shared/ui';
import { Board, Thumb, reducedMotion } from './Board';
import { Cycle } from './Cycle';
import { FACTS } from './facts';
import { H, W, apply, at, goalMet, goalText, materialsIn, type Note, type Tool, type World } from './engine';
import { BOREHOLES, LEVELS, SANDBOX, type Level } from './levels';
import { ALL_MATS, KIND_NAME, ROCKS, type Kind, type Mat } from './rocks';
import './rocklab.css';

const storage = createStorage('rock-lab');

const strings = {
  title: { en: 'Rock Lab', zh: '造岩工坊' },
  levels: { en: 'Levels', zh: '关卡' },
  atlas: { en: 'Rocks', zh: '岩石图鉴' },
  sandbox: { en: 'Sandbox', zh: '自由沙盒' },
  cores: { en: 'Drill cores', zh: '钻井挑战' },
  coresAbout: {
    en: 'Real geologist work: you only get a drill core. Read the rocks from the bottom up, work out the history and replay it. Every tool is available.',
    zh: '像真正的地质学家一样工作：只给你一段钻孔岩芯。从下往上读懂岩石，推理出这里的地质历史并重现它。所有工具都可以用。',
  },
  core: { en: 'Core (top at top)', zh: '岩芯（上为地表）' },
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
  hintFault: { en: 'Tap a column: it and everything right of it rises.', zh: '点一列：这一列和它右边的地块整体抬升。' },
  hintEvaporate: { en: 'Tap a lake or sea: the whole lake drops and salt settles where you tap.', zh: '点湖或海：整片水面下降，盐在你点的地方析出。' },
  hintGlacier: { en: 'Tap a mountain at least 8 cells high.', zh: '点至少 8 格高的山。' },
  hintVolcano: {
    en: 'Tap the surface to erupt, or a buried cell for an intrusion.',
    zh: '点地表让火山喷发，点地下的格子让岩浆侵入。',
  },
  seen: { en: 'seen', zh: '已见' },
  guide: { en: 'Tutorial:', zh: '新手引导：' },
  guideTool: { en: 'pick the {tool} tool below.', zh: '先选下面的「{tool}」工具。' },
  guideTap: { en: 'tap the cell the hand points at.', zh: '点手指指着的格子。' },
  guideTime: { en: 'tap Time to let ten million years pass.', zh: '点「时间」，让一千万年过去。' },
  guideSkip: { en: 'Skip', zh: '跳过' },
  column: { en: 'This column, from the surface down', zh: '这一列（从地表往下）' },
  before: { en: 'before the start', zh: '开局前就有' },
  justNow: { en: 'just now', zh: '刚刚形成' },
  ago: { en: '{n} million years ago', zh: '{n} 百万年前' },
  cycle: { en: 'The rock cycle', zh: '岩石循环' },
  cycleAbout: {
    en: 'Every rock can become every other kind, given time. A box lights up once you have made one of its rocks.',
    zh: '只要时间足够，任何岩石都能变成另一类岩石。做出某一类岩石后，对应的框会亮起来。',
  },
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
  fault: { icon: '⚡', name: { en: 'Quake', zh: '地震断层' } },
  evaporate: { icon: '☀️', name: { en: 'Evaporate', zh: '蒸发' } },
  glacier: { icon: '❄️', name: { en: 'Glacier', zh: '冰川' } },
  time: { icon: '⏳', name: { en: 'Time', zh: '时间' } },
};

/** How long each in-between picture of a step stays on screen. */
const FRAME_MS = 450;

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
            const list = LEVELS.some((l) => l.id === screen.level.id) ? LEVELS : BOREHOLES;
            const i = list.findIndex((l) => l.id === screen.level.id);
            setScreen(i >= 0 && i + 1 < list.length ? { kind: 'play', level: list[i + 1] } : { kind: 'menu' });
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
      <h2 className="rl-h2">🛢️ {t('cores')}</h2>
      <p className="rl-lead">{t('coresAbout')}</p>
      <ol className="rl-levels">
        {BOREHOLES.map((l, i) => {
          const n = stars[l.id] ?? 0;
          return (
            <li key={l.id}>
              <button className="rl-level" onClick={() => onPlay(l)}>
                <span className="rl-level__num">{i + 1}</span>
                <span className="rl-level__name">{pick(l.title, lang)}</span>
                <span className="rl-level__stars" aria-label={`${n}/3`}>
                  {'★'.repeat(n) + '☆'.repeat(3 - n)}
                </span>
              </button>
            </li>
          );
        })}
      </ol>
    </div>
  );
}

/** A drill core drawn as a column of rock swatches, top of the core at the top. */
function CoreLog({ seq, lang }: { seq: Mat[]; lang: Lang }) {
  return (
    <ol className="rl-core" aria-label={lang === 'zh' ? '岩芯' : 'Drill core'}>
      {[...seq].reverse().map((m, i) => (
        <li key={i} className="rl-core__layer">
          <span className="rl-core__swatch" style={{ background: ROCKS[m].color }} />
          <span>{pick(ROCKS[m].name, lang)}</span>
        </li>
      ))}
    </ol>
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
      <h2 className="rl-h2">{t('cycle')}</h2>
      <p className="rl-lead">{t('cycleAbout')}</p>
      <Cycle lang={lang} seen={seen} />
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
  // Tutorial on the first level: it walks through the reference solution while the player follows it.
  const [guideOn, setGuideOn] = useState(level.id === LEVELS[0].id);

  const target = useMemo(() => {
    let w = level.start();
    for (const [tl, r = 0, c = 0] of level.solution) w = apply(w, tl, r, c).world;
    return w;
  }, [level]);

  const par = level.solution.length;
  // Drill-core puzzles show the core instead of a picture of the answer.
  const coreGoal = level.goals.find((g) => g.kind === 'core');
  const core = coreGoal?.kind === 'core' ? coreGoal.seq : null;
  const moves = history.length - 1;

  // While a step plays out, the board shows its in-between frames and ignores input.
  const [frame, setFrame] = useState<World | null>(null);
  const timers = useRef<number[]>([]);
  useEffect(() => () => timers.current.forEach((id) => clearTimeout(id)), []);

  const act = (tl: Tool, row: number, col: number) => {
    if (frame) return;
    // After the level is won the board stays readable: any tap shows the rock.
    if (tl === 'look' || result !== null) {
      if (tl === 'time') return;
      setLooked([row, col]);
      return;
    }
    const r = apply(world, tl, row, col);
    if (guideOn && r.ok && !matches(level.solution[moves], tl, row, col)) setGuideOn(false);
    setNotes(r.notes);
    setLooked(null);
    if (!r.ok) return;
    const next = [...history, r.world];
    setHistory(next);
    onSeen(r.world);
    const finish = () => {
      if (level.goals.length && level.goals.every((g) => goalMet(r.world, g))) {
        const n = starsFor(next.length - 1, par);
        setResult(n);
        onWin(n);
      }
    };
    if (!r.frames.length || reducedMotion()) {
      finish();
      return;
    }
    r.frames.forEach((f, i) => timers.current.push(window.setTimeout(() => setFrame(f), i * FRAME_MS)));
    timers.current.push(
      window.setTimeout(() => {
        setFrame(null);
        timers.current = [];
        finish();
      }, r.frames.length * FRAME_MS),
    );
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

  // What the tutorial asks for next: a tool button to press, or a cell to tap.
  const next = guideOn && result === null && !frame ? level.solution[moves] : undefined;
  const guideTool = next && (next[0] === 'time' || tool !== next[0]) ? next[0] : null;
  const guideCell: [number, number] | null =
    next && !guideTool
      ? [next[0] === 'volcano' ? (next[1] ?? 0) : surfaceRow(world, next[2] ?? 0), next[2] ?? 0]
      : null;
  const guideText = !next
    ? ''
    : guideTool === 'time'
      ? t('guideTime')
      : guideTool
        ? t('guideTool').replace('{tool}', pick(TOOLS[guideTool].name, lang))
        : t('guideTap');

  const hint =
    tool === null
      ? t('hintLook')
      : tool === 'volcano'
        ? t('hintVolcano')
        : tool === 'fault'
          ? t('hintFault')
          : tool === 'evaporate'
            ? t('hintEvaporate')
            : tool === 'glacier'
              ? t('hintGlacier')
              : t('hintCol');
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
          {core ? (
            <figure className="rl-goals__target">
              <CoreLog seq={core} lang={lang} />
              <figcaption>{t('core')}</figcaption>
            </figure>
          ) : (
            <figure className="rl-goals__target">
              <Thumb world={target} width={84} label={t('target')} />
              <figcaption>{t('target')}</figcaption>
            </figure>
          )}
        </div>
      )}

      <Board
        world={frame ?? world}
        label={t('boardLabel')}
        cursor={cursor}
        onKey={onKey}
        pointAt={guideCell}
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
          {looked && <ColumnLog world={world} col={looked[1]} row={looked[0]} lang={lang} />}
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
          {FACTS[level.id] && (
            <p className="rl-fact">
              <strong>🌍 {pick(FACTS[level.id].place, lang)}</strong>
              {pick(FACTS[level.id].text, lang)}
            </p>
          )}
          <div className="rl-menu__row">
            <Button variant="primary" onClick={onNext}>
              {t('next')}
            </Button>
            <Button onClick={onBack}>{t('back')}</Button>
          </div>
        </div>
      ) : (
        <>
          {next && (
            <div className="rl-guide" role="status">
              <p>
                <strong>{t('guide')}</strong> {guideText}
              </p>
              <Button variant="ghost" onClick={() => setGuideOn(false)}>
                {t('guideSkip')}
              </Button>
            </div>
          )}
          <div className="rl-tools" role="toolbar">
            {level.tools.map((tl) => (
              <button
                key={tl}
                className={`rl-tool ${tool === tl ? 'rl-tool--on' : ''} ${tl === 'time' ? 'rl-tool--time' : ''} ${guideTool === tl ? 'rl-tool--guide' : ''}`}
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
          disabled={history.length < 2 || result !== null || frame !== null}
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
            timers.current.forEach((id) => clearTimeout(id));
            timers.current = [];
            setFrame(null);
            setHistory([level.start()]);
            setGuideOn(level.id === LEVELS[0].id);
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

/** Whether a move is the one the solution expects (column tools ignore the row). */
function matches(want: [Tool, number?, number?] | undefined, tl: Tool, row: number, col: number) {
  if (!want || want[0] !== tl) return false;
  if (tl === 'time') return true;
  if (tl === 'volcano') return (want[1] ?? 0) === row && (want[2] ?? 0) === col;
  return (want[2] ?? 0) === col;
}

/** Row (from the top) of the highest solid cell in a column. */
function surfaceRow(w: World, col: number) {
  return Math.max(0, H - w.cols[col].solid.length);
}

/** Every layer of one column, newest on top, with when it formed: a mini drill core. */
function ColumnLog({ world, col, row, lang }: { world: World; col: number; row: number; lang: Lang }) {
  const t = makeT(strings, lang);
  const c = world.cols[col];
  const here = H - 1 - row;
  const age = (a: number) =>
    a > world.eras ? t('before') : a === 0 ? t('justNow') : t('ago').replace('{n}', String(a * 10));
  return (
    <>
      <p className="rl-info__kind">{t('column')}</p>
      <ol className="rl-column">
        {c.water > 0 && (
          <li>
            <span className="rl-swatch" style={{ background: '#4f9ee0' }} />
            <span className="rl-column__name">
              {t('water')} ×{c.water}
            </span>
          </li>
        )}
        {c.solid
          .map((cell, i) => ({ cell, i }))
          .reverse()
          .map(({ cell, i }) => (
            <li key={i} className={i === here ? 'rl-column__here' : undefined}>
              <span className="rl-swatch" style={{ background: ROCKS[cell.m].color }} />
              <span className="rl-column__name">
                {pick(ROCKS[cell.m].name, lang)}
                {cell.f && ' 🦴'}
              </span>
              <span className="rl-column__age">{age(cell.a)}</span>
            </li>
          ))}
      </ol>
    </>
  );
}
