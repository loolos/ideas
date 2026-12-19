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
  /** The player's branch as the map should show it. */
  you: BranchId;
}

interface Props {
  chapter: Chapter;
  /** The player's branch going into this chapter. */
  mine: BranchId;
  onView: (v: MapView) => void;
  onDone: (r: ChapterResult) => void;
  onExit: () => void;
  onShowTree: () => void;
}

type Step = 'intro' | 'speech' | 'sort' | 'vote' | 'predict' | 'reveal';

const TAG: Record<Tag, string> = { quote: '原话', gist: '史实大意', legend: '传说', disputed: '争议' };
const KIND: Record<Chapter['kind'], string> = { split: '分裂', movement: '运动', interlude: '插曲', mixed: '运动 + 分裂' };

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

export function ChapterPlay({ chapter: ch, mine, onView, onDone, onExit, onShowTree }: Props) {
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

  const sideOf = (id: string) => ch.sides.find((s) => s.id === id) ?? { id, name: '旁观者', who: '', color: '#8a8070' };
  const allCities = [...new Set(ch.speeches.map((s) => s.city))];
  const chosen = vote !== null && vote >= 0 ? ch.vote.options[vote] : null;
  const eligible = ch.vote.from.includes(mine);
  const after: BranchId = chosen?.branch && eligible ? chosen.branch : mine;

  useEffect(() => {
    const p = ch.predictions[pred];
    if (step === 'speech') {
      const city = ch.speeches[said - 1].city;
      onView({ revealed: false, pins: [city], highlight: [], focus: allCities, you: mine });
    } else if (step === 'predict' && p) {
      onView({ revealed: false, pins: [], highlight: [p.region], focus: [], you: mine });
    } else if (step === 'reveal') {
      onView({ revealed: true, pins: ch.revealPins ?? [], highlight: [], focus: [], you: after });
    } else {
      onView({ revealed: false, pins: allCities, highlight: [], focus: step === 'intro' ? ch.focus : allCities, you: mine });
    }
    // allCities is derived from ch; the effect only needs to follow the step.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [step, said, pred, ch]);

  const top = (
    <div className="sc-chead">
      <button type="button" className="sc-link" onClick={onExit}>
        ← 章节
      </button>
      <span className="sc-chead__meta">
        第 {ch.no} 章 · {KIND[ch.kind]}
      </span>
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
        <button type="button" className="sc-btn sc-btn--main" onClick={() => setStep('speech')}>
          听各方发言
        </button>
      </div>
    );
  }

  if (step === 'speech') {
    const last = said >= ch.speeches.length;
    return (
      <div className="sc-panel">
        {top}
        <h2 className="sc-title">各方发言</h2>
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
                        <span className="sc-plain__label">大白话</span>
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
          {last ? '开始给主张站队' : `下一位（${said}/${ch.speeches.length}）`}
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
        <h2 className="sc-title">
          这句话是哪一方的？ <span className="sc-count">{claim + 1}/{ch.claims.length}</span>
        </h2>
        <div className="sc-claim">
          “{c.text}”
          {c.plain && (
            <div className="sc-plain">
              <span className="sc-plain__label">大白话</span>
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
              <b>{pick === c.side ? '对。' : `是${sideOf(c.side).name}的。`}</b> {c.why}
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
              {lastClaim ? `分拣完成（${sortRight}/${ch.claims.length}），去投票` : '下一句'}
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
        <h2 className="sc-title">你的一票</h2>
        <p className="sc-note">
          不计分，但会决定你走上树的哪根枝，揭晓时告诉你这条路后来怎样。你现在在“{BRANCH[mine].name}”。
          {!eligible && '这一章的分歧发生在别的枝上，这一票只记作“如果你当时在场”。'}
        </p>
        <p className="sc-q">{ch.vote.question}</p>
        <div className="sc-stack">
          {ch.vote.options.map((o, i) => (
            <button type="button" key={i} className={`sc-btn${vote === i ? ' sc-btn--on' : ''}`} onClick={() => setVote(i)}>
              {o.label}
            </button>
          ))}
          <button type="button" className={`sc-btn${vote === -1 ? ' sc-btn--on' : ''}`} onClick={() => setVote(-1)}>
            说不清
          </button>
        </div>
        <button type="button" className="sc-btn sc-btn--main" disabled={vote === null} onClick={() => setStep(ch.predictions.length ? 'predict' : 'reveal')}>
          {ch.predictions.length ? '投好了，去地图上预测' : '投好了，揭晓'}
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
        <h2 className="sc-title">
          地图预测 <span className="sc-count">{pred + 1}/{ch.predictions.length}</span>
        </h2>
        <p className="sc-q">
          <b>{REGION[p.region].name}</b>：{p.question}
        </p>
        <div className="sc-card">
          <div className="sc-card__title">地区卡</div>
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
              <b>{guess === p.answer ? '猜对了。' : '没猜中。'}</b> {p.explain}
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
              {lastPred ? '揭晓结果' : '下一个地区'}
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
      <h2 className="sc-title">揭晓：后来发生了什么</h2>
      <div className="sc-card sc-vote-card" style={{ borderColor: BRANCH[after].color }}>
        <div className="sc-card__title">🗳 你的一票</div>
        {chosen ? (
          <>
            <p>
              {eligible ? '你选了' : '如果你当时在场，你会选'}“{chosen.label}”。
            </p>
            <p>
              <span className="sc-tag sc-tag--gist">史实</span> 走这条路的人后来：{chosen.fate}
            </p>
          </>
        ) : (
          <p>你没有选边。</p>
        )}
        <p>
          <span className="sc-tag sc-tag--gist">史实</span> 当时大多数人：{ch.vote.history}
        </p>
        <p className="sc-muted">
          <span className="sc-tag sc-tag--legend">架空</span>{' '}
          {!chosen || !eligible
            ? `你的位置不变，仍在“${BRANCH[mine].name}”。`
            : after !== mine
              ? `你从“${BRANCH[mine].name}”走到了“${BRANCH[after].name}”。`
              : `你仍在“${BRANCH[mine].name}”。`}
          {!eligible && chosen ? '这一章的分歧发生在别的枝上，这一票只是假设。' : ''}
          你一路走过的路线是你自己选的，不是哪个真实人物的经历。
        </p>
        <button type="button" className="sc-btn" onClick={onShowTree}>
          在树上看我在哪
        </button>
      </div>
      {ch.reveal.map((p, i) => (
        <p key={i}>{p}</p>
      ))}
      {ch.newBranches.map((id) => (
        <div key={id} className="sc-card sc-card--branch" style={{ borderColor: BRANCH[id].color }}>
          <div className="sc-card__title">🌿 新枝：{BRANCH[id].name}</div>
          <p>{BRANCH[id].note}</p>
          <p className="sc-muted">今天：{BRANCH[id].today}</p>
        </div>
      ))}
      {newOrders.map((o) => (
        <div key={o.id} className="sc-card sc-card--order">
          <div className="sc-card__title">
            <span className="sc-badge" style={{ color: o.color }}>
              {o.icon}
            </span>{' '}
            新徽章：{o.name}
          </div>
          <p>
            {o.founded}。{o.habit}。{o.rule}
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
      >
        完成本章
      </button>
    </div>
  );
}
