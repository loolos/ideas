import { useState } from 'react';
import type { MiniProps, Stats } from '../types';

interface Outcome {
  label: string;
  effects: Stats;
}

const FACES = ['⚀', '⚁', '⚂', '⚃', '⚄', '⚅'];

function outcome(face: number): Outcome {
  if (face === 1) return { label: '大祸临头', effects: { huo: 12 } };
  if (face <= 3) return { label: '惹了点小麻烦', effects: { huo: 5 } };
  if (face <= 5) return { label: '平安无事', effects: { huo: -3 } };
  return { label: '交了好运', effects: { ye: 8, huo: -3 } };
}

/** Roll a die to see how the trouble lands; one free re-roll, and the family can smooth things over. */
export function XuepanMini({ run, onDone }: MiniProps) {
  const [face, setFace] = useState<number | null>(null);
  const [rerolled, setRerolled] = useState(false);
  const [fixed, setFixed] = useState(false);

  const roll = () => setFace(1 + Math.floor(Math.random() * 6));
  const result = face ? outcome(face) : null;
  const huoAfter = run.stats.huo + (result?.effects.huo ?? 0);
  const canFix = run.stats.bai > 0 && huoAfter >= 40;

  const finish = () => {
    if (!result) return;
    const effects: Stats = { ...result.effects };
    let note = `骰子掷出 ${face}：${result.label}。`;
    if (fixed && canFix) {
      effects.huo = (effects.huo ?? 0) - 25;
      effects.bai = -1;
      note += '姨妈和宝钗出面打点，把事情压了下去。';
    }
    onDone(effects, note);
  };

  return (
    <div className="hl-mini">
      <h3 className="hl-mini__title">看造化</h3>
      <p className="hl-mini__hint">
        掷一颗骰子看这一回的后果。一点是大祸，二三点小麻烦，四五点平安，六点走运。可以免费再掷一次。
      </p>
      <p className="hl-die" aria-live="polite">
        {face ? (
          <>
            <span className="hl-die__face" aria-hidden="true">
              {FACES[face - 1]}
            </span>
            <span>
              {face} 点 · {result?.label}
            </span>
          </>
        ) : (
          '还没掷'
        )}
      </p>
      {canFix && (
        <button type="button" className={`hl-toggle${fixed ? ' is-on' : ''}`} aria-pressed={fixed} onClick={() => setFixed((f) => !f)}>
          求姨妈和宝钗摆平（祸事 −25，还能求 {run.stats.bai} 次）
        </button>
      )}
      <div className="hl-actions">
        {!face && (
          <button type="button" className="hl-btn hl-btn--primary" onClick={roll}>
            掷骰子
          </button>
        )}
        {face && !rerolled && (
          <button
            type="button"
            className="hl-btn"
            onClick={() => {
              setRerolled(true);
              roll();
            }}
          >
            不服，再掷一次
          </button>
        )}
        {face && (
          <button type="button" className="hl-btn hl-btn--primary" onClick={finish}>
            认了
          </button>
        )}
      </div>
    </div>
  );
}
