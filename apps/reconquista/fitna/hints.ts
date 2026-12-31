import { tx } from '../../../shared/i18n';
import { ATTACK, FAVOUR, OWN, SIDES, UPGRADE, citiesOf, type Game } from './engine';
import { CITY, SIDE } from './names';

export interface Hint {
  id: string;
  text: (g: Game) => string;
  when: (g: Game) => boolean;
  /** Shown as a picture; the text is then not used. */
  picture?: 'favour' | 'union';
  /** Comes back whenever it applies. */
  again?: boolean;
}

const last = (g: Game) => SIDES.find((id) => citiesOf(g, id).length <= 1);

/** One idea each, shown when its mechanic first comes up and gone with the end of the month. The first match wins. */
export const HINTS: Hint[] = [
  { id: 'favour', text: () => '', picture: 'favour', when: (g) => g.month === 1 },
  {
    id: 'last',
    again: true,
    text: (g) => tx(`${SIDE[last(g)!]}只剩 1 座城！再丢就统一了，快去打另一派。`, `The ${SIDE[last(g)!]} have one city left! If it falls you lose. Attack the other side.`),
    when: (g) => !!last(g),
  },
  {
    id: 'lost',
    again: true,
    text: (g) => tx(`${CITY[g.news!.lost[0]]}丢了，骰子也少一颗。`, `${CITY[g.news!.lost[0]]} is lost, and a die with it.`),
    when: (g) => !!g.news?.lost.length,
  },
  { id: 'union', text: () => '', picture: 'union', when: (g) => g.month === 2 },
  {
    id: 'road',
    text: () => tx('先走完路，才能攻城。多几点就前进几格，输了就被推回来。', 'An army walks the road before it besieges. Win by 3 and it goes 3 steps; lose and it is pushed back.'),
    when: (g) => g.month === 3,
  },
  {
    id: 'siege',
    text: () => tx(`你的城被围了！进度满 ${OWN.need} 就丢，放骰子能把它压回去。`, `Your city is under siege! At ${OWN.need} it falls. Dice of yours push it back.`),
    when: (g) => SIDES.some((id) => g.sides[id].threat >= OWN.need / 3),
  },
  {
    id: 'cooled',
    text: (g) => tx(`你比弱的那派城还多，${SIDE[g.news!.cooled!]}眼红了，每月人情 −1。`, `You have more cities than the weaker side. The ${SIDE[g.news!.cooled!]} are jealous: −1 favour a month.`),
    when: (g) => !!g.news?.cooled,
  },
  {
    id: 'war',
    text: () => tx(`人情低于 ${FAVOUR.war}，他当你是真敌人，会多派骰子来打。`, `Below ${FAVOUR.war} favour he fights you in earnest, with more dice.`),
    when: (g) => SIDES.some((id) => g.sides[id].favour < FAVOUR.war),
  },
  {
    id: 'calm',
    text: () => tx(`人情到 ${FAVOUR.calm}，他不打你了。攒满 ${FAVOUR.most} 送一座城，只送一次！`, `At ${FAVOUR.calm} favour he leaves you alone. At ${FAVOUR.most} he gives you a city, just once!`),
    when: (g) => SIDES.some((id) => g.sides[id].favour >= FAVOUR.calm),
  },
  {
    id: 'attack',
    text: () => tx(`放 ${ATTACK} 颗以上才算进攻，会掉人情；只放 1 颗是防守，不得罪人。`, `${ATTACK} dice or more are an attack and cost favour. A single die only defends.`),
    when: (g) => g.month === 4,
  },
  {
    id: 'gold',
    text: () => tx(`小点数放经济格换金币，${UPGRADE.price} 金就能升级一颗骰子。`, `Low dice earn gold in the economy; ${UPGRADE.price} gold upgrade a die.`),
    when: (g) => g.month >= 5,
  },
];
