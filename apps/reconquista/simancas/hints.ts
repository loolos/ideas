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
    text: (g) => tx(`${listed(g.news!.left)}退出了战争！他面前的敌人转向西曼卡斯，绿骰 +1。`, `${listed(g.news!.left)} left the war! The enemy there turns on Simancas: +1 green die.`),
    when: (g) => !!g.news?.left.length,
  },
  {
    id: 'joined',
    again: true,
    text: (g) => tx(`${listed(g.news!.joined)}打赢了，来会师！每周送你骰子，西曼卡斯多一格。`, `${listed(g.news!.joined)} won and joins you: dice every week and one more square at Simancas.`),
    when: (g) => !!g.news?.joined.length,
  },
  {
    id: 'win-line',
    text: () => tx('西曼卡斯先守住就好。帮盟友打赢，他会带兵来，一起往前推。', 'Just hold Simancas for now. Help an ally win, and he brings his men to push on with you.'),
    when: (g) => g.week === 2 && ALLIES.every((id) => g.allies[id].state === 'ally'),
  },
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
    id: 'favour',
    text: () => tx('你帮过他，他欠你一颗骰子。哪周他自己守得住，下周就还你。', 'You helped him, so he owes you a die. Once his own dice are enough, he sends it the week after.'),
    when: (g) => ALLIES.some((id) => g.allies[id].state === 'ally' && g.allies[id].owes > 0),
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
