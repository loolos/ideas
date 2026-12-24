import { useMemo, useState, type ReactNode } from 'react';
import { usePersistentState, type AppStorage } from '../../../shared/storage';
import { RATINGS, START_MONEY, TRIPS, POST_TIMES } from './data';
import { chooseNext, newGame, recruit, refresh, rest, sail, settlePersonal, type Game } from './engine';
import { Choose, PortView } from './PortView';
import { PostsView } from './PostsView';
import { Voyage } from './Voyage';
import { End, PersonalView, Recruit } from './Scenes';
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

  const start = () => {
    setGame(newGame(Math.floor(Math.random() * 2 ** 31)));
    setStarted(true);
  };
  const commit = (g: Game) => {
    if (g.phase === 'end' && (!best || g.money > best.money)) setBest({ money: g.money, rating: ratingOf(g.money).name });
    window.scrollTo(0, 0);
    setGame(g);
  };

  if (!game || !started) return <Cover tabs={tabs} game={game} best={best} onNew={start} onContinue={() => setStarted(true)} />;
  switch (game.phase) {
    case 'recruit':
      return <Recruit game={game} storage={storage} onPick={(c) => commit(recruit(game, c))} />;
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
      return <End game={game} rating={ratingOf(game.money)} best={best} onRestart={start} onHome={() => setStarted(false)} />;
  }
}

function Cover({ tabs, game, best, onNew, onContinue }: { tabs: ReactNode; game: Game | null; best: Best | null; onNew: () => void; onContinue: () => void }) {
  const going = !!game && game.phase !== 'end';
  const [sure, setSure] = useState(false);
  return (
    <div className="xs-page xs-intro">
      <div className="xs-hero">
        <div className="xs-hero__title">行商</div>
        <div className="xs-hero__sub">第二关 · 圣马可商船</div>
      </div>
      {tabs}
      <p>
        你是威尼斯商人，有一条圆帆船和 {START_MONEY} 杜卡特。跑 {TRIPS} 趟，每趟自己选港口，再决定<b>谁站哪个岗位</b>。
      </p>
      <details className="xs-about">
        <summary>背景与玩法</summary>
        <p>
          十五世纪中叶的地中海。你是威尼斯平民商人<b>马林·丰塔纳</b>，有一条自己的圆帆船。
        </p>
        <p>
          带着 {START_MONEY} 杜卡特跑 {TRIPS} 趟单程，每次自己选下一个港口。船上的人始终是那几个，要紧的是每趟<b>谁站哪个岗位</b>：全船的能力加在一起抗风险，站对岗位的人能力×{POST_TIMES}。
        </p>
        <p>事件牌上标「史实」的是真实历史。</p>
      </details>
      {best && (
        <p className="xs-muted">
          最好成绩：{best.money} 杜卡特 · {best.rating}
        </p>
      )}
      <div className="xs-actions">
        {going && (
          <button type="button" className="xs-btn xs-btn--primary" onClick={onContinue}>
            继续这一局（第 {game.trip} 趟）
          </button>
        )}
        {going && !sure ? (
          <button type="button" className="xs-btn" onClick={() => setSure(true)}>
            重新开始
          </button>
        ) : (
          <button type="button" className={going ? 'xs-btn' : 'xs-btn xs-btn--primary'} onClick={onNew}>
            {going ? '确定重新开始，放弃这一局' : '出海'}
          </button>
        )}
      </div>
    </div>
  );
}

