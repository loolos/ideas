import { useEffect, useState, type ReactNode } from 'react';
import { tx } from '../../../shared/i18n';
import { usePersistentState } from '../../../shared/storage';
import { HillMark, DieButton, Face, FoeDie, GhostDie } from '../DieView';
import { Castle, Coin, Gear, Sheet, SiegeMark, Stars, Switch } from '../parts';
import { firstSettings, storage } from '../save';
import { playSound, unlockSound, type SoundId } from '../sounds';
import { useDice } from '../useDice';
import {
  AMAYA,
  AMBUSH,
  BOND,
  HILL,
  UPGRADE_PRICE,
  BONUS,
  CAVE,
  DICE,
  FOES,
  GARRISON,
  WIDTH,
  foeRoom,
  GIJON,
  MONTHS,
  RELIEF,
  ROAD,
  SOUTH,
  STARS,
  SUPPLY,
  TOWN,
  atTown,
  besieging,
  upgrade,
  isUpgraded,
  buy,
  canUpgrade,
  extra,
  canBuy,
  canPlace,
  dicePoints,
  endMonth,
  ground,
  groundAt,
  inSlot,
  isFull,
  type Upgrade,
  mine,
  newGame,
  outcome,
  place,
  price,
  room,
  supplies,
  theirs,
  wall,
  type Die,
  type Game,
  type Outcome,
  type Report,
  type RoadId,
  type SlotId,
} from './engine';
import { Ambush } from './Ambush';
import { Reinforcements } from './Reinforcements';
import { Flag, Goal } from './Goal';
import { HINTS } from './hints';
import { Lesson } from './Lesson';
import { scene, summary, tell, type Play } from './settle';
import { STORY } from './story';
import { ValleyMap } from './ValleyMap';

/** Each difficulty keeps its own game. */
export const valleySave = (hard: boolean) => (hard ? 'valley-hard-v1' : 'valley-v3');
/** Set by the first victory, which opens the hard game. */
export const VALLEY_WON = 'valley-won';
export const VALLEY_HINTS = 'valley-hints-v1';

/** The second level: hold the mountains with few dice, then break out and take Gijón. */
export function Valley({ hard, onHome, onHard }: { hard: boolean; onHome: () => void; onHard: () => void }) {
  const [saved, setGame] = usePersistentState<Game>(storage, valleySave(hard), newGame(hard));
  const [settings, setSettings] = usePersistentState(storage, 'settings', firstSettings);
  const [seen, setSeen] = usePersistentState<string[]>(storage, VALLEY_HINTS, []);
  /** The month being settled on screen. The saved game is already in the next month. */
  const [play, setPlay] = useState<Play | null>(null);
  const game = play ? play.before : saved;
  /** What the map and the gauges show: while a month is settled, as much of it as has been told. */
  const now = play ? scene(play) : saved;
  const [results, setResults] = useState<{ month: number; roads: Report['roads'] } | null>(null);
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

  useEffect(() => {
    if (!play) return;
    const step = play.steps[play.at];
    if (sound) playSound(step.sound);
    const timer = setTimeout(() => {
      if (play.at + 1 < play.steps.length) return setPlay({ ...play, at: play.at + 1 });
      if (sound) playSound(play.last);
      setPlay(null);
      setRolling('all');
    }, step.ms);
    return () => clearTimeout(timer);
  }, [play, sound, setRolling]);
  const skip = () => {
    if (play) hear(play.last);
    setPlay(null);
    setRolling('all');
  };

  /** The normal game is won: offer the hard one. */
  const harder = game.result === 'won' && !hard;
  const late = game.result === 'lost' && game.cave < CAVE.need;
  const step = play?.steps[play.at];
  const told = (id: RoadId) => play?.steps.slice(0, play.at + 1).some((s) => s.kind === 'result' && s.road === id) ?? false;
  const floats = play ? { month: game.month, roads: { west: told('west') ? play.report.roads.west : undefined, south: told('south') ? play.report.roads.south : undefined } } : results;

  const improve = (die: Die, kind: Upgrade) => {
    if (isUpgraded(die)) return;
    hear('gain');
    setGame(upgrade(game, die.id, kind));
    setPicking(null);
  };
  const startPicking = (kind: Upgrade) => {
    setShop(false);
    const die = game.dice.find((d) => d.id === sel);
    setSel(null);
    if (die && !isUpgraded(die)) improve(die, kind);
    else setPicking(kind);
  };

  const west = outcome(game, 'west');
  /** The die that is gone if the month ends now. */
  const doomed = west.type === 'retreat' || west.type === 'besieged' ? west.loses : undefined;

  /** While an ambush is told: the die it breaks. */
  const ambushed = (() => {
    if (step?.kind !== 'result' || step.road !== 'west') return null;
    if (west.type === 'advance' && west.kill) return { face: game.enemy.west[game.enemy.west.length - 1], own: false };
    const die = game.dice.find((d) => d.id === doomed);
    return die ? { face: die.face, own: true } : null;
  })();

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
        bond={die.bond}
        hill={die.hill}
        doomed={die.id === doomed}
        plus={extra(game, die) || undefined}
        pick={picking ? !isUpgraded(die) : undefined}
        onPointerDown={picking ? () => {} : startDrag(die)}
        onClick={() => (picking ? improve(die, picking) : tapDie(die))}
      />
    ));

  const squares = (slot: SlotId) => (
    <>
      {dice(slot)}
      {Array.from({ length: room(game, slot) - inSlot(game, slot).length }, (_, i) => (
        <button key={`empty-${i}`} type="button" className="rq-square" disabled={sel === null} aria-label={tx('放这里', 'Put here')} />
      ))}
      {slot === 'west' && Array.from({ length: 3 - room(game, slot) }, (_, i) => <Rock key={`rock-${i}`} />)}
    </>
  );

  const end = () => {
    const next = endMonth(game);
    const story = tell(game, next.report);
    if (hint && !hint.again) setSeen([...seen, hint.id]);
    if (sound) unlockSound();
    setResults({ month: game.month, roads: next.report.roads });
    setSel(null);
    setPicking(null);
    setGame(next.game);
    if (next.game.result === 'won') storage.set(VALLEY_WON, true);
    if (settings.motion) setPlay(story);
    else {
      hear(summary(story));
      setRolling('all');
    }
  };

  const buyDie = () => {
    hear('buy');
    setRolling(game.nextId);
    setShop(false);
    setGame(buy(game));
  };

  const start = () => {
    setGame(newGame(hard));
    setRolling('all');
    setResults(null);
    setPlay(null);
    setSel(null);
    setPicking(null);
    setHelp(false);
  };

  const dragDie = drag && game.dice.find((d) => d.id === drag.id);
  const income = dicePoints(game, 'economy');
  const cost = supplies(game);
  const card = (id: RoadId) => (
    <Road
      game={game}
      now={now}
      id={id}
      phase={step && 'road' in step && step.road === id ? step.kind : undefined}
      told={told(id)}
      over={drag?.over === id}
      armed={sel !== null}
      onPut={() => sel !== null && put(sel, id)}
    >
      {squares(id)}
    </Road>
  );

  return (
    <div className="rq-app">
      <header className="rq-bar">
        <a className="rq-icon" href={import.meta.env.BASE_URL} aria-label={tx('关闭，回到所有 app', 'Close and return to all ideas')}>
          <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
            <path d="M5 5 19 19M19 5 5 19" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
          </svg>
        </a>
        <span>
          <b>{tx(`第 ${game.month} 月`, `Month ${game.month}`)}</b>/{MONTHS}
        </span>
        <span className="rq-bar__goal">
          {tx('骰子 ', 'Dice ')}
          <b>{game.dice.length}</b>/{DICE.most}
        </span>
        <button type="button" className="rq-aim" aria-haspopup="dialog" disabled={!!play} onClick={() => setGoal(true)}>
          <Flag /> {tx('目标', 'Goal')}
        </button>
        <button type="button" className="rq-icon" onClick={() => setHelp(true)} aria-label={tx('设置和玩法', 'Settings and rules')}>
          <Gear />
        </button>
      </header>

      <div className="rq-stage">
        <ValleyMap game={now} results={floats} />
        {(picking || hint) && !play && !game.result && (
          <p className={`rq-hint${hint?.picture && !picking ? '' : ' rq-hint--below'}`} role="status">
            {picking === 'hill'
              ? tx(`点一颗骰子升级：在西路峡谷和山坡 +${HILL}。`, `Tap a die to upgrade it: +${HILL} in the western gorge and on the slope.`)
              : picking
                ? tx(`点一颗骰子升级：和同一处的骰子点数相同时 +${BOND}。`, `Tap a die to upgrade it: +${BOND} when it matches another die in the same place.`)
                : hint!.picture
                  ? <Lesson />
                  : hint!.text}
          </p>
        )}
        {ambushed && <Ambush {...ambushed} />}
        {step?.kind === 'relief' && <Reinforcements />}
        <Foes game={now} shining={step?.kind === 'relief'} />
      </div>

      <div className="rq-fronts rq-fronts--two">
        {card('west')}
        {card('south')}
      </div>

      <div className="rq-econ">
        <div
          data-slot="economy"
          className={`rq-purse${drag?.over === 'economy' ? ' rq-over' : ''}${sel !== null ? ' rq-armed' : ''}`}
          onClick={() => sel !== null && put(sel, 'economy')}
        >
          <span className="rq-coins rq-purse__gold">
            <Coin /> <span key={now.gold} className={step?.kind === 'gold' ? 'rq-pop' : undefined}>{now.gold}</span>
          </span>
          {squares('economy')}
          <span className="rq-purse__sum">
            {income > 0 && <b>+{income}</b>}
            {cost > 0 && <b className="rq-purse__cost" role="img" aria-label={tx(`攻城补给 −${cost}`, `Siege supplies −${cost}`)}>−{cost}</b>}
          </span>
        </div>
        <button
          type="button"
          className={`rq-btn${picking || (!play && (canBuy(game) || canUpgrade(game))) ? ' rq-btn--ready' : ''}`}
          disabled={!!play}
          aria-haspopup={picking ? undefined : 'dialog'}
          onClick={() => (picking ? setPicking(null) : setShop(true))}
        >
          {picking ? tx('取消', 'Cancel') : tx('花钱', 'Spend')}
        </button>
      </div>

      <div className={`rq-tray${!play && !picking && !canPlace(game) ? ' rq-tray--idle' : ''}${drag?.over === 'tray' ? ' rq-over' : ''}`} data-slot="tray" ref={trayRow} onScroll={markEdges}>
        {dice(null)}
      </div>

      <footer className="rq-foot">
        <button type="button" className={`rq-btn rq-btn--main${!canPlace(game) ? ' rq-btn--ready' : ''}`} onClick={play ? skip : end}>
          {play ? tx('跳过', 'Skip') : tx('结束本月', 'End month')}
        </button>
      </footer>

      {play && <button type="button" className="rq-skipper" onClick={skip} aria-label={tx('跳过动画', 'Skip the animation')} />}
      {dragDie && drag && <GhostDie ref={ghost} face={dragDie.face} bond={dragDie.bond} hill={dragDie.hill} x={drag.x} y={drag.y} />}

      {!play && game.result && (
        <Sheet>
          <h2>{game.result === 'won' ? (hard ? tx('困难：拿下希洪！', 'Hard: Gijón is yours!') : tx('拿下希洪', 'Gijón is yours')) : late ? tx('时间到了', 'Out of time') : tx('科瓦东加失守', 'Covadonga has fallen')}</h2>
          {game.result === 'won' && (
            <p>
              <Stars month={game.month} limits={STARS} /> {tx(`${game.month} 个月`, `${game.month} months`)}
            </p>
          )}
          {(game.result === 'lost' || game.month > STARS[0]) && (
            <div className="rq-goal">
              {game.result === 'won' && (
                <p>
                  <b>
                    <span className="rq-stars">★★★</span> {tx(`${STARS[0]} 个月内拿下希洪`, `Take Gijón within ${STARS[0]} months`)}
                  </b>
                  {tx(`，慢了 ${game.month - STARS[0]} 个月`, `. You were ${game.month - STARS[0]} over`)}
                </p>
              )}
              <p>
                {game.result === 'won'
                  ? tx('先让敌人走进峡谷，连着伏击几次；红骰剩一两颗就冲出去，别等援军。', 'Let them into the gorge first and ambush them a few times. With one or two red dice left, break out before more arrive.')
                  : late
                    ? tx(`希洪城上守军能放 ${GARRISON} 颗骰子，你只能放 ${WIDTH.plain} 颗。先在峡谷伏击，打掉几颗再去攻城。`, `Gijón’s garrison fits ${GARRISON} dice, you only ${WIDTH.plain}. Ambush a few in the gorge before you attack the city.`)
                    : tx('敌人到了洞口，每月放一颗好骰子，多几点就把红条压下几点。南路的城也别丢。', 'When they reach the cave, keep a good die there: what you win by comes off their bar. And do not lose the town in the south.')}
              </p>
            </div>
          )}
          <History />
          <button type="button" className="rq-btn" onClick={onHome}>
            {tx('选关', 'Choose a level')}
          </button>
          <button type="button" className={`rq-btn${harder ? '' : ' rq-btn--main'}`} onClick={start}>
            {tx('再来一局', 'Play again')}
          </button>
          {harder && (
            <button type="button" className="rq-btn rq-btn--main" onClick={onHard}>
              {tx(`挑战困难：开局 ${DICE.hard} 颗骰子`, `Try hard: start with ${DICE.hard} dice`)}
            </button>
          )}
        </Sheet>
      )}

      {shop && (
        <Sheet onClose={() => setShop(false)}>
          <h2 className="rq-shop__head">
            {tx('花钱', 'Spend')}
            <span className="rq-coins">
              <Coin /> {game.gold}
            </span>
          </h2>
          <button type="button" className="rq-offer" disabled={!canBuy(game)} onClick={buyDie}>
            <span className="rq-offer__dice" aria-hidden="true">
              <span className="rq-die">
                <Face face={5} />
              </span>
            </span>
            <span>
              <b>{tx('买骰子', 'Buy a die')}</b>
              <small>{tx(`多一颗，这个月就能用。最多 ${DICE.most} 颗。`, `Ready this month. ${DICE.most} at most.`)}</small>
            </span>
            <Price full={isFull(game)} n={price(game)} />
          </button>
          <button type="button" className="rq-offer" disabled={!canUpgrade(game)} onClick={() => startPicking('hill')}>
            <span className="rq-offer__dice" aria-hidden="true">
              <span className="rq-die rq-die--hill">
                <Face face={4} />
                <HillMark />
              </span>
              <em>+{HILL}</em>
            </span>
            <span>
              <b>{tx('升级：山地骰', 'Mountain die')}</b>
              <small>{tx(`在西路峡谷和山坡 +${HILL}，适合伏击。`, `Upgrade: +${HILL} in the gorge and on the slope.`)}</small>
            </span>
            <Price full={game.dice.every(isUpgraded)} n={UPGRADE_PRICE} />
          </button>
          <button type="button" className="rq-offer" disabled={!canUpgrade(game)} onClick={() => startPicking('bond')}>
            <span className="rq-offer__dice" aria-hidden="true">
              <span className="rq-die rq-die--bond">
                <Face face={3} />
              </span>
              <span className="rq-die">
                <Face face={3} />
              </span>
              <em>+{BOND}</em>
            </span>
            <span>
              <b>{tx('升级：并肩骰', 'Pair die')}</b>
              <small>{tx(`和同一处的骰子点数相同时 +${BOND}。`, `Upgrade: +${BOND} beside a die with the same number.`)}</small>
            </span>
            <Price full={game.dice.every(isUpgraded)} n={UPGRADE_PRICE} />
          </button>
          <button type="button" className="rq-btn" onClick={() => setShop(false)}>
            {tx('关闭', 'Close')}
          </button>
        </Sheet>
      )}

      {goal && <Goal hard={hard} onClose={() => setGoal(false)} />}

      {help && (
        <Sheet onClose={() => setHelp(false)}>
          <h2>{tx('设置', 'Settings')}</h2>
          <Switch on={settings.sound} onFlip={() => setSettings({ ...settings, sound: !settings.sound })}>
            {tx('声音', 'Sound')}
          </Switch>
          <Switch on={settings.motion} onFlip={() => setSettings({ ...settings, motion: !settings.motion })}>
            {tx('结算动画', 'End-of-month animation')}
          </Switch>
          <details>
            <summary>{tx('玩法', 'How to play')}</summary>
            <ul>
              <li>{tx(`${MONTHS} 个月内拿下希洪就赢，科瓦东加失守就输。`, `Take Gijón within ${MONTHS} months to win. If Covadonga falls, you lose.`)}</li>
              <li>{tx('多几点就推进几步，少几点就后退几步。', 'Win by 3 and you go 3 steps forward, lose by 3 and you go 3 back.')}</li>
              <li>{tx(`双方在平地各放 3 颗，山坡 2 颗，峡谷 1 颗。你熟悉山地，在峡谷 +${BONUS.gorge}。`, `Each side fits 3 dice on the plain, 2 on the slope, 1 in the gorge. You know the mountains: +${BONUS.gorge} in the gorge.`)}</li>
              <li>{tx(`伏击：在峡谷差 ${AMBUSH.gorge} 点以上，或在山坡差 ${AMBUSH.slope} 点以上，输的一方永久少一颗骰子。你丢的是放在那里最小的；没放，就丢全部里最小的。`, `Ambush: whoever loses by ${AMBUSH.gorge} or more in the gorge, or by ${AMBUSH.slope} on the slope, has a die less for good. You lose the lowest one there, or your lowest of all if you put none there.`)}</li>
              <li>{tx(`敌人开局 ${FOES.first} 颗，每 ${RELIEF} 个月增援一颗，最多 ${FOES.most} 颗。他先派点数大的上场。`, `The enemy starts with ${FOES.first} dice and gets one more every ${RELIEF} months, up to ${FOES.most}. It sends the highest first.`)}</li>
              <li>{tx(`南路的敌人推到利埃瓦纳城下，城墙给你 +${TOWN.wall}。他多出的点数攒满 ${TOWN.need} 就破城，你多几点就掉几点。`, `When the enemy in the south reaches Liébana, its wall gives you +${TOWN.wall}. Their surplus adds up to ${TOWN.need} and it falls; win by 3 and it drops by 3.`)}</li>
              <li>{tx(`城破了，敌人就从南路直接围科瓦东加，攒满 ${CAVE.need} 就输。你多出的点数能把城一点点夺回来。`, `Once the town is gone, they besiege Covadonga from the south as well; at ${CAVE.need} you lose. Your surplus wins the town back bit by bit.`)}</li>
              <li>{tx(`往南推到底是敌城阿马亚，城墙 +${AMAYA.wall}，攒满 ${AMAYA.need} 破城，得 ${AMAYA.gold} 金。拿下后敌人没有援军，南路也不用再守。`, `At the far end of the south road is the enemy’s Amaya, wall +${AMAYA.wall}, taken at ${AMAYA.need} points for ${AMAYA.gold} coins. After that no more dice arrive and the south is safe.`)}</li>
              <li>{tx(`攻希洪时，敌人把骰子全调上城墙，最多 ${GARRISON} 颗，城墙再 +${GIJON.wall}；你放 ${WIDTH.plain} 颗。多出的点数攒满 ${GIJON.need} 破城。每处攻城每月花 ${SUPPLY} 金，守军多几点，进度就掉几点，掉光才被推回去；没钱就清零。`, `When you besiege Gijón, the enemy calls all its dice to the wall, up to ${GARRISON}, and the wall adds ${GIJON.wall}; you fit ${WIDTH.plain}. It falls at ${GIJON.need} points. Each siege costs ${SUPPLY} coin a month. Lose by 3 and it drops by 3; only when it is empty are you pushed back. Unpaid, it starts again.`)}</li>
              <li>{tx(`骰子最多 ${DICE.most} 颗。每颗只能升级一次：山地骰在西路峡谷和山坡 +${HILL}；并肩骰和同一处的骰子点数相同时 +${BOND}。`, `You can have ${DICE.most} dice. Each takes one upgrade: a mountain die gives +${HILL} in the western gorge and on the slope, a pair die +${BOND} when it matches another in the same place.`)}</li>
            </ul>
          </details>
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

function Price({ full, n }: { full: boolean; n: number }) {
  if (full) return <small>{tx('已满', 'Full')}</small>;
  return (
    <span className="rq-coins">
      <Coin /> {n}
    </span>
  );
}

function Peak() {
  return (
    <svg viewBox="-7 -6 14 12" aria-hidden="true">
      <path d="M-6.5,5L-1.5,-5L1.2,0L2.8,-2.5L6.5,5Z" />
    </svg>
  );
}

/** A square closed by the mountains. */
function Rock({ small }: { small?: boolean }) {
  return (
    <span className={small ? 'rq-foe rq-foe--rock' : 'rq-rock'} role="img" aria-label={tx('路窄，放不下', 'Too narrow')}>
      <Peak />
    </span>
  );
}

/** The enemy dice that found no room this month, and when the next one arrives. */
function Foes({ game, shining }: { game: Game; shining: boolean }) {
  const bench = game.bench ?? [];
  if (!bench.length && game.relief === null) return null;
  return (
    <div className={`rq-foes${shining ? ' rq-pop' : ''}`}>
      <small>{tx('敌方', 'Enemy')}</small>
      {bench.length > 0 && (
        <span className="rq-foes__bench" role="img" aria-label={tx(`敌人有 ${bench.length} 颗骰子放不下`, `${bench.length} enemy dice have no room`)}>
          {bench.map((face, i) => (
            <span key={i} className="rq-foe">
              <Face face={face} />
            </span>
          ))}
        </span>
      )}
      {game.relief !== null && (
        <span className="rq-foes__relief" role="img" aria-label={tx(`${game.relief} 个月后敌人多一颗骰子`, `One more enemy die in ${game.relief} months`)}>
          <svg viewBox="0 0 16 20" aria-hidden="true">
            <path d="M1,1H15M1,19H15M3,1C3,7 7,8 7,10C7,12 3,13 3,19M13,1C13,7 9,8 9,10C9,12 13,13 13,19" />
            <path d="M4.6,18L8,13.4L11.4,18ZM5,5H11L8,8.6Z" />
          </svg>
          {game.relief}
          <svg className="rq-foe" viewBox="0 0 22 22" aria-hidden="true">
            <path d="M11,5V17M5,11H17" />
          </svg>
        </span>
      )}
    </div>
  );
}

function outcomeText(o: Outcome): { text: string; tone: 'good' | 'bad' | 'flat' } {
  if ((o.type === 'retreat' || o.type === 'besieged') && o.loses !== undefined) {
    return { text: o.type === 'retreat' ? tx(`骰子 −1\n后退 ${o.steps}`, `−1 die\nRetreat ${o.steps}`) : tx(`骰子 −1\n被围 +${o.points}`, `−1 die\nBesieged +${o.points}`), tone: 'bad' };
  }
  switch (o.type) {
    case 'advance':
      return { text: o.kill ? tx('伏击！红骰 −1', 'Ambush!\n−1 red die') : tx(`推进 ${o.steps}`, `Advance ${o.steps}`), tone: 'good' };
    case 'retreat':
      return { text: tx(`后退 ${o.steps}`, `Retreat ${o.steps}`), tone: 'bad' };
    case 'siege':
      return { text: o.gold ? tx(`破城！金币 +${o.gold}`, `City falls!\n+${o.gold} coins`) : o.falls ? tx('破城！', 'City falls!') : tx(`攻城 +${o.points}`, `Siege +${o.points}`), tone: 'good' };
    case 'besieged':
      return { text: o.falls ? tx('失守！', 'Lost!') : tx(`被围 +${o.points}`, `Besieged +${o.points}`), tone: 'bad' };
    case 'regain':
      return { text: o.done ? tx('夺回！', 'Won back!') : tx(`夺回 ${o.points}`, `Win back ${o.points}`), tone: 'good' };
    case 'done':
      return { text: tx('南路已平', 'South is safe'), tone: 'good' };
    case 'ease':
      return { text: o.foe ? tx(`解围 −${o.points}`, `Siege −${o.points}`) : tx(`进度 −${o.points}`, `Progress −${o.points}`), tone: o.foe ? 'good' : 'bad' };
    case 'unpaid':
      return { text: tx('缺乏后勤，进度清零', 'No supplies: siege lost'), tone: 'bad' };
    default:
      return { text: o.type === 'hold' ? tx('守住', 'Hold') : '', tone: 'flat' };
  }
}

/** The name of the stretch where the armies stand. */
const GROUND = { gorge: tx('西路 · 峡谷', 'West · gorge'), slope: tx('西路 · 山坡', 'West · slope'), plain: tx('西路 · 平地', 'West · plain') };

interface RoadProps {
  /** The month with the dice as they lie. */
  game: Game;
  /** The month as far as it has been told. */
  now: Game;
  id: RoadId;
  phase?: 'clash' | 'result' | 'gold' | 'relief';
  told: boolean;
  over: boolean;
  armed: boolean;
  onPut: () => void;
  children: ReactNode;
}

function Road({ game, now, id, phase, told, over, armed, onPut, children }: RoadProps) {
  const o = outcome(game, id);
  const out = outcomeText(o);
  const me = mine(game, id);
  const foe = theirs(game, id);
  const help = ground(game, id);
  const west = id === 'west';
  const city = west ? GIJON : AMAYA;
  const siege = besieging(game, id);
  const cave = west ? o.type === 'besieged' || (game.west === 0 && game.cave > 0) : !game.townStands && o.type !== 'regain';
  const length = west ? ROAD : SOUTH;
  const gauge = siege
    ? { points: west ? now.siege : now.amaya, need: city.need, label: '' }
    : cave
      ? { points: now.cave, need: CAVE.need, label: '' }
      : !west && (atTown(game) || !game.townStands)
        ? { points: now.town, need: TOWN.need, label: game.townStands ? tx('守城', 'Hold') : tx('失守', 'Lost') }
        : null;
  const more = !told && ((siege && o.type === 'siege') || (!siege && o.type === 'besieged')) ? o.points : 0;
  const seats = west ? 3 : room(game, id);
  return (
    <section
      data-slot={id}
      className={`rq-front${siege ? ' rq-front--siege' : ''}${phase ? ` rq-front--${phase} rq-front--${out.tone}` : ''}${over ? ' rq-over' : ''}${armed ? ' rq-armed' : ''}`}
      onClick={armed ? onPut : undefined}
    >
      <h3>{cave ? tx('科瓦东加', 'Covadonga') : west ? (siege ? tx('西路 · 希洪', 'West · Gijón') : GROUND[groundAt(game.west)]) : siege || game.amayaTaken ? tx('南路 · 阿马亚', 'South · Amaya') : atTown(game) || !game.townStands ? tx('南路 · 利埃瓦纳', 'South · Liébana') : tx('南路 · 山道', 'South · pass')}</h3>
      {gauge ? (
        <div className={`rq-gauge${siege ? '' : ' rq-gauge--foe'}`} role="img" aria-label={tx(`${gauge.points}，满 ${gauge.need} 破城`, `${gauge.points} of ${gauge.need} until it falls`)}>
          {more > 0 && <u style={{ width: `${Math.min(100, ((gauge.points + more) / gauge.need) * 100)}%` }} />}
          <i style={{ width: `${Math.min(100, (gauge.points / gauge.need) * 100)}%` }} />
          <SiegeMark held={!siege} />
          <span>
            {gauge.label} {Math.min(gauge.points, gauge.need)}/{gauge.need}
          </span>
        </div>
      ) : (
        <div className="rq-steps rq-steps--road" role="img" aria-label={west ? tx(`离希洪还有 ${length - now.west} 步`, `${length - now.west} steps to Gijón`) : tx(`离阿马亚还有 ${length - now.south} 步`, `${length - now.south} steps to Amaya`)}>
          {Array.from({ length }, (_, i) => (
            <i key={i} className={`${west ? groundAt(i + 1) : 'slope'}${i < now[id] ? ' on' : o.type === 'advance' && !told && i < now[id] + o.steps ? ' next' : ''}`} />
          ))}
          <Castle />
          {!now.amayaTaken || west ? <b>{wall(id)}</b> : null}
        </div>
      )}
      <div className={`rq-front__foe${foeRoom(game, id) > 3 ? ' rq-front__foe--many' : ''}`}>
        {game.enemy[id].map((face, i) => (
          <FoeDie key={`${game.month}-${i}`} face={face} />
        ))}
        {Array.from({ length: foeRoom(game, id) - game.enemy[id].length }, (_, i) => (
          <span key={`empty-${i}`} className="rq-foe rq-foe--empty" />
        ))}
        {Array.from({ length: Math.max(0, seats - foeRoom(game, id)) }, (_, i) => (
          <Rock key={`rock-${i}`} small />
        ))}
        {siege && (
          <span className="rq-wall" role="img" aria-label={tx(`城墙 +${wall(id)}`, `Wall +${wall(id)}`)}>
            <Castle />+{wall(id)}
          </span>
        )}
      </div>
      <div className="rq-score" aria-label={tx(`我方 ${me}，敌方 ${foe}`, `You ${me}, enemy ${foe}`)} role="img">
        {help > 0 && (
          <span className="rq-wall rq-wall--mine" role="img" aria-label={west ? tx(`地形 +${help}`, `Ground +${help}`) : tx(`城墙 +${help}`, `Wall +${help}`)}>
            {west ? <Peak /> : <Castle />}+{help}
          </span>
        )}
        <b className={me > foe ? 'win' : ''}>{me}</b>
        <i>:</i>
        <b className="foe">{foe}</b>
      </div>
      <div className="rq-front__dice">{children}</div>
      <div className={`rq-out rq-out--${out.tone}`}>{out.text}</div>
    </section>
  );
}
