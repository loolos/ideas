import { useEffect, useLayoutEffect, useRef, useState, type PointerEvent } from 'react';

interface AnyDie<Slot extends string> {
  id: number;
  slot: Slot | null;
}

interface Drag<Slot extends string> {
  id: number;
  /** Where the die was picked up; from there on the ghost is moved without a render. */
  x: number;
  y: number;
  over: Slot | 'tray' | null;
}

/** A finger hides what is under it, so the die floats this far above it. */
const LIFT = 34;

type Spot = { x: number; y: number };
const diceOnScreen = () => [...document.querySelectorAll<HTMLElement>('.rq-app [data-die]')];
const middle = (el: HTMLElement): Spot => {
  const r = el.getBoundingClientRect();
  return { x: r.left + r.width / 2, y: r.top + r.height / 2 };
};

/**
 * Moving dice by hand: tap a die and then a place, or drag it there. Places are elements with
 * `data-slot`, dice have `data-die`, and the row of unused dice is the slot "tray".
 * `onPut` moves a die; on a full place it may be dropped `onto` another one.
 */
export function useDice<Slot extends string>(dice: AnyDie<Slot>[], onPut: (id: number, slot: Slot | null, onto?: number) => void) {
  const [sel, setSel] = useState<number | null>(null);
  const [drag, setDrag] = useState<Drag<Slot> | null>(null);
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

  const put = (id: number, slot: Slot | null, onto?: number, at?: Spot) => {
    remember(id, at);
    onPut(id, slot, onto);
    setSel(null);
  };

  const tapDie = (die: AnyDie<Slot>) => {
    if (dragged.current) {
      dragged.current = false;
      return;
    }
    if (sel === die.id) {
      // A second tap on a placed die takes it back.
      if (die.slot) put(die.id, null);
      else setSel(null);
    } else if (sel !== null && die.slot && dice.find((d) => d.id === sel)?.slot !== die.slot) {
      // The other die lies where the selected one should go.
      put(sel, die.slot, die.id);
    } else setSel(die.id);
  };

  const startDrag = (die: AnyDie<Slot>) => (e: PointerEvent<HTMLButtonElement>) => {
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
    let over: Slot | 'tray' | null = null;
    const dropAt = ({ x, y }: Spot) =>
      (document.elementFromPoint(x, y)?.closest<HTMLElement>('[data-slot]')?.dataset.slot ?? null) as Slot | 'tray' | null;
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

  return { sel, setSel, drag, ghost, trayRow, rolling, setRolling, remember, put, tapDie, startDrag, markEdges };
}
