import { useEffect, useRef, useState, type PointerEvent, type ReactNode } from 'react';
import { tx } from '../../shared/i18n';
import { DieButton, FoeDie, KINDS } from './DieView';
import {
  MAX_DICE,
  OWN_WALL,
  REROLL_COST,
  ROUT,
  breaches,
  buy,
  canBuy,
  done,
  endMonth,
  enemyDice,
  inSiege,
  inSlot,
  mine,
  outcome,
  place,
  price,
  reroll,
  stage,
  target,
  theirs,
  waveAt,
  wall,
  type Die,
  type Game,
  type Outcome,
  type Report,
  type SlotId,
} from './engine';
import { HINTS } from './hints';
import { FRONT_IDS, LEVELS, type City, type FrontId, type LevelId } from './levels';
import { MapView } from './MapView';

export function Stars({ level, month }: { level: LevelId; month: number }) {
  const [three, two] = LEVELS[level].stars;
  const n = month <= three ? 3 : month <= two ? 2 : 1;
  return (
    <span className="rq-stars" role="img" aria-label={tx(`${n} 星`, `${n} of 3 stars`)}>
      {'★'.repeat(n)}
      <i>{'★'.repeat(3 - n)}</i>
    </span>
  );
}

const STAGES = [tx('围困', 'Encircled'), tx('断粮', 'No food'), tx('断水', 'No water')];

function outcomeText(o: Outcome): { text: string; tone: 'good' | 'bad' | 'flat' } {
  switch (o.type) {
    case 'advance':
      return o.arrives ? { text: tx('推到城下', 'To the walls'), tone: 'good' } : { text: tx(`推进 ${o.steps}`, `Advance ${o.steps}`), tone: 'good' };
    case 'retreat':
      return { text: tx(`后退 ${o.steps}`, `Retreat ${o.steps}`), tone: 'bad' };
    case 'hold':
      return { text: tx('僵持', 'Hold'), tone: 'flat' };
    case 'progress':
      return o.falls ? { text: tx('破城！', 'City falls!'), tone: 'good' } : { text: tx(`攻城 +${o.points}`, `Siege +${o.points}`), tone: 'good' };
    case 'stall':
      return { text: tx('没有进展', 'No progress'), tone: 'flat' };
    case 'relieved':
      return { text: tx('围城被解', 'Driven off'), tone: 'bad' };
    case 'damage':
      return o.falls ? { text: tx('失守！', 'City lost!'), tone: 'bad' } : { text: tx(`城防 −${o.points}`, `Walls −${o.points}`), tone: 'bad' };
    case 'done':
      return { text: tx('全线告捷', 'All taken'), tone: 'good' };
  }
}

function rewardText(city: City): string {
  if (!city.reward) return '';
  if ('gold' in city.reward) return tx(`${city.reward.gold} 金币`, `${city.reward.gold} coins`);
  const k = KINDS[city.reward.die];
  return k.text ? tx(`${k.name}：${k.text}`, `${k.name}: ${k.text}`) : k.name;
}

function cityById(g: Game, id: string): City {
  return FRONT_IDS.flatMap((f) => LEVELS[g.level].fronts[f].cities).find((c) => c.id === id)!;
}

interface Drag {
  id: number;
  x: number;
  y: number;
  over: SlotId | 'tray' | null;
}

interface Props {
  game: Game;
  seen: string[];
  onSeen: (ids: string[]) => void;
  onChange: (g: Game) => void;
  onRestart: () => void;
  onMenu: () => void;
}

export function Play({ game, seen, onSeen, onChange, onRestart, onMenu }: Props) {
  const [sel, setSel] = useState<number | null>(null);
  const [drag, setDrag] = useState<Drag | null>(null);
  const [report, setReport] = useState<Report | null>(null);
  const [cards, setCards] = useState<{ city: string; lost: boolean }[]>([]);
  const [rules, setRules] = useState(false);
  /** A drag ends with a click on the same die; that click must not select it. */
  const dragged = useRef(false);
  const stopDrag = useRef<(() => void) | null>(null);
  useEffect(() => () => stopDrag.current?.(), []);

  const level = LEVELS[game.level];
  const selected = game.dice.find((d) => d.id === sel) ?? null;
  const tray = inSlotOrTray(game, null);
  const hint = HINTS.find((h) => !seen.includes(h.id) && h.when(game));
  const wave = waveAt(game.level, game.month);
  const next = level.waves.find((w) => w.from > game.month && w.from - game.month <= 3);

  const put = (id: number, slot: SlotId | null) => {
    onChange(place(game, id, slot));
    setSel(null);
  };
  const tapDie = (die: Die) => {
    if (dragged.current) {
      dragged.current = false;
      return;
    }
    // A second tap on a placed die takes it back.
    if (sel === die.id) {
      if (die.slot) put(die.id, null);
      else setSel(null);
    } else setSel(die.id);
  };

  const startDrag = (die: Die) => (e: PointerEvent<HTMLButtonElement>) => {
    if (e.button !== 0) return;
    dragged.current = false;
    const { clientX: x0, clientY: y0, pointerId } = e;
    let live = false;
    const slotAt = (x: number, y: number) =>
      (document.elementFromPoint(x, y)?.closest<HTMLElement>('[data-slot]')?.dataset.slot ?? null) as Drag['over'];
    const move = (ev: globalThis.PointerEvent) => {
      if (ev.pointerId !== pointerId) return;
      if (!live && Math.hypot(ev.clientX - x0, ev.clientY - y0) < 8) return;
      live = true;
      dragged.current = true;
      setDrag({ id: die.id, x: ev.clientX, y: ev.clientY, over: slotAt(ev.clientX, ev.clientY) });
    };
    const stop = () => {
      window.removeEventListener('pointermove', move);
      window.removeEventListener('pointerup', up);
      window.removeEventListener('pointercancel', stop);
      stopDrag.current = null;
      setDrag(null);
      // The click, if there is one, comes right after this event.
      setTimeout(() => (dragged.current = false), 0);
    };
    const up = (ev: globalThis.PointerEvent) => {
      if (ev.pointerId !== pointerId) return;
      const over = live ? slotAt(ev.clientX, ev.clientY) : null;
      stop();
      if (over) put(die.id, over === 'tray' ? null : over);
    };
    stopDrag.current?.();
    stopDrag.current = stop;
    window.addEventListener('pointermove', move);
    window.addEventListener('pointerup', up);
    window.addEventListener('pointercancel', stop);
  };

  const dieButton = (die: Die, i: number) => (
    <DieButton
      // A new key for every roll starts the roll animation again.
      key={`${die.id}-${game.month}-${die.face}`}
      face={die.face}
      kind={die.kind}
      delay={i}
      selected={sel === die.id}
      dragging={drag?.id === die.id}
      onPointerDown={startDrag(die)}
      onClick={() => tapDie(die)}
    />
  );

  const end = () => {
    const r = endMonth(game);
    setReport(r.report);
    setCards([...r.report.taken.map((city) => ({ city, lost: false })), ...r.report.lost.map((city) => ({ city, lost: true }))]);
    setSel(null);
    onChange(r.game);
  };

  const dragDie = drag && game.dice.find((d) => d.id === drag.id);
  const card = cards[0];
  const coins = mine(game, 'economy');

  return (
    <div className="rq-app">
      <header className="rq-bar">
        <button type="button" className="rq-icon" onClick={onMenu} aria-label={tx('返回选关', 'Back to the levels')}>
          ←
        </button>
        <span className="rq-bar__month">
          <b>{tx(`第 ${game.month} 月`, `Month ${game.month}`)}</b> / {level.months}
        </span>
        <span className="rq-bar__goal">{level.goal}</span>
        <span className="rq-coins">
          <Coin /> {game.gold}
        </span>
        <button type="button" className="rq-icon" onClick={() => setRules(true)} aria-label={tx('规则', 'Rules')}>
          ?
        </button>
      </header>

      <div className="rq-stage">
        <MapView game={game} report={report} labels />
        <div className="rq-foes">
          {level.foe} {tx(`${enemyDice(game)} 骰`, `${enemyDice(game)} dice`)}
          {wave && <em>{tx(`${wave.name}，到第 ${wave.to} 月`, `${wave.name} until month ${wave.to}`)}</em>}
          {!wave && next && (
            <em>
              {tx(`${next.name} ${next.from - game.month} 个月后 +${next.dice} 骰`, `${next.name} in ${next.from - game.month} mo., +${next.dice} dice`)}
            </em>
          )}
        </div>
      </div>

      {hint && !card && !game.result && (
        <div className="rq-hint" role="status">
          <span>{hint.text}</span>
          <button type="button" onClick={() => onSeen([...seen, hint.id])}>
            {tx('知道了', 'Got it')}
          </button>
        </div>
      )}

      <div className="rq-fronts" style={{ gridTemplateColumns: FRONT_IDS.map((id) => (done(game.fronts[id]) ? '62px' : 'minmax(0, 1fr)')).join(' ') }}>
        {FRONT_IDS.map((id) => (
          <Front key={id} game={game} id={id} target={drag ? drag.over === id : false} armed={sel !== null} onPut={() => sel !== null && put(sel, id)}>
            {inSlotOrTray(game, id).map(dieButton)}
          </Front>
        ))}
      </div>

      <div className="rq-econ">
        <div
          data-slot="economy"
          className={`rq-purse${drag?.over === 'economy' ? ' rq-over' : ''}${sel !== null ? ' rq-armed' : ''}`}
          onClick={() => sel !== null && put(sel, 'economy')}
        >
          <Coin />
          <span className="rq-purse__name">{tx('经济', 'Treasury')}</span>
          {inSlotOrTray(game, 'economy').map(dieButton)}
          {coins > 0 ? (
            <b>+{coins}</b>
          ) : (
            <button type="button" className="rq-purse__put" disabled={sel === null}>
              {tx('放 1 颗', '1 die')}
            </button>
          )}
        </div>
        <button type="button" className="rq-btn rq-btn--small" disabled={!canBuy(game)} onClick={() => onChange(buy(game))}>
          {game.dice.length >= MAX_DICE ? tx('骰子已满', 'Dice full') : tx('买骰子', 'Buy die')}
          <span className="rq-cost">
            <Coin /> {price(game)}
          </span>
        </button>
        <button
          type="button"
          className="rq-btn rq-btn--small"
          disabled={!selected || game.gold < REROLL_COST}
          onClick={() => selected && onChange(reroll(game, selected.id))}
        >
          {tx('重掷', 'Reroll')}
          <span className="rq-cost">
            <Coin /> {REROLL_COST}
          </span>
        </button>
      </div>

      <div className={`rq-tray${drag?.over === 'tray' ? ' rq-over' : ''}`} data-slot="tray" style={{ minHeight: tray.length > 7 ? 104 : 58 }}>
        {tray.map(dieButton)}
        {tray.length === 0 && <span className="rq-tray__empty">{tx('骰子都派出去了', 'All dice are out')}</span>}
      </div>

      <footer className="rq-foot">
        <span className="rq-foot__note">
          {selected
            ? selected.kind === 'plain'
              ? tx('选一条战线或经济', 'Pick a front or the treasury')
              : `${KINDS[selected.kind].name}${tx('：', ': ')}${KINDS[selected.kind].text}`
            : ''}
        </span>
        <button type="button" className={`rq-btn rq-btn--main${tray.length === 0 ? ' rq-btn--ready' : ''}`} onClick={end}>
          {tray.length > 0 && tray.length < game.dice.length
            ? tx(`结束本月（剩 ${tray.length} 颗）`, `End month (${tray.length} left)`)
            : tx('结束本月', 'End month')}
        </button>
      </footer>

      {dragDie && drag && (
        <div className="rq-ghost" style={{ transform: `translate(${drag.x}px,${drag.y}px)` }} aria-hidden="true">
          <DieButton face={dragDie.face} kind={dragDie.kind} delay={0} onPointerDown={() => {}} onClick={() => {}} />
        </div>
      )}

      {card && (
        <Sheet onClose={() => setCards(cards.slice(1))}>
          <h2>{card.lost ? tx(`${cityById(game, card.city).name}失守`, `${cityById(game, card.city).name} is lost`) : tx(`拿下${cityById(game, card.city).name}`, `${cityById(game, card.city).name} is yours`)}</h2>
          <p>
            {card.lost
              ? tx('它带来的骰子也没了。把它夺回来，骰子会回来。', 'The die it gave is gone too. Retake the city to get it back.')
              : cityById(game, card.city).story}
          </p>
          {!card.lost && cityById(game, card.city).reward && (
            <p className="rq-prize">
              {tx('得到 ', 'You get: ')}
              {rewardText(cityById(game, card.city))}
            </p>
          )}
          <button type="button" className="rq-btn rq-btn--main" onClick={() => setCards(cards.slice(1))}>
            {tx('继续', 'Continue')}
          </button>
        </Sheet>
      )}

      {!card && game.result && (
        <Sheet>
          {game.result === 'won' ? (
            <>
              <h2>
                {tx('胜利', 'Victory')} <Stars level={game.level} month={game.month} />
              </h2>
              <p>{tx(`用了 ${game.month} 个月。`, `It took ${game.month} months. `)}{level.won}</p>
            </>
          ) : (
            <>
              <h2>{tx('战败', 'Defeat')}</h2>
              <p>
                {game.result === 'lost-home'
                  ? tx('大本营失守了。点数小于敌军的战线会一直后退，别让它空着太久。', 'Your home base fell. A front that is outnumbered keeps falling back: do not leave it empty for long.')
                  : tx('时间到了。早点买骰子，后面会快很多。', 'Time is up. Dice bought early make the later months much faster.')}
              </p>
            </>
          )}
          <button type="button" className="rq-btn rq-btn--main" onClick={onRestart}>
            {tx('再来一局', 'Play again')}
          </button>
          <button type="button" className="rq-btn" onClick={onMenu}>
            {tx('选关', 'Levels')}
          </button>
        </Sheet>
      )}

      {rules && <Rules onClose={() => setRules(false)} onHints={(on) => onSeen(on ? [] : HINTS.map((h) => h.id))} hintsLeft={HINTS.some((h) => !seen.includes(h.id))} level={game.level} />}
    </div>
  );
}

function inSlotOrTray(g: Game, slot: SlotId | null): Die[] {
  return slot ? inSlot(g, slot) : g.dice.filter((d) => d.slot === null);
}

function Coin() {
  return (
    <svg className="rq-coin" viewBox="0 0 16 16" aria-label={tx('金币', 'coins')} role="img">
      <circle cx="8" cy="8" r="7" />
      <circle cx="8" cy="8" r="4" />
    </svg>
  );
}

interface FrontProps {
  game: Game;
  id: FrontId;
  /** A die is being dragged over this front. */
  target: boolean;
  /** A die is selected and can be put here. */
  armed: boolean;
  onPut: () => void;
  children: ReactNode;
}

function Front({ game, id, target: over, armed, onPut, children }: FrontProps) {
  const f = game.fronts[id];
  const { hold } = LEVELS[game.level];
  const line = LEVELS[game.level].fronts[id];
  const city = target(game, id);
  if (!city) {
    return (
      <section className="rq-front rq-front--done">
        <h3>{line.name}</h3>
        <span aria-hidden="true">⚑</span>
        <p>{tx('全线告捷', 'All taken')}</p>
      </section>
    );
  }
  const siege = inSiege(game, id);
  const o = outcome(game, id);
  const out = outcomeText(o);
  const w = siege ? wall(game, id, breaches(game, id)) : null;
  const home = f.taken ? line.cities[f.taken - 1].name : line.home.name;
  const me = mine(game, id);
  const foe = theirs(game, id);
  return (
    <section
      data-slot={done(f) ? undefined : id}
      className={`rq-front${siege ? ' rq-front--siege' : ''}${over ? ' rq-over' : ''}${armed ? ' rq-armed' : ''}`}
      onClick={armed ? onPut : undefined}
    >
      <h3>{siege ? tx(`攻城：${city.name}`, city.name) : tx(`往${city.name}`, `To ${city.name}`)}</h3>
      {siege ? (
        <div className="rq-gauge" role="img" aria-label={tx(`攻城点 ${f.siege}，共需 ${city.need}`, `Siege points ${f.siege} of ${city.need}`)}>
          <i style={{ width: `${(f.siege / city.need) * 100}%` }} />
          {o.type === 'progress' && <u style={{ left: `${(f.siege / city.need) * 100}%`, width: `${Math.min(100 - (f.siege / city.need) * 100, (o.points / city.need) * 100)}%` }} />}
          <span>
            {STAGES[stage(game, id)]} {f.siege}/{city.need}
          </span>
        </div>
      ) : f.pos === 0 && (f.damage > 0 || o.type === 'damage') ? (
        <div className="rq-gauge rq-gauge--bad" role="img" aria-label={tx(`${home}受损 ${f.damage}，满 ${hold} 失守`, `${home} has ${f.damage} of ${hold} damage`)}>
          <i style={{ width: `${(f.damage / hold) * 100}%` }} />
          {o.type === 'damage' && <u style={{ left: `${(f.damage / hold) * 100}%`, width: `${Math.min(100 - (f.damage / hold) * 100, (o.points / hold) * 100)}%` }} />}
          <span>{tx(`${home}受损 ${f.damage}/${hold}`, `Damage ${f.damage}/${hold}`)}</span>
        </div>
      ) : (
        <div className="rq-steps" role="img" aria-label={tx(`离城还有 ${city.road - f.pos} 步`, `${city.road - f.pos} steps to the city`)}>
          {Array.from({ length: city.road }, (_, i) => (
            <i key={i} className={i < f.pos ? 'on' : ''} />
          ))}
          <svg viewBox="-7 -6 14 12" aria-hidden="true">
            <path d="M-6,5V-5H-3V-2H-1.5V-5H1.5V-2H3V-5H6V5Z" />
          </svg>
        </div>
      )}
      <div className="rq-front__foe">
        {game.enemy[id].map((face, i) => (
          <FoeDie key={`${game.month}-${i}`} face={face} />
        ))}
        {w && (
          <span className={`rq-wall${w.less > 0 ? ' rq-wall--less' : ''}`}>
            {tx('墙', 'wall')}+{w.total}
          </span>
        )}
      </div>
      <div className="rq-score" aria-label={tx(`我方 ${me}，敌方 ${foe}`, `You ${me}, enemy ${foe}`)} role="img">
        <b className={me > foe ? 'win' : ''}>{me}</b>
        <i>:</i>
        <b className="foe">{foe}</b>
      </div>
      <div className="rq-front__dice">{children}</div>
      {armed ? (
        <button type="button" className="rq-put">
          {tx('放这里', 'Put here')}
        </button>
      ) : (
        <div className={`rq-out rq-out--${out.tone}`}>{out.text}</div>
      )}
    </section>
  );
}

function Sheet({ children, onClose }: { children: ReactNode; onClose?: () => void }) {
  useEffect(() => {
    if (!onClose) return;
    const key = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', key);
    return () => window.removeEventListener('keydown', key);
  }, [onClose]);
  return (
    <div className="rq-veil" onClick={onClose}>
      <div className="rq-sheet" role="dialog" aria-modal="true" onClick={(e) => e.stopPropagation()}>
        {children}
      </div>
    </div>
  );
}

function Rules({ level, hintsLeft, onHints, onClose }: { level: LevelId; hintsLeft: boolean; onHints: (on: boolean) => void; onClose: () => void }) {
  const { prize, foe, hold } = LEVELS[level];
  return (
    <Sheet onClose={onClose}>
      <h2>{tx('规则', 'Rules')}</h2>
      <details open>
        <summary>{tx('野战', 'In the open field')}</summary>
        <p>{tx(`点数大于敌方，推进 1 步；多 ${ROUT} 点以上推进 2 步。小于敌方就按同样的办法后退。`, `Beat the enemy to advance 1 step, or 2 steps by ${ROUT} or more. Fall short and you retreat the same way.`)}</p>
      </details>
      <details>
        <summary>{tx('攻城', 'Sieges')}</summary>
        <p>{tx(`每月比较你的点数和红骰加城墙。多出的点数累积成攻城点，满了破城。攒到三分之一断粮，城墙 −1；三分之二断水，−2。放一颗 6 打开缺口，再 −2。比敌方少 ${ROUT} 点以上，围城被解，攻城点清零。`, `Each month compare your dice with the red dice plus the wall. The surplus is saved as siege points until the city falls. At one third the garrison has no food (wall −1), at two thirds no water (−2). A 6 breaches the wall for another −2. Fall short by ${ROUT} or more and you are driven off, and the points are lost.`)}</p>
        {prize && <p>{tx(`东西两线每剩一座${foe}的城，格拉纳达城墙 +1。`, `Granada’s wall gets +1 for every city ${foe} still holds in the west and east.`)}</p>}
      </details>
      <details>
        <summary>{tx('守城', 'Holding a city')}</summary>
        <p>{tx(`退无可退时，敌军攻打你身后的城。每月伤害是点数差减 ${OWN_WALL}，满 ${hold} 失守。丢掉大本营就输了。`, `With no room left to retreat, the city behind you takes damage: the gap minus ${OWN_WALL} each month. At ${hold} it falls. Lose your home base and you lose the war.`)}</p>
      </details>
      <details>
        <summary>{tx('经济和骰子', 'Treasury and dice')}</summary>
        <p>{tx(`经济每月放一颗骰子，几点得几金。新骰子越买越贵，最多 ${MAX_DICE} 颗。部分城市送特殊骰子，城丢了骰子也丢。`, `The treasury takes one die a month and pays its number. Each new die costs more, up to ${MAX_DICE} dice. Some cities give a special die, which is lost with the city.`)}</p>
      </details>
      <details>
        <summary>{tx('历史', 'History')}</summary>
        <p>{tx('一个月是游戏里的回合，真实的战事拖了几年到几百年。"收复失地运动"是后世史家的叫法，当时的人并不这么说，今天也有争议。', 'A month is a turn of the game; the real wars took years or centuries. “Reconquista” is a name given by later historians. Nobody used it at the time, and it is still debated.')}</p>
      </details>
      <button type="button" className="rq-btn" onClick={() => onHints(!hintsLeft)}>
        {hintsLeft ? tx('关闭提示', 'Turn hints off') : tx('重新显示提示', 'Show hints again')}
      </button>
      <button type="button" className="rq-btn rq-btn--main" onClick={onClose}>
        {tx('关闭', 'Close')}
      </button>
    </Sheet>
  );
}
