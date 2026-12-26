import { useEffect, useLayoutEffect, useRef, useState, type PointerEvent, type ReactNode } from 'react';
import { tx } from '../../shared/i18n';
import { createStorage, usePersistentState } from '../../shared/storage';
import '../../shared/ui/ui.css';
import { ASTURIAS, BACKGROUND, CITIES, FRONTS, type City, type FrontId, type StageId } from './campaign';
import { DieButton, FoeDie, GhostDie } from './DieView';
import {
  FRONT_ROOM,
  MONTHS,
  OPEN_COST,
  REWARD_GOLD,
  STARS,
  buy,
  canBuy,
  canOpen,
  canPlace,
  citiesTaken,
  endMonth,
  frontIds,
  inSiege,
  inSlot,
  isFull,
  mine,
  newGame,
  openCost,
  openFront,
  outcome,
  place,
  price,
  room,
  supplies,
  stretch,
  target,
  theirs,
  type Die,
  type Game,
  exposed,
  prize,
  type Front as FrontState,
  type Outcome,
  type Report,
  type SlotId,
} from './engine';
import { HINTS } from './hints';
import { Cover } from './Cover';
import { Demo } from './Demo';
import { MapView } from './MapView';
import { shown, summary, tell, type Play } from './settle';
import { playSound, unlockSound, type SoundId } from './sounds';
import './reconquista.css';

const storage = createStorage('reconquista');
const old = storage.get<Game | null>('game-v4', null);
/** A game saved when every road had two steps goes on with the longer ones. */
const firstGame = old ? stretch(old) : newGame('landing');
const firstSettings = { sound: true, motion: !window.matchMedia('(prefers-reduced-motion: reduce)').matches };

type DropId = SlotId | 'tray';

interface Drag {
  id: number;
  /** Where the die was picked up; from there on the ghost is moved without a render. */
  x: number;
  y: number;
  over: DropId | null;
}

/** A finger hides what is under it, so the die floats this far above it. */
const LIFT = 34;

type Spot = { x: number; y: number };
const diceOnScreen = () => [...document.querySelectorAll<HTMLElement>('.rq-app [data-die]')];
const middle = (el: HTMLElement): Spot => {
  const r = el.getBoundingClientRect();
  return { x: r.left + r.width / 2, y: r.top + r.height / 2 };
};

export function App() {
  const [saved, setGame] = usePersistentState<Game>(storage, 'game-v5', firstGame);
  const [settings, setSettings] = usePersistentState(storage, 'settings', firstSettings);
  /** The month being settled on screen. The saved game is already in the next month. */
  const [play, setPlay] = useState<Play | null>(null);
  const game = play ? play.before : saved;
  const [seen, setSeen] = usePersistentState<string[]>(storage, 'hints-v4', []);
  const [sel, setSel] = useState<number | null>(null);
  const [drag, setDrag] = useState<Drag | null>(null);
  const [results, setResults] = useState<{ month: number; fronts: Report['fronts'] } | null>(null);
  const [fallen, setFallen] = useState<City[]>([]);
  const [help, setHelp] = useState(false);
  const [cover, setCover] = useState(true);
  /** The prize that has just been collected; it shines for a moment where it belongs. */
  const [gained, setGained] = useState<City['reward'] | null>(null);
  /** A drag ends with a click on the same die; that click must not select it. */
  const dragged = useRef(false);
  const stopDrag = useRef<(() => void) | null>(null);
  const ghost = useRef<HTMLDivElement>(null);
  /** The dice that roll in: all of them in a new month, one when it is bought, none when dice are moved. */
  const [rolling, setRolling] = useState<'all' | number | null>('all');
  /** Where the dice were before a move. They slide from there to their new places. */
  const slideFrom = useRef<Map<string, Spot> | null>(null);
  const remember = (id?: number, at?: Spot) => {
    slideFrom.current = new Map(diceOnScreen().map((el) => [el.dataset.die!, middle(el)]));
    if (id !== undefined && at) slideFrom.current.set(String(id), at);
    setRolling(null);
  };
  useLayoutEffect(() => {
    const from = slideFrom.current;
    slideFrom.current = null;
    if (!from || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    for (const el of diceOnScreen()) {
      const a = from.get(el.dataset.die!);
      const b = middle(el);
      if (!a || Math.hypot(a.x - b.x, a.y - b.y) < 2) continue;
      el.animate([{ transform: `translate(${a.x - b.x}px,${a.y - b.y}px)`, zIndex: 3 }, { transform: 'none', zIndex: 3 }], { duration: 170, easing: 'ease-out' });
    }
  });
  useEffect(() => () => stopDrag.current?.(), []);
  const trayRow = useRef<HTMLDivElement>(null);
  /** Tells the style on which sides more dice are waiting. */
  const markEdges = () => {
    const row = trayRow.current;
    if (!row) return;
    const rest = row.scrollWidth - row.clientWidth - row.scrollLeft;
    const more = [row.scrollLeft > 2 && 'left', rest > 2 && 'right'].filter(Boolean).join(' ');
    if (more) row.dataset.more = more;
    else delete row.dataset.more;
  };
  useLayoutEffect(markEdges);

  const sound = settings.sound;
  const hear = (id: SoundId) => {
    if (sound) playSound(id);
  };
  useEffect(() => {
    if (!play) return;
    const step = play.steps[play.at];
    if (sound) playSound(step.sound);
    const timer = setTimeout(() => {
      if (play.at + 1 < play.steps.length) return setPlay({ ...play, at: play.at + 1 });
      if (sound) playSound(play.last);
      setPlay(null);
      setRolling('all');
    }, step.ms);
    return () => clearTimeout(timer);
  }, [play, sound]);
  const skip = () => {
    if (play) hear(play.last);
    setPlay(null);
    setRolling('all');
  };

  const step = play?.steps[play.at];
  /** Fronts that already show how the month ended for them. */
  const settled = play ? shown(play) : [];
  const after = (id: FrontId) => (settled.includes(id) ? play!.report.after[id] : undefined);
  const onMap: Game = play ? { ...game, fronts: { ...game.fronts, ...Object.fromEntries(settled.map((id) => [id, after(id)!])) } } : game;
  const floats = play ? { month: game.month, fronts: Object.fromEntries(settled.map((id) => [id, play.report.fronts[id]])) } : results;
  const gold = step?.kind === 'gold' ? play!.report.gold : game.gold;

  const tray = inSlot(game, null);
  const hint = HINTS.find((h) => !seen.includes(h.id) && h.when(game));
  const hinting = hint && !play && !fallen[0] && !game.result;
  /** The hand steps aside as soon as the player picks up a die. */
  const demoSlot = hinting && !help && !drag && sel === null ? hint.demo?.(game) : undefined;
  const demoDie = [...tray].sort((a, b) => b.face - a.face)[0];
  const fronts = frontIds(game);
  const lesson = game.stage === 'landing';
  const total = CITIES[game.stage].length;
  const income = mine(game, 'economy');
  const cost = supplies(game);

  /** A hint has done its job once the player has done what it says. */
  const change = (next: Game) => {
    if (hint && !hint.when(next)) setSeen([...seen, hint.id]);
    setGame(next);
  };

  const put = (id: number, slot: SlotId | null, onto?: number, at?: Spot) => {
    remember(id, at);
    const next = place(game, id, slot, onto);
    if (next !== game) {
      if (sound) unlockSound();
      hear(slot ? 'place' : 'take');
    }
    change(next);
    setSel(null);
  };

  const tapDie = (die: Die) => {
    if (dragged.current) {
      dragged.current = false;
      return;
    }
    if (sel === die.id) {
      // A second tap on a placed die takes it back.
      if (die.slot) put(die.id, null);
      else setSel(null);
    } else if (sel !== null && die.slot && game.dice.find((d) => d.id === sel)?.slot !== die.slot) {
      // The other die lies where the selected one should go.
      put(sel, die.slot, die.id);
    } else setSel(die.id);
  };

  const startDrag = (die: Die) => (e: PointerEvent<HTMLButtonElement>) => {
    if (e.button !== 0) return;
    dragged.current = false;
    const { clientX: x0, clientY: y0, pointerId } = e;
    const from = middle(e.currentTarget);
    const lift = e.pointerType === 'mouse' ? 0 : LIFT;
    let live = false;
    const row = e.pointerType === 'mouse' ? null : e.currentTarget.closest('.rq-tray');
    const canScroll = row !== null && row.scrollWidth > row.clientWidth;
    const scroll0 = row?.scrollLeft ?? 0;
    /** Moving sideways in a long row scrolls it. Leaving the row upwards picks up the die after all. */
    let scrolling = false;
    let speed = 0;
    let last = { x: x0, t: e.timeStamp };
    const spot = (ev: globalThis.PointerEvent): Spot => ({ x: ev.clientX, y: ev.clientY - lift });
    let over: DropId | null = null;
    const dropAt = ({ x, y }: Spot) =>
      (document.elementFromPoint(x, y)?.closest<HTMLElement>('[data-slot]')?.dataset.slot ?? null) as DropId | null;
    const move = (ev: globalThis.PointerEvent) => {
      if (ev.pointerId !== pointerId) return;
      if (!live && Math.hypot(ev.clientX - x0, ev.clientY - y0) < 8) return;
      if (!live && canScroll) {
        const up = y0 - ev.clientY;
        if (scrolling ? up < 30 : Math.abs(ev.clientX - x0) > Math.abs(up)) {
          scrolling = dragged.current = true;
          speed = (ev.clientX - last.x) / Math.max(1, ev.timeStamp - last.t);
          last = { x: ev.clientX, t: ev.timeStamp };
          row.scrollLeft = scroll0 + x0 - ev.clientX;
          return;
        }
        if (scrolling) row.scrollLeft = scroll0;
        scrolling = false;
      }
      const at = spot(ev);
      const now = dropAt(at);
      if (!live || now !== over) setDrag({ id: die.id, ...from, over: now });
      live = true;
      over = now;
      dragged.current = true;
      if (ghost.current) ghost.current.style.transform = `translate(${at.x}px,${at.y}px)`;
    };
    const stop = () => {
      window.removeEventListener('pointermove', move);
      window.removeEventListener('pointerup', up);
      window.removeEventListener('pointercancel', stop);
      stopDrag.current = null;
      setDrag(null);
      // The click, if there is one, comes right after this event.
      setTimeout(() => (dragged.current = false), 0);
    };
    const up = (ev: globalThis.PointerEvent) => {
      if (ev.pointerId !== pointerId) return;
      if (scrolling && ev.timeStamp - last.t < 60 && Math.abs(speed) > 0.2) row!.scrollBy({ left: -speed * 180, behavior: 'smooth' });
      if (!live) return stop();
      const at = spot(ev);
      const place = dropAt(at);
      const onto = document.elementFromPoint(at.x, at.y)?.closest<HTMLElement>('[data-die]')?.dataset.die;
      stop();
      if (place) put(die.id, place === 'tray' ? null : place, onto === undefined ? undefined : Number(onto), at);
      else remember(die.id, at);
    };
    stopDrag.current?.();
    stopDrag.current = stop;
    window.addEventListener('pointermove', move);
    window.addEventListener('pointerup', up);
    window.addEventListener('pointercancel', stop);
  };

  const dice = (slot: SlotId | null) =>
    inSlot(game, slot).map((die, i) => (
      <DieButton
        // A new key every month starts the roll animation again.
        key={`${game.stage}-${die.id}-${game.month}`}
        id={die.id}
        face={die.face}
        order={i}
        selected={sel === die.id}
        fresh={gained === 'die' && die.id === game.nextId - 1}
        roll={!play && (rolling === 'all' || rolling === die.id)}
        dragging={drag?.id === die.id}
        onPointerDown={startDrag(die)}
        onClick={() => tapDie(die)}
      />
    ));

  /** The dice on a place and an empty square for each one that still fits. */
  const squares = (slot: SlotId) => {
    // A square that was just won waits until its card is closed.
    const waiting = slot === 'economy' && !play && fallen.some((c) => c.reward === 'purse') ? 1 : 0;
    const empty = room(game, slot) - inSlot(game, slot).length - waiting;
    return (
      <>
        {dice(slot)}
        {Array.from({ length: empty }, (_, i) => (
          <button key={`empty-${i}`} type="button" className={slot === 'economy' && gained === 'purse' && i === empty - 1 ? 'rq-square rq-new' : 'rq-square'} disabled={sel === null} aria-label={tx('放这里', 'Put here')} />
        ))}
      </>
    );
  };

  const end = () => {
    const next = endMonth(game);
    if (hint) setSeen([...seen, hint.id]);
    const story = tell(game, next.game, next.report);
    if (sound) unlockSound();
    setResults({ month: game.month, fronts: next.report.fronts });
    setFallen(next.report.taken);
    setSel(null);
    setGame(next.game);
    if (settings.motion) setPlay(story);
    else {
      hear(summary(story));
      setRolling('all');
    }
  };

  const closeCard = () => {
    const [city, ...rest] = fallen;
    setFallen(rest);
    if (city.reward === 'army' || city.reward === 'none') return;
    if (sound) unlockSound();
    hear('gain');
    if (settings.motion) setGained(city.reward);
  };
  useEffect(() => {
    if (!gained) return;
    const timer = setTimeout(() => setGained(null), 1600);
    return () => clearTimeout(timer);
  }, [gained]);

  const buyDie = () => {
    if (sound) unlockSound();
    hear('buy');
    setRolling(game.nextId);
    change(buy(game));
  };

  const openLine = (id: FrontId) => {
    remember();
    if (sound) unlockSound();
    hear(game.open.length > 0 ? 'coin' : 'place');
    change(openFront(game, id));
  };

  const start = (stage: StageId) => {
    if (stage === 'landing') setSeen([]);
    setGame(newGame(stage));
    setRolling('all');
    setResults(null);
    setPlay(null);
    setFallen([]);
    setSel(null);
    setHelp(false);
  };

  const dragDie = drag && game.dice.find((d) => d.id === drag.id);
  const city = fallen[0];

  if (cover) {
    const fresh = lesson && game.month === 1;
    const enter = (stage?: StageId) => {
      if (sound) unlockSound();
      hear('roll');
      if (stage) start(stage);
      setRolling('all');
      setCover(false);
    };
    return (
      <Cover
        action={game.result ? tx('再来一局', 'Play again') : fresh ? tx('开始', 'Start') : tx('继续', 'Continue')}
        progress={lesson || game.result ? undefined : tx(`第 ${game.month} 月，拿下 ${citiesTaken(game)}/${total} 城`, `Month ${game.month}, ${citiesTaken(game)} of ${total} cities taken`)}
        onGo={() => enter(game.result ? 'conquest' : undefined)}
        onRestart={fresh || game.result ? undefined : () => enter(game.stage)}
      />
    );
  }

  return (
    <div className="rq-app">
      <header className="rq-bar">
        <a className="rq-icon" href={import.meta.env.BASE_URL} aria-label={tx('关闭，回到所有 app', 'Close and return to all ideas')}>
          <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
            <path d="M5 5 19 19M19 5 5 19" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
          </svg>
        </a>
        {lesson ? (
          <>
            <b>{tx('渡海', 'The crossing')}</b>
            <span className="rq-bar__goal">
              <button type="button" className="rq-skip" onClick={() => start('conquest')}>
                {tx('跳过教学', 'Skip')}
              </button>
            </span>
          </>
        ) : (
          <>
            <span>
              <b>{tx(`第 ${game.month} 月`, `Month ${game.month}`)}</b>/{MONTHS}
            </span>
            <span className="rq-bar__goal">
              {tx('拿下 ', 'Taken ')}
              <b>{citiesTaken(game)}</b>/{total}
              {tx(' 城', '')}
            </span>
          </>
        )}
        <button type="button" className="rq-icon" onClick={() => setHelp(true)} aria-label={tx('设置和玩法', 'Settings and rules')}>
          <Gear />
        </button>
      </header>

      <div className="rq-stage">
        <MapView game={onMap} results={floats} />
        {hinting && (
          <p className={hint.demo ? 'rq-heard' : 'rq-hint'} role="status">
            {hint.text}
          </p>
        )}
      </div>

      <div className={`rq-fronts${lesson ? ' rq-fronts--one' : ''}`}>
        {fronts.map((id) =>
          !game.open.includes(id) ? (
            <ClosedFront key={id} game={game} id={id} onOpen={() => openLine(id)} />
          ) : (
            <Front key={id} game={game} id={id} phase={step && step.kind !== 'gold' && step.front === id ? step.kind : undefined} after={after(id)} over={drag?.over === id} armed={sel !== null} onPut={() => sel !== null && put(sel, id)}>
              {squares(id)}
            </Front>
          ),
        )}
      </div>

      <div className="rq-econ">
        <div
          data-slot="economy"
          className={`rq-purse${drag?.over === 'economy' ? ' rq-over' : ''}${sel !== null ? ' rq-armed' : ''}`}
          onClick={() => sel !== null && put(sel, 'economy')}
        >
          <span className="rq-coins rq-purse__gold">
            <Coin /> <span key={gold} className={step?.kind === 'gold' || gained === 'gold' ? 'rq-pop' : undefined}>{gold}</span>
          </span>
          {squares('economy')}
          <span className="rq-purse__sum">
            {income > 0 && <b>+{income}</b>}
            {cost > 0 && <b className="rq-purse__cost" role="img" aria-label={tx(`攻城补给 −${cost}`, `Siege supplies −${cost}`)}>−{cost}</b>}
          </span>
        </div>
        <button type="button" className="rq-btn" disabled={!canBuy(game)} onClick={buyDie}>
          {isFull(game) ? (
            tx('骰子已满', 'Dice full')
          ) : (
            <>
              {tx('买骰子', 'Buy die')}
              <span className="rq-coins">
                <Coin /> {price(game)}
              </span>
            </>
          )}
        </button>
      </div>

      <div className={`rq-tray${!play && !canPlace(game) ? ' rq-tray--idle' : ''}${drag?.over === 'tray' ? ' rq-over' : ''}`} data-slot="tray" ref={trayRow} onScroll={markEdges}>
        {dice(null)}
      </div>

      <footer className="rq-foot">
        <button type="button" className={`rq-btn rq-btn--main${!canPlace(game) ? ' rq-btn--ready' : ''}`} disabled={game.open.length === 0} onClick={play ? skip : end}>
          {play ? tx('跳过', 'Skip') : tx('结束本月', 'End month')}
        </button>
      </footer>

      {demoSlot && demoDie && <Demo key={`${demoDie.id}-${demoSlot}`} die={demoDie.id} face={demoDie.face} slot={demoSlot} />}

      {play && <button type="button" className="rq-skipper" onClick={skip} aria-label={tx('跳过动画', 'Skip the animation')} />}

      {dragDie && drag && <GhostDie ref={ghost} face={dragDie.face} x={drag.x} y={drag.y} />}

      {city && !play && (
        <Sheet onClose={closeCard}>
          <h2>{city.reward === 'army' ? tx('登陆成功', 'Ashore!') : tx(`拿下${city.name}`, `${city.name} is yours`)}</h2>
          {city.reward !== 'none' && (
            <p className={`rq-prize${city.reward === 'army' ? '' : ' rq-prize--icon'}`}>
              {city.reward === 'army' ? tx(`${city.name}成为主城。带上 ${game.dice.length} 颗骰子、${game.gold} 金。`, `${city.name} is your main city. You bring ${game.dice.length} dice and ${game.gold} coins.`) : (
                <>
                  +{city.reward === 'gold' ? REWARD_GOLD : 1} <Prize reward={city.reward} />
                </>
              )}
            </p>
          )}
          <details key={city.id}>
            <summary>{tx('详情', 'Details')}</summary>
            <p>
              <b>{city.year}</b> {city.story}
            </p>
          </details>
          <button type="button" className="rq-btn rq-btn--main" onClick={closeCard}>
            {tx('继续', 'Continue')}
          </button>
        </Sheet>
      )}

      {!city && !play && game.result && (
        <Sheet>
          <h2>{game.result === 'won' ? tx('六城全部拿下', 'All six cities are yours') : tx('时间到了', 'Time is up')}</h2>
          {game.result === 'won' ? (
            <p>
              <Stars month={game.month} /> {tx(`${game.month} 个月`, `${game.month} months`)}
            </p>
          ) : (
            <p>{tx(`拿下 ${citiesTaken(game)}/${total} 城`, `${citiesTaken(game)}/${total} cities`)}</p>
          )}
          {(game.result === 'lost' || game.month > STARS[0]) && <ThreeStars late={game.result === 'won' ? game.month - STARS[0] : 0} />}
          <History />
          <button type="button" className="rq-btn rq-btn--main" onClick={() => start('conquest')}>
            {tx('再来一局', 'Play again')}
          </button>
        </Sheet>
      )}

      {help && (
        <Sheet onClose={() => setHelp(false)}>
          <h2>{tx('设置', 'Settings')}</h2>
          <Switch on={settings.sound} onFlip={() => setSettings({ ...settings, sound: !settings.sound })}>
            {tx('声音', 'Sound')}
          </Switch>
          <Switch on={settings.motion} onFlip={() => setSettings({ ...settings, motion: !settings.motion })}>
            {tx('结算动画', 'End-of-month animation')}
          </Switch>
          <details>
            <summary>{tx('玩法', 'How to play')}</summary>
            <ul>
              <li>{tx('双方每条战线最多 2 颗。金币旁的经济格放 1 颗，拿下塞维利亚后 2 颗。', 'Each side fits 2 dice on a front. The treasury square beside your coins takes 1 die, or 2 once Seville is yours.')}</li>
              <li>{tx('城名旁的图标是破城奖励：骰子、金币或经济格。', 'The icon beside a city is its prize: a die, coins or a treasury square.')}</li>
              <li>{tx(`从主城出发。第一条战线免费，之后开辟要 ${OPEN_COST[1]} 金、${OPEN_COST[2]} 金。`, `You set out from your main city. The first front is free, the next ones cost ${OPEN_COST[1]} and ${OPEN_COST[2]} coins.`)}</li>
              <li>{tx('多几点就推进几步，少几点就后退几步。地图上一格短线是一步。', 'Win by 3 and you go 3 steps forward, lose by 3 and you go 3 back. A dash on the map is a step.')}</li>
              <li>{tx('到了城下，多出的点数攒成攻城点，攒满破城。', 'Before a city, the surplus adds up until it falls.')}</li>
              <li>{tx('停在刚拿下的城时，敌人多出的点数也会攒，攒满丢城。推进 1 步就解围。主城不会被围。', 'While you stay in a city you just took, the enemy’s surplus adds up too, until the city is lost. A step forward ends it. The main city is safe.')}</li>
              <li>{tx('每处攻城每月花 1 金补给。没钱就不能攻城，进度清零。', 'Each siege costs 1 coin a month. Unpaid, it stops and its progress is lost.')}</li>
              <li>{tx('经济骰几点得几金，用来买骰子。', 'The treasury pays the number on its die. Buy dice with it.')}</li>
            </ul>
          </details>
          <History />
          <button type="button" className="rq-btn" onClick={() => start('conquest')}>
            {lesson ? tx('跳过教学', 'Skip the lesson') : tx('重新开始', 'Start over')}
          </button>
          {!lesson && (
            <button type="button" className="rq-btn" onClick={() => start('landing')}>
              {tx('重玩教学', 'Play the lesson again')}
            </button>
          )}
          <button type="button" className="rq-btn rq-btn--main" onClick={() => setHelp(false)}>
            {tx('关闭', 'Close')}
          </button>
        </Sheet>
      )}
    </div>
  );
}

/** Everything about the real conquest, folded until somebody wants it. */
function History() {
  return (
    <details>
      <summary>{tx('详情', 'Details')}</summary>
      <p>{BACKGROUND}</p>
      {[...CITIES.landing, ...CITIES.conquest, ASTURIAS].map((c) => (
        <details key={c.name}>
          <summary>
            {c.name} <small>{c.year}</small>
          </summary>
          <p>{c.story}</p>
        </details>
      ))}
    </details>
  );
}

function Switch({ on, onFlip, children }: { on: boolean; onFlip: () => void; children: ReactNode }) {
  return (
    <button type="button" role="switch" aria-checked={on} className="rq-switch" onClick={onFlip}>
      {children}
      <i />
    </button>
  );
}

function Gear() {
  return (
    <svg viewBox="-12 -12 24 24" width="22" height="22" aria-hidden="true" fill="none" stroke="currentColor">
      <circle r="6.5" strokeWidth="2.4" />
      <circle r="2.2" strokeWidth="2" />
      <circle r="9" strokeWidth="3.2" strokeDasharray="3.4 3.67" />
    </svg>
  );
}

/** How to get three stars. In simulated games, finishing one front before opening the next never got them. */
function ThreeStars({ late }: { late: number }) {
  return (
    <div className="rq-goal">
      <p>
        <b>
          <span className="rq-stars">★★★</span> {tx(`${STARS[0]} 个月内全部拿下`, `All cities within ${STARS[0]} months`)}
        </b>
        {late > 0 && tx(`，慢了 ${late} 个月`, `. You were ${late} over`)}
      </p>
      <p>{tx('别等一条战线打完，早点开下一条；前期每月放经济骰，多买骰子。', 'Open the next front early, before the last one is finished. Use the treasury every month at first, and buy dice.')}</p>
    </div>
  );
}

function Stars({ month }: { month: number }) {
  const n = month <= STARS[0] ? 3 : month <= STARS[1] ? 2 : 1;
  return (
    <span className="rq-stars" role="img" aria-label={tx(`${n} 星`, `${n} of 3 stars`)}>
      {'★'.repeat(n)}
      <i>{'★'.repeat(3 - n)}</i>
    </span>
  );
}

function Coin() {
  return (
    <svg className="rq-coin" viewBox="0 0 16 16" aria-label={tx('金币', 'coins')} role="img">
      <circle cx="8" cy="8" r="7" />
      <circle cx="8" cy="8" r="4" />
    </svg>
  );
}

/** What a city gives, small, beside its name: it helps to choose a front. */
function Prize({ reward }: { reward: City['reward'] }) {
  if (reward === 'army' || reward === 'none') return null;
  const label = { die: tx('奖励：1 颗骰子', 'Gives 1 die'), gold: tx(`奖励：${REWARD_GOLD} 金币`, `Gives ${REWARD_GOLD} coins`), purse: tx('奖励：1 个经济格', 'Gives 1 treasury square') }[reward];
  return (
    <svg className={`rq-gift rq-gift--${reward}`} viewBox="0 0 16 16" role="img" aria-label={label}>
      {reward !== 'gold' && <rect x="1.5" y="1.5" width="13" height="13" rx="3" />}
      {reward === 'die' ? <path d="M5 5h.01M11 5h.01M8 8h.01M5 11h.01M11 11h.01" /> : <circle cx="8" cy="8" r={reward === 'gold' ? 6.5 : 3.5} />}
    </svg>
  );
}

function Castle() {
  return (
    <svg viewBox="-7 -6 14 12" aria-hidden="true">
      <path d="M-6,5V-5H-3V-2H-1.5V-5H1.5V-2H3V-5H6V5Z" />
    </svg>
  );
}

function outcomeText(o: Outcome): { text: string; tone: 'good' | 'bad' | 'flat' } {
  switch (o.type) {
    case 'advance':
      return { text: tx(`推进 ${o.steps}`, `Advance ${o.steps}`), tone: 'good' };
    case 'retreat':
      return { text: tx(`后退 ${o.steps}`, `Retreat ${o.steps}`), tone: 'bad' };
    case 'siege':
      return { text: o.falls ? tx('破城！', 'City falls!') : tx(`攻城 +${o.points}`, `Siege +${o.points}`), tone: 'good' };
    case 'besieged':
      return { text: o.falls ? tx('失守！', 'City lost!') : tx(`被围 +${o.points}`, `Besieged +${o.points}`), tone: 'bad' };
    case 'unpaid':
      return { text: tx('缺乏后勤\n进度清零', 'No supplies:\nsiege lost'), tone: 'bad' };
    default:
      return { text: tx('不动', 'Hold'), tone: 'flat' };
  }
}

/** A front that is not open yet: what lies on it and what opening it costs. */
function ClosedFront({ game, id, onOpen }: { game: Game; id: FrontId; onOpen: () => void }) {
  const cost = openCost(game);
  return (
    <section className="rq-front rq-front--closed">
      {FRONTS[id].cities.map((c) => (
        <h3 key={c.id}>
          {c.name}
          <Prize reward={c.reward} />
        </h3>
      ))}
      <button type="button" className="rq-open" disabled={!canOpen(game, id)} onClick={onOpen}>
        {cost > 0 ? tx('开辟', 'Open') : tx('选这条', 'Choose')}
        {cost > 0 && (
          <span className="rq-coins">
            <Coin /> {cost}
          </span>
        )}
      </button>
    </section>
  );
}

interface FrontProps {
  game: Game;
  id: FrontId;
  /** What is being told about this front while the month is settled. */
  phase?: 'clash' | 'result';
  /** How the month ended here, once that is told. */
  after?: FrontState;
  /** A die is being dragged over this front. */
  over: boolean;
  /** A die is selected and can be put here. */
  armed: boolean;
  onPut: () => void;
  children: ReactNode;
}

function Front({ game, id, phase, after, over, armed, onPut, children }: FrontProps) {
  const f = after ?? game.fronts[id];
  const city = target(game, id);
  if (!city) {
    return (
      <section className="rq-front rq-front--done" role="img" aria-label={tx('这条战线已全部拿下', 'This front is all yours')}>
        ⚑
      </section>
    );
  }
  const siege = inSiege(game, id);
  const o = outcome(game, id);
  const out = outcomeText(o);
  const me = mine(game, id);
  const foe = theirs(game, id);
  const falls = o.type === 'siege' && o.falls;
  // A city that has fallen shows a full gauge until the next month.
  const points = after && falls ? city.need : f.siege;
  const share = (n: number) => `${Math.min(100, (n / city.need) * 100)}%`;
  /** The city behind the army, while the enemy is trying to win it back. */
  const held = exposed(game, id);
  const threat = held && (after && o.type === 'besieged' && o.falls ? held.need : (f.threat ?? 0));
  const guarding = held !== null && threat !== null && (threat > 0 || o.type === 'besieged');
  return (
    <section
      data-slot={id}
      className={`rq-front${siege ? ' rq-front--siege' : ''}${phase ? ` rq-front--${phase} rq-front--${out.tone}` : ''}${over ? ' rq-over' : ''}${armed ? ' rq-armed' : ''}`}
      onClick={armed ? onPut : undefined}
    >
      <h3>
        {city.name}
        <Prize reward={prize(game, city)} />
      </h3>
      {siege ? (
        <div className="rq-gauge" role="img" aria-label={tx(`攻城点 ${points}，共需 ${city.need}`, `Siege points ${points} of ${city.need}`)}>
          {o.type === 'siege' && !after && <u style={{ width: share(f.siege + o.points) }} />}
          <i style={{ width: share(points) }} />
          <span>
            {points}/{city.need}
          </span>
        </div>
      ) : guarding ? (
        <div className="rq-gauge rq-gauge--foe" role="img" aria-label={tx(`${held.name}被围 ${threat}，满 ${held.need} 失守`, `${held.name} besieged: ${threat} of ${held.need}`)}>
          {o.type === 'besieged' && !after && <u style={{ width: `${Math.min(100, ((threat + o.points) / held.need) * 100)}%` }} />}
          <i style={{ width: `${(Math.min(threat, held.need) / held.need) * 100}%` }} />
          <span>
            {tx('守城', 'Hold')} {threat}/{held.need}
          </span>
        </div>
      ) : (
        <div className="rq-steps" role="img" aria-label={tx(`离城还有 ${city.road - f.pos} 步`, `${city.road - f.pos} steps to the city`)}>
          {Array.from({ length: city.road }, (_, i) => (
            <i key={i} className={i < f.pos ? 'on' : o.type === 'advance' && !after && i < f.pos + o.steps ? 'next' : ''} />
          ))}
          <Castle />
        </div>
      )}
      <div className="rq-front__foe">
        {game.enemy[id].map((face, i) => (
          <FoeDie key={`${game.month}-${i}`} face={face} />
        ))}
        {Array.from({ length: FRONT_ROOM - game.enemy[id].length }, (_, i) => (
          <span key={`empty-${i}`} className="rq-foe rq-foe--empty" />
        ))}
        {siege && (
          <span className="rq-wall" role="img" aria-label={tx(`城墙 +${city.wall}`, `Wall +${city.wall}`)}>
            <Castle />+{city.wall}
          </span>
        )}
      </div>
      <div className="rq-score" aria-label={tx(`我方 ${me}，敌方 ${foe}`, `You ${me}, enemy ${foe}`)} role="img">
        <b className={me > foe ? 'win' : ''}>{me}</b>
        <i>:</i>
        <b className="foe">{foe}</b>
      </div>
      <div className="rq-front__dice">{children}</div>
      <div className={`rq-out rq-out--${out.tone}`}>{out.text}</div>
    </section>
  );
}

function Sheet({ children, onClose }: { children: ReactNode; onClose?: () => void }) {
  useEffect(() => {
    if (!onClose) return;
    const key = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', key);
    return () => window.removeEventListener('keydown', key);
  }, [onClose]);
  return (
    <div className="rq-veil" onClick={onClose}>
      <div className="rq-sheet" role="dialog" aria-modal="true" onClick={(e) => e.stopPropagation()}>
        {children}
      </div>
    </div>
  );
}
