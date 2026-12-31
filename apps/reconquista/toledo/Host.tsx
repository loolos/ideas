import { tx } from '../../../shared/i18n';
import { Face } from '../DieView';
import { Castle } from '../parts';
import { COUNTDOWN, HOST, STAND, outcome, CITIES, type Game } from './engine';
import { Banner, BlackShip } from './icons';

/** The countdown to the landing; afterwards a banner for each month that Toledo has to hold. `game` has the dice, `now` what has been told. */
export function Countdown({ game, now, jump }: { game: Game; now: Game; jump: boolean }) {
  if (now.phase === 'host')
    return (
      <div className="rq-doom rq-doom--stand" role="img" aria-label={tx(`托莱多守了 ${now.held}/${STAND} 个月`, `Toledo has held for ${now.held} of ${STAND} months`)}>
        <Castle />
        {Array.from({ length: STAND }, (_, i) => (
          <Banner key={i} on={i < now.held} />
        ))}
        <b>
          {now.held}/{STAND}
        </b>
      </div>
    );
  const falls = CITIES.filter((c) => {
    const o = outcome(game, c);
    return o.type === 'siege' && o.falls;
  }).length;
  const wide = (n: number) => ({ width: `${Math.min(100, (n / COUNTDOWN.full) * 100)}%` });
  const share = now.countdown / COUNTDOWN.full;
  return (
    <div
      className={`rq-doom${share >= 0.75 ? ' rq-doom--near' : ''}${jump ? ' rq-doom--jump' : ''}`}
      role="img"
      aria-label={tx(`大军倒计时 ${now.countdown}/${COUNTDOWN.full}`, `The Almoravids land at ${COUNTDOWN.full}; now ${now.countdown}`)}
    >
      <div className="rq-doom__bar">
        {game === now && <u style={wide(now.countdown + COUNTDOWN.month + falls * COUNTDOWN.city)} />}
        <i style={wide(now.countdown)} />
        <span>{tx('大军将至', 'They are coming')}</span>
      </div>
      <b>
        {now.countdown}/{COUNTDOWN.full}
      </b>
      <BlackShip />
    </div>
  );
}

/** The sky goes dark, the fleet comes in, and the black dice crash down one by one. */
export function Landing() {
  return (
    <div className="rq-landing" role="img" aria-label={tx(`穆拉比特大军登陆，${HOST.first} 颗黑骰`, `The Almoravids land with ${HOST.first} black dice`)}>
      <svg className="rq-landing__sea" viewBox="0 0 360 640" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
        <path d="M0,250C80,236 170,262 250,246S340,238 360,244V640H0Z" fill="#1b2b38" />
        <path d="M0,236C60,222 110,240 170,232S300,214 360,230V262H0Z" fill="#0f1417" />
        <g className="rq-landing__fleet">
          {[[40, 330, 1.5], [120, 300, 1.1], [205, 340, 1.8], [300, 305, 1.3], [80, 420, 2.4], [280, 430, 2.7], [170, 490, 3.4], [20, 540, 3], [320, 560, 3.4]].map(([x, y, s], i) => (
            <g key={i} transform={`translate(${x},${y}) scale(${s})`}>
              <path d="M0,-22C12,-16 16,-6 14,4H0ZM-3,-16C-10,-10 -14,-4 -14,4H-3ZM-18,7H18C16,14 12,16 8,16H-8C-14,16 -16,12 -18,7Z" fill="#050607" stroke="#6b2a22" strokeWidth="0.5" />
            </g>
          ))}
        </g>
      </svg>
      <div className="rq-landing__dice">
        {Array.from({ length: HOST.first }, (_, i) => (
          <span key={i} className="rq-foe rq-foe--almoravid" style={{ animationDelay: `${2100 + i * 140}ms` }}>
            <Face face={[6, 5, 6, 4, 6, 3][i % 6]} />
          </span>
        ))}
      </div>
      <b>{tx('穆拉比特大军登陆！', 'The Almoravids land!')}</b>
    </div>
  );
}

/** Two more black dice, every month. */
export function More() {
  return (
    <div className="rq-more" role="img" aria-label={tx(`大军又添 ${HOST.more} 颗黑骰`, `${HOST.more} more black dice`)}>
      {Array.from({ length: HOST.more }, (_, i) => (
        <span key={i} className="rq-foe rq-foe--almoravid" style={{ animationDelay: `${i * 220}ms` }}>
          <Face face={6} />
        </span>
      ))}
      <b>+{HOST.more}</b>
    </div>
  );
}

/** The black tide draws back from Toledo and the sun comes up. */
export function Dawn() {
  return (
    <div className="rq-dawn" role="img" aria-label={tx('大军退去，托莱多守住了', 'They withdraw. Toledo stands')}>
      <i />
      <Castle />
      <b>{tx('大军退了！', 'They withdraw!')}</b>
    </div>
  );
}
