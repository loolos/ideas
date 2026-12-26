import { tx } from '../../../shared/i18n';
import { AMBUSH, GARRISON, WIDTH, RELIEF, ROAD, SOUTH, TOWN, atTown, besieging, canBond, canBuy, groundAt, isStuck, outcome, type Game } from './engine';

export interface Hint {
  id: string;
  text: string;
  when: (g: Game) => boolean;
  /** Comes back whenever it applies. */
  again?: boolean;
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
    text: tx('科瓦东加被围！红条满了就输，你多几点就掉几点。', 'Covadonga is under siege! A full red bar is the end. Win by 3 and it drops by 3.'),
    when: (g) => (['west', 'south'] as const).some((id) => {
      const o = outcome(g, id);
      return o.type === 'besieged' && o.what === 'cave';
    }),
  },
  {
    id: 'stuck',
    text: tx('久攻不下？退回峡谷设伏，先打掉几颗红骰，再来攻城。', 'Gijón holds? Fall back and ambush them in the gorge. With fewer red dice, try again.'),
    when: (g) => isStuck(g) && g.foes >= 3,
    again: true,
  },
  {
    id: 'town',
    text: tx(`敌人到了城下，城墙给你 +${TOWN.wall}。红条满了城就破，你多几点就掉几点。`, `They are at the town. Its wall gives you +${TOWN.wall}. A full red bar and it falls; win by 3 and it drops by 3.`),
    when: atTown,
  },
  {
    id: 'gorge',
    text: tx(`峡谷里各放 1 颗。赢 ${AMBUSH} 点，他永久少一颗；输 ${AMBUSH} 点，你也少一颗。`, `In the gorge 1 die fits. Win by ${AMBUSH} and they lose a die for good; lose by ${AMBUSH} and you do.`),
    when: (g) => groundAt(g.west) === 'gorge',
  },
  {
    id: 'slope',
    text: tx('越往山里路越窄，双方能放的骰子越少，敌人多也没用。', 'The deeper the road, the fewer dice fit. Their numbers do not help here.'),
    when: (g) => groundAt(g.west) === 'slope',
  },
  {
    id: 'garrison',
    text: tx(`希洪城下你放 ${WIDTH.plain} 颗，守军能放 ${GARRISON} 颗。先在峡谷打掉几颗红骰。`, `At Gijón you fit ${WIDTH.plain} dice, its garrison ${GARRISON}. Ambush a few in the gorge first.`),
    when: (g) => g.west >= ROAD - 4 && g.foes >= 5,
  },
  {
    id: 'siege',
    text: tx('到希洪了。多出的点数攒满就赢；守军多几点，进度就掉几点。', 'Gijón! The surplus adds up until it falls. Lose by 3 and it drops by 3.'),
    when: (g) => besieging(g, 'west'),
  },
  {
    id: 'amaya',
    text: tx('援军从阿马亚来。拿下它，红骰不再增加，南路也不用守了。', 'Their new dice come from Amaya. Take it and they stop, and the south is safe.'),
    when: (g) => g.townStands && !g.amayaTaken && g.south >= SOUTH - 3,
  },
  {
    id: 'relief',
    text: tx(`红骰少一颗，希洪就好打一点。${RELIEF} 个月后会补一颗，抓紧。`, `With fewer red dice Gijón is easier to take. One is replaced in ${RELIEF} months, so hurry.`),
    when: (g) => g.relief !== null,
  },
  {
    id: 'bond',
    text: tx('金币够了。点“花钱”，可以买新骰子，或升级一颗旧的。', 'You have enough coins. Tap Spend to buy a new die or upgrade an old one.'),
    when: (g) => canBond(g) || canBuy(g),
  },
];
