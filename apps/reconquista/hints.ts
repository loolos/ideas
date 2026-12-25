import { tx } from '../../shared/i18n';
import { OWN_WALL, canBuy, inSiege, inSlot, outcome, type Game } from './engine';
import { FRONT_IDS, LEVELS } from './levels';

export interface Hint {
  id: string;
  text: string;
  when: (g: Game) => boolean;
}

const placed = (g: Game) => g.dice.filter((d) => d.slot).length;

/** One idea each, shown once, when its mechanic first comes up. The first match wins. */
export const HINTS: Hint[] = [
  {
    id: 'place',
    text: tx('把骰子拖到一条战线。点数压过红骰，战线就往前推。', 'Drag dice to a front. Beat the red dice there and the front moves forward.'),
    when: (g) => g.month === 1 && placed(g) === 0,
  },
  {
    id: 'economy',
    text: tx('留一颗骰子给经济，几点就得几枚金币。', 'Keep one die for the treasury: it pays its number in coins.'),
    when: (g) => placed(g) >= 2 && inSlot(g, 'economy').length === 0,
  },
  {
    id: 'end',
    text: tx('每条战线下面写着结果。满意了，就结束本月。', 'Below each front you see its result. When you are happy, end the month.'),
    when: (g) => g.month === 1 && placed(g) >= 4,
  },
  {
    id: 'damage',
    text: tx(`敌军到了你的城下。伤害条满了就失守，城墙每月挡 ${OWN_WALL} 点。`, `The enemy is at your gates. When the damage bar is full the city falls; its walls stop ${OWN_WALL} a month.`),
    when: (g) => FRONT_IDS.some((id) => outcome(g, id).type === 'damage') && placed(g) >= 2,
  },
  {
    id: 'siege',
    text: tx('开始攻城。压过红骰加城墙，多出的点数存成攻城点，存满破城。', 'A siege. Beat dice plus wall: the surplus is saved up until the city falls.'),
    when: (g) => FRONT_IDS.some((id) => inSiege(g, id)),
  },
  {
    id: 'breach',
    text: tx('有一颗 6！放进攻城战线能打开缺口，城墙 −2，直到围城结束。', 'A 6! Put it into the siege to breach the wall: −2 until the siege ends.'),
    when: (g) => g.dice.some((d) => d.face === 6) && FRONT_IDS.some((id) => inSiege(g, id) && !g.fronts[id].breach),
  },
  {
    id: 'hunger',
    text: tx('围得越久，守军越弱：断粮城墙 −1，断水 −2。', 'The longer the siege, the weaker they get: no food, wall −1; no water, −2.'),
    when: (g) => FRONT_IDS.some((id) => inSiege(g, id) && g.fronts[id].siege > 0),
  },
  {
    id: 'buy',
    text: tx('金币够买一颗新骰子了。买来当场掷出，这个月就能用。', 'You can afford a new die. It is rolled at once and ready to use this month.'),
    when: (g) => canBuy(g),
  },
  {
    id: 'special',
    text: tx('带角标的是战利品骰子。点一下，看它在哪里更强。', 'A die with a badge is a prize. Tap it to see where it is stronger.'),
    when: (g) => g.dice.some((d) => d.kind !== 'plain'),
  },
  {
    id: 'wave',
    text: tx('海峡对岸要来援军了。趁现在推进，或者先攒骰子。', 'Help for the enemy is coming across the Strait. Push now, or save up dice.'),
    when: (g) => LEVELS[g.level].waves.some((w) => w.from - g.month <= 2 && w.from > g.month),
  },
  {
    id: 'prize',
    text: tx('东西两线每丢一城，格拉纳达的城墙就低 1。', 'Every city they lose in the west and east lowers Granada’s wall by 1.'),
    when: (g) => LEVELS[g.level].prize !== null && g.fronts.centre.taken >= 1,
  },
];
