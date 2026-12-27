import { tx } from '../../../shared/i18n';
import { Face } from '../DieView';
import { Heart, Letter, Swords } from './icons';

function Die({ x, y, face, from }: { x: number; y: number; face: number; from?: string }) {
  return (
    <svg x={x} y={y} width={22} height={22} viewBox="0 0 22 22" className={`rq-lesson__die${from ? ` ${from}` : ''}`}>
      <rect x="1" y="1" width="20" height="20" rx="5" />
      <Face face={face} />
    </svg>
  );
}

const ARROW = 'M0,0H18M12,-6L18,0L12,6';

/** What a die does for an ally, without words: an envoy brings one of his dice, a fighting die wins his heart. */
export function Lesson() {
  return (
    <svg
      className="rq-lesson"
      viewBox="0 0 250 66"
      role="img"
      aria-label={tx('出使：下周盟友借你一颗骰子。援助：没打输，盟友多一颗心。', 'Envoy: next week the ally lends you a die. Help: if the line holds, he trusts you more.')}
    >
      <Die x={30} y={4} face={1} />
      <path d={ARROW} transform="translate(62,15)" className="rq-lesson__arrow" />
      <svg x={92} y={4} width={29} height={22} className="rq-lesson__icon">
        <Letter />
      </svg>
      <path d={ARROW} transform="translate(134,15)" className="rq-lesson__arrow" />
      <text x={164} y={21}>+</text>
      <Die x={178} y={4} face={5} from="castile" />
      <Die x={30} y={39} face={4} />
      <path d={ARROW} transform="translate(62,50)" className="rq-lesson__arrow" />
      <svg x={92} y={39} width={29} height={22} className="rq-lesson__icon">
        <Swords />
      </svg>
      <path d={ARROW} transform="translate(134,50)" className="rq-lesson__arrow" />
      <text x={164} y={56}>+</text>
      <svg x={178} y={39} width={22} height={22}>
        <Heart />
      </svg>
    </svg>
  );
}
