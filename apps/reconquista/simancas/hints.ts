import { tx } from '../../../shared/i18n';
import { ALLIES, CAMP, CITY, FOES, FORT, JOINED, RELIEF, RIVER, besieging, isMassed, most, relief, sends, type Game } from './engine';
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
    text: (g) => tx(`${listed(g.news!.left)}的城被攻破，退出了！打他的绿骰都转去别的战线。`, `${listed(g.news!.left)} lost the city and is out! The green dice there turn on the other lines.`),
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
    text: (g) => tx(`${listed(g.news!.joined)}打赢了，来会师！他每周掷 ${JOINED.rolls} 颗，最大的给你。敌方少 ${FOES.routed} 颗骰子。`, `${listed(g.news!.joined)} won and joins you: every week he rolls ${JOINED.rolls} dice and gives you the best. The enemy loses ${FOES.routed} dice.`),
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
    text: () => tx(`盟友的城被围了！派好骰子去援助，绿条满 ${CITY.need} 他就退出。`, `An ally’s city is under siege! Send him good dice: at ${CITY.need} he is out.`),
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
    id: 'shares',
    text: () => tx('敌人看形势分骰子：哪座堡快丢，就从西曼卡斯抽 1 颗去救，你可以趁机推进。', 'When a fort of his is in danger, the enemy takes a die from Simancas to save it. Your chance to advance!'),
    when: (g) => g.week > 3 && !isMassed(g) && g.enemy.main.length < FOES.fit,
  },
  {
    id: 'sends',
    text: () => tx('↩ 亮了：盟友这周赢得多，有余力，下周派骰子给你。', '↩ is lit: this ally wins by enough to spare you dice next week.'),
    when: (g) => ALLIES.some((id) => g.allies[id].state === 'ally' && sends(g, id) > 0),
  },
  {
    id: 'river',
    text: () => tx(`守在杜罗河边，河水给你 +${RIVER.points}。`, `By the Duero, the river gives you +${RIVER.points}.`),
    when: (g) => g.pos <= RIVER.to,
  },
  {
    id: 'relief',
    text: (g) => tx(`哈里发每 ${RELIEF.every} 周多一颗绿骰，一共最多 ${most(g)} 颗。`, `The caliph gets a green die every ${RELIEF.every} weeks, up to ${most(g)} in all.`),
    when: (g) => (relief(g) ?? 9) <= 3,
  },
];
