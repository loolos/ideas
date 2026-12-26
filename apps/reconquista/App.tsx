import { useState } from 'react';
import { tx } from '../../shared/i18n';
import '../../shared/ui/ui.css';
import { CITIES } from './campaign';
import { Conquest } from './Conquest';
import { Cover, Crossing, Mountains } from './Cover';
import { citiesTaken, newGame, type Game } from './engine';
import { firstSettings, storage } from './save';
import { playSound, unlockSound } from './sounds';
import { DICE, newGame as newValley, type Game as ValleyGame } from './valley/engine';
import { Valley, VALLEY_HINTS, VALLEY_WON, valleySave } from './valley/Valley';
import './reconquista.css';

type Level = 1 | 2;

/** What the first screen says about the saved game of a level. */
function saved(level: Level, hard: boolean): { state: 'new' | 'going' | 'over'; progress?: string } {
  if (level === 2) {
    const g = storage.get<ValleyGame | null>(valleySave(hard), null);
    if (!g || (g.month === 1 && !g.result)) return { state: 'new' };
    return g.result ? { state: 'over' } : { state: 'going', progress: tx(`第 ${g.month} 月`, `Month ${g.month}`) };
  }
  const g = storage.get<Game | null>('game-v5', null) ?? storage.get<Game | null>('game-v4', null);
  if (!g || (g.stage === 'landing' && g.month === 1)) return { state: 'new' };
  if (g.result) return { state: 'over' };
  if (g.stage === 'landing') return { state: 'going' };
  const total = CITIES[g.stage].length;
  return { state: 'going', progress: tx(`第 ${g.month} 月，拿下 ${citiesTaken(g)}/${total} 城`, `Month ${g.month}, ${citiesTaken(g)} of ${total} cities taken`) };
}

/** The hard game opens once the normal one is won. */
const isHardOpen = () => storage.get(VALLEY_WON, false) || storage.get<ValleyGame | null>(valleySave(false), null)?.result === 'won';

/** Puts a new game in the place of the saved one. */
function restart(level: Level, hard: boolean) {
  if (level === 2) {
    storage.set(valleySave(hard), newValley(hard));
    storage.set(VALLEY_HINTS, []);
    return;
  }
  const g = storage.get<Game | null>('game-v5', null);
  // After the lesson a new game starts with the choice of a front.
  const stage = g && g.stage === 'conquest' ? 'conquest' : 'landing';
  if (stage === 'landing') storage.set('hints-v4', []);
  storage.set('game-v5', newGame(stage));
}

export function App() {
  const [level, setLevel] = useState<Level>(() => storage.get<Level>('level', 1));
  const [hard, setHard] = useState(() => storage.get('valley-hard', false) && isHardOpen());
  const [playing, setPlaying] = useState(false);
  const choose = (l: Level) => {
    storage.set('level', l);
    setLevel(l);
  };
  const chooseHard = (h: boolean) => {
    storage.set('valley-hard', h);
    setHard(h);
  };

  if (playing) {
    const home = () => setPlaying(false);
    return level === 2 ? (
      <Valley
        key={String(hard)}
        hard={hard}
        onHome={home}
        onHard={() => {
          if (saved(2, true).state === 'over') restart(2, true);
          chooseHard(true);
        }}
      />
    ) : (
      <Conquest
        onHome={home}
        onNext={() => {
          choose(2);
          setPlaying(false);
        }}
      />
    );
  }

  const { state, progress } = saved(level, hard);
  const enter = (again: boolean) => {
    if (again) restart(level, hard);
    if (storage.get('settings', firstSettings).sound) {
      unlockSound();
      playSound('roll');
    }
    setPlaying(true);
  };
  return (
    <Cover
      key={`${level}-${hard}`}
      art={level === 2 ? <Mountains /> : <Crossing />}
      levels={[
        { id: 1, name: tx('一 · 711 渡海', '1 · 711 Crossing') },
        { id: 2, name: tx('二 · 722 科瓦东加', '2 · 722 Covadonga') },
      ]}
      level={level}
      onLevel={(l) => choose(l as Level)}
      modes={
        level === 2
          ? [
              { id: 'normal', name: tx(`普通 · ${DICE.normal} 颗骰子`, `Normal · ${DICE.normal} dice`), on: !hard, onPick: () => chooseHard(false) },
              isHardOpen()
                ? { id: 'hard', name: tx(`困难 · ${DICE.hard} 颗骰子`, `Hard · ${DICE.hard} dice`), on: hard, onPick: () => chooseHard(true) }
                : { id: 'hard', name: tx('困难 · 通关后解锁', 'Hard · win to unlock'), on: false },
            ]
          : undefined
      }
      action={{ new: tx('开始', 'Start'), going: tx('继续', 'Continue'), over: tx('再来一局', 'Play again') }[state]}
      progress={progress}
      onGo={() => enter(state === 'over')}
      onRestart={state === 'going' ? () => enter(true) : undefined}
    >
      {level === 2
        ? tx(
            '公元 722 年，北方山里还有人不肯低头。佩拉约退守科瓦东加，兵少，却熟悉每一道山谷。这支义军，由你指挥。',
            'It is 722, and in the northern mountains some still refuse to submit. Pelayo holds Covadonga with few men who know every valley. They are yours to command.',
          )
        : tx(
            '公元 711 年，西哥特王国为王位内斗。塔里克率军从休达渡海，登上伊比利亚半岛。这支军队，由你指挥。',
            'In 711 the Visigoths are fighting over their throne. Tariq’s army sails from Ceuta to the Iberian Peninsula. It is yours to command.',
          )}
    </Cover>
  );
}
