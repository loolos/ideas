import { useCallback, useEffect, useRef, useState, type PointerEvent } from 'react';
import { createStorage } from '../../shared/storage';
import { AppShell, Button } from '../../shared/ui';
import { draw, layout, pick, type View, type ViewMode } from './render';
import {
  COST,
  HOUSE_HP,
  ENERGY_PER_COIN,
  SUBSTEPS,
  apply,
  canUse,
  cloneWorld,
  endDay,
  dayInflow,
  housesLeft,
  seaLevel,
  stars,
  substep,
  weatherName,
  type Tool,
  type World,
} from './sim';
import { LEVELS, levelById } from './levels';
import './flood.css';

const storage = createStorage('flood');
const SAVE_KEY = 'game-v2';
const BEST_KEY = 'best-v2';

type Best = Record<string, { stars: number; houses: number }>;

const TOOLS: Array<{ id: Tool; label: string; hint: string }> = [
  { id: 'raise', label: '加高', hint: `填土加高一格，筑堤用。${COST.raise} 钱` },
  { id: 'dig', label: '挖低', hint: `挖低一格，开河道用；挖坝会拆坝。${COST.dig} 钱` },
  { id: 'dam', label: '筑坝', hint: `筑一段高 4 格的水坝，坝后蓄水成水库。${COST.dam} 钱` },
  { id: 'gate', label: '闸门', hint: '点坝开关闸门。开闸放水会经过水轮机发电，水头越高电越多。免费' },
];

const LEGEND_H = 20;
const ZOOMS = [1, 1.5, 2.2, 3];
const START_MSG = '点地图选一格，再点下面的工具；也可以先选工具，再连续点格子。';
/** The very first line a new player sees: one thing to do. */
const FIRST_MSG = '保住房子，撑过雨季。先点「加高」，再点河边的格子筑堤；准备好了就过一天。';

function describe(w: World, i: number): string {
  const c = w.cells[i];
  const parts = [`这格地面高 ${Math.round(c.ground)}`];
  if (c.soft !== undefined) parts.push('是山崩的土石，水漫过就会被冲走');
  if (c.dam) parts.push(`坝高 ${c.dam}（${c.gateOpen ? '开闸' : '关闸'}）`);
  if (c.water > 0.05) parts.push(`水深 ${c.water.toFixed(1)}`);
  if (c.house > 0) parts.push(c.house === HOUSE_HP ? '有房子' : '房子进过水');
  if (c.house < 0) parts.push('房子已冲毁');
  return parts.join('，') + '。';
}

/** Widest canvas whose whole map fits in the board box. */
function fitWidth(mode: ViewMode, rot: number, w: number, h: number): number {
  let width = w;
  for (let k = 0; k < 4; k++) {
    const lh = layout({ mode, rot, width }).height;
    if (lh <= h) break;
    width = Math.floor(width * (h / lh));
  }
  return Math.max(160, width);
}

const WEATHER_ICON: Record<string, string> = { 晴: '☀️', 小雨: '🌦', 中雨: '🌧', 大雨: '⛈', 暴雨: '🌊' };

function loadGame(): World | null {
  const saved = storage.get<World | null>(SAVE_KEY, null);
  return saved && Array.isArray(saved.cells) && Array.isArray(saved.inflow) ? saved : null;
}

const STARS = (n: number) => '★'.repeat(n) + '☆'.repeat(3 - n);

const reduceMotion = () => window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

export function App() {
  const [saved] = useState(loadGame);
  const worldRef = useRef<World>(saved ?? LEVELS[0].build());
  const [picking, setPicking] = useState<boolean>(() => !saved && storage.get('seenHelp', false));
  const [, setTick] = useState(0);
  const rerender = useCallback(() => setTick((t) => t + 1), []);
  const [tool, setTool] = useState<Tool | null>(null);
  const [zoom, setZoom] = useState(0);
  const [mode, setMode] = useState<ViewMode>('iso');
  const [rot, setRot] = useState(0);
  const [box, setBox] = useState({ w: 340, h: 300 });
  const [sel, setSel] = useState<number | null>(null);
  const [msg, setMsg] = useState(() => (saved ? START_MSG : FIRST_MSG));
  const [running, setRunning] = useState(false);
  const [help, setHelp] = useState(false);
  const [best, setBest] = useState(() => storage.get<Best>(BEST_KEY, {}));
  const undoRef = useRef<World[]>([]);
  const maxDepthRef = useRef<Float32Array | null>(null);
  const wrapRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const dragRef = useRef<{ last: number; x: number; y: number; moved: boolean } | null>(null);
  const scrollRef = useRef<HTMLDivElement>(null);

  const w = worldRef.current;
  const width = Math.floor(fitWidth(mode, rot, box.w, box.h - LEGEND_H) * ZOOMS[zoom]);
  const view: View = { mode, rot, width };

  useEffect(() => {
    const el = wrapRef.current;
    if (!el) return;
    const ro = new ResizeObserver(() => setBox({ w: Math.floor(el.clientWidth), h: Math.floor(el.clientHeight) }));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const paint = useCallback(() => {
    const cv = canvasRef.current;
    if (!cv) return;
    const v: View = { mode, rot, width };
    const L = layout(v);
    const dpr = window.devicePixelRatio || 1;
    if (cv.width !== Math.round(width * dpr) || cv.height !== Math.round(L.height * dpr)) {
      cv.width = Math.round(width * dpr);
      cv.height = Math.round(L.height * dpr);
      cv.style.width = `${width}px`;
      cv.style.height = `${L.height}px`;
    }
    const ctx = cv.getContext('2d');
    if (!ctx) return;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    draw(ctx, worldRef.current, v, sel, maxDepthRef.current);
  }, [mode, rot, width, sel]);

  useEffect(paint);

  // Keep the view centred when zooming.
  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;
    el.scrollLeft = (el.scrollWidth - el.clientWidth) / 2;
    el.scrollTop = (el.scrollHeight - el.clientHeight) / 2;
  }, [zoom, mode]);

  const actAt = (t: Tool, i: number) => {
    const world = worldRef.current;
    const why = canUse(world, t, i);
    setSel(i);
    if (why) {
      setMsg(why);
      return;
    }
    undoRef.current.push(cloneWorld(world));
    apply(world, t, i);
    const c = world.cells[i];
    if (t === 'gate') setMsg(c.gateOpen ? '开闸：水从坝下流过，带动水轮机发电。' : '关闸：坝后开始蓄水。');
    else if (t === 'dam') setMsg('坝筑好了，默认关闸蓄水。用「闸门」开闸发电。');
    else setMsg(`${describe(world, i)}（💰 剩 ${world.coins}）`);
    rerender();
  };

  /** Tap on the map: with a tool, use it; without, select the cell. */
  const tapAt = (i: number) => {
    if (tool) {
      actAt(tool, i);
      return;
    }
    if (sel === i) {
      setSel(null);
      setMsg(START_MSG);
      return;
    }
    setSel(i);
    setMsg(`${describe(worldRef.current, i)} 点下面的工具来改造这格，再点这格取消选择。`);
  };

  const cellAt = (e: PointerEvent<HTMLCanvasElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    return pick(worldRef.current, view, e.clientX - r.left, e.clientY - r.top);
  };

  const paints = tool === 'raise' || tool === 'dig';

  const onDown = (e: PointerEvent<HTMLCanvasElement>) => {
    if (running) return;
    const i = cellAt(e);
    if (i === null) return;
    dragRef.current = { last: i, x: e.clientX, y: e.clientY, moved: false };
    // At normal size a raise/dig drag paints; when zoomed, touch drags scroll the map.
    if (paints && (zoom === 0 || e.pointerType === 'mouse')) {
      e.currentTarget.setPointerCapture(e.pointerId);
      dragRef.current.moved = true;
      tapAt(i);
    }
  };

  const onMove = (e: PointerEvent<HTMLCanvasElement>) => {
    const d = dragRef.current;
    if (!d) return;
    if (!d.moved && Math.hypot(e.clientX - d.x, e.clientY - d.y) > 8) d.moved = true;
    if (!paints || !e.currentTarget.hasPointerCapture(e.pointerId)) return;
    const i = cellAt(e);
    if (i === null || i === d.last) return;
    d.last = i;
    tapAt(i);
  };

  const onUp = (e: PointerEvent<HTMLCanvasElement>) => {
    const d = dragRef.current;
    dragRef.current = null;
    if (!d || d.moved || running) return;
    const i = cellAt(e);
    if (i !== null) tapAt(i);
  };

  const onCancel = () => {
    dragRef.current = null;
  };

  const pressTool = (t: Tool) => {
    if (tool === t) {
      setTool(null);
      setMsg(sel !== null ? `${describe(worldRef.current, sel)} 点工具改造这格。` : START_MSG);
      return;
    }
    if (!tool && sel !== null) {
      // A cell is selected: the tool acts on it right away.
      actAt(t, sel);
      return;
    }
    setTool(t);
    setSel(null);
    setMsg(`${TOOLS.find((x) => x.id === t)!.hint}。现在点地图上的格子；再点「${TOOLS.find((x) => x.id === t)!.label}」取消。`);
  };

  const undo = () => {
    const prev = undoRef.current.pop();
    if (!prev) return;
    worldRef.current = prev;
    setMsg('撤销了一步。');
    rerender();
  };

  const finishDay = (depth: Float32Array) => {
    const world = worldRef.current;
    endDay(world, depth);
    storage.set('seenHelp', true);
    undoRef.current = [];
    storage.set(SAVE_KEY, world);
    setMsg(world.log[0]);
    if (world.over) {
      const st = stars(world);
      const left = housesLeft(world);
      const old = best[world.level];
      if (!old || st > old.stars || (st === old.stars && left > old.houses)) {
        const b = { ...best, [world.level]: { stars: st, houses: left } };
        storage.set(BEST_KEY, b);
        setBest(b);
      }
    }
    setRunning(false);
    rerender();
  };

  const nextDay = () => {
    const world = worldRef.current;
    if (running || world.over) return;
    setSel(null);
    setRunning(true);
    const depth = new Float32Array(world.cells.length);
    maxDepthRef.current = depth;
    const step = () => {
      substep(world);
      world.cells.forEach((c, i) => {
        if (c.water > depth[i]) depth[i] = c.water;
      });
    };
    if (reduceMotion()) {
      for (let s = 0; s < SUBSTEPS; s++) step();
      finishDay(depth);
      return;
    }
    let done = 0;
    const frame = () => {
      for (let k = 0; k < 3 && done < SUBSTEPS; k++, done++) step();
      paint();
      if (done < SUBSTEPS) requestAnimationFrame(frame);
      else finishDay(depth);
    };
    requestAnimationFrame(frame);
  };

  const startLevel = (id: string) => {
    worldRef.current = levelById(id).build();
    undoRef.current = [];
    maxDepthRef.current = null;
    storage.set(SAVE_KEY, worldRef.current);
    setSel(null);
    setTool(null);
    setPicking(false);
    setMsg(`${worldRef.current.log[0]}（点 ? 看这一关的提示）`);
    rerender();
  };

  const restart = () => startLevel(worldRef.current.level);

  const closeHelp = () => setHelp(false);

  const forecast = [0, 1, 2]
    .map((k) => w.day + k)
    .filter((d) => d <= w.days)
    .map((d) => ({ day: d, q: dayInflow(w, d), sea: seaLevel(w, d), name: weatherName(dayInflow(w, d)) }));
  const level = levelById(w.level);
  const levelIndex = LEVELS.indexOf(level);
  const next = LEVELS[levelIndex + 1];
  const left = housesLeft(w);
  const st = w.over ? stars(w) : 0;

  return (
    <AppShell
      title="洪水来了"
      actions={
        <>
          <Button variant="ghost" onClick={() => setPicking(true)}>
            选关
          </Button>
          <Button variant="ghost" onClick={() => setHelp(true)} aria-label="玩法说明">
            ?
          </Button>
        </>
      }
    >
      <div className="fl">
        <div className="fl-stats">
          <span>
            {level.name} 第 <b>{Math.min(w.day, w.days)}</b>/{w.days} 天
          </span>
          <span>💰 {w.coins}</span>
          <span>
            🏠 {left}/{w.housesStart}
          </span>
          <span>⚡ {w.energyTotal.toFixed(0)}</span>
        </div>
        {!w.over && (
          <div className="fl-forecast" aria-label="天气预报">
            {forecast.map((f, k) => (
              <div key={f.day} className={k === 0 ? 'fl-fc fl-fc--now' : 'fl-fc'}>
                {k === 0 ? '今天' : k === 1 ? '明天' : '后天'} {WEATHER_ICON[f.name]}
                {f.name} <span className="fl-muted">{f.q}</span>
                {f.sea !== null && f.sea > 0 && <span className="fl-sea"> 潮{f.sea}</span>}
              </div>
            ))}
          </div>
        )}
        <div className="fl-board" ref={wrapRef}>
          <div className="fl-scroll" ref={scrollRef}>
            <canvas
              ref={canvasRef}
              className="fl-canvas"
              style={{ touchAction: zoom ? 'pan-x pan-y' : 'none' }}
              onPointerDown={onDown}
              onPointerMove={onMove}
              onPointerUp={onUp}
              onPointerCancel={onCancel}
            />
          </div>
          <div className="fl-overlay fl-overlay--left">
            <button type="button" onClick={() => setMode(mode === 'iso' ? 'top' : 'iso')} aria-label={mode === 'iso' ? '俯视' : '立体'}>
              {mode === 'iso' ? '俯视' : '立体'}
            </button>
            {mode === 'iso' && (
              <button type="button" onClick={() => setRot((rot + 1) % 4)} aria-label="转视角">
                ⟳
              </button>
            )}
          </div>
          <div className="fl-overlay">
            <button type="button" onClick={() => setZoom(Math.min(ZOOMS.length - 1, zoom + 1))} disabled={zoom >= ZOOMS.length - 1} aria-label="放大">
              ＋
            </button>
            <button type="button" onClick={() => setZoom(Math.max(0, zoom - 1))} disabled={zoom === 0} aria-label="缩小">
              －
            </button>
          </div>
          <div className="fl-legend">
            {w.sea && (seaLevel(w) ?? 0) >= 1 ? `海潮 ${seaLevel(w)}，橙箭头处倒灌` : '白点来水，只从蓝箭头流出'} · 房子进水 {HOUSE_HP} 次就冲毁
          </div>
        </div>
        <p className="fl-msg" aria-live="polite">
          {msg}
        </p>
        <div className="fl-tools" role="radiogroup" aria-label="工具">
          {TOOLS.map((t) => (
            <button
              key={t.id}
              type="button"
              role="radio"
              aria-checked={tool === t.id}
              className={tool === t.id ? 'fl-tool fl-tool--on' : 'fl-tool'}
              onClick={() => pressTool(t.id)}
            >
              {t.label}
              {t.id !== 'gate' && <small>{COST[t.id]}</small>}
            </button>
          ))}
          <button type="button" className="fl-tool" onClick={undo} disabled={!undoRef.current.length || running}>
            撤销
          </button>
        </div>
        {w.over ? (
          <div className="fl-end">
            <div className="fl-stars" aria-label={`${st} 星`}>
              {STARS(st)}
            </div>
            <p>
              {w.days} 天过去，洪水退了。保住 {left}/{w.housesStart} 座房子，发电 {w.energyTotal.toFixed(0)}。
            </p>
            <p className="fl-muted">
              三星：房子一座不少{w.energyGoal > 0 && `，并且发电 ≥ ${w.energyGoal}`}。
              {best[w.level] && ` 最好成绩：${best[w.level].stars} 星，保住 ${best[w.level].houses} 座。`}
            </p>
            <div className="fl-end-row">
              <Button onClick={restart}>再来一局</Button>
              {next ? (
                <Button variant="primary" onClick={() => startLevel(next.id)}>
                  下一关：{next.name}
                </Button>
              ) : (
                <Button variant="primary" onClick={() => setPicking(true)}>
                  选关
                </Button>
              )}
            </div>
          </div>
        ) : (
          <Button variant="primary" className="fl-go" onClick={nextDay} disabled={running}>
            {running ? '水来了……' : `过一天 ▶（${weatherName(dayInflow(w))}）`}
          </Button>
        )}
      </div>
      <div className="fl-more">
        <details className="fl-log">
          <summary>水情记录</summary>
          <ul>
            {w.log.map((l, k) => (
              <li key={k}>{l}</li>
            ))}
          </ul>
        </details>
        {!w.over && (
          <Button variant="ghost" onClick={restart}>
            重新开始
          </Button>
        )}
      </div>
      {picking && !help && (
        <div className="fl-dialog" role="dialog" aria-modal="true" aria-label="选关">
          <div className="fl-dialog__box">
            <h2>选关</h2>
            <ul className="fl-levels">
              {LEVELS.map((l, k) => (
                <li key={l.id}>
                  <button type="button" className="fl-level" onClick={() => startLevel(l.id)}>
                    <span className="fl-level__name">
                      {k + 1}. {l.name}
                      <span className="fl-level__stars">{best[l.id] ? STARS(best[l.id].stars) : ''}</span>
                    </span>
                    <span className="fl-muted">{l.short}</span>
                  </button>
                </li>
              ))}
            </ul>
            <p className="fl-muted">选一关会从头开始这一关。</p>
            <Button onClick={() => setPicking(false)}>{saved || w.day > 1 ? '继续当前这局' : '关闭'}</Button>
          </div>
        </div>
      )}
      {help && (
        <div className="fl-dialog" role="dialog" aria-modal="true" aria-label="玩法说明">
          <div className="fl-dialog__box">
            <h2>洪水来了</h2>
            <p>上游每天来水，雨季会有洪峰。每关要撑过几十天的天气，保护村子里的房子。</p>
            <p className="fl-level-tip">
              <b>
                第 {levelIndex + 1} 关 {level.name}
              </b>
              ：{level.intro} {level.tip}
            </p>
            <ul>
              <li>
                <b>加高</b>：在房子和河之间筑堤，把水挡在河道里。
              </li>
              <li>
                <b>挖低</b>：开挖河道，让水更快流走，或者引到没人的地方。
              </li>
              <li>
                <b>筑坝</b>：上游有一段窄峡谷，在河上筑坝，坝后蓄成水库，挡住洪峰。坝两边要加高到和坝一样高，不然水会绕过去。
              </li>
              <li>
                <b>闸门</b>：开闸放水，水流过水轮机发电，每 {ENERGY_PER_COIN} 度电多 1 块钱收入。水库越满，水头越高，发电越多。
              </li>
            </ul>
            <p>房子被水淹过三分之一格深就进水，进水两次就冲毁。每天基本收入 3 块钱。看天气预报，暴雨前关闸蓄洪、加固堤防。</p>
            <p className="fl-muted">「俯视」视图里可以拖动手指连续加高或挖低。</p>
            <Button variant="primary" onClick={closeHelp}>
              知道了
            </Button>
          </div>
        </div>
      )}
    </AppShell>
  );
}
