import { useEffect } from 'react';

/** Long enough to read a card, short enough not to feel stuck. */
const WAIT_MS = 5000;

/** Whether the middle of an element is on screen and not covered. */
function inSight(el: HTMLElement) {
  const r = el.getBoundingClientRect();
  const top = document.elementFromPoint(r.x + r.width / 2, r.y + r.height / 2);
  return !!top && el.contains(top);
}

/** The one thing to tap now: a pop-up first, then a tutorial step, then the first thing in sight. Screens mark it with `xs-next`. */
const nextTap = () =>
  document.querySelector<HTMLElement>('.xs-modal .xs-next') ??
  document.querySelector<HTMLElement>('.xs-tip .xs-next') ??
  [...document.querySelectorAll<HTMLElement>('.xs-next:not(:disabled)')].find(inSight) ??
  null;

/**
 * While `on`, lights up what to tap next once the player has done nothing for a few seconds.
 * It never scrolls: someone reading further down would lose their place and tap the wrong thing.
 */
export function useIdleHint(on: boolean) {
  useEffect(() => {
    if (!on) return;
    let target: HTMLElement | null = null;
    let since = Date.now();
    const calm = () => {
      since = Date.now();
      if (target) delete target.dataset.idle;
    };
    const timer = setInterval(() => {
      const el = nextTap();
      if (el !== target) {
        calm();
        target = el;
      }
      if (!el || el.dataset.idle !== undefined || Date.now() - since < WAIT_MS) return;
      el.dataset.idle = '';
    }, 400);
    const events = ['pointerdown', 'keydown', 'wheel', 'touchmove'] as const;
    for (const e of events) window.addEventListener(e, calm, { passive: true });
    return () => {
      clearInterval(timer);
      calm();
      for (const e of events) window.removeEventListener(e, calm);
    };
  }, [on]);
}
