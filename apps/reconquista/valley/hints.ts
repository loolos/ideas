import { tx } from '../../../shared/i18n';
import { AMAYA, AMBUSH, FOES, GARRISON, HILL, WIDTH, RELIEF, ROAD, SOUTH, TOWN, UPGRADE_PRICE, atTown, besieging, canBuy, canUpgrade, groundAt, isStuck, outcome, type Game } from './engine';

export interface Hint {
  id: string;
  text: string;
  when: (g: Game) => boolean;
  /** Shown as a picture; the text is then not used. */
  picture?: boolean;
  /** Comes back whenever it applies. */
  again?: boolean;
}

/** One idea each, shown when its mechanic first comes up and gone with the end of the month. The first match wins. */
export const HINTS: Hint[] = [
  {
    id: 'lesson',
    text: '',
    picture: true,
    when: (g) => g.month === 1,
  },
  {
    id: 'cave',
    text: tx('科瓦东加被围！绿条满了就输，你多几点就掉几点。', 'Covadonga is under siege! A full green bar is the end. Win by 3 and it drops by 3.'),
    when: (g) => (['west', 'south'] as const).some((id) => {
      const o = outcome(g, id);
      return o.type === 'besieged' && o.what === 'cave';
    }),
  },
  {
    id: 'stuck',
    text: tx('久攻不下？退回峡谷设伏，先打掉几颗绿骰，再来攻城。', 'Gijón holds? Fall back and ambush them in the gorge. With fewer green dice, try again.'),
    when: (g) => isStuck(g) && g.foes >= 3,
    again: true,
  },
  {
    id: 'town',
    text: tx(`敌人到了城下，城墙给你 +${TOWN.wall}。绿条满了城就破，你多几点就掉几点。`, `They are at the town. Its wall gives you +${TOWN.wall}. A full green bar and it falls; win by 3 and it drops by 3.`),
    when: atTown,
  },
  {
    id: 'gorge',
    text: tx(`峡谷里各放 1 颗。赢 ${AMBUSH.gorge} 点，他永久少一颗；输 ${AMBUSH.gorge} 点，你也少一颗。`, `In the gorge 1 die fits. Win by ${AMBUSH.gorge} and they lose a die for good; lose by ${AMBUSH.gorge} and you do.`),
    when: (g) => groundAt(g.west) === 'gorge',
  },
  {
    id: 'slope-both',
    text: tx(`山坡各放 2 颗，也能伏击：谁输 ${AMBUSH.slope} 点，谁永久少一颗。别空着。`, `On the slope 2 dice fit. Whoever loses by ${AMBUSH.slope} has a die less for good, so do not leave it empty.`),
    when: (g) => groundAt(g.west) === 'slope',
  },
  {
    id: 'garrison',
    text: tx(`希洪城下你放 ${WIDTH.plain} 颗，守军能放 ${GARRISON} 颗。先在峡谷打掉几颗绿骰。`, `At Gijón you fit ${WIDTH.plain} dice, its garrison ${GARRISON}. Ambush a few in the gorge first.`),
    when: (g) => g.west >= ROAD - 4 && g.foes >= 5,
  },
  {
    id: 'siege',
    text: tx('到希洪了。多出的点数攒满就赢；守军多几点，进度就掉几点。', 'Gijón! The surplus adds up until it falls. Lose by 3 and it drops by 3.'),
    when: (g) => besieging(g, 'west'),
  },
  {
    id: 'amaya-gold',
    text: tx(`拿下阿马亚得 ${AMAYA.gold} 金，敌人不再有援军，南路也不用守了。`, `Amaya brings ${AMAYA.gold} coins. Their new dice stop and the south is safe.`),
    when: (g) => g.townStands && !g.amayaTaken && g.south >= SOUTH - 3,
  },
  {
    id: 'relief-7',
    text: tx(`敌人每 ${RELIEF} 个月多一颗绿骰，最多 ${FOES.most} 颗。勤伏击，别拖太久。`, `The enemy gets a green die every ${RELIEF} months, up to ${FOES.most}. Keep ambushing and do not wait too long.`),
    when: (g) => g.relief !== null && g.relief <= 3,
  },
  {
    id: 'hill',
    text: tx(`花 ${UPGRADE_PRICE} 金升级一颗山地骰，在峡谷和山坡 +${HILL}，伏击就容易了。`, `Spend ${UPGRADE_PRICE} coins on a mountain die: +${HILL} in the gorge and on the slope, so ambushes come easier.`),
    when: (g) => canUpgrade(g) && groundAt(g.west) !== 'plain' && !g.dice.some((d) => d.hill),
  },
  {
    id: 'bond',
    text: tx('金币够了。点“花钱”，可以买新骰子，或升级一颗旧的。', 'You have enough coins. Tap Spend to buy a new die or upgrade an old one.'),
    when: (g) => canUpgrade(g) || canBuy(g),
  },
  {
    id: 'south',
    text: tx('南路拖住就行，不让他逼近利埃瓦纳。好骰子留给西路伏击。', 'In the south just hold them off Liébana. Keep your good dice for the ambush in the west.'),
    when: (g) => g.month > 1 && g.month < 5,
  },
];
