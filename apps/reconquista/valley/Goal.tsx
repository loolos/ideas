import { tx } from '../../../shared/i18n';
import { Castle, Sheet } from '../parts';
import { AMAYA, DIE_PRICE, GARRISON, HILL, MONTHS, WIDTH } from './engine';

export function Flag() {
  return (
    <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
      <path d="M6 3V21" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />
      <path d="M7 4H20L16 8.5L20 13H7Z" fill="currentColor" />
    </svg>
  );
}

/** How the level is won and lost, and what helps. */
export function Goal({ hard, onClose }: { hard: boolean; onClose: () => void }) {
  return (
    <Sheet onClose={onClose}>
      <h2>{tx('打下左边的希洪就赢', 'Take Gijón, on the left')}</h2>
      <div className="rq-goal" aria-hidden="true">
        <span className="rq-goal__target">
          <Castle />
          <b>{tx('希洪', 'Gijón')}</b>
        </span>
        <i />
        <span className="rq-goal__home">
          <Castle />
          <b>{tx('科瓦东加', 'Covadonga')}</b>
        </span>
      </div>
      <p>{tx(`限 ${MONTHS} 个月。科瓦东加失守就输。`, `Win within ${MONTHS} months. Lose Covadonga and you lose.`)}</p>
      <h3>{tx('提示', 'Tips')}</h3>
      <ul>
        <li>{tx(`先别硬攻：希洪城上能放 ${GARRISON} 颗绿骰，你只能放 ${WIDTH.plain} 颗。`, `Do not rush: ${GARRISON} green dice fit on Gijón’s wall, but only ${WIDTH.plain} of yours.`)}</li>
        <li>{tx('西路先后退，引敌人进山伏击，打掉绿骰再反攻。', 'Lure them into the mountains and ambush them, then strike back.')}</li>
        <li>
          {hard
            ? tx(`先攒 ${DIE_PRICE.first} 金买第三颗骰子，再升级山地骰，伏击 +${HILL}。`, `Buy a third die for ${DIE_PRICE.first} coins, then a mountain die: +${HILL} for ambushes.`)
            : tx(`早点升级山地骰，伏击时 +${HILL}。`, `Get a mountain die early: +${HILL} for ambushes.`)}
        </li>
        <li>{tx(`打下右下的阿马亚，得 ${AMAYA.gold} 金，敌人不再增援。`, `Taking Amaya gives ${AMAYA.gold} coins and stops new green dice.`)}</li>
      </ul>
      <button type="button" className="rq-btn rq-btn--main" onClick={onClose}>
        {tx('知道了', 'Got it')}
      </button>
    </Sheet>
  );
}
