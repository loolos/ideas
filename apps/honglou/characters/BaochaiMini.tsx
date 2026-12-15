import { useState } from 'react';
import type { MiniProps, Stats } from '../types';

interface Weight {
  label: string;
  effects: Stats;
}

/** Small daily deeds that weigh on one side of the scale. */
const WEIGHTS: Weight[] = [
  { label: '替姨妈理账', effects: { ti: 6, de: 4 } },
  { label: '劝宝玉读书', effects: { ti: 8 } },
  { label: '陪老太太看戏', effects: { ti: 5, de: 2 } },
  { label: '做一夜针线', effects: { ti: 4, de: 3 } },
  { label: '读几页杂书', effects: { ben: 6, de: 2 } },
  { label: '与黛玉说体己话', effects: { ben: 6 } },
  { label: '填一阕柳絮词', effects: { ben: 5, de: 4 } },
  { label: '独坐蘅芜苑', effects: { ben: 4, de: 1 } },
];

/** The two sides may differ by at most this much. */
export const BALANCE = 15;

function pickThree(): Weight[] {
  const ti = WEIGHTS.filter((w) => w.effects.ti);
  const ben = WEIGHTS.filter((w) => w.effects.ben);
  const any = (list: Weight[]) => list[Math.floor(Math.random() * list.length)];
  const a = any(ti);
  const b = any(ben);
  const c = any(WEIGHTS.filter((w) => w !== a && w !== b));
  return [a, b, c].sort(() => Math.random() - 0.5);
}

export function BaochaiMini({ run, onDone }: MiniProps) {
  const [choices] = useState(pickThree);
  const [picked, setPicked] = useState<number | null>(null);
  const [pill, setPill] = useState(false);

  const add = picked === null ? {} : choices[picked].effects;
  let ben = run.stats.ben + (add.ben ?? 0);
  let ti = run.stats.ti + (add.ti ?? 0);
  if (pill) {
    const mid = Math.round((ben + ti) / 2);
    ben = mid;
    ti = mid;
  }
  const tilt = ti - ben;
  const ok = Math.abs(tilt) <= BALANCE;

  const finish = () => {
    if (picked === null) return;
    const effects: Stats = {
      ben: ben - run.stats.ben,
      ti: ti - run.stats.ti,
      de: (add.de ?? 0) - (ok ? 0 : 3),
    };
    if (pill) effects.wan = -1;
    if (!ok) effects.shi = 1;
    const note = `${choices[picked].label}。${pill ? '服了一丸冷香丸，心静了下来。' : ''}${ok ? '秤杆还在中间。' : '秤杆偏了，才德 −3。'}`;
    onDone(effects, note);
  };

  // Position of the pointer: 0% = all heart, 100% = all propriety.
  const pos = Math.max(0, Math.min(100, 50 + tilt * 1.5));

  return (
    <div className="hl-mini">
      <h3 className="hl-mini__title">金锁天平</h3>
      <p className="hl-mini__hint">
        挑一件今日的事放上秤盘。本心与体面相差不超过 {BALANCE} 便是稳的；偏出去了，才德受损。
      </p>
      <div className="hl-scale" aria-label={`本心 ${ben}，体面 ${ti}`}>
        <span className="hl-scale__end">本心 {ben}</span>
        <span className="hl-scale__beam">
          <span className="hl-scale__zone" style={{ left: `${50 - BALANCE * 1.5}%`, width: `${BALANCE * 3}%` }} />
          <span className={`hl-scale__needle${ok ? '' : ' is-off'}`} style={{ left: `${pos}%` }} />
        </span>
        <span className="hl-scale__end">体面 {ti}</span>
      </div>
      <div className="hl-choices">
        {choices.map((w, i) => (
          <button
            key={w.label}
            type="button"
            className={`hl-option${picked === i ? ' is-picked' : ''}`}
            aria-pressed={picked === i}
            onClick={() => setPicked(i)}
          >
            {w.label}
            <span className="hl-option__hint">
              {Object.entries(w.effects)
                .map(([k, v]) => `${{ ben: '本心', ti: '体面', de: '才德' }[k] ?? k} +${v}`)
                .join('，')}
            </span>
          </button>
        ))}
      </div>
      <button
        type="button"
        className={`hl-toggle${pill ? ' is-on' : ''}`}
        aria-pressed={pill}
        disabled={run.stats.wan <= 0}
        onClick={() => setPill((p) => !p)}
      >
        服一丸冷香丸，把秤杆拨回中间（还剩 {run.stats.wan} 丸）
      </button>
      <button type="button" className="hl-btn hl-btn--primary" disabled={picked === null} onClick={finish}>
        {picked === null ? '先挑一件事' : '就这样'}
      </button>
    </div>
  );
}
