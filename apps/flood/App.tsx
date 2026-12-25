import { tx } from '../../shared/i18n';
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
  weatherIcon,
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
  { id: 'raise', label: tx('加高', 'Raise'), hint: tx(`填土加高一格，筑堤用。${COST.raise} 钱`, `Raise the ground one step, to build levees (cost: ${COST.raise})`) },
  { id: 'dig', label: tx('挖低', 'Dig'), hint: tx(`挖低一格，开河道用；挖坝会拆坝。${COST.dig} 钱`, `Lower one step, to cut channels; on a dam it removes the dam (cost: ${COST.dig})`) },
  { id: 'dam', label: tx('筑坝', 'Dam'), hint: tx(`筑一段高 4 格的水坝，坝后蓄水成水库。${COST.dam} 钱`, `Build a dam 4 steps high; water collects behind it as a reservoir (cost: ${COST.dam})`) },
  { id: 'gate', label: tx('闸门', 'Gate'), hint: tx('点坝开关闸门。开闸放水会经过水轮机发电，水头越高电越多。免费', 'Tap a dam to open or close its gate. Released water drives a turbine: the higher the water, the more power. Free') },
];

const LEGEND_H = 20;
const ZOOMS = [1, 1.5, 2.2, 3];
const START_MSG = tx('点地图选一格，再点下面的工具；也可以先选工具，再连续点格子。', 'Tap a cell, then a tool below. Or pick a tool first and tap cells one after another.');
/** The very first line a new player sees: one thing to do. */
const FIRST_MSG = tx('保住房子，撑过雨季。先点「加高」，再点河边的格子筑堤；准备好了就过一天。', 'Keep the houses standing until the rains end. Tap “Raise”, then cells by the river, then run the day.');

function describe(w: World, i: number): string {
  const c = w.cells[i];
  const parts = [tx(`这格地面高 ${Math.round(c.ground)}`, `Ground height ${Math.round(c.ground)}`)];
  if (c.soft !== undefined) parts.push(tx('是山崩的土石，水漫过就会被冲走', 'landslide rubble, washed away once water flows over it'));
  if (c.dam) parts.push(tx(`坝高 ${c.dam}（${c.gateOpen ? '开闸' : '关闸'}）`, `dam height ${c.dam} (${c.gateOpen ? 'gate open' : 'gate closed'})`));
  if (c.water > 0.05) parts.push(tx(`水深 ${c.water.toFixed(1)}`, `water depth ${c.water.toFixed(1)}`));
  if (c.house > 0) parts.push(c.house === HOUSE_HP ? tx('有房子', 'house here') : tx('房子进过水', 'house has been flooded'));
  if (c.house < 0) parts.push(tx('房子已冲毁', 'house destroyed'));
  return parts.join(tx('，', ', ')) + tx('。', '. ');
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
    if (t === 'gate') setMsg(c.gateOpen ? tx('开闸：水从坝下流过，带动水轮机发电。', 'Gate open: water runs out under the dam and drives the turbine.') : tx('关闸：坝后开始蓄水。', 'Gate closed: water starts to collect behind the dam.'));
    else if (t === 'dam') setMsg(tx('坝筑好了，默认关闸蓄水。用「闸门」开闸发电。', 'Dam built, gate closed so it fills up. Use “Gate” to open it and make power.'));
    else setMsg(tx(`${describe(world, i)}（💰 剩 ${world.coins}）`, `${describe(world, i)} (💰 ${world.coins} left)`));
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
    setMsg(tx(`${describe(worldRef.current, i)} 点下面的工具来改造这格，再点这格取消选择。`, `${describe(worldRef.current, i)} Pick a tool below to change this cell, or tap it again to deselect.`));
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
      setMsg(sel !== null ? tx(`${describe(worldRef.current, sel)} 点工具改造这格。`, `${describe(worldRef.current, sel)} Pick a tool to change this cell.`) : START_MSG);
      return;
    }
    if (!tool && sel !== null) {
      // A cell is selected: the tool acts on it right away.
      actAt(t, sel);
      return;
    }
    setTool(t);
    setSel(null);
    setMsg(tx(`${TOOLS.find((x) => x.id === t)!.hint}。现在点地图上的格子；再点「${TOOLS.find((x) => x.id === t)!.label}」取消。`, `${TOOLS.find((x) => x.id === t)!.hint}. Now tap cells on the map, or tap “${TOOLS.find((x) => x.id === t)!.label}” again to cancel.`));
  };

  const undo = () => {
    const prev = undoRef.current.pop();
    if (!prev) return;
    worldRef.current = prev;
    setMsg(tx('撤销了一步。', 'Took back one step.'));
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
    setMsg(tx(`${worldRef.current.log[0]}（点 ? 看这一关的提示）`, `${worldRef.current.log[0]} (Tap ? for tips on this level)`));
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
      title={tx("洪水来了", 'Flood')}
      actions={
        <>
          <Button variant="ghost" onClick={() => setPicking(true)}>{tx('选关', 'Levels')}</Button>
          <Button variant="ghost" onClick={() => setHelp(true)} aria-label={tx("玩法说明", 'How to play')}>
            ?
          </Button>
        </>
      }
    >
      <div className="fl">
        <div className="fl-stats">
          <span>{tx(<>
            {level.name} 第 <b>{Math.min(w.day, w.days)}</b>/{w.days} 天
          </>, <>{level.name} · Day <b>{Math.min(w.day, w.days)}</b>/{w.days}</>)}</span>
          <span>💰 {w.coins}</span>
          <span>
            🏠 {left}/{w.housesStart}
          </span>
          <span>⚡ {w.energyTotal.toFixed(0)}</span>
        </div>
        {!w.over && (
          <div className="fl-forecast" aria-label={tx("天气预报", 'Weather forecast')}>
            {forecast.map((f, k) => (
              <div key={f.day} className={k === 0 ? 'fl-fc fl-fc--now' : 'fl-fc'}>
                {k === 0 ? tx('今天', 'Today') : k === 1 ? tx('明天', 'Tomorrow') : tx('后天', 'In 2 days')} {weatherIcon(f.q)}
                {f.name} <span className="fl-muted">{f.q}</span>
                {f.sea !== null && f.sea > 0 && <span className="fl-sea">{tx(<> 潮{f.sea}</>, <> tide {f.sea}</>)}</span>}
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
            <button type="button" onClick={() => setMode(mode === 'iso' ? 'top' : 'iso')} aria-label={mode === 'iso' ? tx('俯视', 'Top view') : tx('立体', '3D')}>
              {mode === 'iso' ? tx('俯视', 'Top view') : tx('立体', '3D')}
            </button>
            {mode === 'iso' && (
              <button type="button" onClick={() => setRot((rot + 1) % 4)} aria-label={tx("转视角", 'Rotate view')}>
                ⟳
              </button>
            )}
          </div>
          <div className="fl-overlay">
            <button type="button" onClick={() => setZoom(Math.min(ZOOMS.length - 1, zoom + 1))} disabled={zoom >= ZOOMS.length - 1} aria-label={tx("放大", 'Zoom in')}>
              ＋
            </button>
            <button type="button" onClick={() => setZoom(Math.max(0, zoom - 1))} disabled={zoom === 0} aria-label={tx("缩小", 'Zoom out')}>
              －
            </button>
          </div>
          <div className="fl-legend">{tx(<>
            {w.sea && (seaLevel(w) ?? 0) >= 1 ? `海潮 ${seaLevel(w)}，橙箭头处倒灌` : '白点来水，只从蓝箭头流出'} · 房子进水 {HOUSE_HP} 次就冲毁
          </>, <>{w.sea && (seaLevel(w) ?? 0) >= 1 ? `Tide ${seaLevel(w)}, sea flows in at the orange arrows` : 'Water enters at the white dots and leaves only at the blue arrows'} · A house flooded {HOUSE_HP} times is destroyed</>)}</div>
        </div>
        <p className="fl-msg" aria-live="polite">
          {msg}
        </p>
        <div className="fl-tools" role="radiogroup" aria-label={tx("工具", 'Tools')}>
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
          <button type="button" className="fl-tool" onClick={undo} disabled={!undoRef.current.length || running}>{tx('撤销', 'Undo')}</button>
        </div>
        {w.over ? (
          <div className="fl-end">
            <div className="fl-stars" aria-label={tx(`${st} 星`, `${st} stars`)}>
              {STARS(st)}
            </div>
            <p>{tx(<>
              {w.days} 天过去，洪水退了。保住 {left}/{w.housesStart} 座房子，发电 {w.energyTotal.toFixed(0)}。
            </>, <>After {w.days} days the flood is gone. You saved {left} of {w.housesStart} houses and made {w.energyTotal.toFixed(0)} units of power.</>)}</p>
            <p className="fl-muted">{tx(<>
              三星：房子一座不少{w.energyGoal > 0 && `，并且发电 ≥ ${w.energyGoal}`}。
              {best[w.level] && ` 最好成绩：${best[w.level].stars} 星，保住 ${best[w.level].houses} 座。`}
            </>, <>Three stars: lose no house{w.energyGoal > 0 && ` and make at least ${w.energyGoal} power`}.
              {best[w.level] && ` Your best: ${best[w.level].stars} stars, ${best[w.level].houses} houses saved.`}</>)}</p>
            <div className="fl-end-row">
              <Button onClick={restart}>{tx('再来一局', 'Play again')}</Button>
              {next ? (
                <Button variant="primary" onClick={() => startLevel(next.id)}>{tx(<>
                  下一关：{next.name}
                </>, <>Next level: {next.name}</>)}</Button>
              ) : (
                <Button variant="primary" onClick={() => setPicking(true)}>{tx('选关', 'Levels')}</Button>
              )}
            </div>
          </div>
        ) : (
          <Button variant="primary" className="fl-go" onClick={nextDay} disabled={running}>
            {running ? tx('水来了……', 'Here comes the water…') : tx(`过一天 ▶（${weatherName(dayInflow(w))}）`, `Run the day ▶ (${weatherName(dayInflow(w))})`)}
          </Button>
        )}
      </div>
      <div className="fl-more">
        <details className="fl-log">
          <summary>{tx('水情记录', 'Water log')}</summary>
          <ul>
            {w.log.map((l, k) => (
              <li key={k}>{l}</li>
            ))}
          </ul>
        </details>
        {!w.over && (
          <Button variant="ghost" onClick={restart}>{tx('重新开始', 'Restart')}</Button>
        )}
      </div>
      {picking && !help && (
        <div className="fl-dialog" role="dialog" aria-modal="true" aria-label={tx("选关", 'Levels')}>
          <div className="fl-dialog__box">
            <h2>{tx('选关', 'Levels')}</h2>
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
            <p className="fl-muted">{tx('选一关会从头开始这一关。', 'Choosing a level starts it from the beginning.')}</p>
            <Button onClick={() => setPicking(false)}>{saved || w.day > 1 ? tx('继续当前这局', 'Back to the current game') : tx('关闭', 'Close')}</Button>
          </div>
        </div>
      )}
      {help && (
        <div className="fl-dialog" role="dialog" aria-modal="true" aria-label={tx("玩法说明", 'How to play')}>
          <div className="fl-dialog__box">
            <h2>{tx('洪水来了', 'Flood')}</h2>
            <p>{tx('上游每天来水，雨季会有洪峰。每关要撑过几十天的天气，保护村子里的房子。', 'Water comes from upstream every day, with flood peaks in the rainy season. Get through dozens of days of weather and protect the village houses.')}</p>
            <p className="fl-level-tip">
              <b>{tx(<>
                第 {levelIndex + 1} 关 {level.name}
              </>, <>Level {levelIndex + 1} {level.name}</>)}</b>
              {tx('：', ': ')}{level.intro} {level.tip}
            </p>
            <ul>
              <li>{tx(<>
                <b>加高</b>：在房子和河之间筑堤，把水挡在河道里。
              </>, <><b>Raise</b>: build levees between the houses and the river to keep the water in its bed.</>)}</li>
              <li>{tx(<>
                <b>挖低</b>：开挖河道，让水更快流走，或者引到没人的地方。
              </>, <><b>Dig</b>: deepen the river so water leaves faster, or lead it somewhere empty.</>)}</li>
              <li>{tx(<>
                <b>筑坝</b>：上游有一段窄峡谷，在河上筑坝，坝后蓄成水库，挡住洪峰。坝两边要加高到和坝一样高，不然水会绕过去。
              </>, <><b>Dam</b>: upstream there is a narrow gorge. A dam across the river there makes a reservoir that holds back the peak. Raise both sides as high as the dam, or the water will go around it.</>)}</li>
              <li>{tx(<>
                <b>闸门</b>：开闸放水，水流过水轮机发电，每 {ENERGY_PER_COIN} 度电多 1 块钱收入。水库越满，水头越高，发电越多。
              </>, <><b>Gate</b>: open it to release water through the turbine. Every {ENERGY_PER_COIN} units of power earn 1 more coin. The fuller the reservoir, the higher the head and the more power you get.</>)}</li>
            </ul>
            <p>{tx('房子被水淹过三分之一格深就进水，进水两次就冲毁。每天基本收入 3 块钱。看天气预报，暴雨前关闸蓄洪、加固堤防。', 'A house floods when the water around it is a third of a step deep, and is destroyed the second time. You earn 3 coins a day. Watch the forecast: before a storm, close the gates and strengthen the levees.')}</p>
            <p className="fl-muted">{tx('「俯视」视图里可以拖动手指连续加高或挖低。', 'In “Top view” you can drag your finger to raise or dig many cells in a row.')}</p>
            <Button variant="primary" onClick={closeHelp}>{tx('知道了', 'Got it')}</Button>
          </div>
        </div>
      )}
    </AppShell>
  );
}
