import { useEffect, useRef, useState, type ReactNode } from 'react';
import { tx } from '../../../shared/i18n';
import type { AppStorage } from '../../../shared/storage';
import { useGuides } from '../guides';
import { PortraitArt } from '../Portrait';
import { useIdleHint } from '../useIdleHint';
import {
  DUAN_FROM, ERAS, HARVEST, LAST, MANAGERS, PRICE_DROP, SEASON_ICON, SEASON_NAME, SEASONS, STRETCHES, TEAS, TEA_COST, TEA_IDS,
  type ManagerId, type TeaId,
} from './data';
import {
  buy, canBuy, capacity, closed, eraOf, inTime, losing, moving, onSale, over, post, postedAt, priceOf, run, seasonOf, size, team, travelling, waiting, workingAt, worst,
  type Game, type Load,
} from './engine';
import { teaGuides } from './guides';

const RUN_MS = 1700;
const COLORS: Record<ManagerId, string> = { cheng: '#bcd8e2', guo: '#e6cfa6', bater: '#e8bfae', duan: '#c9cfe6' };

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
  if (!kinds.length) return <span className="xs-muted">{tx('没有茶', 'No tea')}</span>;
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

type About = { stretch: number } | { manager: ManagerId } | { tea: TeaId } | { era: true };

/** The whole level on one screen: the road from south (bottom) to north (top), the managers, and the tea to buy. */
export function Board({ game, storage, onChange, onShow }: { game: Game; storage: AppStorage; onChange: (g: Game) => void; onShow: (v: boolean) => void }) {
  const [sel, setSel] = useState<ManagerId | null>(null);
  const [about, setAbout] = useState<About | null>(null);
  // The season that is under way: the board as it was when it set off.
  const [play, setPlay] = useState<{ before: Game; done: boolean } | null>(null);
  const g = play?.before ?? game;
  const era = eraOf(g.season);
  const news = !play && era.from > g.era;
  const crew = team(g.season);
  const idle = crew.filter((m) => g.posts[m] === undefined);
  const jam = worst(g);
  const late = HARVEST[seasonOf(g.season)] > 0 && !TEA_IDS.some((t) => inTime(g.season, t));
  const teas = TEA_IDS.filter((t) => onSale(g.season, t));

  const guide = useGuides(storage, play ? [] : teaGuides({ news, trouble: g.troubles.length > 0, duan: g.season === DUAN_FROM, far: crew.some((m) => travelling(g, m)), late }));
  const bought = size(g.buy);
  // The first time: buy tea, pick a person, send them to a stretch, set off.
  const step = guide.tour !== 't-start' ? 0 : !bought && canBuy(g, 'wuyi') ? 1 : idle.length === crew.length ? (sel ? 3 : 2) : 4;
  useIdleHint(g.season <= 2 && !about && !step);
  const tip = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (step) tip.current?.scrollIntoView({ block: 'center' });
  }, [step]);

  useEffect(() => {
    if (!play || play.done) return;
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const t = setTimeout(() => setPlay((p) => p && { ...p, done: true }), still ? 0 : RUN_MS);
    return () => clearTimeout(t);
  }, [play]);

  const go = () => {
    setSel(null);
    setPlay({ before: g, done: false });
    onShow(true);
    onChange(run(g));
  };
  const next = () => {
    setPlay(null);
    onShow(false);
  };
  const tapStretch = (i: number) => {
    if (play) return;
    if (!sel) return setAbout({ stretch: i });
    onChange(post(g, sel, i));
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
  const rumour = ERAS.find((e) => e.from === g.season + 1)?.rumour;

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
      {about && <AboutSheet about={about} game={g} onClose={() => setAbout(null)} />}
      {step > 0 && <div className="xs-scrim" aria-hidden />}

      <div className="xt-top">
        <b>{tx(`第 ${g.season}/${SEASONS} 季`, `Season ${g.season}/${SEASONS}`)} {SEASON_ICON[seasonOf(g.season)]}{SEASON_NAME[seasonOf(g.season)]}</b>
        <b className="xt-money">{tx(`${g.money - bought * TEA_COST} 两`, `${g.money - bought * TEA_COST} taels`)}</b>
      </div>
      <button type="button" className={rumour ? 'xt-era xt-era--rumour' : 'xt-era'} onClick={() => setAbout({ era: true })}>
        <span>{rumour ? `👂 ${rumour}` : `${era.icon} ${era.line}`}</span>
        <i aria-hidden>▾</i>
      </button>

      {step === 3 && tipBox(tx(<><b>③ 派到一段路</b>，绿字是派去后能运多少。茶在哪段，先顾哪段。</>, <><b>③ Pick a stretch.</b> Green shows what it could then carry. Look after the tea first.</>))}
      <div className={lit(step === 3, 'xt-road')}>
        <div className="xt-end">
          <span>🏁 {tx('恰克图', 'Kyakhta')}</span>
          <span className="xs-small">{TEA_IDS.filter((t) => t === 'wuyi' || g.season >= DUAN_FROM).map((t) => tx(`${TEAS[t].emoji}卖 ${priceOf(g.season, t)}`, `${TEAS[t].emoji} sells ${priceOf(g.season, t)}`)).join(tx('　', ' · '))}</span>
        </div>
        {STRETCHES.map((_, i) => LAST - i).map((i) => (
          <Row key={i} game={g} at={i} sel={sel} jam={jam === i} playing={!!play} done={!!play?.done} onTap={() => tapStretch(i)} />
        ))}
      </div>
      {step === 4 && tipBox(tx(<><b>④ 其他人也派上路</b>，然后点「开运」。茶每季往北走一段。</>, <><b>④ Post the others too</b>, then set off. Tea moves one stretch north each season.</>), true)}

      {step === 2 && tipBox(tx(<><b>② 点一位掌柜</b>，图标是他拿手的路段。</>, <><b>② Tap a manager.</b> The icon shows the stretches they are good at.</>))}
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
            <Face id={m} size={34} />
            <span className="xt-hand__name">{MANAGERS[m].name}</span>
            <span className="xt-hand__skill">{MANAGERS[m].skill}</span>
          </button>
        ))}
      </div>
      <div className="xt-hint">
        {sel ? (
          <>
            <span>{tx(`点上面一段路，派${MANAGERS[sel].name}过去`, `Tap a stretch to send ${MANAGERS[sel].name}`)}</span>
            <button type="button" className="xs-btn xs-btn--small" onClick={() => setAbout({ manager: sel })}>{tx('介绍', 'About')}</button>
          </>
        ) : (
          <span>{tx('先点掌柜，再点路段。直接点路段看介绍。', 'Tap a manager, then a stretch. Tap a stretch alone to read about it.')}</span>
        )}
      </div>

      {step === 1 && tipBox(tx(<><b>① 点茶买进</b>，它从最南边的武夷山出发。春天茶最多。</>, <><b>① Tap the tea to buy.</b> It starts from Wuyi in the far south. Spring has the most.</>))}
      <div className={lit(step === 1, 'xt-buy')}>
        {teas.length ? (
          teas.map((t) => (
            <div key={t} className="xt-tea">
              <button type="button" className="xt-tea__add xs-next" disabled={!!play || !canBuy(g, t)} onClick={() => onChange(buy(g, t, 1))}>
                <span>{TEAS[t].emoji} {tx(`买${TEAS[t].name}`, `Buy ${TEAS[t].name}`)}</span>
                <span className="xs-small xs-muted">{tx(`${TEA_COST} 两一担，还能买 ${canBuy(g, t)}`, `${TEA_COST} each, ${canBuy(g, t)} more`)}</span>
              </button>
              <button type="button" className="xt-tea__less" disabled={!!play || !g.buy[t]} aria-label={tx(`退一担${TEAS[t].name}`, `Return one ${TEAS[t].name}`)} onClick={() => onChange(buy(g, t, -1))}>
                <b>{g.buy[t]}</b>
                <span className="xs-small">{tx('退一担', 'undo')}</span>
              </button>
              <button type="button" className="xt-tea__about" aria-label={tx(`${TEAS[t].name}介绍`, `About ${TEAS[t].name}`)} onClick={() => setAbout({ tea: t })}>▾</button>
            </div>
          ))
        ) : (
          <p className="xs-small xs-muted xt-none">{late ? tx('现在买的茶来不及运到了。', 'Tea bought now would arrive too late.') : tx('冬天没有新茶。把路上的茶往北送。', 'No new tea in winter. Move what is on the road.')}</p>
        )}
      </div>

      <div className="xs-sticky">
        {play?.done ? (
          <Result before={g} after={game} onNext={next} />
        ) : play ? (
          <button type="button" className="xs-btn" onClick={() => setPlay({ ...play, done: true })}>{tx('正在运… 点一下跳过', 'On the move… tap to skip')}</button>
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

function Row({ game: g, at, sel, jam, playing, done, onTap }: { game: Game; at: number; sel: ManagerId | null; jam: boolean; playing: boolean; done: boolean; onTap: () => void }) {
  const s = STRETCHES[at];
  const shut = closed(g.season, at);
  const who = postedAt(g, at);
  const away = who && travelling(g, who);
  const cap = capacity(g, at);
  const wait = waiting(g, at);
  const left = size(wait) - cap;
  const trouble = g.troubles.find((t) => t.at === at);
  const lost = size(losing(g, at));
  const go = moving(g, at);
  // What the stretch would carry with the chosen manager there.
  const plan = sel && !playing && !shut && who !== sel ? post(g, sel, at) : null;
  const far = plan && sel && travelling(plan, sel);
  return (
    <button type="button" className={`xt-row${jam && !playing ? ' xt-row--jam' : ''}${shut ? ' xt-row--shut' : ''}${plan ? ' xt-row--open' : ''}`} onClick={onTap}>
      <span className={playing && !done && size(go) ? 'xt-row__icon xt-row__icon--go' : 'xt-row__icon'} aria-hidden>{s.icon}</span>
      <span className="xt-row__main">
        <span className="xt-row__name">{s.from} → {s.to}</span>
        <span className="xt-row__line">
          <Pile load={wait} />
          {shut ? (
            <b className="xs-bad">{tx('停运', 'Closed')}</b>
          ) : plan ? (
            <b className={far ? 'xs-bad' : 'xs-ok'}>{far ? tx('太远，这季赶路', 'Too far: travels') : tx(`派去能运 ${capacity(plan, at)}`, `would carry ${capacity(plan, at)}`)}</b>
          ) : playing ? (
            <span>{tx(`送走 ${size(go)}`, `${size(go)} moved`)}</span>
          ) : (
            <span>{tx(`能运 ${cap}`, `carries ${cap}`)}</span>
          )}
          {!playing && !plan && !shut && left > 0 && <b className="xt-tag xt-tag--jam">{tx(`堵 ${left}`, `${left} stuck`)}</b>}
        </span>
        {trouble && (
          <span className={lost ? 'xt-row__line xs-bad' : 'xt-row__line xs-ok'}>
            ⚠️ {s.troubles[trouble.kind].name}
            {done || playing
              ? lost ? tx(`，丢了 ${lost} 担`, `: ${lost} lost`) : tx('，没丢茶', ': nothing lost')
              : workingAt(g, at) ? tx('，有人守着', ': guarded') : lost ? tx(`，没人守，会丢 ${lost}`, `, unguarded: lose ${lost}`) : tx('，没人守', ', unguarded')}
          </span>
        )}
      </span>
      <span className="xt-row__who">
        {who ? (
          <>
            <Face id={who} size={38} />
            {away && <span className="xt-tag">{tx('赶路', 'on way')}</span>}
          </>
        ) : (
          <span className="xt-row__empty">{tx('没人', 'empty')}</span>
        )}
      </span>
    </button>
  );
}

function Result({ before, after, onNext }: { before: Game; after: Game; onNext: () => void }) {
  const r = after.reports[after.reports.length - 1];
  const lost = r.lost.reduce((a, l) => a + size(l), 0);
  const n = size(r.sold);
  return (
    <div className="xt-result" role="status">
      <div className="xt-result__line">
        <span>{n ? tx(<>卖出 <b>{n}</b> 担 <b className="xs-ok">+{r.income}</b></>, <>Sold <b>{n}</b> <b className="xs-ok">+{r.income}</b></>) : tx('没有茶运到', 'No tea arrived')}</span>
        {r.bought > 0 && <span>{tx(`买茶 −${r.bought}`, `Tea −${r.bought}`)}</span>}
        <span>{tx(`工钱 −${r.wages}`, `Wages −${r.wages}`)}</span>
        {lost > 0 && <b className="xs-bad">{tx(`丢茶 ${lost} 担`, `${lost} lost`)}</b>}
        {r.relief > 0 && <span>{tx(`老家凑来 +${r.relief}`, `Sent from home +${r.relief}`)}</span>}
      </div>
      <button type="button" className="xs-btn xs-btn--primary xs-next" onClick={onNext}>
        {over(after) ? tx('结账', 'Close the books') : tx(`下一季（${before.money} → ${after.money} 两）`, `Next season (${before.money} → ${after.money})`)}
      </button>
    </div>
  );
}

function Sheet({ title, children, history, onClose }: { title: string; children: ReactNode; history: string; onClose: () => void }) {
  return (
    <div className="xs-modal" role="dialog" aria-modal="true" aria-label={title}>
      <div className="xs-modal__box">
        <h3>{title}</h3>
        <div className="xt-sheet">{children}</div>
        <p className="xs-small xs-muted">{history}</p>
        <button type="button" className="xs-btn xs-btn--primary xs-next" onClick={onClose}>{tx('知道了', 'Got it')}</button>
      </div>
    </div>
  );
}

function AboutSheet({ about, game: g, onClose }: { about: About; game: Game; onClose: () => void }) {
  if ('era' in about) {
    const e = eraOf(g.season);
    return <Sheet title={`${e.icon} ${e.title}`} history={e.history} onClose={onClose}>{e.body || e.line}</Sheet>;
  }
  if ('tea' in about) {
    const t = TEAS[about.tea];
    return (
      <Sheet title={`${t.emoji} ${t.name}`} history={t.history} onClose={onClose}>
        <p>{t.story}</p>
        <p>{tx(`进价 ${TEA_COST} 两，在恰克图卖 ${priceOf(g.season, about.tea)} 两。同一季每多卖一担，后面的便宜 ${PRICE_DROP * 100}%。`, `Costs ${TEA_COST}, sells for ${priceOf(g.season, about.tea)} in Kyakhta. Each further load in one season brings ${PRICE_DROP * 100}% less.`)}</p>
      </Sheet>
    );
  }
  if ('manager' in about) {
    const m = MANAGERS[about.manager];
    return (
      <Sheet title={m.name} history={m.history} onClose={onClose}>
        <p>{m.bio}</p>
        <table className="xt-table">
          <tbody>
            {STRETCHES.map((s, i) => (
              <tr key={i} className={m.plus[i] > 1 ? 'xt-table__good' : undefined}>
                <th>{s.icon} {s.from} → {s.to}</th>
                <td>{tx(`多运 ${m.plus[i]}`, `+${m.plus[i]}`)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </Sheet>
    );
  }
  const s = STRETCHES[about.stretch];
  const trouble = g.troubles.find((t) => t.at === about.stretch);
  return (
    <Sheet title={`${s.icon} ${s.from} → ${s.to}`} history={s.history} onClose={onClose}>
      <p>{s.about}</p>
      <p>{tx('没派人时，每季能运几担：', 'Loads carried a season with nobody posted:')}</p>
      <table className="xt-table xt-table--seasons">
        <tbody>
          <tr>{SEASON_NAME.map((n, i) => <th key={n} className={i === seasonOf(g.season) ? 'xt-table__now' : undefined}>{SEASON_ICON[i]}{n}</th>)}</tr>
          <tr>{s.cap.map((n, i) => <td key={i} className={i === seasonOf(g.season) ? 'xt-table__now' : undefined}>{n}</td>)}</tr>
        </tbody>
      </table>
      {trouble && <p className="xs-bad">⚠️ {s.troubles[trouble.kind].name}{tx('：', ': ')}{s.troubles[trouble.kind].text}</p>}
    </Sheet>
  );
}
