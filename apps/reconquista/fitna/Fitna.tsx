import { useEffect, useState, type ReactNode } from 'react';
import { tx } from '../../../shared/i18n';
import { usePersistentState } from '../../../shared/storage';
import { BondMark, DieButton, Face, GhostDie, GuardMark } from '../DieView';
import { Castle, Coin, Gear, Price, Sheet, SiegeMark, Stars, Switch } from '../parts';
import { firstSettings, storage } from '../save';
import { playSound, unlockSound, type SoundId } from '../sounds';
import { useDice } from '../useDice';
import { Flag } from '../valley/Goal';
import {
  ATTACK,
  DEED,
  DIE_PRICE,
  FAVOUR,
  FRONT,
  GOAL,
  MONTHS,
  OWN,
  RAID,
  ROAD,
  SIDES,
  SPARE_CITIES,
  STARS,
  THEIR,
  UPGRADE,
  WIDTH,
  atHis,
  atOwn,
  attacks,
  buyDie,
  canBuy,
  canPlace,
  canUpgrade,
  citiesOf,
  deed,
  diceOf,
  endMonth,
  extra,
  fits,
  inSlot,
  income,
  mine,
  newGame,
  outcome,
  place,
  room,
  theirs,
  upgradeDie,
  war,
  won,
  type CityId,
  type Die,
  type Front,
  type Game,
  type Gift,
  type Outcome,
  type SideId,
  type SlotId,
  type Upgrade,
} from './engine';
import { FitnaMap } from './FitnaMap';
import { Goal } from './Goal';
import { HINTS } from './hints';
import { Hands, Sword, Truce } from './icons';
import { FavourLesson, UnionLesson } from './Lesson';
import { CITY, SIDE } from './names';
import { isFought, isTold, scene, summary, tell, type Play } from './settle';
import { STORY } from './story';

export const FITNA_SAVE = 'fitna-v3';
export const FITNA_HINTS = 'fitna-hints-v1';
const KINDS: Upgrade[] = ['bond', 'guard'];

type Shown = { side: SideId; city: CityId; outcome: Outcome }[];
/** The results of a month with the cities they were about. */
const shown = (g: Game, sides: SideId[]): Shown =>
  sides.map((side) => {
    const o = outcome(g, side);
    const own = o.type === 'besieged' || (o.type === 'ease' && o.foe);
    return { side, outcome: o, city: own ? g.sides[side].own : g.sides[side].his };
  });

/** The fourth level: a small county between the two halves of a broken caliphate. */
export function Fitna({ onHome, onNext }: { onHome: () => void; onNext: () => void }) {
  const [saved, setGame] = usePersistentState<Game>(storage, FITNA_SAVE, newGame());
  const [settings, setSettings] = usePersistentState(storage, 'settings', firstSettings);
  const [seen, setSeen] = usePersistentState<string[]>(storage, FITNA_HINTS, []);
  /** The month being settled on screen. The saved game is already in the next month. */
  const [play, setPlay] = useState<Play | null>(null);
  const game = play ? play.before : saved;
  /** What the map and the gauges show: while a month is settled, as much of it as has been told. */
  const now = play ? scene(play) : saved;
  const [results, setResults] = useState<{ month: number; items: Shown } | null>(null);
  const [help, setHelp] = useState(false);
  const [goal, setGoal] = useState(false);
  /** The menu of what gold can buy. */
  const [shop, setShop] = useState(false);
  /** The upgrade that waits for a die. */
  const [picking, setPicking] = useState<Upgrade | null>(null);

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
  const floats = play ? { month: game.month, items: shown(game, SIDES.filter((id) => isTold(play, id))) } : results;

  const pickable = (die: Die, kind: Upgrade) => canUpgrade(game, die, kind);
  const offered = (kind: Upgrade) => game.dice.some((d) => pickable(d, kind));
  const canSpend = canBuy(game) || KINDS.some(offered);
  const improve = (die: Die, kind: Upgrade) => {
    if (!pickable(die, kind)) return;
    hear('gain');
    setGame(upgradeDie(game, die.id, kind));
    setPicking(null);
  };
  const startPicking = (kind: Upgrade) => {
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
        bond={die.upgrade === 'bond'}
        guard={die.upgrade === 'guard'}
        twice={die.twice}
        plus={extra(game, die) || undefined}
        pick={picking ? pickable(die, picking) : undefined}
        onPointerDown={picking ? () => {} : startDrag(die)}
        onClick={() => (picking ? improve(die, picking) : tapDie(die))}
      />
    ));
  const squares = (slot: SlotId, inside?: ReactNode) => (
    <>
      {dice(slot)}
      {Array.from({ length: room(slot) - inSlot(game, slot).length }, (_, i) => (
        <button key={`empty-${i}`} type="button" className="rq-square" disabled={!chosen} aria-label={slot === 'economy' ? tx('经济', 'Economy') : tx(`放到${SIDE[slot]}`, `Against the ${SIDE[slot]}`)}>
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
    setResults({ month: game.month, items: shown(game, SIDES) });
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
  const dragDie = drag && game.dice.find((d) => d.id === drag.id);

  return (
    <div className="rq-app rq-app--green rq-app--fitna">
      <header className="rq-bar">
        <a className="rq-icon" href={import.meta.env.BASE_URL} aria-label={tx('关闭，回到所有 app', 'Close and return to all ideas')}>
          <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
            <path d="M5 5 19 19M19 5 5 19" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
          </svg>
        </a>
        <span className="rq-bar__goal">
          <b>{tx(`第 ${game.month} 月`, `Month ${game.month}`)}</b>/{MONTHS}
          <span key={won(now)} className="rq-won rq-pop" role="img" aria-label={tx(`拿到 ${won(now)}/${GOAL} 座城`, `${won(now)} of ${GOAL} cities won`)}>
            <Castle />
            {won(now)}/{GOAL}
          </span>
        </span>
        <button type="button" className="rq-aim" aria-haspopup="dialog" disabled={!!play} onClick={() => setGoal(true)}>
          <Flag /> {tx('目标', 'Goal')}
        </button>
        <button type="button" className="rq-icon" onClick={() => setHelp(true)} aria-label={tx('设置和玩法', 'Settings and rules')}>
          <Gear />
        </button>
      </header>

      <div className="rq-stage">
        <FitnaMap game={now} results={floats} />
        {picking && (
          <p className="rq-hint" role="status">
            {picking === 'guard'
              ? tx(`点一颗骰子升级：单独防守时 +${UPGRADE.adds}，升过的变成 +${UPGRADE.more}。`, `Tap a die: +${UPGRADE.adds} when it defends alone, +${UPGRADE.more} the second time.`)
              : tx(`点一颗骰子升级：旁边有同点骰子时 +${UPGRADE.adds}，升过的变成 +${UPGRADE.more}。`, `Tap a die: +${UPGRADE.adds} beside the same number, +${UPGRADE.more} the second time.`)}
          </p>
        )}
        {hint && !picking && !play && !game.result && (
          <p className="rq-hint" role="status">
            {hint.picture === 'favour' ? <FavourLesson /> : hint.picture === 'union' ? <UnionLesson /> : hint.text(game)}
          </p>
        )}
        {step?.kind === 'gift' && <Given gift={step.gift} />}
      </div>

      <div className="rq-wars">
        {game.fronts.map((f, i) => (
          <WarLine key={i} front={f} now={now.fronts[i]} told={!!play && isFought(play, i)} active={step?.kind === 'war' && step.front === i} month={game.month} />
        ))}
      </div>

      <div className="rq-fronts rq-fronts--sides">
        {SIDES.map((id) => (
          <SideCard
            key={id}
            id={id}
            game={game}
            now={now}
            phase={step && 'line' in step && step.line === id ? step.kind : undefined}
            told={!!play && isTold(play, id)}
            over={drag?.over === id}
            onPut={chosen ? () => put(chosen.id, id) : undefined}
          >
            {squares(id)}
          </SideCard>
        ))}
      </div>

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
      {dragDie && drag && <GhostDie ref={ghost} face={dragDie.face} bond={dragDie.upgrade === 'bond'} guard={dragDie.upgrade === 'guard'} twice={dragDie.twice} x={drag.x} y={drag.y} />}

      {!play && game.result && <End game={game} onHome={onHome} onNext={onNext} onAgain={start} />}

      {shop && (
        <Sheet onClose={() => setShop(false)}>
          <h2 className="rq-shop__head">
            {tx('花钱', 'Spend')}
            <span className="rq-coins">
              <Coin /> {game.gold}
            </span>
          </h2>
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
              <small>{tx(`单独一颗防守时 +${UPGRADE.adds}，再升一次 +${UPGRADE.more}。`, `+${UPGRADE.adds} when it defends alone, +${UPGRADE.more} if upgraded twice.`)}</small>
            </span>
            <Price full={!game.dice.some((d) => fits(d, 'guard'))} n={UPGRADE.price} />
          </button>
          <button type="button" className="rq-offer" disabled={!offered('bond')} onClick={() => startPicking('bond')}>
            <span className="rq-offer__dice" aria-hidden="true">
              <span className="rq-die rq-die--bond">
                <Face face={3} />
                <BondMark />
              </span>
              <span className="rq-die">
                <Face face={3} />
              </span>
              <em>+{UPGRADE.adds}</em>
            </span>
            <span>
              <b>{tx('升级：并肩骰', 'Pair die')}</b>
              <small>{tx(`和同一处的骰子同点时 +${UPGRADE.adds}，再升一次 +${UPGRADE.more}。`, `+${UPGRADE.adds} beside the same number, +${UPGRADE.more} if upgraded twice.`)}</small>
            </span>
            <Price full={!game.dice.some((d) => fits(d, 'bond'))} n={UPGRADE.price} />
          </button>
          <button type="button" className="rq-offer" disabled={!canBuy(game)} onClick={buy}>
            <span className="rq-offer__dice" aria-hidden="true">
              <span className="rq-die">
                <Face face={5} />
              </span>
            </span>
            <span>
              <b>{tx('买骰子', 'Buy a die')}</b>
              <small>{tx('整局只能买这一颗，本月就能用。', 'Only one in the whole game. Ready this month.')}</small>
            </span>
            <Price full={game.bought} n={DIE_PRICE} />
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
        <li>{tx(`${MONTHS} 个月内拿到 ${GOAL} 座城就赢，布尔戈斯不算。布尔戈斯失守，或任何一派没城了，就输。`, `Win ${GOAL} cities within ${MONTHS} months; Burgos does not count. You lose if Burgos falls or either side has no city left.`)}</li>
        <li>{tx('骰子数 = 城数 + 1，三方都一样。多一座城多一颗，少一座少一颗，你少的先是没升级过的。', 'Everyone has one die for each city and one more. A lost city takes a die, one of your plain ones first.')}</li>
        <li>{tx(`你和每派之间有一条路，两城越远越长，每格约 ${ROAD.step} 公里。双方从中间开始，多几点就推进几格；到了城下才能攻城。换了城就换一条新路。`, `A road leads to each side, longer between cities further apart: a step is about ${ROAD.step} km. Armies start half way and move as many steps as they win by; only at the city can they besiege. A new city means a new road.`)}</li>
        <li>{tx(`放 ${ATTACK} 到 ${WIDTH} 颗是进攻：城墙 +${THEIR.wall}，多出的点数攒满 ${THEIR.need}，拿下这座城。`, `${ATTACK} or ${WIDTH} dice are an attack: the wall has +${THEIR.wall}, and what you have more adds up. At ${THEIR.need} the city is yours.`)}</li>
        <li>{tx(`只放 1 颗是防守，最多推回到路中间。你在城下时城墙 +${OWN.wall}，挡不住的点数攒满 ${OWN.need} 就丢一座城，最后才轮到布尔戈斯。你多几点就压回几点。`, `A single die defends and drives him back to the middle at most. Your wall has +${OWN.wall}; what gets through adds up, and at ${OWN.need} you lose a city, Burgos last of all. Win by 3 and it drops by 3.`)}</li>
        <li>{tx(`人情 0 到 ${FAVOUR.most}：进攻他 −${DEED.hit}；进攻他的对手 +${DEED.gain}，有进展 +${DEED.gain + DEED.won}。`, `Favour goes from 0 to ${FAVOUR.most}. Attacking a side costs ${DEED.hit} with it and earns ${DEED.gain} with the other, or ${DEED.gain + DEED.won} when you get anywhere.`)}</li>
        <li>{tx(`到 ${FAVOUR.calm} 他不打你；满 ${FAVOUR.most} 而且他有 ${SPARE_CITIES} 座城以上，就送你一座，先送他打下来的，人情退回 ${FAVOUR.after}。每派只送一次。`, `At ${FAVOUR.calm} he leaves you alone. At ${FAVOUR.most}, if he has ${SPARE_CITIES} cities or more, he gives you one, best a city he took himself, and favour goes back to ${FAVOUR.after}. Each side gives only once.`)}</li>
        <li>{tx(`平时他用 ${RAID.first} 颗骰子打你。你上个月进攻过他，他就调 ${RAID.back} 颗；人情低于 ${FAVOUR.war}，他看局势最多派 ${RAID.most} 颗。`, `Usually he turns ${RAID.first} die on you, ${RAID.back} in the month after you attacked him, and up to ${RAID.most} when favour is below ${FAVOUR.war}.`)}</li>
        <li>{tx('你的城数（布尔戈斯也算）超过弱的那派时，强的那派每月人情 −1。两派一样多就不扣。', 'Once you have more cities than the weaker side, Burgos included, the stronger side loses 1 favour a month. Equal sides lose none.')}</li>
        <li>{tx(`两派在两条战线互掐：也是从路中间开始，走到城下才攻城，城墙 +${FRONT.wall}，攒满 ${FRONT.need} 就夺城。哪边吃紧他就往哪边多派。`, `The two sides fight on two roads, from the middle to either city, walls +${FRONT.wall}, and at ${FRONT.need} points the city falls. They send more dice where it is tight.`)}</li>
        <li>{tx(`经济格几点得几金。${UPGRADE.price} 金升级一颗骰子，能升两次，第二次只能同一种，变成 +${UPGRADE.more}。${DIE_PRICE} 金买一颗，整局一次。`, `A die in the economy brings its points in gold. ${UPGRADE.price} gold upgrade a die; a second time, in the same way, makes it +${UPGRADE.more}. ${DIE_PRICE} gold buy a die, once in the game.`)}</li>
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
function End({ game, onHome, onNext, onAgain }: { game: Game; onHome: () => void; onNext: () => void; onAgain: () => void }) {
  const win = game.result === 'won';
  return (
    <Sheet>
      <h2>{win ? tx('卡斯蒂利亚坐收渔利', 'Castile takes the prize') : game.why === 'union' ? tx('哈里发国重新统一', 'The caliphate is whole again') : game.why === 'late' ? tx('时间到了', 'Out of time') : tx('布尔戈斯失守', 'Burgos has fallen')}</h2>
      {win && (
        <p>
          <Stars month={game.month} limits={STARS} /> {tx(`${game.month} 个月`, `${game.month} months`)}
        </p>
      )}
      {(!win || game.month > STARS[0]) && (
        <div className="rq-goal rq-goal--text">
          {win && (
            <p>
              <b>
                <span className="rq-stars">★★★</span> {tx(`${STARS[0]} 个月内拿到 ${GOAL} 座城`, `Win ${GOAL} cities within ${STARS[0]} months`)}
              </b>
              {tx(`，慢了 ${game.month - STARS[0]} 个月`, `. You were ${game.month - STARS[0]} over`)}
            </p>
          )}
          <p>
            {win
              ? tx('开头几个月把最大的骰子放进经济，早点升级。然后多打强的那派。哪派人情满 6 就送一座城，每派只送一次。', 'Put your best die in the economy in the first months and upgrade early. Then hit the stronger side more often. A side that owes you 6 favour gives you a city, each side only once.')
              : game.why === 'union'
                ? tx('一派太弱会被吞掉。看城数，打城多的那派，给弱的喘口气。', 'A side that grows too weak is swallowed. Count the cities and attack the side that has more.')
                : game.why === 'late'
                  ? tx('光防守拿不到城。升级两颗骰子后就进攻，每月尽量用 2 颗以上打强的那派。', 'Defence wins no cities. After two upgrades attack the stronger side with two dice or more every month.')
                  : tx('别同时得罪两派。有一派人情到 4，就少一边要防；快被攻破时先放一颗守城骰。', 'Do not anger both sides at once. With 4 favour one of them leaves you alone; when a city is about to fall, put a guard die there first.')}
          </p>
        </div>
      )}
      <History />
      <button type="button" className="rq-btn" onClick={onHome}>
        {tx('选关', 'Choose a level')}
      </button>
      {win && (
        <button type="button" className="rq-btn" onClick={onNext}>
          {tx('下一关：托莱多', 'Next level: Toledo')}
        </button>
      )}
      <button type="button" className="rq-btn rq-btn--main" onClick={onAgain}>
        {tx('再来一局', 'Play again')}
      </button>
    </Sheet>
  );
}

const FoeDice = ({ of, faces, month }: { of: SideId; faces: number[]; month: number }) => (
  <span className="rq-foerow" role="img" aria-label={faces.length ? tx(`${SIDE[of]}的骰子 ${faces.join('、')}`, `Dice of the ${SIDE[of]}: ${faces.join(', ')}`) : tx(`${SIDE[of]}没派骰子`, `No dice of the ${SIDE[of]}`)}>
    {faces.map((face, i) => (
      <span key={`${month}-${i}`} className={`rq-foe rq-foe--${of}`}>
        <Face face={face} />
      </span>
    ))}
  </span>
);

/** A road as squares: how far either end's army has come, and the squares that change hands this month. */
const Steps = ({ half, at, next, ends }: { half: number; at: number; next: number; ends: [string, string] }) => (
  <>
    {Array.from({ length: 2 * half }, (_, i) => (
      <i key={i} className={`${ends[i < at ? 0 : 1]}${(next > 0 && i >= at && i < at + next) || (i < at && i >= at + next) ? ' next' : ''}`} />
    ))}
  </>
);

/** A front between the two sides, only to look at. */
function WarLine({ front, now, told, active, month }: { front: Front; now: Front; told: boolean; active: boolean; month: number }) {
  const o = war(front);
  const next = !told && o.type === 'march' ? (o.by === 'cordoba' ? o.steps : -o.steps) : 0;
  const at = front.half + now.pos;
  const siege = Math.abs(now.pos) === front.half;
  const by: SideId = now.pos > 0 ? 'cordoba' : 'berbers';
  const more = !told && o.type === 'siege' ? o.points : 0;
  const name = `${CITY[front.ends.cordoba]} – ${CITY[front.ends.berbers]}`;
  return (
    <section className={`rq-war${active ? ' rq-war--active' : ''}`} aria-label={tx(`两派互掐：${name}`, `The two sides fight: ${name}`)}>
      <div className="rq-war__names">
        <b className="cordoba">{CITY[front.ends.cordoba]}</b>
        <b className="berbers">{CITY[front.ends.berbers]}</b>
      </div>
      {siege ? (
        <div className={`rq-gauge rq-gauge--${by}`} role="img" aria-label={tx(`${SIDE[by]}攻城 ${now.siege}/${FRONT.need}`, `The ${SIDE[by]} besiege, ${now.siege} of ${FRONT.need}`)}>
          {more > 0 && <u style={{ width: `${Math.min(100, ((now.siege + more) / FRONT.need) * 100)}%` }} />}
          <i style={{ width: `${Math.min(100, (now.siege / FRONT.need) * 100)}%` }} />
          <SiegeMark />
          <span>
            {Math.min(now.siege, FRONT.need)}/{FRONT.need}
          </span>
        </div>
      ) : (
        <div className="rq-war__steps" role="img" aria-label={tx(`科尔多瓦派占 ${at} 步，柏柏尔派占 ${2 * front.half - at} 步`, `Cordobans hold ${at} steps, Berbers ${2 * front.half - at}`)}>
          <Steps half={front.half} at={at} next={next} ends={['cordoba', 'berbers']} />
        </div>
      )}
      <div className="rq-war__dice">
        <FoeDice of="cordoba" faces={front.dice.cordoba} month={month} />
        <FoeDice of="berbers" faces={front.dice.berbers} month={month} />
      </div>
    </section>
  );
}

/** Favour as six squares: up to where he fights in earnest, from where he leaves the player alone, and a city at the end while he still has one to give. */
function Favour({ id, value, change, gives }: { id: SideId; value: number; change: number; gives: boolean }) {
  const mood = value >= FAVOUR.calm ? 'calm' : value < FAVOUR.war ? 'war' : 'usual';
  return (
    <div
      className={`rq-favour rq-favour--${mood}`}
      role="img"
      aria-label={tx(`${SIDE[id]}的人情 ${value}/${FAVOUR.most}${mood === 'calm' ? '，不打你' : mood === 'war' ? '，全力打你' : ''}`, `Favour with the ${SIDE[id]}: ${value} of ${FAVOUR.most}${mood === 'calm' ? ', leaves you alone' : mood === 'war' ? ', fights in earnest' : ''}`)}
    >
      <Hands />
      <span className="rq-favour__pips">
        {Array.from({ length: FAVOUR.most }, (_, i) => (
          <i key={i} className={`${i < value ? (i >= value + change ? 'on less' : 'on') : i < value + change ? 'more' : ''}${i === FAVOUR.calm - 1 ? ' calm' : ''}`}>
            {i === FAVOUR.calm - 1 && <Truce />}
            {i === FAVOUR.most - 1 && gives && <Castle />}
          </i>
        ))}
      </span>
      {mood === 'war' && (
        <span className="rq-favour__war">
          <Sword />
        </span>
      )}
      {change !== 0 && <em className={change > 0 ? 'good' : 'bad'}>{change > 0 ? `+${change}` : `−${-change}`}</em>}
    </div>
  );
}

function outcomeText(o: Outcome) {
  switch (o.type) {
    case 'siege':
      return o.falls ? tx('拿下！', 'Taken!') : tx(`攻城 +${o.points}`, `Siege +${o.points}`);
    case 'besieged':
      return o.falls ? tx('失守！', 'Lost!') : tx(`被围 +${o.points}`, `Under siege +${o.points}`);
    case 'ease':
      return o.foe ? tx(`解围 −${o.points}`, `Relieved −${o.points}`) : tx(`进度 −${o.points}`, `Siege −${o.points}`);
    case 'march':
      return o.foe ? tx(`敌人逼近 ${o.steps} 格`, `Pushed back ${o.steps}`) : tx(`前进 ${o.steps} 格`, `Forward ${o.steps}`);
    case 'hold':
      return tx('守住', 'Hold');
    default:
      return '';
  }
}
const toneOf = (o: Outcome) => (o.type === 'siege' ? 'good' : o.type === 'besieged' ? 'bad' : o.type === 'ease' ? (o.foe ? 'good' : 'bad') : o.type === 'march' ? (o.foe ? 'bad' : 'good') : 'flat');

interface CardProps {
  id: SideId;
  /** The month with the dice as they lie. */
  game: Game;
  /** The month as far as it has been told. */
  now: Game;
  phase?: 'clash' | 'result' | 'cool';
  told: boolean;
  over: boolean;
  /** Missing while no die is chosen. */
  onPut?: () => void;
  children: ReactNode;
}

/** One side: what he owes the player, the city between them, his dice and the player's. */
function SideCard({ id, game, now, phase, told, over, onPut, children }: CardProps) {
  const s = now.sides[id];
  const o = outcome(game, id);
  const tone = toneOf(o);
  // Before either city there is a siege, in between a road. A march that ends at a city shows the siege from next month.
  const held = atOwn(s);
  const siege = held || atHis(s);
  const points = held ? s.threat : s.siege;
  const need = held ? OWN.need : THEIR.need;
  const more = !told && (o.type === 'besieged' || o.type === 'siege') ? o.points : 0;
  const next = !told && o.type === 'march' ? (o.foe ? -o.steps : o.steps) : 0;
  const cities = citiesOf(now, id).length;
  const attack = attacks(game, id);
  // A wall counts only for the side that stands behind it. The score holds the wall that counts.
  const start = game.sides[id];
  const [m, t] = [mine(game, id), theirs(game, id)];
  const hisWall = attack && atHis(start) && m >= t ? THEIR.wall : 0;
  const myWall = atOwn(start) && t > 0 && t >= m ? OWN.wall : 0;
  const text = outcomeText(o);
  return (
    <section
      data-slot={id}
      className={`rq-front rq-front--side rq-front--${id}${phase && phase !== 'cool' ? ` rq-front--${phase} rq-front--${tone}` : ''}${phase === 'cool' ? ' rq-front--cool' : ''}${over ? ' rq-over' : ''}${onPut ? ' rq-armed' : ''}`}
      onClick={onPut}
    >
      <h3>
        {SIDE[id]}
        <span className="rq-stock" role="img" aria-label={tx(`${cities} 座城，${diceOf(now, id)} 颗骰子`, `${cities} cities, ${diceOf(now, id)} dice`)}>
          <Castle />
          {cities}
          <span className={`rq-foe rq-foe--${id}`}>
            <Face face={6} />
          </span>
          {diceOf(now, id)}
        </span>
      </h3>
      <Favour id={id} gives={!s.gave} value={s.favour} change={told || phase === 'result' || now !== game ? 0 : deed(game, id)} />
      <div className="rq-war__names">
        <b className="castile">{CITY[s.own]}</b>
        <b className={id}>{CITY[s.his]}</b>
      </div>
      {siege ? (
        <div className={`rq-gauge${held ? ` rq-gauge--${id}` : ''}`} role="img" aria-label={`${CITY[held ? s.own : s.his]} ${points}/${need}`}>
          {more > 0 && <u style={{ width: `${Math.min(100, ((points + more) / need) * 100)}%` }} />}
          <i style={{ width: `${Math.min(100, (points / need) * 100)}%` }} />
          <SiegeMark held={held} />
          <span>
            {Math.min(points, need)}/{need}
          </span>
        </div>
      ) : (
        <div className="rq-war__steps" role="img" aria-label={tx(`你走了 ${s.pos} 格，离${CITY[s.his]}还有 ${2 * s.half - s.pos} 格`, `${s.pos} steps from ${CITY[s.own]}, ${2 * s.half - s.pos} from ${CITY[s.his]}`)}>
          <Steps half={s.half} at={s.pos} next={next} ends={['castile', id]} />
        </div>
      )}
      <div className="rq-side__clash">
        <FoeDice of={id} faces={game.sides[id].dice} month={game.month} />
        {hisWall > 0 && (
          <span className="rq-wall" role="img" aria-label={tx(`他的城墙 +${THEIR.wall}`, `His wall +${THEIR.wall}`)}>
            <Castle />+{THEIR.wall}
          </span>
        )}
        <span className="rq-score" role="img" aria-label={tx(`我方 ${m + myWall}，敌方 ${t + hisWall}`, `You ${m + myWall}, enemy ${t + hisWall}`)}>
          <b className="foe">{t + hisWall}</b>
          <i>:</i>
          <b className={m + myWall > t + hisWall ? 'win' : ''}>{m + myWall}</b>
        </span>
        {myWall > 0 && (
          <span className="rq-wall rq-wall--mine" role="img" aria-label={tx(`你的城墙 +${OWN.wall}`, `Your wall +${OWN.wall}`)}>
            <Castle />+{OWN.wall}
          </span>
        )}
      </div>
      <div className="rq-front__dice">{children}</div>
      <div className={`rq-out${o.type === 'siege' || o.type === 'besieged' ? (o.falls ? '' : ' rq-out--sign') : o.type === 'ease' ? ' rq-out--sign' : ''} rq-out--${tone}`} role="img" aria-label={text}>
        {(o.type === 'siege' || o.type === 'besieged' || o.type === 'ease') && !('falls' in o && o.falls) ? (
          <>
            <SiegeMark held={o.type === 'besieged' || (o.type === 'ease' && o.foe)} />
            {o.type === 'ease' ? `−${o.points}` : `+${o.points}`}
          </>
        ) : (
          text
        )}
      </div>
    </section>
  );
}

/** A side pays his debt: the flag over one of his cities changes. */
function Given({ gift }: { gift: Gift }) {
  return (
    <div className="rq-fallen rq-given" role="img" aria-label={tx(`${SIDE[gift.from]}送你${CITY[gift.city]}`, `The ${SIDE[gift.from]} give you ${CITY[gift.city]}`)}>
      <div className="rq-fallen__row">
        <span className={`rq-given__hands`}>
          <Hands />
        </span>
        <span className={`rq-given__city rq-given__city--${gift.from}`}>
          <Castle />
          <svg className="rq-given__flag old" viewBox="0 0 20 26" aria-hidden="true">
            <path d="M3,1V26" />
            <path d="M4,2H19L14,7.5L19,13H4Z" />
          </svg>
          <svg className="rq-given__flag new" viewBox="0 0 20 26" aria-hidden="true">
            <path d="M3,1V26" />
            <path d="M4,2H19L14,7.5L19,13H4Z" />
          </svg>
        </span>
        <span className="rq-given__die">
          +
          <span className="rq-die">
            <Face face={6} />
          </span>
        </span>
      </div>
      <b>{tx(`${SIDE[gift.from]}送你${CITY[gift.city]}！`, `${CITY[gift.city]} is yours, a gift!`)}</b>
    </div>
  );
}
