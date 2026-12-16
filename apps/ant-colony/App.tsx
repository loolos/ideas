import { useEffect, useRef, useState, type KeyboardEvent, type PointerEvent } from 'react';
import { makeT, useLang } from '../../shared/i18n';
import { createStorage, usePersistentState } from '../../shared/storage';
import { AppShell, Button } from '../../shared/ui';
import { drawFrame, drawTerrain } from './render';
import { ACHIEVEMENTS } from './achievements';
import { G, H, Sim, TICKS_PER_SEC, W, type FoodKind, type LogEntry, type Stats } from './sim';
import './ants.css';

const storage = createStorage('ant-colony');
const SAVE_KEY = 'colony';
const ACH_KEY = 'achievements';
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
  crumb: { en: 'Crumb', zh: '面包' },
  sugar: { en: 'Sugar', zh: '方糖' },
  insect: { en: 'Bug', zh: '小虫' },
  pause: { en: 'Pause', zh: '暂停' },
  play: { en: 'Play', zh: '继续' },
  labels: { en: 'Labels', zh: '标注' },
  auto: { en: 'Auto food', zh: '自动投食' },
  autoOn: { en: 'Food will now appear by itself.', zh: '已开启：地上会自动出现食物。' },
  autoOff: { en: 'Auto food is off.', zh: '已关闭自动投食。' },
  restart: { en: 'Start over', zh: '重新开始' },
  sure: {
    en: 'Start a new colony from a lone queen? The current nest is lost; achievements are kept.',
    zh: '从一只蚁后重新开始？现在的蚁巢会被清空，成就图鉴会保留。',
  },
  cancel: { en: 'Cancel', zh: '取消' },
  hint: {
    en: 'Tap above the ground to drop the chosen food.',
    zh: '点地面以上的天空，投下选中的食物。',
  },
  full: { en: 'Too much food lying around already.', zh: '地上的食物太多啦，等蚂蚁搬一搬。' },
  about: { en: 'How the colony works', zh: '蚂蚁们在做什么' },
  fight: { en: 'Fighting', zh: '战斗' },
  stomp: { en: 'Stomp', zh: '踩' },
  rain: { en: 'Rain', zh: '下雨' },
  spider: { en: 'Spider', zh: '蜘蛛' },
  raining: { en: 'It is already raining.', zh: '已经在下雨了。' },
  spiderNo: { en: 'Wait until the workers have opened the nest.', zh: '等工蚁打开洞口后才能放蜘蛛。' },
  spiderHint: { en: 'Tap near the ground to put the spider there.', zh: '点地面附近，把蜘蛛放在那里。' },
  stompHint: { en: 'Tap near the ground to stomp there.', zh: '点地面附近，一脚踩下去。' },
  atlas: { en: 'Achievements', zh: '成就图鉴' },
  close: { en: 'Close', zh: '关闭' },
  hiddenEgg: { en: 'Hidden easter egg', zh: '隐藏彩蛋' },
  unlocked: { en: 'Unlocked: ', zh: '解锁成就：' },
  speed: { en: 'Speed', zh: '速度' },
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
  rain: ['Rain! Water runs into the nest.', '下雨了！雨水顺着洞口灌进巢里。'],
  plugged: ['A worker plugs the entrance with soil.', '一只工蚁用土堵住了洞口。'],
  drowned: ['A larva drowned.', '有一只幼崽被淹死了。'],
  rainEnd: ['The rain stops; the water slowly soaks away.', '雨停了，积水慢慢渗进土里。'],
  reopened: ['The entrance is open again.', '洞口重新打开了。'],
  spider: ['A spider is hunting outside!', '一只蜘蛛在外面捕猎！'],
  spiderKill: ['The workers killed the spider and drag it home.', '工蚁们打死了蜘蛛，正把它拖回家。'],
  spiderLeft: ['The spider wandered off.', '蜘蛛走掉了。'],
  washSpider: ['The rain washed the spider away.', '雨水把蜘蛛冲走了。'],
  stompSpider: ['Squashed the spider in one step!', '一脚踩扁了蜘蛛！'],
  stomp: ['Stomp! The mound is flattened.', '咚！土丘被踩平了。'],
  collapse: ['The entrance caved in! Workers rush to dig it out.', '洞口塌了！工蚁们赶紧抢修。'],
  rebuilt: ['The caved-in entrance is open again.', '塌掉的洞口被重新挖开了。'],
  party: ['Sugar party! Everyone runs faster for a while.', '糖分派对！大家一时间跑得飞快。'],
  crown: ['The queen now wears a crown.', '蚁后戴上了王冠。'],
  shades: ['The sun put on sunglasses.', '太阳戴上了墨镜。'],
  buried: ['Loose soil slid into the entrance; workers clear it.', '土堆塌进了洞口，工蚁在清理。'],
};
const ROOM_WORD: Record<string, [string, string]> = {
  nursery: ['nursery', '育婴室'],
  food: ['pantry', '粮仓'],
  rest: ['rest room', '休息室'],
  queen: ['royal chamber', '王室'],
};
type Tool = FoodKind | 'stomp' | 'spider';
const TOOLS: { tool: Tool; key: 'crumb' | 'sugar' | 'insect' | 'stomp' | 'spider'; icon: string }[] = [
  { tool: 1, key: 'crumb', icon: '🍞' },
  { tool: 2, key: 'sugar', icon: '🧊' },
  { tool: 3, key: 'insect', icon: '🦗' },
  { tool: 'stomp', key: 'stomp', icon: '👣' },
  { tool: 'spider', key: 'spider', icon: '🕷️' },
];

const pick2 = (p: [string, string], zh: boolean) => p[zh ? 1 : 0];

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
  const [tool, setTool] = useState<Tool>(1);
  const [unlocked, setUnlocked] = useState<string[]>(() => storage.get<string[]>(ACH_KEY, []));
  const [toast, setToast] = useState('');
  const [atlas, setAtlas] = useState(false);
  const [auto, setAuto] = usePersistentState(storage, 'autoFood', false);
  const [note, setNote] = useState('');
  const [confirm, setConfirm] = useState(false);

  useEffect(() => {
    if (simRef.current) simRef.current.autoFood = auto;
  }, [auto]);

  const live = useRef({ paused, speed, labels, zh, unlocked });
  useEffect(() => {
    live.current = { paused, speed, labels, zh, unlocked };
  }, [paused, speed, labels, zh, unlocked]);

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
    let foot: { x: number; start: number } | null = null;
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
      if (sim.stompFx) {
        foot = { x: sim.stompFx.x, start: now };
        sim.stompFx = null;
      }
      const footK = foot ? (now - foot.start) / 700 : 1;
      if (footK >= 1) foot = null;
      g.clearRect(0, 0, W * cs, H * cs);
      drawFrame(g, sim, cs, terrain, { labels: l.labels, zh: l.zh, reduced, foot: foot ? { x: foot.x, k: footK } : undefined });
      if (now - lastUi > 400) {
        lastUi = now;
        const st = sim.stats();
        setStats(st);
        setEvents(sim.log.slice(-3).reverse());
        const fresh = ACHIEVEMENTS.filter((a) => !l.unlocked.includes(a.id) && a.test(sim, st));
        if (fresh.length) {
          const next = [...l.unlocked, ...fresh.map((a) => a.id)];
          l.unlocked = next;
          storage.set(ACH_KEY, next);
          setUnlocked(next);
          const a = fresh[0];
          setToast(`${a.icon} ${pick2(a.name, l.zh)}`);
          window.setTimeout(() => setToast(''), 4000);
        }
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
    if (tool === 'stomp' || tool === 'spider') return;
    const ok = simRef.current!.dropFood(x, tool);
    setNote(ok ? '' : t('full'));
  };

  const onPointer = (e: PointerEvent<HTMLCanvasElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const cs = rect.width / W;
    const fx = (e.clientX - rect.left) / cs;
    const fy = (e.clientY - rect.top) / cs;
    const x = Math.floor(fx);
    const y = Math.floor(fy);
    const sim = simRef.current!;
    if (sim.tap(fx, fy)) return;
    if (tool === 'stomp') {
      if (y < G + 3) {
        sim.stomp(x);
        setNote('');
      } else setNote(t('stompHint'));
    } else if (tool === 'spider') {
      if (y < G + 3) setNote(sim.spawnSpider(x) ? '' : t('spiderNo'));
      else setNote(t('spiderHint'));
    } else if (y < G) drop(x);
    else setNote(t('hint'));
  };

  const onKey = (e: KeyboardEvent<HTMLCanvasElement>) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      drop((simRef.current!.tick * 7) % W);
    }
  };

  const restart = () => {
    setConfirm(false);
    simRef.current = Sim.create();
    simRef.current.autoFood = auto;
    storage.set(SAVE_KEY, simRef.current.save());
    setStats(simRef.current.stats());
    setEvents(simRef.current.log.slice(-3).reverse());
    setNote('');
    setPaused(false);
  };

  const s = stats;
  return (
    <AppShell
      title={t('title')}
      actions={
        <>
          <Button variant="ghost" onClick={() => setConfirm(true)} aria-label={t('restart')} title={t('restart')}>
            ↺
          </Button>
          <Button variant="ghost" onClick={() => setAtlas(true)} aria-label={t('atlas')}>
            🏆 {unlocked.length}
          </Button>
          <Button variant="ghost" onClick={() => setLang(zh ? 'en' : 'zh')}>
            {zh ? 'EN' : '中文'}
          </Button>
        </>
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
                  {s.roles.fight > 0 && (
                    <>
                      {' '}
                      <i className="r-fight" /> {t('fight')} {s.roles.fight}
                    </>
                  )}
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
          {toast && <li className="ants-toast">{toast}</li>}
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
              <p>下大雨时，雨水会灌进最低的通道，直到有工蚁用土堵住洞口；护理蚁会把泡水的卵和幼虫搬到高处。踩一脚会踩平土丘，踩到洞口还会塌方，工蚁会赶来抢修。蜘蛛会在外面捕食蚂蚁，年长的工蚁会集结围攻，打死后拖回家当粮食。</p>
              <p>你能做的：选一种食物点天空投放，或者踩一脚、叫来一场雨、选蜘蛛点地面放一只。蚁群会自动存档，右上角 ↺ 可以重新开始。点右上角奖杯看成就图鉴，里面有些是隐藏彩蛋。</p>
            </>
          ) : (
            <>
              <p>After her mating flight a queen digs a shaft and a royal chamber, seals the entrance and raises the first, smaller workers alone from her body reserves. They dig the entrance open and the colony starts running by itself.</p>
              <p>Eggs hatch into larvae, larvae must be fed several times before they pupate, and pupae become workers. The queen only lays eggs and is fed by workers.</p>
              <p>Each ant picks work with a response threshold: young ants prefer brood care, middle-aged ants dig, old ants forage, and more ants turn to whatever is most needed (hungry larvae, low stores, a crowded nest).</p>
              <p>When the nest gets crowded they plan a new nursery, pantry or rest room and carry the soil out to a mound by the entrance. Ants carrying food home leave a scent trail that leads others to it. Nobody goes out at night.</p>
              <p>A downpour floods the lowest tunnels until a worker plugs the entrance; nurses carry brood out of the water. A stomp flattens the mound and can cave in the entrance, which workers then dig out. A spider hunts ants outside until the older workers gang up on it, and its body becomes food.</p>
              <p>Your part: pick a food and tap the sky to drop it, stomp, call rain, put down a spider. The colony saves itself; ↺ at the top starts over. Collect achievements; some are hidden easter eggs.</p>
            </>
          )}
        </details>
      </div>

      <div className="ants-bar">
        <div className="ants-row" role="radiogroup" aria-label="tool">
          {TOOLS.map((f) => (
            <button
              key={f.key}
              type="button"
              role="radio"
              aria-checked={tool === f.tool}
              className={`ants-food${tool === f.tool ? ' is-on' : ''}`}
              onClick={() => setTool(f.tool)}
            >
              <span aria-hidden className="ants-food__icon">
                {f.icon}
              </span>
              <span>{t(f.key)}</span>
            </button>
          ))}
        </div>
        <div className="ants-row">
          <Button
            aria-label={t('rain')}
            title={t('rain')}
            onClick={() => setNote(simRef.current!.startRain() ? '' : t('raining'))}
          >
            🌧️
          </Button>
          <Button aria-label={paused ? t('play') : t('pause')} onClick={() => setPaused((p) => !p)}>
            {paused ? '▶' : '⏸'}
          </Button>
          <Button aria-label={t('speed')} onClick={() => setSpeed((v) => SPEEDS[(SPEEDS.indexOf(v) + 1) % SPEEDS.length])}>
            {speed}×
          </Button>
          <Button
            variant={auto ? 'primary' : 'default'}
            aria-label={t('auto')}
            aria-pressed={auto}
            title={t('auto')}
            onClick={() => {
              setNote(auto ? t('autoOff') : t('autoOn'));
              setAuto(!auto);
            }}
          >
            🧺
          </Button>
          <Button
            variant={labels ? 'primary' : 'default'}
            aria-label={t('labels')}
            aria-pressed={labels}
            title={t('labels')}
            onClick={() => setLabels((v) => !v)}
          >
            🏷️
          </Button>
        </div>
      </div>

      {confirm && (
        <div className="ants-modal" role="dialog" aria-modal="true" aria-label={t('restart')} onClick={() => setConfirm(false)}>
          <div className="ants-sheet" onClick={(e) => e.stopPropagation()}>
            <h2 className="ants-confirm__title">↺ {t('restart')}</h2>
            <p>{t('sure')}</p>
            <div className="ants-row">
              <Button onClick={() => setConfirm(false)}>{t('cancel')}</Button>
              <Button variant="danger" onClick={restart}>
                {t('restart')}
              </Button>
            </div>
          </div>
        </div>
      )}

      {atlas && (
        <div className="ants-modal" role="dialog" aria-modal="true" aria-label={t('atlas')} onClick={() => setAtlas(false)}>
          <div className="ants-sheet" onClick={(e) => e.stopPropagation()}>
            <div className="ants-sheet__head">
              <h2>
                🏆 {t('atlas')} {unlocked.length}/{ACHIEVEMENTS.length}
              </h2>
              <Button onClick={() => setAtlas(false)}>{t('close')}</Button>
            </div>
            <ul className="ants-ach">
              {ACHIEVEMENTS.map((a) => {
                const got = unlocked.includes(a.id);
                const secret = a.hidden && !got;
                return (
                  <li key={a.id} className={got ? 'is-got' : ''}>
                    <span className="ants-ach__icon" aria-hidden>
                      {secret ? '❔' : a.icon}
                    </span>
                    <span>
                      <b>{secret ? '???' : pick2(a.name, zh)}</b>
                      <small>{secret ? t('hiddenEgg') : pick2(a.desc, zh)}</small>
                    </span>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      )}
    </AppShell>
  );
}
