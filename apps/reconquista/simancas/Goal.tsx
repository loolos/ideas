import { tx } from '../../../shared/i18n';
import { Castle, Sheet } from '../parts';
import { JOINED, RIVER, WEEKS } from './engine';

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
        <li>{tx('好骰子先派去援助。盟友没人帮，迟早被打垮，那边的敌人就转来打你。', 'Send your good dice to an ally. Left alone he will fall, and his enemy turns on you.')}</li>
        <li>{tx(`盟友攻下敌堡就来会师，每周掷 ${JOINED.rolls} 颗，把最大的给你，再一起往前推。`, `An ally who takes the enemy’s fort joins you: every week he rolls ${JOINED.rolls} dice and gives you the best. Then push on together.`)}</li>
        <li>{tx('敌人看形势分骰子：城快破、堡快丢的战线会多几颗，先看清再放。', 'The enemy sends more dice where a city or a fort is about to fall. Look first, then place yours.')}</li>
        <li>{tx('盟友信任你（红心多），自己又打得轻松，就会派骰子给你。', 'An ally who trusts you (many hearts) and is doing well on his own line sends you dice.')}</li>
        <li>{tx('小点数放进经济格攒钱，给骰子升级。', 'Put low dice in the economy and spend the gold on upgrades.')}</li>
      </ul>
      <button type="button" className="rq-btn rq-btn--main" onClick={onClose}>
        {tx('知道了', 'Got it')}
      </button>
    </Sheet>
  );
}
