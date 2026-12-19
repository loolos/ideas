import { useEffect, useRef, useState, type ReactNode } from 'react';
import { AppShell } from '../../shared/ui';
import { createStorage, usePersistentState } from '../../shared/storage';
import {
  CATEGORY_NAME,
  CITIES,
  EVENTS,
  GOOD,
  LEADER,
  LEG_NAME,
  MARKETS,
  PEOPLE,
  PERSON,
  RATINGS,
  SHOP_INCOME,
  START_MONEY,
  TRIPS,
  type GoodId,
  type PersonId,
} from './data';
import {
  active,
  buyPrice,
  canUpgrade,
  capacity,
  cargoCount,
  enterCamp,
  finishSale,
  foodCost,
  goodsHere,
  leaveCamp,
  net,
  newGame,
  runLeg,
  season,
  setTeam,
  startTrip,
  upgrade,
  type Game,
  type LegResult,
} from './engine';
import { along, legPoints, MapView } from './MapView';
import './xingshang.css';

const storage = createStorage('xingshang');

interface Best {
  net: number;
  rating: string;
  team: PersonId[];
}

export default function App() {
  const [game, setGame] = usePersistentState<Game | null>(storage, 'game-v1', null);
  const [best, setBest] = usePersistentState<Best | null>(storage, 'best-v1', null);
  const [started, setStarted] = useState(false);

  const commit = (g: Game) => {
    if (g.phase === 'end') {
      const n = net(g);
      if (!best || n > best.net) setBest({ net: n, rating: rating(n).name, team: g.team });
    }
    setGame(g);
  };

  let body;
  if (!game || !started) {
    body = (
      <Intro
        hasGame={!!game && game.phase !== 'end'}
        best={best}
        onNew={() => {
          setGame(newGame());
          setStarted(true);
        }}
        onContinue={() => setStarted(true)}
      />
    );
  } else if (game.phase === 'draft') {
    body = <Draft game={game} onDone={(team) => commit(setTeam(game, team))} />;
  } else if (game.phase === 'load') {
    body = <Load game={game} onDone={(g) => commit(startTrip(g))} />;
  } else if (game.phase === 'travel') {
    body = <Travel key={`${game.trip}-${game.dir}-${game.pos}`} game={game} onDone={commit} />;
  } else if (game.phase === 'sale') {
    body = <SaleView game={game} onDone={() => commit(finishSale(game))} />;
  } else if (game.phase === 'camp') {
    body = <Camp game={game} onChange={commit} onDone={(g, team) => commit(leaveCamp(g, team))} />;
  } else {
    body = <End game={game} best={best} onRestart={() => commit(newGame())} />;
  }

  return (
    <AppShell title="行商 · 开元驼队">
      <div className="xs-app">{body}</div>
    </AppShell>
  );
}

const rating = (n: number) => RATINGS.find((r) => n >= r.min)!;

function Portrait({ id, size = 44, dim }: { id: PersonId | 'leader'; size?: number; dim?: boolean }) {
  const p = id === 'leader' ? LEADER : PERSON[id];
  return (
    <span className={dim ? 'xs-face xs-face--dim' : 'xs-face'} style={{ width: size, height: size, background: p.color, fontSize: size * 0.45 }} aria-hidden>
      {p.glyph}
    </span>
  );
}

function Intro({ hasGame, best, onNew, onContinue }: { hasGame: boolean; best: Best | null; onNew: () => void; onContinue: () => void }) {
  return (
    <div className="xs-page xs-intro">
      <div className="xs-hero">
        <div className="xs-hero__title">行商</div>
        <div className="xs-hero__sub">第一关 · 开元驼队</div>
      </div>
      <p>
        公元 732 年，唐开元二十年。你是长安西市的粟特萨宝<b>康拂耽延</b>（萨宝是唐人对粟特商队首领的称呼）。
      </p>
      <p>
        从 6 位伙伴里挑 3 位，带着驼队从长安到撒马尔罕，往返三趟。路上的盗匪、官府刁难、坏天气和疾病会自动发生，队里有对口的人就能挡住。
      </p>
      <p className="xs-muted">事件牌上标「史实」的是真实历史，人物和具体结局是架空的。</p>
      {best && (
        <p className="xs-muted">
          最好成绩：纯利 {best.net} 银钱 · {best.rating}
        </p>
      )}
      <div className="xs-actions">
        {hasGame && (
          <button type="button" className="xs-btn xs-btn--primary" onClick={onContinue}>
            继续这一局
          </button>
        )}
        <button type="button" className={hasGame ? 'xs-btn' : 'xs-btn xs-btn--primary'} onClick={onNew}>
          新开一局
        </button>
      </div>
    </div>
  );
}

function PersonCard({
  game,
  id,
  picked,
  onToggle,
  disabled,
  extra,
}: {
  game: Game;
  id: PersonId;
  picked: boolean;
  onToggle: () => void;
  disabled?: boolean;
  extra?: ReactNode;
}) {
  const p = PERSON[id];
  const l = game.level[id];
  return (
    <div className={picked ? 'xs-person xs-person--on' : 'xs-person'}>
      <button type="button" className="xs-person__main" onClick={onToggle} disabled={disabled} aria-pressed={picked}>
        <Portrait id={id} />
        <span className="xs-person__text">
          <span className="xs-person__name">
            {p.name} <span className="xs-muted">{p.role}</span>
            <span className="xs-lv">{l} 级</span>
          </span>
          <span className="xs-person__skill">{p.skill[l - 1]}</span>
          <span className="xs-person__bio">{p.bio}</span>
          <span className="xs-person__meta">
            {p.languages} · {p.culture} · {p.ride}
          </span>
        </span>
        <span className="xs-check" aria-hidden>
          {picked ? '✓' : ''}
        </span>
      </button>
      {extra}
    </div>
  );
}

function Draft({ game, onDone }: { game: Game; onDone: (team: PersonId[]) => void }) {
  const [team, setTeamState] = useState<PersonId[]>([]);
  const toggle = (id: PersonId) => setTeamState((t) => (t.includes(id) ? t.filter((x) => x !== id) : t.length < 3 ? [...t, id] : t));
  return (
    <div className="xs-page">
      <h2>挑 3 位伙伴</h2>
      <p className="xs-muted">每人只有一个本事：多装货，或者专门对付一类坏事（盗匪、官府、天气、疾病）。3 个人挡不全，要押重点。</p>
      <div className="xs-list">
        {PEOPLE.map((p) => (
          <PersonCard key={p.id} game={game} id={p.id} picked={team.includes(p.id)} onToggle={() => toggle(p.id)} />
        ))}
      </div>
      <div className="xs-sticky">
        <button type="button" className="xs-btn xs-btn--primary" disabled={team.length !== 3} onClick={() => onDone(team)}>
          {team.length === 3 ? '就是他们了，去装货' : `已选 ${team.length}/3`}
        </button>
      </div>
    </div>
  );
}

function Load({ game, onDone }: { game: Game; onDone: (g: Game) => void }) {
  const [cargo, setCargo] = useState<Partial<Record<GoodId, number>>>({});
  const cap = capacity(game);
  const goods = goodsHere(game);
  const used = cargoCount(cargo);
  const cost = goods.reduce((a, x) => a + (cargo[x.id] ?? 0) * buyPrice(game, x.id), 0);
  const left = game.money - cost;
  const city = CITIES[game.pos];
  const other = CITIES[game.pos === 0 ? 6 : 0];
  const food = foodCost(game) * 6;
  const add = (k: GoodId, d: number) => setCargo((c) => ({ ...c, [k]: Math.max(0, (c[k] ?? 0) + d) }));
  const market = MARKETS.find((m) => m.buy && Object.keys(m.buy).some((k) => game.buyMult[k as GoodId]));
  return (
    <div className="xs-page">
      <h2>
        在{city.name}装货 <span className="xs-muted">第 {game.trip} 趟 · {game.dir === 'out' ? '去程' : '回程'}</span>
      </h2>
      {market && <p className="xs-note">行情：{market.name}，西货买价涨了三成。</p>}
      <div className="xs-stats">
        <span>
          银钱 <b>{left}</b>
        </span>
        <span>
          驮位 <b>{used}</b>/{cap}
        </span>
      </div>
      <p className="xs-muted">
        到{other.name}全部卖掉。路上粮水每段 {foodCost(game)} 银钱，单程约 {food}，记得留一点。
      </p>
      <div className="xs-list">
        {goods.map((x) => {
          const n = cargo[x.id] ?? 0;
          const price = buyPrice(game, x.id);
          return (
            <div key={x.id} className="xs-good">
              <div className="xs-good__text">
                <div className="xs-good__name">
                  {x.name} <span className="xs-muted">买 {price} · {other.name}约卖 {x.sell}</span>
                </div>
                <div className="xs-muted xs-small">{x.note}</div>
              </div>
              <div className="xs-stepper">
                <button type="button" aria-label={`少装一驮${x.name}`} disabled={!n} onClick={() => add(x.id, -1)}>
                  −
                </button>
                <span>{n}</span>
                <button type="button" aria-label={`多装一驮${x.name}`} disabled={used >= cap || left < price} onClick={() => add(x.id, 1)}>
                  +
                </button>
              </div>
            </div>
          );
        })}
      </div>
      <div className="xs-sticky">
        <button
          type="button"
          className="xs-btn xs-btn--primary"
          onClick={() => {
            const clean = Object.fromEntries(Object.entries(cargo).filter(([, v]) => v)) as Game['cargo'];
            onDone({ ...game, cargo: clean, money: left });
          }}
        >
          {used ? `装 ${used} 驮出发` : '空驮出发'}
        </button>
      </div>
    </div>
  );
}

const WALK_MS = 2400;
const CARD_MS = 2800;

function Travel({ game, onDone }: { game: Game; onDone: (g: Game) => void }) {
  const [leg] = useState(() => runLeg(game));
  const r: LegResult = leg.result;
  const [t, setT] = useState(0);
  const [card, setCard] = useState(-1);
  const [paused, setPaused] = useState(false);
  const [fast, setFast] = useState(false);
  const speed = fast ? 2.2 : 1;
  const done = useRef(false);

  const i = Math.min(r.from, r.to);
  const line = legPoints(i);
  const path = r.to > r.from ? line : [...line].reverse();
  // Walk the first 60% of the leg, show the cards, then walk the rest.
  const walking = card < 0 || card >= r.cards.length;

  const tRef = useRef(0);
  useEffect(() => {
    if (paused || !walking) return;
    let raf = 0;
    let last = performance.now();
    const tick = (now: number) => {
      const dt = now - last;
      last = now;
      let v = Math.min(1, tRef.current + (dt * speed) / WALK_MS);
      if (card < 0 && v >= 0.55) {
        v = 0.55;
        tRef.current = v;
        setT(v);
        setCard(0);
        return;
      }
      tRef.current = v;
      setT(v);
      if (v >= 1) {
        if (!done.current) {
          done.current = true;
          onDone(leg.next);
        }
        return;
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [paused, walking, speed, card, leg.next, onDone]);

  useEffect(() => {
    if (paused || card < 0 || card >= r.cards.length) return;
    const id = setTimeout(() => setCard((c) => c + 1), CARD_MS / speed);
    return () => clearTimeout(id);
  }, [card, paused, speed, r.cards.length]);

  const pos = along(path, t);
  const show = card >= 0 && card < r.cards.length ? r.cards[card] : null;
  const ev = show ? EVENTS.find((e) => e.id === show.card)! : null;
  const g = game;
  const s = season(g.month + (t > 0.5 ? 1 : 0));
  const hereIdx = t >= 1 ? r.to : -1;

  return (
    <div className="xs-travel">
      <Strip from={r.from} to={r.to} t={t} />
      <div className="xs-map">
        <MapView at={pos.at} facing={r.to > r.from ? 1 : -1} camels={Math.max(1, cargoCount(g.cargo))} activeLeg={i} visited={hereIdx} />
        <div className="xs-map__leg">
          {LEG_NAME[i]} · {CITIES[r.from].name} → {CITIES[r.to].name}
        </div>
        {ev && show && (
          <button type="button" className={`xs-card xs-card--${show.tone}`} onClick={() => setCard((c) => c + 1)}>
            <span className="xs-card__head">
              <span className={`xs-chip xs-chip--${ev.cat}`}>{CATEGORY_NAME[ev.cat]}</span>
              <b>{ev.name}</b>
              <span className="xs-muted xs-small">
                {card + 1}/{r.cards.length}
              </span>
            </span>
            <span className="xs-card__text">{ev.text}</span>
            <span className="xs-card__result">
              {show.blockedBy && show.blockedBy !== 'convoy' && <Portrait id={show.blockedBy} size={28} />}
              <span>{show.outcome}</span>
            </span>
            <span className="xs-card__hist">史实：{ev.history}</span>
          </button>
        )}
      </div>
      <Roster game={g} season={`${s.year} 年${s.name}`} />
      <div className="xs-controls">
        <button type="button" className="xs-btn" onClick={() => setPaused((p) => !p)}>
          {paused ? '继续' : '暂停'}
        </button>
        <button type="button" className="xs-btn" onClick={() => setFast((f) => !f)} aria-pressed={fast}>
          {fast ? '2 倍速' : '1 倍速'}
        </button>
      </div>
    </div>
  );
}

function Strip({ from, to, t }: { from: number; to: number; t: number }) {
  const x = (i: number) => 92 - (i / 6) * 84;
  return (
    <div className="xs-strip" aria-hidden>
      <div className="xs-strip__line" />
      <div className="xs-strip__you" style={{ left: `${x(from + (to - from) * t)}%` }} />
      {CITIES.map((c, i) => (
        <span key={c.id} className="xs-strip__city" style={{ left: `${x(i)}%` }}>
          <i />
          {c.id === 'samarkand' ? '撒城' : c.name}
        </span>
      ))}
    </div>
  );
}

function Roster({ game, season: when }: { game: Game; season: string }) {
  const act = active(game);
  return (
    <div className="xs-roster">
      <div className="xs-roster__faces">
        <span className="xs-member">
          <Portrait id="leader" size={40} />
          <span>{LEADER.name.slice(0, 2)}</span>
        </span>
        {game.team.map((p) => {
          const resting = !act.includes(p);
          return (
            <span key={p} className="xs-member">
              <Portrait id={p} size={40} dim={resting} />
              <span>{resting ? '养病' : game.hurt[p] ? '受伤' : PERSON[p].role}</span>
            </span>
          );
        })}
      </div>
      <div className="xs-roster__stats">
        <span>
          银钱 <b>{game.money}</b>
        </span>
        <span>
          货 <b>{cargoCount(game.cargo)}</b> 驮
        </span>
        <span>
          第 {game.trip}/{TRIPS} 趟
        </span>
        <span>{when}</span>
      </div>
    </div>
  );
}

function SaleView({ game, onDone }: { game: Game; onDone: () => void }) {
  const sale = game.sale!;
  const market = MARKETS.find((m) => m.id === sale.market)!;
  const city = CITIES[sale.city];
  const last = sale.city === 0 && game.trip >= TRIPS;
  return (
    <div className="xs-page">
      <h2>
        到了{city.name} <span className="xs-muted">{city.sub}</span>
      </h2>
      <p className="xs-muted">{city.note}</p>
      <div className="xs-market">
        <b>行情：{market.name}</b>
        <div>{market.text}</div>
        {market.history && <div className="xs-small xs-muted">史实：{market.history}</div>}
      </div>
      {sale.lines.length ? (
        <table className="xs-table">
          <thead>
            <tr>
              <th>货</th>
              <th>驮</th>
              <th>单价</th>
              <th>小计</th>
            </tr>
          </thead>
          <tbody>
            {sale.lines.map((l) => (
              <tr key={l.good}>
                <td>{GOOD[l.good].name}</td>
                <td>{l.count}</td>
                <td>{l.price}</td>
                <td>{l.count * l.price}</td>
              </tr>
            ))}
          </tbody>
        </table>
      ) : (
        <p>驮子是空的，这一程没有货可卖。</p>
      )}
      {sale.notes.map((n) => (
        <p key={n} className="xs-note">
          {n}
        </p>
      ))}
      <div className="xs-stats">
        <span>
          卖得 <b>{sale.total}</b>
        </span>
        <span>
          现有银钱 <b>{game.money + sale.total + (sale.city === 0 ? SHOP_INCOME : 0)}</b>
        </span>
      </div>
      <div className="xs-sticky">
        <button type="button" className="xs-btn xs-btn--primary" onClick={onDone}>
          {sale.city === 6 ? '装西货回长安' : last ? '看三趟的结果' : '回铺子整顿'}
        </button>
      </div>
    </div>
  );
}

function Camp({ game, onChange, onDone }: { game: Game; onChange: (g: Game) => void; onDone: (g: Game, team: PersonId[]) => void }) {
  const [g, setG] = useState(() => enterCamp(game));
  const [team, setTeamState] = useState<PersonId[]>(game.team);
  const trip = game.trips[game.trips.length - 1];
  const toggle = (id: PersonId) => setTeamState((t) => (t.includes(id) ? t.filter((x) => x !== id) : t.length < 3 ? [...t, id] : t));
  const doUpgrade = (p: PersonId) => {
    const next = upgrade(g, p);
    setG(next);
    onChange(next);
  };
  return (
    <div className="xs-page">
      <h2>回到长安，整顿驼队</h2>
      <div className="xs-stats">
        <span>
          第 {game.trip} 趟挡住 <b>{trip?.blocked ?? 0}</b> 次
        </span>
        <span>
          吃亏 <b>{trip?.hit ?? 0}</b> 次
        </span>
        <span>
          丢货 <b>{trip?.lostCargo ?? 0}</b> 驮
        </span>
      </div>
      <div className="xs-stats">
        <span>
          银钱 <b>{g.money}</b>
        </span>
        <span>养病的人都回来了</span>
      </div>
      <p className="xs-muted">
        可以换人（换下的人保留等级和阅历），也可以花阅历和银钱升级。挡住一次坏事得 1 点阅历，驼夫和工匠每走完一趟得 2 点。
      </p>
      <div className="xs-list">
        {PEOPLE.map((p) => {
          const u = canUpgrade(g, p.id);
          return (
            <PersonCard
              key={p.id}
              game={g}
              id={p.id}
              picked={team.includes(p.id)}
              onToggle={() => toggle(p.id)}
              extra={
                <div className="xs-up">
                  <span className="xs-small">阅历 {g.xp[p.id]}</span>
                  {u.cost ? (
                    <button type="button" className="xs-btn xs-btn--small" disabled={!u.ok} onClick={() => doUpgrade(p.id)}>
                      升到 {g.level[p.id] + 1} 级：{u.cost.xp} 阅历 + {u.cost.money} 银钱
                    </button>
                  ) : (
                    <span className="xs-small xs-muted">已满级</span>
                  )}
                </div>
              }
            />
          );
        })}
      </div>
      <div className="xs-sticky">
        <button type="button" className="xs-btn xs-btn--primary" disabled={team.length !== 3} onClick={() => onDone(g, team)}>
          {team.length === 3 ? `第 ${game.trip + 1} 趟，去装货` : `已选 ${team.length}/3`}
        </button>
      </div>
    </div>
  );
}

function End({ game, best, onRestart }: { game: Game; best: Best | null; onRestart: () => void }) {
  const n = net(game);
  const r = rating(n);
  return (
    <div className="xs-page xs-end">
      <div className="xs-hero">
        <div className="xs-hero__sub">三趟走完</div>
        <div className="xs-hero__title">{r.name}</div>
      </div>
      <p>{r.text}</p>
      <div className="xs-stats">
        <span>
          本钱 <b>{START_MONEY}</b>
        </span>
        <span>
          现在 <b>{game.money}</b>
        </span>
        <span>
          纯利 <b>{n}</b>
        </span>
      </div>
      <table className="xs-table">
        <thead>
          <tr>
            <th>趟</th>
            <th>挡住</th>
            <th>吃亏</th>
            <th>丢货</th>
          </tr>
        </thead>
        <tbody>
          {game.trips.map((t, i) => (
            <tr key={i}>
              <td>第 {i + 1} 趟</td>
              <td>{t.blocked}</td>
              <td>{t.hit}</td>
              <td>{t.lostCargo}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <p className="xs-muted">
        最后一趟的队伍：{game.team.map((p) => PERSON[p].name).join('、')}。
        {best && ` 最好成绩：纯利 ${best.net}（${best.rating}）。`}
      </p>
      <p className="xs-muted">评级：纯利 4500 以上萨宝之首，2500 以上大贾，赚了钱是行商，亏本是折本客。</p>
      <div className="xs-actions">
        <button type="button" className="xs-btn xs-btn--primary" onClick={onRestart}>
          再走一局
        </button>
      </div>
    </div>
  );
}

