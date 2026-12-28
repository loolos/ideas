import { toTop } from '../scroll';
import { tx } from '../../../shared/i18n';
import { useMemo, useState, type ReactNode } from 'react';
import { usePersistentState, type AppStorage } from '../../../shared/storage';
import { MODES, RATINGS, START_MONEY, TRIPS, POST_TIMES, type Mode } from './data';
import { chooseNext, newGame, recruit, refresh, rest, sail, settlePersonal, settleTale, type Game } from './engine';
import { Choose, PortView } from './PortView';
import { PostsView } from './PostsView';
import { Voyage } from './Voyage';
import { End, PersonalView, Recruit, TaleView } from './Scenes';
import './venice.css';

export interface Best {
  money: number;
  rating: string;
}
const ratingOf = (n: number) => RATINGS.find((r) => n >= r.min)!;

/** Level 2 「圣马可商船」. `tabs` is the level picker, shown only on the cover. */
export default function Venice({ storage, tabs, started, setStarted }: { storage: AppStorage; tabs: ReactNode; started: boolean; setStarted: (v: boolean) => void }) {
  const [saved, setGame] = usePersistentState<Game | null>(storage, 'venice-game-v1', null);
  const game = useMemo(() => saved && refresh(saved), [saved]);
  const [best, setBest] = usePersistentState<Best | null>(storage, 'venice-best-v1', null);
  const [hardBest, setHardBest] = usePersistentState<Best | null>(storage, 'venice-best-hard-v1', null);
  const mode = game?.mode ?? 'normal';

  const start = (m: Mode) => {
    setGame(newGame(Math.floor(Math.random() * 2 ** 31), m));
    setStarted(true);
  };
  const commit = (g: Game) => {
    const [top, setTop] = g.mode === 'hard' ? [hardBest, setHardBest] : [best, setBest];
    if (g.phase === 'end' && (!top || g.money > top.money)) setTop({ money: g.money, rating: ratingOf(g.money).name });
    toTop();
    setGame(g);
  };

  if (!game || !started) return <Cover tabs={tabs} game={game} best={best} hardBest={hardBest} onNew={start} onContinue={() => setStarted(true)} />;
  switch (game.phase) {
    case 'recruit':
      return <Recruit game={game} storage={storage} onPick={(c) => commit(recruit(game, c))} />;
    case 'tale':
      return <TaleView key={game.tales![0]} game={game} storage={storage} onDone={(o) => commit(settleTale(game, o))} />;
    case 'personal':
      return <PersonalView key={game.personal} game={game} storage={storage} onDone={(o) => commit(settlePersonal(game, o))} />;
    case 'port':
      return <PortView game={game} storage={storage} onChange={setGame} onNext={() => commit({ ...game, phase: 'choose' })} />;
    case 'choose':
      return <Choose game={game} storage={storage} onBack={() => commit({ ...game, phase: 'port' })} onPick={(p) => commit(chooseNext(game, p))} onRest={() => commit(rest(game))} />;
    case 'posts':
      return <PostsView key={game.trip} game={game} storage={storage} onChange={setGame} onBack={() => commit({ ...game, phase: 'choose' })} onSail={() => commit({ ...game, phase: 'travel' })} />;
    case 'travel':
      return <Voyage key={game.trip} game={game} make={sail} storage={storage} onDone={commit} />;
    case 'end':
      return <End game={game} rating={ratingOf(game.money)} best={mode === 'hard' ? hardBest : best} onRestart={() => start(mode)} onHome={() => setStarted(false)} />;
  }
}

function Cover({ tabs, game, best, hardBest, onNew, onContinue }: { tabs: ReactNode; game: Game | null; best: Best | null; hardBest: Best | null; onNew: (mode: Mode) => void; onContinue: () => void }) {
  const going = !!game && game.phase !== 'end';
  const [sure, setSure] = useState(false);
  // Hard stays out of sight until one game has been played to the end, as 乱世 does in level 1.
  const open = !!best || !!hardBest;
  return (
    <div className="xs-page xs-intro">
      <div className="xs-hero">
        <div className="xs-hero__title">{tx('行商', 'Caravan')}</div>
        <div className="xs-hero__sub">{tx('第二关 · 圣马可商船', 'Level 2 · Ship of St Mark')}</div>
      </div>
      {tabs}
      <p>{tx(<>
        你是威尼斯商人，有一条圆帆船和 {START_MONEY} 杜卡特。跑 {TRIPS} 趟，每趟自己选港口，再决定<b>谁站哪个岗位</b>。
      </>, <>You are a Venetian merchant with a round ship and {START_MONEY} ducats. Make {TRIPS} trips, choosing each port and <b>who takes which post</b>.</>)}</p>
      <details className="xs-about">
        <summary>{tx('背景与玩法', 'Background and how to play')}</summary>
        <p>{tx(<>
          十五世纪中叶的地中海。你是威尼斯平民商人<b>马林·丰塔纳</b>，有一条自己的圆帆船。
        </>, <>The Mediterranean in the mid-15th century. You are <b>Marin Fontana</b>, a commoner merchant of Venice with a round ship of your own.</>)}</p>
        <p>{tx(<>
          带着 {START_MONEY} 杜卡特跑 {TRIPS} 趟单程，每次自己选下一个港口。船上的人始终是那几个，要紧的是每趟<b>谁站哪个岗位</b>：全船的能力加在一起抗风险，站对岗位的人能力×{POST_TIMES}。
        </>, <>Start with {START_MONEY} ducats and sail {TRIPS} one-way trips, choosing the next port each time. The crew stays the same; what counts is <b>who takes which post</b>. The whole crew’s abilities add up against each risk, and the right person at the right post counts ×{POST_TIMES}.</>)}</p>
        <p>{tx('事件牌上标「史实」的是真实历史。', '“History” on an event card marks real history.')}</p>
      </details>
      {best && (
        <p className="xs-muted">{tx(<>
          最好成绩：{best.money} 杜卡特 · {best.rating}
        </>, <>Best: {best.money} ducats · {best.rating}</>)}</p>
      )}
      {hardBest && (
        <p className="xs-muted">{tx(<>
          困难最好成绩：{hardBest.money} 杜卡特 · {hardBest.rating}
        </>, <>Best on hard: {hardBest.money} ducats · {hardBest.rating}</>)}</p>
      )}
      <div className="xs-actions">
        {going && (
          <button type="button" className="xs-btn xs-btn--primary" onClick={onContinue}>{tx(<>
            继续这一局（{game.mode === 'hard' && '困难，'}第 {game.trip} 趟）
          </>, <>Continue this game ({game.mode === 'hard' && 'hard, '}trip {game.trip})</>)}</button>
        )}
        {going && !sure ? (
          <button type="button" className="xs-btn" onClick={() => setSure(true)}>{tx('重新开始', 'Start over')}</button>
        ) : open ? null : (
          <button type="button" className={going ? 'xs-btn' : 'xs-btn xs-btn--primary'} onClick={() => onNew('normal')}>
            {going ? tx('确定重新开始，放弃这一局', 'Yes, start over and drop this game') : tx('出海', 'Set out')}
          </button>
        )}
      </div>
      {open && (!going || sure) && (
        <>
          <p className="xs-small xs-muted">{going ? tx('选一个难度重新开始，这一局会放弃：', 'Choose a difficulty to start over; this game is dropped:') : tx('新开一局，选一个难度：', 'New game, choose the difficulty:')}</p>
          <div className="xs-modes">
            {(Object.keys(MODES) as Mode[]).map((m) => (
              <button key={m} type="button" className="xs-btn xs-mode" onClick={() => onNew(m)}>
                <b>{MODES[m].name}</b>
                <span className="xs-small xs-muted">{MODES[m].text}</span>
              </button>
            ))}
          </div>
        </>
      )}
    </div>
  );
}

