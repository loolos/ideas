import { tx } from '../../../shared/i18n';
import { useState } from 'react';
import type { AppStorage } from '../../../shared/storage';
import { useGuides } from '../guides';
import { PERSONAL_GUIDE, PORT_EVENT_GUIDE, RECRUIT_GUIDE } from './guides';
import { CREW, HOME_BONUS, KIND_NAME, PORTS, POSTS, RATINGS, RECRUITS, portEmoji, type CrewId, type Post } from './data';
import { PERSONAL } from './cards';
import { TALE, gainText } from './tales';
import { eraOf, type Game } from './engine';
import { Face, Home, Notes, StatLine, VoyageLog } from './parts';
import type { Best } from './Venice';

export function Recruit({ game, storage, onPick }: { game: Game; storage: AppStorage; onPick: (c: CrewId) => void }) {
  const guide = useGuides(storage, [RECRUIT_GUIDE]);
  return (
    <div className="xs-page">
      {guide.node}
      <h2>{tx('两个人想上船', 'Two want to come aboard')}</h2>
      <Notes notes={game.notes} />
      <p>{tx(<>
        {PORTS[game.at].name}的码头上，有两个人都想跟你走，铺位只剩一个。选中的人会留到最后，另一个不会再来。
      </>, <>On the quay in {PORTS[game.at].name} two people want to sail with you, but there is one bunk. The one you choose stays to the end; the other won’t come again.</>)}</p>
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
            <Home id={c} />
            <span className="xs-small">{CREW[c].bio}</span>
          </button>
        ))}
      </div>
      <p className="xs-small xs-muted">{tx('从这一趟起，书记和船医的岗位也开了。', 'From this trip the Scribe and Surgeon posts are open too.')}</p>
    </div>
  );
}

/** A story of the times: an event of the port, one person's own affair, or something between two of them. */
export function TaleView({ game, storage, onDone }: { game: Game; storage: AppStorage; onDone: (option: number) => void }) {
  const t = TALE[game.tales![0]];
  const poor = game.money < (t.choices?.[0].gain.cost ?? 0);
  const guide = useGuides(storage, [t.who.length ? PERSONAL_GUIDE : PORT_EVENT_GUIDE]);
  const port = PORTS[game.at];
  return (
    <div className="xs-page">
      {guide.node}
      <Notes notes={game.notes} />
      <div className="xs-situ xv-story">
        <span className="xs-recruit__head">
          {t.who.length ? t.who.map((c) => <Face key={c} id={c} size={44} />) : <span className="xv-story__port" aria-hidden="true">{portEmoji(game.at, game.trip)}</span>}
          <span>
            <span className="xs-muted xs-small">
              {port.name} · {t.who.length ? tx(`${t.who.map((c) => CREW[c].name).join('和')}的事`, `about ${t.who.map((c) => CREW[c].name).join(' and ')}`) : tx('城里的大事', 'an event in the city')}
            </span>
            <br />
            <b>{t.name}</b>
          </span>
        </span>
        <p>{t.text}</p>
        {t.gain && <p className="xs-ok">{gainText(t.gain)}{tx('。', '.')}</p>}
        {t.history && <p className="xs-small xs-muted">{t.history}</p>}
      </div>
      <div className="xs-actions">
        {t.choices ? (
          t.choices.map((c, i) => (
            <button key={c.label} type="button" className="xs-btn xv-choice" disabled={i === 0 && poor} onClick={() => onDone(i)}>
              {c.label}
              <span className="xs-small">
                {gainText(c.gain) || tx('没有变化', 'Nothing changes')}
                {i === 0 && poor && tx('（钱不够）', ' (not enough money)')}
              </span>
            </button>
          ))
        ) : (
          <button type="button" className="xs-btn xs-btn--primary" onClick={() => onDone(0)}>{tx('继续', 'Continue')}</button>
        )}
      </div>
      <p className="xs-small xs-muted">{tx(<>手头有 {game.money} 杜卡特。</>, <>You have {game.money} ducats.</>)}</p>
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
            <span className="xs-muted xs-small">{tx(<>
              {e.port ? PORTS[e.port].name : `在${PORTS[game.at].name}休整`} · {CREW[e.who].name}的事
            </>, <>{e.port ? PORTS[e.port].name : `Resting in ${PORTS[game.at].name}`} · about {CREW[e.who].name}</>)}</span>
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
              {poor && tx('（钱不够）', ' (not enough money)')}
            </button>
            <button type="button" className="xs-btn" onClick={() => onDone(1)}>
              {e.options[1]}
            </button>
          </>
        ) : (
          <button type="button" className="xs-btn xs-btn--primary" onClick={() => onDone(0)}>{tx('继续', 'Continue')}</button>
        )}
      </div>
      <p className="xs-small xs-muted">{tx(<>手头有 {game.money} 杜卡特。</>, <>You have {game.money} ducats.</>)}</p>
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
        <div className="xs-hero__sub">{tx(<>{game.trips.length} 趟走完 · 停在{PORTS[game.at].name}{game.mode === 'hard' && ' · 困难'}</>, <>{game.trips.length} trips done · ended in {PORTS[game.at].name}{game.mode === 'hard' && ' · Hard'}</>)}</div>
        <div className="xs-hero__title xv-rating">{rating.name}</div>
      </div>
      <p>{rating.text}</p>
      <div className="xs-stats">
        <span>{tx(<>
          最后身家 <b>{game.money}</b> 杜卡特
        </>, <>Final worth <b>{game.money}</b> ducats</>)}</span>
        <span>{tx(<>
          挡住 <b>{sum((t) => t.blocked)}</b> 次
        </>, <>Blocked <b>{sum((t) => t.blocked)}</b></>)}</span>
        <span>{tx(<>
          吃亏 <b>{sum((t) => t.hit)}</b> 次
        </>, <>Hit <b>{sum((t) => t.hit)}</b></>)}</span>
        <span>{tx(<>
          丢货 <b>{sum((t) => t.lost)}</b> 份
        </>, <>Cargo lost <b>{sum((t) => t.lost)}</b></>)}</span>
      </div>
      <Notes notes={game.notes} />
      <h3>{tx('每一趟', 'Every trip')}</h3>
      <div className="xs-report">
        {game.trips.map((t, i) => (
          <div key={i} className={t.hit ? 'xs-report__trip' : 'xs-report__trip xs-report__trip--best'}>
            <div className="xs-report__head">
              <b>
                {i + 1}. {PORTS[t.from].name} → {PORTS[t.to].name}
              </b>
              <span className="xs-small xs-muted">{eraOf(i + 1).title}</span>
            </div>
            <div className="xs-small">{tx(<>
              <span className="xs-muted">
                {(Object.entries(t.posts) as [Post, CrewId][]).map(([p, c]) => `${CREW[c].name}防${KIND_NAME[p]}`).join('、') || '没派岗位'} ·{' '}
              </span>
              挡住 {t.blocked} · 吃亏 {t.hit} · 丢货 {t.lost} 份
            </>, <><span className="xs-muted">
                {(Object.entries(t.posts) as [Post, CrewId][]).map(([p, c]) => `${CREW[c].name} vs ${KIND_NAME[p]}`).join(', ') || 'No one on duty'} ·{' '}
              </span>
              blocked {t.blocked} · hit {t.hit} · lost {t.lost}</>)}</div>
          </div>
        ))}
      </div>
      <h3>{tx('船上的人', 'The people aboard')}</h3>
      <div className="xs-list">
        {game.team.map((c) => {
          const p = top(c);
          return (
            <div key={c} className="xv-bio">
              <Face id={c} size={36} />
              <span>
                <b>{CREW[c].name}</b>{' '}
                <span className="xs-muted xs-small">{p ? tx(`当得最多的是${POSTS.find((x) => x.id === p[0])!.name}，${p[1]} 趟`, `Mostly ${POSTS.find((x) => x.id === p[0])!.name}, ${p[1]} trips`) : tx('一直当水手', 'Always a sailor')}</span>
                <StatLine stats={game.stats[c]} />
              </span>
            </div>
          );
        })}
      </div>
      <div className="xs-situ">
        <b>{tx('后来', 'Later')}</b>
        <div>{tx('将近二十年以后，葡萄牙人达·伽马绕过非洲到了印度，胡椒多了一条不经过亚历山大港的路。威尼斯的商船还在跑，只是地中海不再是唯一的路了。', 'Almost twenty years later the Portuguese Vasco da Gama sailed around Africa to India, and pepper had a road that did not pass through Alexandria. Venetian ships still sailed, but the Mediterranean was no longer the only way.')}</div>
        {game.team.includes('joao') && (
          <div>
            {game.clue
              ? tx('若昂没活到那一天。他画的那张豆子海岸图，在里斯本传过好几个人的手。', 'João did not live to see the day. His chart of the coast, once laid out in beans, passed through many hands in Lisbon.')
              : tx('若昂没活到那一天。他一直说，南边还有路。', 'João did not live to see the day. He always said the way south went on.')}
          </div>
        )}
        {game.team.includes('sofia') && <div>{tx('索菲亚那箱抄本留在了威尼斯。后来有人照着它们排版，印成了书。', 'Sofia’s chest of manuscripts stayed in Venice. Later someone set them in type and printed them.')}</div>}
        <div className="xs-small xs-muted">{tx('史实：达·伽马的船队绕过好望角到达印度。', 'History: da Gama’s fleet rounded the Cape of Good Hope and reached India.')}</div>
      </div>
      <button type="button" className="xs-btn" onClick={() => setLog((v) => !v)} aria-expanded={log}>
        {log ? tx('收起航海日志', 'Close the ship’s log') : tx('航海日志', 'Ship’s log')}
      </button>
      {log && <VoyageLog log={game.log} />}
      {best && (
        <p className="xs-muted">{tx(<>
          {game.mode === 'hard' && '困难'}最好成绩：{best.money} 杜卡特（{best.rating}）。
        </>, <>Best{game.mode === 'hard' && ' on hard'}: {best.money} ducats ({best.rating}).</>)}</p>
      )}
      <p className="xs-muted">{tx(<>
        评级：{RATINGS.filter((r) => r.min).map((r) => `${r.min} 以上${r.name}`).join('，')}。最后停在威尼斯多得 {HOME_BONUS}。
      </>, <>Ratings: {RATINGS.filter((r) => r.min).map((r) => `${r.min}+ ${r.name}`).join(', ')}. Ending in Venice gives {HOME_BONUS} more.</>)}</p>
      {game.mode !== 'hard' && <p className="xs-ok">{tx('困难模式开放了，各种风险可能更难。点「回到选关」去试试。', 'Hard mode is open: every risk can turn out harder. Tap “Back to levels” to try it.')}</p>}
      <div className="xs-actions">
        <button type="button" className="xs-btn xs-btn--primary" onClick={onRestart}>{tx('再跑一局', 'Play again')}</button>
        <button type="button" className="xs-btn" onClick={onHome}>{tx('回到选关', 'Back to levels')}</button>
      </div>
    </div>
  );
}
