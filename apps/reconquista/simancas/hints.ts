import { tx } from '../../../shared/i18n';
import { ALLIES, CAMP, CITY, FOES, HEARTS, LOOT, RELIEF, RIVER, besieging, relief, type Game } from './engine';
import { listed } from './names';

export interface Hint {
  id: string;
  text: (g: Game) => string;
  when: (g: Game) => boolean;
  /** Shown as a picture; the text is then not used. */
  picture?: boolean;
  /** Comes back whenever it applies. */
  again?: boolean;
}

/** One idea each, shown when its mechanic first comes up and gone with the end of the week. The first match wins. */
export const HINTS: Hint[] = [
  { id: 'lesson', text: () => '', picture: true, when: (g) => g.week === 1 },
  {
    id: 'left',
    again: true,
    text: (g) => tx(`${listed(g.news!.left)}退出了战争！他面前的敌人转向西曼卡斯，红骰 +1。`, `${listed(g.news!.left)} left the war! The enemy there turns on Simancas: +1 red die.`),
    when: (g) => !!g.news?.left.length,
  },
  {
    id: 'joined',
    again: true,
    text: (g) => tx(`${listed(g.news!.joined)}打赢了，来会师！每周送你骰子，西曼卡斯多一格。`, `${listed(g.news!.joined)} won and joins you: dice every week and one more square at Simancas.`),
    when: (g) => !!g.news?.joined.length,
  },
  {
    id: 'city',
    text: () => tx(`西曼卡斯被围！红条满 ${CITY.need} 就输，你多几点就掉几点。`, `Simancas is under siege! At ${CITY.need} you lose. Win by 3 and the red bar drops by 3.`),
    when: (g) => g.pos === 0,
  },
  {
    id: 'ally-city',
    text: () => tx('盟友的城被围了！派一颗骰子去援助，不然他每周少一颗心。', 'An ally’s city is under siege! Send a die to help, or he loses a heart every week.'),
    when: (g) => ALLIES.some((id) => g.allies[id].state === 'ally' && g.allies[id].pos === 0),
  },
  {
    id: 'hearts',
    text: () => tx(`满 ${HEARTS.most} 颗心，这个盟友每周都多送你一颗骰子。`, `With ${HEARTS.most} hearts this ally sends you a die every week.`),
    when: (g) => ALLIES.some((id) => g.allies[id].state !== 'gone' && g.allies[id].hearts === HEARTS.most),
  },
  {
    id: 'camp',
    text: () => tx(`到大营了！多出的点数攒满 ${CAMP.need} 就赢，少几点就掉几点。`, `The caliph’s camp! Your surplus adds up to ${CAMP.need} to win. Lose by 3 and it drops by 3.`),
    when: besieging,
  },
  {
    id: 'loot',
    text: () => tx('前面有辎重。打到那里，可以平分给盟友，也可以独吞。', 'Baggage ahead. Once you reach it you can share it with your allies or keep it.'),
    when: (g) => g.loot === 0 && g.pos >= LOOT[0] - 3,
  },
  {
    id: 'envoy',
    text: () => tx('小点数别浪费：派去出使，下周换来盟友的一颗新骰子。', 'Do not waste low dice: send one as an envoy and the ally lends you a fresh die next week.'),
    when: (g) => g.week >= 2 && g.dice.some((d) => !d.from && d.face <= 2) && ALLIES.some((id) => g.allies[id].state === 'ally'),
  },
  {
    id: 'win-line',
    text: () => tx('先帮盟友打赢他的战线，他就会带兵来会师。', 'Help an ally win his line first, and he will join you.'),
    when: (g) => g.week >= 3 && ALLIES.every((id) => g.allies[id].state === 'ally'),
  },
  {
    id: 'river',
    text: () => tx(`退到杜罗河边，河水给你 +${RIVER.points}。`, `Back at the Duero, the river gives you +${RIVER.points}.`),
    when: (g) => g.pos <= RIVER.to,
  },
  {
    id: 'relief',
    text: () => tx(`哈里发每 ${RELIEF.every} 周多一颗红骰，最多 ${FOES.most} 颗。`, `The caliph gets a red die every ${RELIEF.every} weeks, up to ${FOES.most}.`),
    when: (g) => (relief(g) ?? 9) <= 3,
  },
];
