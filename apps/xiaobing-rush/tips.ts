// Short tips shown the first time something new comes into view, instead of a long
// briefing before the battle. The full rules stay in Level.rules (briefing and pause card).
import { tx } from '../../shared/i18n';
import type { World } from './engine';

const TIPS = {
  good: tx('蓝门加人，两扇只能过一扇，挑划算的', 'Blue gates add soldiers. You can only go through one of the two: take the better deal'),
  bad: tx('红门扣人，躲不开，挑损失小的', 'Red gates take soldiers away and can’t be avoided: take the smaller loss'),
  fireGate: tx('「火箭」门：箭落地会烧起一片火', '“Fire arrows” gate: arrows set the ground on fire where they land'),
  ramGate: tx('「冲车」门：冲车能挡箭，撞城门最狠', '“Ram” gate: a ram blocks arrows and hits city gates hardest'),
  banner: tx('黄旗在不停招兵！快冲进去砍倒旗手', 'The yellow banner keeps recruiting! Charge in and cut down the bearer'),
  line: tx('横阵绕不过去，只能硬冲', 'You can’t go around a full row. Charge!'),
  cav: tx('敌骑兵：进了红圈就冲过来，先放箭，再用步兵顶住', 'Enemy riders charge when you enter the red circle: shoot first, then hold them with infantry'),
  bow: tx('敌弓兵：脚下亮红圈就赶紧挪开', 'Enemy archers: when a red circle lights up under you, move away'),
  wall: tx('墙头的敌兵步兵够不着，靠弓兵射', 'Infantry can’t reach the enemies on the wall. Your archers can'),
  fire: tx('火会一阵烧一阵灭，等灭了再过', 'The fire flares and dies in turns. Cross when it is down'),
  granary: tx('粮仓：步兵贴上去就能烧，烧掉有降兵加入', 'Granary: touch it with infantry to burn it. Its guards then join you'),
  chase: tx('躲开的敌人会从背后追上来，专砍弓兵', 'Enemies you dodge come back from behind, after your archers'),
  guard: tx('敌将铠甲厚，箭射不动：让步兵围上去砍', 'Arrows bounce off his thick armour: surround him with infantry'),
  rider: tx('敌将冲锋时躲开，他停下喘气才砍得动', 'Dodge his charge. Only when he stops for breath can you hurt him'),
  gate: tx('步兵贴着城门砍，砍破就赢', 'Press your infantry against the gate until it breaks'),
  blaze: tx('背后的大火追着烧过来，别落在屏幕最下面', 'Fire is coming from behind: don’t fall to the bottom of the screen'),
  mud: tx('泥沼：人越多走得越慢，能绕就绕', 'Mud: the bigger the army, the slower it wades. Go round if you can'),
  finish: tx('冲过出口就逃出去了', 'Cross the way out and you are safe'),
  depot: tx('倒数结束前烧光大粮仓，不然援兵一波波杀到', 'Burn the great depot before the countdown ends, or relief comes wave after wave'),
} as const;

export type TipId = keyof typeof TIPS;
export const tipText = (id: TipId) => TIPS[id];

/** The most urgent tip for what is on screen now that the player has not seen yet. */
export function nextTip(w: World, seen: ReadonlySet<string>): TipId | null {
  const top = w.camY + w.viewH - 24;
  const shown = (y: number) => y < top && y > w.camY;
  const found: TipId[] = [];
  const b = w.boss;
  if (b && b.alive && shown(b.y)) found.push(b.kind);
  if (w.level.blaze) found.push('blaze');
  if (w.muds.some((m) => shown(m.y0))) found.push('mud');
  if (shown(w.finishY)) found.push('finish');
  for (const sq of w.squads) {
    if (sq.foes.length === 0 || !shown(sq.y)) continue;
    if (sq.bow) found.push(b?.kind === 'gate' && sq.y > b.y ? 'wall' : 'bow');
    else if (sq.cav) found.push('cav');
    else if (sq.banner && sq.hasBearer) found.push('banner');
    else if (sq.line) found.push('line');
    else if (sq.y < w.ay - 40) found.push('chase');
  }
  if (w.fires.some((f) => !f.ours && shown(f.y0))) found.push('fire');
  if (w.granaries.some((g) => g.alive && shown(g.y))) found.push('granary');
  for (const g of w.gates) {
    if (g.used || !shown(g.y)) continue;
    if (g.fx.kind === 'fire') found.push('fireGate');
    else if (g.fx.kind === 'ram') found.push('ramGate');
    else if (g.fx.kind !== 'arrow') found.push(g.fx.op === '-' ? 'bad' : 'good');
  }
  return found.find((id) => !seen.has(id)) ?? null;
}
