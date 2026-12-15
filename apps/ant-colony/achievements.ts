import type { Sim, Stats } from './sim';

export interface Achievement {
  id: string;
  icon: string;
  name: [string, string];
  desc: [string, string];
  /** Easter eggs stay hidden as "???" until found. */
  hidden?: boolean;
  test: (sim: Sim, s: Stats) => boolean;
}

const f = (name: string) => (sim: Sim) => (sim.flags[name] ?? 0) > 0;

/** Names and descriptions are [English, Chinese]. */
export const ACHIEVEMENTS: Achievement[] = [
  { id: 'firstWorker', icon: '👑', name: ['A new kingdom', '新的王国'], desc: ['The first worker hatches.', '第一只工蚁羽化。'], test: (sim) => sim.firstWorker },
  { id: 'w10', icon: '🐜', name: ['Ten workers', '十只工蚁'], desc: ['Reach 10 workers.', '工蚁达到 10 只。'], test: (_, s) => s.workers >= 10 },
  { id: 'w50', icon: '🐜', name: ['Fifty workers', '五十只工蚁'], desc: ['Reach 50 workers.', '工蚁达到 50 只。'], test: (_, s) => s.workers >= 50 },
  { id: 'w100', icon: '🏙️', name: ['City of a hundred', '百蚁之城'], desc: ['Reach 100 workers.', '工蚁达到 100 只。'], test: (_, s) => s.workers >= 100 },
  { id: 'rooms6', icon: '🏛️', name: ['Underground palace', '地下宫殿'], desc: ['Six finished chambers.', '挖好 6 个房间。'], test: (_, s) => s.rooms >= 6 },
  { id: 'deep', icon: '⛏️', name: ['Deep down', '深入地心'], desc: ['Dig close to the bottom.', '挖到接近底部的地方。'], test: f('deep') },
  { id: 'moundMax', icon: '⛰️', name: ['Mound builder', '堆山专家'], desc: ['The dirt mound reaches full height.', '洞口外的土丘堆到最高。'], test: f('moundMax') },
  { id: 'day10', icon: '📅', name: ['Ten days', '坚持十天'], desc: ['The colony reaches day 10.', '蚁群活到第 10 天。'], test: (_, s) => s.day >= 10 },
  { id: 'day30', icon: '🗓️', name: ['A month underground', '地下一个月'], desc: ['The colony reaches day 30.', '蚁群活到第 30 天。'], test: (_, s) => s.day >= 30 },
  {
    id: 'gourmet',
    icon: '🍽️',
    name: ['Gourmet', '美食家'],
    desc: ['Crumbs, sugar and an insect all end up in the pantry.', '面包屑、方糖、小虫都被搬进过粮仓。'],
    test: (sim) => [1, 2, 3].every((k) => (sim.flags[`stored${k}`] ?? 0) > 0),
  },
  { id: 'rainEnd', icon: '🌧️', name: ['Weathered the storm', '熬过暴雨'], desc: ['Live through a rainstorm.', '挺过一场雨。'], test: f('rainEnd') },
  { id: 'plug', icon: '🚪', name: ['Floodgate', '防洪闸门'], desc: ['An ant plugs the entrance during rain.', '下雨时有蚂蚁用土堵住洞口。'], test: f('plug') },
  { id: 'rescue', icon: '🛟', name: ['Rescue team', '抢救育婴室'], desc: ['Nurses carry brood out of the water.', '护理蚁把泡水的卵或幼虫救出来。'], test: f('rescue') },
  { id: 'rebuilt', icon: '🧱', name: ['Rebuilt', '灾后重建'], desc: ['Workers dig a caved-in entrance open again.', '被踩塌的洞口被工蚁重新挖开。'], test: f('rebuilt') },
  { id: 'spiderKill', icon: '⚔️', name: ['Strength in numbers', '以多胜少'], desc: ['Workers gang up and defeat a spider.', '工蚁围攻打败了蜘蛛。'], test: f('spiderKill') },
  { id: 'trophy', icon: '🏆', name: ['Spoils of war', '战利品'], desc: ['A piece of spider goes into the pantry.', '把蜘蛛搬进粮仓。'], test: f('stored4') },
  // Easter eggs
  { id: 'shades', icon: '😎', hidden: true, name: ['Cool sun', '酷太阳'], desc: ['Tap the sun five times.', '连点太阳五下。'], test: f('shades') },
  { id: 'crown', icon: '👸', hidden: true, name: ['Long live the queen', '陛下万岁'], desc: ['Tap the queen seven times.', '点蚁后七下，她戴上了王冠。'], test: f('crown') },
  { id: 'sugarParty', icon: '🎉', hidden: true, name: ['Sugar party', '糖分派对'], desc: ['Drop five sugar cubes in a row; everyone runs faster.', '连着投五块方糖，全体蚂蚁跑得更快。'], test: f('sugarParty') },
  { id: 'rainbow', icon: '🌈', hidden: true, name: ['After the rain', '雨后彩虹'], desc: ['A rain ends in daylight.', '白天雨停，天上出现彩虹。'], test: f('rainbow') },
  { id: 'stompSpider', icon: '🦶', hidden: true, name: ['One step', '一脚定乾坤'], desc: ['Stomp the spider.', '一脚踩扁蜘蛛。'], test: f('stompSpider') },
  { id: 'washSpider', icon: '💦', hidden: true, name: ['Washed out', '落汤蜘蛛'], desc: ['Rain washes a spider away.', '一场雨把蜘蛛冲走了。'], test: f('washSpider') },
  { id: 'midnight', icon: '🌙', hidden: true, name: ['Midnight snack', '夜宵'], desc: ['Drop food at night.', '半夜投放食物。'], test: f('midnight') },
  { id: 'answer42', icon: '🌌', hidden: true, name: ['Life, the universe and everything', '生命、宇宙以及一切'], desc: ['Have exactly 42 workers.', '工蚁正好 42 只。'], test: f('answer42') },
  { id: 'collapse', icon: '💥', hidden: true, name: ['Oops', '闯祸了'], desc: ['Stomp on the entrance and cave it in.', '一脚踩塌了洞口。'], test: f('collapse') },
];
