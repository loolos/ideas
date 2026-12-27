import { tx } from '../../../shared/i18n';
import { Castle, Sheet } from '../parts';
import { CAMP, HEARTS, WEEKS } from './engine';

/** How the level is won and lost, and what helps. */
export function Goal({ onClose }: { onClose: () => void }) {
  return (
    <Sheet onClose={onClose}>
      <h2>{tx('打下哈里发的大营就赢', 'Take the caliph’s camp')}</h2>
      <div className="rq-goal" aria-hidden="true">
        <span className="rq-goal__target">
          <Castle />
          <b>{tx('大营', 'Camp')}</b>
        </span>
        <i />
        <span className="rq-goal__home">
          <Castle />
          <b>{tx('西曼卡斯', 'Simancas')}</b>
        </span>
      </div>
      <p>{tx(`限 ${WEEKS} 周。西曼卡斯失守就输。`, `Win within ${WEEKS} weeks. Lose Simancas and you lose.`)}</p>
      <h3>{tx('提示', 'Tips')}</h3>
      <ul>
        <li>{tx('别只顾自己：盟友的城丢了，那边的敌人会来打你。', 'Look after your allies: if one falls, his enemy turns on you.')}</li>
        <li>{tx('先帮盟友打赢，他就来会师，每周送你骰子。', 'Help an ally win first. He then joins you with a die every week.')}</li>
        <li>{tx(`小点数拿去出使，换盟友的骰子。${HEARTS.most} 颗心时他每周白送。`, `Send low dice as envoys for a die of theirs. At ${HEARTS.most} hearts it comes free.`)}</li>
        <li>{tx(`人多了再攻大营，要攒满 ${CAMP.need} 点。`, `Attack the camp with many dice: it takes ${CAMP.need} points.`)}</li>
      </ul>
      <button type="button" className="rq-btn rq-btn--main" onClick={onClose}>
        {tx('知道了', 'Got it')}
      </button>
    </Sheet>
  );
}
