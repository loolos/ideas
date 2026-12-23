// Short tips shown the first time something new comes into view, instead of a long
// briefing before the battle. The full rules stay in Level.rules (briefing and pause card).
import type { World } from './engine';

const TIPS = {
  good: '蓝门加人，两扇只能过一扇，挑划算的',
  bad: '红门扣人，躲不开，挑损失小的',
  fireGate: '「火箭」门：箭落地会烧起一片火',
  ramGate: '「冲车」门：冲车能挡箭，撞城门最狠',
  banner: '黄旗在不停招兵！快冲进去砍倒旗手',
  line: '横阵绕不过去，只能硬冲',
  cav: '敌骑兵：进了红圈就冲过来，先放箭，再用步兵顶住',
  bow: '敌弓兵：脚下亮红圈就赶紧挪开',
  wall: '墙头的敌兵步兵够不着，靠弓兵射',
  fire: '火会一阵烧一阵灭，等灭了再过',
  granary: '粮仓：步兵贴上去就能烧，烧掉有降兵加入',
  chase: '躲开的敌人会从背后追上来，专砍弓兵',
  guard: '敌将铠甲厚，箭射不动：让步兵围上去砍',
  rider: '敌将冲锋时躲开，他停下喘气才砍得动',
  gate: '步兵贴着城门砍，砍破就赢',
  depot: '倒数结束前烧光大粮仓，不然援兵一波波杀到',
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
