import { tx } from '../../../shared/i18n';
import { Castle, Sheet } from '../parts';
import { COUNTDOWN, STAND, TRIBUTE, UPGRADE } from './engine';
import { Banner, BlackShip } from './icons';

/** How the level is won and lost, and what helps. */
export function Goal({ onClose }: { onClose: () => void }) {
  return (
    <Sheet onClose={onClose}>
      <h2>{tx(`拿下托莱多，守住 ${STAND} 个月`, `Take Toledo and hold it for ${STAND} months`)}</h2>
      <div className="rq-goal rq-goal--toledo" aria-hidden="true">
        <Castle />
        <BlackShip />
        {Array.from({ length: STAND }, (_, i) => (
          <Banner key={i} on />
        ))}
      </div>
      <p>{tx(`倒计时满 ${COUNTDOWN.full}，穆拉比特大军登陆。那时托莱多不在手里就输；之后丢了托莱多也输。`, `At ${COUNTDOWN.full} the Almoravids land. Without Toledo by then you lose, and you lose if it falls later.`)}</p>
      <h3>{tx('提示', 'Tips')}</h3>
      <ul>
        <li>{tx(`倒计时每月 +${COUNTDOWN.month}，每拿一座城再 +${COUNTDOWN.city}。`, `The countdown grows by ${COUNTDOWN.month} a month and ${COUNTDOWN.city} more for each city you take.`)}</li>
        <li>{tx('多占城：多几颗骰子，也多几道缓冲，但大军来得早。', 'More cities: more dice and a buffer, but the army comes sooner.')}</li>
        <li>{tx(`少占城：多收贡金（每座每月 ${TRIBUTE} 金），攒钱守托莱多。`, `Fewer cities: more tribute (${TRIBUTE} gold each a month) and money to defend Toledo.`)}</li>
        <li>{tx(`守城骰能升 ${UPGRADE.most.guard} 级，大军来之前尽量升满。`, `Guard dice have ${UPGRADE.most.guard} levels. Raise them before the army lands.`)}</li>
        <li>{tx('三座缓冲城丢了不算输，只有托莱多不能丢。', 'The other three cities may fall. Only Toledo may not.')}</li>
      </ul>
      <button type="button" className="rq-btn rq-btn--main" onClick={onClose}>
        {tx('知道了', 'Got it')}
      </button>
    </Sheet>
  );
}
