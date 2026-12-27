import { tx } from '../../../shared/i18n';
import { Face } from '../DieView';
import { Heart, Swords } from './icons';

function Die({ x, y, face, of }: { x: number; y: number; face: number; of: 'leon' | 'castile' | 'caliph' }) {
  return (
    <svg x={x} y={y} width={22} height={22} viewBox="0 0 22 22" className={`rq-lesson__die ${of}`}>
      <rect x="1" y="1" width="20" height="20" rx="5" />
      <Face face={face} />
    </svg>
  );
}

const ARROW = 'M0,0H18M12,-6L18,0L12,6';

/** What help brings, without words: first the ally's heart, and once his own dice are enough, a die of his. */
export function Lesson() {
  return (
    <svg
      className="rq-lesson"
      viewBox="0 0 250 66"
      role="img"
      aria-label={tx('援助盟友，他更信任你；等他自己守得住，就还你一颗骰子。', 'Help an ally and he trusts you more. Once his own dice are enough, he gives you one back.')}
    >
      <Die x={42} y={4} face={4} of="leon" />
      <path d={ARROW} transform="translate(70,15)" className="rq-lesson__arrow" />
      <svg x={94} y={4} width={29} height={22} className="rq-lesson__icon">
        <Swords />
      </svg>
      <path d={ARROW} transform="translate(132,15)" className="rq-lesson__arrow" />
      <text x={164} y={21}>+</text>
      <svg x={178} y={4} width={22} height={22}>
        <Heart />
      </svg>
      <Die x={18} y={39} face={6} of="castile" />
      <Die x={42} y={39} face={5} of="castile" />
      <text x={69} y={56}>&gt;</text>
      <Die x={84} y={39} face={3} of="caliph" />
      <Die x={108} y={39} face={1} of="caliph" />
      <Die x={132} y={39} face={2} of="caliph" />
      <path d={ARROW} transform="translate(161,50)" className="rq-lesson__arrow" />
      <text x={186} y={56}>+</text>
      <Die x={200} y={39} face={5} of="castile" />
    </svg>
  );
}
