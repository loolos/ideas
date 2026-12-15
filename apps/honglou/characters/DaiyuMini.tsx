import { useState } from 'react';
import type { MiniProps } from '../types';

interface Image {
  key: string;
  label: string;
  line: string;
  from: string;
}

/** Imagery cards, each tied to a line of Lin Daiyu's own poems. */
const IMAGES: Image[] = [
  { key: 'hua', label: '花', line: '花谢花飞花满天', from: '葬花吟' },
  { key: 'yue', label: '月', line: '冷月葬花魂', from: '凹晶馆联句' },
  { key: 'pa', label: '帕', line: '眼空蓄泪泪空垂', from: '题帕三绝' },
  { key: 'yu', label: '雨', line: '秋花惨淡秋草黄', from: '秋窗风雨夕' },
  { key: 'ju', label: '菊', line: '孤标傲世偕谁隐', from: '问菊' },
  { key: 'liu', label: '柳', line: '粉堕百花洲', from: '唐多令' },
  { key: 'tao', label: '桃', line: '桃花帘外东风软', from: '桃花行' },
];

const PAIRS = 3;

function deal(): Image[] {
  const pool = [...IMAGES].sort(() => Math.random() - 0.5).slice(0, PAIRS);
  return [...pool, ...pool].sort(() => Math.random() - 0.5);
}

export function DaiyuMini({ run, onDone }: MiniProps) {
  const [cards] = useState(deal);
  const [open, setOpen] = useState<number[]>([]);
  const [matched, setMatched] = useState<string[]>([]);
  const [lines, setLines] = useState<Image[]>([]);
  const [spent, setSpent] = useState({ lei: 0, ti: 0, freeUsed: false });
  const [busy, setBusy] = useState(false);

  const hasFree = run.stats.zhi >= 60 && !spent.freeUsed;
  const tearsLeft = run.stats.lei - spent.lei;
  const allDone = matched.length === PAIRS;
  const canFlip = !busy && !allDone && (tearsLeft > 0 || hasFree);

  const flip = (i: number) => {
    if (!canFlip || open.includes(i) || matched.includes(cards[i].key)) return;
    const next = [...open, i];
    setOpen(next);
    if (next.length < 2) return;
    const [a, b] = next;
    if (cards[a].key === cards[b].key) {
      setMatched((m) => [...m, cards[a].key]);
      setLines((l) => [...l, cards[a]]);
      setSpent((s) => (hasFree ? { ...s, freeUsed: true } : { ...s, lei: s.lei + 1 }));
      setOpen([]);
    } else {
      setBusy(true);
      setSpent((s) => ({ ...s, ti: s.ti + 1 }));
      window.setTimeout(() => {
        setOpen([]);
        setBusy(false);
      }, 800);
    }
  };

  const finish = () => {
    const shi = lines.length * 4;
    const note = lines.length
      ? `今日得句：${lines.map((l) => `「${l.line}」`).join('')}。`
      : '今日搁笔，一句未成。';
    onDone({ lei: -spent.lei, shi, ti: -spent.ti }, note);
  };

  return (
    <div className="hl-mini">
      <h3 className="hl-mini__title">诗笺</h3>
      <p className="hl-mini__hint">
        翻两张相同的意象便得一句诗，诗名 +4，却要还 1 滴泪；翻错了伤神，体 −1。随时可以搁笔。
        {hasFree && ' 知心已深：下一句不耗泪。'}
      </p>
      <div className="hl-cards" role="group" aria-label="诗笺牌">
        {cards.map((card, i) => {
          const shown = open.includes(i) || matched.includes(card.key);
          return (
            <button
              key={i}
              type="button"
              className={`hl-card${shown ? ' is-open' : ''}${matched.includes(card.key) ? ' is-done' : ''}`}
              aria-label={shown ? card.label : `第 ${i + 1} 张，未翻开`}
              onClick={() => flip(i)}
              disabled={!shown && !canFlip}
            >
              {shown ? card.label : '笺'}
            </button>
          );
        })}
      </div>
      {lines.length > 0 && (
        <ul className="hl-lines">
          {lines.map((l) => (
            <li key={l.key}>
              {l.line}
              <span className="hl-lines__from">《{l.from}》</span>
            </li>
          ))}
        </ul>
      )}
      <p className="hl-mini__hint">
        本次还泪 {spent.lei}，伤神 {spent.ti}。余泪 {Math.max(0, tearsLeft)}。
      </p>
      <button type="button" className="hl-btn hl-btn--primary" onClick={finish} disabled={busy}>
        {allDone ? '收起诗笺' : '搁笔'}
      </button>
    </div>
  );
}
