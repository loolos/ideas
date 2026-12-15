import { useState } from 'react';
import type { MiniProps, Stats } from '../types';

interface Slot {
  key: string;
  label: string;
  hint: string;
  effects: Stats;
}

/** Where Wang Xifeng's three tallies can go each month. */
export const SLOTS: Slot[] = [
  { key: 'wage', label: '发月钱', hint: '银两 −4，人心 +5', effects: { yin: -4, xin: 5 } },
  { key: 'feast', label: '办宴请', hint: '银两 −4，威权 +5', effects: { yin: -4, wei: 5 } },
  { key: 'loan', label: '放利钱', hint: '银两 +10，似有不妥', effects: { yin: 10, zui: 1 } },
  { key: 'rest', label: '静养', hint: '病体 −6', effects: { bing: -6 } },
];

const TOKENS = 3;

export function FengjieMini({ onDone }: MiniProps) {
  const [counts, setCounts] = useState<Record<string, number>>({});
  const used = Object.values(counts).reduce((a, b) => a + b, 0);
  const left = TOKENS - used;

  const change = (key: string, d: number) =>
    setCounts((c) => ({ ...c, [key]: Math.max(0, (c[key] ?? 0) + d) }));

  const finish = () => {
    const total: Stats = {};
    const parts: string[] = [];
    for (const slot of SLOTS) {
      const n = counts[slot.key] ?? 0;
      if (!n) continue;
      parts.push(`${slot.label}×${n}`);
      for (const [k, v] of Object.entries(slot.effects)) total[k] = (total[k] ?? 0) + v * n;
    }
    onDone(total, parts.length ? `本月对牌：${parts.join('、')}。` : '本月对牌未发。');
  };

  return (
    <div className="hl-mini">
      <h3 className="hl-mini__title">本月账目</h3>
      <p className="hl-mini__hint">
        手中还有 <b>{left}</b> 枚对牌，分派下去。府中每月开销银两 −3，操劳病体 +4。
      </p>
      <ul className="hl-slots">
        {SLOTS.map((slot) => (
          <li key={slot.key} className="hl-slot">
            <div>
              <div className="hl-slot__label">{slot.label}</div>
              <div className="hl-slot__hint">{slot.hint}</div>
            </div>
            <div className="hl-slot__ctrl">
              <button
                type="button"
                className="hl-round"
                aria-label={`少派一枚到${slot.label}`}
                disabled={!counts[slot.key]}
                onClick={() => change(slot.key, -1)}
              >
                −
              </button>
              <span className="hl-slot__count" aria-live="polite">
                {'●'.repeat(counts[slot.key] ?? 0) || '·'}
              </span>
              <button
                type="button"
                className="hl-round"
                aria-label={`多派一枚到${slot.label}`}
                disabled={left === 0}
                onClick={() => change(slot.key, 1)}
              >
                ＋
              </button>
            </div>
          </li>
        ))}
      </ul>
      <button type="button" className="hl-btn hl-btn--primary" disabled={left > 0} onClick={finish}>
        {left > 0 ? `还有 ${left} 枚对牌未派` : '定了，过这个月'}
      </button>
    </div>
  );
}
