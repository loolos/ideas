import { tx } from '../../shared/i18n';
import { Mode, type Agent } from './sim';
import { ANIMALS, NAME, SEASON_TICKS, type Sp } from './species';

const FIRST = [tx('小', 'Little '), tx('阿', 'Young '), tx('大', 'Big '), tx('老', 'Old '), tx('花', 'Dappled '), tx('白', 'White '), tx('灰', 'Grey '), tx('金', 'Golden '), tx('豆', 'Tiny '), tx('米', 'Pale ')];
const LAST: Record<Sp, string[]> = {
  rabbit: [tx('团', 'Puff'), tx('绒', 'Fluff'), tx('跳', 'Hop'), tx('球', 'Button'), tx('棉', 'Cotton'), tx('糖', 'Sugar'), tx('耳', 'Ears'), tx('桃', 'Peach')],
  deer: [tx('角', 'Antler'), tx('斑', 'Spot'), tx('栗', 'Chestnut'), tx('鸣', 'Bell'), tx('溪', 'Brook'), tx('枫', 'Maple'), tx('橡', 'Oak'), tx('露', 'Dew')],
  fox: [tx('尾', 'Brush'), tx('焰', 'Flame'), tx('橘', 'Tangerine'), tx('影', 'Shadow'), tx('枣', 'Russet'), tx('霜', 'Frost'), tx('火', 'Ember'), tx('丹', 'Cinnabar')],
  hawk: [tx('翼', 'Wing'), tx('羽', 'Feather'), tx('锋', 'Blade'), tx('云', 'Cloud'), tx('爪', 'Talon'), tx('隼', 'Falcon'), tx('岚', 'Mist'), tx('穹', 'Sky')],
  wolf: [tx('牙', 'Fang'), tx('风', 'Wind'), tx('岩', 'Stone'), tx('夜', 'Night'), tx('雪', 'Snow'), tx('铁', 'Iron'), tx('烟', 'Smoke'), tx('霆', 'Thunder')],
  mushroom: [tx('伞', 'Parasol'), tx('帽', 'Cap'), tx('点', 'Dot'), tx('菇', 'Shroom'), tx('朵', 'Bloom'), tx('蕈', 'Spore'), tx('斑', 'Spot'), tx('圆', 'Round')],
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
  if (!years && !rest) return tx('不到一季', 'under a season old');
  return tx(`${years ? `${years} 岁` : ''}${rest ? `${rest} 季` : ''}`, `${years ? `${years} yr ` : ''}${rest ? `${rest} ${rest === 1 ? 'season' : 'seasons'}` : ''}`);
}

export function doingText(a: Agent) {
  if (a.dead) {
    switch (a.cause) {
      case 'eaten':
        return tx(`被${a.killer ? NAME[a.killer] : ''}吃掉了`, `Eaten by a ${a.killer ? NAME[a.killer].toLowerCase() : 'predator'}`);
      case 'starve':
        return tx('饿死了', 'Starved');
      case 'old':
        return tx('老死了', 'Died of old age');
      case 'buried':
        return tx('被水淹没或被岩石压住了', 'Drowned or buried under rock');
      case 'faded':
        return tx('没有东西可分解，枯萎了', 'Withered with nothing left to break down');
      default:
        return tx('死了', 'Dead');
    }
  }
  if (a.sp === 'mushroom') return a.e > 0.6 ? tx('在分解周围的尸体和粪便', 'Breaking down bodies and droppings nearby') : tx('快没东西可分解了', 'Running out of things to break down');
  const pred = ANIMALS[a.sp].prey.length > 0;
  switch (a.mode) {
    case Mode.Flee:
      return tx('在逃命！', 'Running for its life!');
    case Mode.Hide:
      return tx('躲在洞里', 'Hiding in the burrow');
    case Mode.Eat:
      return tx('在找草吃', 'Looking for grass');
    case Mode.Hunt:
      return tx('在悄悄靠近猎物', 'Sneaking up on prey');
    case Mode.Chase:
      return tx('在全速追捕！', 'Chasing at full speed!');
    case Mode.Migrate:
      return a.goal === 'mate' ? tx('在找同伴', 'Looking for its own kind') : pred ? tx('饿了，换个地方找猎物', 'Hungry, moving on to find prey') : tx('饿了，长途迁徙找草场', 'Hungry, migrating to find grass');
    default:
      return pred ? tx('在巡视领地', 'Patrolling its territory') : tx('在闲逛', 'Wandering about');
  }
}

export function lifeText(a: Agent) {
  const parts: string[] = [];
  if (a.sp === 'mushroom') {
    parts.push(tx(`分解了 ${a.food.toFixed(1)} 份尸体和粪便`, `Broke down ${a.food.toFixed(1)} portions of bodies and droppings`));
    return parts.join(tx('，', ', '));
  }
  if (a.litters) parts.push(tx(`生过 ${a.litters} 窝`, `Litters: ${a.litters}`));
  const kills = Object.entries(a.kills)
    .filter(([, n]) => n)
    .map(([sp, n]) => tx(`${n} 只${NAME[sp as Sp]}`, `${n} × ${NAME[sp as Sp].toLowerCase()}`));
  if (kills.length) parts.push(tx(`吃过 ${kills.join('、')}`, `Ate ${kills.join(', ')}`));
  if (!ANIMALS[a.sp].prey.length && a.food > 0) parts.push(tx(`吃了 ${a.food.toFixed(1)} 格草`, `Grazed ${a.food.toFixed(1)} cells of grass`));
  return parts.join(tx('，', ', ')) || tx('还没什么经历', 'Nothing to tell yet');
}
