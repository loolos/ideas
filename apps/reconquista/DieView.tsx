import type { PointerEvent, Ref } from 'react';
import { tx } from '../../shared/i18n';

const PIPS: Record<number, [number, number][]> = {
  1: [[0, 0]],
  2: [[-1, -1], [1, 1]],
  3: [[-1, -1], [0, 0], [1, 1]],
  4: [[-1, -1], [1, -1], [-1, 1], [1, 1]],
  5: [[-1, -1], [1, -1], [0, 0], [-1, 1], [1, 1]],
  6: [[-1, -1], [1, -1], [-1, 0], [1, 0], [-1, 1], [1, 1]],
};

export function Face({ face }: { face: number }) {
  return (
    <svg viewBox="-2.2 -2.2 4.4 4.4" aria-hidden="true">
      {PIPS[face].map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r={0.46} />
      ))}
    </svg>
  );
}

interface Props {
  id: number;
  face: number;
  selected?: boolean;
  dragging?: boolean;
  /** Comes in rolling. */
  roll: boolean;
  /** Just won: it shines for a moment. */
  fresh?: boolean;
  /** Place in the row: the dice stop rolling one after the other. */
  order: number;
  onPointerDown: (e: PointerEvent<HTMLButtonElement>) => void;
  onClick: () => void;
}

export function DieButton({ id, face, selected, dragging, roll, fresh, order, onPointerDown, onClick }: Props) {
  return (
    <button
      type="button"
      data-die={id}
      className={`rq-die${selected ? ' rq-die--sel' : ''}${dragging ? ' rq-die--drag' : ''}${fresh ? ' rq-new' : roll ? ' rq-die--roll' : ''}`}
      style={{ animationDelay: `${order * 45}ms` }}
      aria-label={tx(`骰子 ${face}`, `Die ${face}`)}
      aria-pressed={selected}
      onPointerDown={onPointerDown}
      onClick={(e) => {
        e.stopPropagation();
        onClick();
      }}
    >
      <Face face={face} />
    </button>
  );
}

/** The die in the air. It starts at x, y; the drag then moves the element itself, which is smoother than rendering. */
export function GhostDie({ ref, face, x, y }: { ref: Ref<HTMLDivElement>; face: number; x: number; y: number }) {
  return (
    <div ref={ref} className="rq-ghost" style={{ transform: `translate(${x}px,${y}px)` }} aria-hidden="true">
      <span className="rq-die">
        <Face face={face} />
      </span>
    </div>
  );
}

/** An enemy die: small, red, and not to be touched. */
export function FoeDie({ face }: { face: number }) {
  return (
    <span className="rq-foe" role="img" aria-label={tx(`敌骰 ${face}`, `Enemy die ${face}`)}>
      <Face face={face} />
    </span>
  );
}
