import { tx } from '../../shared/i18n';
import { useEffect, useRef, useState, type KeyboardEvent, type PointerEvent } from 'react';
import { createStorage } from '../../shared/storage';
import { AppShell, Button } from '../../shared/ui';
import { drawChart, drawFrame, drawIcon, paintField } from './render';
import { ageText, doingText, lifeText, nameOf } from './profile';
import { H, MAX_POINTS, Mode, Sim, TERRAIN_COST, TICKS_PER_SEC, W, type Agent, type LogEntry, type Stats, type Terrain } from './sim';
import { ANIMALS, COLOR, COST, KINDS, NAME, SEASON_TICKS, YEAR, type Kind } from './species';
import './ecobox.css';

const storage = createStorage('ecobox');
const SAVE_KEY = 'world';
const SPEEDS = [1, 4, 16];
const SEASONS = [tx('春', 'Spring'), tx('夏', 'Summer'), tx('秋', 'Autumn'), tx('冬', 'Winter')];
const PER_YEAR = YEAR / 60;
const ZOOM = 2.6;

type Palette = 'life' | 'land' | 'look';
const TERRAINS: { t: Terrain; name: string; blurb: string }[] = [
  { t: 'water', name: tx('水', 'Water'), blurb: tx('挖水塘：周围的草长得更好，动物过不去。按住拖动可以连着画。', 'Dig a pond: grass grows better around it, and animals can’t cross. Hold and drag to keep drawing.') },
  { t: 'rock', name: tx('岩石', 'Rock'), blurb: tx('放岩石：挡路、隔开地盘，可以围出一块草场保护起来。', 'Place rock: it blocks the way and splits territories. Use it to fence off a protected meadow.') },
  { t: 'soil', name: tx('平地', 'Soil'), blurb: tx('铲平：把水或岩石变回土地。填平的水塘底很肥，碎石地很贫瘠。', 'Level the ground: turn water or rock back into soil. Old pond beds are rich, rubble is poor.') },
];

const BLURB: Record<Kind, string> = {
  grass: tx('在点到的地方撒一小片草籽。草会向旁边蔓延，离水越近长得越好。', 'Scatters a small patch of grass seed. Grass spreads sideways and grows best near water.'),
  rabbit: tx('吃草，繁殖最快。在洞口附近吃草，狐狸来了就钻回洞里。', 'Eats grass and breeds fastest. Feeds near its burrow and dives in when a fox comes.'),
  deer: tx('吃草，成群行动，附近没草时整群迁徙。一年只生一只小鹿。', 'Eats grass and moves in herds. The whole herd migrates when the grass runs out. One fawn a year.'),
  fox: tx('只吃兔子，独自捕猎。兔子一少就挨饿。', 'Eats only rabbits and hunts alone. Goes hungry as soon as rabbits are few.'),
  hawk: tx('会飞，水和岩石挡不住它，专抓空地上的兔子，兔子很难提前发现它。只在岩石上筑巢，箱子里没有岩石就不会繁殖。', 'Flies over water and rock and takes rabbits in the open, who rarely see it coming. It nests only on rock: no rock, no chicks.'),
  wolf: tx('成群生活，主要吃鹿，饿极了也吃兔子。一群狼一年只生一窝。', 'Lives in packs and mostly eats deer, or rabbits when starving. One litter per pack a year.'),
  mushroom: tx('长在尸体和粪便旁，把它们分解成土壤养分。没有它，土地会慢慢变贫瘠。', 'Grows beside bodies and droppings and turns them into soil nutrients. Without it, the land slowly wears out.'),
};

function logText(e: LogEntry) {
  const name = e.sp ? NAME[e.sp] : '';
  switch (e.key) {
    case 'extinct':
      return tx(`${name}在箱子里灭绝了。`, `${name}: extinct in this box.`);
    case 'born':
      return e.sp === 'mushroom' ? '' : tx(`第一窝${name}出生了！`, `${name}: first young born!`);
    case 'migrate':
      return tx(`${e.n} 头鹿结群迁徙，去找更好的草场。`, `${e.n} deer set off together to find better grass.`);
    case 'season': {
      const s = Math.floor(e.tick / SEASON_TICKS) % 4;
      return tx(`${SEASONS[s]}天到了，投放点数 +15。`, `${SEASONS[s]} is here. +15 points to spend.`);
    }
    default:
      return '';
  }
}

function Icon({ kind, size = 30 }: { kind: Kind; size?: number }) {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const c = ref.current!;
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    c.width = size * dpr;
    c.height = size * dpr;
    const g = c.getContext('2d')!;
    g.setTransform(dpr, 0, 0, dpr, 0, 0);
    drawIcon(g, kind, size);
  }, [kind, size]);
  return <canvas ref={ref} className="eco-icon" style={{ width: size, height: size }} aria-hidden />;
}

export function App() {
  const wrapRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const stripRef = useRef<HTMLCanvasElement>(null);
  const bigRef = useRef<HTMLCanvasElement>(null);
  const simRef = useRef<Sim | null>(null);
  const [stats, setStats] = useState<Stats | null>(null);
  const [events, setEvents] = useState<string[]>([]);
  const [paused, setPaused] = useState(false);
  const [speed, setSpeed] = useState(1);
  const [kind, setKind] = useState<Kind>('rabbit');
  const [land, setLand] = useState<Terrain>('water');
  const [palette, setPalette] = useState<Palette>('life');
  const [sel, setSel] = useState<Agent | null>(null);
  const [follow, setFollow] = useState(false);
  const selRef = useRef<Agent | null>(null);
  const trailRef = useRef<{ x: number; y: number }[]>([]);
  const viewRef = useRef({ x0: 0, y0: 0, z: 1 });
  const dabRef = useRef<{ x: number; y: number } | null>(null);
  const [note, setNote] = useState('');
  const [confirm, setConfirm] = useState(false);
  const [chart, setChart] = useState(false);

  const live = useRef({ paused, speed, chart, follow });
  useEffect(() => {
    live.current = { paused, speed, chart, follow };
  }, [paused, speed, chart, follow]);
  useEffect(() => {
    selRef.current = sel;
    trailRef.current = [];
  }, [sel]);

  if (simRef.current == null) simRef.current = Sim.load(storage.get<string | null>(SAVE_KEY, null)) ?? Sim.create();

  useEffect(() => {
    const canvas = canvasRef.current!;
    const wrap = wrapRef.current!;
    const g = canvas.getContext('2d')!;
    const field = document.createElement('canvas');
    field.width = W;
    field.height = H;
    const fg = field.getContext('2d')!;
    const img = fg.createImageData(W, H);
    let cs = 7;
    let dpr = 1;
    let lastTrail = -99;
    let raf = 0;
    let last = performance.now();
    let acc = 0;
    let lastUi = 0;
    let lastField = 0;
    let lastSave = performance.now();

    const resize = () => {
      const width = wrap.clientWidth;
      cs = width / W;
      dpr = Math.min(2, window.devicePixelRatio || 1);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${H * cs}px`;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(H * cs * dpr);
      g.setTransform(dpr, 0, 0, dpr, 0, 0);
      lastField = 0;
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(wrap);

    const save = () => {
      if (simRef.current) storage.set(SAVE_KEY, simRef.current.save());
    };

    const drawCharts = (sim: Sim) => {
      const first = Math.floor(sim.tick / 60) - (sim.history.length - 1);
      for (const [c, pad] of [
        [stripRef.current, 4],
        [bigRef.current, 10],
      ] as const) {
        if (!c) continue;
        const w = c.clientWidth;
        const h = c.clientHeight;
        if (!w || !h) continue;
        const dpr = Math.min(2, window.devicePixelRatio || 1);
        if (c.width !== Math.round(w * dpr)) c.width = Math.round(w * dpr);
        if (c.height !== Math.round(h * dpr)) c.height = Math.round(h * dpr);
        const cg = c.getContext('2d')!;
        cg.setTransform(dpr, 0, 0, dpr, 0, 0);
        drawChart(cg, sim.history, w, h, { pad, grid: 'rgba(128,128,128,0.25)', perYear: PER_YEAR, yearOffset: first });
      }
    };

    const frame = (now: number) => {
      const sim = simRef.current!;
      const l = live.current;
      const dt = Math.min(250, now - last);
      last = now;
      if (!l.paused) {
        acc += (dt / 1000) * TICKS_PER_SEC * l.speed;
        let n = 0;
        while (acc >= 1 && n < 400) {
          sim.step();
          acc -= 1;
          n++;
        }
        if (n >= 400) acc = 0;
      }
      if (now - lastField > 200) {
        lastField = now;
        paintField(img, sim);
        fg.putImageData(img, 0, 0);
      }
      // Magnifier: record where the chosen creature goes; zoom in on it when followed.
      const picked = selRef.current;
      if (picked && !picked.dead && sim.tick - lastTrail >= 6) {
        lastTrail = sim.tick;
        trailRef.current.push({ x: picked.x, y: picked.y });
        if (trailRef.current.length > 60) trailRef.current.shift();
      }
      const v = viewRef.current;
      let tz = 1;
      let tx = 0;
      let ty = 0;
      if (picked && l.follow && !picked.dead) {
        tz = ZOOM;
        const hidden = picked.mode === Mode.Hide;
        const px = hidden ? picked.denX : picked.x;
        const py = hidden ? picked.denY : picked.y;
        tx = Math.max(0, Math.min(W - W / tz, px - W / tz / 2));
        ty = Math.max(0, Math.min(H - H / tz, py - H / tz / 2));
      }
      const k = Math.min(1, dt / 180);
      v.z += (tz - v.z) * k;
      v.x0 += (tx - v.x0) * k;
      v.y0 += (ty - v.y0) * k;
      g.setTransform(dpr, 0, 0, dpr, 0, 0);
      g.clearRect(0, 0, W * cs, H * cs);
      g.setTransform(dpr * v.z, 0, 0, dpr * v.z, -v.x0 * cs * dpr * v.z, -v.y0 * cs * dpr * v.z);
      drawFrame(g, sim, { cs, field, sel: picked, trail: trailRef.current });
      if (now - lastUi > 400) {
        lastUi = now;
        setStats(sim.stats());
        setEvents(
          sim.log
            .map(logText)
            .filter(Boolean)
            .slice(-2)
            .reverse(),
        );
        drawCharts(sim);
      }
      if (now - lastSave > 10000) {
        lastSave = now;
        save();
      }
      raf = requestAnimationFrame(frame);
    };
    raf = requestAnimationFrame(frame);

    const onHide = () => {
      if (document.visibilityState === 'hidden') save();
    };
    document.addEventListener('visibilitychange', onHide);
    window.addEventListener('pagehide', save);
    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      document.removeEventListener('visibilitychange', onHide);
      window.removeEventListener('pagehide', save);
      save();
    };
  }, []);

  const place = (fx: number, fy: number) => {
    const why = simRef.current!.place(kind, fx, fy);
    if (why === 'points') setNote(tx(`点数不够：${NAME[kind]}要 ${COST[kind]} 点，每季恢复 15 点。`, `Not enough points: ${NAME[kind]} costs ${COST[kind]}. You get 15 back each season.`));
    else if (why === 'blocked') setNote(tx('那里是水或岩石，换个地方吧。', 'That’s water or rock. Try another spot.'));
    else if (why === 'full') setNote(kind === 'grass' ? tx('那里的草已经很密了。', 'The grass there is already thick.') : tx('那里放不下了。', 'No more room there.'));
    else setNote('');
    setStats(simRef.current!.stats());
  };

  const paint = (fx: number, fy: number) => {
    const why = simRef.current!.paint(land, fx, fy);
    if (why === 'points') setNote(tx(`点数不够：每画一笔${TERRAINS.find((t) => t.t === land)!.name}要 ${TERRAIN_COST[land]} 点。`, `Not enough points: each stroke of ${TERRAINS.find((t) => t.t === land)!.name} costs ${TERRAIN_COST[land]}.`));
    else if (why === null) setNote('');
    setStats(simRef.current!.stats());
  };

  const inspect = (fx: number, fy: number) => {
    const v = viewRef.current;
    const hit = simRef.current!.pick(fx, fy, 2.2 / v.z);
    if (hit) {
      setSel(hit);
      setNote('');
    } else setNote(tx('这里没有动物。点在动物或蘑菇身上，就能看它的档案。', 'No animal here. Tap an animal or a mushroom to see its profile.'));
  };

  /** Screen point to cell coordinates, through the magnifier zoom. */
  const toCell = (e: PointerEvent<HTMLCanvasElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const cs = rect.width / W;
    const v = viewRef.current;
    return { x: v.x0 + (e.clientX - rect.left) / cs / v.z, y: v.y0 + (e.clientY - rect.top) / cs / v.z };
  };

  const onPointer = (e: PointerEvent<HTMLCanvasElement>) => {
    const c = toCell(e);
    if (palette === 'look') inspect(c.x, c.y);
    else if (palette === 'land') {
      e.currentTarget.setPointerCapture(e.pointerId);
      dabRef.current = c;
      paint(c.x, c.y);
    } else place(c.x, c.y);
  };

  const onMove = (e: PointerEvent<HTMLCanvasElement>) => {
    const last = dabRef.current;
    if (palette !== 'land' || !last) return;
    const c = toCell(e);
    if (Math.hypot(c.x - last.x, c.y - last.y) < 1.4) return;
    dabRef.current = c;
    paint(c.x, c.y);
  };

  const onUp = () => {
    dabRef.current = null;
  };

  const onKey = (e: KeyboardEvent<HTMLCanvasElement>) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      const s = simRef.current!;
      for (let k = 0; k < 20; k++) {
        const x = 2 + s.rand() * (W - 4);
        const y = 2 + s.rand() * (H - 4);
        if (!s.blocked(x, y)) {
          place(x, y);
          return;
        }
      }
    }
  };

  const restart = () => {
    setConfirm(false);
    simRef.current = Sim.create();
    storage.set(SAVE_KEY, simRef.current.save());
    setStats(simRef.current.stats());
    setEvents([]);
    setNote('');
    setSel(null);
    setFollow(false);
    setPaused(false);
  };

  const s = stats;
  return (
    <AppShell
      title={tx("生态箱", 'Eco Box')}
      actions={
        <Button variant="ghost" onClick={() => setConfirm(true)} aria-label={tx("新箱子", 'New box')} title={tx("新箱子", 'New box')}>
          ↺
        </Button>
      }
    >
      <div className="eco">
        <div className="eco-stats" aria-live="polite">
          {s && (
            <>
              <span>{tx(<>
                第 {s.year} 年 · {SEASONS[s.season]}
              </>, <>Year {s.year} · {SEASONS[s.season]}</>)}</span>
              <span>{tx(<>
                点数 <b>{s.points}</b>/{MAX_POINTS}
              </>, <>Points <b>{s.points}</b>/{MAX_POINTS}</>)}</span>
              <span title={tx("物种多不多、数量稳不稳、土壤肥不肥", 'How many species, how steady their numbers, how rich the soil')}>{tx(<>
                稳定 <b>{s.year === 1 && s.season === 0 ? '—' : s.stability}</b>
              </>, <>Stability <b>{s.year === 1 && s.season === 0 ? '—' : s.stability}</b></>)}</span>
            </>
          )}
        </div>

        <ul className="eco-log">
          {note && <li className="eco-note">{note}</li>}
          {events.map((t, k) => (
            <li key={`${k}-${t}`}>{t}</li>
          ))}
          {!note && !events.length && <li>{tx('选一个物种，点箱子投放。', 'Pick a species, then tap the box to release it.')}</li>}
        </ul>

        <div className="eco-canvas" ref={wrapRef}>
          <canvas
            ref={canvasRef}
            tabIndex={0}
            className={palette === 'land' ? 'is-drawing' : undefined}
            aria-label={palette === 'look' ? tx('点动物查看档案', 'Tap an animal to see its profile') : palette === 'land' ? tx('在箱子上画地形', 'Draw terrain in the box') : tx(`点箱子投放${NAME[kind]}`, `Tap the box to release: ${NAME[kind]}`)}
            onPointerDown={onPointer}
            onPointerMove={onMove}
            onPointerUp={onUp}
            onPointerCancel={onUp}
            onKeyDown={onKey}
          />
        </div>

        {sel && (
          <section className="eco-card" aria-label={tx("档案", 'Profile')} aria-live="polite">
            <div className="eco-card__head">
              <Icon kind={sel.sp} size={36} />
              <div className="eco-card__name">
                <b>{nameOf(sel)}</b>
                <small>
                  {NAME[sel.sp]} · {ageText(sel.age)}
                  {sel.dead ? tx(' · 已死去', ' · dead') : ''}
                </small>
              </div>
              <Button
                variant={follow ? 'primary' : 'default'}
                aria-pressed={follow}
                disabled={sel.dead}
                onClick={() => setFollow((f) => !f)}
              >
                {follow ? tx('取消跟随', 'Unfollow') : tx('跟随', 'Follow')}
              </Button>
              <Button
                variant="ghost"
                aria-label={tx("关闭档案", 'Close profile')}
                onClick={() => {
                  setSel(null);
                  setFollow(false);
                }}
              >
                ✕
              </Button>
            </div>
            {!sel.dead && (
              <div className="eco-meter" title={sel.sp === 'mushroom' ? tx('活力', 'Vigour') : tx('饱腹', 'Fullness')}>
                <span>{sel.sp === 'mushroom' ? tx('活力', 'Vigour') : tx('饱腹', 'Fullness')}</span>
                <i>
                  <b
                    style={{
                      width: `${Math.round(Math.max(0, Math.min(1, sel.e / (sel.sp === 'mushroom' ? 1.6 : ANIMALS[sel.sp].maxE))) * 100)}%`,
                    }}
                  />
                </i>
              </div>
            )}
            <p className="eco-card__doing">{doingText(sel)}</p>
            <p className="eco-card__life">{lifeText(sel)}</p>
          </section>
        )}

        <button type="button" className="eco-strip" onClick={() => setChart(true)} aria-label={tx("查看种群曲线", 'View population chart')}>
          <canvas ref={stripRef} aria-hidden />
          <span className="eco-strip__counts">
            {s &&
              KINDS.map((k) => (
                <span key={k} style={{ color: COLOR[k] }}>
                  {NAME[k]} {k === 'grass' ? `${s.counts.grass}%` : s.counts[k]}
                </span>
              ))}
          </span>
        </button>

        <details className="eco-about">
          <summary>{tx('怎么玩', 'How to play')}</summary>
          <p>{tx('这是一个封闭的小生态箱。你只能往里投放生物，之后它们按自己的规则吃、逃、繁殖、迁徙。目标是让尽量多的物种长久地共存。', 'This is a small sealed ecosystem. All you can do is release living things; after that they eat, flee, breed and migrate by their own rules. The goal is to keep as many species as possible living together for as long as possible.')}</p>
          <p>{tx('投放要花点数，点数每季恢复 15 点，最多 100 点。顶上的「稳定」综合了三件事：活着的物种多不多、最近两年数量稳不稳、土壤肥不肥。', 'Releasing costs points. You get 15 back each season, up to 100. “Stability” at the top combines three things: how many species are alive, how steady their numbers were over the last two years, and how rich the soil is.')}</p>
          <ul>
            {KINDS.map((k) => (
              <li key={k}>{tx(<>
                <b>{NAME[k]}</b>（{COST[k]} 点）：{BLURB[k]}
              </>, <><b>{NAME[k]}</b> ({COST[k]} points): {BLURB[k]}</>)}</li>
            ))}
          </ul>
          <p>{tx('小提示：猎物太少时捕食者会饿死；捕食者太少时食草动物会把草吃光。动物要有同类在附近才能繁殖，所以最好成对投放。地面越深越肥，越浅越贫瘠，偏灰褐的是还没分解的尸体和粪便。', 'Tips: with too little prey, predators starve; with too few predators, grazers eat all the grass. Animals only breed with their own kind nearby, so release them in pairs. Darker ground is richer, paler ground is poorer, and greyish brown marks bodies and droppings that have not broken down yet.')}</p>
        </details>
      </div>

      <div className="eco-bar">
        <div className="eco-row eco-tabs">
          <div className="eco-seg" role="tablist" aria-label={tx("工具", 'Tools')}>
            {(
              [
                ['life', tx('投放', 'Release')],
                ['land', tx('地形', 'Terrain')],
                ['look', tx('放大镜', 'Inspect')],
              ] as const
            ).map(([p, label]) => (
              <button
                key={p}
                type="button"
                role="tab"
                aria-selected={palette === p}
                className={palette === p ? 'is-on' : undefined}
                onClick={() => {
                  setPalette(p);
                  setNote(p === 'look' ? tx('点箱子里的动物或蘑菇，看它的档案；点「跟随」镜头会拉近跟着它。', 'Tap an animal or mushroom to see its profile. Tap “Follow” and the camera zooms in and stays with it.') : p === 'land' ? TERRAINS.find((t) => t.t === land)!.blurb : '');
                }}
              >
                {label}
              </button>
            ))}
          </div>
          <Button aria-label={paused ? tx('继续', 'Resume') : tx('暂停', 'Pause')} title={paused ? tx('继续', 'Resume') : tx('暂停', 'Pause')} onClick={() => setPaused((v) => !v)}>
            {paused ? '▶' : '⏸'}
          </Button>
          <Button aria-label={tx("速度", 'Speed')} title={tx("速度", 'Speed')} onClick={() => setSpeed((v) => SPEEDS[(SPEEDS.indexOf(v) + 1) % SPEEDS.length])}>
            {speed}×
          </Button>
          <Button aria-label={tx("种群曲线", 'Population chart')} title={tx("种群曲线", 'Population chart')} onClick={() => setChart(true)}>
            📈
          </Button>
        </div>
        {palette === 'life' && (
          <div className="eco-row eco-kinds" role="radiogroup" aria-label={tx("投放什么", 'What to release')}>
            {KINDS.map((k) => (
              <button
                key={k}
                type="button"
                role="radio"
                aria-checked={kind === k}
                className={`eco-kind${kind === k ? ' is-on' : ''}`}
                onClick={() => {
                  setKind(k);
                  setNote(BLURB[k]);
                }}
              >
                <Icon kind={k} />
                <span>
                  {NAME[k]} <small>{COST[k]}</small>
                </span>
              </button>
            ))}
          </div>
        )}
        {palette === 'land' && (
          <div className="eco-row eco-kinds" role="radiogroup" aria-label={tx("画什么地形", 'Which terrain to draw')}>
            {TERRAINS.map((t) => (
              <button
                key={t.t}
                type="button"
                role="radio"
                aria-checked={land === t.t}
                className={`eco-kind${land === t.t ? ' is-on' : ''}`}
                onClick={() => {
                  setLand(t.t);
                  setNote(t.blurb);
                }}
              >
                <span className={`eco-swatch eco-swatch--${t.t}`} aria-hidden />
                <span>
                  {t.name} <small>{TERRAIN_COST[t.t]}</small>
                </span>
              </button>
            ))}
          </div>
        )}
        {palette === 'look' && <p className="eco-hint">{tx(<>点箱子里的动物或蘑菇看档案。{sel ? '' : '还没选中谁。'}</>, <>Tap an animal or mushroom in the box to see its profile.{sel ? '' : ' None selected yet.'}</>)}</p>}
      </div>

      {chart && (
        <div className="eco-modal" role="dialog" aria-modal="true" aria-label={tx("种群曲线", 'Population chart')} onClick={() => setChart(false)}>
          <div className="eco-sheet" onClick={(e) => e.stopPropagation()}>
            <div className="eco-sheet__head">
              <h2>{tx('种群曲线', 'Population chart')}</h2>
              <Button onClick={() => setChart(false)}>{tx('关闭', 'Close')}</Button>
            </div>
            <canvas ref={bigRef} className="eco-big" aria-label={tx("各物种数量随时间变化", 'Numbers of each species over time')} />
            <ul className="eco-legend">
              {s &&
                KINDS.map((k) => (
                  <li key={k}>
                    <i style={{ background: COLOR[k] }} />
                    {NAME[k]} {k === 'grass' ? tx(`覆盖 ${s.counts.grass}%`, `${s.counts.grass}% cover`) : s.counts[k]}
                  </li>
                ))}
            </ul>
            <p className="eco-small">{tx('竖线是每年开春。每条线按它自己的最高值缩放，所以兔子和狼的高低不能直接比，看的是起伏的形状：捕食者的高峰总是比猎物晚一点。', 'The vertical lines mark each spring. Every curve is scaled to its own peak, so you can’t compare the height of rabbits and wolves directly. Look at the shape: predators always peak a little later than their prey.')}</p>
          </div>
        </div>
      )}

      {confirm && (
        <div className="eco-modal" role="dialog" aria-modal="true" aria-label={tx("新箱子", 'New box')} onClick={() => setConfirm(false)}>
          <div className="eco-sheet" onClick={(e) => e.stopPropagation()}>
            <h2 className="eco-sheet__title">{tx('↺ 新箱子', '↺ New box')}</h2>
            <p>{tx('换一个新的空箱子重新开始？现在这个箱子会被清空。', 'Start again with a new, empty box? The one you have now will be cleared.')}</p>
            <div className="eco-row">
              <Button onClick={() => setConfirm(false)}>{tx('取消', 'Cancel')}</Button>
              <Button variant="danger" onClick={restart}>{tx('新箱子', 'New box')}</Button>
            </div>
          </div>
        </div>
      )}
    </AppShell>
  );
}
