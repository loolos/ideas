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
          <b>① 点亮着的货源</b> ▾ {words.supplies}
        </span>
        <span className="xs-tip__row">
          <button type="button" className="xs-btn xs-btn--small" onClick={() => guide.finish(id)}>
            跳过
          </button>
          <button type="button" className="xs-btn xs-btn--small" onClick={() => guide.finish(id, true)}>
            不再显示任何教程
          </button>
        </span>
      </div>
    ),
    aboard: step === 2 && (
      <div className="xs-tip" role="status">
        <span>
          <b>② 装好的货在这里</b> ▴ {words.aboard}
        </span>
        <span className="xs-tip__row">
          <button type="button" className="xs-btn xs-btn--primary xs-next" onClick={() => guide.finish(id)}>
            知道了
          </button>
        </span>
      </div>
    ),
  };
}
