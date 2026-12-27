import { tx } from '../../../shared/i18n';
import { Castle, Sheet } from '../parts';
import { HEARTS, JOINED, RIVER, WEEKS } from './engine';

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
        <li>{tx(`前期西曼卡斯只守不攻，退到杜罗河边有 +${RIVER.points}。`, `At first only hold Simancas; by the Duero you get +${RIVER.points}.`)}</li>
        <li>{tx('好骰子先派去援助。盟友没人帮，迟早被打垮，那边的敌人再来打你。', 'Send your good dice to an ally. Left alone he will fall, and his enemy turns on you.')}</li>
        <li>{tx(`盟友打赢就来会师，每周带 ${JOINED.dice} 颗骰子，再一起往前推。`, `An ally who wins joins you with ${JOINED.dice} dice a week. Then push on together.`)}</li>
        <li>{tx(`帮过的盟友，等他自己守得住时会还你骰子。${HEARTS.most} 颗心时每周白送。`, `An ally you helped sends a die back once he can manage alone. At ${HEARTS.most} hearts you get one every week.`)}</li>
      </ul>
      <button type="button" className="rq-btn rq-btn--main" onClick={onClose}>
        {tx('知道了', 'Got it')}
      </button>
    </Sheet>
  );
}
