import { BRANCH } from './branches';
import { CHAPTERS } from './chapters';
import { totals, walk, type Progress } from './engine';
import type { BranchId } from './types';

interface Props {
  progress: Progress;
  onBranch: (id: BranchId) => void;
  onBack: () => void;
}

export function Ending({ progress, onBranch, onBack }: Props) {
  const { mine, steps } = walk(progress);
  const s = totals(progress);
  const pct = (a: number, b: number) => (b ? Math.round((a / b) * 100) : 0);
  const b = BRANCH[mine];
  const played = Object.keys(progress).length;
  return (
    <div className="sc-panel">
      <div className="sc-chead">
        <button type="button" className="sc-link" onClick={onBack}>
          ← 章节
        </button>
        <span className="sc-chead__meta">
          已完成 {played}/{CHAPTERS.length} 章
        </span>
      </div>
      <h2 className="sc-title">你落在这根枝上</h2>
      <div className="sc-card sc-card--branch" style={{ borderColor: b.color }}>
        <div className="sc-card__title" style={{ color: b.color }}>
          🌿 {b.name}
        </div>
        <p>{b.note}</p>
        <p className="sc-muted">今天：{b.today}</p>
        <button type="button" className="sc-btn" onClick={() => onBranch(mine)}>
          在树上看
        </button>
      </div>
      <h3 className="sc-h3">你一路走过的分叉</h3>
      <p className="sc-muted">
        <span className="sc-tag sc-tag--legend">架空</span> 这条路线是你自己选出来的；
        <span className="sc-tag sc-tag--gist">史实</span> 每一个分叉和它的结局都真实发生过。
      </p>
      {steps.length === 0 && <p className="sc-muted">你还没有投出会让你换枝的一票。</p>}
      <ol className="sc-path">
        {steps.map((st) => {
          const ch = CHAPTERS.find((c) => c.no === st.no)!;
          // Only show forks that mattered: a real move, or a split you watched from another branch.
          if (st.from === st.to || (st.hypothetical && (ch.kind === 'movement' || ch.kind === 'interlude' || st.to === 'trunk'))) return null;
          const stay = st.from === st.to;
          return (
            <li key={st.no} className={st.hypothetical ? 'sc-path--if' : ''}>
              <b>第 {st.no} 章 {ch.title}</b>：
              {st.hypothetical
                ? `如果你当时在场，会选${BRANCH[st.to].name}（你已在${BRANCH[st.from].name}，不受影响）`
                : stay
                  ? `留在${BRANCH[st.to].name}`
                  : `从${BRANCH[st.from].name}走进`}
              {!st.hypothetical && !stay && <b style={{ color: BRANCH[st.to].color }}>{BRANCH[st.to].name}</b>}
            </li>
          );
        })}
      </ol>
      <h3 className="sc-h3">两个分数（都和你的立场无关）</h3>
      <div className="sc-scores">
        <div className="sc-score">
          <b>{pct(s.sortRight, s.sortTotal)}%</b>
          <span>
            主张分拣 {s.sortRight}/{s.sortTotal}
            <br />
            你懂不懂各方
          </span>
        </div>
        <div className="sc-score">
          <b>{pct(s.predRight, s.predTotal)}%</b>
          <span>
            地区预测 {s.predRight}/{s.predTotal}
            <br />
            你懂不懂局势
          </span>
        </div>
      </div>
      <p className="sc-muted">
        今天的地图上，北非、叙利亚、小亚细亚等地早已以伊斯兰教为主，那里的古老教会成了少数；而改革宗、圣公会、卫理宗的大部分信徒今天在非洲、美洲和亚洲。
      </p>
    </div>
  );
}
