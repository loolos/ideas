import { tx } from '../../shared/i18n';
import type { FrontId } from './campaign';
import { MONTHS, canBuy, canOpen, canPlace, frontIds, hasRoom, inSiege, inSlot, outcome, type Game, type SlotId } from './engine';

export interface Hint {
  id: string;
  text: string;
  when: (g: Game) => boolean;
  /** Shown as a hand that carries a die to this place. The text is then only read out, not seen. */
  demo?: (g: Game) => SlotId | undefined;
}

const spare = (g: Game) => inSlot(g, null).length > 0;
/** The first front with an empty square. */
const openSquare = (g: Game): FrontId | undefined => g.open.find((id) => hasRoom(g, id));
const besieging = (g: Game) => frontIds(g).some((id) => inSiege(g, id));
const lesson = (g: Game) => g.stage === 'landing';
const winning = (g: Game) => frontIds(g).some((id) => outcome(g, id).type === 'advance' || outcome(g, id).type === 'siege');

/** One idea each, shown when its mechanic first comes up and gone once it has been used. The first match wins. */
export const HINTS: Hint[] = [
  {
    id: 'choose',
    text: tx(`${MONTHS} 个月拿下六座城。选一条战线，图标是破城奖励。`, `Take six cities in ${MONTHS} months. Choose a front; the icons are the prizes.`),
    when: (g) => g.open.length === 0,
  },
  {
    id: 'place',
    text: tx('把骰子拖进格子。比红骰多几点，就推进几步。', 'Drag a die to a square. Beat red by 3 to go 3 steps.'),
    when: (g) => spare(g) && !winning(g) && openSquare(g) !== undefined,
    demo: openSquare,
  },
  {
    id: 'economy',
    text: tx('点数够了。留一颗放金币旁，几点得几金。', 'That is enough. Put one die beside your coins: it pays its number.'),
    when: (g) => spare(g) && winning(g) && inSlot(g, 'economy').length === 0,
    demo: () => 'economy',
  },
  {
    id: 'end',
    text: tx('摆好了，结束本月。', 'All set. End the month.'),
    when: (g) => lesson(g) && g.month === 1 && winning(g),
  },
  {
    id: 'guard',
    text: tx('刚拿下的城会被反攻，攒满就丢。你多几点，红条就掉几点。', 'The enemy can win back a city you just took. Win by 3 and its bar drops by 3.'),
    when: (g) => frontIds(g).some((id) => outcome(g, id).type === 'besieged'),
  },
  {
    id: 'siege',
    text: tx('压过红骰加城墙，多的点数攒满就破城。', 'At the walls. Beat die plus wall; the surplus adds up until the city falls.'),
    when: (g) => besieging(g) && !canBuy(g),
  },
  {
    id: 'supply',
    text: tx('攻城每月花 1 金。没钱就缺乏后勤，进度清零。', 'A siege costs 1 coin a month. Unpaid, its progress is lost.'),
    when: besieging,
  },
  {
    id: 'buy',
    text: tx('金币够了，买颗新骰子，当月就能用。', 'You can afford a new die. Use it this month.'),
    when: canBuy,
  },
  {
    id: 'full',
    text: tx('格子满了。把骰子拖到另一颗上，可以交换。', 'All squares are full. Drop a die on another to swap them.'),
    when: (g) => inSlot(g, null).length > 0 && !canPlace(g),
  },
  {
    id: 'more',
    text: tx('金币也能开辟新战线，但敌人会多一颗骰子。', 'Coins can open a new front, but the enemy gets one more die.'),
    when: (g) => g.open.length > 0 && frontIds(g).some((id) => canOpen(g, id)),
  },
];
