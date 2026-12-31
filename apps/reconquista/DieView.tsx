import type { PointerEvent, ReactNode, Ref } from 'react';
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

/** The peak in the corner of a mountain die. */
export function HillMark() {
  return (
    <svg className="rq-die__hill" viewBox="0 0 16 12" aria-hidden="true">
      <path d="M0,12L6,2L9,7L11,4L16,12Z" />
    </svg>
  );
}

/** The mark of a die that fights better beside its like: two dice side by side. */
export function BondMark() {
  return (
    <svg className="rq-die__hill rq-die__pair" viewBox="0 0 22 12" aria-hidden="true">
      <rect x="1" y="1" width="9.5" height="10" rx="2.4" />
      <rect x="11.5" y="1" width="9.5" height="10" rx="2.4" />
      <circle cx="5.75" cy="6" r="1.7" />
      <circle cx="16.25" cy="6" r="1.7" />
    </svg>
  );
}

/** The mark of a die that fights better beside an ally. */
export function AidMark() {
  return (
    <svg className="rq-die__hill rq-die__aid" viewBox="0 0 18 16" aria-hidden="true">
      <path d="M3,2L14,13M15,2L4,13" />
    </svg>
  );
}

/** The mark of a die that fights better in defence: a shield. */
export function GuardMark() {
  return (
    <svg className="rq-die__hill rq-die__guard" viewBox="0 0 16 18" aria-hidden="true">
      <path d="M8,1L15,3.5V9C15,13 12,15.8 8,17C4,15.8 1,13 1,9V3.5Z" />
      <path d="M8,4.5V13.5M4.2,8H11.8" />
    </svg>
  );
}

/** The mark of a die that fights better before enemy walls: a ram that hits a wall. */
export function StormMark() {
  return (
    <svg className="rq-die__hill rq-die__storm" viewBox="0 0 18 18" aria-hidden="true">
      <rect x="1" y="1" width="16" height="16" rx="4" />
      <path d="M4,9H9.5M7,6L10,9L7,12M13.5,4.5V13.5" />
    </svg>
  );
}

/** A die upgraded more than once: a chevron for each level in the other corner. */
function LevelMark({ n }: { n: number }) {
  return (
    <svg className="rq-die__twice" viewBox="0 0 14 14" aria-hidden="true">
      <path d={n > 2 ? 'M2.5,5L7,1.5L11.5,5M2.5,9L7,5.5L11.5,9M2.5,13L7,9.5L11.5,13' : 'M2.5,7L7,3L11.5,7M2.5,12L7,8L11.5,12'} />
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
  /** Upgraded: it has a gold edge. */
  bond?: boolean;
  /** Upgraded for the mountains: a green edge and a peak. */
  hill?: boolean;
  /** Upgraded to help allies: a gold edge and swords. */
  aid?: boolean;
  /** Upgraded for defence: a gold edge and a shield. */
  guard?: boolean;
  /** Upgraded for sieges: a gold edge and a ram. */
  storm?: boolean;
  /** Upgraded a second time. */
  twice?: boolean;
  /** How often it was upgraded, where that can be more than twice. */
  level?: number;
  /** Whose die it is, where several kingdoms play: it has his colour. */
  from?: string;
  /** It will be lost at the end of the month. */
  doomed?: boolean;
  /** What its upgrade adds right now. */
  plus?: number;
  /** While a die is chosen for an upgrade: whether this one can be. */
  pick?: boolean;
  /** Place in the row: the dice stop rolling one after the other. */
  order: number;
  onPointerDown: (e: PointerEvent<HTMLButtonElement>) => void;
  onClick: () => void;
}

const kindOf = ({ bond, hill, aid, guard, storm, from }: Pick<Props, 'bond' | 'hill' | 'aid' | 'guard' | 'storm' | 'from'>) => `${from ? ` rq-die--${from}` : ''}${bond || aid || guard || storm ? ' rq-die--bond' : hill ? ' rq-die--hill' : ''}`;

export function DieButton({ id, face, selected, dragging, roll, fresh, bond, hill, aid, guard, storm, twice, level = twice ? 2 : 1, from, doomed, plus, pick, order, onPointerDown, onClick }: Props) {
  return (
    <button
      type="button"
      data-die={id}
      className={`rq-die${selected ? ' rq-die--sel' : ''}${dragging ? ' rq-die--drag' : ''}${kindOf({ bond, hill, aid, guard, storm, from })}${plus ? ' rq-die--plus' : ''}${doomed ? ' rq-die--doomed' : ''}${pick ? ' rq-die--pick' : pick === false ? ' rq-die--off' : ''}${fresh ? ' rq-new' : roll ? ' rq-die--roll' : ''}`}
      style={{ animationDelay: `${order * 45}ms` }}
      aria-label={(level > 1 ? tx(`${level} 级`, `Level ${level}: `) : '') + (bond ? tx(`升级过的骰子 ${face}`, `Upgraded die ${face}`) : hill ? tx(`山地骰 ${face}`, `Mountain die ${face}`) : aid ? tx(`援军骰 ${face}`, `Relief die ${face}`) : storm ? tx(`攻城骰 ${face}`, `Siege die ${face}`) : guard ? tx(`守城骰 ${face}`, `Guard die ${face}`) : from && from !== 'leon' ? tx(`盟友的骰子 ${face}`, `Ally’s die ${face}`) : tx(`骰子 ${face}`, `Die ${face}`))}
      aria-pressed={selected}
      onPointerDown={onPointerDown}
      onClick={(e) => {
        e.stopPropagation();
        onClick();
      }}
    >
      <Face face={face} />
      {hill && <HillMark />}
      {aid && <AidMark />}
      {guard && <GuardMark />}
      {bond && <BondMark />}
      {storm && <StormMark />}
      {level > 1 && <LevelMark n={level} />}
      {plus !== undefined && <em>+{plus}</em>}
    </button>
  );
}

/** The die in the air. It starts at x, y; the drag then moves the element itself, which is smoother than rendering. */
export function GhostDie({ ref, face, bond, hill, aid, guard, storm, twice, level = twice ? 2 : 1, from, x, y }: { ref: Ref<HTMLDivElement>; face: number; bond?: boolean; hill?: boolean; aid?: boolean; guard?: boolean; storm?: boolean; twice?: boolean; level?: number; from?: string; x: number; y: number }) {
  return (
    <div ref={ref} className="rq-ghost" style={{ transform: `translate(${x}px,${y}px)` }} aria-hidden="true">
      <span className={`rq-die${kindOf({ bond, hill, aid, guard, storm, from })}`}>
        <Face face={face} />
        {hill && <HillMark />}
        {aid && <AidMark />}
        {guard && <GuardMark />}
        {bond && <BondMark />}
        {storm && <StormMark />}
      {level > 1 && <LevelMark n={level} />}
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

/** Dice without room that are drawn; more are only counted. */
const BENCH = 4;

/** In the corner of the map: how many dice the enemy has where `total` is given, those that found no room this month, and what `children` adds. */
export function FoeStrip({ total, bench = [], shining, children }: { total?: number; bench?: number[]; shining?: boolean; children?: ReactNode }) {
  if (!total && !bench.length && !children) return null;
  const shown = bench.slice(0, BENCH);
  return (
    <div className={`rq-foes${shining ? ' rq-pop' : ''}`}>
      <small>{tx('敌方', 'Enemy')}</small>
      {total !== undefined && (
        <b key={total} className="rq-foes__total" role="img" aria-label={tx(`敌人一共 ${total} 颗骰子`, `The enemy has ${total} dice in all`)}>
          <span className="rq-foe">
            <Face face={6} />
          </span>
          ×{total}
        </b>
      )}
      {bench.length > 0 && (
        <span className="rq-foes__bench" role="img" aria-label={tx(`敌人有 ${bench.length} 颗骰子放不下`, `${bench.length} enemy dice have no room`)}>
          {shown.map((face, i) => (
            <span key={i} className="rq-foe">
              <Face face={face} />
            </span>
          ))}
          {bench.length > BENCH && `+${bench.length - BENCH}`}
        </span>
      )}
      {children}
    </div>
  );
}

/** When the next enemy die arrives; `label` says it in words. */
export function ReliefClock({ left, label }: { left: number; label: string }) {
  return (
    <span className="rq-foes__relief" role="img" aria-label={label}>
      <svg viewBox="0 0 16 20" aria-hidden="true">
        <path d="M1,1H15M1,19H15M3,1C3,7 7,8 7,10C7,12 3,13 3,19M13,1C13,7 9,8 9,10C9,12 13,13 13,19" />
        <path d="M4.6,18L8,13.4L11.4,18ZM5,5H11L8,8.6Z" />
      </svg>
      {left}
      <svg className="rq-foe" viewBox="0 0 22 22" aria-hidden="true">
        <path d="M11,5V17M5,11H17" />
      </svg>
    </span>
  );
}
