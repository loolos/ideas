import { useEffect, useRef, useState, type KeyboardEvent, type PointerEvent } from 'react';
import { makeT, useLang } from '../../shared/i18n';
import { createStorage } from '../../shared/storage';
import { AppShell, Button } from '../../shared/ui';
import { drawFrame, drawTerrain } from './render';
import { G, H, Sim, TICKS_PER_SEC, W, type FoodKind, type LogEntry, type Stats } from './sim';
import './ants.css';

const storage = createStorage('ant-colony');
const SAVE_KEY = 'colony';
const SPEEDS = [1, 4, 16];

const strings = {
  title: { en: 'Ant Colony', zh: '蚁巢' },
  day: { en: 'Day', zh: '第' },
  dayAfter: { en: '', zh: '天' },
  workers: { en: 'Workers', zh: '工蚁' },
  eggs: { en: 'Eggs', zh: '卵' },
  larvae: { en: 'Larvae', zh: '幼虫' },
  pupae: { en: 'Pupae', zh: '蛹' },
  stock: { en: 'Stored food', zh: '储粮' },
  nurse: { en: 'Nursing', zh: '育幼' },
  dig: { en: 'Digging', zh: '挖掘' },
  forage: { en: 'Foraging', zh: '觅食' },
  rest: { en: 'Resting', zh: '休息' },
  crumb: { en: 'Crumb', zh: '面包屑' },
  sugar: { en: 'Sugar', zh: '方糖' },
  insect: { en: 'Insect', zh: '小虫' },
  pause: { en: 'Pause', zh: '暂停' },
  play: { en: 'Play', zh: '继续' },
  labels: { en: 'Labels', zh: '标注' },
  restart: { en: 'New colony', zh: '新蚁群' },
  sure: { en: 'Tap again to restart', zh: '再点一次重开' },
  hint: {
    en: 'Tap above the ground to drop the chosen food.',
    zh: '点地面以上的天空，投下选中的食物。',
  },
  full: { en: 'Too much food lying around already.', zh: '地上的食物太多啦，等蚂蚁搬一搬。' },
  about: { en: 'How the colony works', zh: '蚂蚁们在做什么' },
};

const EVENTS: Record<string, [string, string]> = {
  land: ['A young queen lands after her mating flight.', '一只婚飞归来的蚁后落了地。'],
  dig: ['The queen sheds her wings and starts digging.', '蚁后脱掉翅膀，开始挖洞。'],
  sealed: ['She seals the entrance and lives on her reserves.', '蚁后封住洞口，靠体内储备独自建巢。'],
  eggs: ['The first eggs are laid.', '产下了第一批卵。'],
  worker: ['The first worker has hatched!', '第一只工蚁羽化了！'],
  opened: ['Workers dig the entrance open and go out to forage.', '工蚁挖开洞口，开始外出觅食。'],
  room: ['A new chamber is planned: ', '开始挖新房间：'],
  found: ['Foragers found your food and lay a scent trail.', '觅食蚁发现了你投的食物，留下信息素路线。'],
  starve: ['Food is short: an ant starved.', '粮食不够，有蚂蚁饿死了。'],
};
const ROOM_WORD: Record<string, [string, string]> = {
  nursery: ['nursery', '育婴室'],
  food: ['pantry', '粮仓'],
  rest: ['rest room', '休息室'],
  queen: ['royal chamber', '王室'],
};
const FOODS: { kind: FoodKind; key: 'crumb' | 'sugar' | 'insect'; icon: string }[] = [
  { kind: 1, key: 'crumb', icon: '🍞' },
  { kind: 2, key: 'sugar', icon: '🧊' },
  { kind: 3, key: 'insect', icon: '🦗' },
];

function eventText(e: LogEntry, zh: boolean) {
  const base = EVENTS[e.key]?.[zh ? 1 : 0] ?? e.key;
  if (e.key === 'room' && e.arg) return base + (ROOM_WORD[e.arg]?.[zh ? 1 : 0] ?? e.arg);
  return base;
}

export function App() {
  const [lang, setLang] = useLang();
  const t = makeT(strings, lang);
  const zh = lang === 'zh';
  const wrapRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const simRef = useRef<Sim | null>(null);
  const [stats, setStats] = useState<Stats | null>(null);
  const [events, setEvents] = useState<LogEntry[]>([]);
  const [paused, setPaused] = useState(false);
  const [speed, setSpeed] = useState(1);
  const [labels, setLabels] = useState(false);
  const [food, setFood] = useState<FoodKind>(1);
  const [note, setNote] = useState('');
  const [confirm, setConfirm] = useState(false);

  const live = useRef({ paused, speed, labels, zh });
  useEffect(() => {
    live.current = { paused, speed, labels, zh };
  }, [paused, speed, labels, zh]);

  if (simRef.current == null) simRef.current = Sim.load(storage.get<string | null>(SAVE_KEY, null)) ?? Sim.create();

  useEffect(() => {
    const canvas = canvasRef.current!;
    const wrap = wrapRef.current!;
    const g = canvas.getContext('2d')!;
    const terrain = document.createElement('canvas');
    const tg = terrain.getContext('2d')!;
    let cs = 8;
    let terrainVer = -1;
    let raf = 0;
    let last = performance.now();
    let acc = 0;
    let lastUi = 0;
    let lastSave = performance.now();
    const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;

    const resize = () => {
      const width = wrap.clientWidth;
      cs = width / W;
      const dpr = Math.min(2, window.devicePixelRatio || 1);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${H * cs}px`;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(H * cs * dpr);
      g.setTransform(dpr, 0, 0, dpr, 0, 0);
      terrain.width = canvas.width;
      terrain.height = canvas.height;
      tg.setTransform(dpr, 0, 0, dpr, 0, 0);
      terrainVer = -1;
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(wrap);

    const save = () => {
      if (simRef.current) storage.set(SAVE_KEY, simRef.current.save());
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
      if (sim.terrainVer !== terrainVer) {
        terrainVer = sim.terrainVer;
        drawTerrain(tg, sim, cs);
      }
      g.clearRect(0, 0, W * cs, H * cs);
      drawFrame(g, sim, cs, terrain, { labels: l.labels, zh: l.zh, reduced });
      if (now - lastUi > 400) {
        lastUi = now;
        setStats(sim.stats());
        setEvents(sim.log.slice(-3).reverse());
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

  const drop = (x: number) => {
    const ok = simRef.current!.dropFood(x, food);
    setNote(ok ? '' : t('full'));
  };

  const onPointer = (e: PointerEvent<HTMLCanvasElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const cs = rect.width / W;
    const x = Math.floor((e.clientX - rect.left) / cs);
    const y = Math.floor((e.clientY - rect.top) / cs);
    if (y < G) drop(x);
    else setNote(t('hint'));
  };

  const onKey = (e: KeyboardEvent<HTMLCanvasElement>) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      drop((simRef.current!.tick * 7) % W);
    }
  };

  const restart = () => {
    if (!confirm) {
      setConfirm(true);
      window.setTimeout(() => setConfirm(false), 3000);
      return;
    }
    setConfirm(false);
    simRef.current = Sim.create();
    storage.set(SAVE_KEY, simRef.current.save());
  };

  const s = stats;
  return (
    <AppShell
      title={t('title')}
      actions={
        <Button variant="ghost" onClick={() => setLang(zh ? 'en' : 'zh')}>
          {zh ? 'EN' : '中文'}
        </Button>
      }
    >
      <div className="ants">
        <div className="ants-stats" aria-live="polite">
          {s && (
            <>
              <span>
                {s.night ? '🌙' : '☀️'} {t('day')} {s.day}
                {t('dayAfter')}
              </span>
              <span>
                🐜 {t('workers')} {s.workers}
              </span>
              <span>
                {t('eggs')} {s.eggs} · {t('larvae')} {s.larvae} · {t('pupae')} {s.pupae}
              </span>
              <span>
                🌾 {t('stock')} {s.stock}
              </span>
              {labels && (
                <span className="ants-roles">
                  <i className="r-nurse" /> {t('nurse')} {s.roles.nurse} <i className="r-dig" /> {t('dig')} {s.roles.dig}{' '}
                  <i className="r-forage" /> {t('forage')} {s.roles.forage} <i className="r-rest" /> {t('rest')} {s.roles.rest}
                </span>
              )}
            </>
          )}
        </div>

        <div className="ants-canvas" ref={wrapRef}>
          <canvas
            ref={canvasRef}
            tabIndex={0}
            aria-label={t('hint')}
            onPointerDown={onPointer}
            onKeyDown={onKey}
          />
        </div>

        <ul className="ants-log">
          {note && <li className="ants-note">{note}</li>}
          {events.map((e, k) => (
            <li key={`${e.tick}-${k}`}>{eventText(e, zh)}</li>
          ))}
        </ul>

        <details className="ants-about">
          <summary>{t('about')}</summary>
          {zh ? (
            <>
              <p>蚁后婚飞后落地，挖一条竖井和一间王室，然后封住洞口，只靠体内储备产卵、喂养第一批幼虫。第一批工蚁个头偏小，它们挖开洞口后，蚁群就开始自己运转。</p>
              <p>卵孵成幼虫，幼虫要被喂几次才会化蛹，蛹再羽化成工蚁。蚁后只管产卵，饿了要靠工蚁喂。</p>
              <p>每只蚂蚁按“响应阈值”决定干什么：年轻的爱照顾卵和幼虫，中年的爱挖土，老的出门觅食；哪里需求大（幼虫饿、粮少、巢太挤），就有更多蚂蚁去做。</p>
              <p>巢不够大时，蚂蚁会规划新的育婴室、粮仓或休息室，把挖出的土搬到洞口外堆成小土丘。搬着食物回家的蚂蚁会沿路留信息素，其他蚂蚁顺着找到食物。晚上蚂蚁不出门。</p>
              <p>你能做的：选一种食物，点天空把它投到地面上。蚁群会自动存档。</p>
            </>
          ) : (
            <>
              <p>After her mating flight a queen digs a shaft and a royal chamber, seals the entrance and raises the first, smaller workers alone from her body reserves. They dig the entrance open and the colony starts running by itself.</p>
              <p>Eggs hatch into larvae, larvae must be fed several times before they pupate, and pupae become workers. The queen only lays eggs and is fed by workers.</p>
              <p>Each ant picks work with a response threshold: young ants prefer brood care, middle-aged ants dig, old ants forage, and more ants turn to whatever is most needed (hungry larvae, low stores, a crowded nest).</p>
              <p>When the nest gets crowded they plan a new nursery, pantry or rest room and carry the soil out to a mound by the entrance. Ants carrying food home leave a scent trail that leads others to it. Nobody goes out at night.</p>
              <p>Your part: pick a food and tap the sky to drop it on the ground. The colony saves itself.</p>
            </>
          )}
        </details>
        <div>
          <Button variant="danger" onClick={restart}>
            {confirm ? t('sure') : t('restart')}
          </Button>
        </div>
      </div>

      <div className="ants-bar">
        <div className="ants-row" role="radiogroup" aria-label="food">
          {FOODS.map((f) => (
            <button
              key={f.kind}
              type="button"
              role="radio"
              aria-checked={food === f.kind}
              className={`ants-food${food === f.kind ? ' is-on' : ''}`}
              onClick={() => setFood(f.kind)}
            >
              <span aria-hidden>{f.icon}</span> {t(f.key)}
            </button>
          ))}
        </div>
        <div className="ants-row">
          <Button onClick={() => setPaused((p) => !p)}>{paused ? `▶ ${t('play')}` : `⏸ ${t('pause')}`}</Button>
          <Button onClick={() => setSpeed((v) => SPEEDS[(SPEEDS.indexOf(v) + 1) % SPEEDS.length])}>⏩ {speed}×</Button>
          <Button variant={labels ? 'primary' : 'default'} onClick={() => setLabels((v) => !v)}>
            {t('labels')}
          </Button>
        </div>
      </div>
    </AppShell>
  );
}
