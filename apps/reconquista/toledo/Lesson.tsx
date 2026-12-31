import { tx } from '../../../shared/i18n';
import { Face } from '../DieView';
import { Castle } from '../parts';
import { COUNTDOWN, STAND } from './engine';
import { Banner, BlackShip } from './icons';

const ARROW = 'M0,0H16M10,-6L16,0L10,6';
const City = ({ x, y, of, size = 26 }: { x: number; y: number; of: 'cordoba' | 'castile'; size?: number }) => (
  <svg x={x} y={y} width={size} height={size * 0.86} className={`rq-lesson__city ${of}`}>
    <Castle />
  </svg>
);
const Bar = ({ x, y, w, share, next = 0 }: { x: number; y: number; w: number; share: number; next?: number }) => (
  <g className="rq-lesson__doom">
    <rect x={x} y={y} width={w} height={10} rx={3} />
    {next > 0 && <rect x={x} y={y} width={w * (share + next)} height={10} rx={3} className="next" />}
    <rect x={x} y={y} width={w * share} height={10} rx={3} className="on" />
  </g>
);

/** Every city taken gives a die and brings the black fleet closer; when the bar is full, Toledo has to stand. */
export function CountdownLesson() {
  return (
    <svg
      className="rq-lesson"
      viewBox="0 0 280 66"
      role="img"
      aria-label={tx(
        `每拿一座城多一颗骰子，但倒计时跳 ${COUNTDOWN.city} 格。倒计时满，黑色大军登陆，托莱多要守 ${STAND} 个月。`,
        `Each city gives a die, but the countdown jumps ${COUNTDOWN.city}. When it is full the black army lands, and Toledo must hold for ${STAND} months.`,
      )}
    >
      <City x={14} y={3} of="castile" />
      <path d={ARROW} transform="translate(48,14)" className="rq-lesson__arrow" />
      <text x={72} y={20}>
        +
      </text>
      <svg x={83} y={3} width={22} height={22} viewBox="0 0 22 22" className="rq-lesson__die castile">
        <rect x="1" y="1" width="20" height="20" rx="5" />
        <Face face={5} />
      </svg>
      <Bar x={122} y={9} w={104} share={0.35} next={0.27} />
      <text x={150} y={34} className="rq-lesson__bad" fontSize={12}>
        +{COUNTDOWN.city}
      </text>
      <svg x={234} y={1} width={30} height={26} className="rq-lesson__ship">
        <BlackShip />
      </svg>
      <Bar x={14} y={47} w={62} share={1} />
      <path d={ARROW} transform="translate(84,52)" className="rq-lesson__arrow" />
      {[0, 1, 2].map((i) => (
        <svg key={i} x={108 + i * 19} y={42} width={18} height={18} viewBox="0 0 22 22" className="rq-lesson__die black">
          <rect x="1" y="1" width="20" height="20" rx="5" />
          <Face face={6} />
        </svg>
      ))}
      <City x={170} y={40} of="castile" />
      {Array.from({ length: STAND }, (_, i) => (
        <svg key={i} x={200 + i * 14} y={42} width={14} height={18}>
          <Banner on />
        </svg>
      ))}
    </svg>
  );
}

const Army = ({ y }: { y: number }) => (
  <svg x={14} y={y} width={20} height={20} viewBox="0 0 22 22" className="rq-lesson__die black">
    <rect x="1" y="1" width="20" height="20" rx="5" />
    <Face face={6} />
  </svg>
);

/** Three armies: a city in the way holds one of them up, an open road leads straight to Toledo. */
export function RoutesLesson() {
  return (
    <svg
      className="rq-lesson"
      viewBox="0 0 280 66"
      role="img"
      aria-label={tx('大军分三路。路上有你的城，要先攻下它；没有就直奔托莱多。', 'They come by three routes. A city of yours on the way has to fall first; an open road leads straight to Toledo.')}
    >
      <Army y={4} />
      <path d="M40,14H96M88,7L96,14L88,21" className="rq-lesson__black" />
      <City x={106} y={2} of="castile" />
      <path d="M140,14H206" className="rq-lesson__black rq-lesson__black--dash" />
      <Army y={42} />
      <path d="M40,52H206M198,45L206,52L198,59" className="rq-lesson__black" />
      <g className="rq-lesson__goal">
        <City x={222} y={16} of="castile" size={36} />
      </g>
    </svg>
  );
}
