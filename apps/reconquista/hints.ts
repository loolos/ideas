import { tx } from '../../shared/i18n';
import { FRONT_IDS } from './campaign';
import { canBuy, inSiege, inSlot, type Game } from './engine';

export interface Hint {
  id: string;
  text: string;
  when: (g: Game) => boolean;
}

const placed = (g: Game) => g.dice.filter((d) => d.slot).length;

/** One idea each, shown when its mechanic first comes up and gone after that month. The first match wins. */
export const HINTS: Hint[] = [
  {
    id: 'place',
    text: tx('把骰子拖到战线。点数比红骰大，就推进。', 'Drag dice to a front. Beat the red dice to advance.'),
    when: (g) => placed(g) === 0 && !FRONT_IDS.some((id) => inSiege(g, id)),
  },
  {
    id: 'economy',
    text: tx('留一颗给经济，几点就得几金。', 'Give one die to the treasury: it pays its number.'),
    when: (g) => placed(g) >= 2 && inSlot(g, 'economy').length === 0,
  },
  {
    id: 'siege',
    text: tx('攻城要压过红骰加城墙。多出的点数会攒着，攒满破城。', 'In a siege, beat dice plus wall. The surplus adds up until the city falls.'),
    when: (g) => FRONT_IDS.some((id) => inSiege(g, id)),
  },
  {
    id: 'buy',
    text: tx('金币够了，买颗新骰子，当月就能用。', 'You can afford a new die. Use it this month.'),
    when: canBuy,
  },
];
