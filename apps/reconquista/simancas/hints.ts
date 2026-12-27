import { tx } from '../../../shared/i18n';
import { ALLIES, CAMP, CITY, ESCAPED, FOES, FORT, JOINED, RELIEF, RIVER, besieging, isMassed, relief, sends, type Game } from './engine';
import { listed } from './names';

export interface Hint {
  id: string;
  text: (g: Game) => string;
  when: (g: Game) => boolean;
  /** Shown as a picture; the text is then not used. */
  picture?: 'help' | 'join' | 'gold';
  /** Comes back whenever it applies. */
  again?: boolean;
}

/** One idea each, shown when its mechanic first comes up and gone with the end of the week. The first match wins. */
export const HINTS: Hint[] = [
  { id: 'lesson', text: () => '', picture: 'help', when: (g) => g.week === 1 },
  {
    id: 'left',
    again: true,
    text: (g) => tx(`${listed(g.news!.left)}退出了战争！他面前的敌人转向西曼卡斯，绿骰 +${FOES.turned}。`, `${listed(g.news!.left)} left the war! The enemy there turns on Simancas: +${FOES.turned} green dice.`),
    when: (g) => !!g.news?.left.length,
  },
  {
    id: 'massed',
    text: () => tx(`两座敌堡都攻下了！敌人主力压上，正面最多 ${FOES.massed} 颗，但增援不再来。`, `Both forts have fallen! The enemy’s main army brings up to ${FOES.massed} dice to the front, but no more will come.`),
    when: (g) => !!g.news?.joined.length && isMassed(g),
  },
  {
    id: 'joined',
    again: true,
    text: (g) => tx(`${listed(g.news!.joined)}打赢了，来会师！他每周掷 ${JOINED.rolls} 颗，最大的给你。逃走的 ${ESCAPED} 颗绿骰去了西曼卡斯。`, `${listed(g.news!.joined)} won and joins you: every week he rolls ${JOINED.rolls} dice and gives you the best. ${ESCAPED} green die fled to Simancas.`),
    when: (g) => !!g.news?.joined.length,
  },
  {
    id: 'win-line',
    text: () => '',
    picture: 'join',
    when: (g) => g.week === 2 && ALLIES.every((id) => g.allies[id].state === 'ally'),
  },
  { id: 'gold', text: () => '', picture: 'gold', when: (g) => g.week === 3 },
  {
    id: 'city',
    text: () => tx(`西曼卡斯被围！绿条满 ${CITY.need} 就输，你多几点就掉几点。`, `Simancas is under siege! At ${CITY.need} you lose. Win by 3 and the green bar drops by 3.`),
    when: (g) => g.pos === 0,
  },
  {
    id: 'ally-city',
    text: () => tx('盟友的城被围了！派一颗骰子去援助，不然他每周少一颗心。', 'An ally’s city is under siege! Send a die to help, or he loses a heart every week.'),
    when: (g) => ALLIES.some((id) => g.allies[id].state === 'ally' && g.allies[id].pos === 0),
  },
  {
    id: 'fort',
    text: () => tx(`盟友打到敌堡了！多出的点数攒满 ${FORT.need}，他就来会师。`, `An ally is at the enemy’s fort! Once his surplus adds up to ${FORT.need}, he joins you.`),
    when: (g) => ALLIES.some((id) => g.allies[id].state === 'ally' && besieging(g, id)),
  },
  {
    id: 'camp',
    text: () => tx(`到大营了！多出的点数攒满 ${CAMP.need} 就赢，少几点就掉几点。`, `The caliph’s camp! Your surplus adds up to ${CAMP.need} to win. Lose by 3 and it drops by 3.`),
    when: (g) => besieging(g),
  },
  {
    id: 'sends',
    text: () => tx('↩ 亮了：盟友信任你，自己也守得住，下周派骰子给你。', '↩ is lit: this ally trusts you and can manage, so he sends you dice next week.'),
    when: (g) => ALLIES.some((id) => g.allies[id].state === 'ally' && sends(g, id) > 0),
  },
  {
    id: 'river',
    text: () => tx(`守在杜罗河边，河水给你 +${RIVER.points}。`, `By the Duero, the river gives you +${RIVER.points}.`),
    when: (g) => g.pos <= RIVER.to,
  },
  {
    id: 'relief',
    text: () => tx(`哈里发每 ${RELIEF.every} 周多一颗绿骰，最多 ${FOES.most} 颗。`, `The caliph gets a green die every ${RELIEF.every} weeks, up to ${FOES.most}.`),
    when: (g) => (relief(g) ?? 9) <= 3,
  },
];
