import { tx } from '../../../shared/i18n';
import { Face } from '../DieView';
import { Castle } from '../parts';
import { BrokenDie } from '../valley/BrokenDie';
import { ESCAPED, FOES, type AllyId } from './engine';

/** An ally takes his stronghold: it goes down under his flag, most of the enemy's `dice` there break and the rest flee to Simancas. */
export function FortFalls({ ally, dice }: { ally: AllyId; dice: number[] }) {
  return (
    <div
      className="rq-fallen"
      role="img"
      aria-label={tx(`敌堡攻下：${FOES.routed} 颗绿骰碎掉，${ESCAPED} 颗逃去西曼卡斯`, `The fort falls: ${FOES.routed} green dice are lost, ${ESCAPED} flees to Simancas`)}
    >
      <div className="rq-fallen__row rq-fallen__row--fort">
        <span className={`rq-fallen__fort rq-fallen__fort--${ally}`}>
          <Castle />
          <svg className="rq-fallen__flag" viewBox="0 0 20 26" aria-hidden="true">
            <path d="M3,1V26" />
            <path d="M4,2H19L14,7.5L19,13H4Z" />
          </svg>
        </span>
        {dice.slice(0, FOES.routed).map((face, i) => (
          <span key={i} className="rq-ambush__die rq-fallen__die">
            <span>
              <Face face={face} />
            </span>
            <BrokenDie face={face} />
          </span>
        ))}
        {dice.slice(FOES.routed).map((face, i) => (
          <span key={i} className="rq-foe rq-fallen__runner">
            <Face face={face} />
          </span>
        ))}
        <svg className="rq-fallen__way" viewBox="0 0 26 16" aria-hidden="true">
          <path d="M2,8H22M15,2L22,8L15,14" />
        </svg>
        <span className="rq-fallen__home">
          <Castle />
        </span>
      </div>
      <b>{tx(`碎 ${FOES.routed} 颗，${ESCAPED} 颗逃去西曼卡斯`, `${FOES.routed} lost, ${ESCAPED} flees to Simancas`)}</b>
    </div>
  );
}

/** Both strongholds are gone: a fourth die joins the enemy's line, and no new ones will come. */
export function Massed() {
  return (
    <div className="rq-fallen" role="img" aria-label={tx(`敌人主力集结：正面最多 ${FOES.massed} 颗，增援不再来`, `The enemy masses: up to ${FOES.massed} dice in the line, no more reinforcements`)}>
      <div className="rq-fallen__row rq-fallen__row--line">
        {Array.from({ length: FOES.massed }, (_, i) => (
          <span key={i} className={`rq-fallen__slot${i < FOES.fit ? '' : ' rq-fallen__slot--new'}`}>
            <span className="rq-foe">
              <Face face={[6, 5, 4, 3][i % 4]} />
            </span>
          </span>
        ))}
        <i />
        <NoRelief />
      </div>
      <b>{tx(`主力压上，最多 ${FOES.massed} 颗！增援断了`, `Up to ${FOES.massed} at the front! No more to come`)}</b>
    </div>
  );
}

/** The hourglass of the reinforcements, struck out. */
export function NoRelief() {
  return (
    <svg className="rq-norelief" viewBox="0 0 24 24" role="img" aria-label={tx('敌人不再有增援', 'No more enemy reinforcements')}>
      <path d="M5,3H19M5,21H19M7,3C7,9 11,10 11,12C11,14 7,15 7,21M17,3C17,9 13,10 13,12C13,14 17,15 17,21" />
      <path className="rq-norelief__bar" d="M2,22L22,2" />
    </svg>
  );
}
