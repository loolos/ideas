import { tx } from '../../../shared/i18n';
import { BUFFERS, CITIES, COUNTDOWN, HOLD, STAND, UPGRADE, atWalls, before, outcome, owns, type Game } from './engine';
import { CITY } from './names';

export interface Hint {
  id: string;
  text: (g: Game) => string;
  when: (g: Game) => boolean;
  /** Shown as a picture; the text is then not used. */
  picture?: 'countdown' | 'routes';
  /** Comes back whenever it applies. */
  again?: boolean;
}

const left = (g: Game) => COUNTDOWN.full - g.countdown;

/** One idea each, shown when its mechanic first comes up and gone with the end of the month. The first match wins. */
export const HINTS: Hint[] = [
  { id: 'countdown', text: () => '', picture: 'countdown', when: (g) => g.month === 1 },
  { id: 'routes', text: () => '', picture: 'routes', when: (g) => g.phase === 'host' && g.held === 0 },
  {
    id: 'lost',
    again: true,
    text: (g) => tx(`${CITY[g.news!.lost[0]]}丢了，少一颗骰子。大军正往托莱多去！`, `${CITY[g.news!.lost[0]]} is lost, and a die with it. They march on Toledo!`),
    when: (g) => !!g.news?.lost.length,
  },
  {
    id: 'late',
    again: true,
    text: (g) => tx(`大军最多 ${left(g)} 个月就到！还没拿下托莱多就输了。`, `They land within ${left(g)} months! Without Toledo you lose.`),
    when: (g) => g.phase === 'taifas' && !owns(g, 'toledo') && left(g) <= 10,
  },
  {
    id: 'tribute',
    text: () => tx('你不打的泰法，每月交贡金。打谁，谁就不交。', 'Every taifa you leave alone pays tribute. Attack one and it stops.'),
    when: (g) => g.month === 2,
  },
  {
    id: 'road',
    text: () => tx('先走完路才能攻城。你多几点，就前进几格。', 'March to the city first: win by 3 and you go 3 steps. Then besiege it.'),
    when: (g) => g.month === 3,
  },
  {
    id: 'storm',
    text: () => tx('到城下了！点数要高过城墙，多出的攒成攻城进度。', 'At the walls! Points beyond the wall add up until the city falls.'),
    when: (g) => g.phase === 'taifas' && CITIES.some((c) => !owns(g, c) && atWalls(g, c)),
  },
  {
    id: 'slip',
    text: () => tx('围城别停：点数低于他加城墙，差几点进度就退几点。', 'Keep the siege up: fall short of his dice and wall by 3 and it drops by 3.'),
    when: (g) => CITIES.some((c) => outcome(g, c).type === 'slip'),
  },
  {
    id: 'taken',
    text: () => tx(`城越多骰子越多，但每拿一座，大军近 ${COUNTDOWN.city} 格。想好再打。`, `Each city gives a die but brings the army ${COUNTDOWN.city} closer. Think first.`),
    when: (g) => g.phase === 'taifas' && g.owned.length > 0,
  },
  {
    id: 'guard',
    text: () => tx(`大军近了！该给骰子加守城，每级 +${UPGRADE.adds}，最多 ${UPGRADE.most.guard} 级。`, `They are close! Upgrade dice for defence: +${UPGRADE.adds} a level, up to ${UPGRADE.most.guard}.`),
    when: (g) => g.phase === 'taifas' && left(g) <= 12,
  },
  {
    id: 'siege',
    text: () => tx(`托莱多被围！进度满 ${HOLD.toledo.need} 就丢，守满 ${STAND} 个月就赢。`, `Toledo is besieged! At ${HOLD.toledo.need} it falls. Hold for ${STAND} months.`),
    when: (g) => before(g, 'toledo').length > 0,
  },
  {
    id: 'buffer',
    text: () => tx('挡在路上的城能拖住一路大军，丢了也不算输。', 'A city on a route holds one army up. Losing it does not lose the game.'),
    when: (g) => g.phase === 'host' && BUFFERS.some((c) => owns(g, c)),
  },
  {
    id: 'gold',
    text: () => tx(`点数放经济格换金币。${UPGRADE.price} 金升级一颗骰子。`, `A die in the economy earns gold; ${UPGRADE.price} gold upgrade a die.`),
    when: (g) => g.phase === 'taifas' && g.month >= 4,
  },
];
