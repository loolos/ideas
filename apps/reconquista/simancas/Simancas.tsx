import { useEffect, useState, type ReactNode } from 'react';
import { tx } from '../../../shared/i18n';
import { usePersistentState } from '../../../shared/storage';
import { AidMark, BondMark, DieButton, Face, FoeDie, FoeStrip, GhostDie, GuardMark, ReliefClock } from '../DieView';
import { Castle, Coin, Gear, Price, Sheet, SiegeMark, Stars, Switch } from '../parts';
import { firstSettings, storage } from '../save';
import { playSound, unlockSound, type SoundId } from '../sounds';
import { useDice } from '../useDice';
import { Flag } from '../valley/Goal';
import { Reinforcements } from '../valley/Reinforcements';
import {
  ALLIES,
  CAMP,
  CITY,
  DICE,
  DIE_PRICE,
  FOES,
  FORT,
  HARD,
  JOINED,
  RELIEF,
  RIVER,
  ROAD,
  SPARE,
  STARS,
  UPGRADE,
  WEEKS,
  WIDTH,
  besieging,
  allyDice,
  buyDie,
  canBuy,
  canPlace,
  canUpgrade,
  endWeek,
  extra,
  fits,
  income,
  inSlot,
  foeRoom,
  isAlly,
  isMassed,
  mine,
  most,
  needOf,
  newGame,
  outcome,
  place,
  relief,
  room,
  sends,
  theirs,
  upgradeDie,
  wall,
  type AllyId,
  type Die,
  type Game,
  type LineId,
  type Outcome,
  type Report,
  type SlotId,
  type Upgrade,
} from './engine';
import { FortFalls, Massed, NoRelief } from './Fallen';
import { Goal } from './Goal';
import { HINTS } from './hints';
import { Banners, Move, Return, Ruin, Swords, Weekly } from './icons';
import { GoldLesson, HelpLesson, JoinLesson } from './Lesson';
import { ALLY } from './names';
import { isTold, scene, summary, tell, type Play } from './settle';
import { SimancasMap } from './SimancasMap';
import { STORY } from './story';

export const simancasSave = (hard: boolean) => (hard ? 'simancas-hard-v1' : 'simancas-v4');
/** Set by the first victory, which opens the hard game. */
export const SIMANCAS_WON = 'simancas-won';
export const SIMANCAS_HINTS = 'simancas-hints-v2';

/** The third level: hold the Duero together with two allies who have dice and a will of their own. */
export function Simancas({ hard, onHome, onNext, onHard }: { hard: boolean; onHome: () => void; onNext: () => void; onHard: () => void }) {
  const [saved, setGame] = usePersistentState<Game>(storage, simancasSave(hard), newGame(undefined, hard));
  const [settings, setSettings] = usePersistentState(storage, 'settings', firstSettings);
  const [seen, setSeen] = usePersistentState<string[]>(storage, SIMANCAS_HINTS, []);
  /** The week being settled on screen. The saved game is already in the next week. */
  const [play, setPlay] = useState<Play | null>(null);
  const game = play ? play.before : saved;
  /** What the map and the gauges show: while a week is settled, as much of it as has been told. */
  const now = play ? scene(play) : saved;
  const [results, setResults] = useState<{ week: number; lines: Report['lines'] } | null>(null);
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

  const step = play?.steps[play.at];
  const told = (id: LineId) => !!play && isTold(play, id);
  const floats = play ? { week: game.week, lines: Object.fromEntries((['main', ...ALLIES] as LineId[]).filter(told).map((id) => [id, play.report.lines[id]])) } : results;
  /** The normal game is won: offer the hard one. */
  const harder = game.result === 'won' && !hard;
  const late = game.result === 'lost' && game.city < CITY.need;

  const pickable = (die: Die, kind: Upgrade) => canUpgrade(game, die, kind);
  const offered = (kind: Upgrade) => game.dice.some((d) => pickable(d, kind));
  const canSpend = canBuy(game) || (['aid', 'guard', 'bond'] as const).some(offered);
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
        // A new key every week starts the roll animation again.
        key={`${die.id}-${game.week}`}
        id={die.id}
        face={die.face}
        from={die.from ?? 'leon'}
        order={i}
        selected={sel === die.id}
        roll={!play && (rolling === 'all' || rolling === die.id)}
        dragging={drag?.id === die.id}
        bond={die.upgrade === 'bond'}
        aid={die.upgrade === 'aid'}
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
      {Array.from({ length: room(game, slot) - inSlot(game, slot).length }, (_, i) => (
        <button key={`empty-${i}`} type="button" className="rq-square" disabled={!chosen} aria-label={isAlly(slot) ? tx('援助', 'Help') : slot === 'economy' ? tx('经济', 'Economy') : tx('放这里', 'Put here')}>
          {inside}
        </button>
      ))}
    </>
  );

  const end = () => {
    const next = endWeek(game);
    const story = tell(game, next.report);
    if (hint && !hint.again) setSeen([...seen, hint.id]);
    if (sound) unlockSound();
    setResults({ week: game.week, lines: next.report.lines });
    setSel(null);
    setPicking(null);
    if (next.game.result === 'won') storage.set(SIMANCAS_WON, true);
    setGame(next.game);
    if (settings.motion) setPlay(story);
    else {
      hear(summary(story));
      setRolling('all');
    }
  };

  const start = () => {
    setGame(newGame(undefined, hard));
    setRolling('all');
    setResults(null);
    setPlay(null);
    setSel(null);
    setPicking(null);
    setHelp(false);
  };

  const dragDie = drag && game.dice.find((d) => d.id === drag.id);
  const phase = (id: LineId) => (step && 'line' in step && step.line === id ? step.kind : undefined);
  const left = relief(now);
  const armed = (slot: SlotId) => ({
    over: drag?.over === slot,
    onPut: chosen ? () => put(chosen.id, slot) : undefined,
  });

  return (
    <div className="rq-app rq-app--green rq-app--simancas">
      <header className="rq-bar">
        <a className="rq-icon" href={import.meta.env.BASE_URL} aria-label={tx('关闭，回到所有 app', 'Close and return to all ideas')}>
          <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
            <path d="M5 5 19 19M19 5 5 19" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
          </svg>
        </a>
        <span className="rq-bar__goal">
          <b>{tx(`第 ${game.week} 周`, `Week ${game.week}`)}</b>/{WEEKS}
        </span>
        <button type="button" className="rq-aim" aria-haspopup="dialog" disabled={!!play} onClick={() => setGoal(true)}>
          <Flag /> {tx('目标', 'Goal')}
        </button>
        <button type="button" className="rq-icon" onClick={() => setHelp(true)} aria-label={tx('设置和玩法', 'Settings and rules')}>
          <Gear />
        </button>
      </header>

      <div className="rq-stage">
        <SimancasMap game={now} results={floats} />
        {picking && (
          <p className="rq-hint rq-hint--below" role="status">
            {picking === 'aid' ? tx(`点一颗骰子升级：去援助时 +${UPGRADE.adds}，升过的变成 +${UPGRADE.more}。`, `Tap a die: +${UPGRADE.adds} when it helps an ally, +${UPGRADE.more} the second time.`) : picking === 'guard' ? tx(`点一颗骰子升级：守城时 +${UPGRADE.adds}，升过的变成 +${UPGRADE.more}。`, `Tap a die: +${UPGRADE.adds} when the enemy is at the city, +${UPGRADE.more} the second time.`) : tx(`点一颗骰子升级：旁边有同点骰子时 +${UPGRADE.adds}，升过的变成 +${UPGRADE.more}。`, `Tap a die: +${UPGRADE.adds} beside the same number, +${UPGRADE.more} the second time.`)}
          </p>
        )}
        {hint && !picking && !play && !game.result && (
          <p className={`rq-hint${hint.picture ? '' : ' rq-hint--below'}`} role="status">
            {hint.picture === 'help' ? <HelpLesson /> : hint.picture === 'join' ? <JoinLesson /> : hint.picture === 'gold' ? <GoldLesson /> : hint.text(game)}
          </p>
        )}
        {step?.kind === 'relief' && <Reinforcements />}
        {step?.kind === 'fort' && <FortFalls key={step.ally} ally={step.ally} dice={play!.before.enemy[step.ally]} left={now.foes} />}
        {step?.kind === 'massed' && <Massed />}
        <FoeStrip total={now.foes} bench={now.bench} shining={step?.kind === 'relief'}>
          {left !== null ? <ReliefClock left={left} label={tx(`${left} 周后敌人多一颗骰子`, `One more enemy die in ${left} weeks`)} /> : isMassed(now) && <NoRelief />}
        </FoeStrip>
      </div>

      <div className="rq-fronts rq-fronts--allies">
        <Main game={game} now={now} phase={phase('main')} told={told('main')} {...armed('main')}>
          {squares('main')}
        </Main>
        {ALLIES.map((id) => (
          <AllyLine
            key={id}
            id={id}
            game={game}
            now={now}
            phase={phase(id)}
            told={told(id)}
            help={{
              ...armed(id),
              squares: squares(
                id,
                <Swords />,
              ),
            }}
          />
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
          {play ? tx('跳过', 'Skip') : tx('结束本周', 'End week')}
        </button>
      </footer>

      {play && <button type="button" className="rq-skipper" onClick={skip} aria-label={tx('跳过动画', 'Skip the animation')} />}
      {dragDie && drag && <GhostDie ref={ghost} face={dragDie.face} bond={dragDie.upgrade === 'bond'} aid={dragDie.upgrade === 'aid'} guard={dragDie.upgrade === 'guard'} twice={dragDie.twice} from={dragDie.from ?? 'leon'} x={drag.x} y={drag.y} />}

      {!play && game.result && (
        <Sheet>
          <h2>{game.result === 'won' ? hard ? tx('困难：哈里发弃营而逃！', 'Hard: the caliph flees!') : tx('哈里发弃营而逃', 'The caliph flees his camp') : late ? tx('时间到了', 'Out of time') : tx('西曼卡斯失守', 'Simancas has fallen')}</h2>
          {game.result === 'won' && (
            <p>
              <Stars month={game.week} limits={STARS} /> {tx(`${game.week} 周`, `${game.week} weeks`)}
            </p>
          )}
          {(game.result === 'lost' || game.week > STARS[0]) && (
            <div className="rq-goal rq-goal--text">
              {game.result === 'won' && (
                <p>
                  <b>
                    <span className="rq-stars">★★★</span> {tx(`${STARS[0]} 周内拿下大营`, `Take the camp within ${STARS[0]} weeks`)}
                  </b>
                  {tx(`，慢了 ${game.week - STARS[0]} 周`, `. You were ${game.week - STARS[0]} over`)}
                </p>
              )}
              <p>
                {game.result === 'won'
                  ? tx('头几周西曼卡斯只守不攻，大骰子都派去援助。盟友早点会师，再一起冲大营。', 'In the first weeks only hold Simancas and send your best dice to an ally. Once he has joined you, go for the camp together.')
                  : late
                    ? tx('光靠自己推不动大营。先帮一个盟友打赢，他会师后每周给你一颗好骰子，再往前推。', 'Alone you cannot reach the camp. Help one ally win first; he then gives you a good die every week.')
                    : tx('盟友没人管就会退出，敌人全压到西曼卡斯。每周至少照顾一个盟友。', 'Allies left alone drop out, and then everyone attacks Simancas. Do something for one of them every week.')}
              </p>
            </div>
          )}
          <History />
          <button type="button" className="rq-btn" onClick={onHome}>
            {tx('选关', 'Choose a level')}
          </button>
          {game.result === 'won' && (
            <button type="button" className="rq-btn" onClick={onNext}>
              {tx('下一关：两虎相争', 'Next level: civil war')}
            </button>
          )}
          <button type="button" className={`rq-btn${harder ? '' : ' rq-btn--main'}`} onClick={start}>
            {tx('再来一局', 'Play again')}
          </button>
          {harder && (
            <button type="button" className="rq-btn rq-btn--main" onClick={onHard}>
              {tx(`挑战困难：敌人 ${HARD.first} 颗骰子`, `Try hard: ${HARD.first} enemy dice`)}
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
          <button type="button" className="rq-offer" disabled={!offered('aid')} onClick={() => startPicking('aid')}>
            <span className="rq-offer__dice" aria-hidden="true">
              <span className="rq-die rq-die--leon rq-die--bond">
                <Face face={4} />
                <AidMark />
              </span>
              <em>+{UPGRADE.adds}</em>
            </span>
            <span>
              <b>{tx('升级：援军骰', 'Relief die')}</b>
              <small>{tx(`去援助盟友时 +${UPGRADE.adds}，再升一次 +${UPGRADE.more}。`, `+${UPGRADE.adds} when it helps an ally, +${UPGRADE.more} if upgraded twice.`)}</small>
            </span>
            <Price full={!game.dice.some((d) => fits(d, 'aid'))} n={UPGRADE.price} />
          </button>
          <button type="button" className="rq-offer" disabled={!offered('guard')} onClick={() => startPicking('guard')}>
            <span className="rq-offer__dice" aria-hidden="true">
              <span className="rq-die rq-die--leon rq-die--bond">
                <Face face={5} />
                <GuardMark />
              </span>
              <em>+{UPGRADE.adds}</em>
            </span>
            <span>
              <b>{tx('升级：守城骰', 'Guard die')}</b>
              <small>{tx(`敌人打到城下时 +${UPGRADE.adds}，再升一次 +${UPGRADE.more}。盟友的城也算。`, `+${UPGRADE.adds} when the enemy is at the city, yours or an ally’s, +${UPGRADE.more} if upgraded twice.`)}</small>
            </span>
            <Price full={!game.dice.some((d) => fits(d, 'guard'))} n={UPGRADE.price} />
          </button>
          <button type="button" className="rq-offer" disabled={!offered('bond')} onClick={() => startPicking('bond')}>
            <span className="rq-offer__dice" aria-hidden="true">
              <span className="rq-die rq-die--leon rq-die--bond">
                <Face face={3} />
                <BondMark />
              </span>
              <span className="rq-die rq-die--castile">
                <Face face={3} />
              </span>
              <em>+{UPGRADE.adds}</em>
            </span>
            <span>
              <b>{tx('升级：并肩骰', 'Pair die')}</b>
              <small>{tx(`和同一处的骰子同点时 +${UPGRADE.adds}，再升一次 +${UPGRADE.more}。盟友的也算。`, `+${UPGRADE.adds} beside the same number, allied dice too, +${UPGRADE.more} if upgraded twice.`)}</small>
            </span>
            <Price full={!game.dice.some((d) => fits(d, 'bond'))} n={UPGRADE.price} />
          </button>
          <button type="button" className="rq-offer" disabled={!canBuy(game)} onClick={buy}>
            <span className="rq-offer__dice" aria-hidden="true">
              <span className="rq-die rq-die--leon">
                <Face face={5} />
              </span>
            </span>
            <span>
              <b>{tx('买骰子', 'Buy a die')}</b>
              <small>{tx('整局只能买这一颗，本周就能用。', 'Only one in the whole game. Ready this week.')}</small>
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
            {tx('结算动画', 'End-of-week animation')}
          </Switch>
          <details>
            <summary>{tx('玩法', 'How to play')}</summary>
            <ul>
              <li>{tx(`${WEEKS} 周内拿下哈里发大营就赢，西曼卡斯失守就输。`, `Take the caliph’s camp within ${WEEKS} weeks to win. If Simancas falls, you lose.`)}</li>
              <li>{tx('多几点就推进几步，少几点就后退几步。', 'Win by 3 and you go 3 steps forward, lose by 3 and you go 3 back.')}</li>
              <li>{tx(`西曼卡斯战线放 ${WIDTH} 颗，每有一个盟友会师多一格。退到杜罗河边（前 ${RIVER.to} 步）你 +${RIVER.points}。`, `${WIDTH} dice fit on the Simancas line, one more for every ally who has joined. Within ${RIVER.to} steps of the city the Duero gives you +${RIVER.points}.`)}</li>
              <li>{tx(`盟友每周自己掷 ${allyDice(game)} 颗骰子，对面的敌人最多 ${FOES.ally} 颗，没人帮很难守住。盟友退到城下时城墙 +${CITY.wall}。`, `Each ally rolls ${allyDice(game)} dice for his own line against up to ${FOES.ally}, so he can hardly hold it alone. At his city the wall gives him +${CITY.wall}.`)}</li>
              <li>{tx('援助：放一颗在盟友的战线，点数算给他。', 'Help: a die on an ally’s line counts for him.')}</li>
              <li>{tx(`盟友有余力就帮你：他那条线赢 ${SPARE.one} 点以上，下周派你一颗，赢 ${SPARE.two} 点以上派两颗。↩ 亮起就是会派。`, `An ally with strength to spare helps you: if his line wins by ${SPARE.one} or more he sends one die next week, by ${SPARE.two} or more two. ↩ lights up when he does.`)}</li>
              <li>{tx(`盟友推到敌堡，多出的点数攒满 ${FORT.need} 就攻下，来会师：每周掷 ${JOINED.rolls} 颗，最大的那颗给你。他的城被攻破（${CITY.need} 点）就退出，打他的敌人转去别的战线。`, `An ally at the enemy’s fort takes it at ${FORT.need} points and joins you: every week he rolls ${JOINED.rolls} dice and gives you the best. If his city falls (${CITY.need} points), he is out and the dice against him turn on the other lines.`)}</li>
              <li>{tx(`经济格放一颗骰子，几点得几金。${UPGRADE.price} 金升级一颗自己的骰子，每颗能升两次，第二次只能同一种，变成 +${UPGRADE.more}：援军骰去援助时 +${UPGRADE.adds}，守城骰在敌人打到城下时 +${UPGRADE.adds}，并肩骰和同一处的骰子同点时 +${UPGRADE.adds}。${DIE_PRICE} 金买一颗骰子，整局只能买一次。`, `A die in the economy brings its points in gold. ${UPGRADE.price} gold upgrade one of your dice; a second time, in the same way, makes it +${UPGRADE.more}: a relief die has +${UPGRADE.adds} when it helps an ally, a guard die +${UPGRADE.adds} when the enemy is at the city, yours or an ally’s, a pair die +${UPGRADE.adds} beside the same number. ${DIE_PRICE} gold buy a die, once in the game.`)}</li>
              <li>{tx(`大营 +${CAMP.wall}，多出的点数攒满 ${CAMP.need} 就攻下；守军多几点就掉几点，掉光才被推回去。`, `The camp has +${CAMP.wall} and falls at ${CAMP.need} points. Lose by 3 and your progress drops by 3; only when it is empty are you pushed back.`)}</li>
              <li>{tx(`敌人的骰子是一个池子，开局一共 ${hard ? HARD.first : FOES.first} 颗，每 ${RELIEF.every} 周多一颗，最多 ${most(game)} 颗。西曼卡斯 ${FOES.fit} 颗；每个盟友那边 ${FOES.least} 到 ${FOES.ally} 颗，城快破、堡快丢的多派。盟友打到敌堡、那里不满 ${FOES.ally} 颗时，他会从西曼卡斯抽 1 颗去救。放不下的摆在左上角。`, `The enemy has one pool of dice: ${hard ? HARD.first : FOES.first} at first, one more every ${RELIEF.every} weeks, up to ${most(game)}. ${FOES.fit} fight at Simancas and ${FOES.least} to ${FOES.ally} against each ally, more where a city or fort is about to fall. When an ally reaches a fort with fewer than ${FOES.ally}, one die leaves Simancas to save it. Those without room lie at the top left.`)}</li>
              <li>{tx(`盟友每攻下一座敌堡，池子永久少 ${FOES.routed} 颗。两座都攻下，敌人正面最多上 ${FOES.massed} 颗，但增援不再来。你自己最多 ${DICE.most} 颗，盟友的另算。`, `Every fort an ally takes costs the pool ${FOES.routed} dice for good. Once both have fallen up to ${FOES.massed} fit before Simancas, but no more will come. You can own ${DICE.most}; allied dice do not count.`)}</li>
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

const TONE: Record<Outcome['type'], 'good' | 'bad' | 'flat'> = { advance: 'good', siege: 'good', retreat: 'bad', besieged: 'bad', ease: 'flat', hold: 'flat', done: 'flat' };
const toneOf = (o: Outcome) => (o.type === 'ease' ? (o.foe ? 'good' : 'bad') : TONE[o.type]);

function outcomeText(o: Outcome, ally = false) {
  switch (o.type) {
    case 'advance':
      return tx(`推进 ${o.steps}`, `Advance ${o.steps}`);
    case 'retreat':
      return tx(`后退 ${o.steps}`, `Retreat ${o.steps}`);
    case 'siege':
      return o.falls ? (ally ? tx('打赢了！', 'He wins!') : tx('攻下大营！', 'Camp taken!')) : tx(`攻营 +${o.points}`, `Siege +${o.points}`);
    case 'besieged':
      return o.falls ? tx('失守！', 'Lost!') : tx(`被围 +${o.points}`, `Siege +${o.points}`);
    case 'ease':
      return o.foe ? tx(`解围 −${o.points}`, `Siege −${o.points}`) : tx(`进度 −${o.points}`, `Siege −${o.points}`);
    default:
      return o.type === 'hold' ? tx('守住', 'Hold') : '';
  }
}

/** What the week will bring to a line, as a sign and a number. Only the end of a siege is put in words. */
function Result({ o, ally }: { o: Outcome; ally?: boolean }) {
  const text = outcomeText(o, ally);
  const tone = toneOf(o);
  if ((o.type === 'siege' || o.type === 'besieged') && o.falls) return <div className={`rq-out rq-out--${tone}`}>{text}</div>;
  return (
    <div className={`rq-out rq-out--sign rq-out--${tone}`} role="img" aria-label={text}>
      {(o.type === 'advance' || o.type === 'retreat') && (
        <>
          <Move back={o.type === 'retreat'} />
          {o.steps}
        </>
      )}
      {(o.type === 'siege' || o.type === 'besieged') && (
        <>
          <SiegeMark />+{o.points}
        </>
      )}
      {o.type === 'ease' && (
        <>
          <SiegeMark />−{o.points}
        </>
      )}
      {o.type === 'hold' && <SiegeMark held />}
    </div>
  );
}

interface LineProps {
  /** The week with the dice as they lie. */
  game: Game;
  /** The week as far as it has been told. */
  now: Game;
  phase?: 'clash' | 'result' | 'relief';
  told: boolean;
}
interface SpotProps {
  over: boolean;
  /** Missing while the chosen die may not go here. */
  onPut?: () => void;
}

const classes = (tone: string, phase?: string) => (phase ? ` rq-front--${phase} rq-front--${tone}` : '');

/** The way to the enemy, or the siege at either end of it. */
function Progress({ id, o, now, told, siege }: { id: LineId; o: Outcome; now: Game; told: boolean; siege: boolean }) {
  const at = id === 'main' ? now : now.allies[id];
  const held = !siege && (o.type === 'besieged' || at.city > 0);
  if (siege || held) {
    const points = !siege ? at.city : id === 'main' ? now.camp : now.allies[id].siege;
    const need = siege ? needOf(id) : CITY.need;
    const more = !told && (o.type === 'siege' || o.type === 'besieged') ? o.points : 0;
    return (
      <div className={`rq-gauge${siege ? '' : ' rq-gauge--foe'}`} role="img" aria-label={tx(`${points}，满 ${need} 攻破`, `${points} of ${need} until it falls`)}>
        {more > 0 && <u style={{ width: `${Math.min(100, ((points + more) / need) * 100)}%` }} />}
        <i style={{ width: `${Math.min(100, (points / need) * 100)}%` }} />
        <SiegeMark held={held} />
        <span>
          {Math.min(points, need)}/{need}
        </span>
      </div>
    );
  }
  const length = id === 'main' ? ROAD.main : ROAD.ally;
  const next = o.type === 'advance' && !told ? o.steps : 0;
  return (
    <div className="rq-steps rq-steps--line" role="img" aria-label={tx(`还有 ${length - at.pos} 步`, `${length - at.pos} steps to go`)}>
      {Array.from({ length }, (_, i) => (
        <i key={i} className={i < at.pos ? 'on' : i < at.pos + next ? 'next' : ''} />
      ))}
      <Castle />
    </div>
  );
}

function Score({ me, foe }: { me: number; foe: number }) {
  return (
    <span className="rq-score" aria-label={tx(`我方 ${me}，敌方 ${foe}`, `You ${me}, enemy ${foe}`)} role="img">
      <b className={me > foe ? 'win' : ''}>{me}</b>
      <i>:</i>
      <b className="foe">{foe}</b>
    </span>
  );
}

/** The player's own line, from Simancas to the caliph's camp. */
function Main({ game, now, phase, told, over, onPut, children }: LineProps & SpotProps & { children: ReactNode }) {
  const o = outcome(game, 'main');
  const siege = besieging(game);
  const river = wall(game, 'main');
  return (
    <section data-slot="main" className={`rq-front rq-front--main${siege ? ' rq-front--siege' : ''}${classes(toneOf(o), phase)}${over ? ' rq-over' : ''}${onPut ? ' rq-armed' : ''}`} onClick={onPut}>
      <h3>{siege ? tx('哈里发大营', 'Caliph’s camp') : tx('西曼卡斯', 'Simancas')}</h3>
      <Progress id="main" o={o} now={now} told={told} siege={siege} />
      <div className="rq-front__foe rq-front__foe--many">
        {game.enemy.main.map((face, i) => (
          <FoeDie key={`${game.week}-${i}`} face={face} />
        ))}
        {Array.from({ length: foeRoom(game, 'main') - game.enemy.main.length }, (_, i) => (
          <span key={i} className="rq-foe rq-foe--empty" />
        ))}
      </div>
      <div className="rq-line__score">
        {river > 0 && (
          <span className="rq-wall rq-wall--river" role="img" aria-label={tx(`杜罗河 +${river}`, `River Duero +${river}`)}>
            <svg viewBox="0 0 16 12" aria-hidden="true">
              <path d="M1,3C4,0 6,6 9,3S13,2 15,3M1,8.5C4,5.5 6,11.5 9,8.5S13,7.5 15,8.5" />
            </svg>
            +{river}
          </span>
        )}
        <Score me={mine(game, 'main')} foe={theirs(game, 'main')} />
        {siege && (
          <span className="rq-wall" role="img" aria-label={tx(`营寨 +${CAMP.wall}`, `Camp +${CAMP.wall}`)}>
            <Castle />+{CAMP.wall}
          </span>
        )}
      </div>
      <div className={`rq-front__dice${room(game, 'main') === 4 ? ' rq-front__dice--four' : ''}`}>{children}</div>
      <Result o={o} />
    </section>
  );
}

type Spot = SpotProps & { squares: ReactNode };

/** An ally's line: his dice, one square to help him and the dice he will send. */
function AllyLine({ id, game, now, phase, told, help }: LineProps & { id: AllyId; help: Spot }) {
  const a = game.allies[id];
  const { name } = ALLY[id];
  const head = (
    <h3>
      {name}
      {a.state !== 'gone' && <small>{tx('盟友', 'Ally')}</small>}
    </h3>
  );
  if (a.state !== 'ally') {
    return (
      <section className={`rq-front rq-front--ally rq-front--${id} rq-front--${a.state}`}>
        {head}
        {a.state === 'joined' ? (
          <>
            <span role="img" aria-label={tx('已会师', 'Joined you')}>
              <Banners />
            </span>
            <span className="rq-line__gift rq-line__best" role="img" aria-label={tx(`他掷出 ${a.dice.join('、')}，最大的给你`, `He rolls ${a.dice.join(', ')} and gives you the best`)}>
              {a.dice.map((face, i) => (
                <span key={`${game.week}-${i}`} className={`rq-foe rq-foe--${id}${i ? ' rq-foe--spare' : ''}`}>
                  <Face face={face} />
                </span>
              ))}
              <Weekly />
            </span>
          </>
        ) : (
          <>
            <span role="img" aria-label={tx('城被攻破，退出战争', 'His city has fallen')}>
              <Ruin />
            </span>
            <span className="rq-line__gift" role="img" aria-label={tx('打他的敌骰转去别的战线', 'The enemy dice here turn on the other lines')}>
              <span className="rq-foe">
                <Face face={5} />
              </span>
              <svg className="rq-line__leave" viewBox="0 0 26 16" aria-hidden="true">
                <path d="M2,8H22M15,2L22,8L15,14" />
              </svg>
            </span>
          </>
        )}
      </section>
    );
  }
  const o = outcome(game, id);
  const siege = besieging(game, id);
  const guard = wall(game, id);
  const coming = sends(game, id);
  return (
    <section data-slot={id} className={`rq-front rq-front--ally rq-front--${id}${classes(toneOf(o), phase)}${help.over ? ' rq-over' : ''}${help.onPut ? ' rq-armed' : ''}`} onClick={help.onPut}>
      {head}
      <div className="rq-line__row">
        <Progress id={id} o={o} now={now} told={told} siege={siege} />
        {guard > 0 && (
          <span className="rq-wall rq-wall--mine" role="img" aria-label={tx(`城墙 +${guard}`, `Wall +${guard}`)}>
            <Castle />+{guard}
          </span>
        )}
      </div>
      <div className="rq-line__row">
        <span className="rq-line__dice" role="img" aria-label={tx(`${name}的骰子 ${a.dice.join('、')}`, `Dice of ${name}: ${a.dice.join(', ')}`)}>
          {a.dice.map((face, i) => (
            <span key={`${game.week}-${i}`} className={`rq-foe rq-foe--${id}`}>
              <Face face={face} />
            </span>
          ))}
        </span>
        <Score me={mine(game, id)} foe={theirs(game, id)} />
        <span className={`rq-line__dice${game.enemy[id].length + a.dice.length > 5 ? ' rq-line__dice--four' : ''}`}>
          {game.enemy[id].map((face, i) => (
            <FoeDie key={`${game.week}-${i}`} face={face} />
          ))}
        </span>
      </div>
      <div className="rq-line__row">
        <span className="rq-line__spot">{help.squares}</span>
        <span
          className={`rq-sends${coming ? ' rq-sends--on' : ''}`}
          role="img"
          aria-label={coming ? tx(`下周派给你 ${coming} 颗骰子`, `Sends you ${coming} ${coming > 1 ? 'dice' : 'die'} next week`) : tx('下周不派骰子', 'Sends no dice next week')}
        >
          <Return />
          <span>
            {[0, 1].map((i) => (
              <i key={i} className={i < coming ? 'on' : ''} />
            ))}
          </span>
        </span>
        <Result o={o} ally />
      </div>
    </section>
  );
}
