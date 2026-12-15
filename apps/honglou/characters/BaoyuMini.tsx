import { useState } from 'react';
import type { MiniProps, Stats } from '../types';

export const PEOPLE = [
  { key: 'dai', name: '黛玉', place: '潇湘馆' },
  { key: 'chai', name: '宝钗', place: '蘅芜苑' },
  { key: 'xi', name: '袭人', place: '怡红院里间' },
  { key: 'qing', name: '晴雯', place: '怡红院外间' },
  { key: 'yun', name: '湘云', place: '枕霞阁' },
];

/** Spending the evening with someone stings whoever they are paired against. */
const RIVAL: Record<string, string[]> = {
  dai: ['chai', 'yun'],
  chai: ['dai'],
  xi: ['qing'],
  qing: ['xi'],
  yun: ['dai'],
};

export function BaoyuMini({ run, onDone }: MiniProps) {
  const [picked, setPicked] = useState<string | null>(null);

  const finish = () => {
    if (!picked) return;
    const effects: Stats = { [picked]: 8 };
    for (const r of RIVAL[picked]) effects[r] = -3;
    const p = PEOPLE.find((x) => x.key === picked)!;
    onDone(effects, `这一晚你在${p.place}陪着${p.name}。${RIVAL[picked].map((r) => PEOPLE.find((x) => x.key === r)!.name).join('、')}听说了，有些不自在。`);
  };

  return (
    <div className="hl-mini">
      <h3 className="hl-mini__title">今晚陪谁</h3>
      <p className="hl-mini__hint">陪谁，谁的好感 +8；和她相争的人好感 −3。</p>
      <ul className="hl-people">
        {PEOPLE.map((p) => {
          const v = run.stats[p.key] ?? 0;
          return (
            <li key={p.key}>
              <button
                type="button"
                className={`hl-person${picked === p.key ? ' is-picked' : ''}`}
                aria-pressed={picked === p.key}
                onClick={() => setPicked(p.key)}
              >
                <span className="hl-person__name">{p.name}</span>
                <span className="hl-stat__track" aria-hidden="true">
                  <span className="hl-stat__fill" style={{ width: `${v}%` }} />
                </span>
                <span className="hl-stat__value">{v}</span>
              </button>
            </li>
          );
        })}
      </ul>
      <button type="button" className="hl-btn hl-btn--primary" disabled={!picked} onClick={finish}>
        {picked ? '就去这里' : '先挑一个人'}
      </button>
    </div>
  );
}
