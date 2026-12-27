import { tx } from '../../shared/i18n';
import { Fragment, lazy, Suspense, useEffect, useLayoutEffect, useRef, useState, type ReactNode } from 'react';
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
import { toTop } from './scroll';
import { STORIES } from './stories';
import './xingshang.css';

const storage = createStorage('xingshang');
const Venice = lazy(() => import('./venice/Venice'));
const Tea = lazy(() => import('./tea/Tea'));

const LEVELS = [
  { id: 1, title: tx('第一关', 'Level 1'), name: tx('开元驼队', 'Kaiyuan Caravan') },
  { id: 2, title: tx('第二关', 'Level 2'), name: tx('圣马可商船', 'Ship of St Mark') },
  { id: 3, title: tx('第三关', 'Level 3'), name: tx('万里茶道', 'The Tea Road') },
];

interface Best {
  net: number;
  rating: string;
  team: PersonId[];
  mode?: string;
}

/** Level picker around the games; each level keeps its own save. */
export default function App() {
  const [level, setLevel] = usePersistentState(storage, 'level-v1', 1);
  const [started, setStarted] = useState(false);
  const tabs = (
    <div className="xs-levels" role="group" aria-label={tx("选关", 'Choose a level')}>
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
      title={tx(`行商 · ${name}`, name)}
      actions={
        started && (
          <button type="button" className="xs-btn xs-btn--small" onClick={() => setStarted(false)}>{tx('选关', 'Choose a level')}</button>
        )
      }
    >
      <div className="xs-app">
        {level === 2 ? (
          <Suspense fallback={<p className="xs-page xs-muted">{tx('正在展开海图…', 'Unrolling the sea charts…')}</p>}>
            <Venice storage={storage} tabs={tabs} started={started} setStarted={setStarted} />
          </Suspense>
        ) : level === 3 ? (
          <Suspense fallback={<p className="xs-page xs-muted">{tx('正在装茶…', 'Loading the tea…')}</p>}>
            <Tea storage={storage} tabs={tabs} started={started} setStarted={setStarted} />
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
  const screen = started && game ? `${game.phase} ${game.trip} ${game.dir}` : 'cover';
  // Before the screen's own effects: a tutorial may scroll to what it points at.
  useLayoutEffect(toTop, [screen]);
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
        <div className="xs-hero__title">{tx('行商', 'Caravan')}</div>
        <div className="xs-hero__sub">{tx('第一关 · 开元驼队', 'Level 1 · Kaiyuan Caravan')}</div>
      </div>
      {tabs}
      <p>{tx('接手师傅的驼队，挑 3 位伙伴，往返撒马尔罕八趟，把钱赚回来。', 'Take over your master’s camel train, pick 3 companions, and make eight round trips to Samarkand for profit.')}</p>
      <details className="xs-about">
        <summary>{tx('背景与玩法', 'Background and how to play')}</summary>
        <p>{tx(<>
          唐朝开元、天宝年间，你是粟特人<b>康拂耽延</b>，跟着师傅学做买卖，后来接下他的驼队，成了长安西市的萨宝（萨宝是唐人对粟特商队首领的称呼）。
        </>, <>Tang China, the Kaiyuan and Tianbao eras. You are <b>Kang Fudanyan</b>, a Sogdian who learned trade from your master, took over his camel train and became a sabao in Chang’an’s Western Market (sabao is what the Tang called the head of a Sogdian caravan).</>)}</p>
        <p>{tx('从 6 位伙伴里挑 3 位，带着驼队从长安到撒马尔罕，往返八趟，第四趟还会在龟兹遇到想入伙的人。路上的盗匪、官府刁难、坏天气和疾病会自动发生，队里有对口的人就能挡住。', 'Pick 3 of 6 companions and lead the caravan from Chang’an to Samarkand and back eight times. On trip 4 you will meet someone in Kucha who wants to join. Bandits, officials, bad weather and disease strike on their own; the right person in the team can block them.')}</p>
        <p>{tx('事件牌上标「史实」的是真实历史。', '“History” on an event card marks real history.')}</p>
      </details>
      {best && (
        <p className="xs-muted">{tx(<>
          最好成绩：纯利 {best.net} 银钱 · {best.rating}
          {best.mode && ` · ${best.mode}`}
        </>, <>Best: net profit {best.net} silver · {best.rating}
          {best.mode && ` · ${best.mode}`}</>)}</p>
      )}
      <div className="xs-actions">
        {hasGame && (
          <button type="button" className="xs-btn xs-btn--primary" onClick={onContinue}>{tx('继续这一局', 'Continue this game')}</button>
        )}
      </div>
      <p className="xs-small xs-muted">{modes.length > 1 ? tx('新开一局，选一个年景：', 'New game, choose the times:') : tx('新开一局：', 'New game:')}</p>
      <div className="xs-modes">
        {modes.map((m) => (
          <button key={m} type="button" className="xs-btn xs-mode" onClick={() => onNew(m)}>
            <b>{MODES[m].name}</b>
            <span className="xs-small xs-muted">{tx(<>
              {MODES[m].text}{MODES[m].practice ? '自己上路时，' : ''}本钱 {MODES[m].start}。
            </>, <>{MODES[m].text}{MODES[m].practice ? ' On your own you' : ' You'} start with {MODES[m].start}.</>)}</span>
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
            <span className="xs-lv">{tx(<>{l} 级</>, <>Lv {l}</>)}</span>
            {tag && <span className="xs-chip xs-chip--good">{tag}</span>}
          </span>
          {st.blocks.length > 0 && (
            <span className="xs-attr">
              <span className="xs-attr__k">{tx('能挡', 'Blocks')}</span>
              {st.blocks.map((c) => (
                <span key={c} className={`xs-chip xs-chip--${c}`}>
                  {CATEGORY_NAME[c]}
                </span>
              ))}
            </span>
          )}
          {st.slots > 0 && (
            <span className="xs-attr">
              <span className="xs-attr__k">{tx('技能格', 'Skill slots')}</span>
              <Slots game={{ ...game, charges: {} }} id={id} />
              <span className="xs-muted">{tx(<>能挡 {slots(game, id)} 次</>, <>Can block {slots(game, id)}×</>)}</span>
            </span>
          )}
          {p.perk && (
            <span className="xs-attr">
              <span className="xs-attr__k">{tx('本事', 'Talent')}</span>
              <span className="xs-person__skill">{p.perk}</span>
            </span>
          )}
          {ups.length > 0 && (
            <span className="xs-attr">
              <span className="xs-attr__k">{tx('已学', 'Learned')}</span>
              <span className="xs-person__skill">{ups.map((u) => tx(`${u.name}（${u.text.replace(/（.*）/, '')}）`, `${u.name} (${u.text.replace(/ ?\(.*\)/, '')})`)).join(tx('、', ', '))}</span>
            </span>
          )}
        </span>
        <span className="xs-check" aria-hidden>
          {picked ? '✓' : ''}
        </span>
      </button>
      <details className="xs-about xs-about--card">
        <summary>{tx(<>
          生平与特质
          {learn?.ready && <b className="xs-ready">（可升级）</b>}
        </>, <>Life and traits
          {learn?.ready && <b className="xs-ready"> (can level up)</b>}</>)}</summary>
        {learn?.body}
        <p>{p.bio}</p>
        <p>
          {p.languages} · {p.culture} · {p.ride}
        </p>
        <p>{tx(<>
          路上可能遇到：
          {EVENTS.filter((e) => e.who?.includes(id))
            .map((e) => e.name)
            .join('、')}
        </>, <>May meet on the road:{' '}
          {EVENTS.filter((e) => e.who?.includes(id))
            .map((e) => e.name)
            .join(', ')}</>)}</p>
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
  if (out) return tx(`可带${out.name}抵`, `Carry ${out.name}`);
  return fits.length ? tx(`回程可带${fits[0].name}抵`, `Way back: carry ${fits[0].name}`) : undefined;
}

/** Every kind of trouble the people picked so far cannot block, the likely ones first. Stays in sight while the list scrolls. */
function Watch({ game, trip, team }: { game: Game; trip: number; team: PersonId[] }) {
  const { expect } = situationOf(trip);
  const likely = (c: BlockCategory) => expect.includes(c);
  const open = TROUBLES.filter((c) => !team.some((p) => statsOf(game, p).blocks.includes(c))).sort((a, b) => Number(likely(b)) - Number(likely(a)));
  return (
    <div className="xs-watch xs-small" role="status">
      {open.length ? <b>{tx('没人挡', 'No one blocks')}</b> : <b className="xs-ok">{tx('✓ 四种灾都有人挡', '✓ All four kinds of trouble covered')}</b>}
      {open.map((c) => {
        const good = remedy(c, trip);
        return (
          <span key={c} className="xs-watch__one">
            <span className={`xs-chip xs-chip--${c}`}>{CATEGORY_NAME[c]}</span>
            {(likely(c) || good) && (
              <span className="xs-muted">
                {tx('（', '(')}{likely(c) && <b className="xs-bad">{tx('这趟多见', 'Common this trip')}</b>}
                {likely(c) && good && tx('，', ', ')}
                {good}{tx('）', ')')}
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
      <h2>{tx('挑 3 位伙伴', 'Pick 3 companions')}</h2>
      <SituationBox trip={1} />
      <p className="xs-note">{tx('拿不准就选标「推荐」的三位：挡天气、挡盗匪，还能多装货。', 'Not sure? Take the three marked “Good pick”: they block weather and bandits, and carry extra goods.')}</p>
      <details className="xs-about">
        <summary>{tx('技能格和受伤的规则', 'How skill slots and injuries work')}</summary>
        <p>{tx('卡上写着每人「能挡」哪类坏事，和他有几格「技能格」：每格挡一次，受伤掉一格；到了撒马尔罕补回一格，回到长安补满。受伤的人到站就好；再伤一次就病倒离队，下一趟也去不了。驼夫和工匠不挡灾，本事是多装货。3 个人挡不全，看清时局再押重点。', 'Each card shows which trouble a person blocks and how many skill slots they have. One slot blocks one trouble; an injury costs a slot. Samarkand gives one slot back, Chang’an refills them all. Injuries heal on arrival, but a second one means falling sick, leaving the team and missing the next trip. The camel driver and the craftswoman block nothing; they carry more goods. Three people can’t cover everything, so read the times before you choose.')}</p>
      </details>
      <div className="xs-list">
        {PEOPLE.filter((p) => met(game, p.id)).map((p) => (
          <PersonCard key={p.id} game={game} id={p.id} picked={team.includes(p.id)} onToggle={() => toggle(p.id)} tag={SUGGESTED.includes(p.id) ? tx('推荐', 'Good pick') : undefined} />
        ))}
      </div>
      <div className="xs-sticky">
        <Watch game={game} trip={1} team={team} />
        <button type="button" className="xs-btn xs-btn--primary" disabled={team.length !== 3} onClick={() => onDone(team)}>
          {team.length === 3 ? tx('就是他们了，去装货', 'These three, go load up') : tx(`已选 ${team.length}/3`, `${team.length}/3 chosen`)}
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
    supplies: tx('每点一下，就买一驮装上驼队。', 'Each tap buys one load and puts it on the camels.'),
    aboard: tx('点一下就拿下来。虚线空格是还能装的驮位。', 'Tap to take one off. Dashed boxes are free load slots.'),
  });
  const market = MARKETS.find((m) => m.buy && Object.keys(m.buy).some((k) => game.buyMult[k as GoodId]));
  return (
    <div className="xs-page">
      {guide.node}
      {tour.scrim}
      <h2>{tx(<>
        在{city.name}装货 <span className="xs-muted">{tripName(game.trip)} · {game.dir === 'out' ? '去程' : '回程'}</span>
      </>, <>Loading in {city.name} <span className="xs-muted">{tripName(game.trip)} · {game.dir === 'out' ? 'way out' : 'way back'}</span></>)}</h2>
      {onBack && (
        <button type="button" className="xs-btn xs-back" onClick={onBack}>{tx(<>
          ← 返回{game.before?.phase === 'draft' ? '挑人' : '整顿'}（装的货不保留）
        </>, <>← Back to {game.before?.phase === 'draft' ? 'the team' : 'camp'} (loaded goods are not kept)</>)}</button>
      )}
      {lesson && game.dir === 'out' && <SituationBox trip={game.trip} />}
      {onSkip && (
        <button type="button" className="xs-btn xs-back" onClick={() => setSkipping(true)}>{tx('跳过学艺，直接接手驼队', 'Skip the apprenticeship, take over the caravan')}</button>
      )}
      {skipping && onSkip && (
        <div className="xs-modal" role="dialog" aria-modal="true" aria-labelledby="xs-skip-title">
          <div className="xs-modal__box">
            <h3 id="xs-skip-title">{tx('跳过学艺？', 'Skip the apprenticeship?')}</h3>
            <p className="xs-guide-body">{tx(<>
              现在的 {game.money} 银钱是师傅的，不带走。接手驼队时，你有自己的本钱 {modeOf(game).start}。
            </>, <>The {game.money} silver you hold is your master’s and stays behind. You take over with your own {modeOf(game).start}.</>)}</p>
            <button type="button" className="xs-btn xs-btn--primary" onClick={() => setSkipping(false)}>{tx('接着学', 'Keep learning')}</button>
            <button type="button" className="xs-btn" onClick={onSkip}>{tx('跳过', 'Skip')}</button>
          </div>
        </div>
      )}
      {market && <p className="xs-note">{tx(<>行情：{market.name}，西货买价涨了三成。</>, <>Market: {market.name}. Western goods cost 30% more.</>)}</p>}
      {tribute > 0 && (
        <div className="xs-situ">
          <div className="xs-situ__head">
            <span className="xs-muted xs-small">{tx(<>第 {game.trip} 趟 · 占 {tribute} 驮位</>, <>Trip {game.trip} · takes {tribute} load slots</>)}</span>
            <b>{TRIBUTE.title}</b>
          </div>
          <div>{TRIBUTE.text}</div>
          <div>
            <GoodName emoji={GOOD.gong.emoji} name={GOOD.gong.name} open={story === 'gong'} onToggle={() => setStory(story === 'gong' ? null : 'gong')} />
          </div>
          {story === 'gong' && <GoodStory story={STORIES.gong} />}
          <div className="xs-small xs-muted">{tx(<>史实：{TRIBUTE.history}</>, <>History: {TRIBUTE.history}</>)}</div>
        </div>
      )}
      {levyOn(game) === 'slots' && <p className="xs-note xs-bad">{tx(<>安西都护府征调：去程让出 {LEVY.slots} 驮位替官军运粮，回程就空出来了。</>, <>The Anxi command calls: on the way out {LEVY.slots} load slots carry army grain. They are free again on the way back.</>)}</p>}
      {!!game.goneNow?.length && (
        <p className="xs-note xs-bad">{tx(<>
          {game.goneNow.map((p) => PERSON[p].name).join('、')}等了几趟都没轮上，另投别家驼队去了。
        </>, <>{game.goneNow.map((p) => PERSON[p].name).join(', ')} waited several trips without being picked and has joined another caravan.</>)}</p>
      )}
      <Hold
        kind="camels"
        room={
          <>{tx(<>
            驮位 <b>{used + tribute}</b>/{cap + tribute}
            {horses > 0 && ` · 马 ${horses} 匹`}
          </>, <>Loads <b>{used + tribute}</b>/{cap + tribute}
            {horses > 0 && ` · horses ${horses}`}</>)}</>
        }
        money={
          <>{tx(<>
            银钱 <b>{left}</b>
          </>, <>Silver <b>{left}</b></>)}</>
        }
        cap={cap + tribute}
        goods={[
          ...(tribute ? [{ id: 'gong', emoji: GOOD.gong.emoji, n: tribute, act: GOOD.gong.name, free: false }] : []),
          ...goods.filter((x) => cargo[x.id]).map((x) => ({ id: x.id, emoji: x.emoji, n: cargo[x.id]!, act: tx(`拿下一驮${x.name}`, `Take off one load of ${x.name}`), free: true, walks: !!x.horse })),
        ]}
        hint={used + horses ? tx('点驼队上的货，拿下来', 'Tap goods on the camels to take them off') : tx('点下面的货源，装上驼队', 'Tap the goods below to load the camels')}
        tip={tour.aboard}
        onTake={(k) => add(k as GoodId, -1)}
      />
      <p className="xs-small xs-muted">{tx(<>到{other.name}全部卖掉。单程粮水约 {food} 银钱，记得留一点。</>, <>Everything is sold in {other.name}. Food and water cost about {food} silver one way, so keep some.</>)}</p>
      {luxChance(cargo) > 0 && (
        <p className="xs-small xs-bad">{tx(<>
          这一驮队里贵货占 {Math.round((luxChance(cargo) / LUX_MAX_CHANCE) * 100)}%，每段路约 {Math.round(luxChance(cargo, escortOn(game)) * 100)}% 会多来一张招眼牌{escortOn(game) ? '（张怀义押镖，已减半）' : ''}。
        </>, <>{Math.round((luxChance(cargo) / LUX_MAX_CHANCE) * 100)}% of this load is luxury goods. Each leg has about a {Math.round(luxChance(cargo, escortOn(game)) * 100)}% chance of an extra “showy goods” card{escortOn(game) ? ' (halved by Zhang Huaiyi’s escort)' : ''}.</>)}</p>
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
                    {x.lux && <span className="xs-chip xs-chip--lux">{tx('招眼', 'Showy')}</span>}
                    {x.fragile && <span className="xs-chip xs-chip--lux">{tx('易碎', 'Fragile')}</span>}
                    {x.use && useKnown && <span className={`xs-chip xs-chip--${x.use}`}>{tx(<>可抵{CATEGORY_NAME[x.use]}</>, <>Stops {CATEGORY_NAME[x.use]}</>)}</span>}
                    {x.buddhist && <span className="xs-chip xs-chip--good">{tx('佛教徒加价', 'Buddhist bonus')}</span>}
                    {x.horse && <span className="xs-chip xs-chip--good">{tx('不占驮位', 'No load slot')}</span>}
                  </>
                )
              }
              price={
                <>{tx(<>
                  买 {price} · {other.name}约 <b className="xs-ok">{sellGuess(game, x.id)}</b>
                </>, <>Buy {price} · {other.name} ~<b className="xs-ok">{sellGuess(game, x.id)}</b></>)}</>
              }
              more={
                <>
                  {x.use && useKnown && <div className="xs-ok">{tx(<>用途：{x.useText}</>, <>Use: {x.useText}</>)}</div>}
                  {x.special && <div className="xs-small xs-ok">{tx(<>特点：{x.special}</>, <>Note: {x.special}</>)}</div>}
                  {x.lux && <div className="xs-small xs-bad">{tx('招眼：混在普通货里越少越不显眼，占得越多越容易引来盗匪和官府。', 'Showy: a little among plain goods goes unseen. The bigger its share, the more it draws bandits and officials.')}</div>}
                  <div className="xs-muted xs-small">{x.note}</div>
                  <GoodStory story={STORIES[x.id]} />
                </>
              }
            >
              <Units
                emoji={x.emoji}
                name={tx("货源", 'Goods for sale')}
                n={more}
                act={tx(`多装一驮${x.name}`, `Load one more ${x.name}`)}
                free={more}
                empty={sold ? tx('最多带这些', 'That is the most you can take') : full ? tx('驮位满了', 'Load slots full') : tx('钱不够', 'Not enough money')}
                onMove={() => add(x.id, 1)}
              />
            </GoodTile>
          );
        })}
      </div>
      {lesson && <p className="xs-small xs-muted">{tx(<>学艺时每样货最多 {PRACTICE_STOCK} 驮。</>, <>As an apprentice: at most {PRACTICE_STOCK} loads of each.</>)}</p>}
      {!lesson && !luxOpen(game) && <p className="xs-small xs-muted">{tx('名贵货（织成锦袍、瑟瑟）要到第 3 趟才有人肯卖给你。', 'Luxury goods (tapestry robes, sese gems) are only sold to you from trip 3.')}</p>}
      {luxOpen(game) && game.trip < 6 && <p className="xs-small xs-muted">{tx('第 6 趟起还会有新货上市。', 'More goods arrive from trip 6.')}</p>}
      {game.team.length > 0 && <TeamBrief game={game} />}
      <button type="button" className="xs-btn xs-btn--small" onClick={() => guide.show('load-tap')}>{tx('怎么装货？', 'How do I load?')}</button>
      {lesson && game.team.length > 0 && game.dir === 'out' && (
        <button type="button" className="xs-btn xs-btn--small" onClick={() => guide.show('practice-team')}>{tx('这三个人会什么？', 'What can these three do?')}</button>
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
          {used || horses ? tx(`装 ${used} 驮${horses ? `、带 ${horses} 匹马` : ''}出发`, `Set off with ${used} load${used === 1 ? '' : 's'}${horses ? ` and ${horses} horse${horses === 1 ? '' : 's'}` : ''}`) : tx('不带货，空驮出发', 'Set off with no goods')}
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
          {perilsOn(g, i + 1).length > 0 && <span className="xs-chip xs-chip--bandit xs-peril">{tx('险段', 'Dangerous stretch')}</span>}
        </div>
        {ev && show && show.offer && (
          <div className="xs-card xs-card--good">
            <span className="xs-card__head">
              <span className="xs-chip xs-chip--good">{tx('以货易货', 'Barter')}</span>
              <b>{ev.name}</b>
              <span className="xs-muted xs-small">
                {card + 1}/{r.cards.length}
              </span>
            </span>
            <span className="xs-card__text">{ev.text}</span>
            <span className="xs-card__result">
              <span>{tx(<>{show.outcome}。{GOOD[show.offer.get].note}到终点照样能卖。</>, <>{show.outcome}. {GOOD[show.offer.get].note} It sells at the end of the road like any other goods.</>)}</span>
            </span>
            <span className="xs-card__hist">{tx(<>史实：{ev.history}</>, <>History: {ev.history}</>)}</span>
            {card in decided ? (
              <button type="button" className="xs-btn" onClick={() => setCard((c) => c + 1)}>{tx(<>
                {decided[card] ? '换了' : '没换'} · 继续 ▸
              </>, <>{decided[card] ? 'Traded' : 'No trade'} · Next ▸</>)}</button>
            ) : (
              <span className="xs-offer">
                <button type="button" className="xs-btn xs-btn--primary" onClick={() => answer(true)}>{tx('换', 'Trade')}</button>
                <button type="button" className="xs-btn" onClick={() => answer(false)}>{tx('不换', 'No trade')}</button>
              </span>
            )}
          </div>
        )}
        {ev && show && show.recruit && (
          <div className="xs-card xs-card--good">
            <span className="xs-card__head">
              <span className="xs-chip xs-chip--good">{tx('入伙', 'Join')}</span>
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
                  <span>{tx(<>
                    {PERSON[joined].name}入伙了。这一趟他是第四个伙伴，以后整顿时也能选他。
                  </>, <>{PERSON[joined].name} has joined, as a fourth companion for this trip. From now on you can pick them in camp.</>)}</span>
                </span>
                <button type="button" className="xs-btn" onClick={() => setCard((c) => c + 1)}>{tx('继续 ▸', 'Next ▸')}</button>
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
                    <span className="xs-small xs-ok">{tx(<>
                      能挡{statsOf(game, p).blocks.map((b) => CATEGORY_NAME[b]).join('、')} · 技能格 {PERSON[p].slots}
                      {PERSON[p].perk ? ` · ${PERSON[p].perk}` : ''}
                    </>, <>Blocks {statsOf(game, p).blocks.map((b) => CATEGORY_NAME[b]).join(', ')} · skill slots {PERSON[p].slots}
                      {PERSON[p].perk ? ` · ${PERSON[p].perk}` : ''}</>)}</span>
                  </button>
                ))}
              </span>
            )}
            <span className="xs-card__hist">{tx(<>史实：{ev.history}</>, <>History: {ev.history}</>)}</span>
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
            {show.peril && <span className="xs-card__why xs-bad">{tx(<>多抽的一张：{show.peril}</>, <>Extra card: {show.peril}</>)}</span>}
            {show.scouted && <span className="xs-card__why">{tx(<>猎鹰探路，避开了「{show.scouted}」，重抽到这张</>, <>The falcon scouted ahead: “{show.scouted}” avoided, this card drawn instead</>)}</span>}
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
                <span className="xs-card__hist">{tx(<>史实：{ev.history}</>, <>History: {ev.history}</>)}</span>
              </>
            )}
            <span className="xs-card__row">
              <button type="button" className="xs-btn" aria-expanded={tale} onClick={() => setTale((v) => !v)}>
                {tale ? tx('收起故事 ▴', 'Close story ▴') : tx('故事 ▾', 'Story ▾')}
              </button>
              <button type="button" className="xs-btn xs-btn--primary xs-next" onClick={() => setCard((c) => c + 1)}>{tx('继续 ▸', 'Next ▸')}</button>
            </span>
          </div>
        )}
        {showLog && (
          <div className="xs-logsheet" role="dialog" aria-label={tx("路上日志", 'Road log')}>
            <div className="xs-logsheet__head">
              <b>{tx('这一程的路上', 'This journey')}</b>
              <button type="button" className="xs-btn xs-btn--small" onClick={() => setShowLog(false)}>{tx('关闭', 'Close')}</button>
            </div>
            <TripLog entries={[...(g.log ?? []), ...r.cards.slice(0, Math.max(0, Math.min(card + 1, r.cards.length))).map((c) => ({ from: r.from, to: r.to, card: c.card, tone: c.tone, text: c.outcome }))]} />
          </div>
        )}
      </div>
      <Roster game={shown >= 0 && r.cards[shown]?.after ? { ...g, ...r.cards[shown].after } : g} season={s.name} />
      <div className="xs-controls">
        <button type="button" className={auto ? 'xs-btn xs-btn--on' : 'xs-btn'} onClick={() => setAuto((a) => !a)} aria-pressed={auto}>{tx(<>
          自动前进：{auto ? '开' : '关'}
        </>, <>Auto: {auto ? 'on' : 'off'}</>)}</button>
        <button type="button" className="xs-btn" onClick={() => setShowLog((v) => !v)} aria-pressed={showLog}>{tx('日志', 'Log')}</button>
      </div>
    </div>
  );
}

function TripLog({ entries, done }: { entries: LogEntry[]; done?: boolean }) {
  if (!entries.length) return <p className="xs-muted xs-small">{done ? tx('一路平安，什么事也没有。', 'A quiet road. Nothing happened.') : tx('还没有遇到什么事。', 'Nothing has happened yet.')}</p>;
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
                    {ev && <b>{ev.name}{tx('：', ': ')}</b>}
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
          {c.id === 'samarkand' ? tx('撒城', 'Sam.') : c.name}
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
    <span className="xs-slots" aria-label={tx(`技能格 ${left}/${total}`, `Skill slots ${left}/${total}`)}>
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
      <span className="xs-small xs-muted">{out ? tx('队伍 · 都歇好了', 'Team · all rested') : tx('队伍 · 伤已养好，各多挡 1 次', 'Team · injuries healed, 1 more block each')}</span>
      <div className="xs-brief__row">
        {game.team.map((p) => {
          const sick = !act.includes(p);
          return (
            <span key={p} className={sick ? 'xs-brief__p xs-member--rest' : 'xs-brief__p'}>
              <Portrait id={p} size={28} dim={sick} />
              <span className="xs-small">
                {PERSON[p].name}
                <br />
                {sick ? <span className="xs-bad">{tx('病倒离队', 'Sick, left team')}</span> : slots(game, p) ? (
                  <>
                    <Slots game={game} id={p} full={out} /> <span className="xs-muted">{tx(<>还能挡 {out ? slots(game, p) : chargesLeft(game, p)} 次</>, <>{out ? slots(game, p) : chargesLeft(game, p)} blocks left</>)}</span>
                  </>
                ) : <span className="xs-muted">{tx(<>驮位 +{statsOf(game, p).cargo}</>, <>Loads +{statsOf(game, p).cargo}</>)}</span>}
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
          <b className="xs-ok">{tx('我', 'Me')}</b>
        </span>
        {practiceOf(game.trip) && (
          <span className="xs-member">
            <Portrait id="master" size={40} />
            <span>{tx('师傅', 'Master')}</span>
          </span>
        )}
        {game.team.map((p) => {
          const resting = !act.includes(p);
          const hurt = !resting && !!game.hurt[p];
          return (
            <span key={p} className={resting ? 'xs-member xs-member--rest' : hurt ? 'xs-member xs-member--hurt' : 'xs-member'}>
              <span className="xs-member__face">
                <Portrait id={p} size={40} dim={resting} />
                {hurt && <span className="xs-badge xs-badge--hurt">{tx('伤', 'Hurt')}</span>}
                {resting && <span className="xs-badge xs-badge--rest">{tx('病', 'Sick')}</span>}
              </span>
              <span>{resting ? tx('病倒离队', 'Sick, left team') : hurt ? tx('受伤·再伤就病倒', 'Hurt; once more means sick') : PERSON[p].role}</span>
              {!resting && <Slots game={game} id={p} />}
            </span>
          );
        })}
      </div>
      <div className="xs-roster__stats">
        <span>{tx(<>
          银钱 <b>{game.money}</b>
        </>, <>Silver <b>{game.money}</b></>)}</span>
        <span>{tx(<>
          货 <b>{cargoCount(game.cargo)}</b> 驮
        </>, <>Goods <b>{cargoCount(game.cargo)}</b> loads</>)}</span>
        <span>
          {game.trip < 1 ? tripName(game.trip) : tx(`第 ${game.trip}/${TRIPS} 趟`, `Trip ${game.trip}/${TRIPS}`)}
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
        <span className="xs-muted xs-small">{lesson ? tripName(trip) : tx(`第 ${trip} 趟时局`, `Trip ${trip}: the times`)}</span>
        <b>{s.title}</b>
      </div>
      <div>{s.text}</div>
      {s.expect.length > 0 && (
        <div className="xs-situ__expect">
          {lesson ? tx('会碰上：', 'You will meet:') : tx('多见：', 'Common:')}
          {s.expect.map((c) => (
            <span key={c} className={`xs-chip xs-chip--${c}`}>
              {CATEGORY_NAME[c]}
            </span>
          ))}
          {!lesson && <span className="xs-small xs-muted">{tx('别的灾也会来', 'Other trouble may come too')}</span>}
          {s.fine ? <span className="xs-small">{tx(<>官府罚钱每次多 {s.fine}</>, <>Official fines +{s.fine} each</>)}</span> : null}
        </div>
      )}
      {s.backText && <div className="xs-small xs-bad">{s.backText}</div>}
      {s.rough ? <div className="xs-small xs-bad">{tx(<>世道乱：每段路有 {Math.round(s.rough * 10)} 成可能多一件坏事。</>, <>Hard times: each leg has a {Math.round(s.rough * 10) * 10}% chance of one more trouble.</>)}</div> : null}
      {s.perils && (
        <ul className="xs-perils xs-small">
          {s.perils.map((p) => (
            <li key={p.legs.join() + p.cat + (p.dir ?? '')}>{tx(<>
              <b>险段</b> {p.legs.map((l) => LEG_NAME[l - 1]).join('、')}
              {p.dir ? (p.dir === 'out' ? '（去程）' : '（回程）') : ''}：每段多抽一张{CATEGORY_NAME[p.cat]}牌。{p.why}。
            </>, <><b>Dangerous stretch</b> {p.legs.map((l) => LEG_NAME[l - 1]).join(', ')}
              {p.dir ? (p.dir === 'out' ? ' (way out)' : ' (way back)') : ''}: one extra {CATEGORY_NAME[p.cat]} card per leg. {p.why}.</>)}</li>
          ))}
        </ul>
      )}
      <details className="xs-about">
        <summary>{tx('史实', 'History')}</summary>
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
      <h2>{tx(<>
        到了{city.name} <span className="xs-muted">{city.sub}</span>
      </>, <>Arrived in {city.name} <span className="xs-muted">{city.sub}</span></>)}</h2>
      <p className="xs-muted">{city.note}</p>
      <details className="xs-logbox" open>
        <summary>{tx(<>这一程的路上（{(game.log ?? []).filter((e) => e.card).length} 件事）</>, <>This journey ({(game.log ?? []).filter((e) => e.card).length} events)</>)}</summary>
        <TripLog entries={game.log ?? []} done />
      </details>
      <div className="xs-market">
        <b>{tx(<>行情：{market.name}</>, <>Market: {market.name}</>)}</b>
        <div>{market.text}</div>
        {market.history && <div className="xs-small xs-muted">{tx(<>史实：{market.history}</>, <>History: {market.history}</>)}</div>}
      </div>
      {sale.lines.length ? (
        <table className="xs-table">
          <thead>
            <tr>
              <th>{tx('货', 'Goods')}</th>
              <th>{tx('驮', 'Loads')}</th>
              <th>{tx('单价', 'Each')}</th>
              <th>{tx('小计', 'Total')}</th>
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
        <p>{tx('驮子是空的，这一程没有货可卖。', 'The packs are empty. Nothing to sell this time.')}</p>
      )}
      {sale.notes.map((n) => (
        <p key={n} className="xs-note">
          {n}
        </p>
      ))}
      <div className="xs-stats">
        <span>{tx(<>
          卖得 <b>{sale.total}</b>
        </>, <>Sold for <b>{sale.total}</b></>)}</span>
        {gain !== undefined && (
          <span className={gain >= 0 ? 'xs-ok' : 'xs-bad'}>{tx(<>
            这一程{gain >= 0 ? '净赚' : '净亏'} <b>{Math.abs(gain)}</b>
          </>, <>{gain >= 0 ? 'Profit' : 'Loss'} this journey <b>{Math.abs(gain)}</b></>)}</span>
        )}
        <span>{tx(<>
          现有银钱 <b>{purse}</b>
        </>, <>Silver now <b>{purse}</b></>)}</span>
      </div>
      {mine && (
        <div className="xs-note xs-brief__p">
          <Portrait id="master" size={40} />
          <span>{tx(<>
            师傅说：「买卖和人都交给你了。」他收回自己的本钱，留给你铺子和 {mine.start} 银钱{mine.share > 0 && `，这趟学艺再分你 ${mine.share}`}。
          </>, <>Your master says, “The trade and the people are yours now.” He takes back his own capital and leaves you the shop and {mine.start} silver{mine.share > 0 && `, plus ${mine.share} as your share of the apprentice trips`}.</>)}</span>
        </div>
      )}
      <div className="xs-sticky">
        <button type="button" className="xs-btn xs-btn--primary xs-next" onClick={onDone}>
          {sale.city !== 0 ? tx('装西货回长安', 'Load western goods for Chang’an') : last ? tx('看八趟的结果', 'See the results of eight trips') : mine ? tx('接手铺子和驼队', 'Take over the shop and caravan') : game.trip < 1 ? tx('跟师傅再走一趟', 'One more trip with master') : tx('回铺子整顿', 'Back to the shop')}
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
      <h2>{tx('回到长安，整顿驼队', 'Back in Chang’an: camp')}</h2>
      {guide.node}
      {!guide.open && !riskSeen && atRisk(g).length > 0 && (
        <div className="xs-modal" role="dialog" aria-modal="true" aria-labelledby="xs-risk-title">
          <div className="xs-modal__box">
            <h3 id="xs-risk-title">{tx('有人等不下去了', 'Someone is tired of waiting')}</h3>
            {atRisk(g).map((p) => (
              <p key={p} className="xs-brief__p">
                <Portrait id={p} size={32} />
                <span>{tx(<>
                  {PERSON[p].name}已经连续 {g.bench?.[p] ?? BENCH_LIMIT} 趟没被带上了。这一趟再不带，{PERSON[p].name}就另投别家驼队，不回来了。
                </>, <>{PERSON[p].name} has been left behind {g.bench?.[p] ?? BENCH_LIMIT} trips in a row. Leave {PERSON[p].name} out once more and they will join another caravan for good.</>)}</span>
              </p>
            ))}
            <button type="button" className="xs-btn xs-btn--primary" onClick={() => setRiskSeen(true)}>{tx('知道了', 'Got it')}</button>
          </div>
        </div>
      )}
      {g.away && (
        <div className="xs-situ">
          <div className="xs-situ__head">
            <span className="xs-muted xs-small">{tx(<>家里有事 · {PERSON[g.away].name}这一趟去不了</>, <>Family matters · {PERSON[g.away].name} can’t come this trip</>)}</span>
            <b>{AWAY[g.away].title}</b>
          </div>
          <div>{AWAY[g.away].text}</div>
          <div className="xs-small xs-muted">{tx(<>史实：{AWAY[g.away].history}</>, <>History: {AWAY[g.away].history}</>)}</div>
        </div>
      )}
      <div className="xs-stats">
        <span>{tx(<>
          {tripName(game.trip)}挡住 <b>{trip?.blocked ?? 0}</b> 次
        </>, <>{tripName(game.trip)}: blocked <b>{trip?.blocked ?? 0}</b></>)}</span>
        <span>{tx(<>
          吃亏 <b>{trip?.hit ?? 0}</b> 次
        </>, <>Hit <b>{trip?.hit ?? 0}</b></>)}</span>
        <span>{tx(<>
          丢货 <b>{trip?.lostCargo ?? 0}</b> 驮
        </>, <>Lost <b>{trip?.lostCargo ?? 0}</b> loads</>)}</span>
      </div>
      <div className="xs-stats">
        <span>{tx(<>
          银钱 <b>{g.money}</b>
        </>, <>Silver <b>{g.money}</b></>)}</span>
        <span>{g.recovering?.length ? tx(`${g.recovering.map((p) => PERSON[p].name).join('、')}在养病，这一趟去不了`, `${g.recovering.map((p) => PERSON[p].name).join(', ')} sick, resting this trip`) : tx('大家都好好的', 'Everyone is well')}</span>
      </div>
      <SituationBox trip={game.trip + 1} />
      {needLevy && (
        <div className="xs-situ">
          <div className="xs-situ__head">
            <span className="xs-muted xs-small">{tx(<>第 {LEVY.trip} 趟出发前要选</>, <>Choose before trip {LEVY.trip}</>)}</span>
            <b>{LEVY.title}</b>
          </div>
          <div>{LEVY.text}</div>
          <div className="xs-levy">
            <button type="button" className={g.levy === 'slots' ? 'xs-btn xs-btn--primary' : 'xs-btn'} aria-pressed={g.levy === 'slots'} onClick={() => pickLevy('slots')}>{tx(<>
              去程让出 {LEVY.slots} 驮位
            </>, <>Give {LEVY.slots} load slots on the way out</>)}</button>
            <button type="button" className={g.levy === 'person' ? 'xs-btn xs-btn--primary' : 'xs-btn'} aria-pressed={g.levy === 'person'} onClick={() => pickLevy('person')}>{tx('派一人随军', 'Send one person with the army')}</button>
          </div>
          <div className="xs-small xs-muted">{tx(<>史实：{LEVY.history}</>, <>History: {LEVY.history}</>)}</div>
        </div>
      )}
      {game.trip >= SEAT_FROM_TRIP && (
        <div className="xs-pool">
          {g.seat ? (
            <span>{tx(<>
              <b>添了一峰骆驼</b>：驼队从此能带 4 个人，还多装 {SEAT_CARGO} 驮。
            </>, <><b>Extra camel bought</b>: the caravan now takes 4 people and {SEAT_CARGO} more loads.</>)}</span>
          ) : (
            <>
              <span>{tx(<>
                <b>添一峰骆驼</b> · {SEAT_COST} 银钱
              </>, <><b>Buy a camel</b> · {SEAT_COST} silver</>)}</span>
              <span className="xs-small xs-muted">{tx(<>买一峰好骆驼，配齐鞍具、水囊和帐篷，驼队从此多带一个人，骆驼本身还能多驮 {SEAT_CARGO} 驮货（只能买一次）。买了就少了本钱装货。</>, <>A good camel with saddle, waterskins and tent: from now on one more person can come, and the camel carries {SEAT_CARGO} more loads (once only). It leaves you less silver for goods.</>)}</span>
              <button type="button" className="xs-btn" disabled={!canBuySeat(g)} onClick={doBuySeat}>
                {canBuySeat(g) ? tx(`花 ${SEAT_COST} 买下`, `Buy for ${SEAT_COST}`) : tx(`钱不够，还差 ${SEAT_COST - g.money}`, `${SEAT_COST - g.money} silver short`)}
              </button>
            </>
          )}
        </div>
      )}
      <div className="xs-pool">
        <span>{tx(<>
          公共阅历 <b>{g.pool}</b>
        </>, <>Shared XP <b>{g.pool}</b></>)}</span>
        <span className="xs-small xs-muted">{tx('谁都能用。升级先花本人的阅历，不够再从这里补。', 'Anyone can use it. Levelling up spends the person’s own XP first, then this.')}</span>
        {upgradedInCamp(g) && (
          <button
            type="button"
            className="xs-btn xs-back"
            onClick={() => {
              const next = resetUpgrades(g);
              setG(next);
              onChange(next);
            }}
          >{tx('重置这次的升级', 'Undo this camp’s level-ups')}</button>
        )}
      </div>
      <details className="xs-about">
        <summary>{tx('换人和阅历的规则', 'How swapping and XP work')}</summary>
        <p>{tx(<>
          可以换人（换下的人保留等级和阅历）。升级时二选一；离开长安之前，可以「重置这次的升级」重新分配。每走完一个来回，公共阅历 +{POOL_PER_TRIP}，同行的人各 +{MEMBER_XP}；谁挡住一次坏事，谁再 +1；驼夫、工匠每个单程平安运到 {CARRY_XP_LOADS} 驮货 +1。升满级的人再得的阅历归公共。
        </>, <>You can swap people (those left out keep level and XP). Each level-up is a choice of two; until you leave Chang’an you can undo this camp’s level-ups. Each round trip gives shared XP +{POOL_PER_TRIP} and +{MEMBER_XP} to each companion. Blocking a trouble gives that person +1; the camel driver and craftswoman get +1 for every {CARRY_XP_LOADS} loads delivered per journey. XP earned at top level goes to the shared pool.</>)}</p>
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
              tag={game.trip < 1 && SUGGESTED.includes(p.id) ? tx('推荐', 'Good pick') : undefined}
              disabled={unavailable(g).includes(p.id)}
              extra={
                <>
                  {g.recovering?.includes(p.id) && <div className="xs-person__warn xs-small xs-bad">{tx('养病中，这一趟不能同行（可以照样升级）', 'Sick, can’t come this trip (can still level up)')}</div>}
                  {g.away === p.id && <div className="xs-person__warn xs-small xs-bad">{tx(<>{AWAY[p.id].title}，这一趟不能同行（可以照样升级）</>, <>{AWAY[p.id].title}: can’t come this trip (can still level up)</>)}</div>}
                  {atRisk(g).includes(p.id) && <div className="xs-person__warn xs-small xs-bad">{tx(<>连续 {g.bench?.[p.id]} 趟没被带上，这一趟再不带就走了</>, <>Left behind {g.bench?.[p.id]} trips in a row. Once more and they leave</>)}</div>}
                </>
              }
              learn={{
                ready: u.ok,
                body: (
                  <div className="xs-up">
                    <div className="xs-up__head">
                      <span className="xs-small">{tx(<>本人阅历 {g.xp[p.id]}</>, <>Own XP {g.xp[p.id]}</>)}</span>
                      <span className="xs-small xs-muted">
                        {u.cost ? tx(`升 ${g.level[p.id] + 1} 级要 ${u.cost} 阅历，二选一：`, `Level ${g.level[p.id] + 1} costs ${u.cost} XP. Choose one:`) : tx('已满级', 'Top level')}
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
          {needLevy && !g.levy ? tx('先回应安西的征调', 'Answer the Anxi levy first') : team.length === size ? tx(`第 ${game.trip + 1} 趟，去装货`, `Trip ${game.trip + 1}: load up`) : team.length > size ? tx(`多了 ${team.length - size} 人，只能带 ${size} 个`, `${team.length - size} too many, only ${size} can come`) : tx(`已选 ${team.length}/${size}`, `${team.length}/${size} chosen`)}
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
  add(tx('老资格', 'Old hand'), top(trips), (n) => tx(`跟了 ${n} 趟`, `${n} trips`), tx('出勤最多，驼铃一响就在', 'Most trips; there whenever the camel bells rang'));
  const lv = top(level);
  if (lv && game.level[lv.who] > 1) add(tx('阅历最深', 'Most seasoned'), { who: lv.who, n: game.level[lv.who] }, (n) => tx(`升到 ${n} 级`, `Reached level ${n}`), tx('走得越久，懂得越多', 'The longer the road, the more you know'));
  add(tx('倒霉蛋', 'Unlucky one'), top(sum((t) => t.hurtBy)), (n) => tx(`受伤 ${n} 次`, `Hurt ${n}×`), tx('坏事总爱找上他', 'Trouble always finds its way here'));
  add(tx('招财', 'Rainmaker'), top(sum((t) => t.lootBy)), (n) => tx(`缴获 ${n} 银钱`, `Took ${n} silver`), tx('挡灾还顺手捞一笔', 'Stops trouble and makes money from it'));
  add(tx('故事最多', 'Most stories'), top(sum((t) => t.storyBy)), (n) => tx(`碰上 ${n} 件自己的事`, `${n} personal events`), tx('一路上总有人认得他', 'Someone on the road always knows this face'));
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
        <div className="xs-hero__sub">{tx(<>八趟走完 · {mode.name}</>, <>Eight trips done · {mode.name}</>)}</div>
        <div className="xs-hero__title">{r.name}</div>
      </div>
      <p>{r.text}</p>
      <div className="xs-stats">
        <span>{tx(<>
          本钱 <b>{mode.start}</b>
        </>, <>Start <b>{mode.start}</b></>)}</span>
        <span>{tx(<>
          现在 <b>{game.money}</b>
        </>, <>Now <b>{game.money}</b></>)}</span>
        <span>{tx(<>
          纯利 <b>{n}</b>
        </>, <>Net <b>{n}</b></>)}</span>
      </div>
      <h3>{tx('每一趟', 'Every trip')}</h3>
      <div className="xs-report">
        {game.trips.map((t, i) => {
          const p = profits[i];
          const sit = situationOf(i + 1);
          return (
            <div key={i} className={i === bestI ? 'xs-report__trip xs-report__trip--best' : i === worstI ? 'xs-report__trip xs-report__trip--worst' : 'xs-report__trip'}>
              <div className="xs-report__head">
                <b>{tx(<>第 {i + 1} 趟</>, <>Trip {i + 1}</>)}</b>
                <span className="xs-small xs-muted">{sit.title}</span>
                {p !== undefined && <b className={p >= 0 ? 'xs-ok' : 'xs-bad'}>{p >= 0 ? `+${p}` : p}</b>}
              </div>
              <div className="xs-small">{tx(<>
                {t.team && <span className="xs-muted">{t.team.map((x) => PERSON[x].name).join('、')} · </span>}
                挡住 {t.blocked} · 吃亏 {t.hit} · 丢货 {t.lostCargo} 驮
                {i === bestI && <span className="xs-ok"> · 最赚</span>}
                {i === worstI && i !== bestI && <span className="xs-bad"> · 最亏</span>}
              </>, <>{t.team && <span className="xs-muted">{t.team.map((x) => PERSON[x].name).join(', ')} · </span>}
                blocked {t.blocked} · hit {t.hit} · lost {t.lostCargo} loads
                {i === bestI && <span className="xs-ok"> · best</span>}
                {i === worstI && i !== bestI && <span className="xs-bad"> · worst</span>}</>)}</div>
            </div>
          );
        })}
      </div>
      <h3>{tx('谁出力最多', 'Who did the most')}</h3>
      <div className="xs-report">
        {ranks.map((p) => (
          <div key={p} className="xs-report__who">
            <Portrait id={p} size={28} />
            <span>{PERSON[p].name}</span>
            <span className="xs-muted xs-small">{tx(<>挡住 {byWho[p]} 次</>, <>blocked {byWho[p]}</>)}</span>
          </div>
        ))}
        {goods > 0 && <p className="xs-small xs-muted">{tx(<>货物抵灾 {goods} 次。</>, <>Goods stopped trouble {goods}×.</>)}</p>}
        {!ranks.length && <p className="xs-small xs-muted">{tx('这一局没有记下谁挡了灾（旧存档）。', 'This game did not record who blocked what (old save).')}</p>}
        <p className="xs-small xs-muted">{tx(<>
          八趟一共吃亏 {hit} 次，丢货 {lost} 驮。
        </>, <>Eight trips: hit {hit}×, {lost} loads lost.</>)}</p>
      </div>
      {awards.length > 0 && (
        <>
          <h3>{tx('驼队评选', 'Caravan awards')}</h3>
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
      <p className="xs-muted">{tx(<>
        最后一趟的队伍：{game.team.map((p) => PERSON[p].name).join('、')}。
        {best && ` 最好成绩：纯利 ${best.net}（${best.rating}${best.mode ? ` · ${best.mode}` : ''}）。`}
      </>, <>Last team: {game.team.map((p) => PERSON[p].name).join(', ')}.
        {best && ` Best: net ${best.net} (${best.rating}${best.mode ? ` · ${best.mode}` : ''}).`}</>)}</p>
      <p className="xs-muted">{tx('评级：纯利 35000 以上萨宝之首，15000 以上大贾，赚了钱是行商，亏本是折本客。', 'Ratings by net profit: 35000+ First Sabao, 15000+ Great merchant, any profit Trader, a loss Broken trader.')}</p>
      {(game.mode ?? 'peace') === 'peace' && (
        <p className="xs-ok">{tx(<>
          「乱世」开放了：本钱只有 {MODES.chaos.start}，路上更险。点「换个年景」去试试。
        </>, <>“Troubled times” is open: only {MODES.chaos.start} silver and a harder road. Tap “Other times” to try it.</>)}</p>
      )}
      <div className="xs-actions">
        <button type="button" className="xs-btn xs-btn--primary" onClick={onRestart}>{tx(<>
          再走一局（{mode.name}）
        </>, <>Play again ({mode.name})</>)}</button>
        <button type="button" className="xs-btn" onClick={onPickMode}>{tx('换个年景', 'Other times')}</button>
      </div>
    </div>
  );
}

