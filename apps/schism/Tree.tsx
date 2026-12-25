import { tx } from '../../shared/i18n';
import { useEffect, useRef } from 'react';
import { BRANCHES, BRANCH } from './branches';
import { CHAPTERS } from './chapters';
import type { BranchId, ChapterKind } from './types';

interface Props {
  /** Chapters the player has finished. */
  done: Set<number>;
  kinds: ChapterKind[];
  onBranch: (id: BranchId) => void;
  /** One chapter's vote to mark: the branch chosen and the chapter number. */
  mark?: { branch: BranchId; no: number } | null;
}

const CHAPTER_COUNT = CHAPTERS.length;
const STEP = 26;
const LEFT = 24;
const X = (c: number) => LEFT + 12 + c * STEP;
const END = X(CHAPTER_COUNT) + 14;
const ROW = 26;
const TOP = 52;
/** Lanes run from -6 (top) to 9 (bottom); the trunk (0) gets extra room for its marks. */
const Y = (lane: number) => TOP + (lane + 6) * ROW + (lane > 0 ? 14 : 0) + (lane >= 0 ? 14 : 0);
const WIDTH = END + tx(190, 215);
const HEIGHT = Y(9) + 30;

const forkX = (id: BranchId) => {
  const b = BRANCH[id];
  return X(b.chapter) + (b.parent === 'reformed' ? 13 : id === 'methodist' ? -10 : 0);
};

export function Tree({ done, kinds, onBranch, mark }: Props) {
  const seen = (c: number) => done.has(c);
  const trunkY = Y(0);
  const box = useRef<HTMLDivElement>(null);
  const dot = mark ? (mark.branch === 'trunk' ? { x: X(mark.no), y: trunkY } : { x: Math.max(X(mark.no), forkX(mark.branch)), y: Y(BRANCH[mark.branch].lane) }) : null;
  useEffect(() => {
    // Bring the marked vote into view.
    if (box.current && dot) box.current.scrollLeft = dot.x - box.current.clientWidth / 2;
  }, [dot?.x]); // eslint-disable-line react-hooks/exhaustive-deps
  return (
    <div className="sc-tree" role="region" aria-label={tx("教派之树", 'The tree of churches')} ref={box}>
      <svg width={WIDTH} height={HEIGHT} viewBox={`0 0 ${WIDTH} ${HEIGHT}`} role="img" aria-label={tx("教派之树", 'The tree of churches')}>
        {kinds.map((_, i) => (
          <text key={i} x={X(i + 1)} y={24} className={`sc-tree__no${seen(i + 1) ? '' : ' sc-tree__no--off'}`}>
            {i + 1}
          </text>
        ))}
        <line x1={LEFT} x2={X(1)} y1={trunkY} y2={trunkY} stroke={BRANCH.judaism.color} strokeWidth={4} />
        <text x={LEFT} y={trunkY + 20} className="sc-tree__root">{tx('第二圣殿时期犹太教', 'Second Temple Judaism')}</text>
        <line x1={X(1)} x2={END} y1={trunkY} y2={trunkY} stroke={BRANCH.trunk.color} strokeWidth={4} />
        {BRANCHES.filter((b) => b.id !== 'trunk').map((b) => {
          const on = seen(b.chapter);
          const parentY = b.parent === 'root' ? trunkY : Y(BRANCH[b.parent].lane);
          const x0 = forkX(b.id);
          const x1 = b.endsAt ? X(b.endsAt + 1) : END;
          const y = Y(b.lane);
          return (
            <g key={b.id}>
              <path
                d={`M${x0} ${parentY}V${y}H${x1}`}
                fill="none"
                stroke={on ? b.color : 'var(--sc-faint)'}
                strokeWidth={on ? 3 : 1.5}
                strokeDasharray={on ? undefined : '4 4'}
              />
              <circle cx={x0} cy={parentY} r={4} fill={on ? b.color : 'var(--sc-faint)'} />
              <TreeLabel x={x1 + 8} y={y} on={on} name={b.name} onClick={() => onBranch(b.id)} />
            </g>
          );
        })}
        <TreeLabel x={END + 8} y={trunkY} on name={BRANCH.trunk.name} bold onClick={() => onBranch('trunk')} />
        {kinds.map((kind, i) => {
          const c = i + 1;
          if (kind === 'split') return null;
          const y = c === BRANCH.methodist.chapter ? Y(BRANCH.anglican.lane) : trunkY;
          const x = X(c) + (c === BRANCH.methodist.chapter ? 6 : 0);
          const cls = `sc-tree__mark${seen(c) ? '' : ' sc-tree__mark--off'}`;
          return kind === 'interlude' ? (
            <path key={c} d={`M${x} ${y - 8}l8 8l-8 8l-8 -8z`} className={cls} />
          ) : (
            <circle key={c} cx={x} cy={y} r={7} className={cls} />
          );
        })}
        {dot && mark && (
          <g className="sc-tree__mark-vote">
            <circle cx={dot.x} cy={dot.y} r={7} fill={BRANCH[mark.branch].color} stroke="var(--sc-surface)" strokeWidth={2.5} />
            <text x={dot.x} y={dot.y - 13} textAnchor="middle" className="sc-tree__bold">{tx('你的这一票', 'Your vote')}</text>
          </g>
        )}
      </svg>
    </div>
  );
}

function TreeLabel(props: { x: number; y: number; on: boolean; name: string; bold?: boolean; onClick: () => void }) {
  const { x, y, on, name, bold, onClick } = props;
  return (
    <g className="sc-tree__label" onClick={on ? onClick : undefined}>
      <rect x={x - 4} y={y - 13} width={tx(170, 200)} height={26} fill="transparent" />
      <text x={x} y={y + 4.5} className={`${on ? '' : 'sc-tree__q'}${bold ? ' sc-tree__bold' : ''}`}>
        {on ? name : tx('？', '?')}
      </text>
    </g>
  );
}
