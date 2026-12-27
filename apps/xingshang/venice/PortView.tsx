import { tx } from '../../../shared/i18n';
import { useState } from 'react';
import type { AppStorage } from '../../../shared/storage';
import { CREW, DEEP_HOLD, DEEP_LOAD, GOODS, GOOD_IDS, KIND_NAME, KIN_PAY, LOAN, LOAN_BACK, PORTS, PORT_IDS, POSTS, portEmoji, REFIT_ROOM, REPAIR_COST, ROUTES, SHOALS, STAT_NAME, TRIPS, routeKey, type GoodId, type PortId } from './data';
import {
  adjust, borrow, buyPrice, canBorrow, canRest, closedReason, eraOf, mainRisks, maxBuy, newsAt, newsHere, onSale, openPorts, plan, planOk, quote, refitHere, sitsDeep, sellPrice, sellTotal, skill, hasKin, isBusy, riskyIn, voyageCards, roughAt, roughPay, restFor, hardness, roughKinds, type Cargo, type Game, surges } from './engine';
import { GoodTile } from '../GoodTile';
import { Hold } from '../Hold';
import { useLoadTour } from '../LoadTour';
import { Units } from '../Units';
import { GoodName, GoodStory } from '../GoodStory';
import { useGuides } from '../guides';
import { chooseGuides, portGuides } from './guides';
import { PORT_HEADS, STORIES, portStory } from './stories';
import { SeaMap } from './SeaMap';
import { NEWS_FROM } from './news';
import { gainText } from './tales';
import { HardList, KindChip, NewsBox, Notes, SurgeTag, StatLine, VoyageLog, Face, Home } from './parts';

const pct = (x: number) => `${Math.round(x * 100)}%`;

/** The times and what they do to prices here, folded; which routes are rough stays in sight. */
function EraBox({ game }: { game: Game }) {
  const e = eraOf(game.trip);
  const rough = openPorts(game).filter((p) => roughAt(game, p) || surges(game, p));
  const news = newsHere(game);
  const { all, good } = game.here;
  return (
    <div className="xs-situ">
      <details className="xs-fold">
        <summary>
          <span className="xs-muted xs-small xs-nowrap">{tx(<>
            第 {game.trip}/{TRIPS} 趟
          </>, <>Trip {game.trip}/{TRIPS}</>)}</span>
          <b>{e.title}</b>
        </summary>
        <div className="xs-fold__body">
          <div>{e.text}</div>
          <div className="xs-ok">{e.tip}</div>
          <div className="xs-small xs-muted">{tx(<>史实：{e.history}</>, <>History: {e.history}</>)}</div>
          {news && <NewsBox news={news} />}
          {game.roughHere && <div className="xs-small xs-ok">{tx(<>你走险路来的，这里缺货，所有卖价 +{pct(game.roughHere)}。</>, <>You came by a hard route and goods are scarce here: all sale prices +{pct(game.roughHere)}.</>)}</div>}
          {hasKin(game, game.at) && <div className="xs-small xs-ok">{tx(<>索菲亚父亲的熟人帮着介绍买家，所有卖价 +{Math.round(KIN_PAY * 100)}%。</>, <>Friends of Sofia’s father find you buyers: all sale prices +{Math.round(KIN_PAY * 100)}%.</>)}</div>}
          {all !== 1 && (
            <div className="xs-small">{tx(<>
              这次到得{all > 1 ? '早' : '晚'}，这里的卖价整体{all > 1 ? '高' : '低'} {Math.abs(Math.round((all - 1) * 100))}%。
            </>, <>You came {all > 1 ? 'early' : 'late'}: sale prices here are {all > 1 ? 'up' : 'down'} {Math.abs(Math.round((all - 1) * 100))}%.</>)}</div>
          )}
          {game.fair && <div className="xs-small xs-ok">{gainText({ fair: game.fair })}{tx('。', '.')}</div>}
          {good && <div className="xs-small xs-ok">{tx(<>这里正缺{GOODS[good].name}，卖价高 25%。</>, <>{GOODS[good].name} is short here: sells for 25% more.</>)}</div>}
        </div>
      </details>
      {rough.length > 0 && (
        <div className="xs-small">
          {rough.map((p) => (
            <div key={p} className="xv-roughline">{tx(<>
              去{PORTS[p].name}
              {surges(game, p) && <SurgeTag />}
              <HardList kinds={roughKinds(game, p)} />
              <span className="xs-ok">卖价 +{pct(roughPay(game, p))}</span>
            </>, <>To {PORTS[p].name}
              {surges(game, p) && <SurgeTag />}
              <HardList kinds={roughKinds(game, p)} />
              <span className="xs-ok">sale prices +{pct(roughPay(game, p))}</span></>)}</div>
          ))}
        </div>
      )}
    </div>
  );
}

/** What happened on arrival: the first thing in sight, the rest folded. */
function Arrival({ game }: { game: Game }) {
  const [first, ...rest] = game.notes;
  if (!first) return null;
  return (
    <>
      <Notes notes={[first]} />
      {rest.length > 0 && (
        <details className="xs-fold">
          <summary className="xs-small">{tx(<>到港还有 {rest.length} 件事</>, <>Before port: {rest.length} more</>)}</summary>
          <div className="xs-fold__body">
            <Notes notes={rest} />
          </div>
        </details>
      )}
    </>
  );
}

/** The port that should pay most for a good on the next arrival. */
function Best({ game, good }: { game: Game; good: GoodId }) {
  const list = openPorts(game).map((p) => ({ p, q: quote(game, p, good) ?? 0 }));
  const top = list.reduce((a, x) => (x.q > a.q ? x : a), { p: game.at, q: 0 });
  return (
    <div>
      {top.q ? (
        <>{tx(<>
          最高 <b className="xs-ok">{top.q}</b>（{PORTS[top.p].name}）
        </>, <>best <b className="xs-ok">{top.q}</b> ({PORTS[top.p].name})</>)}</>
      ) : (
        <span className="xs-muted">{tx('下一趟没处卖', 'No buyer next trip')}</span>
      )}
    </div>
  );
}

/** What a good should fetch elsewhere on the next arrival. */
function Quotes({ game, good }: { game: Game; good: GoodId }) {
  const list = openPorts(game)
    .map((p) => ({ p, q: quote(game, p, good) }))
    .filter((x): x is { p: PortId; q: number } => x.q !== null);
  const top = Math.max(...list.map((x) => x.q));
  return (
    <div className="xv-quotes">
      {list.map(({ p, q }) => (
        <span key={p} className={q === top ? 'xv-quote xv-quote--top' : 'xv-quote'}>
          {PORTS[p].name} <b>{q}</b>
        </span>
      ))}
    </div>
  );
}

/** What a risky good does to the voyage while `n` units of it are aboard. */
function RiskyLine({ good, n, named }: { good: GoodId; n: number; named?: boolean }) {
  const x = GOODS[good].risky;
  if (!x) return null;
  return (
    <div className="xs-small">
      {named && (
        <b>{tx(<>
          {GOODS[good].emoji} {GOODS[good].name} {n} 份：
        </>, <>{GOODS[good].emoji} {GOODS[good].name} ×{n}:</>)}</b>
      )}
      <span className="xs-bad">{tx(<>
        多一件{KIND_NAME[x.kind]}，带得越多越难挡，没挡住全丢。
      </>, <>adds one {KIND_NAME[x.kind]} event. The more you carry the harder it is, and failing loses it all.</>)}</span>
      <span className="xs-ok">{tx(<>{KIND_NAME[x.ease]}容易些</>, <>{KIND_NAME[x.ease]} easier</>)}</span>
    </div>
  );
}

function RiskyChip({ good }: { good: GoodId }) {
  const x = GOODS[good].risky;
  return x ? <span className="xs-chip xv-chip--risky">{tx(<>险货 · 多一件{KIND_NAME[x.kind]}</>, <>Risky · adds {KIND_NAME[x.kind]}</>)}</span> : null;
}

/** All there is to say about a good, for an opened tile. */
function More({ game, good, n }: { game: Game; good: GoodId; n: number }) {
  return (
    <>
      <div className="xs-small xs-muted">{tx('各港下一趟的卖价：', 'Sale price next trip in each port:')}</div>
      <Quotes game={game} good={good} />
      <RiskyLine good={good} n={n} />
      <RiskyMore good={good} />
      <GoodStory story={STORIES[good]} />
    </>
  );
}

/** The rest of it, shown with the story of the good. */
function RiskyMore({ good }: { good: GoodId }) {
  const x = GOODS[good].risky;
  if (!x) return null;
  return (
    <div className="xs-story">
      <p>
        <b>{tx('带在船上', 'Keep aboard')}</b>
        {x.why}
      </p>
    </div>
  );
}

export function PortView({ game, storage, onChange, onNext }: { game: Game; storage: AppStorage; onChange: (g: Game) => void; onNext: () => void }) {
  const [extra, setExtra] = useState<'crew' | 'log' | null>(null);
  const [story, setStory] = useState<GoodId | null>(null);
  const [about, setAbout] = useState(false);
  const [yard, setYard] = useState(false);
  const job = refitHere(game);
  const bought = GOOD_IDS.some((k) => game.buy[k]);
  const guide = useGuides(
    storage,
    portGuides({
      yard: !!job,
      hurt: game.damage > 0 || game.weak.length > 0,
      risky: onSale(game).some((k) => GOODS[k].risky),
      canLoad: bought || onSale(game).some((k) => adjust(game, 'buy', 1, k) !== game),
      skilled: Object.values(game.exp).some((e) => Object.values(e).some((n) => skill(n).bonus > 0)),
      broke: canBorrow(game),
    }),
  );
  const tour = useLoadTour(guide, 'v-port-tap', bought, {
    supplies: tx('每点一下，就买一份装上船。', 'Each tap buys one and loads it.'),
    aboard: tx('刚买的点一下就退；带来的货点一下就卖掉。虚线空格是还能装的货舱。', 'Tap something just bought to return it; tap goods you brought to sell. Dashed boxes are free space.'),
  });
  const port = PORTS[game.at];
  const p = plan(game);
  const held = GOOD_IDS.filter((k) => game.cargo[k]);
  const step = (what: 'sell' | 'buy' | 'repair' | 'refit', d: number, good?: GoodId) => onChange(adjust(game, what, d, good));
  const can = (what: 'sell' | 'buy' | 'repair' | 'refit', d: number, good?: GoodId) => adjust(game, what, d, good) !== game;
  /** How many more steps in this direction the stock, purse and hold allow. */
  const room = (what: 'sell' | 'buy' | 'repair', d: 1 | -1, good?: GoodId) => {
    let g = game;
    for (let i = 0; ; i++) {
      const next = adjust(g, what, d, good);
      if (next === g) return i;
      g = next;
    }
  };
  // A tap on a unit aboard gives back one just bought, or else sells one.
  const take = (k: GoodId) => step(game.buy[k] ? 'buy' : 'sell', game.buy[k] ? -1 : 1, k);
  const aboard = GOOD_IDS.filter((k) => p.cargo[k]).map((k) => {
    const fresh = game.buy[k] ?? 0;
    const free = fresh ? can('buy', -1, k) : sellPrice(game, k, game.sell[k] ?? 0) > 0 && can('sell', 1, k);
    return { id: k, emoji: GOODS[k].emoji, n: p.cargo[k]!, fresh, act: tx(`${fresh ? '退掉' : '卖掉'}一份${GOODS[k].name}`, `${fresh ? 'Return' : 'Sell'} one ${GOODS[k].name}`), free };
  });
  const out = restFor(game);
  const sellAll = () => {
    let g = game;
    for (const k of held) for (let i = g.sell[k] ?? 0; i < (game.cargo[k] ?? 0); i++) g = adjust(g, 'sell', 1, k);
    onChange(g);
  };
  return (
    <div className="xs-page">
      {guide.node}
      {tour.scrim}
      <h2>
        <GoodName emoji={portEmoji(game.at, game.trip)} name={port.name} open={about} onToggle={() => setAbout((v) => !v)} />
      </h2>
      {about && (
        <div className="xs-good">
          <span className="xs-small xs-muted">{port.note}</span>
          <GoodStory story={portStory(game.at, game.trip)} heads={PORT_HEADS} />
        </div>
      )}
      <Arrival game={game} />
      <EraBox game={game} />
      {out.length > 0 && (
        <div className="xs-note xs-small">{tx(<>
          <b>{out.map((c) => CREW[c].name).join('、')}</b>这趟不能上岗。可以先不买卖，点「选下一站」休整一趟。
        </>, <><b>{out.map((c) => CREW[c].name).join(', ')}</b> can’t take a post this trip. You could skip trading: tap “Choose next port” and rest a trip.</>)}</div>
      )}
      <Hold
        kind="ship"
        room={
          <>{tx(<>
            货舱 <b className={p.used > p.cap ? 'xs-bad' : ''}>{p.used}</b>/{p.cap}
          </>, <>Hold <b className={p.used > p.cap ? 'xs-bad' : ''}>{p.used}</b>/{p.cap}</>)}</>
        }
        money={
          <>{tx(<>
            杜卡特 <b>{p.money}</b>
          </>, <>Ducats <b>{p.money}</b></>)}</>
        }
        cap={p.cap}
        goods={aboard}
        hint={!aboard.length ? tx('点下面的货源，买了装船', 'Tap goods below to buy and load') : [held.length > 0 && tx('点船上或下面的货，就卖掉一份', 'Tap goods on the ship or below to sell one'), bought && tx('亮框是刚买的，点了就退', 'Bright boxes are new; tap to return')].filter(Boolean).join(tx('；', '; '))}
        tip={tour.aboard}
        onTake={(k) => take(k as GoodId)}
      />

      {held.length > 0 && (
        <>
          <div className="xv-head">
            <h3>{tx('卖货', 'Sell')}</h3>
            <button type="button" className="xs-btn xs-btn--small" onClick={sellAll}>{tx('全部卖掉', 'Sell all')}</button>
          </div>
          <div className="xs-goods">
            {held.map((k) => {
              const n = game.sell[k] ?? 0;
              const have = game.cargo[k] ?? 0;
              const price = sellPrice(game, k, n);
              return (
                <GoodTile
                  key={k}
                  emoji={GOODS[k].emoji}
                  name={GOODS[k].name}
                  open={story === k}
                  onToggle={() => setStory(story === k ? null : k)}
                  gone={n >= have}
                  tap={{ act: tx(`卖掉一份${GOODS[k].name}，还有 ${have - n}`, `Sell one ${GOODS[k].name}, ${have - n} left`), free: price > 0 && can('sell', 1, k), onTap: () => step('sell', 1, k) }}
                  chips={!onSale(game).includes(k) && <RiskyChip good={k} />}
                  price={
                    <>
                      <div>{!price ? <span className="xs-muted">{tx('这里不收', 'Not bought here')}</span> : n < have ? <>{tx(<>这里 <b className="xs-ok">{price}</b> · 船上 {have - n}</>, <>Here <b className="xs-ok">{price}</b> · aboard {have - n}</>)}</> : <span className="xs-muted">{tx('全卖了', 'All sold')}</span>}</div>
                      {n < have && <Best game={game} good={k} />}
                    </>
                  }
                  more={<More game={game} good={k} n={have - n} />}
                >
                  {n > 0 && <Units moved emoji={GOODS[k].emoji} name={tx(`卖得 ${sellTotal(game, k, n)} · 卖掉`, `Get ${sellTotal(game, k, n)} · sell`)} n={n} act={tx(`留下一份${GOODS[k].name}`, `Keep one ${GOODS[k].name}`)} free={room('sell', -1, k)} onMove={() => step('sell', -1, k)} />}
                </GoodTile>
              );
            })}
          </div>
        </>
      )}

      <h3>{tx('买货', 'Buy')}</h3>
      {game.trip <= 2 && <p className="xs-small xs-muted">{tx('绿字是下一站能卖的最高价，括号里是哪个港口。去哪站，买完再选。', 'Green is the best price at the next stop, with the port in brackets. Buy first, choose where to go after.')}</p>}
      {tour.supplies}
      <div className={`xs-goods${aboard.length ? '' : ' xs-goods--call'}${tour.step === 1 ? ' xs-lit' : ''}`}>
        {onSale(game).map((k) => {
          const n = game.buy[k] ?? 0;
          const free = room('buy', 1, k);
          return (
            <GoodTile
              key={k}
              emoji={GOODS[k].emoji}
              name={GOODS[k].name}
              open={story === k}
              onToggle={() => setStory(story === k ? null : k)}
              chips={
                (GOODS[k].rare || GOODS[k].risky) && (
                  <>
                    {GOODS[k].rare && <span className="xs-chip xs-chip--lux">{tx('珍稀', 'Rare')}</span>}
                    <RiskyChip good={k} />
                  </>
                )
              }
              price={
                <>
                  <div>{tx(<>
                    买 <b>{buyPrice(game, k)}</b>
                    {game.deal?.good === k && <span className="xs-ok"> 这次特价</span>}
                  </>, <>Buy <b>{buyPrice(game, k)}</b>
                    {game.deal?.good === k && <span className="xs-ok"> special price</span>}</>)}</div>
                  <Best game={game} good={k} />
                </>
              }
              more={<More game={game} good={k} n={p.cargo[k] ?? 0} />}
            >
              <Units emoji={GOODS[k].emoji} name={tx("货源", 'Goods for sale')} n={maxBuy(game, k) - n} act={tx(`买一份${GOODS[k].name}`, `Buy one ${GOODS[k].name}`)} free={free} empty={n >= maxBuy(game, k) ? tx('买完了', 'Sold out') : p.used >= p.cap ? tx('货舱满了', 'Hold is full') : tx('钱不够', 'Not enough money')} onMove={() => step('buy', 1, k)} />
            </GoodTile>
          );
        })}
      </div>

      {game.damage > 0 && (
        <div className="xs-good">
          <div className="xs-good__text">
            <div className="xs-good__name">{tx(<>
              修船 <span className="xs-muted">破损 {game.damage} 处</span>
            </>, <>Repairs <span className="xs-muted">{game.damage} damaged</span></>)}</div>
            <div className="xs-small">{tx(<>每处占 1 份货舱，修一处 {REPAIR_COST}。坎迪亚免费修。</>, <>Each takes 1 space in the hold; {REPAIR_COST} to repair one. Free in Candia.</>)}</div>
          </div>
          <Units emoji="🔨" name={tx("破损", 'damage')} n={game.damage - game.repair} act={tx("修一处", 'Repair one')} free={room('repair', 1)} empty={tx("都修好", 'Repair all')} onMove={() => step('repair', 1)} />
          {game.repair > 0 && <Units moved emoji="🔨" name={tx("修好", 'repaired')} n={game.repair} act={tx("少修一处", 'Repair one less')} free={room('repair', -1)} onMove={() => step('repair', -1)} />}
          {game.repair < game.damage && !can('repair', 1) && <div className="xs-small xs-muted">{tx('钱不够', 'Not enough money')}</div>}
        </div>
      )}
      {job && (
        <>
          <h3>{tx('船厂', 'Shipyard')}</h3>
          <div className="xs-good">
            <div className="xs-good__text">
              <div className="xs-good__name">
                <GoodName name={job.name} open={yard} onToggle={() => setYard((v) => !v)} /> <span className="xs-muted xs-nowrap">{tx(<>花 {job.cost}</>, <>Cost {job.cost}</>)}</span>
              </div>
              <div className="xs-small">{tx(<>
                货舱 +{REFIT_ROOM}，普通货多买 1 份，一直有效。
                {(game.hold ?? 0) + 1 >= DEEP_HOLD && ` 装到 ${DEEP_LOAD} 份以上，进${PORT_IDS.filter((x) => SHOALS[x]).map((x) => PORTS[x].name).join('、')}要多过一关吃水。`}
                {game.refit && !can('refit', -1) && ' 要取消，先少买一点。'}
              </>, <>Hold +{REFIT_ROOM}, and 1 more of each ordinary good to buy, for good.
                {(game.hold ?? 0) + 1 >= DEEP_HOLD && ` With ${DEEP_LOAD} or more aboard, ${PORT_IDS.filter((x) => SHOALS[x]).map((x) => PORTS[x].name).join(', ')} add a shallow-water check.`}
                {game.refit && !can('refit', -1) && ' To cancel, buy less first.'}</>)}</div>
            </div>
            <button
              type="button"
              className={game.refit ? 'xs-btn xs-btn--small xs-btn--on' : 'xs-btn xs-btn--small'}
              aria-pressed={!!game.refit}
              disabled={!can('refit', game.refit ? -1 : 1)}
              onClick={() => step('refit', game.refit ? -1 : 1)}
            >
              {game.refit ? tx('取消改装', 'Cancel refit') : can('refit', 1) ? tx('改装', 'Refit') : tx('钱不够', 'Not enough money')}
            </button>
            {yard && <GoodStory story={job} heads={[tx('怎么改', 'What changes'), tx('当时是什么样', 'How it was then')]} />}
          </div>
        </>
      )}
      {canBorrow(game) && (
        <button type="button" className="xs-btn" onClick={() => onChange(borrow(game))}>{tx(<>
          向行会借 {LOAN}，结局时还 {LOAN_BACK}
        </>, <>Borrow {LOAN} from the guild, pay back {LOAN_BACK} at the end</>)}</button>
      )}

      <div className="xs-pair">
        <button type="button" className="xs-btn" aria-expanded={extra === 'crew'} onClick={() => setExtra(extra === 'crew' ? null : 'crew')}>{tx(<>
          船员 {extra === 'crew' ? '▴' : '▾'}
        </>, <>Crew {extra === 'crew' ? '▴' : '▾'}</>)}</button>
        <button type="button" className="xs-btn" aria-expanded={extra === 'log'} onClick={() => setExtra(extra === 'log' ? null : 'log')}>{tx(<>
          日志 {extra === 'log' ? '▴' : '▾'}
        </>, <>Log {extra === 'log' ? '▴' : '▾'}</>)}</button>
        <button type="button" className="xs-btn" onClick={() => guide.show('v-port-tap')}>{tx('怎么买卖？', 'How do I trade?')}</button>
      </div>
      {extra === 'crew' && <CrewList game={game} />}
      {extra === 'log' && <VoyageLog log={game.log} />}

      <div className="xs-sticky">
        <button type="button" className="xs-btn xs-btn--primary" disabled={!planOk(game)} onClick={onNext}>
          {p.used > p.cap ? tx('超载了，卖掉一些或修船', 'Overloaded: sell some or repair') : tx('选下一站', 'Choose next port')}
        </button>
      </div>
    </div>
  );
}

function CrewList({ game }: { game: Game }) {
  return (
    <div className="xs-list">
      {game.team.map((c) => (
        <div key={c} className="xv-bio">
          <Face id={c} badge={game.weak.includes(c) ? tx('伤', 'Hurt') : undefined} />
          <span>
            <b>{CREW[c].name}</b> <span className="xs-muted xs-small">{CREW[c].role}</span>
            <StatLine stats={game.stats[c]} weak={game.weak.includes(c)} base={CREW[c].stats} />
            {POSTS.filter((x) => game.exp[c]?.[x.id]).map((x) => {
              const n = game.exp[c]![x.id]!;
              const { bonus, next } = skill(n);
              return (
                <span key={x.id} className="xs-small xs-ok xv-skill">{tx(<>
                  {x.name}干过 {n} 趟{bonus > 0 && `，${STAT_NAME[x.stat]} +${bonus}`}
                  {next && `，满 ${next} 趟${bonus ? '再' : STAT_NAME[x.stat]} +1`}
                </>, <>{x.name}: {n} trips{bonus > 0 && `, ${STAT_NAME[x.stat]} +${bonus}`}
                  {next && `; at ${next} trips ${bonus ? 'another' : STAT_NAME[x.stat]} +1`}</>)}</span>
              );
            })}
            <Home id={c} />
            <span className="xs-small">{CREW[c].bio}</span>
          </span>
        </div>
      ))}
    </div>
  );
}

/** What the whole hold would fetch at a port: units times the first-unit price. */
const worthRows = (game: Game, port: PortId, cargo: Cargo) => GOOD_IDS.filter((k) => cargo[k]).map((k) => ({ k, n: cargo[k]!, q: quote(game, port, k) }));

function WorthSum({ game, port, cargo }: { game: Game; port: PortId; cargo: Cargo }) {
  const rows = worthRows(game, port, cargo);
  if (!rows.length) return <span className="xs-small">{tx('舱里没有货', 'The hold is empty')}</span>;
  const refused = rows.filter((r) => r.q === null).map((r) => GOODS[r.k].name);
  return (
    <span className="xv-worth__row xv-worth__sum">
      <span>{tx(<>
        整船约卖{refused.length > 0 && <span className="xs-bad xs-small"> 不收{refused.join('、')}</span>}
      </>, <>Cargo sells for about{refused.length > 0 && <span className="xs-bad xs-small"> won’t buy {refused.join(', ')}</span>}</>)}</span>
      <b>{rows.reduce((a, { n, q }) => a + (q ?? 0) * n, 0)}</b>
    </span>
  );
}

function WorthList({ game, port, cargo }: { game: Game; port: PortId; cargo: Cargo }) {
  return (
    <div className="xv-worth">
      {worthRows(game, port, cargo).map(({ k, n, q }) => (
        <span key={k} className="xv-worth__row">
          <span>
            {GOODS[k].emoji} {GOODS[k].name} {q === null ? tx(`${n} 份`, `×${n}`) : `${q} × ${n}`}
          </span>
          <span>{q === null ? tx('不收', 'no buyer') : q * n}</span>
        </span>
      ))}
    </div>
  );
}

export function Choose({ game, storage, onBack, onPick, onRest }: { game: Game; storage: AppStorage; onBack: () => void; onPick: (p: PortId) => void; onRest: () => void }) {
  const { cargo, used } = plan(game);
  const guide = useGuides(storage, chooseGuides({ rest: canRest(game) && game.weak.length > 0, news: game.trip >= NEWS_FROM, rough: openPorts(game).some((p) => roughAt(game, p)), surge: !!game.surge?.length, tunis: game.at !== 'T' && openPorts(game).includes('T') }));
  const out = canRest(game) ? restFor(game) : [];
  const others = PORT_IDS.filter((p) => p !== game.at);
  const [about, setAbout] = useState<PortId | null>(null);
  return (
    <div className="xs-page">
      {guide.node}
      <button type="button" className="xs-btn xs-back" onClick={onBack}>{tx('← 返回买卖', '← Back to trading')}</button>
      <h2>{tx(<>
        从{PORTS[game.at].name}去哪里 <span className="xs-muted">第 {game.trip} 趟</span>
      </>, <>From {PORTS[game.at].name} to where? <span className="xs-muted">Trip {game.trip}</span></>)}</h2>
      <div className="xv-map">
        <SeaMap still trip={game.trip} here={game.at} lanes={openPorts(game).map((p) => [game.at, p])} closed={others.filter((p) => closedReason(game, p))} />
      </div>
      {out.length > 0 && (
        <div className="xs-note xv-advice">
          <span>{tx(<>
            <b>{out.map((c) => CREW[c].name).join('、')}</b>这趟不能上岗。建议休整一趟，让他们恢复。
          </>, <><b>{out.map((c) => CREW[c].name).join(', ')}</b> can’t take a post this trip. Better rest a trip and let them recover.</>)}</span>
          <button type="button" className="xs-btn xs-btn--small" onClick={onRest}>{tx('休整一趟', 'Rest a trip')}</button>
        </div>
      )}
      <p className="xs-small xs-muted">{tx(<>估价是份数乘单价，没算多卖跌价和路上丢货。{game.trip >= NEWS_FROM && '近况的影响已经算进估价。'}</>, <>Estimates are amount times price, without falling prices or losses at sea.{game.trip >= NEWS_FROM && ' Current news is included.'}</>)}</p>
      {riskyIn(cargo).length > 0 && (
        <div className="xs-note">
          <b>{tx('舱里有险货，去哪里都一样：', 'Risky goods aboard, the same wherever you go:')}</b>
          {riskyIn(cargo).map((k) => (
            <RiskyLine key={k} good={k} n={cargo[k]!} named />
          ))}
        </div>
      )}
      <div className="xs-list">
        {others.map((p) => {
          const why = closedReason(game, p);
          const r = ROUTES[routeKey(game.at, p)];
          const n = voyageCards(game, p).length;
          const danger = roughAt(game, p);
          const drift = why ? undefined : game.drift?.[p];
          return (
            <div key={p} className={why ? 'xv-stop xv-stop--closed' : 'xv-stop'}>
              <button type="button" className="xs-opt xv-dest" disabled={!!why} onClick={() => onPick(p)}>
                <span className="xv-dest__head">
                  <b>
                    <span aria-hidden>{portEmoji(p, game.trip)}</span> {PORTS[p].name}
                  </b>
                  <span className="xs-small xs-muted">{why ?? tx(`${r.length} · ${n} 道风险`, `${r.length} · ${n} risks`)}</span>
                </span>
                {!why && (
                  <>
                    {danger && (
                      <span className="xv-rough">
                        <span>
                          <b>{tx('险路', 'Hard route')}</b> {danger.why}
                        </span>
                        <HardList kinds={roughKinds(game, p)} />
                        <span className="xs-ok">{tx(<>到那里所有卖价 +{pct(roughPay(game, p))}</>, <>All sale prices there +{pct(roughPay(game, p))}</>)}</span>
                      </span>
                    )}
                    {surges(game, p) && (
                      <span className="xv-roughline xs-small">
                        <span>
                          <SurgeTag /> {tx('这趟路上每种风险都更难', 'Every risk on the way is harder this trip')}
                        </span>
                        {!danger && !(drift && drift.level > 0) && <span className="xs-ok">{tx(<>到那里所有卖价 +{pct(roughPay(game, p))}</>, <>All sale prices there +{pct(roughPay(game, p))}</>)}</span>}
                      </span>
                    )}
                    {drift && (
                      <span className="xv-roughline xs-small">
                        <span>
                          <b>{tx('这趟', 'This trip')}</b> {drift.why}
                        </span>
                        <HardList kinds={{ [drift.kind]: drift.level }} />
                        {drift.level > 0 && !danger && <span className="xs-ok">{tx(<>到那里所有卖价 +{pct(roughPay(game, p))}</>, <>All sale prices there +{pct(roughPay(game, p))}</>)}</span>}
                      </span>
                    )}
                    {hasKin(game, p) && <span className="xs-small xs-ok">{tx(<>索菲亚在这里有熟人，所有卖价 +{Math.round(KIN_PAY * 100)}%</>, <>Sofia has friends here: all sale prices +{Math.round(KIN_PAY * 100)}%</>)}</span>}
                    {isBusy(game, p) && <span className="xv-dest__warn">{tx(<>困难较多（{n} 件）</>, <>More trouble ({n} events)</>)}</span>}
                    <span className="xv-dest__risks">{tx(<>
                      多见
                      {mainRisks(game.trip, game.at, p).map((k) => (
                        <KindChip key={k} kind={k} />
                      ))}
                    </>, <>Common{' '}
                      {mainRisks(game.trip, game.at, p).map((k) => (
                        <KindChip key={k} kind={k} />
                      ))}</>)}</span>
                    {newsAt(game, p) ? <NewsBox news={newsAt(game, p)!} hard={hardness(game, p)[newsAt(game, p)!.risk!]} /> : game.trip >= NEWS_FROM && <span className="xs-small xs-muted">{tx('近来没什么大事', 'No big news lately')}</span>}
                    {SHOALS[p] && sitsDeep(game) && (
                      <span className={used >= DEEP_LOAD ? 'xs-small xs-bad' : 'xs-small xs-muted'}>{tx(<>
                        {used >= DEEP_LOAD ? `船装了 ${used} 份，吃水太深，进港多一关` : `这里水浅，装满 ${DEEP_LOAD} 份进港要多过一关`}，看{SHOALS[p].stats.map((s) => STAT_NAME[s]).join('和')}
                      </>, <>{used >= DEEP_LOAD ? `With ${used} aboard the ship lies too deep: one more check on arrival` : `Shallow water: with ${DEEP_LOAD} or more aboard, one more check on arrival`}, using {SHOALS[p].stats.map((s) => STAT_NAME[s]).join(' and ')}</>)}</span>
                    )}
                    {p === 'C' && (game.damage > 0 || game.weak.length > 0) && <span className="xs-small xs-ok">{tx('靠岸免费修船，伤病全好', 'Free repairs on arrival, everyone healed')}</span>}
                    <span className="xs-small xs-muted">{tx(<>
                      那里能买：{PORTS[p].goods.map((k) => `${GOODS[k].emoji} ${GOODS[k].name}`).join('、')}
                    </>, <>You can buy: {PORTS[p].goods.map((k) => `${GOODS[k].emoji} ${GOODS[k].name}`).join(', ')}</>)}</span>
                    <WorthSum game={game} port={p} cargo={cargo} />
                  </>
                )}
              </button>
              <button type="button" className="xv-stop__more" aria-expanded={about === p} aria-label={tx(`${PORTS[p].name}详情`, `About ${PORTS[p].name}`)} onClick={() => setAbout(about === p ? null : p)}>
                {about === p ? tx('收起 ▴', 'Close ▴') : why ? tx('介绍 ▾', 'About ▾') : tx('各货价钱、介绍 ▾', 'Prices and more ▾')}
              </button>
              {about === p && (
                <div className="xv-stop__body">
                  {!why && <WorthList game={game} port={p} cargo={cargo} />}
                  <span className="xs-small xs-muted">{PORTS[p].note}</span>
                  <GoodStory story={portStory(p, game.trip)} heads={PORT_HEADS} />
                </div>
              )}
            </div>
          );
        })}
        {canRest(game) && (
          <div className="xv-stop xv-stop--rest">
            <button type="button" className="xs-opt xv-dest" onClick={onRest}>
              <span className="xv-dest__head">
                <b>{tx(<>
                  <span aria-hidden>⚓</span> 在{PORTS[game.at].name}休整一趟
                </>, <><span aria-hidden>⚓</span> Rest a trip in {PORTS[game.at].name}</>)}</b>
                <span className="xs-small xs-muted">{tx('不出海', 'Stay in port')}</span>
              </span>
              <span className={game.weak.length ? 'xs-small xs-ok' : 'xs-small xs-muted'}>{tx(<>
                {game.weak.length ? `${game.weak.map((c) => CREW[c].name).join('、')}能养好，` : ''}人人歇足，下趟谁都能上岗
              </>, <>{game.weak.length ? `${game.weak.map((c) => CREW[c].name).join(', ')} will recover; everyone` : 'Everyone'} rests, and all can take posts next trip</>)}</span>
              <span className="xs-small xs-muted">{tx('这一趟不买卖，用掉一趟', 'No trading this time; uses up one trip')}</span>
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
