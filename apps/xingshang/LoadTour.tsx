import { tx } from '../../shared/i18n';
import { useEffect, useRef, type ReactNode } from 'react';
import type { useGuides } from './guides';

/**
 * The first time goods are loaded: light up the supplies until one is tapped, then the ship or caravan it went to.
 * `id` names an `inPlace` tutorial of the screen. Put `scrim` first on the page, `supplies` above the goods,
 * and `aboard` inside the hold.
 */
export function useLoadTour(guide: ReturnType<typeof useGuides>, id: string, loaded: boolean, words: { supplies: ReactNode; aboard: ReactNode }) {
  const step = guide.tour !== id ? 0 : loaded ? 2 : 1;
  const tip = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (step === 1) tip.current?.scrollIntoView({ block: 'center' });
  }, [step]);
  return {
    step,
    scrim: step > 0 && <div className="xs-scrim" aria-hidden />,
    supplies: step === 1 && (
      <div ref={tip} className="xs-tip" role="status">
        <span>
          <b>{tx('① 点亮着的货源', '① Tap the lit goods')}</b> ▾ {words.supplies}
        </span>
        <span className="xs-tip__row">
          <button type="button" className="xs-btn xs-btn--small" onClick={() => guide.finish(id)}>{tx('跳过', 'Skip')}</button>
          <button type="button" className="xs-btn xs-btn--small" onClick={() => guide.finish(id, true)}>{tx('不再显示任何教程', 'Never show tips again')}</button>
        </span>
      </div>
    ),
    aboard: step === 2 && (
      <div className="xs-tip" role="status">
        <span>
          <b>{tx('② 装好的货在这里', '② Loaded goods are here')}</b> ▴ {words.aboard}
        </span>
        <span className="xs-tip__row">
          <button type="button" className="xs-btn xs-btn--primary xs-next" onClick={() => guide.finish(id)}>{tx('知道了', 'Got it')}</button>
        </span>
      </div>
    ),
  };
}
