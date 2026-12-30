import { useEffect, useRef, useState, type ReactNode } from 'react';
import { tx } from '../../../shared/i18n';
import type { AppStorage } from '../../../shared/storage';
import { useGuides } from '../guides';
import { PortraitArt } from '../Portrait';
import { useIdleHint } from '../useIdleHint';
import {
  ERAS, HARVEST, MANAGERS, MARKET_IDS, MARKETS, POINTS, SEASON_ICON, SEASON_NAME, SEASONS, SHORT, TEAS, TEA_IDS,
  type ManagerId, type MarketId, type TeaId,
} from './data';
import {
  autoSplit, buy, canBuy, capacity, closed, costOf, dearness, divert, eraOf, incomeOf, inTime, left, losing, moving, offered, onSale, openRoad, post, postedAt, run, seasonOf, secondOf, shortOf, size, spare, team, townOf, travelling, waiting, workingAt, worst,
  type Game, type Load, type Report,
} from './engine';
import { RoadMap, type Walk } from './RoadMap';
import { teaGuides } from './guides';

const RUN_MS = 2600;
/** Right after a season ends a second tap of a double tap must not start the next one. */
const CALM_MS = 600;
const COLORS: Record<ManagerId, string> = { cheng: '#bcd8e2', guo: '#e6cfa6', weng: '#c5e0cc', bater: '#e8bfae', duan: '#c9cfe6' };

/** Five in a row leave no room for a full name in English. */
const shortName = (m: ManagerId, crew: number) => (crew > 4 ? MANAGERS[m].name.split(' ')[0] : MANAGERS[m].name);

function Face({ id, size: s = 40 }: { id: ManagerId; size?: number }) {
  return (
    <span className="xs-face" style={{ width: s, height: s, background: COLORS[id] }} aria-hidden>
      <PortraitArt who={id} />
    </span>
  );
}

/** Tea as icons; beyond a handful, as a number. */
function Pile({ load }: { load: Load }) {
  const kinds = TEA_IDS.filter((t) => load[t]);
  if (!kinds.length) return <span className="xs-muted">{tx('没茶', 'no tea')}</span>;
  return (
    <>
      {kinds.map((t) => (
        <span key={t} className="xt-pile">
          {TEAS[t].emoji}
          <b>{load[t]}</b>
        </span>
      ))}
    </>
  );
}

type About = { point: number } | { manager: ManagerId } | { era: true };

/** The whole level on one screen: the map with a card at every point, the managers, and the tea to buy. */
export function Board({ game, storage, onChange, onShow }: { game: Game; storage: AppStorage; onChange: (g: Game) => void; onShow: (v: boolean) => void }) {
  const [sel, setSel] = useState<ManagerId | null>(null);
  const [about, setAbout] = useState<About | null>(null);
  // The season that is under way: the board as it was when it set off, and how far it has come (0 to 1).
  const [play, setPlay] = useState<{ before: Game; t: number } | null>(null);
  const ended = useRef(0);
  // Managers seen walking to the post they were just given.
  const [walks, setWalks] = useState<Walk[]>([]);
  const walkId = useRef(0);
  const g = play?.before ?? game;
  const era = eraOf(g.season);
  const news = !play && era.from > g.era;
  const crew = team(g.season);
  const idle = crew.filter((m) => g.posts[m] === undefined);
  const jam = worst(g);
  const teas = TEA_IDS.filter((t) => onSale(g, t));
  const late = HARVEST.wuyi[seasonOf(g.season)] > 0 && !inTime(g.season) && !teas.length;
  const joined = crew.find((m) => g.season > 1 && MANAGERS[m].from === g.season);
  const last = game.reports[game.reports.length - 1];

  // Tea from a road that is not open yet is no news.
  const known = (t?: TeaId) => (t && (t === 'wuyi' || g.open.includes(TEAS[t].from)) ? t : undefined);
  const dry = known(shortOf(g.seed, g.season));
  const short = dry && teas.includes(dry) ? undefined : dry;
  const soon = known(shortOf(g.seed, g.season + 1));
  const rumour = ERAS.find((e) => e.from === g.season + 1)?.rumour ?? (soon && SHORT[soon].next);

  const guide = useGuides(storage, play ? [] : teaGuides({ news, trouble: g.troubles.length > 0, joined, short: !!short, cost: g.season === 2, road: offered(g).length > 0, port: offered(g).includes(5), urga: offered(g).includes(4), fork: [0, 2].some((i) => secondOf(g, i) !== undefined), far: crew.some((m) => travelling(g, m)), late }));
  const bought = size(g.buy);
  // The first time: buy tea, pick a person, send them to a point, set off.
  const step = guide.tour !== 't-start' ? 0 : !bought && canBuy(g, 'wuyi') ? 1 : idle.length === crew.length ? (sel ? 3 : 2) : 4;
  useIdleHint(g.season <= 2 && !about && !step);
  const tip = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (step) tip.current?.scrollIntoView({ block: 'center' });
  }, [step]);

  const finish = () => {
    ended.current = Date.now();
    setPlay(null);
    onShow(false);
  };
  const running = !!play;
  useEffect(() => {
    if (!running) return;
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let start = 0;
    let frame = requestAnimationFrame(function tick(now) {
      start ||= now;
      const t = still ? 1 : (now - start) / RUN_MS;
      if (t >= 1) return finish();
      setPlay((p) => p && { ...p, t });
      frame = requestAnimationFrame(tick);
    });
    return () => cancelAnimationFrame(frame);
    // One run of the clock per season; `finish` only uses setters.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [running]);

  /** Takes a change of the game, and shows whoever changed posts on the road between them. */
  const change = (next: Game) => {
    const moved = crew.filter((m) => g.posts[m] !== undefined && next.posts[m] !== undefined && next.posts[m] !== g.posts[m]);
    if (moved.length && !window.matchMedia('(prefers-reduced-motion: reduce)').matches)
      setWalks((all) => [
        ...all.filter((k) => !moved.includes(k.who)),
        ...moved.map((who) => ({ id: ++walkId.current, who, from: g.posts[who]!, to: next.posts[who]! })),
      ]);
    onChange(next);
  };
  const go = () => {
    if (Date.now() - ended.current < CALM_MS) return;
    setSel(null);
    setWalks([]);
    setPlay({ before: g, t: 0 });
    onShow(true);
    onChange(run(g));
  };
  const tapPoint = (i: number) => {
    if (play) return;
    if (!sel || !g.open.includes(i)) return setAbout({ point: i });
    change(post(g, sel, i));
    setSel(null);
  };
  const lit = (on: boolean, cls: string) => (on ? `${cls} xs-lit xt-lit` : cls);
  const tipBox = (text: ReactNode, end = false) => (
    <div ref={tip} className="xs-tip" role="status">
      <span>{text}</span>
      <span className="xs-tip__row">
        {end ? (
          <button type="button" className="xs-btn xs-btn--primary xs-btn--small" onClick={() => guide.finish('t-start')}>{tx('知道了', 'Got it')}</button>
        ) : (
          <>
            <button type="button" className="xs-btn xs-btn--small" onClick={() => guide.finish('t-start')}>{tx('跳过', 'Skip')}</button>
            <button type="button" className="xs-btn xs-btn--small" onClick={() => guide.finish('t-start', true)}>{tx('不再显示任何教程', 'Never show tips again')}</button>
          </>
        )}
      </span>
    </div>
  );

  return (
    <div className="xs-page xt-board">
      {!news && guide.node}
      {news && (
        <Sheet
          title={`${era.icon} ${era.title}`}
          onClose={() => onChange({ ...game, era: era.from })}
          history={era.history}
        >
          {era.body}
        </Sheet>
      )}
      {about && <AboutSheet about={about} game={g} onChange={change} onClose={() => setAbout(null)} />}
      {step > 0 && <div className="xs-scrim" aria-hidden />}

      <div className="xt-top">
        <b>{tx(`第 ${g.season}/${SEASONS} 季`, `Season ${g.season}/${SEASONS}`)} {SEASON_ICON[seasonOf(g.season)]}{SEASON_NAME[seasonOf(g.season)]}</b>
        <b className="xt-money">{tx(`${spare(g)} 两`, `${spare(g)} taels`)}</b>
      </div>
      <button type="button" className={rumour ? 'xt-era xt-era--rumour' : 'xt-era'} onClick={() => setAbout({ era: true })}>
        <span>{rumour ? `👂 ${rumour}` : `${era.icon} ${era.line}`}</span>
        <i aria-hidden>▾</i>
      </button>

      {step === 3 && tipBox(tx(<><b>③ 派到一个地方</b>，绿字是派去后能运多少。茶在哪里，先顾哪里。</>, <><b>③ Pick a point.</b> Green shows what it could then send. Look after the tea first.</>))}
      <div className={lit(step === 3, 'xt-road')}>
        <RoadMap game={g} t={play?.t ?? null} walks={walks} face={(m) => <Face id={m} size={34} />} onArrive={(id) => setWalks((all) => all.filter((k) => k.id !== id))}
          card={(i) => <PointCard game={g} at={i} sel={sel} jam={jam === i} t={play?.t ?? null} coming={walks.some((k) => k.to === i)} onTap={() => tapPoint(i)} />} />
        {sel && (
          <div className="xt-hint">
            <span>{tx(`点一处，派${MANAGERS[sel].name}去`, `Tap a point to send ${MANAGERS[sel].name}`)}</span>
            <button type="button" className="xs-btn xs-btn--small" onClick={() => setAbout({ manager: sel })}>{tx('介绍', 'About')}</button>
          </div>
        )}
      </div>
      {step === 4 && tipBox(tx(<><b>④ 另一位也派上</b>，然后点「开运」。茶每季走到下一个地方。</>, <><b>④ Post the other one too</b>, then set off. Each season tea moves to the next point.</>), true)}

      {step === 2 && tipBox(tx(<><b>② 点一位掌柜</b>，图标是他拿手的路。</>, <><b>② Tap a manager.</b> The icon shows the roads they are good at.</>))}
      <div className={lit(step === 2, 'xt-crew')} role="group" aria-label={tx('掌柜', 'Managers')}>
        {crew.map((m) => (
          <button
            key={m}
            type="button"
            className={`xt-hand${sel === m ? ' xt-hand--on' : ''}${g.posts[m] === undefined ? ' xt-hand--idle xs-next' : ''}`}
            aria-pressed={sel === m}
            disabled={!!play}
            onClick={() => setSel(sel === m ? null : m)}
          >
            <Face id={m} size={crew.length > 2 ? 26 : 34} />
            <span className="xt-hand__name">{shortName(m, crew.length)}</span>
            <span className="xt-hand__skill">{MANAGERS[m].skills.map((s) => <span key={s}>{s}</span>)}</span>
          </button>
        ))}
      </div>
      <div className="xt-last"><Last report={last} /></div>

      {step === 1 && tipBox(tx(<><b>① 点茶买进</b>，它从武夷山出发，三季后卖掉。</>, <><b>① Tap the tea to buy.</b> It leaves from Wuyi and is sold three seasons later.</>))}
      <div className={lit(step === 1, teas.length > 1 ? 'xt-buy xt-buy--two' : 'xt-buy')}>
        {short && !late && <p className="xs-small xs-bad xt-none">{SHORT[short].now}{teas.length || g.open.includes(TEAS.hu.from) ? '' : tx('可以开安化的路。', ' You could open the road to Anhua.')}</p>}
        {teas.length ? (
          teas.map((t) => (
            <div key={t} className="xt-tea">
              <button type="button" className="xt-tea__add xs-next" disabled={!!play || !canBuy(g, t)} onClick={() => onChange(buy(g, t, 1))}>
                <span>{TEAS[t].emoji} {teas.length > 1 ? tx(TEAS[t].name, POINTS[TEAS[t].from].name) : tx(`买${TEAS[t].name}`, `Buy ${TEAS[t].name}`)}</span>
                <span className="xs-small xs-muted"><b className={['xs-ok', 'xt-cost', 'xs-bad'][dearness(g, t) + 1]}>{tx(`${costOf(g, t)} 两${teas.length > 1 ? '' : '一担'}${['，便宜', '', '，贵'][dearness(g, t) + 1]}`, `${costOf(g, t)} ${teas.length > 1 ? 'taels' : 'each'}${[', cheap', '', ', dear'][dearness(g, t) + 1]}`)}</b>{tx(teas.length > 1 ? ` · 可买 ${canBuy(g, t)}` : ` · 还能买 ${canBuy(g, t)}`, ` · ${canBuy(g, t)} more`)}</span>
              </button>
              <button type="button" className="xt-tea__less" disabled={!!play || !g.buy[t]} aria-label={tx(`退一担${TEAS[t].name}`, `Return one ${TEAS[t].name}`)} onClick={() => onChange(buy(g, t, -1))}>
                <b>{g.buy[t]}</b>
                <span className="xs-small">{teas.length > 1 ? tx('退', 'undo') : tx('退一担', 'undo')}</span>
              </button>
            </div>
          ))
        ) : short && !late ? null : (
          <p className="xs-small xs-muted xt-none">{late ? tx('现在买的茶来不及运到了。', 'Tea bought now would arrive too late.') : HARVEST.wuyi[seasonOf(g.season)] ? tx('武夷茶出不来。先开闽江或安化的路。', 'Wuyi tea can’t get out. Open the Min river or the road to Anhua first.') : offered(g).includes(TEAS.hu.from) && inTime(g.season) ? tx('武夷山冬天没茶。开安化的路，这季就能买砖茶。', 'No tea in Wuyi in winter. Open the road to Anhua and buy brick tea this season.') : tx('冬天没有新茶。把路上的茶往北送。', 'No new tea in winter. Move what is on the road.')}</p>
        )}
      </div>

      <div className="xs-sticky">
        {play ? (
          <button type="button" className="xs-btn" onClick={finish}>{tx('正在运… 点一下跳过', 'On the move… tap to skip')}</button>
        ) : (
          <button type="button" className="xs-btn xs-btn--primary xs-next" disabled={step > 0 && step < 4} onClick={() => {
            if (step) guide.finish('t-start');
            go();
          }}>
            {idle.length ? tx(`开运（还有 ${idle.length} 人没派）`, `Set off (${idle.length} not posted)`) : tx('开运', 'Set off')}
          </button>
        )}
      </div>
    </div>
  );
}

/** One point on the map: what waits there, what is wrong, who is in charge. */
function PointCard({ game: g, at, sel, jam, t, coming, onTap }: { game: Game; at: number; sel: ManagerId | null; jam: boolean; t: number | null; coming: boolean; onTap: () => void }) {
  const p = POINTS[at];
  if (!g.open.includes(at))
    return (
      <button type="button" className="xt-card xt-card--new" disabled={t !== null} onClick={onTap}>
        <b>{tx(`开${p.name}的路`, `Open: ${p.name}`)}</b>
        <span>{tx(`${p.open!.cost} 两`, `${p.open!.cost} taels`)}</span>
      </button>
    );
  const shut = closed(g.season, at);
  const who = postedAt(g, at);
  const away = who && travelling(g, who);
  const wait = waiting(g, at);
  const go = moving(g, at);
  const stay = left(g, at);
  const trouble = g.troubles.find((x) => x.at === at);
  const lost = size(losing(g, at));
  // What it would send on with the chosen manager there.
  const plan = sel && t === null && !shut && who !== sel ? post(g, sel, at) : null;
  const far = plan && sel && travelling(plan, sel);
  // A second road out of a town shows what it will take; what stays belongs to the town.
  const second = secondOf(g, at);
  const gone = second === undefined ? go : { wuyi: go.wuyi + moving(g, second).wuyi, hu: go.hu + moving(g, second).hu };
  const shown = p.shares !== undefined ? (t === null ? go : { wuyi: 0, hu: 0 }) : t === null ? wait : { wuyi: wait.wuyi - gone.wuyi, hu: wait.hu - gone.hu };
  const forked = second !== undefined || typeof p.next !== 'number';
  return (
    <button type="button" className={`xt-card${jam && t === null ? ' xt-card--jam' : ''}${shut ? ' xt-card--shut' : ''}${plan ? ' xt-card--open' : ''}`} onClick={onTap}>
      <span className="xt-card__line xt-card__head"><b>{p.name}</b> <Pile load={shown} /></span>
      <span className="xt-card__line">
        {shut ? (
          <b className="xs-bad">{tx('停运', 'Closed')}</b>
        ) : plan ? (
          <b className={far ? 'xs-bad' : 'xs-ok'}>{far ? tx('太远，要赶路', 'Too far') : tx(`${p.icon}派去能运 ${capacity(plan, at)}`, `${p.icon} could send ${capacity(plan, at)}`)}</b>
        ) : (
          <span>{!forked ? tx(`${p.icon}能运 ${capacity(g, at)}`, `${p.icon} sends ${capacity(g, at)}`) : tx(`${p.icon}去${p.to} ${size(go)}/${capacity(g, at)}`, `${p.icon} ${p.to} ${size(go)}/${capacity(g, at)}`)}</span>
        )}
        {t === null && !plan && !shut && stay > 0 && p.shares === undefined && <b className="xt-tag xt-tag--jam">{tx(`堵 ${stay}`, `${stay} stuck`)}</b>}
      </span>
      <span className="xt-card__who">
        {who ? <span className={coming ? 'xt-coming' : undefined}><Face id={who} size={28} /></span> : <span className="xt-card__empty">{tx('没人', 'empty')}</span>}
        {away && <span className="xt-tag">{tx('赶路', 'on way')}</span>}
      </span>
      {trouble && (
        <span className={`xt-card__trouble ${lost ? 'xs-bad' : 'xs-ok'}`}>
          ⚠️{p.troubles[trouble.kind].name} {lost ? tx(`丢 ${lost}`, `−${lost}`) : workingAt(g, at) ? tx('守住', 'safe') : ''}
        </span>
      )}
    </button>
  );
}

/** What last season brought, in one line. */
function Last({ report: r }: { report?: Report }) {
  if (!r) return <span>{tx('先点掌柜，再点地图上一处。', 'Tap a manager, then a point on the map.')}</span>;
  const n = MARKET_IDS.reduce((a, k) => a + size(r.sold[k].load), 0);
  const lost = r.lost.reduce((a, l) => a + size(l), 0);
  return (
    <span role="status">
      {tx('上季：', 'Last season: ')}
      {n ? tx(<>{MARKET_IDS.filter((k) => size(r.sold[k].load)).map((k) => `${MARKETS[k].name}卖 ${size(r.sold[k].load)}`).join('、')} <b className="xs-ok">+{r.income}</b></>, <>sold {MARKET_IDS.filter((k) => size(r.sold[k].load)).map((k) => `${size(r.sold[k].load)} in ${MARKETS[k].name}`).join(', ')} <b className="xs-ok">+{r.income}</b></>) : tx('没茶运到', 'no tea arrived')}
      {lost > 0 && <b className="xs-bad">{tx(` · 丢 ${lost} 担`, ` · ${lost} lost`)}</b>}
      {r.bought > 0 && tx(` · 买茶 −${r.bought}`, ` · tea −${r.bought}`)}
      {tx(` · 工钱 −${r.wages}`, ` · wages −${r.wages}`)}
      {r.relief > 0 && tx(` · 老家凑来 +${r.relief}`, ` · from home +${r.relief}`)}
    </span>
  );
}

function Sheet({ title, children, history, onClose, close }: { title: string; children: ReactNode; history: string; onClose: () => void; close?: string }) {
  return (
    <div className="xs-modal" role="dialog" aria-modal="true" aria-label={title}>
      <div className="xs-modal__box">
        <h3>{title}</h3>
        <div className="xt-sheet">{children}</div>
        <p className="xs-small xs-muted">{history}</p>
        <button type="button" className={close ? 'xs-btn xs-next' : 'xs-btn xs-btn--primary xs-next'} onClick={onClose}>{close ?? tx('知道了', 'Got it')}</button>
      </div>
    </div>
  );
}

/** Two roads out of one town: how many loads of each tea go down each. */
function Fork({ game: g, second, onChange }: { game: Game; second: number; onChange: (g: Game) => void }) {
  const town = townOf(second);
  const all = waiting(g, town);
  const kinds = TEA_IDS.filter((t) => all[t]);
  const sides = [town, second].map((i) => {
    const go = moving(g, i);
    const arrives = { wuyi: go.wuyi - losing(g, i).wuyi, hu: go.hu - losing(g, i).hu };
    const next = POINTS[i].next;
    return { i, go, full: size(go) >= capacity(g, i), pays: typeof next === 'string' ? incomeOf(g, next as MarketId, arrives) : undefined };
  });
  const [a, b] = sides;
  const stay = left(g, town);
  if (!kinds.length) return <p className="xs-small xs-muted">{tx(`${POINTS[town].name}现在没茶可分。`, `No tea in ${POINTS[town].name} to share out now.`)}</p>;
  return (
    <div className="xt-fork" role="group" aria-label={tx('往每边运几担', 'Loads each way')}>
      <div className="xt-fork__row">
        {sides.map((s) => (
          <span key={s.i} className="xt-fork__side">
            <b>{POINTS[s.i].icon} {POINTS[s.i].to}</b>
            <span className="xs-small">{closed(g.season, s.i) ? tx('停运', 'closed') : tx(`运 ${size(s.go)}/${capacity(g, s.i)}`, `${size(s.go)}/${capacity(g, s.i)} loads`)}</span>
            <span className="xs-small xs-ok">{s.pays === undefined ? tx('以后再卖', 'sold later') : tx(`卖 ${s.pays} 两`, `${s.pays} taels`)}</span>
          </span>
        ))}
      </div>
      {kinds.map((t) => (
        <div key={t} className="xt-fork__row xt-fork__row--tea">
          <b>{a.go[t]}</b>
          <button type="button" className="xs-btn" disabled={!b.go[t]} aria-label={tx(`少运一担${TEAS[t].name}去${POINTS[second].to}`, `One ${TEAS[t].name} less to ${POINTS[second].to}`)} onClick={() => onChange(divert(g, second, t, -1))}>◀</button>
          <span>{TEAS[t].emoji} {TEAS[t].name}</span>
          <button type="button" className="xs-btn" disabled={b.full || b.go[t] >= all[t]} aria-label={tx(`多运一担${TEAS[t].name}去${POINTS[second].to}`, `One ${TEAS[t].name} more to ${POINTS[second].to}`)} onClick={() => onChange(divert(g, second, t, 1))}>▶</button>
          <b>{b.go[t]}</b>
        </div>
      ))}
      <div className="xt-fork__foot xs-small">
        <span className={stay ? 'xs-bad' : 'xs-muted'}>{stay ? tx(`留下 ${stay} 担，下季再走`, `${stay} stay until next season`) : tx('这季都能运走', 'All of it leaves this season')}</span>
        {g.split[second] && <button type="button" className="xs-btn xs-btn--small" onClick={() => onChange(autoSplit(g, second))}>{tx('自动分', 'Automatic')}</button>}
      </div>
    </div>
  );
}

function AboutSheet({ about, game: g, onChange, onClose }: { about: About; game: Game; onChange: (g: Game) => void; onClose: () => void }) {
  if ('era' in about) {
    const e = eraOf(g.season);
    return <Sheet title={`${e.icon} ${e.title}`} history={e.history} onClose={onClose}>{e.body || e.line}</Sheet>;
  }
  if ('manager' in about) {
    const m = MANAGERS[about.manager];
    return (
      <Sheet title={m.name} history={m.history} onClose={onClose}>
        <p>{m.bio}</p>
        <ul className="xt-good">{m.good.map((s) => <li key={s}>{s}</li>)}</ul>
        {!m.sells && <p className="xs-small xs-muted">{tx('派到别的地方，多运 1 担。', 'Anywhere else: 1 more load.')}</p>}
      </Sheet>
    );
  }
  const at = about.point;
  const s = POINTS[at];
  const trouble = g.troubles.find((t) => t.at === at);
  const isOpen = g.open.includes(at);
  const tea = TEA_IDS.find((t) => TEAS[t].from === at);
  const short = spare(g) < (s.open?.cost ?? 0);
  const market = typeof s.next === 'string' ? MARKETS[s.next] : undefined;
  const second = secondOf(g, townOf(at));
  return (
    <Sheet title={`${s.icon} ${s.name} → ${s.to}`} history={s.history} onClose={onClose} close={isOpen ? undefined : tx('先不开', 'Not now')}>
      {!isOpen && s.open && (
        <>
          <p><b>{s.open.text}</b></p>
          <button type="button" className="xs-btn xs-btn--primary" disabled={short} onClick={() => {
            onChange(openRoad(g, at));
            onClose();
          }}>
            {short ? tx(`开这条路要 ${s.open.cost} 两，银子不够`, `Opening it takes ${s.open.cost} taels: not enough`) : tx(`开这条路（${s.open.cost} 两）`, `Open this road (${s.open.cost} taels)`)}
          </button>
        </>
      )}
      {trouble && <p className="xs-bad">⚠️ {s.troubles[trouble.kind].name}{tx('：', ': ')}{s.troubles[trouble.kind].text}</p>}
      {isOpen && second !== undefined && <Fork game={g} second={second} onChange={onChange} />}
      {isOpen && !closed(g.season, at) && (
        <div className="xt-send" role="group" aria-label={tx('派谁来', 'Who to send')}>
          {team(g.season).map((m) => {
            const plan = post(g, m, at);
            const here = g.posts[m] === at;
            return (
              <button key={m} type="button" className={here ? 'xt-hand xt-hand--on' : 'xt-hand'} aria-pressed={here} onClick={() => {
                onChange(plan);
                onClose();
              }}>
                <Face id={m} size={34} />
                <span className="xt-hand__name">{shortName(m, team(g.season).length)}</span>
                <span className={travelling(plan, m) ? 'xt-hand__skill xs-bad' : 'xt-hand__skill'}>{travelling(plan, m) ? tx('太远', 'too far') : tx(`能运 ${capacity(plan, at)}`, `sends ${capacity(plan, at)}`)}</span>
              </button>
            );
          })}
        </div>
      )}
      <p>{s.about}</p>
      {market && (
        <details className="xs-about">
          <summary>{tx(`谁在${market.name}买茶`, `Who buys in ${market.name}`)}</summary>
          <p>{market.wants}{tx(`同一季每多卖一担，后面的便宜 ${Math.round(market.drop * 100)}%。`, ` Each further load sold in one season brings ${Math.round(market.drop * 100)}% less.`)}</p>
          <p className="xs-small xs-muted">{market.history}</p>
        </details>
      )}
      {tea && (
        <details className="xs-about">
          <summary>{TEAS[tea].emoji} {TEAS[tea].name}</summary>
          <p>{TEAS[tea].story}</p>
          <p>{tx(`进价每季都变，在 ${TEAS[tea].cost.join(' 到 ')} 两之间。`, `The cost changes every season, between ${TEAS[tea].cost.join(' and ')} taels.`)}</p>
          <p className="xs-small xs-muted">{TEAS[tea].history}</p>
        </details>
      )}
      <p>{tx('没派人时，每季能运几担：', 'Loads sent on a season with nobody posted:')}</p>
      <table className="xt-table xt-table--seasons">
        <tbody>
          <tr>{SEASON_NAME.map((n, i) => <th key={n} className={i === seasonOf(g.season) ? 'xt-table__now' : undefined}>{SEASON_ICON[i]}{n}</th>)}</tr>
          <tr>{s.cap.map((n, i) => <td key={i} className={i === seasonOf(g.season) ? 'xt-table__now' : undefined}>{n}</td>)}</tr>
        </tbody>
      </table>
    </Sheet>
  );
}
