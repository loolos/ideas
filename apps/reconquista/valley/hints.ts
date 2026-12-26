import { tx } from '../../../shared/i18n';
import { AMBUSH, RELIEF, SOUTH, TOWN, atTown, besieging, canBond, canBuy, groundAt, outcome, type Game } from './engine';

export interface Hint {
  id: string;
  text: string;
  when: (g: Game) => boolean;
}

/** One idea each, shown when its mechanic first comes up and gone with the end of the month. The first match wins. */
export const HINTS: Hint[] = [
  {
    id: 'start',
    text: tx('敌多我少。西路先别硬拼，放他进山；南路拖住他。', 'You are few. Let them into the western hills and hold them up in the south.'),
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
    id: 'town',
    text: tx(`敌人到了城下，城墙给你 +${TOWN.wall}。红条满了城就破，赢一次就推开他。`, `They are at the town. Its wall gives you +${TOWN.wall}. A full red bar and it falls; one win drives them off.`),
    when: atTown,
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
    when: (g) => besieging(g, 'west'),
  },
  {
    id: 'amaya',
    text: tx('援军从阿马亚来。拿下它，红骰不再增加，南路也不用守了。', 'Their new dice come from Amaya. Take it and they stop, and the south is safe.'),
    when: (g) => g.townStands && !g.amayaTaken && g.south >= SOUTH - 2,
  },
  {
    id: 'relief',
    text: tx(`打掉的红骰 ${RELIEF} 个月补一颗。趁他人少，冲出去打希洪。`, `A lost red die is replaced in ${RELIEF} months. Break out to Gijón before that.`),
    when: (g) => g.relief !== null,
  },
  {
    id: 'bond',
    text: tx('金币够了。点“花钱”，可以买新骰子，或升级一颗旧的。', 'You have enough coins. Tap Spend to buy a new die or upgrade an old one.'),
    when: (g) => canBond(g) || canBuy(g),
  },
];
