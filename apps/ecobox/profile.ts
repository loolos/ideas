import { Mode, type Agent } from './sim';
import { ANIMALS, NAME, SEASON_TICKS, type Sp } from './species';

const FIRST = ['小', '阿', '大', '老', '花', '白', '灰', '金', '豆', '米'];
const LAST: Record<Sp, string[]> = {
  rabbit: ['团', '绒', '跳', '球', '棉', '糖', '耳', '桃'],
  deer: ['角', '斑', '栗', '鸣', '溪', '枫', '橡', '露'],
  fox: ['尾', '焰', '橘', '影', '枣', '霜', '火', '丹'],
  hawk: ['翼', '羽', '锋', '云', '爪', '隼', '岚', '穹'],
  wolf: ['牙', '风', '岩', '夜', '雪', '铁', '烟', '霆'],
  mushroom: ['伞', '帽', '点', '菇', '朵', '蕈', '斑', '圆'],
};

/** A stable two-character name made from the creature's id. */
export function nameOf(a: Agent) {
  const last = LAST[a.sp];
  return FIRST[a.id % FIRST.length] + last[Math.floor(a.id / FIRST.length) % last.length];
}

export function ageText(ticks: number) {
  const seasons = Math.floor(ticks / SEASON_TICKS);
  const years = Math.floor(seasons / 4);
  const rest = seasons % 4;
  if (!years && !rest) return '不到一季';
  return `${years ? `${years} 岁` : ''}${rest ? `${rest} 季` : ''}`;
}

export function doingText(a: Agent) {
  if (a.dead) {
    switch (a.cause) {
      case 'eaten':
        return `被${a.killer ? NAME[a.killer] : ''}吃掉了`;
      case 'starve':
        return '饿死了';
      case 'old':
        return '老死了';
      case 'buried':
        return '被水淹没或被岩石压住了';
      case 'faded':
        return '没有东西可分解，枯萎了';
      default:
        return '死了';
    }
  }
  if (a.sp === 'mushroom') return a.e > 0.6 ? '在分解周围的尸体和粪便' : '快没东西可分解了';
  const pred = ANIMALS[a.sp].prey.length > 0;
  switch (a.mode) {
    case Mode.Flee:
      return '在逃命！';
    case Mode.Hide:
      return '躲在洞里';
    case Mode.Eat:
      return '在找草吃';
    case Mode.Hunt:
      return '在悄悄靠近猎物';
    case Mode.Chase:
      return '在全速追捕！';
    case Mode.Migrate:
      return a.goal === 'mate' ? '在找同伴' : pred ? '饿了，换个地方找猎物' : '饿了，长途迁徙找草场';
    default:
      return pred ? '在巡视领地' : '在闲逛';
  }
}

export function lifeText(a: Agent) {
  const parts: string[] = [];
  if (a.sp === 'mushroom') {
    parts.push(`分解了 ${a.food.toFixed(1)} 份尸体和粪便`);
    return parts.join('，');
  }
  if (a.litters) parts.push(`生过 ${a.litters} 窝`);
  const kills = Object.entries(a.kills)
    .filter(([, n]) => n)
    .map(([sp, n]) => `${n} 只${NAME[sp as Sp]}`);
  if (kills.length) parts.push(`吃过 ${kills.join('、')}`);
  if (!ANIMALS[a.sp].prey.length && a.food > 0) parts.push(`吃了 ${a.food.toFixed(1)} 格草`);
  return parts.join('，') || '还没什么经历';
}
