import { useMemo, useState, type ReactNode } from 'react';
import { tx } from '../../../shared/i18n';
import { usePersistentState, type AppStorage } from '../../../shared/storage';
import { toTop } from '../scroll';
import { eraOf, newGame, over, seasonOf, size, upgrade, type Game, type Report } from './engine';
import { ERAS, LEFTOVER, RATINGS, SEASON_ICON, SEASON_NAME, SEASONS, START_MONEY, POINTS, MARKET_IDS } from './data';
import { Board } from './Board';
import './tea.css';

interface Best {
  money: number;
  rating: string;
}
const soldIn = (r: Report) => MARKET_IDS.reduce((a, k) => a + size(r.sold[k].load), 0);
const ratingOf = (n: number) => RATINGS.find((r) => n >= r.min)!;

/** Level 3 「万里茶道」. `tabs` is the level picker, shown only on the cover. */
export default function Tea({ storage, tabs, started, setStarted }: { storage: AppStorage; tabs: ReactNode; started: boolean; setStarted: (v: boolean) => void }) {
  const [saved, setGame] = usePersistentState<Game | null>(storage, 'tea-game-v2', null);
  const game = useMemo(() => saved && upgrade(saved), [saved]);
  const [best, setBest] = usePersistentState<Best | null>(storage, 'tea-best-v3', null);
  // The last season is still being shown on the road.
  const [showing, setShowing] = useState(false);

  const start = () => {
    setGame(newGame(Math.floor(Math.random() * 2 ** 31)));
    setShowing(false);
    setStarted(true);
    toTop();
  };
  const change = (g: Game) => {
    if (over(g) && (!best || g.money > best.money)) setBest({ money: g.money, rating: ratingOf(g.money).name });
    setGame(g);
  };

  if (!game || !started) return <Cover tabs={tabs} game={game} best={best} onNew={start} onContinue={() => setStarted(true)} />;
  if (over(game) && !showing) return <End game={game} best={best} onRestart={start} onHome={() => setStarted(false)} />;
  return (
    <Board
      key={game.seed}
      game={game}
      storage={storage}
      onChange={change}
      onShow={(v) => {
        setShowing(v);
        toTop();
      }}
    />
  );
}

function Cover({ tabs, game, best, onNew, onContinue }: { tabs: ReactNode; game: Game | null; best: Best | null; onNew: () => void; onContinue: () => void }) {
  const going = !!game && !over(game);
  const [sure, setSure] = useState(false);
  return (
    <div className="xs-page xs-intro">
      <div className="xs-hero">
        <div className="xs-hero__title">{tx('行商', 'Caravan')}</div>
        <div className="xs-hero__sub">{tx('第三关 · 万里茶道', 'Level 3 · The Tea Road')}</div>
      </div>
      {tabs}
      <p>{tx(<>
        你是山西茶庄的东家，有 {START_MONEY} 两银子。茶从武夷山经汉口、祁县，卖到恰克图。掌柜不够用，每季都要<b>把人派到最堵的地方</b>。一共 {SEASONS} 季。
      </>, <>You own a Shanxi tea house and have {START_MONEY} taels. Tea goes from Wuyi through Hankou and Qixian to Kyakhta. You have too few managers: each season, <b>send them where it is stuck</b>. {SEASONS} seasons in all.</>)}</p>
      <details className="xs-about">
        <summary>{tx('背景与玩法', 'Background and how to play')}</summary>
        <p>{tx('十九世纪中叶，山西商人把福建的茶运到俄国边上的恰克图。先坐船，再换骡马、大车和骆驼，一路五千多公里。', 'In the mid-19th century, merchants from Shanxi took tea from Fujian to Kyakhta on the Russian border: by boat, then mule, cart and camel, over 5,000 km.')}</p>
        <p>{tx('你不跟队走。每季买茶、派掌柜，然后各处的茶同时往前走一站。季节一变，堵的地方也会变。往后还能花银子开新路：多一处进货，多两处卖货。岔路口往哪边运几担，由你定。', 'You don’t travel yourself. Each season you buy tea and post your managers, and tea everywhere moves on one stop. As the seasons turn, so does the place where it jams. Later you can pay to open new roads: one more place to buy and two more to sell. At a fork you decide how much goes each way.')}</p>
        <p>{tx('标「史实」的是真实历史。', '“History” marks real history.')}</p>
      </details>
      {best && <p className="xs-muted">{tx(`最好成绩：${best.money} 两 · ${best.rating}`, `Best: ${best.money} taels · ${best.rating}`)}</p>}
      <div className="xs-actions">
        {going && <button type="button" className="xs-btn xs-btn--primary" onClick={onContinue}>{tx(`继续这一局（第 ${game.season} 季）`, `Continue this game (season ${game.season})`)}</button>}
        {going && !sure ? (
          <button type="button" className="xs-btn" onClick={() => setSure(true)}>{tx('重新开始', 'Start over')}</button>
        ) : (
          <button type="button" className={going ? 'xs-btn' : 'xs-btn xs-btn--primary'} onClick={onNew}>
            {going ? tx('确定重新开始，放弃这一局', 'Yes, start over and drop this game') : tx('开张', 'Open for business')}
          </button>
        )}
      </div>
    </div>
  );
}

function End({ game, best, onRestart, onHome }: { game: Game; best: Best | null; onRestart: () => void; onHome: () => void }) {
  const rating = ratingOf(game.money);
  const sold = game.reports.reduce((a, r) => a + soldIn(r), 0);
  const lost = game.reports.reduce((a, r) => a + r.lost.reduce((b, l) => b + size(l), 0), 0);
  const left = game.stock.reduce((a, l) => a + size(l), 0);
  // The point where most of the lost tea went missing: something to do better next time.
  const byPoint = POINTS.map((_, i) => game.reports.reduce((a, r) => a + size(r.lost[i]), 0));
  const bad = byPoint.indexOf(Math.max(...byPoint));
  return (
    <div className="xs-page xs-end">
      <div className="xs-hero">
        <div className="xs-hero__sub">{tx(`${SEASONS} 季走完`, `${SEASONS} seasons done`)}</div>
        <div className="xs-hero__title xt-rating">{rating.name}</div>
      </div>
      <p>{rating.text}</p>
      <div className="xs-stats">
        <span>{tx(<>最后身家 <b>{game.money}</b> 两</>, <>Final worth <b>{game.money}</b> taels</>)}</span>
        <span>{tx(<>卖茶 <b>{sold}</b> 担</>, <>Sold <b>{sold}</b> loads</>)}</span>
        <span>{tx(<>丢茶 <b>{lost}</b> 担</>, <>Lost <b>{lost}</b> loads</>)}</span>
        {left > 0 && <span>{tx(<>没运到 <b>{left}</b> 担，折价 {left * LEFTOVER} 两</>, <><b>{left}</b> loads never arrived, worth {left * LEFTOVER} taels</>)}</span>}
      </div>
      {lost > 0 && <p className="xs-small">{tx(`丢得最多的是${POINTS[bad].name}到${POINTS[bad].to}，一共 ${byPoint[bad]} 担。`, `Most was lost between ${POINTS[bad].name} and ${POINTS[bad].to}: ${byPoint[bad]} loads.`)}</p>}
      <details className="xs-about">
        <summary>{tx('每一季', 'Every season')}</summary>
        <div className="xs-report">
          {game.reports.map((r) => {
            const l = r.lost.reduce((a, x) => a + size(x), 0);
            return (
              <div key={r.season} className="xs-report__trip">
                <div className="xs-report__head">
                  <b>{tx(`第 ${r.season} 季`, `Season ${r.season}`)} {SEASON_ICON[seasonOf(r.season)]} {SEASON_NAME[seasonOf(r.season)]}</b>
                  <span className="xs-small xs-muted">{eraOf(r.season).title}</span>
                </div>
                <div className="xs-small">{tx(`买茶 ${r.bought} 两 · 卖 ${soldIn(r)} 担得 ${r.income} 两 · 丢 ${l} 担`, `Tea bought: ${r.bought} · sold ${soldIn(r)} for ${r.income} · lost ${l}`)}</div>
              </div>
            );
          })}
        </div>
      </details>
      <div className="xs-situ">
        <b>{tx('后来', 'Later')}</b>
        <div>{tx('俄商的茶走长江和海路，再后来有了火车。草原上的驼铃一年比一年少，山西茶庄一家接一家关了门。', 'Russian tea went by river and sea, and later by rail. Each year fewer camel bells rang on the steppe, and one by one the Shanxi tea houses closed.')}</div>
        <div className="xs-small xs-muted">{ERAS[ERAS.length - 1].history}</div>
      </div>
      {best && <p className="xs-muted">{tx(`最好成绩：${best.money} 两（${best.rating}）。`, `Best: ${best.money} taels (${best.rating}).`)}</p>}
      <p className="xs-muted">{tx(`评级：${RATINGS.filter((r) => r.min).map((r) => `${r.min} 以上${r.name}`).join('，')}。`, `Ratings: ${RATINGS.filter((r) => r.min).map((r) => `${r.min}+ ${r.name}`).join(', ')}.`)}</p>
      <div className="xs-actions">
        <button type="button" className="xs-btn xs-btn--primary" onClick={onRestart}>{tx('再来一局', 'Play again')}</button>
        <button type="button" className="xs-btn" onClick={onHome}>{tx('回到选关', 'Back to levels')}</button>
      </div>
    </div>
  );
}
