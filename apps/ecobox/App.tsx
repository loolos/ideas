import { useEffect, useRef, useState, type KeyboardEvent, type PointerEvent } from 'react';
import { createStorage } from '../../shared/storage';
import { AppShell, Button } from '../../shared/ui';
import { drawChart, drawFrame, drawIcon, paintField } from './render';
import { H, MAX_POINTS, Sim, TICKS_PER_SEC, W, type LogEntry, type Stats } from './sim';
import { COLOR, COST, KINDS, NAME, SEASON_TICKS, YEAR, type Kind } from './species';
import './ecobox.css';

const storage = createStorage('ecobox');
const SAVE_KEY = 'world';
const SPEEDS = [1, 4, 16];
const SEASONS = ['春', '夏', '秋', '冬'];
const PER_YEAR = YEAR / 60;

const BLURB: Record<Kind, string> = {
  grass: '在点到的地方撒一小片草籽。草会向旁边蔓延，离水越近长得越好。',
  rabbit: '吃草，繁殖最快。在洞口附近吃草，狐狸来了就钻回洞里。',
  deer: '吃草，成群行动，附近没草时整群迁徙。一年只生一只小鹿。',
  fox: '只吃兔子，独自捕猎。兔子一少就挨饿。',
  wolf: '成群生活，主要吃鹿，饿极了也吃兔子。一群狼一年只生一窝。',
  mushroom: '长在尸体和粪便旁，把它们分解成土壤养分。没有它，土地会慢慢变贫瘠。',
};

function logText(e: LogEntry) {
  const name = e.sp ? NAME[e.sp] : '';
  switch (e.key) {
    case 'extinct':
      return `${name}在箱子里灭绝了。`;
    case 'born':
      return e.sp === 'mushroom' ? '' : `第一窝${name}出生了！`;
    case 'migrate':
      return `${e.n} 头鹿结群迁徙，去找更好的草场。`;
    case 'season': {
      const s = Math.floor(e.tick / SEASON_TICKS) % 4;
      return `${SEASONS[s]}天到了，投放点数 +15。`;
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
  const [note, setNote] = useState('');
  const [confirm, setConfirm] = useState(false);
  const [chart, setChart] = useState(false);

  const live = useRef({ paused, speed, chart });
  useEffect(() => {
    live.current = { paused, speed, chart };
  }, [paused, speed, chart]);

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
    let raf = 0;
    let last = performance.now();
    let acc = 0;
    let lastUi = 0;
    let lastField = 0;
    let lastSave = performance.now();

    const resize = () => {
      const width = wrap.clientWidth;
      cs = width / W;
      const dpr = Math.min(2, window.devicePixelRatio || 1);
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
      g.clearRect(0, 0, W * cs, H * cs);
      drawFrame(g, sim, { cs, field });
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
    if (why === 'points') setNote(`点数不够：${NAME[kind]}要 ${COST[kind]} 点，每季恢复 15 点。`);
    else if (why === 'blocked') setNote('那里是水或岩石，换个地方吧。');
    else if (why === 'full') setNote(kind === 'grass' ? '那里的草已经很密了。' : '那里放不下了。');
    else setNote('');
    setStats(simRef.current!.stats());
  };

  const onPointer = (e: PointerEvent<HTMLCanvasElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const cs = rect.width / W;
    place((e.clientX - rect.left) / cs, (e.clientY - rect.top) / cs);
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
    setPaused(false);
  };

  const s = stats;
  return (
    <AppShell
      title="生态箱"
      actions={
        <Button variant="ghost" onClick={() => setConfirm(true)} aria-label="新箱子" title="新箱子">
          ↺
        </Button>
      }
    >
      <div className="eco">
        <div className="eco-stats" aria-live="polite">
          {s && (
            <>
              <span>
                第 {s.year} 年 · {SEASONS[s.season]}
              </span>
              <span>
                点数 <b>{s.points}</b>/{MAX_POINTS}
              </span>
              <span title="物种多不多、数量稳不稳、土壤肥不肥">
                稳定 <b>{s.stability}</b>
              </span>
            </>
          )}
        </div>

        <ul className="eco-log">
          {note && <li className="eco-note">{note}</li>}
          {events.map((t, k) => (
            <li key={`${k}-${t}`}>{t}</li>
          ))}
          {!note && !events.length && <li>选一个物种，点箱子投放。</li>}
        </ul>

        <div className="eco-canvas" ref={wrapRef}>
          <canvas
            ref={canvasRef}
            tabIndex={0}
            aria-label={`点箱子投放${NAME[kind]}`}
            onPointerDown={onPointer}
            onKeyDown={onKey}
          />
        </div>

        <button type="button" className="eco-strip" onClick={() => setChart(true)} aria-label="查看种群曲线">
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
          <summary>怎么玩</summary>
          <p>
            这是一个封闭的小生态箱。你只能往里投放生物，之后它们按自己的规则吃、逃、繁殖、迁徙。目标是让尽量多的物种长久地共存。
          </p>
          <p>
            投放要花点数，点数每季恢复 15 点，最多 100 点。顶上的「稳定」综合了三件事：活着的物种多不多、最近两年数量稳不稳、土壤肥不肥。
          </p>
          <ul>
            {KINDS.map((k) => (
              <li key={k}>
                <b>{NAME[k]}</b>（{COST[k]} 点）：{BLURB[k]}
              </li>
            ))}
          </ul>
          <p>
            小提示：猎物太少时捕食者会饿死；捕食者太少时食草动物会把草吃光。动物要有同类在附近才能繁殖，所以最好成对投放。地面越深越肥，越浅越贫瘠，偏灰褐的是还没分解的尸体和粪便。
          </p>
        </details>
      </div>

      <div className="eco-bar">
        <div className="eco-row eco-kinds" role="radiogroup" aria-label="投放什么">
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
        <div className="eco-row">
          <Button aria-label={paused ? '继续' : '暂停'} onClick={() => setPaused((p) => !p)}>
            {paused ? '▶ 继续' : '⏸ 暂停'}
          </Button>
          <Button aria-label="速度" onClick={() => setSpeed((v) => SPEEDS[(SPEEDS.indexOf(v) + 1) % SPEEDS.length])}>
            ⏩ {speed}×
          </Button>
          <Button onClick={() => setChart(true)}>📈 曲线</Button>
        </div>
      </div>

      {chart && (
        <div className="eco-modal" role="dialog" aria-modal="true" aria-label="种群曲线" onClick={() => setChart(false)}>
          <div className="eco-sheet" onClick={(e) => e.stopPropagation()}>
            <div className="eco-sheet__head">
              <h2>种群曲线</h2>
              <Button onClick={() => setChart(false)}>关闭</Button>
            </div>
            <canvas ref={bigRef} className="eco-big" aria-label="各物种数量随时间变化" />
            <ul className="eco-legend">
              {s &&
                KINDS.map((k) => (
                  <li key={k}>
                    <i style={{ background: COLOR[k] }} />
                    {NAME[k]} {k === 'grass' ? `覆盖 ${s.counts.grass}%` : s.counts[k]}
                  </li>
                ))}
            </ul>
            <p className="eco-small">
              竖线是每年开春。每条线按它自己的最高值缩放，所以兔子和狼的高低不能直接比，看的是起伏的形状：捕食者的高峰总是比猎物晚一点。
            </p>
          </div>
        </div>
      )}

      {confirm && (
        <div className="eco-modal" role="dialog" aria-modal="true" aria-label="新箱子" onClick={() => setConfirm(false)}>
          <div className="eco-sheet" onClick={(e) => e.stopPropagation()}>
            <h2 className="eco-sheet__title">↺ 新箱子</h2>
            <p>换一个新的空箱子重新开始？现在这个箱子会被清空。</p>
            <div className="eco-row">
              <Button onClick={() => setConfirm(false)}>取消</Button>
              <Button variant="danger" onClick={restart}>
                新箱子
              </Button>
            </div>
          </div>
        </div>
      )}
    </AppShell>
  );
}
