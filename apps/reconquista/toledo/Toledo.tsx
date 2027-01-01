import { useEffect, useState, type ReactNode } from 'react';
import { tx } from '../../../shared/i18n';
import { usePersistentState } from '../../../shared/storage';
import { DieButton, Face, FoeStrip, GhostDie, GuardMark, ReliefClock, StormMark } from '../DieView';
import { Castle, Coin, Gear, Price, Sheet, SiegeMark, Switch } from '../parts';
import { firstSettings, storage } from '../save';
import { playSound, unlockSound, type SoundId } from '../sounds';
import { useDice } from '../useDice';
import { Flag } from '../valley/Goal';
import {
  BUFFERS,
  CITIES,
  COUNTDOWN,
  DIE_PRICES,
  HOLD,
  HOST,
  REFIT,
  STAND,
  STARS,
  STEP,
  TAIFA,
  TRIBUTE,
  UPGRADE,
  advance,
  arrived,
  atWalls,
  buyDie,
  canBuy,
  canPlace,
  canRefit,
  canUpgrade,
  diePrice,
  endMonth,
  extra,
  fits,
  foes,
  gate,
  inSlot,
  income,
  mine,
  newGame,
  outcome,
  owns,
  pays,
  place,
  refitDie,
  roadLength,
  room,
  routeEnd,
  sum,
  upgradeDie,
  type CityId,
  type Die,
  type Game,
  type Outcome,
  type SlotId,
  type Upgrade,
} from './engine';
import { Goal } from './Goal';
import { HINTS } from './hints';
import { Countdown, Dawn, Landing, More } from './Host';
import { CountdownLesson, RoutesLesson } from './Lesson';
import { CITY } from './names';
import { isBlack, isTold, scene, summary, tell, type Play } from './settle';
import { STORY } from './story';
import { ToledoMap } from './ToledoMap';

export const TOLEDO_SAVE = 'toledo-v2';
export const TOLEDO_HINTS = 'toledo-hints-v1';
/** What gold does to a die. */
type Work = Upgrade | 'refit';
const WORKS: Work[] = ['storm', 'guard', 'refit'];

const shown = (g: Game, cities: CityId[]) => cities.map((city) => ({ city, outcome: outcome(g, city) }));

/** The fifth level: take Toledo before the Almoravids land, then hold it against them. */
export function Toledo({ onHome }: { onHome: () => void }) {
  const [saved, setGame] = usePersistentState<Game>(storage, TOLEDO_SAVE, newGame());
  const [settings, setSettings] = usePersistentState(storage, 'settings', firstSettings);
  const [seen, setSeen] = usePersistentState<string[]>(storage, TOLEDO_HINTS, []);
  /** The month being settled on screen. The saved game is already in the next month. */
  const [play, setPlay] = useState<Play | null>(null);
  const game = play ? play.before : saved;
  /** What the map and the gauges show: while a month is settled, as much of it as has been told. */
  const now = play ? scene(play) : saved;
  const [results, setResults] = useState<{ month: number; items: ReturnType<typeof shown> } | null>(null);
  const [help, setHelp] = useState(false);
  const [goal, setGoal] = useState(false);
  /** The menu of what gold can buy. */
  const [shop, setShop] = useState(false);
  /** The upgrade that waits for a die. */
  const [picking, setPicking] = useState<Work | null>(null);

  const sound = settings.sound;
  const hear = (id: SoundId) => {
    if (sound) unlockSound();
    if (sound) playSound(id);
  };
  const hint = HINTS.find((h) => (h.again || !seen.includes(h.id)) && h.when(game));

  const { sel, setSel, drag, ghost, trayRow, rolling, setRolling, put, tapDie, startDrag, markEdges } = useDice(game.dice, (id, slot: SlotId | null, onto) => {
    const next = place(game, id, slot, onto);
    if (next !== game) hear(slot ? 'place' : 'take');
    setGame(next);
  });
  const chosen = game.dice.find((d) => d.id === sel);

  useEffect(() => {
    if (!play) return;
    const step = play.steps[play.at];
    if (sound && step) playSound(step.sound);
    const timer = setTimeout(() => {
      if (play.at + 1 < play.steps.length) return setPlay({ ...play, at: play.at + 1 });
      if (sound) playSound(play.last);
      setPlay(null);
      setRolling('all');
    }, step?.ms ?? 0);
    return () => clearTimeout(timer);
  }, [play, sound, setRolling]);
  const skip = () => {
    if (play) hear(play.last);
    setPlay(null);
    setRolling('all');
  };
  const step = play?.steps[play.at];
  const floats = play ? { month: game.month, items: shown(game, CITIES.filter((c) => isTold(play, c))) } : results;
  const host = game.phase === 'host';

  // War drums while the army is close: they beat faster and faster until it lands, then on and on.
  const near = now.countdown / COUNTDOWN.full;
  const beat = !sound || play || game.result ? 0 : host ? 2600 : near >= 0.75 ? 3600 - (near - 0.75) * 9600 : 0;
  useEffect(() => {
    if (!beat) return;
    const timer = setInterval(() => !document.hidden && playSound('drum'), beat);
    return () => clearInterval(timer);
  }, [beat]);

  const pickable = (die: Die, kind: Work) => (kind === 'refit' ? canRefit(game, die) : canUpgrade(game, die, kind));
  const offered = (kind: Work) => game.dice.some((d) => pickable(d, kind));
  const canSpend = canBuy(game) || WORKS.some(offered);
  const improve = (die: Die, kind: Work) => {
    if (!pickable(die, kind)) return;
    hear('gain');
    setGame(kind === 'refit' ? refitDie(game, die.id) : upgradeDie(game, die.id, kind));
    setPicking(null);
  };
  const startPicking = (kind: Work) => {
    setShop(false);
    setSel(null);
    if (chosen && pickable(chosen, kind)) improve(chosen, kind);
    else setPicking(kind);
  };
  const buy = () => {
    hear('buy');
    setRolling(game.nextId);
    setShop(false);
    setGame(buyDie(game));
  };

  const dice = (slot: SlotId | null) =>
    inSlot(game, slot).map((die, i) => (
      <DieButton
        // A new key every month starts the roll animation again.
        key={`${die.id}-${game.month}`}
        id={die.id}
        face={die.face}
        order={i}
        selected={sel === die.id}
        roll={!play && (rolling === 'all' || rolling === die.id)}
        dragging={drag?.id === die.id}
        storm={die.upgrade === 'storm'}
        guard={die.upgrade === 'guard'}
        level={die.level}
        plus={extra(game, die) || undefined}
        pick={picking ? pickable(die, picking) : undefined}
        onPointerDown={picking ? () => {} : startDrag(die)}
        onClick={() => (picking ? improve(die, picking) : tapDie(die))}
      />
    ));
  const squares = (slot: SlotId, inside?: ReactNode) => (
    <>
      {dice(slot)}
      {Array.from({ length: room(game, slot) - inSlot(game, slot).length }, (_, i) => (
        <button key={`empty-${i}`} type="button" className="rq-square" disabled={!chosen} aria-label={slot === 'economy' ? tx('经济', 'Economy') : tx(`放到${CITY[slot]}`, `To ${CITY[slot]}`)}>
          {inside}
        </button>
      ))}
    </>
  );

  const end = () => {
    const next = endMonth(game);
    const story = tell(game, next.report);
    if (hint && !hint.again) setSeen([...seen, hint.id]);
    if (sound) unlockSound();
    setResults({ month: game.month, items: shown(game, CITIES) });
    setSel(null);
    setPicking(null);
    setGame(next.game);
    if (settings.motion) setPlay(story);
    else {
      hear(summary(story));
      setRolling('all');
    }
  };
  const start = () => {
    setGame(newGame());
    setRolling('all');
    setResults(null);
    setPlay(null);
    setSel(null);
    setPicking(null);
    setHelp(false);
  };
  const mood = now.phase === 'host' && !(step?.kind === 'dawn') ? ' rq-app--host' : near >= 0.75 ? ' rq-app--near' : near >= 0.5 ? ' rq-app--omen' : '';
  const card = (c: CityId, kind: 'taifa' | 'toledo' | 'route') => (
    <CityCard
      key={c}
      id={c}
      kind={kind}
      game={game}
      now={now}
      phase={step && 'line' in step && step.line === c && step.kind !== 'omen' ? step.kind : undefined}
      told={!!play && (isTold(play, c) || play.steps.slice(0, play.at + 1).some((s) => s.kind === 'march'))}
      over={drag?.over === c}
      onPut={chosen && room(game, c) > 0 ? () => put(chosen.id, c) : undefined}
    >
      {squares(c)}
    </CityCard>
  );
  const dragDie = drag && game.dice.find((d) => d.id === drag.id);

  return (
    <div className={`rq-app rq-app--green rq-app--fitna rq-app--toledo${mood}`}>
      <header className="rq-bar">
        <a className="rq-icon" href={import.meta.env.BASE_URL} aria-label={tx('关闭，回到所有 app', 'Close and return to all ideas')}>
          <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
            <path d="M5 5 19 19M19 5 5 19" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
          </svg>
        </a>
        <span className="rq-bar__goal">
          <b>{tx(`第 ${game.month} 月`, `Month ${game.month}`)}</b>
        </span>
        <button type="button" className="rq-aim" aria-haspopup="dialog" disabled={!!play} onClick={() => setGoal(true)}>
          <Flag /> {tx('目标', 'Goal')}
        </button>
        <button type="button" className="rq-icon" onClick={() => setHelp(true)} aria-label={tx('设置和玩法', 'Settings and rules')}>
          <Gear />
        </button>
      </header>

      <Countdown game={game} now={now} jump={step?.kind === 'omen'} />

      <div className="rq-stage">
        <ToledoMap game={now} results={floats} />
        {host && (
          <FoeStrip total={now.host} bench={game.idle} shining={step?.kind === 'more'}>
            <ReliefClock left={1} label={tx(`每月再来 ${HOST.more} 颗黑骰`, `${HOST.more} more black dice every month`)} />
          </FoeStrip>
        )}
        {picking && (
          <p className="rq-hint" role="status">
            {picking === 'guard'
              ? tx(`点一颗骰子升级：敌人到城下时，每级 +${UPGRADE.adds}。`, `Tap a die: +${UPGRADE.adds} a level once the enemy is at your walls.`)
              : picking === 'storm'
                ? tx(`点一颗骰子升级：你到城下攻城时，每级 +${UPGRADE.adds}。`, `Tap a die: +${UPGRADE.adds} a level when you besiege a city.`)
                : tx('点一颗攻城骰，改成同级的守城骰。', 'Tap a siege die to make it a guard die of the same level.')}
          </p>
        )}
        {hint && !picking && !play && !game.result && (
          <p className={`rq-hint${host ? ' rq-hint--below' : ''}`} role="status">
            {hint.picture === 'countdown' ? <CountdownLesson /> : hint.picture === 'routes' ? <RoutesLesson /> : hint.text(game)}
          </p>
        )}
        {step?.kind === 'more' && <More />}
        {step?.kind === 'dawn' && <Dawn />}
      </div>

      {host ? (
        <div className="rq-siege">
          {card('toledo', 'toledo')}
          {/* A city that must be held needs room for its three squares; a road only passed is narrower. */}
          <div className="rq-siege__routes" style={{ gridTemplateColumns: BUFFERS.map((r) => `minmax(0, ${owns(game, r) ? 1 : 0.75}fr)`).join(' ') }}>{BUFFERS.map((r) => card(r, 'route'))}</div>
        </div>
      ) : (
        <div className="rq-fronts rq-fronts--taifas">{CITIES.map((c) => card(c, 'taifa'))}</div>
      )}

      <div className="rq-hand">
        <div className={`rq-purse rq-purse--small${drag?.over === 'economy' ? ' rq-over' : ''}${chosen ? ' rq-armed' : ''}`} data-slot="economy" onClick={() => chosen && put(chosen.id, 'economy')}>
          <span className="rq-purse__gold">
            <Coin />
            <b key={now.gold} className={step?.kind === 'gold' ? 'rq-pop' : undefined}>
              {now.gold}
            </b>
            {income(game) > 0 && !play && <em>+{income(game)}</em>}
          </span>
          {squares('economy', <Coin />)}
        </div>
        <div className={`rq-tray${!play && !picking && !canPlace(game) ? ' rq-tray--idle' : ''}${drag?.over === 'tray' ? ' rq-over' : ''}`} data-slot="tray" ref={trayRow} onScroll={markEdges}>
          {dice(null)}
        </div>
      </div>

      <footer className="rq-foot">
        <button
          type="button"
          className={`rq-btn rq-btn--spend${picking || (!play && canSpend) ? ' rq-btn--ready' : ''}`}
          disabled={!!play}
          aria-haspopup={picking ? undefined : 'dialog'}
          onClick={() => (picking ? setPicking(null) : setShop(true))}
        >
          {picking ? (
            tx('取消', 'Cancel')
          ) : (
            <>
              <Coin /> {tx('花钱', 'Spend')}
            </>
          )}
        </button>
        <button type="button" className={`rq-btn rq-btn--main${!canPlace(game) ? ' rq-btn--ready' : ''}`} onClick={play ? skip : end}>
          {play ? tx('跳过', 'Skip') : tx('结束本月', 'End month')}
        </button>
      </footer>

      {play && <button type="button" className="rq-skipper" onClick={skip} aria-label={tx('跳过动画', 'Skip the animation')} />}
      {dragDie && drag && <GhostDie ref={ghost} face={dragDie.face} storm={dragDie.upgrade === 'storm'} guard={dragDie.upgrade === 'guard'} level={dragDie.level} x={drag.x} y={drag.y} />}

      {step?.kind === 'landing' && <Landing />}
      {!play && game.result && <End game={game} onHome={onHome} onAgain={start} />}

      {shop && (
        <Sheet onClose={() => setShop(false)}>
          <h2 className="rq-shop__head">
            {tx('花钱', 'Spend')}
            <span className="rq-coins">
              <Coin /> {game.gold}
            </span>
          </h2>
          <button type="button" className="rq-offer" disabled={!offered('storm')} onClick={() => startPicking('storm')}>
            <span className="rq-offer__dice" aria-hidden="true">
              <span className="rq-die rq-die--bond">
                <Face face={4} />
                <StormMark />
              </span>
              <em>+{UPGRADE.adds}</em>
            </span>
            <span>
              <b>{tx('升级：攻城骰', 'Siege die')}</b>
              <small>{tx(`攻城时每级 +${UPGRADE.adds}，最多 ${UPGRADE.most.storm} 级。大军来后没用。`, `+${UPGRADE.adds} a level at their walls, up to ${UPGRADE.most.storm}. No use once the army lands.`)}</small>
            </span>
            <Price full={!game.dice.some((d) => fits(d, 'storm'))} n={UPGRADE.price} />
          </button>
          <button type="button" className="rq-offer" disabled={!offered('guard')} onClick={() => startPicking('guard')}>
            <span className="rq-offer__dice" aria-hidden="true">
              <span className="rq-die rq-die--bond">
                <Face face={5} />
                <GuardMark />
              </span>
              <em>+{UPGRADE.adds}</em>
            </span>
            <span>
              <b>{tx('升级：守城骰', 'Guard die')}</b>
              <small>{tx(`守城时每级 +${UPGRADE.adds}，最多 ${UPGRADE.most.guard} 级。`, `+${UPGRADE.adds} a level at your walls, up to ${UPGRADE.most.guard}.`)}</small>
            </span>
            <Price full={!game.dice.some((d) => fits(d, 'guard'))} n={UPGRADE.price} />
          </button>
          <button type="button" className="rq-offer" disabled={!offered('refit')} onClick={() => startPicking('refit')}>
            <span className="rq-offer__dice" aria-hidden="true">
              <span className="rq-die rq-die--bond">
                <Face face={4} />
                <StormMark />
              </span>
              <em>→</em>
            </span>
            <span>
              <b>{tx('改装', 'Refit')}</b>
              <small>{tx(`攻城骰改成守城骰，级数不变。`, `A siege die becomes a guard die of the same level.`)}</small>
            </span>
            <Price full={false} n={REFIT} />
          </button>
          <button type="button" className="rq-offer" disabled={!canBuy(game)} onClick={buy}>
            <span className="rq-offer__dice" aria-hidden="true">
              <span className="rq-die">
                <Face face={5} />
              </span>
            </span>
            <span>
              <b>{tx('买骰子', 'Buy a die')}</b>
              <small>{tx(`整局最多买 ${DIE_PRICES.length} 颗，本月就能用。`, `At most ${DIE_PRICES.length} in the game. Ready this month.`)}</small>
            </span>
            <Price full={diePrice(game) === undefined} n={diePrice(game) ?? 0} />
          </button>
          <button type="button" className="rq-btn rq-btn--main" onClick={() => setShop(false)}>
            {tx('关闭', 'Close')}
          </button>
        </Sheet>
      )}

      {goal && <Goal onClose={() => setGoal(false)} />}

      {help && (
        <Sheet onClose={() => setHelp(false)}>
          <h2>{tx('设置', 'Settings')}</h2>
          <Switch on={settings.sound} onFlip={() => setSettings({ ...settings, sound: !settings.sound })}>
            {tx('声音', 'Sound')}
          </Switch>
          <Switch on={settings.motion} onFlip={() => setSettings({ ...settings, motion: !settings.motion })}>
            {tx('结算动画', 'End-of-month animation')}
          </Switch>
          <Rules />
          <History />
          <button type="button" className="rq-btn" onClick={start}>
            {tx('重新开始', 'Start over')}
          </button>
          <button type="button" className="rq-btn" onClick={onHome}>
            {tx('选关', 'Choose a level')}
          </button>
          <button type="button" className="rq-btn rq-btn--main" onClick={() => setHelp(false)}>
            {tx('关闭', 'Close')}
          </button>
        </Sheet>
      )}
    </div>
  );
}

function Rules() {
  return (
    <details>
      <summary>{tx('玩法', 'How to play')}</summary>
      <ul>
        <li>{tx(`倒计时每月 +${COUNTDOWN.month}，每拿一座城再 +${COUNTDOWN.city}。满 ${COUNTDOWN.full} 大军登陆，托莱多那时要在你手里，再守 ${STAND} 个月就赢。`, `The countdown grows by ${COUNTDOWN.month} a month and by ${COUNTDOWN.city} for each city taken. At ${COUNTDOWN.full} the army lands. Hold Toledo then and for ${STAND} more months to win.`)}</li>
        <li>{tx('拿下一座城多一颗骰子，丢一座少一颗，先少没升级过的。', 'A city taken is a die more, a city lost a die less, a plain one first.')}</li>
        <li>{tx(`没被你打、也没被拿下的泰法，每月各交 ${TRIBUTE} 金，大军登陆后不再交。`, `Each taifa you neither attack nor hold pays ${TRIBUTE} gold a month, until the army lands.`)}</li>
        <li>{tx(`到每座城都有一条路，每格约 ${STEP} 公里，从离它最近的己方城出发。多几点前进几格，少几点退几格。`, `A road leads to every city from your nearest one; a step is about ${STEP} km. You move as many steps as you win or lose by.`)}</li>
        <li>{tx(`到城下才能攻城。托莱多城墙 +${TAIFA.toledo.wall}，攒满 ${TAIFA.toledo.need} 拿下；其他三城 +${TAIFA.cordoba.wall}，攒满 ${TAIFA.cordoba.need}。城墙一直算；点数不如他，或者没放骰子，差几点进度就退几点。`, `At the walls you besiege. Toledo has a wall of +${TAIFA.toledo.wall} and falls at ${TAIFA.toledo.need}; the others have +${TAIFA.cordoba.wall} and fall at ${TAIFA.cordoba.need}. The wall always counts: with fewer points than he has, or no dice at all, the siege drops by the difference.`)}</li>
        <li>{tx(`大军登陆时 ${HOST.first} 颗骰子，每月 +${HOST.more}，分三路。每路、每座缓冲城最多上 ${HOST.route} 颗，几路合围托莱多一共最多 ${HOST.toledo} 颗。大点数先上，其余在旁边等。`, `The army lands with ${HOST.first} dice, ${HOST.more} more each month, on three routes. At most ${HOST.route} fight on a route or at a city on it, and at most ${HOST.toledo} at Toledo, however many armies are there. The best go first, the rest wait.`)}</li>
        <li>{tx('每路每月按点数前进。路上有你的城，要先攻下；没有就直奔托莱多。', 'An army moves as many steps as its points. A city of yours on its route has to fall first; without one it makes straight for Toledo.')}</li>
        <li>{tx(`托莱多放 ${HOLD.toledo.room} 颗，城墙 +${HOLD.toledo.wall}，攒满 ${HOLD.toledo.need} 失守。缓冲城放 ${HOLD.cordoba.room} 颗，没有城墙，满 ${HOLD.cordoba.need} 失守。你多几点就压回几点。`, `Toledo holds ${HOLD.toledo.room} dice behind a wall of +${HOLD.toledo.wall} and falls at ${HOLD.toledo.need}. The other cities hold ${HOLD.cordoba.room}, have no wall and fall at ${HOLD.cordoba.need}. Win by 3 and the siege drops by 3.`)}</li>
        <li>{tx(`敌人还没到城下，放在缓冲城的骰子也能拖慢那一路。`, `Dice in a city slow the army on its route even before it arrives.`)}</li>
        <li>{tx(`${UPGRADE.price} 金升一级：攻城骰最多 ${UPGRADE.most.storm} 级，守城骰最多 ${UPGRADE.most.guard} 级，每级 +${UPGRADE.adds}。${REFIT} 金把攻城骰改成守城骰。买骰子 ${DIE_PRICES.join('、')} 金。`, `${UPGRADE.price} gold a level: siege dice have up to ${UPGRADE.most.storm}, guard dice up to ${UPGRADE.most.guard}, each +${UPGRADE.adds}. ${REFIT} gold turn a siege die into a guard die. Dice cost ${DIE_PRICES.join(', then ')} gold.`)}</li>
        <li>{tx(`赢时托莱多被攻进度不超过 ${STARS[0]} 得三星，不超过 ${STARS[1]} 得两星。`, `Win with the siege of Toledo at ${STARS[0]} or less for three stars, ${STARS[1]} or less for two.`)}</li>
      </ul>
    </details>
  );
}

function History() {
  return (
    <details>
      <summary>{tx('详情', 'Details')}</summary>
      {STORY.map((s) => (
        <details key={s.name}>
          <summary>
            {s.name} <small>{s.year}</small>
          </summary>
          <p>{s.text}</p>
        </details>
      ))}
    </details>
  );
}

/** The last card: how it went and, below three stars, how to do better. */
function End({ game, onHome, onAgain }: { game: Game; onHome: () => void; onAgain: () => void }) {
  const win = game.result === 'won';
  const harm = game.threat.toledo;
  const stars = harm <= STARS[0] ? 3 : harm <= STARS[1] ? 2 : 1;
  return (
    <Sheet>
      <h2>{win ? tx('托莱多守住了', 'Toledo stands') : game.why === 'late' ? tx('大军来了，托莱多还没到手', 'They came, and Toledo was not yours') : tx('托莱多失守', 'Toledo has fallen')}</h2>
      {win && (
        <p>
          <span className="rq-stars" role="img" aria-label={tx(`${stars} 星`, `${stars} of 3 stars`)}>
            {'★'.repeat(stars)}
            <i>{'★'.repeat(3 - stars)}</i>
          </span>{' '}
          {tx(`被攻进度 ${harm}/${HOLD.toledo.need}`, `Siege at ${harm} of ${HOLD.toledo.need}`)}
        </p>
      )}
      {!win && game.why === 'fell' && <p>{tx(`守了 ${game.held}/${STAND} 个月`, `Held for ${game.held} of ${STAND} months`)}</p>}
      {(!win || stars < 3) && (
        <div className="rq-goal rq-goal--text">
          {win && (
            <p>
              <b>
                <span className="rq-stars">★★★</span> {tx(`守完时进度不超过 ${STARS[0]}`, `End with the siege at ${STARS[0]} or less`)}
              </b>
            </p>
          )}
          <p>
            {game.why === 'late'
              ? tx('每月把大骰子压在托莱多一路，先升一颗攻城骰。别的城会让大军来得更早，先别急着拿。', 'Send your best dice to Toledo every month and upgrade a siege die first. Other cities bring the army sooner, so let them wait.')
              : tx('拿下托莱多后再占一座城，挡住一路大军。倒计时过半就攒钱升守城骰，登陆前再买两颗骰子。', 'After Toledo take one more city to hold up one army. From half way on put your gold into guard dice, and buy both dice before they land.')}
          </p>
        </div>
      )}
      <History />
      <button type="button" className="rq-btn" onClick={onHome}>
        {tx('选关', 'Choose a level')}
      </button>
      <button type="button" className="rq-btn rq-btn--main" onClick={onAgain}>
        {tx('再来一局', 'Play again')}
      </button>
    </Sheet>
  );
}

function outcomeText(o: Outcome) {
  switch (o.type) {
    case 'siege':
      return o.falls ? tx('拿下！', 'Taken!') : `+${o.points}`;
    case 'besieged':
      return o.falls ? tx('失守！', 'Lost!') : `+${o.points}`;
    case 'ease':
    case 'slip':
      return `−${o.points}`;
    case 'march':
      return o.back ? tx(`退 ${o.steps} 格`, `Back ${o.steps}`) : tx(`进 ${o.steps} 格`, `Go ${o.steps}`);
    case 'hold':
      return tx('僵持', 'No change');
    default:
      return '';
  }
}
const toneOf = (o: Outcome) => (o.type === 'siege' || o.type === 'ease' ? 'good' : o.type === 'besieged' || o.type === 'slip' ? 'bad' : o.type === 'march' ? (o.back ? 'bad' : 'good') : 'flat');

interface CardProps {
  id: CityId;
  /** A city to win, Toledo to hold, or a route of the Almoravids with or without a city of the player on it. */
  kind: 'taifa' | 'toledo' | 'route';
  /** The month with the dice as they lie. */
  game: Game;
  /** The month as far as it has been told. */
  now: Game;
  phase?: 'clash' | 'result';
  told: boolean;
  over: boolean;
  /** Missing while no die is chosen, or where none fits. */
  onPut?: () => void;
  children: ReactNode;
}

/** One city: the road to it or its siege, the enemy's dice and the player's. */
function CityCard({ id, kind, game, now, phase, told, over, onPut, children }: CardProps) {
  const o = outcome(game, id);
  const tone = toneOf(o);
  const own = owns(now, id);
  const buffer = id === 'toledo' ? null : id;
  const route = kind === 'route' && buffer ? now.routes[buffer] : null;
  // Which bar: the road of the player, the road of an army, or a siege by one of them.
  const besieged = kind === 'toledo' || (!!route && !!buffer && own && arrived(now, buffer));
  const siege = kind === 'taifa' && !own && atWalls(now, id);
  const need = kind === 'taifa' ? TAIFA[id].need : HOLD[id].need;
  const points = kind === 'taifa' ? now.roads[id].siege : now.threat[id];
  const more = !told && (o.type === 'siege' || o.type === 'besieged') ? o.points : 0;
  const less = !told && (o.type === 'slip' || o.type === 'ease') ? o.points : 0;
  const length = route && buffer ? (own ? gate(buffer) : routeEnd(buffer)) : roadLength(now, id);
  const at = route ? route.pos : now.roads[id].pos;
  const next = told ? 0 : route && buffer ? advance(game, buffer) : o.type === 'march' ? (o.back ? -o.steps : o.steps) : 0;

  const enemy = foes(game, id);
  const [m, t] = [mine(game, id), sum(enemy)];
  // At the walls the score always holds the wall, and the siege moves by the difference.
  const hisWall = siege ? TAIFA[id].wall : 0;
  const myWall = besieged && t > 0 ? HOLD[id].wall : 0;
  const lost = kind === 'route' && isBlack(now, id);
  const text = outcomeText(o);
  const sign = (o.type === 'siege' || o.type === 'besieged' || o.type === 'ease' || o.type === 'slip') && !('falls' in o && o.falls);
  const won = kind === 'taifa' && own;
  return (
    <section
      data-slot={room(game, id) > 0 ? id : undefined}
      className={`rq-front rq-front--side rq-front--city rq-front--${kind}${won ? ' rq-front--won' : ''}${lost ? ' rq-front--black' : ''}${id === 'toledo' ? ' rq-front--prize' : ''}${phase ? ` rq-front--${phase} rq-front--${tone}` : ''}${over ? ' rq-over' : ''}${onPut ? ' rq-armed' : ''}`}
      onClick={onPut}
    >
      <h3>
        {CITY[id]}
        {o.type !== 'quiet' && !won ? (
          <span className={`rq-out${sign ? ' rq-out--sign' : ''} rq-out--${tone}`} role="img" aria-label={sign ? tx(`攻城进度 ${text}`, `Siege ${text}`) : text}>
            {sign && <SiegeMark held={kind !== 'taifa'} />}
            {text}
          </span>
        ) : pays(game, id) && !won ? (
          <span className="rq-tribute" role="img" aria-label={tx(`每月交 ${TRIBUTE} 金`, `Pays ${TRIBUTE} gold a month`)}>
            +{TRIBUTE}
            <Coin />
          </span>
        ) : null}
      </h3>
      {won ? (
        <div className="rq-front__won">
          <Castle />
          <span>+</span>
          <span className="rq-die" aria-hidden="true">
            <Face face={6} />
          </span>
          <b>{tx('已拿下', 'Yours')}</b>
        </div>
      ) : (
        <>
          {besieged || siege ? (
            <div className={`rq-gauge${besieged ? ' rq-gauge--almoravid' : ''}`} role="img" aria-label={`${CITY[id]} ${points}/${need}`}>
              {more > 0 && <u style={{ width: `${Math.min(100, ((points + more) / need) * 100)}%` }} />}
              <i style={{ width: `${Math.min(100, (points / need) * 100)}%` }} />
              {less > 0 && <s style={{ left: `${((points - less) / need) * 100}%`, width: `${(less / need) * 100}%` }} />}
              <SiegeMark held={besieged} />
              <span>
                {Math.min(points, need)}/{need}
              </span>
            </div>
          ) : (
            <div
              className={`rq-war__steps${route ? ' rq-war__steps--host' : ''}`}
              role="img"
              aria-label={route ? tx(`大军离${CITY[own ? id : 'toledo']}还有 ${Math.max(0, length - at)} 格`, `The army is ${Math.max(0, length - at)} steps from ${CITY[own ? id : 'toledo']}`) : tx(`离${CITY[id]}还有 ${length - at} 格`, `${length - at} steps to ${CITY[id]}`)}
            >
              {Array.from({ length }, (_, i) => (
                <i key={i} className={`${i < at ? 'on' : 'off'}${(next > 0 && i >= at && i < at + next) || (i < at && i >= at + next) ? ' next' : ''}`} />
              ))}
              {route && !own && <Castle />}
            </div>
          )}
          <div className="rq-side__clash">
            <span className="rq-foerow" role="img" aria-label={enemy.length ? tx(`敌人的骰子 ${enemy.join('、')}`, `Enemy dice ${enemy.join(', ')}`) : tx('还没有敌人', 'No enemy yet')}>
              {enemy.map((face, i) => (
                <span key={`${game.month}-${i}`} className={`rq-foe${kind === 'taifa' ? '' : ' rq-foe--almoravid'}`}>
                  <Face face={face} />
                </span>
              ))}
              {/* His free places show how many he can send at most. */}
              {enemy.length > 0 && kind !== 'taifa' && Array.from({ length: Math.max(0, (kind === 'toledo' ? HOST.toledo : HOST.route) - enemy.length) }, (_, i) => <span key={`free-${i}`} className="rq-foe rq-foe--empty" />)}
            </span>
            {(kind !== 'route' || own) && (
              <span className="rq-score" role="img" aria-label={tx(`我方 ${m + myWall}，敌方 ${t + hisWall}`, `You ${m + myWall}, enemy ${t + hisWall}`)}>
                {hisWall > 0 && (
                  <span className="rq-wall">
                    <Castle />+{hisWall}
                  </span>
                )}
                <b className="foe">{t + hisWall}</b>
                <i>:</i>
                <b className={m + myWall > t + hisWall ? 'win' : ''}>{m + myWall}</b>
                {myWall > 0 && (
                  <span className="rq-wall rq-wall--mine">
                    <Castle />+{myWall}
                  </span>
                )}
              </span>
            )}
          </div>
          {room(game, id) > 0 ? <div className="rq-front__dice">{children}</div> : <p className="rq-front__open">{buffer && arrived(now, buffer) ? tx('已到托莱多', 'At Toledo') : lost ? tx('已失守', 'Lost') : tx('直奔托莱多', 'Straight to Toledo')}</p>}
        </>
      )}
    </section>
  );
}
