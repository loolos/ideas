import { tx } from '../../shared/i18n';
import { Fragment, useEffect, useMemo, useRef, useState, type CSSProperties, type PointerEvent } from 'react';
import { createStorage, usePersistentState } from '../../shared/storage';
import { AppShell, Button } from '../../shared/ui';
import { ArtDefs, ChatIcon, CoinIcon, DishArt, ForkIcon, GuestArt, HateIcon, HeartIcon, HourglassIcon, PassIcon, StarIcon, TasteIcon, type Mood } from './art';
import { BIG_DISH, DISHES, DRINK_FOR, partnersOf, TASTES, type DishId, type Taste } from './dishes';
import {
  advance,
  BAD_FINE,
  bitesFrom,
  CELLS,
  guidedGame,
  incomeOf,
  levelOf,
  LEVELS,
  matches,
  menuOf,
  mostPortions,
  neighbours,
  reachOf,
  newGame,
  PRICE_PER_DISH,
  ROUNDS,
  serve,
  SIZE,
  starsFor,
  tableOf,
  type Bite,
  type Game,
  type LevelId,
  type Serving,
  type Step,
  type TrayDish,
  TIP_PER_HEART,
} from './engine';
import { LEVEL_IDS, LevelPicture, LevelsPage } from './Levels';
import { MenuPanel } from './Menu';
import { justPlayed, playSound, setMuted, unlockSound } from './sounds';
import './tapas.css';

const storage = createStorage('tapas');

/** A finger covers the plate, so on touch screens the plate floats this far above it. */
const LIFT = 38;
/** Movement in px that turns a tap into a drag. */
const DRAG_START = 6;

interface Drag {
  pointer: number;
  index: number;
  x: number;
  y: number;
  lift: number;
  moved: boolean;
  startX: number;
  startY: number;
  over: number | null;
}

/** Puts a new dish on a cell (or back on the tray); a dish already there swaps places with it. */
function moveDish(tray: TrayDish[], index: number, cell: number | null): TrayDish[] {
  const from = tray[index].cell;
  return tray.map((d, i) => {
    if (i === index) return { ...d, cell };
    return cell !== null && d.cell === cell ? { ...d, cell: from } : d;
  });
}

/**
 * The free cells that lead to the best serving this round, with the dishes still in the tray
 * placed as well as they can be afterwards. Among equals, the cell that earns most at once wins.
 * Bites also count when they pay later: guests who stay will pay for them, and tip if they get full.
 */
function bestCells(game: Game, tray: TrayDish[], index: number): boolean[] {
  const placed = tray.map((d, i) => (i === index ? { ...d, cell: null } : d));
  const rest = placed.filter((d, i) => i !== index && d.cell === null);
  const table = tableOf(game, placed);
  const free = table.flatMap((plate, cell) => (plate || game.guests[cell] ? [] : [cell]));
  const closing = game.round === ROUNDS.length - 1;
  const worth = () => {
    const s = serve(game, table);
    let sum = s.bills + s.tips - s.fines;
    if (closing) return sum;
    const annoyed = new Set(s.steps.flatMap((step) => (step.kind === 'eat' ? step.bites.filter((b) => b.bad).map((b) => b.cell) : [])));
    const gone = new Set(s.steps.flatMap((step) => (step.kind === 'eat' ? [] : [step.cell])));
    for (const step of s.steps) {
      if (step.kind !== 'eat') continue;
      for (const b of step.bites) if (!b.bad && !gone.has(b.cell)) {
        const tips = !annoyed.has(b.cell) && !game.guests[b.cell]?.bad;
        sum += PRICE_PER_DISH + (tips ? b.hearts * (TIP_PER_HEART - 1) : 0);
      }
    }
    return sum;
  };
  const bestFrom = (k: number): number => {
    if (k === rest.length) return worth();
    let best = -Infinity;
    for (const cell of free) {
      if (table[cell]) continue;
      table[cell] = rest[k];
      best = Math.max(best, bestFrom(k + 1));
      table[cell] = null;
    }
    return best;
  };
  const values = Array.from({ length: CELLS }, () => -Infinity);
  for (const cell of free) {
    table[cell] = placed[index];
    values[cell] = bestFrom(0) * 1000 + worth();
    table[cell] = null;
  }
  const best = Math.max(...values);
  return values.map((v) => v > -Infinity && v === best);
}

/** Serving animation: the step on screen, and whether food sent across a plate has arrived. */
interface Playing {
  serving: Serving;
  at: number;
  landed: boolean;
}

const startStep = (serving: Serving, at: number): Playing => {
  const step = serving.steps[at];
  return { serving, at, landed: !(step?.kind === 'eat' && step.bites.some((b) => b.via !== undefined)) };
};

/** Time food needs to travel across a plate; the same as the tp-fly animation. */
const FLY_TIME = 850;

const stepTime = ({ serving, at, landed }: Playing) => {
  const step = serving.steps[at];
  if (!landed) return FLY_TIME;
  if (!step) return 520;
  if (step.kind === 'pay') return 620;
  if (step.kind === 'leave') return 900;
  // A dish somebody loves gets time to be enjoyed; the others pass a little faster.
  return step.bites.some((b) => b.loved || b.bad) ? 680 : 520;
};

/** Guests eat anything (😊) but love what they came for (😍). */
const FACE = { likes: '😊', loves: '😍', hates: '😖' };

const feeling = (bite: Bite): keyof typeof FACE => (bite.bad ? 'hates' : bite.loved ? 'loves' : 'likes');

/** Chain labels grow and turn from gold to red as the chain gets longer. */
const chainStyle = (n: number) => ({ '--n': Math.min(n, 7) }) as CSSProperties;

export function App() {
  const [game, setGame] = usePersistentState<Game>(storage, 'game-v4', newGame());
  /** The best evening from before there were levels: it opens the first three and counts for the third. */
  const [oldBest] = usePersistentState(storage, 'best', 0);
  const [bests, setBests] = usePersistentState<Partial<Record<LevelId, number>>>(storage, 'bests', {});
  /** The guided first round of level 2 has been served. */
  const [guided, setGuided] = usePersistentState(storage, 'guided', false);
  /** The levels whose picture has been shown. */
  const [pictured, setPictured] = usePersistentState<LevelId[]>(storage, 'pictured', []);
  const [pairSeen, setPairSeen] = usePersistentState(storage, 'pair-seen', false);
  const [listSeen, setListSeen] = usePersistentState(storage, 'list-seen', false);
  const [bridgeSeen, setBridgeSeen] = usePersistentState(storage, 'bridge-seen', false);
  const [hints, setHints] = usePersistentState(storage, 'hints', true);
  const [glow, setGlow] = usePersistentState(storage, 'glow', true);
  const [sound, setSound] = usePersistentState(storage, 'sound', true);
  const [drag, showDrag] = useState<Drag | null>(null);
  // Fingers move faster than the screen is drawn, so events read the drag from here, never from the last render.
  const dragNow = useRef(drag);
  const setDrag = (next: typeof drag) => {
    dragNow.current = next;
    showDrag(next);
  };
  const [selected, setSelected] = useState<number | null>(null);
  const [looking, setLooking] = useState<DishId | null>(null);
  /** Opens the picture of the current level again. */
  const [picture, setPicture] = useState(false);
  const [menu, setMenu] = useState<{ dish: DishId | null } | null>(null);
  const [playing, setPlaying] = useState<Playing | null>(null);
  /** The latest dish put on the board; the guests around it react once. */
  const [placed, setPlaced] = useState<{ cell: number; turn: number } | null>(null);
  const boardRef = useRef<HTMLDivElement>(null);
  const skipClick = useRef(false);

  const level = levelOf(game);
  const { pairs } = LEVELS[level];
  const goals = goalsOf(level);
  const bestOf = (l: LevelId) => bests[l] ?? (l === 3 ? oldBest : 0);
  /** One star opens the next level, and a level played before stays open. */
  const isOpen = (l: LevelId) =>
    l === 1 || LEVEL_IDS.some((other) => other >= l && bestOf(other) > 0) || starsFor(bestOf((l - 1) as LevelId), (l - 1) as LevelId) > 0;
  /** The levels page is open. It also greets a returning player who has no game under way. */
  const [asking, setAsking] = useState(() => isOpen(2) && (game.over || (game.round === 0 && game.tray.every((d) => d.cell === null))));
  /** The level just opened by this game, else the one being played. */
  const opened = game.over ? LEVEL_IDS.find((l) => l > level && isOpen(l) && bestOf(l) === 0) : undefined;
  const showPicture = !asking && !game.over && (picture || !pictured.includes(level));

  // --- What is on the table right now, including the dish being dragged ---
  const dragging = drag?.moved ? drag : null;
  const tray = dragging && dragging.over !== null ? moveDish(game.tray, dragging.index, dragging.over) : game.tray;
  const table = tableOf(game, tray);
  const preview = playing?.serving ?? serve(game, table);
  const activeIndex = playing ? null : (dragging?.index ?? selected);
  const active = activeIndex === null ? null : game.tray[activeIndex];
  // In a guided round the dishes go down one by one, each on its own cell, and that cell is lit.
  const turn = game.guide && !playing ? game.tray.findIndex((d) => d.cell === null) : -1;
  const lit = useMemo(() => {
    const { guide } = game;
    if (guide) return turn < 0 ? null : Array.from({ length: CELLS }, (_, cell) => cell === guide[turn]);
    return activeIndex === null || !glow ? null : bestCells(game, game.tray, activeIndex);
  }, [game, turn, activeIndex, glow]);
  // Free cells next to a drink ask for food that goes with it, and light up in its colour. While a dish
  // is held, the best cells are the only ones lit: players simply follow the light.
  const auraOf = (cell: number) => {
    if (playing || game.guide || game.guests[cell] || table[cell]) return undefined;
    return neighbours(cell)
      .map((n) => table[n]?.dish)
      .find((d) => d && d !== active?.dish && DISHES[d].taste === 'drink' && (!active || matches(level, d, active.dish)));
  };
  const gain = preview.bills + preview.tips - preview.fines;
  const paired = new Set(pairs ? preview.links.flat() : []);
  // Food that reaches a guest across another plate, as [plate, plate in between, guest].
  const bridges = preview.steps.flatMap((s) =>
    s.kind === 'eat' ? s.bites.flatMap((b) => (b.via === undefined ? [] : [{ step: s, dish: table[s.cell]!.dish, path: [s.cell, b.via, b.cell] }])) : [],
  );
  const toPlace = game.tray.filter((d) => d.cell === null).length;

  // --- Serving animation: steps are shown one by one, then the round moves on ---
  const done = playing ? playing.serving.steps.slice(0, playing.at + 1) : [];
  const current = playing ? playing.serving.steps[playing.at] : undefined;
  /** Food still on its way across a plate has not been eaten yet. */
  const flying = (step: Step, bite: Bite) => playing !== null && !playing.landed && step === current && bite.via !== undefined;
  const earned = done.reduce((sum, s) => sum + (s.kind === 'pay' ? s.bill + s.tip : s.kind === 'leave' ? -s.fine : -BAD_FINE * s.bites.filter((b) => b.bad).length), 0);
  const income = Math.max(0, game.bills + game.tips - (game.fines ?? 0) + earned);
  const nextGoal = goals.find((goal) => income < goal);

  useEffect(() => {
    if (!playing) return;
    const timer = setTimeout(() => {
      if (!playing.landed) {
        setPlaying({ ...playing, landed: true });
        return;
      }
      if (playing.at < playing.serving.steps.length) {
        setPlaying(startStep(playing.serving, playing.at + 1));
        return;
      }
      const next = advance(game, playing.serving);
      setGame(next);
      if (next.over) {
        const total = incomeOf(next);
        const played = levelOf(next);
        setBests((b) => ({ ...b, [played]: Math.max(b[played] ?? (played === 3 ? oldBest : 0), total) }));
        playSound('end', starsFor(total, played) + (total >= LEVELS[played].perfect ? 1 : 0));
      }
      setPlaying(null);
    }, stepTime(playing));
    return () => clearTimeout(timer);
  }, [playing, game, setGame, setBests, oldBest]);

  // --- Sounds ---
  useEffect(() => setMuted(!sound), [sound]);

  useEffect(() => {
    const stop = new AbortController();
    for (const type of ['pointerdown', 'touchend', 'click']) window.addEventListener(type, unlockSound, { capture: true, signal: stop.signal });
    // Every button answers with at least a soft tick, unless its action has a sound of its own.
    const tick = (e: MouseEvent) => {
      if (e.target instanceof Element && e.target.closest('button, a, summary, input') && !justPlayed()) playSound('tap');
    };
    window.addEventListener('click', tick, { signal: stop.signal });
    return () => stop.abort();
  }, []);

  useEffect(() => {
    if (!playing) return;
    const step = playing.serving.steps[playing.at];
    if (!step) return;
    if (!playing.landed) playSound('fly');
    else if (step.kind === 'pay') playSound(step.chain ? 'coin' : 'sigh', step.chain);
    else if (step.kind === 'leave') playSound('angry');
    else playSound(step.bites.some((b) => b.bad) ? 'angry' : step.bites.some((b) => b.loved) ? 'love' : 'eat');
  }, [playing]);

  const startServing = () => {
    if (pairs && preview.links.length) setPairSeen(true);
    if (game.guests.some((g) => g?.list)) setListSeen(true);
    if (bridges.length) setBridgeSeen(true);
    if (game.guide) setGuided(true);
    playSound('serve');
    setSelected(null);
    setLooking(null);
    setPlaced(null);
    setPlaying(startStep(preview, 0));
  };

  const start = (next: LevelId) => {
    setPlaying(null);
    setSelected(null);
    setLooking(null);
    setMenu(null);
    setAsking(false);
    setPicture(false);
    setGame(next === 2 && !guided ? guidedGame() : newGame(next));
  };

  // --- Placing dishes: drag, or tap a dish and then a cell ---
  const accepts = (index: number, cell: number) => !game.guests[cell] && !game.plates[cell] && (!game.guide || game.guide[index] === cell);
  /** In a guided round only the dish whose turn it is can be picked up. */
  const waits = (index: number) => turn >= 0 && index !== turn && game.tray[index].cell === null;
  const place = (index: number, cell: number | null) => {
    playSound(cell === null ? 'back' : 'place');
    if (cell !== null && serve(game, tableOf(game, moveDish(game.tray, index, cell))).links.some((link) => link.includes(cell))) playSound('pair');
    setGame((g) => ({ ...g, tray: moveDish(g.tray, index, cell) }));
    setPlaced((p) => (cell === null ? null : { cell, turn: (p?.turn ?? 0) + 1 }));
  };

  const dragProps = (index: number) => ({
    onPointerDown: (e: PointerEvent<HTMLElement>) => {
      if (playing || waits(index) || !e.isPrimary || e.button !== 0) return;
      skipClick.current = false;
      e.currentTarget.setPointerCapture(e.pointerId);
      const lift = e.pointerType === 'mouse' ? 0 : LIFT;
      setDrag({ pointer: e.pointerId, index, x: e.clientX, y: e.clientY, startX: e.clientX, startY: e.clientY, lift, moved: false, over: null });
    },
    onPointerMove: (e: PointerEvent<HTMLElement>) => {
      const drag = dragNow.current;
      if (!drag || drag.pointer !== e.pointerId) return;
      const moved = drag.moved || Math.hypot(e.clientX - drag.startX, e.clientY - drag.startY) > DRAG_START;
      let over: number | null = null;
      const box = boardRef.current?.getBoundingClientRect();
      if (moved && box) {
        const col = Math.floor(((e.clientX - box.left) / box.width) * SIZE);
        const row = Math.floor(((e.clientY - drag.lift - box.top) / box.height) * SIZE);
        const cell = row * SIZE + col;
        if (col >= 0 && col < SIZE && row >= 0 && row < SIZE && accepts(drag.index, cell)) over = cell;
      }
      if (moved && !drag.moved) {
        playSound('pick');
        setSelected(null);
        setLooking(null);
      }
      setDrag({ ...drag, x: e.clientX, y: e.clientY, moved, over });
    },
  });

  const drop = () => {
    const drag = dragNow.current;
    if (drag?.moved) {
      // The click that follows a drag must not also count as a tap.
      skipClick.current = true;
      setTimeout(() => (skipClick.current = false), 60);
      const box = boardRef.current?.getBoundingClientRect();
      const outside = !box || drag.y - drag.lift > box.bottom || drag.y - drag.lift < box.top;
      if (drag.over !== null) place(drag.index, drag.over);
      else if (outside) place(drag.index, null);
    }
    setDrag(null);
  };

  // The end of a drag is watched on the window, in several ways: phones sometimes never tell the
  // dish itself that the finger is gone, and the plate would hang in the air.
  useEffect(() => {
    if (!drag) return;
    const stop = new AbortController();
    const on = (type: string, run: (e: Event) => void) => window.addEventListener(type, run, { capture: true, signal: stop.signal });
    on('pointerup', (e) => (e as globalThis.PointerEvent).pointerId === drag.pointer && drop());
    on('touchend', (e) => (e as TouchEvent).touches.length === 0 && drop());
    for (const type of ['pointercancel', 'touchcancel', 'blur', 'pagehide']) on(type, () => setDrag(null));
    on('pointerdown', (e) => (e as globalThis.PointerEvent).isPrimary && setDrag(null));
    return () => stop.abort();
  });

  const tapped = () => {
    const skip = skipClick.current;
    skipClick.current = false;
    return skip || playing !== null;
  };

  const tapTray = (index: number) => {
    if (tapped() || waits(index)) return;
    playSound('pick');
    setSelected(index);
    setLooking(game.tray[index].dish);
  };

  const tapCell = (cell: number) => {
    if (tapped()) return;
    const here = game.tray.findIndex((d) => d.cell === cell);
    if (here >= 0) {
      // A dish of this round goes back to the tray, in hand, ready for another cell.
      place(here, null);
      setSelected(here);
      setLooking(game.tray[here].dish);
    } else if (selected !== null && accepts(selected, cell)) {
      const after = moveDish(game.tray, selected, cell);
      const next = after.findIndex((d) => d.cell === null);
      place(selected, cell);
      setSelected(next < 0 ? null : next);
      setLooking(next < 0 ? null : after[next].dish);
    } else {
      setSelected(null);
      setLooking(game.plates[cell]?.dish ?? null);
    }
  };

  // --- Rendering ---
  const guestView = (cell: number) => {
    const guest = game.guests[cell];
    if (!guest) return null;
    const steps = playing ? done : preview.steps;
    let eaten = guest.eaten;
    let hearts = guest.hearts;
    let loved = false;
    const ticked: Taste[] = [];
    let pay: { bill: number; tip: number; chain: number } | null = null;
    let bad = guest.bad ?? 0;
    /** Money lost this round over food they cannot stand, and for leaving with nothing. */
    let loss = 0;
    let leaves = false;
    let fine = 0;
    for (const s of steps) {
      if (s.kind === 'eat') {
        for (const b of s.bites) {
          if (b.cell !== cell || flying(s, b)) continue;
          eaten++;
          hearts += b.hearts;
          loved ||= b.loved;
          if (b.bad) {
            bad++;
            loss += BAD_FINE;
          }
          if (b.loved) ticked.push(b.taste);
        }
      } else if (s.cell !== cell) continue;
      else if (s.kind === 'pay') pay = s;
      else {
        leaves = true;
        fine = s.fine;
        loss += fine;
      }
    }
    const bite = current?.kind === 'eat' ? current.bites.find((b) => b.cell === cell && !flying(current, b)) : undefined;
    const paying = current?.kind === 'pay' && current.cell === cell;
    const storming = current?.kind === 'leave' && current.cell === cell;
    // Guests who paid stay, with their number, until the whole chain is done; then they all leave.
    const gone = playing !== null && (pay !== null || leaves) && !current;
    const hadIt = active !== null && guest.tasted.includes(active.dish);
    const hates = active !== null && guest.hates === DISHES[active.dish].taste;
    const loves = active !== null && !hadIt && guest.wants.includes(DISHES[active.dish].taste);
    const last = !game.over && guest.patience === 1 && eaten < guest.need;
    const mood: Mood = loss > 0 || leaves ? 'angry' : loved ? 'delighted' : eaten > 0 ? 'pleased' : 'waiting';
    // While a dish is held, everybody who could eat it says how they feel about it.
    const biteFrom = (from: number | null | undefined) => {
      const mine = preview.steps.flatMap((s) => (s.kind === 'eat' ? s.bites.filter((b) => b.cell === cell && (s.cell === from || b.via === from)) : []));
      return mine.find((b) => b.loved) ?? mine[0];
    };
    const over = dragging?.over;
    const taking = over != null ? biteFrom(over) : undefined;
    const reached = taking !== undefined;
    const idle = active === null || over != null || eaten >= guest.need || hadIt;
    const face = taking ? feeling(taking) : idle ? null : hates ? 'hates' : loves ? 'loves' : 'likes';
    // One bite of each dish: a guest who had this one before says so, or it would look like an oversight.
    const again = !playing && eaten - bad < guest.need && (active ? hadIt : tray.some((d) => d.cell !== null && guest.tasted.includes(d.dish) && reachOf(d.dish, d.cell).includes(cell)));
    const reaction = !playing && !dragging && placed ? biteFrom(placed.cell) : undefined;
    const bubbles = guest.wants.filter((t) => !playing || !ticked.includes(t)).length;
    const cls = ['tp-guest', loves && 'tp-guest--loves', paying && 'tp-guest--pays', storming && 'tp-guest--storms', gone && 'tp-guest--gone', bite && 'tp-guest--eats', guest.hates && 'tp-guest--picky'];
    return (
      <span key={guest.id} className={cls.filter(Boolean).join(' ')}>
        <GuestArt look={guest.look} mood={mood} />
        <span className="tp-tastes">
          <span className={guest.list ? 'tp-wants tp-wants--list' : 'tp-wants'} style={{ '--n': bubbles } as CSSProperties}>
            {guest.wants.map((t) => (
              <span key={t} className={!ticked.includes(t) ? undefined : playing ? 'tp-want--gone' : 'tp-want--soon'}>
                <TasteIcon taste={t} />
              </span>
            ))}
          </span>
          {/* Full without it: the dish they cannot stand does no harm any more. */}
          {guest.hates && <HateIcon taste={guest.hates} off={eaten >= guest.need && loss === 0} />}
        </span>
        <span className="tp-need">
          {Array.from({ length: guest.need }, (_, i) => (
            <ForkIcon key={i} state={i >= eaten ? 'empty' : i >= eaten - bad ? 'bad' : playing || i < guest.eaten - (guest.bad ?? 0) ? 'eaten' : 'soon'} />
          ))}
        </span>
        {!game.over && <HourglassIcon rounds={guest.patience} last={last} />}
        {!playing && loss > 0 && <span className={pay ? 'tp-last tp-last--below' : 'tp-last'}>−€{loss}</span>}
        {pay && !playing && <span className="tp-pay">€{pay.bill + pay.tip}</span>}
        {/* No tip from guests who leave half fed or had a dish they cannot stand. */}
        {hearts > 0 && !bad && pay?.chain !== 0 && (
          <span className="tp-tips" key={`t${hearts}`}>
            {Array.from({ length: Math.min(hearts, 6) }, (_, i) => (
              <CoinIcon key={i} />
            ))}
          </span>
        )}
        {face && (
          <span className={reached ? 'tp-face tp-face--reached' : 'tp-face'} aria-hidden="true">
            {FACE[face]}
          </span>
        )}
        {again && <span className="tp-had">{tx('吃过', 'Had it')}</span>}
        {reaction && (
          <span className="tp-react" key={`r${placed!.turn}`} aria-hidden="true">
            {FACE[feeling(reaction)]}
          </span>
        )}
        {bite && (
          <span className="tp-treat" key={`b${playing!.at}`} aria-hidden="true">
            {bite.loved && <HeartIcon />}
            <span className="tp-treat__face">{FACE[feeling(bite)]}</span>
            {bite.bad && <b className="tp-treat__loss">−€{BAD_FINE}</b>}
            {Array.from({ length: bite.hearts }, (_, i) => (
              <CoinIcon key={i} />
            ))}
          </span>
        )}
        {playing && pay && pay.chain > 0 && preview.chain > 1 && (
          <b className="tp-nth" style={chainStyle(pay.chain)}>
            {pay.chain}
          </b>
        )}
        {storming && (
          <>
            <span className="tp-anger" aria-hidden="true">
              😡
            </span>
            <span className="tp-float tp-float--pay tp-float--fine">
              {fine > 0 && <b>−€{fine}</b>}
            </span>
          </>
        )}
        {paying && pay && (
          <span className="tp-float tp-float--pay">
            <b>€{pay.bill}</b>
            {pay.tip > 0 && <em>{tx(<>小费 +{pay.tip}</>, <>Tip +{pay.tip}</>)}</em>}
          </span>
        )}
      </span>
    );
  };

  const cells = Array.from({ length: CELLS }, (_, cell) => {
    const guest = game.guests[cell];
    const plate = game.plates[cell];
    const mine = game.tray.findIndex((d) => d.cell === cell);
    const ghost = dragging && dragging.over === cell ? game.tray[dragging.index] : null;
    const aura = auraOf(cell);
    const reach = dragging?.over != null && (reachOf(game.tray[dragging.index].dish, dragging.over).includes(cell) || bridges.some(({ path }) => path.includes(dragging.over!) && path[2] === cell));
    const eating = current?.kind === 'eat' && current.cell === cell;
    const cls = [
      'tp-cell',
      (cell + Math.floor(cell / SIZE)) % 2 && 'tp-cell--alt',
      lit?.[cell] && 'tp-cell--best',
      aura && (!lit || lit[cell]) && `tp-cell--aura tp-aura--${aura}`,
      reach && 'tp-cell--reach',
    ];
    const label = guest
      ? tx(`顾客，${guest.wants.length ? `${guest.list ? '想吃' : '爱吃'}${guest.wants.map((t) => TASTES[t]).join('、')}，` : ''}${guest.hates ? `讨厌${TASTES[guest.hates]}，` : ''}要吃 ${guest.need} 道，已吃 ${guest.eaten} 道，还等 ${guest.patience} 轮`, `Guest, ${guest.wants.length ? `${guest.list ? 'wants' : 'loves'} ${guest.wants.map((t) => TASTES[t]).join(', ')}, ` : ''}${guest.hates ? `hates ${TASTES[guest.hates]}, ` : ''}needs ${guest.need} bites, has had ${guest.eaten}, waits ${guest.patience} more rounds`)
      : plate
        ? tx(`${DISHES[plate.dish].name}，还剩 ${plate.portions} 份，${plate.servings === 1 ? '这轮没吃完就收走' : `再过 ${plate.servings} 轮收走`}`, `${DISHES[plate.dish].name}, ${plate.portions} portions left, ${plate.servings === 1 ? 'cleared after this round' : `cleared in ${plate.servings} rounds`}`)
        : mine >= 0
          ? tx(`${DISHES[game.tray[mine].dish].name}，点一下收回`, `${DISHES[game.tray[mine].dish].name}, tap to take back`)
          : tx(`空位 ${cell + 1}`, `Empty place ${cell + 1}`);
    const shown = plate ?? (mine >= 0 ? game.tray[mine] : null);
    const portions = shown ? shown.portions - bitesFrom(done, cell) : 0;
    const lifted = dragging !== null && mine === dragging.index;
    return (
      <button
        key={cell}
        type="button"
        className={cls.filter(Boolean).join(' ')}
        aria-label={label}
        onClick={() => tapCell(cell)}
        {...(mine >= 0 ? dragProps(mine) : {})}
      >
        {guestView(cell)}
        {aura && !shown && !ghost && (
          <span className="tp-side">{tx(<>
            <TasteIcon taste={DRINK_FOR[aura]!} />
            配菜
          </>, <>goes with <TasteIcon taste={DRINK_FOR[aura]!} /></>)}</span>
        )}
        {shown && (
          <span
            key={shown.id}
            className={[
              'tp-plate',
              mine >= 0 && 'tp-plate--new',
              mine >= 0 && mine === selected && 'tp-plate--picked',
              paired.has(cell) && 'tp-plate--paired',
              lifted && 'tp-plate--lifted',
              shown.dish === BIG_DISH && 'tp-plate--big',
              eating && 'tp-plate--eaten',
              portions === 0 && 'tp-plate--empty',
            ]
              .filter(Boolean)
              .join(' ')}
          >
            <DishArt id={shown.dish} full={portions / mostPortions(shown.dish)} />
            <TasteIcon taste={DISHES[shown.dish].taste} />
            <GoesWith dish={shown.dish} />
            <span className="tp-portions" key={portions}>{tx(<>
              {portions}份
            </>, <>×{portions}</>)}</span>
            {!game.over && <HourglassIcon rounds={shown.servings} last={shown.servings === 1} />}
          </span>
        )}
        {ghost && mine !== dragging!.index && mine < 0 && (
          <span className={paired.has(cell) ? 'tp-plate tp-plate--ghost tp-plate--paired' : 'tp-plate tp-plate--ghost'}>
            <DishArt id={ghost.dish} full={ghost.portions / mostPortions(ghost.dish)} />
          </span>
        )}
      </button>
    );
  });

  // A heart: the two go together, which counts from level 3 on. Arrows: somebody eats or drinks across this pair.
  const links = preview.links.map(([a, b]) => {
    const passes = bridges.some(({ path }) => path[0] + path[1] === a + b && (path[0] === a || path[0] === b));
    if (!pairs && !passes) return null;
    const x = ((a % SIZE) + (b % SIZE) + 1) / 2 / SIZE;
    const y = (Math.floor(a / SIZE) + Math.floor(b / SIZE) + 1) / 2 / SIZE;
    return (
      <span key={`${a}-${b}`} className="tp-link" style={{ left: `${x * 100}%`, top: `${y * 100}%` }}>
        {pairs && <HeartIcon />}
        {passes && <PassIcon />}
      </span>
    );
  });

  // Before serving, a dashed line shows who reaches what; while serving, the food travels along it.
  const at = (cell: number) => [(cell % SIZE) + 0.5, Math.floor(cell / SIZE) + 0.5];
  const shownBridges = playing ? bridges.filter((b) => b.step === current && !playing.landed) : bridges;
  const bridgeViews = shownBridges.map(({ dish, path }) => {
    const [[x0, y0], [x1, y1], [x2, y2]] = path.map(at);
    const d = `M${x0} ${y0}L${x1} ${y1}L${x2} ${y2}`;
    const spots = Object.fromEntries([x0, y0, x1, y1, x2, y2].map((v, i) => [`--p${i}`, `${(v / SIZE) * 100}%`]));
    return (
      <Fragment key={path.join('-')}>
        <svg className={playing ? 'tp-bridge tp-bridge--on' : 'tp-bridge'} viewBox={`0 0 ${SIZE} ${SIZE}`} aria-hidden="true">
          <path d={d} />
          <path d={d} />
        </svg>
        {playing && (
          <span className="tp-fly" style={spots as CSSProperties}>
            <DishArt id={dish} />
          </span>
        )}
      </Fragment>
    );
  });

  // The big pan feeds everybody around it: a dashed frame shows how far it reaches.
  const pans = playing || game.over
    ? []
    : table.flatMap((plate, cell) => {
        if (plate?.dish !== BIG_DISH) return [];
        const [x, y] = [cell % SIZE, Math.floor(cell / SIZE)];
        const [left, top] = [Math.max(0, x - 1), Math.max(0, y - 1)];
        const share = (n: number) => `${(n / SIZE) * 100}%`;
        const box = { left: share(left), top: share(top), width: share(Math.min(SIZE, x + 2) - left), height: share(Math.min(SIZE, y + 2) - top) };
        return [<span key={plate.id} className="tp-range" style={box} />];
      });

  // Guests side by side who share the pan: a speech bubble between them.
  const chats = preview.steps.flatMap((s) => {
    if (s.kind !== 'eat' || (playing && s !== current)) return [];
    const talking = s.bites.filter((b) => b.chat).map((b) => b.cell);
    return talking.flatMap((a) =>
      neighbours(a)
        .filter((b) => b > a && talking.includes(b))
        .map((b) => {
          const [[ax, ay], [bx, by]] = [at(a), at(b)];
          return (
            <span key={`${a}-${b}`} className={playing ? 'tp-link tp-link--chat tp-link--on' : 'tp-link tp-link--chat'} style={{ left: `${((ax + bx) / 2 / SIZE) * 100}%`, top: `${((ay + by) / 2 / SIZE) * 100}%` }}>
              <ChatIcon />
            </span>
          );
        }),
    );
  });

  const known = [...game.plates, ...game.tray].flatMap((p) => (p ? [p.dish] : []));
  const pairReady = known.some((a) => known.some((b) => matches(level, a, b)));
  const drinkServed = table.some((p) => p && DISHES[p.dish].taste === 'drink');
  const drinkAround = known.some((d) => DISHES[d].taste === 'drink');
  const hint =
    !hints || playing || game.guide
      ? null
      : game.round === 0 && toPlace === game.tray.length
        ? tx('把菜拖到顾客旁边，谁都能吃，爱吃的给小费', 'Drag a dish next to guests. Anyone will eat it; the ones who love it leave a tip')
        : !listSeen && game.guests.some((g) => g?.list)
          ? tx('有人想吃好几样，吃到就少一个泡泡', 'Some guests want several tastes. Each one they get pops a bubble')
          : !bridgeSeen && drinkAround
            ? tx('酒挨着配对的菜，隔着一盘也能吃到', 'Beside the right wine, a dish can be reached across the glass')
            : !pairs || pairSeen || !pairReady
              ? null
              : drinkServed
                ? tx('看酒杯旁的图标配菜，搭对了会发金光', 'The icon by the glass shows its food. A good match glows gold')
                : tx('有绝配！两盘挨着放，旁边的顾客更开心', 'A perfect pair! Side by side, they please the guests around them more');

  const info = looking && !playing ? DISHES[looking] : null;
  const handHint = !game.guide && hints && game.round === 0 && toPlace === game.tray.length && !drag && selected === null && !playing && !menu && !showPicture;
  /** The dish the hand drags along, and where to. */
  const handFrom = turn >= 0 && !dragging && !menu && !showPicture ? turn : handHint ? 0 : null;
  const aimHand = (hand: SVGSVGElement | null) => {
    const to = boardRef.current?.querySelectorAll('.tp-cell')[game.guide?.[turn] ?? -1]?.getBoundingClientRect();
    const from = hand?.parentElement?.getBoundingClientRect();
    if (!hand || !to || !from) return;
    hand.style.setProperty('--dx', `${to.left + to.width / 2 - from.left - from.width / 2}px`);
    hand.style.setProperty('--dy', `${to.top + to.height / 2 - from.top - 40}px`);
  };
  const partners = looking ? partnersOf(looking).filter((d) => menuOf(level).includes(d) && matches(level, looking, d)) : [];
  const dragged = dragging ? game.tray[dragging.index] : null;

  return (
    <AppShell
      title={tx("Tapas 小酒馆", 'Tapas Bar')}
      actions={
        <>
          {/* With one level open and an untouched first round there is nothing to ask. */}
          <button
            type="button"
            className="tp-icon-btn"
            aria-label={tx("重新开始", 'Restart')}
            onClick={() => (game.round === 0 && !playing && !isOpen(2) ? start(level) : setAsking(true))}
          >
            <svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true">
              <path d="M5 12a7.5 7.5 0 1 0 2.5-5.6M8 2.5V7h4.5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
          <button type="button" className="tp-icon-btn" aria-label={tx("静音", 'Mute')} aria-pressed={!sound} onClick={() => setSound(!sound)}>
            <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M4 9.5v5h3.5L12 18.5v-13L7.5 9.5z" fill="currentColor" />
              <path d={sound ? 'M15.5 9a4.2 4.2 0 0 1 0 6M18 6.5a8 8 0 0 1 0 11' : 'M16 9.5l5 5M21 9.5l-5 5'} />
            </svg>
          </button>
          <button type="button" className="tp-icon-btn" aria-label={tx("菜单和规则", 'Menu and rules')} onClick={() => setMenu({ dish: null })}>
            <svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true">
              <path d="M12 6Q8 3.5 3 4.5V18.5Q8 17.5 12 20Q16 17.5 21 18.5V4.5Q16 3.5 12 6zM12 6V20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
            </svg>
          </button>
        </>
      }
    >
      <ArtDefs />
      <div className="tp">
        <div className="tp-top">
          <div className="tp-way">
            <div className="tp-way__line">
              <b className="tp-way__level">{tx(<>第 {level} 关</>, <>Level {level}</>)}</b>
              <span className="tp-progress" role="img" aria-label={tx(`第 ${game.round + 1} 轮，共 ${ROUNDS.length} 轮`, `Round ${game.round + 1} of ${ROUNDS.length}`)}>
                {ROUNDS.map((_, i) => (
                  <i key={i} className={i < game.round ? 'tp-dot tp-dot--past' : i === game.round ? 'tp-dot tp-dot--now' : 'tp-dot'} />
                ))}
              </span>
              {nextGoal && <span className="tp-way__left">{tx(<>还差 €{nextGoal - income}</>, <>€{nextGoal - income} to go</>)}</span>}
            </div>
            <Goals level={level} income={income} expected={playing || game.over ? 0 : gain} />
          </div>
          <output className="tp-income" key={earned}>
            €{income}
          </output>
        </div>

        <div className="tp-board" ref={boardRef}>
          {current?.kind === 'pay' && current.chain > 1 && (
            <span className="tp-flash" key={`f${current.chain}`} style={chainStyle(current.chain)} />
          )}
          {cells}
          {pans}
          {links}
          {chats}
          {bridgeViews}
        </div>

        <div className="tp-strip" aria-live="polite">
          {current?.kind === 'pay' && current.chain > 1 ? (
            <span className="tp-chain" key={current.chain} style={chainStyle(current.chain)}>{tx(<>
              连锁 ×{current.chain}
            </>, <>Chain ×{current.chain}</>)}</span>
          ) : info ? (
            <>
              <span className="tp-strip__name">
                <b>{info.name}</b>
                <small lang="es">{info.es}</small>
              </span>
              {partners.length > 0 && (
                <span className="tp-strip__pairs" role="img" aria-label={tx(`${pairs ? '绝配' : '配菜'}：${partners.map((d) => DISHES[d].name).join('、')}`, `${pairs ? 'Perfect with' : 'Goes with'}: ${partners.map((d) => DISHES[d].name).join(', ')}`)}>
                  {pairs ? <HeartIcon /> : <PassIcon />}
                  {partners.map((d) => (
                    <DishArt key={d} id={d} />
                  ))}
                </span>
              )}
              <button type="button" className="tp-more" onClick={() => setMenu({ dish: looking })}>{tx('介绍', 'About')}</button>
            </>
          ) : (
            hint && <span className="tp-hint">{hint}</span>
          )}
        </div>

        <div className="tp-tray">
          {game.tray.map((d, i) => {
            const dish = DISHES[d.dish];
            const partner = active !== null && active !== d && matches(level, active.dish, d.dish);
            const out = d.cell !== null || (dragging !== null && dragging.index === i);
            const cls = ['tp-dish', out && 'tp-dish--out', selected === i && 'tp-dish--picked', partner && 'tp-dish--partner', waits(i) && 'tp-dish--waits'];
            return (
              <button
                key={d.id}
                type="button"
                className={cls.filter(Boolean).join(' ')}
                aria-pressed={selected === i}
                onClick={() => tapTray(i)}
                {...dragProps(i)}
              >
                <span className="tp-dish__plate">
                  <DishArt id={d.dish} full={d.portions / mostPortions(d.dish)} />
                  <TasteIcon taste={dish.taste} />
                  <GoesWith dish={d.dish} />
                  <span className="tp-portions">{tx(<>{d.portions}份</>, <>×{d.portions}</>)}</span>
                </span>
                <b>{dish.name}</b>
                <small lang="es">{dish.es}</small>
                {handFrom === i && (
                  <svg key={i} ref={aimHand} className="tp-hand" viewBox="0 0 32 36" aria-hidden="true">
                    <path d="M11 20V5q0-3 2.8-3T16.500 5v10l9 2q3.500 1 3 4.500L27 30q-1 4-5 4h-6q-3 0-5-2.500L4 23q-1.500-2.500.5-4t4.500.5z" fill="#fff" stroke="#3b2118" strokeWidth="2" strokeLinejoin="round" />
                  </svg>
                )}
              </button>
            );
          })}
        </div>

        <button type="button" className="tp-serve" disabled={toPlace > 0 || playing !== null || game.over} onClick={startServing}>
          {toPlace > 0 ? tx(`还有 ${toPlace} 道菜`, `${toPlace} to place`) : tx('上菜', 'Serve')}
          {toPlace === 0 && !playing && !game.over && gain !== 0 && <b>{gain > 0 ? `+€${gain}` : `−€${-gain}`}</b>}
        </button>
      </div>

      {dragging && dragged && (
        <span className="tp-drag" style={{ left: dragging.x, top: dragging.y - dragging.lift }}>
          <DishArt id={dragged.dish} full={dragged.portions / mostPortions(dragged.dish)} />
        </span>
      )}

      {menu && (
        <MenuPanel open={menu.dish} hints={hints} onHints={setHints} glow={glow} onGlow={setGlow} onPicture={() => { setMenu(null); setPicture(true); }} onClose={() => setMenu(null)} />
      )}
      {game.over && !menu && !asking && <Bill game={game} best={bestOf(level)} onStart={start} onLevels={isOpen(2) ? () => setAsking(true) : undefined} />}
      {showPicture && (
        <LevelPicture
          level={level}
          onClose={() => {
            setPicture(false);
            setPictured((seen) => (seen.includes(level) ? seen : [...seen, level]));
          }}
        />
      )}
      {asking && (
        <LevelsPage
          losing={game.over || (game.round === 0 && !playing) ? null : income}
          next={opened ?? level}
          bestOf={bestOf}
          isOpen={isOpen}
          onPick={start}
          onClose={() => setAsking(false)}
        />
      )}
    </AppShell>
  );
}

/** The kind of food a drink wants next to it. */
function GoesWith({ dish }: { dish: DishId }) {
  const taste = DRINK_FOR[dish];
  return taste ? (
    <span className="tp-goes" role="img" aria-label={tx(`能传${TASTES[taste]}`, `passes ${TASTES[taste]} across`)}>
      <PassIcon />
      <TasteIcon taste={taste} />
    </span>
  ) : null;
}

const goalsOf = (level: LevelId) => [...LEVELS[level].stars, LEVELS[level].perfect];

/** The way to the stars: each quarter of the bar leads to the next one, and the last to a perfect game. */
function Goals({ level, income, expected }: { level: LevelId; income: number; expected: number }) {
  const goals = goalsOf(level);
  const { stars, perfect } = LEVELS[level];
  const at = (sum: number) => {
    const i = goals.findIndex((g) => sum < g);
    if (i < 0) return 100;
    const from = i ? goals[i - 1] : 0;
    return ((i + Math.max(0, sum - from) / (goals[i] - from)) * 100) / goals.length;
  };
  return (
    <div
      className="tp-goals"
      role="img"
      aria-label={tx(`收入 €${income}。${stars.map((s, i) => `${i + 1} 颗星 €${s}`).join('，')}，Perfect €${perfect}`, `Income €${income}. ${stars.map((s, i) => `${i + 1} stars €${s}`).join(', ')}, Perfect €${perfect}`)}
    >
      <div className="tp-goals__bar">
        <i className="tp-goals__soon" style={{ width: `${at(income + expected)}%` }} />
        <i style={{ width: `${at(income)}%` }} />
      </div>
      {goals.map((goal, i) => (
        <span key={goal} className={income >= goal ? 'tp-goal tp-goal--done' : 'tp-goal'} style={{ left: `${((i + 1) * 100) / goals.length}%` }}>
          {i < stars.length ? <StarIcon on={income >= goal} /> : <b>P</b>}
          €{goal}
        </span>
      ))}
    </div>
  );
}

interface BillProps {
  game: Game;
  best: number;
  onStart: (level: LevelId) => void;
  /** Opens the level choice, once there is one. */
  onLevels?: () => void;
}

function Bill({ game, best, onStart, onLevels }: BillProps) {
  const level = levelOf(game);
  const goals = LEVELS[level];
  const total = incomeOf(game);
  const stars = starsFor(total, level);
  const next = goals.stars[stars];
  const perfect = total >= goals.perfect;
  return (
    <div className="tp-veil" role="dialog" aria-modal="true" aria-label={tx("今晚的收入", 'Tonight’s takings')}>
      <div className="tp-bill">
        <div className="tp-stars" role="img" aria-label={tx(`${stars} 颗星`, `${stars} stars`)}>
          {goals.stars.map((s, i) => (
            <StarIcon key={s} on={i < stars} />
          ))}
        </div>
        {perfect && <strong className="tp-perfect">Perfect!</strong>}
        <strong className="tp-total">€{total}</strong>
        <dl>
          <dt>{tx('餐费', 'Meals')}</dt>
          <dd>€{game.bills}</dd>
          <dt>{tx('小费', 'Tips')}</dt>
          <dd>€{game.tips}</dd>
          {!!game.fines && (
            <>
              <dt>{LEVELS[level].picky ? tx('不高兴的顾客', 'Annoyed guests') : tx('饿着走的顾客', 'Left hungry')}</dt>
              <dd className="tp-loss">−€{game.fines}</dd>
            </>
          )}
          <dt>{tx('吃饱的顾客', 'Guests fed')}</dt>
          <dd>{tx(<>{game.happy} 位</>, <>{game.happy}</>)}</dd>
          <dt>{tx('最长连锁', 'Longest chain')}</dt>
          <dd>×{game.bestChain}</dd>
        </dl>
        <p>{total >= best ? tx('新纪录！', 'New record!') : tx(`最高纪录 €${best}`, `Best €${best}`)}{next ? tx(` 下一颗星要 €${next}`, ` Next star at €${next}`) : perfect ? '' : tx(` Perfect 要 €${goals.perfect}`, ` Perfect at €${goals.perfect}`)}</p>
        <div className="tp-next">
          {onLevels && stars > 0 ? (
            <>
              <Button onClick={() => onStart(level)}>{tx('再来一局', 'Play again')}</Button>
              <Button variant="primary" autoFocus onClick={onLevels}>{tx('选关', 'Levels')}</Button>
            </>
          ) : (
            <>
              {onLevels && <Button onClick={onLevels}>{tx('选关', 'Levels')}</Button>}
              <Button variant="primary" autoFocus onClick={() => onStart(level)}>{tx('再来一局', 'Play again')}</Button>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
