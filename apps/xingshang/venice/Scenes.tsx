import { useState } from 'react';
import type { AppStorage } from '../../../shared/storage';
import { useGuides } from '../guides';
import { PERSONAL_GUIDE, RECRUIT_GUIDE } from './guides';
import { CREW, HOME_BONUS, KIND_NAME, PORTS, POSTS, RATINGS, RECRUITS, type CrewId, type Post } from './data';
import { PERSONAL } from './cards';
import { eraOf, type Game } from './engine';
import { Face, Notes, StatLine, VoyageLog } from './parts';
import type { Best } from './Venice';

export function Recruit({ game, storage, onPick }: { game: Game; storage: AppStorage; onPick: (c: CrewId) => void }) {
  const guide = useGuides(storage, [RECRUIT_GUIDE]);
  return (
    <div className="xs-page">
      {guide.node}
      <h2>两个人想上船</h2>
      <Notes notes={game.notes} />
      <p>
        {PORTS[game.at].name}的码头上，有两个人都想跟你走，铺位只剩一个。选中的人会留到最后，另一个不会再来。
      </p>
      <div className="xs-list">
        {RECRUITS.map((c) => (
          <button key={c} type="button" className="xs-recruit" onClick={() => onPick(c)}>
            <span className="xs-recruit__head">
              <Face id={c} size={40} />
              <b>
                {CREW[c].name} · {CREW[c].role}
              </b>
            </span>
            <StatLine stats={game.stats[c]} />
            <span className="xs-small xs-ok">{CREW[c].pitch}</span>
            <span className="xs-small">{CREW[c].bio}</span>
          </button>
        ))}
      </div>
      <p className="xs-small xs-muted">从这一趟起，书记和船医的岗位也开了。</p>
    </div>
  );
}

export function PersonalView({ game, storage, onDone }: { game: Game; storage: AppStorage; onDone: (option: number) => void }) {
  const e = PERSONAL[game.personal!];
  const poor = !!e.cost && game.money < e.cost;
  const guide = useGuides(storage, [PERSONAL_GUIDE]);
  return (
    <div className="xs-page">
      {guide.node}
      <Notes notes={game.notes} />
      <div className="xs-situ xv-story">
        <span className="xs-recruit__head">
          <Face id={e.who} size={44} />
          <span>
            <span className="xs-muted xs-small">
              {e.port ? PORTS[e.port].name : `在${PORTS[game.at].name}休整`} · {CREW[e.who].name}的事
            </span>
            <br />
            <b>{e.name}</b>
          </span>
        </span>
        <p>{e.text}</p>
        {e.effect && <p className="xs-ok">{e.effect}</p>}
        {e.history && <p className="xs-small xs-muted">{e.history}</p>}
      </div>
      <div className="xs-actions">
        {e.options ? (
          <>
            <button type="button" className="xs-btn" disabled={poor} onClick={() => onDone(0)}>
              {e.options[0]}
              {poor && '（钱不够）'}
            </button>
            <button type="button" className="xs-btn" onClick={() => onDone(1)}>
              {e.options[1]}
            </button>
          </>
        ) : (
          <button type="button" className="xs-btn xs-btn--primary" onClick={() => onDone(0)}>
            继续
          </button>
        )}
      </div>
      <p className="xs-small xs-muted">手头有 {game.money} 杜卡特。</p>
    </div>
  );
}

export function End({ game, rating, best, onRestart, onHome }: { game: Game; rating: (typeof RATINGS)[number]; best: Best | null; onRestart: () => void; onHome: () => void }) {
  const [log, setLog] = useState(false);
  const sum = (f: (t: Game['trips'][number]) => number) => game.trips.reduce((a, t) => a + f(t), 0);
  const top = (c: CrewId): [Post, number] | undefined =>
    (Object.entries(game.exp[c] ?? {}) as [Post, number][]).sort((a, b) => b[1] - a[1])[0];
  return (
    <div className="xs-page xs-end">
      <div className="xs-hero">
        <div className="xs-hero__sub">{game.trips.length} 趟走完 · 停在{PORTS[game.at].name}</div>
        <div className="xs-hero__title xv-rating">{rating.name}</div>
      </div>
      <p>{rating.text}</p>
      <div className="xs-stats">
        <span>
          最后身家 <b>{game.money}</b> 杜卡特
        </span>
        <span>
          挡住 <b>{sum((t) => t.blocked)}</b> 次
        </span>
        <span>
          吃亏 <b>{sum((t) => t.hit)}</b> 次
        </span>
        <span>
          丢货 <b>{sum((t) => t.lost)}</b> 份
        </span>
      </div>
      <Notes notes={game.notes} />
      <h3>每一趟</h3>
      <div className="xs-report">
        {game.trips.map((t, i) => (
          <div key={i} className={t.hit ? 'xs-report__trip' : 'xs-report__trip xs-report__trip--best'}>
            <div className="xs-report__head">
              <b>
                {i + 1}. {PORTS[t.from].name} → {PORTS[t.to].name}
              </b>
              <span className="xs-small xs-muted">{eraOf(i + 1).title}</span>
            </div>
            <div className="xs-small">
              <span className="xs-muted">
                {(Object.entries(t.posts) as [Post, CrewId][]).map(([p, c]) => `${CREW[c].name}防${KIND_NAME[p]}`).join('、') || '没派岗位'} ·{' '}
              </span>
              挡住 {t.blocked} · 吃亏 {t.hit} · 丢货 {t.lost} 份
            </div>
          </div>
        ))}
      </div>
      <h3>船上的人</h3>
      <div className="xs-list">
        {game.team.map((c) => {
          const p = top(c);
          return (
            <div key={c} className="xv-bio">
              <Face id={c} size={36} />
              <span>
                <b>{CREW[c].name}</b>{' '}
                <span className="xs-muted xs-small">{p ? `当得最多的是${POSTS.find((x) => x.id === p[0])!.name}，${p[1]} 趟` : '一直当水手'}</span>
                <StatLine stats={game.stats[c]} />
              </span>
            </div>
          );
        })}
      </div>
      <div className="xs-situ">
        <b>后来</b>
        <div>
          将近二十年以后，葡萄牙人达·伽马绕过非洲到了印度，胡椒多了一条不经过亚历山大港的路。威尼斯的商船还在跑，只是地中海不再是唯一的路了。
        </div>
        {game.team.includes('joao') && (
          <div>
            {game.clue
              ? '若昂没活到那一天。他画的那张豆子海岸图，在里斯本传过好几个人的手。'
              : '若昂没活到那一天。他一直说，南边还有路。'}
          </div>
        )}
        {game.team.includes('sofia') && <div>索菲亚那箱抄本留在了威尼斯。后来有人照着它们排版，印成了书。</div>}
        <div className="xs-small xs-muted">史实：达·伽马的船队绕过好望角到达印度。船员的结局是虚构的。</div>
      </div>
      <button type="button" className="xs-btn" onClick={() => setLog((v) => !v)} aria-expanded={log}>
        {log ? '收起航海日志' : '航海日志'}
      </button>
      {log && <VoyageLog log={game.log} />}
      {best && (
        <p className="xs-muted">
          最好成绩：{best.money} 杜卡特（{best.rating}）。
        </p>
      )}
      <p className="xs-muted">
        评级：{RATINGS.filter((r) => r.min).map((r) => `${r.min} 以上${r.name}`).join('，')}。最后停在威尼斯多得 {HOME_BONUS}。
      </p>
      <div className="xs-actions">
        <button type="button" className="xs-btn xs-btn--primary" onClick={onRestart}>
          再跑一局
        </button>
        <button type="button" className="xs-btn" onClick={onHome}>
          回到选关
        </button>
      </div>
    </div>
  );
}
