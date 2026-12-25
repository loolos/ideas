import type { PointerEvent } from 'react';
import { tx } from '../../shared/i18n';
import { KNIGHT_BONUS, SIEGE_BONUS } from './engine';
import type { DieKind } from './levels';

const PIPS: Record<number, [number, number][]> = {
  1: [[0, 0]],
  2: [[-1, -1], [1, 1]],
  3: [[-1, -1], [0, 0], [1, 1]],
  4: [[-1, -1], [1, -1], [-1, 1], [1, 1]],
  5: [[-1, -1], [1, -1], [0, 0], [-1, 1], [1, 1]],
  6: [[-1, -1], [1, -1], [-1, 0], [1, 0], [-1, 1], [1, 1]],
};

export const KINDS: Record<DieKind, { name: string; badge: string; text: string }> = {
  plain: { name: tx('普通骰', 'Plain die'), badge: '', text: '' },
  knight: { name: tx('骑士骰', 'Knight die'), badge: `+${KNIGHT_BONUS}`, text: tx(`野战时点数 +${KNIGHT_BONUS}`, `+${KNIGHT_BONUS} in the open field`) },
  siege: { name: tx('攻城骰', 'Siege die'), badge: `+${SIEGE_BONUS}`, text: tx(`攻城时点数 +${SIEGE_BONUS}`, `+${SIEGE_BONUS} in a siege`) },
  merchant: { name: tx('商人骰', 'Merchant die'), badge: '×2', text: tx('放进经济时金币翻倍', 'Doubles its coins in the treasury') },
};

/** Small emblem next to the badge, so the kinds differ by more than their colour. */
const EMBLEM: Record<DieKind, string> = {
  plain: '',
  knight: 'M5 1 9 3v4c0 3-2 5-4 6C3 12 1 10 1 7V3z',
  siege: 'M1 12V5h2v2h1V5h2v2h1V5h2v7z',
  merchant: 'M5 2a5 5 0 1 0 0 10A5 5 0 1 0 5 2z',
};

function Face({ face }: { face: number }) {
  return (
    <svg viewBox="-2.2 -2.2 4.4 4.4" aria-hidden="true">
      {PIPS[face].map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r={0.46} />
      ))}
    </svg>
  );
}

interface Props {
  face: number;
  kind: DieKind;
  selected?: boolean;
  dragging?: boolean;
  /** Delay of the roll animation, so the dice do not all stop at once. */
  delay: number;
  onPointerDown: (e: PointerEvent<HTMLButtonElement>) => void;
  onClick: () => void;
}

export function DieButton({ face, kind, selected, dragging, delay, onPointerDown, onClick }: Props) {
  const k = KINDS[kind];
  return (
    <button
      type="button"
      className={`rq-die rq-die--${kind}${selected ? ' rq-die--sel' : ''}${dragging ? ' rq-die--drag' : ''}`}
      style={{ animationDelay: `${delay * 45}ms` }}
      aria-label={`${k.name} ${face}${k.text ? `, ${k.text}` : ''}`}
      aria-pressed={selected}
      onPointerDown={onPointerDown}
      onClick={(e) => {
        e.stopPropagation();
        onClick();
      }}
    >
      <Face face={face} />
      {k.badge && (
        <span className="rq-die__badge">
          <svg viewBox="0 0 10 14" aria-hidden="true">
            <path d={EMBLEM[kind]} />
          </svg>
          {k.badge}
        </span>
      )}
    </button>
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
