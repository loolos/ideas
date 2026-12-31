import { tx } from '../../../shared/i18n';
import { Castle, Sheet } from '../parts';
import { ATTACK, FAVOUR, GOAL, MONTHS } from './engine';

/** How the level is won and lost, and what helps. */
export function Goal({ onClose }: { onClose: () => void }) {
  return (
    <Sheet onClose={onClose}>
      <h2>{tx(`拿到 ${GOAL} 座城就赢`, `Win ${GOAL} cities`)}</h2>
      <div className="rq-goal rq-goal--cities" aria-hidden="true">
        {Array.from({ length: GOAL }, (_, i) => (
          <Castle key={i} />
        ))}
      </div>
      <p>{tx(`限 ${MONTHS} 个月，打下的、送来的都算，布尔戈斯不算。`, `Within ${MONTHS} months, by force or as gifts. Burgos does not count.`)}</p>
      <p>{tx('布尔戈斯失守就输。任何一派的城全没了，哈里发国重新统一，也输。', 'You lose if Burgos falls, or if either side has no city left and the caliphate is whole again.')}</p>
      <h3>{tx('提示', 'Tips')}</h3>
      <ul>
        <li>{tx('前几个月先攒钱，快撑不住了才放一颗防守。', 'Save gold in the first months and defend only when you must.')}</li>
        <li>{tx('多打强的那派，别让弱的被吞掉。', 'Attack the stronger side more often, so the weaker one is not swallowed.')}</li>
        <li>{tx(`人情到 ${FAVOUR.calm} 他不打你，满 ${FAVOUR.most} 送你一座城，每派只送一次。`, `At ${FAVOUR.calm} favour he leaves you alone, at ${FAVOUR.most} he gives you a city, each side once.`)}</li>
        <li>{tx(`只放 1 颗不算进攻，${ATTACK} 颗以上才会掉人情。`, `One die is no attack; ${ATTACK} or more cost favour.`)}</li>
        <li>{tx('多一座城多一颗骰子，少一座少一颗，三方都一样。', 'A city more is a die more and a city less a die less, for all three.')}</li>
      </ul>
      <button type="button" className="rq-btn rq-btn--main" onClick={onClose}>
        {tx('知道了', 'Got it')}
      </button>
    </Sheet>
  );
}
