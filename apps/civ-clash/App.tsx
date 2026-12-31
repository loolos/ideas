import { useEffect, useRef, useState, useSyncExternalStore } from 'react';
import { tx } from '../../shared/i18n';
import { AppShell, Button } from '../../shared/ui';
import { Battle, loadSaved, storage } from './battle';
import { building, gunOf, CIV_IDS, CIVS, DIFFICULTY, LEVELS, maxLevel, RULES, SCORE, trainable, unit, type BuildingId, type CivId, type Difficulty } from './data';
import { trainTime, upgradeCost, type Building } from './engine';
import { drawBadge, drawUnit } from './sprites';
import { View } from './view';
import './clash.css';

export function App() {
  const [battle, setBattle] = useState<Battle | null>(null);
  return (
    <AppShell title={tx('文明对垒', 'Clash of Civilizations')} actions={battle && <Controls battle={battle} />}>
      {battle ? <Field key={battle.game.state.map} battle={battle} onLeave={() => { battle.save(); setBattle(null); }} onAgain={() => setBattle(new Battle({ civ: battle.me.civ, difficulty: battle.difficulty }))} /> : <Menu onStart={setBattle} />}
    </AppShell>
  );
}

const useBattle = (b: Battle) => useSyncExternalStore(b.subscribe, b.getVersion);

function Controls({ battle }: { battle: Battle }) {
  useBattle(battle);
  if (battle.game.state.over) return null;
  return (
    <>
      <Button className="cc-ctl" onClick={() => battle.toggleSpeed()} aria-label={tx(`速度 ${battle.speed} 倍，点击切换`, `Speed ${battle.speed}×, tap to change`)}>{battle.speed}×</Button>
      <Button className="cc-ctl" onClick={() => battle.setPaused(!battle.paused)} aria-label={battle.paused ? tx('继续', 'Resume') : tx('暂停', 'Pause')}>{battle.paused ? '▶' : '❚❚'}</Button>
    </>
  );
}

/** A soldier or building picture for cards and panels. */
function Pic({ k, civ, size, soldier }: { k: BuildingId; civ: CivId; size: number; soldier?: boolean }) {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const c = ref.current!.getContext('2d')!;
    const dpr = Math.min(3, window.devicePixelRatio || 1);
    ref.current!.width = ref.current!.height = size * dpr;
    c.scale(dpr, dpr);
    const { color, dark } = CIVS[civ];
    const u = trainable(k);
    if (soldier && u) drawUnit(c, u, size / 2 - size * 0.03, size * 0.94, size * 0.8, color, dark, 0, false);
    else drawBadge(c, k, size / 2, size / 2, size * 0.95, color, dark);
  }, [k, civ, size, soldier]);
  return <canvas ref={ref} style={{ width: size, height: size }} aria-hidden="true" />;
}

// ---- first screen ----

function Menu({ onStart }: { onStart: (b: Battle) => void }) {
  const [civ, setCiv] = useState<CivId>(() => storage.get<CivId>('civ', 'rome'));
  const [level, setLevel] = useState<Difficulty>(() => storage.get<Difficulty>('difficulty', 'easy'));
  const [saved] = useState(loadSaved);
  const wins = storage.get<string[]>('wins', []);
  const start = () => {
    storage.set('civ', civ);
    storage.set('difficulty', level);
    onStart(new Battle({ civ, difficulty: level }));
  };
  return (
    <div className="cc-menu">
      <p className="cc-lead">{tx('造建筑，兵会自己出征。先攻破对方主城就赢。', 'Place buildings; soldiers march by themselves. Break the enemy city to win.')}</p>
      <div className="cc-civs" role="radiogroup" aria-label={tx('选择文明', 'Choose your side')}>
        {CIV_IDS.map((id) => (
          <button key={id} type="button" role="radio" aria-checked={civ === id} className="cc-civ" style={{ '--civ': CIVS[id].color } as React.CSSProperties} onClick={() => setCiv(id)}>
            <strong>{CIVS[id].name}</strong>
            <span className="cc-civ__row">{CIVS[id].builds.filter((k) => trainable(k)).map((k) => <Pic key={k} k={k} civ={id} size={38} soldier />)}</span>
            <span className="cc-small">{CIVS[id].blurb}</span>
          </button>
        ))}
      </div>
      <div className="cc-levels" role="radiogroup" aria-label={tx('难度', 'Difficulty')}>
        {(Object.keys(DIFFICULTY) as Difficulty[]).map((d) => (
          <button key={d} type="button" role="radio" aria-checked={level === d} onClick={() => setLevel(d)}>
            {DIFFICULTY[d].name}{wins.includes(`${civ}-${d}`) ? ' ✓' : ''}
          </button>
        ))}
      </div>
      <Button variant="primary" className="cc-big" onClick={start}>{tx('开战', 'Start battle')}</Button>
      {saved && <Button className="cc-big" onClick={() => onStart(new Battle(saved))}>{tx(`继续上一局（${CIVS[saved.state.sides[0].civ].name}）`, `Continue as ${CIVS[saved.state.sides[0].civ].name}`)}</Button>}
      <Rules />
    </div>
  );
}

function Rules() {
  const minutes = Math.round((RULES.limit * RULES.secondsPerTurn) / 60);
  return (
    <details className="cc-rules">
      <summary>{tx('玩法细则', 'Detailed rules')}</summary>
      <ul>
        <li>{tx(`每 ${RULES.secondsPerTurn} 秒一回合。士兵看见 ${RULES.sight} 格内的敌人就盯住打，先打兵再打建筑；打不到就靠近或绕路，没目标就冲主城。`, `A turn takes ${RULES.secondsPerTurn} s. Soldiers stick to an enemy within ${RULES.sight} cells, troops before buildings, and walk up or round to reach it. With none in sight they head for the city.`)}</li>
        <li>{tx(`每方最多 ${RULES.cap} 个兵。满了兵营就等着，有人阵亡再出。`, `Up to ${RULES.cap} soldiers a side. When full, barracks wait for a loss.`)}</li>
        <li>{tx('建筑可以放在自己区域的任何一格，但不能把自己人堵死。', 'Build on any cell of your zone, as long as nobody gets walled in.')}</li>
        <li>{tx(`市场最多 ${building('market').limit} 个，每个能升到 ${maxLevel('market')} 级。每种兵营最多 2 座，箭塔不限，都是最高 3 级。`, `Up to ${building('market').limit} markets, each up to level ${maxLevel('market')}. Up to 2 of each barracks, any number of towers; these stop at level 3.`)}</li>
        <li>{tx(`受损的建筑会慢慢恢复，每秒约 ${num((RULES.repair / RULES.secondsPerTurn) * 100)}%。`, `Damaged buildings slowly mend, about ${num((RULES.repair / RULES.secondsPerTurn) * 100)}% a second.`)}</li>
        <li>{tx(`约 ${minutes} 分钟后还没分胜负，就比得分：主城每 ${SCORE.cityHp} 点生命 1 分，每杀 5 个普通兵约 1 分，每拆一座建筑 ${SCORE.razed} 分。`, `No winner after about ${minutes} minutes? Compare scores: 1 point per ${SCORE.cityHp} city health, about 1 per 5 ordinary kills, ${SCORE.razed} per building razed.`)}</li>
        <li>{tx('难度只改变对手的收入：简单八成，困难多四分之一。', 'Difficulty only changes the enemy’s income: 80% on easy, 125% on hard.')}</li>
      </ul>
    </details>
  );
}

// ---- the battle ----

function Field({ battle, onLeave, onAgain }: { battle: Battle; onLeave: () => void; onAgain: () => void }) {
  useBattle(battle);
  const boxRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const box = boxRef.current!, canvas = canvasRef.current!;
    const view = new View(canvas, battle.game);
    const fit = () => view.resize(box.clientWidth, box.clientHeight);
    fit();
    const ro = new ResizeObserver(fit);
    ro.observe(box);

    // Drag a building into place, drag the field to scroll it, tap to select.
    let grab: null | { kind: 'ghost' | 'pan' | 'strip'; x: number; y: number; dx: number; dy: number; scroll: number; moved: boolean } = null;
    const at = (e: PointerEvent): [number, number] => { const r = canvas.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; };
    const down = (e: PointerEvent) => {
      canvas.setPointerCapture(e.pointerId);
      const [x, y] = at(e), [fx, fy] = view.toField(x, y);
      const g = battle.ghost;
      grab = { kind: 'pan', x, y, dx: 0, dy: 0, scroll: view.scroll, moved: false };
      if (view.inStrip(x)) {
        grab.kind = 'strip';
        view.lookAt(view.stripToX(y));
      } else if (g && fx < 22) {
        const [w, h] = building(g.k).size;
        grab.kind = 'ghost';
        // Near the building: keep the finger where it holds it. Elsewhere: bring it here.
        const near = fx > g.x - 2 && fx < g.x + w + 2 && fy > g.y - 2 && fy < g.y + h + 2;
        grab.dx = near ? fx - g.x : w / 2;
        grab.dy = near ? fy - g.y : h / 2;
        battle.moveGhost(fx - grab.dx, fy - grab.dy);
      }
    };
    const move = (e: PointerEvent) => {
      if (!grab) return;
      const [x, y] = at(e);
      if (Math.hypot(x - grab.x, y - grab.y) > 8) grab.moved = true;
      if (grab.kind === 'strip') view.lookAt(view.stripToX(y));
      else if (grab.kind === 'ghost') { const [fx, fy] = view.toField(x, y); battle.moveGhost(fx - grab.dx, fy - grab.dy); }
      else if (grab.moved) view.scrollTo(grab.scroll + y - grab.y);
    };
    const up = () => {
      if (grab?.kind === 'pan' && !grab.moved && !battle.ghost) battle.pick(...view.toField(grab.x, grab.y));
      grab = null;
    };
    const lost = () => { grab = null; };
    const wheel = (e: WheelEvent) => { if (view.maxScroll) { e.preventDefault(); view.scrollTo(view.scroll - e.deltaY); } };
    // A build card dragged out of the dock turns into the building once it is over the field.
    const carry = (e: PointerEvent) => {
      const k = battle.held;
      if (!k) return;
      const [x, y] = at(e);
      if (y > view.height || x < 0 || x > view.width) return;
      if (battle.ghost?.k !== k) { view.scrollTo(0); battle.choose(k); }
      const [w, h] = building(k).size, [fx, fy] = view.toField(x, y);
      battle.moveGhost(fx - w / 2, fy - h / 2);
    };
    const letGo = () => battle.release();
    window.addEventListener('pointermove', carry);
    window.addEventListener('pointerup', letGo);
    window.addEventListener('pointercancel', letGo);
    canvas.addEventListener('pointerdown', down);
    canvas.addEventListener('pointermove', move);
    canvas.addEventListener('pointerup', up);
    canvas.addEventListener('pointercancel', lost);
    canvas.addEventListener('wheel', wheel, { passive: false });

    const key = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLButtonElement && (e.key === 'Enter' || e.key === ' ')) return;
      const builds = CIVS[battle.me.civ].builds;
      const n = Number(e.key);
      // Arrows as seen on the screen.
      const dir = ({ ArrowUp: [0, -1], ArrowDown: [0, 1], ArrowLeft: [-1, 0], ArrowRight: [1, 0] } as Record<string, [number, number]>)[e.key];
      if (dir && battle.ghost) {
        const [a, b] = view.upright ? [-dir[1], dir[0]] : dir;
        battle.moveGhost(battle.ghost.x + a, battle.ghost.y + b);
      } else if (dir) view.scrollTo(view.scroll - dir[1] * 60);
      else if (n >= 1 && n <= builds.length) { view.scrollTo(0); battle.choose(builds[n - 1]); }
      else if (e.key === 'Enter') battle.build();
      else if (e.key === 'Escape') battle.cancel();
      else if (e.key === ' ') battle.setPaused(!battle.paused);
      else return;
      e.preventDefault();
    };
    window.addEventListener('keydown', key);
    const hide = () => { if (document.hidden) battle.setPaused(true); };
    document.addEventListener('visibilitychange', hide);

    let raf = 0, last = performance.now(), placing = false;
    const loop = (now: number) => {
      raf = requestAnimationFrame(loop);
      const t = battle.tick(Math.min(0.1, (now - last) / 1000));
      last = now;
      if (battle.ghost && !placing) view.scrollTo(0);
      placing = battle.ghost !== null;
      if (battle.lookAt !== null) view.lookAt(battle.takeLook());
      view.draw(t, battle.ghost, battle.picked, battle.full && !battle.ghost);
    };
    raf = requestAnimationFrame(loop);
    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      window.removeEventListener('pointermove', carry);
      window.removeEventListener('pointerup', letGo);
      window.removeEventListener('pointercancel', letGo);
      window.removeEventListener('keydown', key);
      document.removeEventListener('visibilitychange', hide);
      canvas.removeEventListener('pointerdown', down);
      canvas.removeEventListener('pointermove', move);
      canvas.removeEventListener('pointerup', up);
      canvas.removeEventListener('pointercancel', lost);
      canvas.removeEventListener('wheel', wheel);
    };
  }, [battle]);

  const { over } = battle.game.state;
  const picked = battle.picked === null ? undefined : battle.find(battle.picked);
  return (
    <div className="cc-field">
      <Status battle={battle} />
      <div className="cc-board" ref={boxRef}>
        <canvas ref={canvasRef} aria-label={tx('战场', 'Battlefield')} />
        {battle.tip && !over && (
          <button type="button" className="cc-tip" onClick={() => battle.closeTip()} aria-label={tx(`提示：${battle.tip} 点击关闭`, `Hint: ${battle.tip} Tap to close`)}>{battle.tip}</button>
        )}
        {battle.alarm !== null && !over && (
          <button type="button" className={`cc-alarm cc-alarm--${battle.alarm}`} onClick={() => battle.showAlarm()}>
            {battle.alarm === 0 ? tx('我的主城被攻击！去看看', 'My city is under attack! Look') : tx('正在攻打敌方主城！去看看', 'We are storming their city! Look')}
          </button>
        )}
        {battle.paused && !over && <Pause battle={battle} onLeave={onLeave} />}
        {over && <Result battle={battle} onLeave={onLeave} onAgain={onAgain} />}
      </div>
      <div className="cc-dock">
        {battle.ghost ? <Placing battle={battle} /> : picked ? <Details battle={battle} b={picked} /> : <Cards battle={battle} />}
      </div>
    </div>
  );
}

const clock = (turn: number) => {
  const s = Math.ceil((RULES.limit - turn) * RULES.secondsPerTurn);
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
};
const num = (v: number) => String(Math.round(v * 10) / 10);

function Status({ battle }: { battle: Battle }) {
  const g = battle.game;
  const side = (s: 0 | 1) => {
    const city = g.sides[s].buildings.find((b) => b.k === 'city');
    const civ = CIVS[g.sides[s].civ];
    return (
      <div className={`cc-side cc-side--${s}`}>
        <span>{civ.name}{s === 0 && tx('（我）', ' (you)')}</span>
        <div className="cc-hp" role="img" aria-label={tx(`${civ.name}主城生命 ${Math.ceil(Math.max(0, city?.hp ?? 0))}`, `${civ.name} city health ${Math.ceil(Math.max(0, city?.hp ?? 0))}`)}>
          <i style={{ width: `${(Math.max(0, city?.hp ?? 0) / building('city').hp) * 100}%`, background: civ.color }} />
          <b>{Math.ceil(Math.max(0, city?.hp ?? 0))}</b>
        </div>
      </div>
    );
  };
  return (
    <div className="cc-status">
      {side(0)}
      <div className="cc-clock">
        <span>{tx('剩', 'Left')} {clock(g.state.turn)}</span>
        <span>{tx('得分', 'Score')} {g.score(0).total}:{g.score(1).total}</span>
      </div>
      {side(1)}
    </div>
  );
}

function Purse({ battle }: { battle: Battle }) {
  const per = battle.game.incomeOf(0) / (RULES.payday * RULES.secondsPerTurn);
  return (
    <div className="cc-purse">
      <span className="cc-gold"><i aria-hidden="true" /> {Math.floor(battle.me.gold)}</span>
      <span>{tx(`每秒 +${num(per)}`, `+${num(per)} per second`)}</span>
      <span className={battle.full ? 'cc-full' : ''}>{tx('兵', 'Troops')} {battle.me.units.length}/{RULES.cap}{battle.full && tx(' 已满', ' full')}</span>
    </div>
  );
}

function Cards({ battle }: { battle: Battle }) {
  const { civ, gold } = battle.me;
  return (
    <>
      <Purse battle={battle} />
      <div className="cc-cards">
        {CIVS[civ].builds.map((k) => {
          const { limit, cost } = building(k), maxed = battle.game.maxed(0, k);
          return (
          <button key={k} type="button" className={`cc-card${!maxed && gold < cost ? ' cc-card--poor' : ''}`} onPointerDown={(e) => { e.currentTarget.releasePointerCapture(e.pointerId); battle.hold(k); }} onClick={() => battle.choose(k)}>
            <Pic k={k} civ={civ} size={34} soldier />
            <span>{building(k).name}</span>
            <span className="cc-card__count">{limit ? `${battle.me.buildings.filter((b) => b.k === k).length}/${limit}` : tx('不限', 'No limit')}</span>
            <b>{maxed ? tx('升级', 'Raise') : cost}</b>
          </button>
          );
        })}
      </div>
    </>
  );
}

/** What a building does at a level, in one line. */
function effect(k: BuildingId, lv: number): string {
  const def = building(k), u = trainable(k);
  if (u) return tx(`每 ${num(trainTime(k, lv) * RULES.secondsPerTurn)} 秒出 1 个${unit(u).name}`, `1 ${unit(u).name} every ${num(trainTime(k, lv) * RULES.secondsPerTurn)} s`);
  if (def.income) return tx(`每秒多收 ${num((def.income * LEVELS.income[lv - 1]) / (RULES.payday * RULES.secondsPerTurn))} 钱`, `+${num((def.income * LEVELS.income[lv - 1]) / (RULES.payday * RULES.secondsPerTurn))} coins per second`);
  const gun = gunOf(k, lv);
  if (gun?.blast) return tx(`射程 ${gun.range}，每 ${num(gun.every * RULES.secondsPerTurn)} 秒撒一把碎石，${gun.blast} 格内都受 ${num(gun.dmg)} 伤害`, `Range ${gun.range}, stones hit all within ${gun.blast} cells every ${num(gun.every * RULES.secondsPerTurn)} s for ${num(gun.dmg)}`);
  if (gun) return tx(`射程 ${gun.range}，每次伤害 ${num(gun.dmg)}`, `Range ${gun.range}, ${num(gun.dmg)} damage a shot`);
  return '';
}

function Placing({ battle }: { battle: Battle }) {
  const g = battle.ghost!;
  const def = building(g.k), u = trainable(g.k);
  const short = Math.ceil(def.cost - battle.me.gold);
  const why = g.ok ? null : battle.game.blocked(0, g.k, g.x, g.y);
  const problem = why === 'taken' ? tx('这里已经有建筑了', 'Something stands here already')
    : why === 'soldiers' ? tx('有兵站在这里，等他走开', 'A soldier stands here, wait a moment')
      : why === 'trapped' ? tx('会把自己人堵死，换个位置', 'This would wall your troops in')
        : null;
  return (
    <div className="cc-panel">
      <Pic k={g.k} civ={battle.me.civ} size={44} soldier />
      <div className="cc-panel__text">
        <strong>{def.name} · {def.size[0]}×{def.size[1]} {tx('格', 'cells')}</strong>
        <span>{effect(g.k, 1)}</span>
        {problem ? <span className="cc-bad">{problem}</span> : u && <span>{unit(u).note}</span>}
      </div>
      <div className="cc-panel__do">
        <Button variant="primary" disabled={!g.ok || short > 0} onClick={() => battle.build()}>{short > 0 ? tx(`还差 ${short}`, `${short} short`) : tx(`建造 ${def.cost}`, `Build ${def.cost}`)}</Button>
        <Button onClick={() => battle.cancel()}>{tx('取消', 'Cancel')}</Button>
      </div>
    </div>
  );
}

function Details({ battle, b }: { battle: Battle; b: Building }) {
  const cost = b.s === 0 ? upgradeCost(b) : null;
  const short = cost === null ? 0 : Math.ceil(cost - battle.me.gold);
  const u = trainable(b.k);
  const more = (list: number[]) => Math.round((list[b.lv] / list[b.lv - 1] - 1) * 100);
  return (
    <div className="cc-panel">
      <Pic k={b.k} civ={battle.game.sides[b.s].civ} size={44} soldier />
      <div className="cc-panel__text">
        <strong>{b.s === 1 && tx('敌方', 'Enemy ')}{building(b.k).name}{tx(` ${b.lv} 级`, ` level ${b.lv}`)} · {Math.ceil(b.hp)}/{b.max}</strong>
        <span>{effect(b.k, b.lv)}</span>
        {cost !== null
          ? <span className="cc-good">{tx('升级：', 'Next: ')}{effect(b.k, b.lv + 1)}{u && tx(`，新兵强 ${more(LEVELS.power)}%`, `, ${more(LEVELS.power)}% stronger`)}</span>
          : u && <span>{unit(u).note}</span>}
      </div>
      <div className="cc-panel__do">
        {cost !== null && <Button variant="primary" disabled={short > 0} onClick={() => battle.upgrade()}>{short > 0 ? tx(`还差 ${short}`, `${short} short`) : tx(`升级 ${cost}`, `Upgrade ${cost}`)}</Button>}
        <Button onClick={() => battle.cancel()}>{tx('关闭', 'Close')}</Button>
      </div>
    </div>
  );
}

function Pause({ battle, onLeave }: { battle: Battle; onLeave: () => void }) {
  const [open, setOpen] = useState(false);
  // Orders can be given while paused, so the board stays visible and usable.
  return (
    <div className={`cc-pause${open ? ' cc-pause--open' : ''}`}>
      <div className="cc-pause__row">
        <strong>{tx('已暂停，可以继续建造', 'Paused, you can still build')}</strong>
        <Button onClick={() => setOpen(!open)} aria-expanded={open}>{open ? tx('收起', 'Less') : tx('更多', 'More')}</Button>
      </div>
      {open && (
        <>
          <Button className="cc-big" onClick={() => battle.setHints(!battle.hints)}>{battle.hints ? tx('关掉提示', 'Turn hints off') : tx('打开提示', 'Turn hints on')}</Button>
          <Button className="cc-big" onClick={onLeave}>{tx('存档并回到首页', 'Save and leave')}</Button>
          <Rules />
        </>
      )}
    </div>
  );
}

function Result({ battle, onLeave, onAgain }: { battle: Battle; onLeave: () => void; onAgain: () => void }) {
  const g = battle.game, { over } = g.state;
  const title = over!.winner === null ? tx('平局', 'Draw') : over!.winner === 0 ? tx('胜利', 'Victory') : tx('战败', 'Defeat');
  const line = over!.reason === 'time' ? tx('时间到，按得分定胜负', 'Time is up: the higher score wins')
    : over!.winner === 0 ? tx(`你攻破了${CIVS[g.sides[1].civ].name}主城`, `You broke the city of ${CIVS[g.sides[1].civ].name}`)
      : over!.winner === 1 ? tx('你的主城被攻破了', 'Your city has fallen') : tx('两座主城同时倒下', 'Both cities fell at once');
  const [a, b] = [g.score(0), g.score(1)];
  const rows: [string, number, number][] = [
    [tx('主城', 'City'), a.city, b.city],
    [tx('击杀', 'Kills'), a.kills, b.kills],
    [tx('拆建筑', 'Razed'), a.razed, b.razed],
    [tx('总分', 'Total'), a.total, b.total],
  ];
  return (
    <div className="cc-over">
      <div className="cc-result">
        <h2>{title}</h2>
        <p>{line}</p>
        <table>
          <thead><tr><th>{tx('得分', 'Points')}</th><th>{CIVS[g.sides[0].civ].name}</th><th>{CIVS[g.sides[1].civ].name}</th></tr></thead>
          <tbody>{rows.map(([n, x, y]) => <tr key={n}><th>{n}</th><td>{x}</td><td>{y}</td></tr>)}</tbody>
        </table>
        <Button variant="primary" className="cc-big" onClick={onAgain}>{tx('再来一局', 'Play again')}</Button>
        <Button className="cc-big" onClick={onLeave}>{tx('换文明或难度', 'Change side or difficulty')}</Button>
      </div>
    </div>
  );
}
