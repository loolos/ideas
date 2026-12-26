import { tx } from '../../../shared/i18n';
import { Face } from '../DieView';
import { AMBUSH } from './engine';

const SIZE = 17;

function Die({ x, y, face, foe, late }: { x: number; y: number; face: number; foe?: boolean; late?: number }) {
  return (
    <svg x={x} y={y} width={SIZE} height={SIZE} viewBox="0 0 22 22" className={`rq-lesson__die${foe ? ' foe' : ''}`} style={{ animationDelay: `${late ?? 0}s` }}>
      <rect x="1" y="1" width="20" height="20" rx="5" />
      <Face face={face} />
    </svg>
  );
}

/** A red die in two halves. */
function Broken({ x, y }: { x: number; y: number }) {
  return (
    <g transform={`translate(${x},${y})`} className="rq-lesson__broken">
      <path d="M4,0H9L6,7L9,16H4A4,4 0 0 1 0,12V4A4,4 0 0 1 4,0Z" transform="rotate(-14 8 8)" />
      <path d="M11,0H14A4,4 0 0 1 18,4V12A4,4 0 0 1 14,16H11L8,7Z" transform="rotate(14 8 8) translate(3 0)" />
    </g>
  );
}

const PEAKS: [number, number, number][] = [
  [92, 13, 0.9],
  [113, 11, 1.1],
  [136, 12, 1],
  [159, 13, 1.1],
  [184, 17, 1.4],
  [207, 19, 1.7],
  [234, 19, 1.8],
  [260, 18, 1.6],
];

/** Ambushes without words: the road narrows, fewer red dice fit, and where the player wins by enough one of them breaks. */
export function Lesson() {
  return (
    <svg
      className="rq-lesson"
      viewBox="0 0 280 84"
      role="img"
      aria-label={tx(`让敌人进山再伏击：在山坡赢 ${AMBUSH.slope} 点，或在峡谷赢 ${AMBUSH.gorge} 点，敌人永久少一颗骰子。`, `Let them into the mountains and ambush them: win by ${AMBUSH.slope} on the slope or by ${AMBUSH.gorge} in the gorge, and the enemy loses a die for good.`)}
    >
      <path d="M0,2H66L88,10H164L186,20H280V42H186L164,52H88L66,60H0Z" className="rq-lesson__road" />
      {PEAKS.map(([x, y, s]) => (
        <path key={x} d="M-9,0L0,-11L9,0Z" transform={`translate(${x},${y}) scale(${s})`} className="rq-lesson__peak" />
      ))}
      <Die x={14} y={4} face={6} foe />
      <Die x={14} y={22.5} face={5} foe />
      <Die x={14} y={41} face={2} foe />
      <path d="M40,31H60M54,25L60,31L54,37" className="rq-lesson__arrow" />
      <Die x={98} y={13} face={4} foe late={0.5} />
      <Die x={98} y={32} face={1} foe late={0.5} />
      <Die x={136} y={13} face={6} late={0.5} />
      <Die x={136} y={32} face={4} late={0.5} />
      <Die x={204} y={22.5} face={2} foe late={1} />
      <Die x={242} y={22.5} face={5} late={1} />
      <g className="rq-lesson__win" style={{ animationDelay: '0.9s' }}>
        <text x={101} y={76}>
          +{AMBUSH.slope}
        </text>
        <Broken x={130} y={62} />
      </g>
      <g className="rq-lesson__win" style={{ animationDelay: '1.4s' }}>
        <text x={207} y={76}>
          +{AMBUSH.gorge}
        </text>
        <Broken x={236} y={62} />
      </g>
    </svg>
  );
}
