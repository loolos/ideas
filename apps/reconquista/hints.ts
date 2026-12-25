import { tx } from '../../shared/i18n';
import { canBuy, frontIds, inSiege, inSlot, outcome, type Game } from './engine';

export interface Hint {
  id: string;
  text: string;
  when: (g: Game) => boolean;
}

const placed = (g: Game) => g.dice.filter((d) => d.slot).length;
const besieging = (g: Game) => frontIds(g).some((id) => inSiege(g, id));
const lesson = (g: Game) => g.stage === 'landing';
const winning = (g: Game) => frontIds(g).some((id) => outcome(g, id).type === 'advance' || outcome(g, id).type === 'siege');

/** One idea each, shown when its mechanic first comes up and gone once it has been used. The first match wins. */
export const HINTS: Hint[] = [
  {
    id: 'place',
    text: tx('把骰子拖上去。点数比红骰大，就推进。', 'Drag a die up. Beat the red die to advance.'),
    when: (g) => lesson(g) && placed(g) === 0 && !besieging(g),
  },
  {
    id: 'economy',
    text: tx('点数够了。留一颗给经济，几点就得几金。', 'That is enough. Give one die to the treasury: it pays its number.'),
    when: (g) => lesson(g) && winning(g) && inSlot(g, 'economy').length === 0,
  },
  {
    id: 'end',
    text: tx('摆好了，结束本月。', 'All set. End the month.'),
    when: (g) => lesson(g) && g.month === 1 && winning(g),
  },
  {
    id: 'siege',
    text: tx('到城下了。压过红骰加城墙，多出的点数攒满就破城。', 'At the walls. Beat die plus wall; the surplus adds up until the city falls.'),
    when: (g) => besieging(g) && !canBuy(g),
  },
  {
    id: 'buy',
    text: tx('金币够了，买颗新骰子，当月就能用。', 'You can afford a new die. Use it this month.'),
    when: canBuy,
  },
  {
    id: 'fronts',
    text: tx('现在有三条战线。顾不过来，可以先放一条。', 'Three fronts now. If it is too much, let one wait.'),
    when: (g) => !lesson(g) && g.month === 1,
  },
];
