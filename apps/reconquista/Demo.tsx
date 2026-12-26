import { useEffect, useRef } from 'react';
import type { SlotId } from './engine';
import { Face } from './DieView';

interface Props {
  die: number;
  face: number;
  slot: SlotId;
}

const LOOP = 2100;

/** Shows how to play without words: a hand carries a copy of a die to an empty square, over and over. */
export function Demo({ die, face, slot }: Props) {
  const hand = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const steady = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let running: Animation[] = [];
    // Places are measured for every round, so the hand stays right when the page changes.
    const round = () => {
      const from = document.querySelector(`.rq-tray [data-die="${die}"]`)?.getBoundingClientRect();
      const square = document.querySelector(`[data-slot="${slot}"] .rq-square`);
      if (!from || !square || !hand.current) return;
      const to = square.getBoundingClientRect();
      const a = `translate(${from.left}px,${from.top}px)`;
      const b = `translate(${to.left}px,${to.top}px)`;
      // Without motion the hand is shown at the die, then at the square.
      const easing = steady ? 'step-end' : 'ease-in-out';
      const move = hand.current.animate(
        [
          { transform: a, opacity: 0, offset: 0 },
          { transform: a, opacity: 1, offset: 0.14 },
          { transform: a, opacity: 1, offset: 0.24, easing },
          { transform: b, opacity: 1, offset: 0.68 },
          { transform: b, opacity: 1, offset: 0.84 },
          { transform: b, opacity: 0, offset: 0.95 },
          { transform: b, opacity: 0, offset: 1 },
        ],
        { duration: LOOP },
      );
      const lit = { borderColor: '#d9a520', boxShadow: '0 0 0 4px rgb(217 165 32 / 0.45)' };
      running = [move, square.animate([{ offset: 0.2 }, { ...lit, offset: 0.4 }, { ...lit, offset: 0.84 }, { offset: 1 }], { duration: LOOP })];
      move.onfinish = round;
    };
    // The dice roll in first.
    const timer = setTimeout(round, 700);
    return () => {
      clearTimeout(timer);
      for (const a of running) {
        a.onfinish = null;
        a.cancel();
      }
    };
  }, [die, slot]);
  return (
    <div ref={hand} className="rq-demo" aria-hidden="true">
      <span className="rq-die">
        <Face face={face} />
      </span>
      <svg viewBox="0 0 32 38" width="36" height="43">
        <path
          d="M11 3.5a3.2 3.2 0 0 1 6.4 0V15l1.2-.3a3 3 0 0 1 3.4 1.7 3 3 0 0 1 4 1.6 2.8 2.8 0 0 1 4 2.6V27c0 5.6-3.8 9.5-9.4 9.5h-2.2c-3.6 0-6-1.4-8-4.2L3 22.4c-1-1.5-.6-3.2.8-4 1.3-.8 2.9-.4 3.9.8L11 22.8Z"
          fill="#fff"
          stroke="#262a31"
          strokeWidth="1.8"
          strokeLinejoin="round"
        />
      </svg>
    </div>
  );
}
