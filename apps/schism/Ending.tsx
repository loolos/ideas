import { CHAPTERS } from './chapters';
import { totals, type Progress } from './engine';

interface Props {
  progress: Progress;
  onBack: () => void;
}

export function Ending({ progress, onBack }: Props) {
  const s = totals(progress);
  const pct = (a: number, b: number) => (b ? Math.round((a / b) * 100) : 0);
  const played = CHAPTERS.filter((c) => progress[c.id]);
  return (
    <div className="sc-panel">
      <div className="sc-chead">
        <button type="button" className="sc-link" onClick={onBack}>
          ← 章节
        </button>
        <span className="sc-chead__meta">
          已完成 {played.length}/{CHAPTERS.length} 章
        </span>
      </div>
      <h2 className="sc-title">回顾：每章你选了什么</h2>
      <ul className="sc-path sc-path--plain">
        {played.map((ch) => {
          const v = progress[ch.id].vote;
          const opt = v >= 0 ? ch.vote.options[v] : null;
          return (
            <li key={ch.id}>
              <b>
                第 {ch.no} 章 {ch.title}
              </b>
              <br />
              你选了：{opt ? opt.label : '说不清'}
              <br />
              <span className="sc-muted">当时大多数人：{ch.vote.history}</span>
            </li>
          );
        })}
      </ul>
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
