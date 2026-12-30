import { tx } from '../../../shared/i18n';
import { Face } from '../DieView';
import { Castle } from '../parts';
import { Swords } from '../simancas/icons';
import { FAVOUR } from './engine';
import { Hands, Truce } from './icons';

const ARROW = 'M0,0H16M10,-6L16,0L10,6';

function Die({ x, y, face }: { x: number; y: number; face: number }) {
  return (
    <svg x={x} y={y} width={22} height={22} viewBox="0 0 22 22" className="rq-lesson__die castile">
      <rect x="1" y="1" width="20" height="20" rx="5" />
      <Face face={face} />
    </svg>
  );
}
const City = ({ x, y, of, size = 26 }: { x: number; y: number; of: 'cordoba' | 'berbers' | 'castile'; size?: number }) => (
  <svg x={x} y={y} width={size} height={size * 0.86} className={`rq-lesson__city ${of}`}>
    <Castle />
  </svg>
);
const Pips = ({ x, y, n }: { x: number; y: number; n: number }) => (
  <>
    {Array.from({ length: FAVOUR.most }, (_, i) => (
      <rect key={i} x={x + i * 9} y={y} width={7} height={12} rx={2} className={i < n ? 'rq-lesson__pip on' : 'rq-lesson__pip'} />
    ))}
  </>
);

/** Attack one side and the other owes you: at four he stops fighting you, at six he gives a city. */
export function FavourLesson() {
  return (
    <svg
      className="rq-lesson"
      viewBox="0 0 280 66"
      role="img"
      aria-label={tx('用两颗骰子打一派，另一派的人情就上涨。到 4 他不打你，满 6 送你一座城。', 'Attack one side with two dice and the other owes you favour. At 4 he stops fighting you, at 6 he gives you a city.')}
    >
      <Die x={18} y={3} face={5} />
      <Die x={42} y={3} face={4} />
      <svg x={70} y={4} width={27} height={20} className="rq-lesson__icon">
        <Swords />
      </svg>
      <City x={102} y={2} of="cordoba" />
      <path d={ARROW} transform="translate(138,14)" className="rq-lesson__arrow" />
      <City x={166} y={2} of="berbers" />
      <svg x={198} y={3} width={32} height={22} className="rq-lesson__hands">
        <Hands />
      </svg>
      <text x={234} y={21}>▲</text>
      <Pips x={14} y={43} n={4} />
      <path d={ARROW} transform="translate(75,49)" className="rq-lesson__arrow" />
      <svg x={98} y={37} width={24} height={24} className="rq-lesson__truce">
        <Truce />
      </svg>
      <Pips x={144} y={43} n={6} />
      <path d={ARROW} transform="translate(205,49)" className="rq-lesson__arrow" />
      <text x={228} y={55}>+</text>
      <City x={241} y={37} of="castile" />
    </svg>
  );
}

/** When one side swallows the other the game is lost, so hit the stronger one. */
export function UnionLesson() {
  return (
    <svg
      className="rq-lesson"
      viewBox="0 0 280 66"
      role="img"
      aria-label={tx('一派把另一派吞掉，你就输。所以要打城多的那派。', 'If one side swallows the other, you lose. So attack the one with more cities.')}
    >
      {[0, 1, 2, 3].map((i) => (
        <City key={i} x={44 + i * 23} y={4} of="cordoba" size={21} />
      ))}
      <path d={ARROW} transform="translate(143,14)" className="rq-lesson__arrow" />
      <g opacity={0.35}>
        <City x={170} y={4} of="berbers" size={21} />
      </g>
      <path d="M168,3L194,25M194,3L168,25" className="rq-lesson__cross" />
      <text x={203} y={21} className="rq-lesson__bad">
        {tx('= 输', '= lost')}
      </text>
      <Die x={40} y={39} face={6} />
      <Die x={64} y={39} face={3} />
      <path d={ARROW} transform="translate(94,50)" className="rq-lesson__arrow" />
      {[0, 1, 2, 3].map((i) => (
        <City key={i} x={121 + i * 23} y={41} of="cordoba" size={21} />
      ))}
      <path d="M220,50L226,57L239,41" className="rq-lesson__tick" />
    </svg>
  );
}
