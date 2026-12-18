import { useEffect, useRef, useState } from 'react';
import { createStorage } from '../../shared/storage';
import { AppShell, Button } from '../../shared/ui';
import { Sfx } from './audio';
import { World } from './engine';
import { LEVEL } from './level';
import { Renderer } from './render';
import './rush.css';

const storage = createStorage('xiaobing-rush');
const STEP = 1 / 60;
/** One sound player for the whole page; it survives restarts. */
const sfx = new Sfx();

interface Result {
  won: boolean;
  stars: number;
  left: number;
  peak: number;
}

type Screen = 'menu' | 'intro' | 'play';

export function App() {
  const [screen, setScreen] = useState<Screen>('menu');
  const [best, setBest] = useState(() => storage.get<number>('best', 0));
  const [run, setRun] = useState(0);
  const [paused, setPaused] = useState(false);
  const [muted, setMuted] = useState(() => storage.get<boolean>('muted', false));
  useEffect(() => {
    sfx.muted = muted;
    storage.set('muted', muted);
  }, [muted]);

  const finish = (r: Result) => {
    if (r.won && r.stars > best) {
      storage.set('best', r.stars);
      setBest(r.stars);
    }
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
          onStart={() => {
            sfx.unlock();
            setScreen('intro');
          }}
        />
      )}
      {screen === 'intro' && (
        <Intro
          onGo={() => {
            sfx.unlock();
            setPaused(false);
            setRun((n) => n + 1);
            setScreen('play');
          }}
        />
      )}
      {screen === 'play' && (
        <Field
          key={run}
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

function Menu({ best, onStart }: { best: number; onStart: () => void }) {
  return (
    <div className="xr-menu">
      <div className="xr-menu__art" aria-hidden="true">
        <span className="xr-gate xr-gate--good">步兵 ×2</span>
        <span className="xr-gate xr-gate--good">弓兵 +4</span>
      </div>
      <p className="xr-lead">带着一队小兵一路往前冲：点屏幕指挥走位，挑门加人，弓兵放箭，步兵拼刀，最后打倒敌将。</p>
      <div className="xr-level">
        <div>
          <strong>第一关 · {LEVEL.name}</strong>
          <div className="xr-muted">{LEVEL.year}</div>
        </div>
        <div className="xr-stars" aria-label={`最好成绩 ${best} 星`}>
          {[1, 2, 3].map((i) => (
            <span key={i} className={i <= best ? 'on' : ''}>
              ★
            </span>
          ))}
        </div>
      </div>
      <Button variant="primary" className="xr-big" onClick={onStart}>
        出发
      </Button>
      <p className="xr-muted xr-small">更多关卡以后再加。</p>
    </div>
  );
}

function Intro({ onGo }: { onGo: () => void }) {
  return (
    <article className="xr-intro">
      <p className="xr-muted">
        {LEVEL.year} · {LEVEL.name}
      </p>
      {LEVEL.intro.map((p, i) => (
        <p key={i}>{p}</p>
      ))}
      <Button variant="primary" className="xr-big" onClick={onGo}>
        开战
      </Button>
    </article>
  );
}

interface FieldProps {
  paused: boolean;
  onPause: (p: boolean) => void;
  onFinish: (r: Result) => void;
  onRetry: () => void;
  onMenu: () => void;
}

function Field({ paused, onPause, onFinish, onRetry, onMenu }: FieldProps) {
  const boxRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const pausedRef = useRef(paused);
  const finishRef = useRef(onFinish);
  const [result, setResult] = useState<Result | null>(null);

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
    const world = new World(LEVEL);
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
      if (!done && world.status !== 'playing') {
        done = true;
        const r = { won: world.status === 'won', stars: world.stars(), left: world.soldiers.length, peak: world.peak };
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
  }, []);

  return (
    <div className="xr-field" ref={boxRef}>
      <canvas ref={canvasRef} className="xr-canvas" aria-label="战场：点击或拖动指挥队伍" tabIndex={0} />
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
          </div>
        </div>
      )}
      {result && (
        <div className="xr-overlay">
          <div className="xr-card">
            <h2>{result.won ? '渠帅授首！' : '全军覆没'}</h2>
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
                剩 {LEVEL.stars[0]} 人两星，{LEVEL.stars[1]} 人三星。
              </p>
            )}
            {!result.won && <p className="xr-muted xr-small">黄旗敌阵会一直招兵，要早点冲进去砍倒旗手；躲开的敌人会从背后追上来。</p>}
            <Button variant="primary" className="xr-big" onClick={onRetry}>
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
