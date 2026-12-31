import { useState } from 'react';
import { tx } from '../../shared/i18n';
import '../../shared/ui/ui.css';
import { CITIES } from './campaign';
import { Conquest } from './Conquest';
import { Cover, Crossing, Eclipse, Mountains, Sails, TwoBanners } from './Cover';
import { citiesTaken, newGame, type Game } from './engine';
import { newGame as newFitna, type Game as FitnaGame } from './fitna/engine';
import { Fitna, FITNA_HINTS, FITNA_SAVE } from './fitna/Fitna';
import { firstSettings, storage } from './save';
import { FOES, HARD, newGame as newSimancas, type Game as SimancasGame } from './simancas/engine';
import { SIMANCAS_HINTS, SIMANCAS_WON, Simancas, simancasSave } from './simancas/Simancas';
import { playSound, unlockSound } from './sounds';
import { newGame as newToledo, type Game as ToledoGame } from './toledo/engine';
import { TOLEDO_HINTS, TOLEDO_SAVE, Toledo } from './toledo/Toledo';
import { DICE, newGame as newValley, type Game as ValleyGame } from './valley/engine';
import { Valley, VALLEY_HINTS, VALLEY_WON, valleySave } from './valley/Valley';
import './reconquista.css';

type Level = 1 | 2 | 3 | 4 | 5;

/** What the first screen says about the saved game of a level. */
function saved(level: Level, hard: boolean): { state: 'new' | 'going' | 'over'; progress?: string } {
  if (level === 5) {
    const g = storage.get<ToledoGame | null>(TOLEDO_SAVE, null);
    if (!g || (g.month === 1 && !g.result)) return { state: 'new' };
    return g.result ? { state: 'over' } : { state: 'going', progress: tx(`第 ${g.month} 月`, `Month ${g.month}`) };
  }
  if (level === 4) {
    const g = storage.get<FitnaGame | null>(FITNA_SAVE, null);
    if (!g || (g.month === 1 && !g.result)) return { state: 'new' };
    return g.result ? { state: 'over' } : { state: 'going', progress: tx(`第 ${g.month} 月`, `Month ${g.month}`) };
  }
  if (level === 3) {
    const g = storage.get<SimancasGame | null>(simancasSave(hard), null);
    if (!g || (g.week === 1 && !g.result)) return { state: 'new' };
    return g.result ? { state: 'over' } : { state: 'going', progress: tx(`第 ${g.week} 周`, `Week ${g.week}`) };
  }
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

/** The hard game of a level opens once the normal one is won. */
const isHardOpen = (level: Level) => {
  if (level === 1 || level >= 4) return false;
  if (level === 3) return storage.get(SIMANCAS_WON, false) || ['simancas-v3', simancasSave(false)].some((key) => storage.get<SimancasGame | null>(key, null)?.result === 'won');
  return storage.get(VALLEY_WON, false) || storage.get<ValleyGame | null>(valleySave(false), null)?.result === 'won';
};
const hardKey = (level: Level) => (level === 3 ? 'simancas-hard' : 'valley-hard');
const isHard = (level: Level) => storage.get(hardKey(level), false) && isHardOpen(level);

/** Puts a new game in the place of the saved one. */
function restart(level: Level, hard: boolean) {
  if (level === 5) {
    storage.set(TOLEDO_SAVE, newToledo());
    storage.set(TOLEDO_HINTS, []);
    return;
  }
  if (level === 4) {
    storage.set(FITNA_SAVE, newFitna());
    storage.set(FITNA_HINTS, []);
    return;
  }
  if (level === 3) {
    storage.set(simancasSave(hard), newSimancas(undefined, hard));
    storage.set(SIMANCAS_HINTS, []);
    return;
  }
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
  const [hard, setHard] = useState(() => isHard(level));
  const [playing, setPlaying] = useState(false);
  const choose = (l: Level) => {
    storage.set('level', l);
    setLevel(l);
    setHard(isHard(l));
  };
  const chooseHard = (h: boolean) => {
    storage.set(hardKey(level), h);
    setHard(h);
  };

  if (playing) {
    const home = () => setPlaying(false);
    const next = (l: Level) => () => {
      choose(l);
      setPlaying(false);
    };
    const toHard = () => {
      if (saved(level, true).state === 'over') restart(level, true);
      chooseHard(true);
    };
    if (level === 5) return <Toledo onHome={home} />;
    if (level === 4) return <Fitna onHome={home} onNext={next(5)} />;
    if (level === 3) return <Simancas key={String(hard)} hard={hard} onHome={home} onNext={next(4)} onHard={toHard} />;
    return level === 2 ? (
      <Valley
        key={String(hard)}
        hard={hard}
        onHome={home}
        onNext={next(3)}
        onHard={toHard}
      />
    ) : (
      <Conquest onHome={home} onNext={next(2)} />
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
      art={level === 5 ? <Sails /> : level === 4 ? <TwoBanners /> : level === 3 ? <Eclipse /> : level === 2 ? <Mountains /> : <Crossing />}
      levels={[
        { id: 1, name: tx('一 · 711\n渡海', '1 · 711\nCrossing') },
        { id: 2, name: tx('二 · 722\n科瓦东加', '2 · 722\nCovadonga') },
        { id: 3, name: tx('三 · 939\n西曼卡斯', '3 · 939\nSimancas') },
        { id: 4, name: tx('四 · 1009\n两虎相争', '4 · 1009\nCivil war') },
        { id: 5, name: tx('五 · 1085\n托莱多', '5 · 1085\nToledo') },
      ]}
      level={level}
      onLevel={(l) => choose(l as Level)}
      modes={
        level === 2 || level === 3
          ? [
              { id: 'normal', name: level === 3 ? tx(`普通 · 敌人 ${FOES.first} 颗`, `Normal · ${FOES.first} enemy dice`) : tx(`普通 · ${DICE.normal} 颗骰子`, `Normal · ${DICE.normal} dice`), on: !hard, onPick: () => chooseHard(false) },
              isHardOpen(level)
                ? { id: 'hard', name: level === 3 ? tx(`困难 · 敌人 ${HARD.first} 颗`, `Hard · ${HARD.first} enemy dice`) : tx(`困难 · ${DICE.hard} 颗骰子`, `Hard · ${DICE.hard} dice`), on: hard, onPick: () => chooseHard(true) }
                : { id: 'hard', name: tx('困难 · 通关后解锁', 'Hard · win to unlock'), on: false },
            ]
          : undefined
      }
      action={{ new: tx('开始', 'Start'), going: tx('继续', 'Continue'), over: tx('再来一局', 'Play again') }[state]}
      progress={progress}
      onGo={() => enter(state === 'over')}
      onRestart={state === 'going' ? () => enter(true) : undefined}
    >
      {level === 5
        ? tx(
            '公元 1079 年，泰法各国向你交贡金，托莱多近在眼前。可你每拿一座城，海峡对岸的黑色大军就更近一步。你是国王阿方索六世。',
            'It is 1079. The taifa kings pay you tribute, and Toledo is within reach. But every city you take brings the black army across the strait closer. You are King Alfonso VI.',
          )
        : level === 4
        ? tx(
            '公元 1009 年，哈里发国裂成两半，科尔多瓦人和柏柏尔人打得不可开交。你是卡斯蒂利亚伯爵桑乔，兵少，但两边都想拉拢你。',
            'It is 1009, and the caliphate has split in two: the people of Córdoba and the Berber army are at each other’s throats. You are Count Sancho of Castile. You have few men, but both sides want them.',
          )
        : level === 3
        ? tx(
            '公元 939 年，哈里发亲率大军北上。莱昂、卡斯蒂利亚、纳瓦拉联手迎敌，各守一方。莱昂由你指挥，盟友要你去维系。',
            'It is 939, and the caliph himself marches north. León, Castile and Navarre stand together, each on its own ground. León is yours to command, and the alliance yours to hold.',
          )
        : level === 2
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
