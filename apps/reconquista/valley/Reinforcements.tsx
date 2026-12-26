import { tx } from '../../../shared/i18n';
import { Face } from '../DieView';

/** A new enemy die marches in from Amaya under a red banner. */
export function Reinforcements() {
  return (
    <div className="rq-relief" role="img" aria-label={tx('敌军增援，多一颗红骰', 'Enemy reinforcements: one more red die')}>
      <div className="rq-relief__troop">
        <svg viewBox="0 0 30 44" aria-hidden="true">
          <path d="M4,2V44" />
          <path d="M5,3H29L22,11L29,19H5Z" />
        </svg>
        <span>
          <Face face={6} />
        </span>
      </div>
      <b>{tx('敌军增援！红骰 +1', 'Reinforcements! +1 red die')}</b>
    </div>
  );
}
