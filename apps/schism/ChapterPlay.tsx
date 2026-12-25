import { tx } from '../../shared/i18n';
import { useEffect, useState } from 'react';
import { BRANCH } from './branches';
import type { ChapterResult } from './engine';
import { CITIES, ORDERS, REGION } from './places';
import type { BranchId, Card, Chapter, Tag } from './types';

export interface MapView {
  revealed: boolean;
  pins: string[];
  highlight: string[];
  focus: string[];
}

interface Props {
  chapter: Chapter;
  onView: (v: MapView) => void;
  onDone: (r: ChapterResult) => void;
  onExit: () => void;
  /** Open the tree with this chapter's chosen branch marked. */
  onShowTree: (branch: BranchId) => void;
}

type Step = 'intro' | 'speech' | 'sort' | 'vote' | 'predict' | 'reveal';

const TAG: Record<Tag, string> = { quote: tx('原话', 'Exact words'), gist: tx('史实大意', 'Gist of the history'), legend: tx('传说', 'Legend'), disputed: tx('争议', 'Disputed') };
const KIND: Record<Chapter['kind'], string> = { split: tx('分裂', 'Split'), movement: tx('运动', 'Movement'), interlude: tx('插曲', 'Interlude'), mixed: tx('运动 + 分裂', 'Movement + split') };

export function TagChip({ tag }: { tag?: Tag }) {
  if (!tag) return null;
  return <span className={`sc-tag sc-tag--${tag}`}>{TAG[tag]}</span>;
}

export function InfoCard({ card }: { card: Card }) {
  return (
    <div className="sc-card">
      <div className="sc-card__title">
        {card.title} <TagChip tag={card.tag} />
      </div>
      <p>{card.text}</p>
    </div>
  );
}

function shuffle<T>(xs: T[]): T[] {
  const out = [...xs];
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}

export function ChapterPlay({ chapter: ch, onView, onDone, onExit, onShowTree }: Props) {
  const [step, setStep] = useState<Step>('intro');
  const [said, setSaid] = useState(1);
  const [claim, setClaim] = useState(0);
  // Shuffle once per visit so the claims do not alternate sides in a fixed pattern.
  const [claims] = useState(() => shuffle(ch.claims));
  const [pick, setPick] = useState<string | null>(null);
  const [sortRight, setSortRight] = useState(0);
  const [vote, setVote] = useState<number | null>(null);
  const [pred, setPred] = useState(0);
  const [guess, setGuess] = useState<number | null>(null);
  const [predRight, setPredRight] = useState(0);

  const sideOf = (id: string) => ch.sides.find((s) => s.id === id) ?? { id, name: tx('旁观者', 'Bystander'), who: '', color: '#8a8070' };
  const allCities = [...new Set(ch.speeches.map((s) => s.city))];
  const chosen = vote !== null && vote >= 0 ? ch.vote.options[vote] : null;

  useEffect(() => {
    const p = ch.predictions[pred];
    if (step === 'speech') {
      const city = ch.speeches[said - 1].city;
      onView({ revealed: false, pins: [city], highlight: [], focus: allCities });
    } else if (step === 'predict' && p) {
      onView({ revealed: false, pins: [], highlight: [p.region], focus: [] });
    } else if (step === 'reveal') {
      onView({ revealed: true, pins: ch.revealPins ?? [], highlight: [], focus: [] });
    } else {
      onView({ revealed: false, pins: allCities, highlight: [], focus: step === 'intro' ? ch.focus : allCities });
    }
    // allCities is derived from ch; the effect only needs to follow the step.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [step, said, pred, ch]);

  const top = (
    <div className="sc-chead">
      <button type="button" className="sc-link" onClick={onExit}>{tx('← 章节', '← Chapters')}</button>
      <span className="sc-chead__meta">{tx(<>
        第 {ch.no} 章 · {KIND[ch.kind]}
      </>, <>Chapter {ch.no} · {KIND[ch.kind]}</>)}</span>
    </div>
  );

  if (step === 'intro') {
    return (
      <div className="sc-panel">
        {top}
        <h2 className="sc-title">{ch.title}</h2>
        <div className="sc-sub">
          {ch.years} · {ch.place}
        </div>
        {ch.intro.map((p, i) => (
          <p key={i}>{p}</p>
        ))}
        {ch.background.map((c) => (
          <InfoCard key={c.title} card={c} />
        ))}
        <div className="sc-sides">
          {ch.sides.map((s) => (
            <div key={s.id} className="sc-side" style={{ borderColor: s.color }}>
              <b>{s.name}</b>
              <span>{s.who}</span>
            </div>
          ))}
        </div>
        <button type="button" className="sc-btn sc-btn--main" onClick={() => setStep('speech')}>{tx('听各方发言', 'Hear every side')}</button>
      </div>
    );
  }

  if (step === 'speech') {
    const last = said >= ch.speeches.length;
    return (
      <div className="sc-panel">
        {top}
        <h2 className="sc-title">{tx('各方发言', 'Every side speaks')}</h2>
        <div className="sc-speeches">
          {ch.speeches.slice(0, said).map((s, i) => {
            const side = sideOf(s.side);
            return (
              <div key={i} className={`sc-speech${i === said - 1 ? ' sc-speech--new' : ''}`}>
                <div className="sc-avatar" style={{ background: side.color }} aria-hidden="true">
                  {s.name.slice(0, 1)}
                </div>
                <div className="sc-speech__body">
                  <div className="sc-speech__who">
                    {s.name}
                    <span className="sc-speech__title">
                      {s.title} · {CITIES[s.city].name}
                    </span>
                  </div>
                  <div className="sc-bubble">
                    {s.text} <TagChip tag={s.tag} />
                    {s.plain && (
                      <div className="sc-plain">
                        <span className="sc-plain__label">{tx('大白话', 'In plain words')}</span>
                        {s.plain}
                      </div>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
        <button type="button" className="sc-btn sc-btn--main" onClick={() => (last ? setStep('sort') : setSaid(said + 1))}>
          {last ? tx('开始给主张站队', 'Now sort the claims') : tx(`下一位（${said}/${ch.speeches.length}）`, `Next speaker (${said}/${ch.speeches.length})`)}
        </button>
      </div>
    );
  }

  if (step === 'sort') {
    const c = claims[claim];
    const lastClaim = claim >= claims.length - 1;
    return (
      <div className="sc-panel">
        {top}
        <h2 className="sc-title">{tx(<>
          这句话是哪一方的？ <span className="sc-count">{claim + 1}/{ch.claims.length}</span>
        </>, <>Which side says this? <span className="sc-count">{claim + 1}/{ch.claims.length}</span></>)}</h2>
        <div className="sc-claim">
          “{c.text}”
          {c.plain && (
            <div className="sc-plain">
              <span className="sc-plain__label">{tx('大白话', 'In plain words')}</span>
              {c.plain}
            </div>
          )}
        </div>
        <div className={`sc-choices sc-choices--${ch.sides.length}`}>
          {ch.sides.map((s) => {
            const state = pick === null ? '' : s.id === c.side ? ' sc-choice--right' : s.id === pick ? ' sc-choice--wrong' : ' sc-choice--dim';
            return (
              <button
                type="button"
                key={s.id}
                className={`sc-choice${state}`}
                style={{ borderColor: s.color }}
                disabled={pick !== null}
                onClick={() => {
                  setPick(s.id);
                  if (s.id === c.side) setSortRight(sortRight + 1);
                }}
              >
                {s.name}
              </button>
            );
          })}
        </div>
        {pick !== null && (
          <>
            <div className={`sc-feedback${pick === c.side ? ' sc-feedback--ok' : ''}`}>
              <b>{pick === c.side ? tx('对。', 'Right.') : tx(`是${sideOf(c.side).name}的。`, `It belongs to: ${sideOf(c.side).name}.`)}</b> {c.why}
            </div>
            <button
              type="button"
              className="sc-btn sc-btn--main"
              onClick={() => {
                setPick(null);
                if (lastClaim) setStep('vote');
                else setClaim(claim + 1);
              }}
            >
              {lastClaim ? tx(`分拣完成（${sortRight}/${ch.claims.length}），去投票`, `All sorted (${sortRight}/${ch.claims.length}). Now vote`) : tx('下一句', 'Next claim')}
            </button>
          </>
        )}
      </div>
    );
  }

  if (step === 'vote') {
    return (
      <div className="sc-panel">
        {top}
        <h2 className="sc-title">{tx('你的一票', 'Your vote')}</h2>
        <p className="sc-q">{ch.vote.question}</p>
        <div className="sc-stack">
          {ch.vote.options.map((o, i) => (
            <button type="button" key={i} className={`sc-btn${vote === i ? ' sc-btn--on' : ''}`} onClick={() => setVote(i)}>
              {o.label}
            </button>
          ))}
          <button type="button" className={`sc-btn${vote === -1 ? ' sc-btn--on' : ''}`} onClick={() => setVote(-1)}>{tx('说不清', 'I can’t say')}</button>
        </div>
        <button type="button" className="sc-btn sc-btn--main" disabled={vote === null} onClick={() => setStep(ch.predictions.length ? 'predict' : 'reveal')}>
          {ch.predictions.length ? tx('投好了，去地图上预测', 'Voted. Now predict the map') : tx('投好了，揭晓', 'Voted. Show me what happened')}
        </button>
      </div>
    );
  }

  if (step === 'predict') {
    const p = ch.predictions[pred];
    const lastPred = pred >= ch.predictions.length - 1;
    return (
      <div className="sc-panel">
        {top}
        <h2 className="sc-title">{tx(<>
          地图预测 <span className="sc-count">{pred + 1}/{ch.predictions.length}</span>
        </>, <>Predict the map <span className="sc-count">{pred + 1}/{ch.predictions.length}</span></>)}</h2>
        <p className="sc-q">
          <b>{REGION[p.region].name}</b>{tx('：', ': ')}{p.question}
        </p>
        <div className="sc-card">
          <div className="sc-card__title">{tx('地区卡', 'About this region')}</div>
          <p>{REGION[p.region].info}</p>
          <p>{p.hint}</p>
        </div>
        <div className="sc-stack">
          {p.options.map((o, i) => {
            const state = guess === null ? '' : i === p.answer ? ' sc-choice--right' : i === guess ? ' sc-choice--wrong' : ' sc-choice--dim';
            return (
              <button
                type="button"
                key={i}
                className={`sc-choice${state}`}
                disabled={guess !== null}
                onClick={() => {
                  setGuess(i);
                  if (i === p.answer) setPredRight(predRight + 1);
                }}
              >
                {o}
              </button>
            );
          })}
        </div>
        {guess !== null && (
          <>
            <div className={`sc-feedback${guess === p.answer ? ' sc-feedback--ok' : ''}`}>
              <b>{guess === p.answer ? tx('猜对了。', 'You guessed it.') : tx('没猜中。', 'Not this time.')}</b> {p.explain}
            </div>
            <button
              type="button"
              className="sc-btn sc-btn--main"
              onClick={() => {
                setGuess(null);
                if (lastPred) setStep('reveal');
                else setPred(pred + 1);
              }}
            >
              {lastPred ? tx('揭晓结果', 'Show the result') : tx('下一个地区', 'Next region')}
            </button>
          </>
        )}
      </div>
    );
  }

  const newOrders = ORDERS.filter((o) => Math.min(...o.places.map((p) => p.from)) === ch.no);
  return (
    <div className="sc-panel">
      {top}
      <h2 className="sc-title">{tx('揭晓：后来发生了什么', 'What happened next')}</h2>
      <div className="sc-card sc-vote-card">
        <div className="sc-card__title">{tx('🗳 你的一票', '🗳 Your vote')}</div>
        {chosen ? (
          <>
            <p>{tx(<>
              你选了“{chosen.label}”。
            </>, <>You chose “{chosen.label}”.</>)}</p>
            <p>{tx(<>
              <span className="sc-tag sc-tag--gist">史实</span> 后来：{chosen.fate}
            </>, <><span className="sc-tag sc-tag--gist">History</span> Afterwards: {chosen.fate}</>)}</p>
          </>
        ) : (
          <p>{tx('你没有选边。', 'You took no side.')}</p>
        )}
        <p>{tx(<>
          <span className="sc-tag sc-tag--gist">史实</span> 当时大多数人：{ch.vote.history}
        </>, <><span className="sc-tag sc-tag--gist">History</span> Most people then: {ch.vote.history}</>)}</p>
        {chosen?.branch && (
          <button type="button" className="sc-btn" onClick={() => onShowTree(chosen.branch!)}>{tx('在树上看这一票', 'See this vote on the tree')}</button>
        )}
      </div>
      {ch.reveal.map((p, i) => (
        <p key={i}>{p}</p>
      ))}
      {ch.newBranches.map((id) => (
        <div key={id} className="sc-card sc-card--branch" style={{ borderColor: BRANCH[id].color }}>
          <div className="sc-card__title">{tx(<>🌿 新枝：{BRANCH[id].name}</>, <>🌿 New branch: {BRANCH[id].name}</>)}</div>
          <p>{BRANCH[id].note}</p>
          <p className="sc-muted">{tx(<>今天：{BRANCH[id].today}</>, <>Today: {BRANCH[id].today}</>)}</p>
        </div>
      ))}
      {newOrders.map((o) => (
        <div key={o.id} className="sc-card sc-card--order">
          <div className="sc-card__title">{tx(<>
            <span className="sc-badge" style={{ color: o.color }}>
              {o.icon}
            </span>{' '}
            新徽章：{o.name}
          </>, <><span className="sc-badge" style={{ color: o.color }}>
              {o.icon}
            </span>{' '}
            New badge: {o.name}</>)}</div>
          <p>
            {tx(<>{o.founded}。{o.habit}。{o.rule}</>, <>{o.founded}. {o.habit}. {o.rule}</>)}
          </p>
        </div>
      ))}
      {ch.gossip.map((g) => (
        <InfoCard key={g.title} card={{ ...g, title: `🍵 ${g.title}` }} />
      ))}
      <button
        type="button"
        className="sc-btn sc-btn--main"
        onClick={() =>
          onDone({ sortRight, sortTotal: ch.claims.length, predRight, predTotal: ch.predictions.length, vote: vote ?? -1 })
        }
      >{tx('完成本章', 'Finish this chapter')}</button>
    </div>
  );
}
