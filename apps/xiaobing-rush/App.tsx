import { useEffect, useRef, useState } from 'react';
import { createStorage } from '../../shared/storage';
import { AppShell, Button } from '../../shared/ui';
import { Sfx } from './audio';
import { World } from './engine';
import { LEVELS, type Level } from './level';
import { Renderer } from './render';
import { nextTip, tipText, type TipId } from './tips';
import './rush.css';

const storage = createStorage('xiaobing-rush');
const STEP = 1 / 60;
/** Seconds a tip stays up, and the quiet time after the opening hint about steering. */
const TIP_TIME = 4;
const TIP_FROM = 3;
/** One sound player for the whole page; it survives restarts. */
const sfx = new Sfx();

interface Result {
  won: boolean;
  title: string;
  stars: number;
  left: number;
  peak: number;
}

type Screen = 'menu' | 'intro' | 'play';

export function App() {
  const [screen, setScreen] = useState<Screen>('menu');
  // Best stars per level; the first version kept one number under 'best'.
  const [best, setBest] = useState<number[]>(() => storage.get<number[]>('stars', [storage.get<number>('best', 0)]));
  const [lv, setLv] = useState(0);
  const [run, setRun] = useState(0);
  const [paused, setPaused] = useState(false);
  const [muted, setMuted] = useState(() => storage.get<boolean>('muted', false));
  useEffect(() => {
    sfx.muted = muted;
    storage.set('muted', muted);
  }, [muted]);

  const finish = (r: Result) => {
    if (r.won && r.stars > (best[lv] ?? 0)) {
      const next = [...best];
      next[lv] = r.stars;
      storage.set('stars', next);
      setBest(next);
    }
  };
  const play = () => {
    sfx.unlock();
    setPaused(false);
    setRun((n) => n + 1);
    setScreen('play');
  };

  return (
    <AppShell
      title="小兵冲阵"
      actions={
        <>
          <Button
            variant="ghost"
            aria-label={muted ? '打开音效' : '关闭音效'}
            onClick={() => {
              sfx.unlock();
              setMuted((m) => !m);
            }}
          >
            {muted ? '🔇' : '🔊'}
          </Button>
          {screen === 'play' && (
            <Button variant="ghost" onClick={() => setPaused((p) => !p)}>
              {paused ? '继续' : '暂停'}
            </Button>
          )}
        </>
      }
    >
      {screen === 'menu' && (
        <Menu
          best={best}
          onPick={(i) => {
            sfx.unlock();
            setLv(i);
            setScreen('intro');
          }}
        />
      )}
      {screen === 'intro' && (
        <Intro level={LEVELS[lv]} onGo={play} />
      )}
      {screen === 'play' && (
        <Field
          key={run}
          level={LEVELS[lv]}
          onNext={
            lv + 1 < LEVELS.length
              ? () => {
                  setLv(lv + 1);
                  setScreen('intro');
                }
              : undefined
          }
          paused={paused}
          onPause={setPaused}
          onFinish={finish}
          onRetry={() => {
            setPaused(false);
            setRun((n) => n + 1);
          }}
          onMenu={() => setScreen('menu')}
        />
      )}
    </AppShell>
  );
}

function Menu({ best, onPick }: { best: number[]; onPick: (i: number) => void }) {
  return (
    <div className="xr-menu">
      <div className="xr-menu__art" aria-hidden="true">
        <span className="xr-gate xr-gate--good">步兵 ×2</span>
        <span className="xr-gate xr-gate--good">弓兵 +4</span>
      </div>
      <p className="xr-lead">点屏幕指挥走位，挑门加人，一路冲到敌将面前。</p>
      {LEVELS.map((level, i) => {
        // A level opens once the one before it has been won.
        const open = i === 0 || (best[i - 1] ?? 0) > 0;
        const stars = best[i] ?? 0;
        return (
          <button key={level.name} type="button" className="xr-level" disabled={!open} onClick={() => onPick(i)}>
            <div>
              <strong>
                第{'一二三四五六七八九'[i]}关 · {level.name}
              </strong>
              <div className="xr-muted">{open ? level.year : '🔒 打赢上一关解锁'}</div>
            </div>
            <div className="xr-stars" aria-label={`最好成绩 ${stars} 星`}>
              {[1, 2, 3].map((k) => (
                <span key={k} className={k <= stars ? 'on' : ''}>
                  ★
                </span>
              ))}
            </div>
          </button>
        );
      })}
    </div>
  );
}

function Intro({ level, onGo }: { level: Level; onGo: () => void }) {
  return (
    <article className="xr-intro">
      <p className="xr-muted">
        {level.year} · {level.name}
      </p>
      <p>{level.story}</p>
      <p className="xr-goal">
        <b>目标</b>：{level.goal}
      </p>
      <Button variant="primary" className="xr-big" onClick={onGo}>
        开战
      </Button>
      <Rules level={level} />
    </article>
  );
}

/** The full rules, for those who want them: folded in the briefing and on the pause card. */
function Rules({ level }: { level: Level }) {
  return (
    <details className="xr-rules">
      <summary>玩法细则</summary>
      {level.rules.map((p) => (
        <p key={p}>{p}</p>
      ))}
    </details>
  );
}

interface FieldProps {
  level: Level;
  onNext?: () => void;
  paused: boolean;
  onPause: (p: boolean) => void;
  onFinish: (r: Result) => void;
  onRetry: () => void;
  onMenu: () => void;
}

function Field({ level, onNext, paused, onPause, onFinish, onRetry, onMenu }: FieldProps) {
  const boxRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const pausedRef = useRef(paused);
  const finishRef = useRef(onFinish);
  const [result, setResult] = useState<Result | null>(null);
  const [tip, setTip] = useState<TipId | null>(null);

  useEffect(() => {
    pausedRef.current = paused;
  }, [paused]);
  useEffect(() => {
    finishRef.current = onFinish;
  }, [onFinish]);
  const onPauseRef = useRef(onPause);
  useEffect(() => {
    onPauseRef.current = onPause;
  }, [onPause]);

  useEffect(() => {
    const box = boxRef.current!;
    const canvas = canvasRef.current!;
    const world = new World(level);
    const view = new Renderer(canvas);

    const fit = () => {
      const r = box.getBoundingClientRect();
      world.viewH = view.resize(r.width, r.height);
    };
    fit();
    const ro = new ResizeObserver(fit);
    ro.observe(box);

    // Steering: tap or drag anywhere on the field.
    let dragging = false;
    const steer = (e: PointerEvent) => {
      const r = canvas.getBoundingClientRect();
      world.steer((e.clientX - r.left) / view.scale, (r.bottom - e.clientY) / view.scale);
    };
    const down = (e: PointerEvent) => {
      sfx.unlock();
      dragging = true;
      canvas.setPointerCapture(e.pointerId);
      steer(e);
    };
    const move = (e: PointerEvent) => dragging && steer(e);
    const up = () => (dragging = false);
    canvas.addEventListener('pointerdown', down);
    canvas.addEventListener('pointermove', move);
    canvas.addEventListener('pointerup', up);
    canvas.addEventListener('pointercancel', up);

    // Keyboard: arrows or WASD nudge the target point.
    const key = (e: KeyboardEvent) => {
      const k = e.key.toLowerCase();
      const d: Record<string, [number, number]> = {
        arrowleft: [-24, 0], a: [-24, 0], arrowright: [24, 0], d: [24, 0],
        arrowup: [0, 24], w: [0, 24], arrowdown: [0, -24], s: [0, -24],
      };
      if (!d[k]) return;
      e.preventDefault();
      world.steer(world.tx + d[k][0], world.tyScreen * world.viewH + d[k][1]);
    };
    window.addEventListener('keydown', key);

    const hide = () => document.hidden && onPauseRef.current(true);
    document.addEventListener('visibilitychange', hide);

    let raf = 0;
    let last = performance.now();
    let acc = 0;
    let done = false;
    const seen = new Set(storage.get<string[]>('tips', []));
    let tipUntil = TIP_FROM;
    const loop = (t: number) => {
      raf = requestAnimationFrame(loop);
      const dt = Math.min(0.1, (t - last) / 1000);
      last = t;
      if (!pausedRef.current) {
        acc += dt;
        while (acc >= STEP) {
          world.step(STEP);
          acc -= STEP;
        }
      }
      for (const s of world.sounds) sfx.play(s);
      world.sounds.length = 0;
      view.draw(world, t / 1000);
      if (world.time >= tipUntil) {
        const id = world.status === 'playing' ? nextTip(world, seen) : null;
        setTip(id);
        if (id) {
          seen.add(id);
          storage.set('tips', [...seen]);
          tipUntil = world.time + TIP_TIME;
        }
      }
      if (!done && world.status !== 'playing') {
        done = true;
        const r = { won: world.status === 'won', title: world.status === 'won' ? level.winTitle : '全军覆没', stars: world.stars(), left: world.soldiers.length, peak: world.peak };
        // Let the last puffs play before the result card.
        setTimeout(() => {
          finishRef.current(r);
          setResult(r);
        }, 700);
      }
    };
    raf = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      window.removeEventListener('keydown', key);
      document.removeEventListener('visibilitychange', hide);
    };
    // The level never changes for a mounted field: a new run remounts it.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div className="xr-field" ref={boxRef}>
      <canvas ref={canvasRef} className="xr-canvas" aria-label="战场：点击或拖动指挥队伍" tabIndex={0} />
      <div className="xr-tip" role="status">
        {tip && !result && <span key={tip}>{tipText(tip)}</span>}
      </div>
      {paused && !result && (
        <div className="xr-overlay">
          <div className="xr-card">
            <h2>暂停</h2>
            <Button variant="primary" className="xr-big" onClick={() => onPause(false)}>
              继续
            </Button>
            <Button className="xr-big" onClick={onRetry}>
              重新开始
            </Button>
            <Button variant="ghost" className="xr-big" onClick={onMenu}>
              回主菜单
            </Button>
            <Rules level={level} />
          </div>
        </div>
      )}
      {result && (
        <div className="xr-overlay">
          <div className="xr-card">
            <h2>{result.title}</h2>
            {result.won && (
              <div className="xr-stars xr-stars--big" aria-label={`${result.stars} 星`}>
                {[1, 2, 3].map((i) => (
                  <span key={i} className={i <= result.stars ? 'on' : ''}>
                    ★
                  </span>
                ))}
              </div>
            )}
            <p className="xr-muted">
              {result.won ? `剩下 ${result.left} 人，` : ''}最多时 {result.peak} 人
            </p>
            {result.won && result.stars < 3 && (
              <p className="xr-muted xr-small">
                剩 {level.stars[0]} 人两星，{level.stars[1]} 人三星。
              </p>
            )}
            {!result.won && <p className="xr-muted xr-small">{level.tip}</p>}
            {result.won && onNext && (
              <Button variant="primary" className="xr-big" onClick={onNext}>
                下一关
              </Button>
            )}
            <Button variant={result.won && onNext ? 'default' : 'primary'} className="xr-big" onClick={onRetry}>
              再来一次
            </Button>
            <Button variant="ghost" className="xr-big" onClick={onMenu}>
              回主菜单
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}
