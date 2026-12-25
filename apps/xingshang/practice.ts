import { tx } from '../../shared/i18n';
import type { GoodId, PersonId, Situation } from './data';

/**
 * Two short trips before level 1 proper, walked with the old master.
 * They are trips -1 and 0, so every rule tied to a trip number starts counting at 1 as before.
 */
export interface Practice extends Situation {
  /** City index the caravan turns back at. */
  dest: number;
  /** Set by the master, nothing to pick. */
  team: PersonId[];
  goods: GoodId[];
  /** Prices at the turning point, as a share of what the good sells for at the far end of the whole road. */
  sellAt: number;
  buyAt: number;
  /** Event cards by leg (1..6), always the same: only what tells the story or shows a rule. */
  out: Record<number, string[]>;
  back: Record<number, string[]>;
  /** Shared 阅历 for the round trip. */
  pool: number;
}

export const FIRST_PRACTICE = -1;
/** The master's money, not yours. */
export const PRACTICE_MONEY = 500;
/** At most this many loads of each good. */
export const PRACTICE_STOCK = 4;
/** All that a mishap costs on these trips. */
export const PRACTICE_LOSS = { money: 20 };
/** Your share of the profit when the master hands over the shop. */
export const PRACTICE_SHARE = 0.05;

export const PRACTICES: Practice[] = [
  {
    years: tx('开元中', 'Mid-Kaiyuan'),
    title: tx('跟师傅走一趟沙州', 'With your master to Shazhou'),
    text: tx('你是老萨宝史伏延的徒弟，头一回出远门。本钱是师傅的，你来买卖：长安进货，到沙州卖掉，再带西货回来。这一趟没有坏事，看看沿途风土就好。', 'You are an apprentice of the old sabao Shi Fuyan, on your first long journey. The capital is his and the trading is yours: buy in Chang’an, sell in Shazhou, bring western goods back. Nothing bad happens this trip, so enjoy the road.'),
    history: tx('沙州（敦煌）城东有粟特人聚居的从化乡，是商队西去的一大站。', 'Sogdians lived together in Conghua township, east of Shazhou (Dunhuang), a major stop for caravans going west.'),
    weight: {},
    expect: [],
    dest: 2,
    team: [],
    goods: ['juan', 'she', 'jiao', 'boli'],
    sellAt: 0.65,
    buyAt: 0.65,
    out: { 1: ['l-kaiyuan'], 2: ['l-ancheng'] },
    back: {},
    pool: 0,
  },
  {
    years: tx('开元中', 'Mid-Kaiyuan'),
    title: tx('再走远些，到西州', 'Farther on, to Xizhou'),
    text: tx('师傅挑了三个人同行，看他们路上怎么挡灾。没人会治病，师傅让你带点麝香。', 'Your master picked three companions; watch how they block trouble. No one can treat disease, so he has you carry some musk.'),
    history: tx('西州（今吐鲁番）唐时设有市令管市场，出土文书里记着各种货物的上中下三等价。', 'Tang Xizhou (now Turfan) had a market office. Documents found there list high, middle and low prices for all kinds of goods.'),
    weight: {},
    expect: ['official', 'disease', 'bandit'],
    dest: 3,
    team: ['guard', 'interp', 'camel'],
    goods: ['juan', 'she', 'jin', 'jiao', 'boli', 'yin'],
    sellAt: 0.72,
    buyAt: 0.62,
    // Nobody in this team blocks sickness: that card shows what goods are good for.
    out: { 1: ['guosuo'], 2: ['douchuang'], 3: ['mazei'] },
    back: { 3: ['milu'], 1: ['l-weicheng'] },
    pool: 2,
  },
];

/** The practice trip with this number, if it is one. */
export const practiceOf = (trip: number): Practice | undefined => (trip < 1 ? PRACTICES[trip - FIRST_PRACTICE] : undefined);
/** What a good can be spent on is only written on it once the second practice trip has shown it on the road. */
export const goodsUseKnown = (g: { trip: number; dir: 'out' | 'back' }) => g.trip > 0 || (g.trip === 0 && g.dir === 'back');
export const tripName = (trip: number) => (trip < 1 ? tx(`学艺第 ${trip - FIRST_PRACTICE + 1} 趟`, `Apprentice trip ${trip - FIRST_PRACTICE + 1}`) : tx(`第 ${trip} 趟`, `Trip ${trip}`));
