import { tx } from '../../../shared/i18n';
import { AMBUSH, BOND, RELIEF, besieging, canBond, canBuy, groundAt, outcome, type Game } from './engine';

export interface Hint {
  id: string;
  text: string;
  when: (g: Game) => boolean;
}

/** One idea each, shown when its mechanic first comes up and gone with the end of the month. The first match wins. */
export const HINTS: Hint[] = [
  {
    id: 'start',
    text: tx('敌多我少。西路先别硬拼，放他进山；南路靠城墙守。', 'You are few. Let them into the western hills; hold the south behind its wall.'),
    when: (g) => g.month === 1,
  },
  {
    id: 'cave',
    text: tx('科瓦东加被围！红条满了就输，赢一次才能解围。', 'Covadonga is under siege! A full red bar is the end. Win once to drive them off.'),
    when: (g) => (['west', 'south'] as const).some((id) => {
      const o = outcome(g, id);
      return o.type === 'besieged' && o.what === 'cave';
    }),
  },
  {
    id: 'gorge',
    text: tx(`敌人进了峡谷，只上得来 1 颗。赢 ${AMBUSH} 点就是伏击，他永久少一颗。`, `In the gorge only 1 die fits. Win by ${AMBUSH} to ambush: they lose a die for good.`),
    when: (g) => groundAt(g.west) === 'gorge',
  },
  {
    id: 'slope',
    text: tx('越往山里路越窄，双方能放的骰子越少，敌人多也没用。', 'The deeper the road, the fewer dice fit. Their numbers do not help here.'),
    when: (g) => groundAt(g.west) === 'slope',
  },
  {
    id: 'siege',
    text: tx('到希洪了。多出的点数攒满就赢，每月花 1 金。', 'Gijón! The surplus adds up until it falls, at 1 coin a month.'),
    when: besieging,
  },
  {
    id: 'relief',
    text: tx(`打掉的红骰 ${RELIEF} 个月补一颗。趁他人少，冲出去打希洪。`, `A lost red die is replaced in ${RELIEF} months. Break out to Gijón before that.`),
    when: (g) => g.relief !== null,
  },
  {
    id: 'bond',
    text: tx(`金币也能升级骰子：和同一处的骰子点数相同时 +${BOND}。`, `Coins also upgrade a die: +${BOND} beside a die with the same number.`),
    when: (g) => canBond(g) || canBuy(g),
  },
  {
    id: 'town',
    text: tx('红条满了城就破。不用每月都守，赢一次就清零。', 'A full red bar and the town falls. One win empties it.'),
    when: (g) => g.townStands && g.town >= 4,
  },
];
