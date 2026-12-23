import { useEffect, useRef, useState } from 'react';
import { usePersistentState, type AppStorage } from '../../../shared/storage';
import { useGuides } from '../guides';
import { along } from '../path';
import { KIND_STAT, PORTS, POSTS, STAT_NAME, TRIPS } from './data';
import { letThemFight, plan, postOf, type Game, type Voyage as Trip } from './engine';
import { SEA_GUIDE } from './guides';
import { SeaMap, lane } from './SeaMap';
import { Face, KindChip, VoyageLog } from './parts';

const SAIL_MS = 1900;
const CARD_MS = 1450;

/** The ship sails its lane and stops at evenly spaced points to turn each card. */
export function Voyage({ game, make, storage, onDone }: { game: Game; make: (g: Game) => Trip; storage: AppStorage; onDone: (g: Game) => void }) {
  const [trip] = useState(() => make(game));
  const { steps, next } = trip;
  const [fight, setFight] = useState<boolean | null>(null);
  const [t, setT] = useState(0);
  const [i, setI] = useState(0);
  const [open, setOpen] = useState(false);
  const [auto, setAuto] = usePersistentState(storage, 'auto-v1', false);
  const [showLog, setShowLog] = useState(false);
  const guide = useGuides(storage, [{ ...SEA_GUIDE, when: open }]);
  const paused = showLog || guide.open;
  const [line] = useState(() => lane(game.at, game.to!));
  const tRef = useRef(0);
  const done = useRef(false);

  // Sail to the next stop, or to the port once every card is turned.
  const stop = i < steps.length ? (i + 1) / (steps.length + 1) : 1;
  useEffect(() => {
    if (open || paused) return;
    let raf = 0;
    let last = performance.now();
    const tick = (now: number) => {
      const v = Math.min(stop, tRef.current + (now - last) / SAIL_MS);
      last = now;
      tRef.current = v;
      setT(v);
      if (v < stop) raf = requestAnimationFrame(tick);
      else if (i < steps.length) setOpen(true);
      else if (!done.current) {
        done.current = true;
        onDone(fight ? letThemFight(next) : next);
      }
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [open, paused, stop, i, steps.length, next, fight, onDone]);

  const card = open ? steps[i] : null;
  const turn = () => {
    setOpen(false);
    setI((v) => v + 1);
  };
  const waiting = !!card?.ask && fight === null;
  useEffect(() => {
    if (!auto || !open || paused || waiting) return;
    const id = setTimeout(() => {
      setOpen(false);
      setI((v) => v + 1);
    }, CARD_MS);
    return () => clearTimeout(id);
  }, [auto, open, paused, waiting, i]);

  const start = plan(game);
  const pos = along(line, t);
  const seen = steps.slice(0, open ? i + 1 : i);
  const now = seen.length ? seen[seen.length - 1].now : { money: start.money, cargo: start.used, damage: game.damage - game.repair, down: [] };
  const outcome = card?.ask && fight !== null ? (fight ? '两人打了一架，下一趟能力减半，之后体力各 +1' : '你把两个人拉开了，没有变化') : card?.outcome;

  return (
    <div className="xs-travel">
      {guide.node}
      <div className="xs-map xv-seabox">
        <SeaMap trip={game.trip} lanes={[]} active={[game.at, game.to!]} ship={{ at: pos.at, facing: pos.dx >= 0 ? 1 : -1 }} />
        <div className="xs-map__leg">
          {PORTS[game.at].name} → {PORTS[game.to!].name}
        </div>
        {card && (
          <div className={`xs-card xs-card--${card.tone}`}>
            <span className="xs-card__head">
              {card.kind ? <KindChip kind={card.kind} /> : card.stats ? <span className="xs-chip xv-chip--draft">吃水</span> : <span className="xs-chip xs-chip--good">{card.type === 'pair' ? '船上的事' : '好运'}</span>}
              <b>{card.title}</b>
              <span className="xs-muted xs-small">
                {i + 1}/{steps.length}
              </span>
            </span>
            {card.wasHidden && <span className="xs-small xs-muted">预报里没探到的那一张</span>}
            <span className="xs-card__text">
              {card.type === 'pair' && card.who?.map((c) => <Face key={c} id={c} size={24} />)} {card.text}
            </span>
            {card.need !== undefined && (card.kind || card.stats) && (
              <span className="xv-score">
                {card.stats ? card.stats.map((s) => STAT_NAME[s]).join('+') : STAT_NAME[KIND_STAT[card.kind!]]}合计 <b>{card.total}</b>，实际难度 <b>{card.need}</b>
                {card.range && (
                  <span className="xs-muted">
                    （{card.wasHidden ? '范围' : '预报'} {card.range[0]}–{card.range[1]}）
                  </span>
                )}
              </span>
            )}
            {waiting ? (
              <span className="xs-recruits">
                <button type="button" className="xs-btn" onClick={() => setFight(false)}>
                  {card.ask![0]}
                </button>
                <button type="button" className="xs-btn" onClick={() => setFight(true)}>
                  {card.ask![1]}
                </button>
              </span>
            ) : (
              <>
                <span className="xs-card__result">
                  {card.type === 'risk' && card.who?.map((c) => <Face key={c} id={c} size={28} />)}
                  <span>{outcome}</span>
                </span>
                {card.history && <span className="xs-card__hist">{card.history}</span>}
                <button type="button" className="xs-btn" onClick={turn}>
                  继续 ▸
                </button>
              </>
            )}
          </div>
        )}
        {showLog && (
          <div className="xs-logsheet" role="dialog" aria-label="航海日志">
            <div className="xs-logsheet__head">
              <b>航海日志</b>
              <button type="button" className="xs-btn xs-btn--small" onClick={() => setShowLog(false)}>
                关闭
              </button>
            </div>
            <VoyageLog log={[...game.log, { trip: game.trip, from: game.at, to: game.to!, items: seen.map((s) => ({ tone: s.tone, text: `${s.title}：${s.outcome}` })) }]} />
          </div>
        )}
      </div>
      <div className="xs-roster">
        <div className="xs-roster__faces xv-roster">
          {game.team.map((c) => {
            const post = postOf(game.posts, c);
            const ill = now.down.includes(c);
            return (
              <span key={c} className="xs-member">
                <Face id={c} size={34} badge={ill ? '病' : game.weak.includes(c) ? '半' : undefined} />
                <span className={post ? 'xs-ok' : 'xs-muted'}>{post ? POSTS.find((x) => x.id === post)!.name : '水手'}</span>
              </span>
            );
          })}
        </div>
        <div className="xs-roster__stats">
          <span>
            杜卡特 <b>{now.money}</b>
          </span>
          <span>
            货 <b>{now.cargo}</b> 份
          </span>
          {now.damage > 0 && <span className="xs-bad">破损 {now.damage} 处</span>}
          <span>
            第 {game.trip}/{TRIPS} 趟
          </span>
        </div>
      </div>
      <div className="xs-controls">
        <button type="button" className={auto ? 'xs-btn xs-btn--on' : 'xs-btn'} onClick={() => setAuto((a) => !a)} aria-pressed={auto}>
          自动前进：{auto ? '开' : '关'}
        </button>
        <button type="button" className="xs-btn" onClick={() => setShowLog((v) => !v)} aria-pressed={showLog}>
          日志
        </button>
      </div>
    </div>
  );
}
