import { Fragment, lazy, Suspense, useEffect, useRef, useState, type ReactNode } from 'react';
import { AppShell } from '../../shared/ui';
import { createStorage, usePersistentState } from '../../shared/storage';
import {
  AWAY,
  CATEGORY_NAME,
  MEMBER_XP,
  CARRY_XP_LOADS,
  POOL_PER_TRIP,
  SEAT_CARGO,
  SEAT_COST,
  SEAT_FROM_TRIP,
  CITIES,
  EVENTS,
  GOOD,
  GOODS,
  LEADER,
  MASTER,
  LEG_NAME,
  MARKETS,
  PEOPLE,
  PERSON,
  RATINGS,
  MODES,
  TRIBUTE,
  LEVY,
  type Mode,
  TRIPS,
  type BlockCategory,
  type GoodId,
  type PersonId,
} from './data';
import {
  active,
  buyPrice,
  canUpgrade,
  chosen,
  statsOf,
  chargesLeft,
  capacity,
  cargoCount,
  enterCamp,
  finishSale,
  farCity,
  foodCost,
  handover,
  sellGuess,
  shopIncome,
  situationOf,
  stockOf,
  goodsHere,
  loadCount,
  atRisk,
  BENCH_LIMIT,
  barter,
  buySeat,
  canBuySeat,
  teamSize,
  met,
  recruit,
  luxOpen,
  unavailable,
  luxChance,
  escortOn,
  perilsOn,
  LUX_MAX_CHANCE,
  leaveCamp,
  net,
  newGame,
  tributeLoads,
  canGoBack,
  resetUpgrades,
  upgradedInCamp,
  goBack,
  levyOn,
  modeOf,
  runLeg,
  season,
  setTeam,
  slots,
  startTrip,
  upgrade,
  type Game,
  type LegResult,
  type LogEntry,
} from './engine';
import { legPoints, MapView } from './MapView';
import { along } from './path';
import { goodsUseKnown, practiceOf, tripName, PRACTICE_STOCK } from './practice';
import { GoodTile } from './GoodTile';
import { Hold } from './Hold';
import { useLoadTour } from './LoadTour';
import { Units } from './Units';
import { useIdleHint } from './useIdleHint';
import { GoodName, GoodStory } from './GoodStory';
import { PortraitArt } from './Portrait';
import { GuideSwitch, useGuides } from './guides';
import { campGuides, DRAFT_GUIDES, loadGuides, SALE_GUIDES, travelGuides } from './lessons';
import { STORIES } from './stories';
import './xingshang.css';

const storage = createStorage('xingshang');
const Venice = lazy(() => import('./venice/Venice'));

const LEVELS = [
  { id: 1, title: '第一关', name: '开元驼队' },
  { id: 2, title: '第二关', name: '圣马可商船' },
];

interface Best {
  net: number;
  rating: string;
  team: PersonId[];
  mode?: string;
}

/** Level picker around the two games; each level keeps its own save. */
export default function App() {
  const [level, setLevel] = usePersistentState(storage, 'level-v1', 1);
  const [started, setStarted] = useState(false);
  const tabs = (
    <div className="xs-levels" role="group" aria-label="选关">
      {LEVELS.map((l) => (
        <button key={l.id} type="button" className={l.id === level ? 'xs-btn xs-btn--on' : 'xs-btn'} aria-pressed={l.id === level} onClick={() => setLevel(l.id)}>
          <span className="xs-small">{l.title}</span>
          <br />
          {l.name}
        </button>
      ))}
      <GuideSwitch storage={storage} />
    </div>
  );
  const name = LEVELS.find((l) => l.id === level)?.name ?? LEVELS[0].name;
  return (
    <AppShell
      title={`行商 · ${name}`}
      actions={
        started && (
          <button type="button" className="xs-btn xs-btn--small" onClick={() => setStarted(false)}>
            选关
          </button>
        )
      }
    >
      <div className="xs-app">
        {level === 2 ? (
          <Suspense fallback={<p className="xs-page xs-muted">正在展开海图…</p>}>
            <Venice storage={storage} tabs={tabs} started={started} setStarted={setStarted} />
          </Suspense>
        ) : (
          <SilkRoad tabs={tabs} started={started} setStarted={setStarted} />
        )}
      </div>
    </AppShell>
  );
}

/** Level 1 「开元驼队」. */
function SilkRoad({ tabs, started, setStarted }: { tabs: ReactNode; started: boolean; setStarted: (v: boolean) => void }) {
  const [game, setGame] = usePersistentState<Game | null>(storage, 'game-v2', null);
  const [best, setBest] = usePersistentState<Best | null>(storage, 'best-v1', null);

  // On the trips with the master, show what to tap once the player hesitates.
  useIdleHint(started && !!game && !!practiceOf(game.trip));
  const commit = (g: Game) => {
    if (g.phase === 'end') {
      const n = net(g);
      if (!best || n > best.net) setBest({ net: n, rating: rating(n).name, team: g.team, mode: modeOf(g).name });
    }
    setGame(g);
  };

  let body;
  if (!game || !started) {
    body = (
      <Intro
        tabs={tabs}
        hasGame={!!game && game.phase !== 'end'}
        best={best}
        onNew={(mode) => {
          setGame(newGame(mode, MODES[mode].practice));
          setStarted(true);
        }}
        onContinue={() => setStarted(true)}
      />
    );
  } else if (game.phase === 'draft') {
    body = <Draft game={game} onDone={(team) => commit(setTeam(game, team))} />;
  } else if (game.phase === 'load') {
    body = <Load game={game} onDone={(g) => commit(startTrip(g))} onBack={canGoBack(game) ? () => commit(goBack(game)) : undefined} onSkip={game.trip < 1 ? () => commit(newGame(game.mode)) : undefined} />;
  } else if (game.phase === 'travel') {
    body = <Travel key={`${game.trip}-${game.dir}-${game.pos}`} game={game} onDone={commit} />;
  } else if (game.phase === 'sale') {
    body = <SaleView game={game} onDone={() => commit(finishSale(game))} />;
  } else if (game.phase === 'camp') {
    body = <Camp game={game} onChange={commit} onDone={(g, team) => commit(leaveCamp(g, team))} />;
  } else {
    body = <End game={game} best={best} onRestart={() => commit(newGame(game.mode ?? 'peace'))} onPickMode={() => setStarted(false)} />;
  }

  return body;
}

const rating = (n: number) => RATINGS.find((r) => n >= r.min)!;

function Portrait({ id, size = 44, dim }: { id: PersonId | 'leader' | 'master'; size?: number; dim?: boolean }) {
  const p = id === 'leader' ? LEADER : id === 'master' ? MASTER : PERSON[id];
  return (
    <span className={dim ? 'xs-face xs-face--dim' : 'xs-face'} style={{ width: size, height: size, background: p.color }} aria-hidden>
      <PortraitArt who={id} />
    </span>
  );
}

function Intro({ tabs, hasGame, best, onNew, onContinue }: { tabs: ReactNode; hasGame: boolean; best: Best | null; onNew: (mode: Mode) => void; onContinue: () => void }) {
  // 乱世 stays out of sight until one game has been played to the end, whatever the result.
  const modes = (Object.keys(MODES) as Mode[]).filter((m) => m === 'peace' || !!best);
  return (
    <div className="xs-page xs-intro">
      <div className="xs-hero">
        <div className="xs-hero__title">行商</div>
        <div className="xs-hero__sub">第一关 · 开元驼队</div>
      </div>
      {tabs}
      <p>
        接手师傅的驼队，挑 3 位伙伴，往返撒马尔罕八趟，把钱赚回来。
      </p>
      <details className="xs-about">
        <summary>背景与玩法</summary>
        <p>
          唐朝开元、天宝年间，你是粟特人<b>康拂耽延</b>，跟着师傅学做买卖，后来接下他的驼队，成了长安西市的萨宝（萨宝是唐人对粟特商队首领的称呼）。
        </p>
        <p>
          从 6 位伙伴里挑 3 位，带着驼队从长安到撒马尔罕，往返八趟，第四趟还会在龟兹遇到想入伙的人。路上的盗匪、官府刁难、坏天气和疾病会自动发生，队里有对口的人就能挡住。
        </p>
        <p>事件牌上标「史实」的是真实历史，人物和具体结局是架空的。</p>
      </details>
      {best && (
        <p className="xs-muted">
          最好成绩：纯利 {best.net} 银钱 · {best.rating}
          {best.mode && ` · ${best.mode}`}
        </p>
      )}
      <div className="xs-actions">
        {hasGame && (
          <button type="button" className="xs-btn xs-btn--primary" onClick={onContinue}>
            继续这一局
          </button>
        )}
      </div>
      <p className="xs-small xs-muted">{modes.length > 1 ? '新开一局，选一个年景：' : '新开一局：'}</p>
      <div className="xs-modes">
        {modes.map((m) => (
          <button key={m} type="button" className="xs-btn xs-mode" onClick={() => onNew(m)}>
            <b>{MODES[m].name}</b>
            <span className="xs-small xs-muted">
              {MODES[m].text}{MODES[m].practice ? '自己上路时，' : ''}本钱 {MODES[m].start}。
            </span>
          </button>
        ))}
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
  learn,
  tag,
}: {
  game: Game;
  id: PersonId;
  picked: boolean;
  onToggle: () => void;
  disabled?: boolean;
  extra?: ReactNode;
  /** The next upgrade, inside the fold; `ready` is said on the fold itself. */
  learn?: { ready: boolean; body: ReactNode };
  tag?: string;
}) {
  const p = PERSON[id];
  const l = game.level[id];
  const st = statsOf(game, id);
  const ups = chosen(game, id);
  return (
    <div className={picked ? 'xs-person xs-person--on' : 'xs-person'}>
      <button type="button" className="xs-person__main" onClick={onToggle} disabled={disabled} aria-pressed={picked}>
        <Portrait id={id} />
        <span className="xs-person__text">
          <span className="xs-person__name">
            {p.name} <span className="xs-muted">{p.role}</span>
            <span className="xs-lv">{l} 级</span>
            {tag && <span className="xs-chip xs-chip--good">{tag}</span>}
          </span>
          {st.blocks.length > 0 && (
            <span className="xs-attr">
              <span className="xs-attr__k">能挡</span>
              {st.blocks.map((c) => (
                <span key={c} className={`xs-chip xs-chip--${c}`}>
                  {CATEGORY_NAME[c]}
                </span>
              ))}
            </span>
          )}
          {st.slots > 0 && (
            <span className="xs-attr">
              <span className="xs-attr__k">技能格</span>
              <Slots game={{ ...game, charges: {} }} id={id} />
              <span className="xs-muted">能挡 {slots(game, id)} 次</span>
            </span>
          )}
          {p.perk && (
            <span className="xs-attr">
              <span className="xs-attr__k">本事</span>
              <span className="xs-person__skill">{p.perk}</span>
            </span>
          )}
          {ups.length > 0 && (
            <span className="xs-attr">
              <span className="xs-attr__k">已学</span>
              <span className="xs-person__skill">{ups.map((u) => `${u.name}（${u.text.replace(/（.*）/, '')}）`).join('、')}</span>
            </span>
          )}
        </span>
        <span className="xs-check" aria-hidden>
          {picked ? '✓' : ''}
        </span>
      </button>
      <details className="xs-about xs-about--card">
        <summary>
          生平与特质
          {learn?.ready && <b className="xs-ready">（可升级）</b>}
        </summary>
        {learn?.body}
        <p>{p.bio}</p>
        <p>
          {p.languages} · {p.culture} · {p.ride}
        </p>
        <p>
          路上可能遇到：
          {EVENTS.filter((e) => e.who?.includes(id))
            .map((e) => e.name)
            .join('、')}
        </p>
      </details>
      {extra}
    </div>
  );
}

/** A sound first team: in a headless run of trip 1 it earned near the most and was hit least. */
const SUGGESTED: PersonId[] = ['camel', 'guard', 'guide'];

const TROUBLES: BlockCategory[] = ['bandit', 'official', 'weather', 'disease'];

/** The good that can settle this kind of trouble when nobody blocks it, bought in Chang'an if there is one, else for the way back. */
function remedy(c: BlockCategory, trip: number): string | undefined {
  const fits = GOODS.filter((x) => x.use === c && (x.fromTrip ?? 0) <= trip);
  const out = fits.find((x) => x.from === 'changan');
  if (out) return `可带${out.name}抵`;
  return fits.length ? `回程可带${fits[0].name}抵` : undefined;
}

/** Every kind of trouble the people picked so far cannot block, the likely ones first. Stays in sight while the list scrolls. */
function Watch({ game, trip, team }: { game: Game; trip: number; team: PersonId[] }) {
  const { expect } = situationOf(trip);
  const likely = (c: BlockCategory) => expect.includes(c);
  const open = TROUBLES.filter((c) => !team.some((p) => statsOf(game, p).blocks.includes(c))).sort((a, b) => Number(likely(b)) - Number(likely(a)));
  return (
    <div className="xs-watch xs-small" role="status">
      {open.length ? <b>没人挡</b> : <b className="xs-ok">✓ 四种灾都有人挡</b>}
      {open.map((c) => {
        const good = remedy(c, trip);
        return (
          <span key={c} className="xs-watch__one">
            <span className={`xs-chip xs-chip--${c}`}>{CATEGORY_NAME[c]}</span>
            {(likely(c) || good) && (
              <span className="xs-muted">
                （{likely(c) && <b className="xs-bad">这趟多见</b>}
                {likely(c) && good && '，'}
                {good}）
              </span>
            )}
          </span>
        );
      })}
    </div>
  );
}

function Draft({ game, onDone }: { game: Game; onDone: (team: PersonId[]) => void }) {
  const [team, setTeamState] = useState<PersonId[]>([]);
  const guide = useGuides(storage, DRAFT_GUIDES);
  const toggle = (id: PersonId) => setTeamState((t) => (t.includes(id) ? t.filter((x) => x !== id) : t.length < 3 ? [...t, id] : t));
  return (
    <div className="xs-page">
      {guide.node}
      <h2>挑 3 位伙伴</h2>
      <SituationBox trip={1} />
      <p className="xs-note">
        拿不准就选标「推荐」的三位：挡天气、挡盗匪，还能多装货。
      </p>
      <details className="xs-about">
        <summary>技能格和受伤的规则</summary>
        <p>
          卡上写着每人「能挡」哪类坏事，和他有几格「技能格」：每格挡一次，受伤掉一格；到了撒马尔罕补回一格，回到长安补满。受伤的人到站就好；再伤一次就病倒离队，下一趟也去不了。驼夫和工匠不挡灾，本事是多装货。3
          个人挡不全，看清时局再押重点。
        </p>
      </details>
      <div className="xs-list">
        {PEOPLE.filter((p) => met(game, p.id)).map((p) => (
          <PersonCard key={p.id} game={game} id={p.id} picked={team.includes(p.id)} onToggle={() => toggle(p.id)} tag={SUGGESTED.includes(p.id) ? '推荐' : undefined} />
        ))}
      </div>
      <div className="xs-sticky">
        <Watch game={game} trip={1} team={team} />
        <button type="button" className="xs-btn xs-btn--primary" disabled={team.length !== 3} onClick={() => onDone(team)}>
          {team.length === 3 ? '就是他们了，去装货' : `已选 ${team.length}/3`}
        </button>
      </div>
    </div>
  );
}

function Load({ game, onDone, onBack, onSkip }: { game: Game; onDone: (g: Game) => void; onBack?: () => void; onSkip?: () => void }) {
  const [cargo, setCargo] = useState<Partial<Record<GoodId, number>>>({});
  const tribute = tributeLoads(game);
  const useKnown = goodsUseKnown(game);
  const useful = useKnown ? goodsHere(game).find((x) => x.use) : undefined;
  const guide = useGuides(storage, loadGuides(game, { use: useful?.use && CATEGORY_NAME[useful.use], team: game.trip < 1 && game.dir === 'out' && game.team.length > 0, lux: luxOpen(game), fresh: game.trip >= 6, tribute: tribute > 0 }));
  const [story, setStory] = useState<GoodId | null>(null);
  const [skipping, setSkipping] = useState(false);
  const cap = capacity(game) - tribute;
  const goods = goodsHere(game);
  const used = loadCount(cargo);
  const horses = cargoCount(cargo) - used;
  const cost = goods.reduce((a, x) => a + (cargo[x.id] ?? 0) * buyPrice(game, x.id), 0);
  const left = game.money - cost;
  const city = CITIES[game.pos];
  const lesson = practiceOf(game.trip);
  const other = CITIES[game.pos === 0 ? farCity(game) : 0];
  const food = foodCost(game) * farCity(game);
  const add = (k: GoodId, d: number) => setCargo((c) => ({ ...c, [k]: Math.max(0, (c[k] ?? 0) + d) }));
  const tour = useLoadTour(guide, 'load-tap', used + horses > 0, {
    supplies: '每点一下，就买一驮装上驼队。',
    aboard: '点一下就拿下来。虚线空格是还能装的驮位。',
  });
  const market = MARKETS.find((m) => m.buy && Object.keys(m.buy).some((k) => game.buyMult[k as GoodId]));
  return (
    <div className="xs-page">
      {guide.node}
      {tour.scrim}
      <h2>
        在{city.name}装货 <span className="xs-muted">{tripName(game.trip)} · {game.dir === 'out' ? '去程' : '回程'}</span>
      </h2>
      {onBack && (
        <button type="button" className="xs-btn xs-back" onClick={onBack}>
          ← 返回{game.before?.phase === 'draft' ? '挑人' : '整顿'}（装的货不保留）
        </button>
      )}
      {lesson && game.dir === 'out' && <SituationBox trip={game.trip} />}
      {onSkip && (
        <button type="button" className="xs-btn xs-back" onClick={() => setSkipping(true)}>
          跳过学艺，直接接手驼队
        </button>
      )}
      {skipping && onSkip && (
        <div className="xs-modal" role="dialog" aria-modal="true" aria-labelledby="xs-skip-title">
          <div className="xs-modal__box">
            <h3 id="xs-skip-title">跳过学艺？</h3>
            <p className="xs-guide-body">
              现在的 {game.money} 银钱是师傅的，不带走。接手驼队时，你有自己的本钱 {modeOf(game).start}。
            </p>
            <button type="button" className="xs-btn xs-btn--primary" onClick={() => setSkipping(false)}>
              接着学
            </button>
            <button type="button" className="xs-btn" onClick={onSkip}>
              跳过
            </button>
          </div>
        </div>
      )}
      {market && <p className="xs-note">行情：{market.name}，西货买价涨了三成。</p>}
      {tribute > 0 && (
        <div className="xs-situ">
          <div className="xs-situ__head">
            <span className="xs-muted xs-small">第 {game.trip} 趟 · 占 {tribute} 驮位</span>
            <b>{TRIBUTE.title}</b>
          </div>
          <div>{TRIBUTE.text}</div>
          <div>
            <GoodName emoji={GOOD.gong.emoji} name={GOOD.gong.name} open={story === 'gong'} onToggle={() => setStory(story === 'gong' ? null : 'gong')} />
          </div>
          {story === 'gong' && <GoodStory story={STORIES.gong} />}
          <div className="xs-small xs-muted">史实：{TRIBUTE.history}</div>
        </div>
      )}
      {levyOn(game) === 'slots' && <p className="xs-note xs-bad">安西都护府征调：去程让出 {LEVY.slots} 驮位替官军运粮，回程就空出来了。</p>}
      {!!game.goneNow?.length && (
        <p className="xs-note xs-bad">
          {game.goneNow.map((p) => PERSON[p].name).join('、')}等了几趟都没轮上，另投别家驼队去了。
        </p>
      )}
      <Hold
        kind="camels"
        room={
          <>
            驮位 <b>{used + tribute}</b>/{cap + tribute}
            {horses > 0 && ` · 马 ${horses} 匹`}
          </>
        }
        money={
          <>
            银钱 <b>{left}</b>
          </>
        }
        cap={cap + tribute}
        goods={[
          ...(tribute ? [{ id: 'gong', emoji: GOOD.gong.emoji, n: tribute, act: GOOD.gong.name, free: false }] : []),
          ...goods.filter((x) => cargo[x.id]).map((x) => ({ id: x.id, emoji: x.emoji, n: cargo[x.id]!, act: `拿下一驮${x.name}`, free: true, walks: !!x.horse })),
        ]}
        hint={used + horses ? '点驼队上的货，拿下来' : '点下面的货源，装上驼队'}
        tip={tour.aboard}
        onTake={(k) => add(k as GoodId, -1)}
      />
      <p className="xs-small xs-muted">到{other.name}全部卖掉。单程粮水约 {food} 银钱，记得留一点。</p>
      {luxChance(cargo) > 0 && (
        <p className="xs-small xs-bad">
          这一驮队里贵货占 {Math.round((luxChance(cargo) / LUX_MAX_CHANCE) * 100)}%，每段路约 {Math.round(luxChance(cargo, escortOn(game)) * 100)}% 会多来一张招眼牌{escortOn(game) ? '（张怀义押镖，已减半）' : ''}。
        </p>
      )}
      {tour.supplies}
      <div className={`xs-goods${used + horses ? '' : ' xs-goods--call'}${tour.step === 1 ? ' xs-lit' : ''}`}>
        {goods.map((x) => {
          const n = cargo[x.id] ?? 0;
          const price = buyPrice(game, x.id);
          const stock = stockOf(game, x.id);
          const sold = stock !== undefined && n >= stock;
          const space = Math.min(stock === undefined ? Infinity : stock - n, x.horse ? Infinity : cap - used);
          const full = space <= 0;
          const more = Math.max(0, Math.min(space, Math.floor(left / price)));
          return (
            <GoodTile
              key={x.id}
              emoji={x.emoji}
              name={x.name}
              open={story === x.id}
              onToggle={() => setStory(story === x.id ? null : x.id)}
              chips={
                (x.lux || (x.use && useKnown) || x.fragile || x.buddhist || x.horse) && (
                  <>
                    {x.lux && <span className="xs-chip xs-chip--lux">招眼</span>}
                    {x.fragile && <span className="xs-chip xs-chip--lux">易碎</span>}
                    {x.use && useKnown && <span className={`xs-chip xs-chip--${x.use}`}>可抵{CATEGORY_NAME[x.use]}</span>}
                    {x.buddhist && <span className="xs-chip xs-chip--good">佛教徒加价</span>}
                    {x.horse && <span className="xs-chip xs-chip--good">不占驮位</span>}
                  </>
                )
              }
              price={
                <>
                  买 {price} · {other.name}约 <b className="xs-ok">{sellGuess(game, x.id)}</b>
                </>
              }
              more={
                <>
                  {x.use && useKnown && <div className="xs-ok">用途：{x.useText}</div>}
                  {x.special && <div className="xs-small xs-ok">特点：{x.special}</div>}
                  {x.lux && <div className="xs-small xs-bad">招眼：混在普通货里越少越不显眼，占得越多越容易引来盗匪和官府。</div>}
                  <div className="xs-muted xs-small">{x.note}</div>
                  <GoodStory story={STORIES[x.id]} />
                </>
              }
            >
              <Units
                emoji={x.emoji}
                name="货源"
                n={more}
                act={`多装一驮${x.name}`}
                free={more}
                empty={sold ? '最多带这些' : full ? '驮位满了' : '钱不够'}
                onMove={() => add(x.id, 1)}
              />
            </GoodTile>
          );
        })}
      </div>
      {lesson && <p className="xs-small xs-muted">学艺时每样货最多 {PRACTICE_STOCK} 驮。</p>}
      {!lesson && !luxOpen(game) && <p className="xs-small xs-muted">名贵货（织成锦袍、瑟瑟）要到第 3 趟才有人肯卖给你。</p>}
      {luxOpen(game) && game.trip < 6 && <p className="xs-small xs-muted">第 6 趟起还会有新货上市。</p>}
      {game.team.length > 0 && <TeamBrief game={game} />}
      <button type="button" className="xs-btn xs-btn--small" onClick={() => guide.show('load-tap')}>
        怎么装货？
      </button>
      {lesson && game.team.length > 0 && game.dir === 'out' && (
        <button type="button" className="xs-btn xs-btn--small" onClick={() => guide.show('practice-team')}>
          这三个人会什么？
        </button>
      )}
      <div className="xs-sticky">
        <button
          type="button"
          className={used || horses ? 'xs-btn xs-btn--primary xs-next' : 'xs-btn'}
          onClick={() => {
            const clean = Object.fromEntries(Object.entries(cargo).filter(([, v]) => v)) as Game['cargo'];
            onDone({ ...game, cargo: clean, money: left, purse: game.money });
          }}
        >
          {used || horses ? `装 ${used} 驮${horses ? `、带 ${horses} 匹马` : ''}出发` : '不带货，空驮出发'}
        </button>
      </div>
    </div>
  );
}

const WALK_MS = 1100;
const CARD_MS = 1300;

/** How long the card on which goods settled the trouble is seen before the pop-up about it. */
const GOODS_LOOK_MS = 1000;

function Travel({ game, onDone }: { game: Game; onDone: (g: Game) => void }) {
  const [leg] = useState(() => runLeg(game));
  const r: LegResult = leg.result;
  // The game after the leg; a barter taken on the way changes it.
  const [next, setNext] = useState(leg.next);
  const [decided, setDecided] = useState<Record<number, boolean>>({});
  const [t, setT] = useState(0);
  const [card, setCard] = useState(-1);
  const [auto, setAuto] = usePersistentState(storage, 'auto-v1', false);
  const [showLog, setShowLog] = useState(false);
  const [joined, setJoined] = useState<PersonId | null>(null);
  const now = r.cards[card];
  // Goods settled the trouble: leave a moment to see the card, then say what happened on top of it.
  const [lookedAt, setLookedAt] = useState(-1);
  const byGoods = now?.blockedBy === 'goods';
  useEffect(() => {
    if (!byGoods) return;
    const id = setTimeout(() => setLookedAt(card), GOODS_LOOK_MS);
    return () => clearTimeout(id);
  }, [byGoods, card]);
  const told = byGoods && lookedAt === card ? now : r.cards[card - 1];
  const saved = told?.blockedBy === 'goods' ? EVENTS.find((e) => e.id === told.card) : undefined;
  const [tale, setTale] = usePersistentState(storage, 'card-tale-v1', false);
  const guide = useGuides(storage, travelGuides({ card: !!now && !now.offer && !now.recruit && game.team.length > 0, offer: !!now?.offer, recruit: !!now?.recruit, use: saved && CATEGORY_NAME[saved.cat], practice: game.trip < 1 }));
  const paused = showLog || guide.open;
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
      let v = Math.min(1, tRef.current + dt / WALK_MS);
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
          onDone(next);
        }
        return;
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [paused, walking, card, next, onDone]);

  useEffect(() => {
    if (!auto || paused || card < 0 || card >= r.cards.length) return;
    // A barter waits for the player's answer, even on auto.
    if ((r.cards[card].offer || r.cards[card].recruit) && !(card in decided)) return;
    const id = setTimeout(() => setCard((c) => c + 1), CARD_MS);
    return () => clearTimeout(id);
  }, [auto, card, paused, r.cards, decided]);
  const pick = (p: PersonId) => {
    setNext((n) => recruit(n, p));
    setDecided((d) => ({ ...d, [card]: true }));
    setJoined(p);
  };
  const answer = (take: boolean) => {
    const o = r.cards[card]?.offer;
    if (!o) return;
    if (take) setNext((n) => barter(n, o));
    setDecided((d) => ({ ...d, [card]: take }));
  };

  const pos = along(path, t);
  const shown = Math.min(card, r.cards.length - 1);
  const show = card >= 0 && card < r.cards.length ? r.cards[card] : null;
  const ev = show ? EVENTS.find((e) => e.id === show.card)! : null;
  const g = game;
  const s = season(g.month + (t > 0.5 ? 1 : 0));
  const hereIdx = t >= 1 ? r.to : -1;

  return (
    <div className="xs-travel">
      {guide.node}
      <Strip from={r.from} to={r.to} t={t} />
      <div className="xs-map">
        <MapView at={pos.at} facing={r.to > r.from ? 1 : -1} camels={Math.max(1, cargoCount(g.cargo))} activeLeg={i} visited={hereIdx} />
        <div className="xs-map__leg">
          {LEG_NAME[i]} · {CITIES[r.from].name} → {CITIES[r.to].name}
          {perilsOn(g, i + 1).length > 0 && <span className="xs-chip xs-chip--bandit xs-peril">险段</span>}
        </div>
        {ev && show && show.offer && (
          <div className="xs-card xs-card--good">
            <span className="xs-card__head">
              <span className="xs-chip xs-chip--good">以货易货</span>
              <b>{ev.name}</b>
              <span className="xs-muted xs-small">
                {card + 1}/{r.cards.length}
              </span>
            </span>
            <span className="xs-card__text">{ev.text}</span>
            <span className="xs-card__result">
              <span>{show.outcome}。{GOOD[show.offer.get].note}到终点照样能卖。</span>
            </span>
            <span className="xs-card__hist">史实：{ev.history}</span>
            {card in decided ? (
              <button type="button" className="xs-btn" onClick={() => setCard((c) => c + 1)}>
                {decided[card] ? '换了' : '没换'} · 继续 ▸
              </button>
            ) : (
              <span className="xs-offer">
                <button type="button" className="xs-btn xs-btn--primary" onClick={() => answer(true)}>
                  换
                </button>
                <button type="button" className="xs-btn" onClick={() => answer(false)}>
                  不换
                </button>
              </span>
            )}
          </div>
        )}
        {ev && show && show.recruit && (
          <div className="xs-card xs-card--good">
            <span className="xs-card__head">
              <span className="xs-chip xs-chip--good">入伙</span>
              <b>{ev.name}</b>
              <span className="xs-muted xs-small">
                {card + 1}/{r.cards.length}
              </span>
            </span>
            <span className="xs-card__text">{ev.text}</span>
            {joined ? (
              <>
                <span className="xs-card__result">
                  <Portrait id={joined} size={28} />
                  <span>
                    {PERSON[joined].name}入伙了。这一趟他是第四个伙伴，以后整顿时也能选他。
                  </span>
                </span>
                <button type="button" className="xs-btn" onClick={() => setCard((c) => c + 1)}>
                  继续 ▸
                </button>
              </>
            ) : (
              <span className="xs-recruits">
                {show.recruit.map((p) => (
                  <button key={p} type="button" className="xs-recruit" onClick={() => pick(p)}>
                    <span className="xs-recruit__head">
                      <Portrait id={p} size={32} />
                      <b>
                        {PERSON[p].name} · {PERSON[p].role}
                      </b>
                    </span>
                    <span className="xs-small">{PERSON[p].pitch}</span>
                    <span className="xs-small xs-ok">
                      能挡{statsOf(game, p).blocks.map((b) => CATEGORY_NAME[b]).join('、')} · 技能格 {PERSON[p].slots}
                      {PERSON[p].perk ? ` · ${PERSON[p].perk}` : ''}
                    </span>
                  </button>
                ))}
              </span>
            )}
            <span className="xs-card__hist">史实：{ev.history}</span>
          </div>
        )}
        {ev && show && !show.offer && !show.recruit && (
          <div className={`xs-card xs-card--${show.tone}`}>
            <span className="xs-card__head">
              <span className={`xs-chip xs-chip--${ev.cat}`}>{CATEGORY_NAME[ev.cat]}</span>
              <b>{ev.name}</b>
              <span className="xs-muted xs-small">
                {card + 1}/{r.cards.length}
              </span>
            </span>
            {show.peril && <span className="xs-card__why xs-bad">多抽的一张：{show.peril}</span>}
            {show.scouted && <span className="xs-card__why">猎鹰探路，避开了「{show.scouted}」，重抽到这张</span>}
            {ev.who && ev.why && (
              <span className="xs-card__why">
                {ev.who.filter((p) => g.team.includes(p)).map((p) => (
                  <Portrait key={p} id={p} size={22} />
                ))}
                <span>{ev.why}</span>
              </span>
            )}
            <span className="xs-card__result">
              {show.blockedBy && show.blockedBy !== 'convoy' && show.blockedBy !== 'goods' && <Portrait id={show.blockedBy} size={28} />}
              <span>{show.outcome}</span>
            </span>
            {tale && (
              <>
                <span className="xs-card__text">{ev.text}</span>
                <span className="xs-card__hist">史实：{ev.history}</span>
              </>
            )}
            <span className="xs-card__row">
              <button type="button" className="xs-btn" aria-expanded={tale} onClick={() => setTale((v) => !v)}>
                {tale ? '收起故事 ▴' : '故事 ▾'}
              </button>
              <button type="button" className="xs-btn xs-btn--primary xs-next" onClick={() => setCard((c) => c + 1)}>
                继续 ▸
              </button>
            </span>
          </div>
        )}
        {showLog && (
          <div className="xs-logsheet" role="dialog" aria-label="路上日志">
            <div className="xs-logsheet__head">
              <b>这一程的路上</b>
              <button type="button" className="xs-btn xs-btn--small" onClick={() => setShowLog(false)}>
                关闭
              </button>
            </div>
            <TripLog entries={[...(g.log ?? []), ...r.cards.slice(0, Math.max(0, Math.min(card + 1, r.cards.length))).map((c) => ({ from: r.from, to: r.to, card: c.card, tone: c.tone, text: c.outcome }))]} />
          </div>
        )}
      </div>
      <Roster game={shown >= 0 && r.cards[shown]?.after ? { ...g, ...r.cards[shown].after } : g} season={s.name} />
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

function TripLog({ entries, done }: { entries: LogEntry[]; done?: boolean }) {
  if (!entries.length) return <p className="xs-muted xs-small">{done ? '一路平安，什么事也没有。' : '还没有遇到什么事。'}</p>;
  const groups: { key: string; title: string; items: LogEntry[] }[] = [];
  for (const e of entries) {
    const key = `${e.from}-${e.to}`;
    let grp = groups[groups.length - 1];
    if (!grp || grp.key !== key) {
      grp = { key, title: `${CITIES[e.from].name} → ${CITIES[e.to].name}`, items: [] };
      groups.push(grp);
    }
    grp.items.push(e);
  }
  return (
    <ol className="xs-log">
      {groups.map((grp) => (
        <li key={grp.key}>
          <div className="xs-log__leg">{grp.title}</div>
          <ul>
            {grp.items.map((e, k) => {
              const ev = e.card ? EVENTS.find((x) => x.id === e.card) : undefined;
              return (
                <li key={k} className={`xs-log__item xs-log__item--${e.tone}`}>
                  {ev && <span className={`xs-chip xs-chip--${ev.cat}`}>{CATEGORY_NAME[ev.cat]}</span>}
                  <span>
                    {ev && <b>{ev.name}：</b>}
                    {e.text}
                  </span>
                </li>
              );
            })}
          </ul>
        </li>
      ))}
    </ol>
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

function Slots({ game, id, full }: { game: Game; id: PersonId; full?: boolean }) {
  const total = slots(game, id);
  if (!total) return null;
  const left = full ? total : Math.min(total, chargesLeft(game, id));
  return (
    <span className="xs-slots" aria-label={`技能格 ${left}/${total}`}>
      {Array.from({ length: total }, (_, i) => (
        <i key={i} className={i < left ? 'xs-slot xs-slot--on' : 'xs-slot'} />
      ))}
    </span>
  );
}

/** One line per person: how the caravan stands before a journey. Leaving Chang'an everyone is fresh. */
function TeamBrief({ game }: { game: Game }) {
  const act = active(game);
  const out = game.dir === 'out';
  return (
    <div className="xs-brief">
      <span className="xs-small xs-muted">{out ? '队伍 · 都歇好了' : '队伍 · 伤已养好，各多挡 1 次'}</span>
      <div className="xs-brief__row">
        {game.team.map((p) => {
          const sick = !act.includes(p);
          return (
            <span key={p} className={sick ? 'xs-brief__p xs-member--rest' : 'xs-brief__p'}>
              <Portrait id={p} size={28} dim={sick} />
              <span className="xs-small">
                {PERSON[p].name}
                <br />
                {sick ? <span className="xs-bad">病倒离队</span> : slots(game, p) ? (
                  <>
                    <Slots game={game} id={p} full={out} /> <span className="xs-muted">还能挡 {out ? slots(game, p) : chargesLeft(game, p)} 次</span>
                  </>
                ) : <span className="xs-muted">驮位 +{statsOf(game, p).cargo}</span>}
              </span>
            </span>
          );
        })}
      </div>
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
          <b className="xs-ok">我</b>
        </span>
        {practiceOf(game.trip) && (
          <span className="xs-member">
            <Portrait id="master" size={40} />
            <span>师傅</span>
          </span>
        )}
        {game.team.map((p) => {
          const resting = !act.includes(p);
          const hurt = !resting && !!game.hurt[p];
          return (
            <span key={p} className={resting ? 'xs-member xs-member--rest' : hurt ? 'xs-member xs-member--hurt' : 'xs-member'}>
              <span className="xs-member__face">
                <Portrait id={p} size={40} dim={resting} />
                {hurt && <span className="xs-badge xs-badge--hurt">伤</span>}
                {resting && <span className="xs-badge xs-badge--rest">病</span>}
              </span>
              <span>{resting ? '病倒离队' : hurt ? '受伤·再伤就病倒' : PERSON[p].role}</span>
              {!resting && <Slots game={game} id={p} />}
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
          {game.trip < 1 ? tripName(game.trip) : `第 ${game.trip}/${TRIPS} 趟`}
        </span>
        <span>{when}</span>
      </div>
    </div>
  );
}

function SituationBox({ trip }: { trip: number }) {
  const s = situationOf(trip);
  const lesson = trip < 1;
  return (
    <div className="xs-situ">
      <div className="xs-situ__head">
        <span className="xs-muted xs-small">{lesson ? tripName(trip) : `第 ${trip} 趟时局`}</span>
        <b>{s.title}</b>
      </div>
      <div>{s.text}</div>
      {s.expect.length > 0 && (
        <div className="xs-situ__expect">
          {lesson ? '会碰上：' : '多见：'}
          {s.expect.map((c) => (
            <span key={c} className={`xs-chip xs-chip--${c}`}>
              {CATEGORY_NAME[c]}
            </span>
          ))}
          {!lesson && <span className="xs-small xs-muted">别的灾也会来</span>}
          {s.fine ? <span className="xs-small">官府罚钱每次多 {s.fine}</span> : null}
        </div>
      )}
      {s.backText && <div className="xs-small xs-bad">{s.backText}</div>}
      {s.rough ? <div className="xs-small xs-bad">世道乱：每段路有 {Math.round(s.rough * 10)} 成可能多一件坏事。</div> : null}
      {s.perils && (
        <ul className="xs-perils xs-small">
          {s.perils.map((p) => (
            <li key={p.legs.join() + p.cat + (p.dir ?? '')}>
              <b>险段</b> {p.legs.map((l) => LEG_NAME[l - 1]).join('、')}
              {p.dir ? (p.dir === 'out' ? '（去程）' : '（回程）') : ''}：每段多抽一张{CATEGORY_NAME[p.cat]}牌。{p.why}。
            </li>
          ))}
        </ul>
      )}
      <details className="xs-about">
        <summary>史实</summary>
        <p>{s.history}</p>
      </details>
    </div>
  );
}

function SaleView({ game, onDone }: { game: Game; onDone: () => void }) {
  const sale = game.sale!;
  const guide = useGuides(storage, SALE_GUIDES);
  const [story, setStory] = useState<GoodId | null>(null);
  const market = MARKETS.find((m) => m.id === sale.market)!;
  const city = CITIES[sale.city];
  const last = sale.city === 0 && game.trip >= TRIPS;
  const purse = game.money + sale.total + (sale.city === 0 ? shopIncome(game) : 0);
  const mine = handover(game, purse);
  const gain = game.purse === undefined ? undefined : game.money + sale.total - game.purse;
  return (
    <div className="xs-page">
      {guide.node}
      <h2>
        到了{city.name} <span className="xs-muted">{city.sub}</span>
      </h2>
      <p className="xs-muted">{city.note}</p>
      <details className="xs-logbox" open>
        <summary>这一程的路上（{(game.log ?? []).filter((e) => e.card).length} 件事）</summary>
        <TripLog entries={game.log ?? []} done />
      </details>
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
              <Fragment key={l.good}>
                <tr>
                  <td>
                    <GoodName emoji={GOOD[l.good].emoji} name={GOOD[l.good].name} open={story === l.good} onToggle={() => setStory(story === l.good ? null : l.good)} />
                  </td>
                  <td>{l.count}</td>
                  <td>{l.price}</td>
                  <td>{l.count * l.price}</td>
                </tr>
                {story === l.good && (
                  <tr>
                    <td colSpan={4}>
                      <GoodStory story={STORIES[l.good]} />
                    </td>
                  </tr>
                )}
              </Fragment>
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
        {gain !== undefined && (
          <span className={gain >= 0 ? 'xs-ok' : 'xs-bad'}>
            这一程{gain >= 0 ? '净赚' : '净亏'} <b>{Math.abs(gain)}</b>
          </span>
        )}
        <span>
          现有银钱 <b>{purse}</b>
        </span>
      </div>
      {mine && (
        <div className="xs-note xs-brief__p">
          <Portrait id="master" size={40} />
          <span>
            师傅说：「买卖和人都交给你了。」他收回自己的本钱，留给你铺子和 {mine.start} 银钱{mine.share > 0 && `，这趟学艺再分你 ${mine.share}`}。
          </span>
        </div>
      )}
      <div className="xs-sticky">
        <button type="button" className="xs-btn xs-btn--primary xs-next" onClick={onDone}>
          {sale.city !== 0 ? '装西货回长安' : last ? '看八趟的结果' : mine ? '接手铺子和驼队' : game.trip < 1 ? '跟师傅再走一趟' : '回铺子整顿'}
        </button>
      </div>
    </div>
  );
}

/** Tutorial for the first time the caravan is back in Chang'an. */
function Camp({ game, onChange, onDone }: { game: Game; onChange: (g: Game) => void; onDone: (g: Game, team: PersonId[]) => void }) {
  const [g, setG] = useState(() => enterCamp(game));
  // Save the camp at once so a reload keeps who is away.
  useEffect(() => {
    if (g !== game && game.campTrip !== game.trip) onChange(g);
  }, [g, game, onChange]);
  const canLearn = PEOPLE.some((p) => met(g, p.id) && canUpgrade(g, p.id).ok);
  // Until the first upgrade ever, the choices that can be taken stand out.
  const novice = PEOPLE.every((p) => g.level[p.id] === 1);
  const guide = useGuides(
    storage,
    campGuides({
      first: game.trip < 1,
      upgrade: canLearn,
      peril: !!situationOf(game.trip + 1).perils,
      seat: game.trip >= SEAT_FROM_TRIP && !g.seat,
      levy: game.trip + 1 === LEVY.trip,
    }),
  );
  const [riskSeen, setRiskSeen] = useState(false);
  const [team, setTeamState] = useState<PersonId[]>(() => g.team);
  const trip = game.trips[game.trips.length - 1];
  // Never more seats than people who can go, or the caravan could not leave.
  const size = Math.min(teamSize(g), PEOPLE.filter((p) => met(g, p.id) && !unavailable(g).includes(p.id)).length);
  const toggle = (id: PersonId) => setTeamState((t) => (t.includes(id) ? t.filter((x) => x !== id) : t.length < size ? [...t, id] : t));
  const needLevy = game.trip + 1 === LEVY.trip;
  const pickLevy = (levy: 'slots' | 'person') => {
    const next = { ...g, levy };
    setG(next);
    onChange(next);
  };
  const doBuySeat = () => {
    const next = buySeat(g);
    setG(next);
    onChange(next);
  };
  const doUpgrade = (p: PersonId, choice: string) => {
    const next = upgrade(g, p, choice);
    setG(next);
    onChange(next);
  };
  return (
    <div className="xs-page">
      <h2>回到长安，整顿驼队</h2>
      {guide.node}
      {!guide.open && !riskSeen && atRisk(g).length > 0 && (
        <div className="xs-modal" role="dialog" aria-modal="true" aria-labelledby="xs-risk-title">
          <div className="xs-modal__box">
            <h3 id="xs-risk-title">有人等不下去了</h3>
            {atRisk(g).map((p) => (
              <p key={p} className="xs-brief__p">
                <Portrait id={p} size={32} />
                <span>
                  {PERSON[p].name}已经连续 {g.bench?.[p] ?? BENCH_LIMIT} 趟没被带上了。这一趟再不带，{PERSON[p].name}就另投别家驼队，不回来了。
                </span>
              </p>
            ))}
            <button type="button" className="xs-btn xs-btn--primary" onClick={() => setRiskSeen(true)}>
              知道了
            </button>
          </div>
        </div>
      )}
      {g.away && (
        <div className="xs-situ">
          <div className="xs-situ__head">
            <span className="xs-muted xs-small">家里有事 · {PERSON[g.away].name}这一趟去不了</span>
            <b>{AWAY[g.away].title}</b>
          </div>
          <div>{AWAY[g.away].text}</div>
          <div className="xs-small xs-muted">史实：{AWAY[g.away].history}</div>
        </div>
      )}
      <div className="xs-stats">
        <span>
          {tripName(game.trip)}挡住 <b>{trip?.blocked ?? 0}</b> 次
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
        <span>{g.recovering?.length ? `${g.recovering.map((p) => PERSON[p].name).join('、')}在养病，这一趟去不了` : '大家都好好的'}</span>
      </div>
      <SituationBox trip={game.trip + 1} />
      {needLevy && (
        <div className="xs-situ">
          <div className="xs-situ__head">
            <span className="xs-muted xs-small">第 {LEVY.trip} 趟出发前要选</span>
            <b>{LEVY.title}</b>
          </div>
          <div>{LEVY.text}</div>
          <div className="xs-levy">
            <button type="button" className={g.levy === 'slots' ? 'xs-btn xs-btn--primary' : 'xs-btn'} aria-pressed={g.levy === 'slots'} onClick={() => pickLevy('slots')}>
              去程让出 {LEVY.slots} 驮位
            </button>
            <button type="button" className={g.levy === 'person' ? 'xs-btn xs-btn--primary' : 'xs-btn'} aria-pressed={g.levy === 'person'} onClick={() => pickLevy('person')}>
              派一人随军
            </button>
          </div>
          <div className="xs-small xs-muted">史实：{LEVY.history}</div>
        </div>
      )}
      {game.trip >= SEAT_FROM_TRIP && (
        <div className="xs-pool">
          {g.seat ? (
            <span>
              <b>添了一峰骆驼</b>：驼队从此能带 4 个人，还多装 {SEAT_CARGO} 驮。
            </span>
          ) : (
            <>
              <span>
                <b>添一峰骆驼</b> · {SEAT_COST} 银钱
              </span>
              <span className="xs-small xs-muted">买一峰好骆驼，配齐鞍具、水囊和帐篷，驼队从此多带一个人，骆驼本身还能多驮 {SEAT_CARGO} 驮货（只能买一次）。买了就少了本钱装货。</span>
              <button type="button" className="xs-btn" disabled={!canBuySeat(g)} onClick={doBuySeat}>
                {canBuySeat(g) ? `花 ${SEAT_COST} 买下` : `钱不够，还差 ${SEAT_COST - g.money}`}
              </button>
            </>
          )}
        </div>
      )}
      <div className="xs-pool">
        <span>
          公共阅历 <b>{g.pool}</b>
        </span>
        <span className="xs-small xs-muted">谁都能用。升级先花本人的阅历，不够再从这里补。</span>
        {upgradedInCamp(g) && (
          <button
            type="button"
            className="xs-btn xs-back"
            onClick={() => {
              const next = resetUpgrades(g);
              setG(next);
              onChange(next);
            }}
          >
            重置这次的升级
          </button>
        )}
      </div>
      <details className="xs-about">
        <summary>换人和阅历的规则</summary>
        <p>
          可以换人（换下的人保留等级和阅历）。升级时二选一；离开长安之前，可以「重置这次的升级」重新分配。每走完一个来回，公共阅历 +{POOL_PER_TRIP}，同行的人各 +{MEMBER_XP}；谁挡住一次坏事，谁再 +1；驼夫、工匠每个单程平安运到 {CARRY_XP_LOADS} 驮货 +1。升满级的人再得的阅历归公共。
        </p>
      </details>
      <div className={novice ? 'xs-list xs-list--learn' : 'xs-list'}>
        {PEOPLE.filter((p) => met(g, p.id)).map((p) => {
          const u = canUpgrade(g, p.id);
          return (
            <PersonCard
              key={p.id}
              game={g}
              id={p.id}
              picked={team.includes(p.id)}
              onToggle={() => toggle(p.id)}
              tag={game.trip < 1 && SUGGESTED.includes(p.id) ? '推荐' : undefined}
              disabled={unavailable(g).includes(p.id)}
              extra={
                <>
                  {g.recovering?.includes(p.id) && <div className="xs-person__warn xs-small xs-bad">养病中，这一趟不能同行（可以照样升级）</div>}
                  {g.away === p.id && <div className="xs-person__warn xs-small xs-bad">{AWAY[p.id].title}，这一趟不能同行（可以照样升级）</div>}
                  {atRisk(g).includes(p.id) && <div className="xs-person__warn xs-small xs-bad">连续 {g.bench?.[p.id]} 趟没被带上，这一趟再不带就走了</div>}
                </>
              }
              learn={{
                ready: u.ok,
                body: (
                  <div className="xs-up">
                    <div className="xs-up__head">
                      <span className="xs-small">本人阅历 {g.xp[p.id]}</span>
                      <span className="xs-small xs-muted">
                        {u.cost ? `升 ${g.level[p.id] + 1} 级要 ${u.cost} 阅历，二选一：` : '已满级'}
                      </span>
                    </div>
                    {u.options?.map((o) => (
                      <button key={o.id} type="button" className="xs-opt" disabled={!u.ok} onClick={() => doUpgrade(p.id, o.id)}>
                        <b>{o.name}</b>
                        <span>{o.text}</span>
                      </button>
                    ))}
                  </div>
                ),
              }}
            />
          );
        })}
      </div>
      <div className="xs-sticky">
        <Watch game={g} trip={game.trip + 1} team={team} />
        <button type="button" className="xs-btn xs-btn--primary" disabled={team.length !== size || (needLevy && !g.levy)} onClick={() => onDone(g, team)}>
          {needLevy && !g.levy ? '先回应安西的征调' : team.length === size ? `第 ${game.trip + 1} 趟，去装货` : team.length > size ? `多了 ${team.length - size} 人，只能带 ${size} 个` : `已选 ${team.length}/${size}`}
        </button>
      </div>
    </div>
  );
}

/** Light-hearted titles for the end screen; each goes to whoever leads in one count. */
function endAwards(game: Game): { title: string; who: PersonId; value: string; note: string }[] {
  const sum = (pick: (t: Game['trips'][number]) => Partial<Record<PersonId, number>> | undefined) => {
    const out: Partial<Record<PersonId, number>> = {};
    for (const t of game.trips) for (const [p, k] of Object.entries(pick(t) ?? {})) out[p as PersonId] = (out[p as PersonId] ?? 0) + (k ?? 0);
    return out;
  };
  const top = (m: Partial<Record<PersonId, number>>) => {
    const ps = (Object.keys(m) as PersonId[]).filter((p) => (m[p] ?? 0) > 0).sort((a, b) => (m[b] ?? 0) - (m[a] ?? 0));
    return ps.length ? { who: ps[0], n: m[ps[0]] ?? 0 } : undefined;
  };
  const trips: Partial<Record<PersonId, number>> = {};
  for (const t of game.trips) for (const p of t.team ?? []) trips[p] = (trips[p] ?? 0) + 1;
  const level: Partial<Record<PersonId, number>> = {};
  for (const p of PEOPLE) if (met(game, p.id) || game.level[p.id] > 1) level[p.id] = game.level[p.id] * 100 + (game.xp[p.id] ?? 0);
  const list: { title: string; who: PersonId; value: string; note: string }[] = [];
  const add = (title: string, r: { who: PersonId; n: number } | undefined, value: (n: number) => string, note: string) => {
    if (r) list.push({ title, who: r.who, value: value(r.n), note });
  };
  add('老资格', top(trips), (n) => `跟了 ${n} 趟`, '出勤最多，驼铃一响就在');
  const lv = top(level);
  if (lv && game.level[lv.who] > 1) add('阅历最深', { who: lv.who, n: game.level[lv.who] }, (n) => `升到 ${n} 级`, '走得越久，懂得越多');
  add('倒霉蛋', top(sum((t) => t.hurtBy)), (n) => `受伤 ${n} 次`, '坏事总爱找上他');
  add('招财', top(sum((t) => t.lootBy)), (n) => `缴获 ${n} 银钱`, '挡灾还顺手捞一笔');
  add('故事最多', top(sum((t) => t.storyBy)), (n) => `碰上 ${n} 件自己的事`, '一路上总有人认得他');
  return list;
}

function End({ game, best, onRestart, onPickMode }: { game: Game; best: Best | null; onRestart: () => void; onPickMode: () => void }) {
  const n = net(game);
  const r = rating(n);
  const mode = modeOf(game);
  // A trip's gain: money back in Chang'an minus money on leaving it (so camp spending, like a camel, is not counted).
  const profits = game.trips.map((t) => (t.endMoney === undefined ? undefined : t.endMoney - t.startMoney));
  const known = profits.filter((x): x is number => x !== undefined);
  const bestI = known.length ? profits.indexOf(Math.max(...known)) : -1;
  const worstI = known.length ? profits.indexOf(Math.min(...known)) : -1;
  const byWho: Partial<Record<PersonId, number>> = {};
  let goods = 0;
  for (const t of game.trips) {
    for (const [p, k] of Object.entries(t.blockedBy ?? {})) byWho[p as PersonId] = (byWho[p as PersonId] ?? 0) + (k ?? 0);
    goods += t.goodsUsed ?? 0;
  }
  const ranks = (Object.keys(byWho) as PersonId[]).sort((a, b) => (byWho[b] ?? 0) - (byWho[a] ?? 0));
  const hit = game.trips.reduce((a, t) => a + t.hit, 0);
  const awards = endAwards(game);
  const lost = game.trips.reduce((a, t) => a + t.lostCargo, 0);
  return (
    <div className="xs-page xs-end">
      <div className="xs-hero">
        <div className="xs-hero__sub">八趟走完 · {mode.name}</div>
        <div className="xs-hero__title">{r.name}</div>
      </div>
      <p>{r.text}</p>
      <div className="xs-stats">
        <span>
          本钱 <b>{mode.start}</b>
        </span>
        <span>
          现在 <b>{game.money}</b>
        </span>
        <span>
          纯利 <b>{n}</b>
        </span>
      </div>
      <h3>每一趟</h3>
      <div className="xs-report">
        {game.trips.map((t, i) => {
          const p = profits[i];
          const sit = situationOf(i + 1);
          return (
            <div key={i} className={i === bestI ? 'xs-report__trip xs-report__trip--best' : i === worstI ? 'xs-report__trip xs-report__trip--worst' : 'xs-report__trip'}>
              <div className="xs-report__head">
                <b>第 {i + 1} 趟</b>
                <span className="xs-small xs-muted">{sit.title}</span>
                {p !== undefined && <b className={p >= 0 ? 'xs-ok' : 'xs-bad'}>{p >= 0 ? `+${p}` : p}</b>}
              </div>
              <div className="xs-small">
                {t.team && <span className="xs-muted">{t.team.map((x) => PERSON[x].name).join('、')} · </span>}
                挡住 {t.blocked} · 吃亏 {t.hit} · 丢货 {t.lostCargo} 驮
                {i === bestI && <span className="xs-ok"> · 最赚</span>}
                {i === worstI && i !== bestI && <span className="xs-bad"> · 最亏</span>}
              </div>
            </div>
          );
        })}
      </div>
      <h3>谁出力最多</h3>
      <div className="xs-report">
        {ranks.map((p) => (
          <div key={p} className="xs-report__who">
            <Portrait id={p} size={28} />
            <span>{PERSON[p].name}</span>
            <span className="xs-muted xs-small">挡住 {byWho[p]} 次</span>
          </div>
        ))}
        {goods > 0 && <p className="xs-small xs-muted">货物抵灾 {goods} 次。</p>}
        {!ranks.length && <p className="xs-small xs-muted">这一局没有记下谁挡了灾（旧存档）。</p>}
        <p className="xs-small xs-muted">
          八趟一共吃亏 {hit} 次，丢货 {lost} 驮。
        </p>
      </div>
      {awards.length > 0 && (
        <>
          <h3>驼队评选</h3>
          <div className="xs-awards">
            {awards.map((a) => (
              <div key={a.title} className="xs-award">
                <Portrait id={a.who} size={32} />
                <span className="xs-award__text">
                  <b>{a.title}</b>
                  <span className="xs-small">
                    {PERSON[a.who].name} · {a.value}
                  </span>
                  <span className="xs-small xs-muted">{a.note}</span>
                </span>
              </div>
            ))}
          </div>
        </>
      )}
      <p className="xs-muted">
        最后一趟的队伍：{game.team.map((p) => PERSON[p].name).join('、')}。
        {best && ` 最好成绩：纯利 ${best.net}（${best.rating}${best.mode ? ` · ${best.mode}` : ''}）。`}
      </p>
      <p className="xs-muted">评级：纯利 35000 以上萨宝之首，15000 以上大贾，赚了钱是行商，亏本是折本客。</p>
      {(game.mode ?? 'peace') === 'peace' && (
        <p className="xs-ok">
          「乱世」开放了：本钱只有 {MODES.chaos.start}，路上更险。点「换个年景」去试试。
        </p>
      )}
      <div className="xs-actions">
        <button type="button" className="xs-btn xs-btn--primary" onClick={onRestart}>
          再走一局（{mode.name}）
        </button>
        <button type="button" className="xs-btn" onClick={onPickMode}>
          换个年景
        </button>
      </div>
    </div>
  );
}

