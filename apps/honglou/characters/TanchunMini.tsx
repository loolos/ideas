import { useState } from 'react';
import type { MiniProps, Stats } from '../types';

/** Garden plots that can be contracted out. Stat `p<i>`: 0 = not yet, 1 = to a shrewd woman, 2 = to an honest one. */
export const PLOTS = ['稻香村菜蔬', '蘅芜苑香草', '怡红院花木', '潇湘馆竹笋', '藕香榭莲藕', '栊翠庵梅花'];

const SHREWD = { label: '能干的婆子', hint: '每回收益 +3，人心 −1', yield: { shou: 3, xin: -1 } };
const HONEST = { label: '老实的婆子', hint: '每回收益 +2，人心 +1', yield: { shou: 2, xin: 1 } };

export function TanchunMini({ run, onDone }: MiniProps) {
  const [plot, setPlot] = useState<number | null>(null);

  const contracted = PLOTS.map((_, i) => run.stats[`p${i}`] ?? 0);
  // What the plots already let out bring in this turn.
  const income: Stats = { shou: 0, xin: 0 };
  for (const c of contracted) {
    const y = c === 1 ? SHREWD.yield : c === 2 ? HONEST.yield : null;
    if (y) {
      income.shou += y.shou;
      income.xin += y.xin;
    }
  }
  const open = contracted.some((c) => c === 0);

  const finish = (who: 0 | 1 | 2) => {
    const effects: Stats = { ...income };
    let note = `园中各处交上来的出息：收益 +${income.shou}。`;
    if (plot !== null && who) {
      effects[`p${plot}`] = who;
      note += `${PLOTS[plot]}包给了${who === 1 ? SHREWD.label : HONEST.label}。`;
    }
    onDone(effects, note);
  };

  return (
    <div className="hl-mini">
      <h3 className="hl-mini__title">园中派差</h3>
      <p className="hl-mini__hint">
        挑一处还没包出去的地方，交给能干的或老实的婆子。包出去的地方往后每回都有出息。本回已包各处共交收益 +{income.shou}。
      </p>
      <ul className="hl-plots">
        {PLOTS.map((name, i) => {
          const c = contracted[i];
          return (
            <li key={name}>
              <button
                type="button"
                className={`hl-plot${c ? ' is-let' : ''}${plot === i ? ' is-picked' : ''}`}
                disabled={c !== 0}
                aria-pressed={plot === i}
                onClick={() => setPlot(i)}
              >
                <span className="hl-plot__name">{name}</span>
                <span className="hl-plot__who">{c === 1 ? '能干' : c === 2 ? '老实' : '未包'}</span>
              </button>
            </li>
          );
        })}
      </ul>
      {plot !== null && (
        <div className="hl-choices">
          {[SHREWD, HONEST].map((w, i) => (
            <button key={w.label} type="button" className="hl-option" onClick={() => finish((i + 1) as 1 | 2)}>
              交给{w.label}
              <span className="hl-option__hint">{w.hint}</span>
            </button>
          ))}
        </div>
      )}
      {plot === null && (
        <button type="button" className="hl-btn hl-btn--primary" onClick={() => finish(0)}>
          {open ? '这回不再包出去' : '收下出息'}
        </button>
      )}
    </div>
  );
}
