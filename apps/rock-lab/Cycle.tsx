import { pick, type Lang, type Localized } from '../../shared/i18n';
import { ALL_MATS, ROCKS, type Kind, type Mat } from './rocks';

interface Node {
  kind: Kind;
  x: number;
  y: number;
  name: Localized;
  color: string;
}

const NODES: Node[] = [
  { kind: 'melt', x: 160, y: 34, name: { zh: '岩浆', en: 'Magma' }, color: '#e8541c' },
  { kind: 'igneous', x: 266, y: 128, name: { zh: '火成岩', en: 'Igneous' }, color: '#3d3f46' },
  { kind: 'loose', x: 250, y: 262, name: { zh: '沉积物', en: 'Sediment' }, color: '#ecd59a' },
  { kind: 'sedimentary', x: 70, y: 262, name: { zh: '沉积岩', en: 'Sedimentary' }, color: '#d9a86c' },
  { kind: 'metamorphic', x: 54, y: 128, name: { zh: '变质岩', en: 'Metamorphic' }, color: '#9b8c86' },
];

const at = (k: Kind) => NODES.find((n) => n.kind === k)!;

/** Arrows of the rock cycle, with the in-game action that drives each one. */
const ARROWS: Array<{ from: Kind; to: Kind; label: Localized; bend: number }> = [
  { from: 'melt', to: 'igneous', label: { zh: '冷却结晶 ⏳', en: 'cools ⏳' }, bend: 0.25 },
  { from: 'igneous', to: 'loose', label: { zh: '风化 🌬️', en: 'weathers 🌬️' }, bend: 0.25 },
  { from: 'loose', to: 'sedimentary', label: { zh: '成岩 💧⏳', en: 'settles 💧⏳' }, bend: 0 },
  { from: 'sedimentary', to: 'metamorphic', label: { zh: '挤压/烘烤', en: 'squeeze/heat' }, bend: 0.25 },
  { from: 'metamorphic', to: 'melt', label: { zh: '熔融 🌋', en: 'melts 🌋' }, bend: 0.25 },
  { from: 'igneous', to: 'metamorphic', label: { zh: '挤压 ⏩⏪', en: 'squeeze ⏩⏪' }, bend: 0 },
];

const W = 96;
const H = 46;

/** Trims a line between two node centres so it starts and ends at the box edges. */
function edge(ax: number, ay: number, bx: number, by: number) {
  const dx = bx - ax;
  const dy = by - ay;
  const t = Math.min(Math.abs(W / 2 / (dx || 1e-6)), Math.abs(H / 2 / (dy || 1e-6))) + 0.06;
  return { x1: ax + dx * t, y1: ay + dy * t, x2: bx - dx * t, y2: by - dy * t };
}

/** The rock cycle; a group lights up once you have seen one of its rocks. */
export function Cycle({ lang, seen }: { lang: Lang; seen: Mat[] }) {
  const total = (k: Kind) => ALL_MATS.filter((m) => ROCKS[m].kind === k).length;
  const have = (k: Kind) => seen.filter((m) => ROCKS[m].kind === k).length;
  return (
    <svg className="rl-cycle" viewBox="0 0 320 300" role="img" aria-label={lang === 'zh' ? '岩石循环' : 'Rock cycle'}>
      <defs>
        <marker id="rl-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto">
          <path d="M0 0 L10 5 L0 10 Z" fill="currentColor" />
        </marker>
      </defs>
      {ARROWS.map((a, i) => {
        const p = at(a.from);
        const q = at(a.to);
        const { x1, y1, x2, y2 } = edge(p.x, p.y, q.x, q.y);
        // Bend the outer arrows outwards from the centre of the diagram.
        const mx = (x1 + x2) / 2 + (((x1 + x2) / 2 - 160) * a.bend);
        const my = (y1 + y2) / 2 + (((y1 + y2) / 2 - 160) * a.bend);
        const lit = have(a.from) > 0 && have(a.to) > 0;
        return (
          <g key={i} className={lit ? 'rl-cycle__arrow rl-cycle__arrow--on' : 'rl-cycle__arrow'}>
            <path d={`M${x1} ${y1} Q${mx} ${my} ${x2} ${y2}`} fill="none" stroke="currentColor" strokeWidth="2" markerEnd="url(#rl-arrow)" />
            <text x={(x1 + x2) / 2 * 0.5 + mx * 0.5} y={(y1 + y2) / 2 * 0.5 + my * 0.5 + (a.bend ? 0 : -6)} textAnchor="middle" className="rl-cycle__label">
              {pick(a.label, lang)}
            </text>
          </g>
        );
      })}
      {NODES.map((n) => {
        const on = have(n.kind) > 0;
        return (
          <g key={n.kind} className={on ? 'rl-cycle__node rl-cycle__node--on' : 'rl-cycle__node'}>
            <rect x={n.x - W / 2} y={n.y - H / 2} width={W} height={H} rx="10" fill={on ? n.color : 'none'} />
            <text x={n.x} y={n.y - 2} textAnchor="middle" className="rl-cycle__name">
              {pick(n.name, lang)}
            </text>
            <text x={n.x} y={n.y + 15} textAnchor="middle" className="rl-cycle__count">
              {have(n.kind)}/{total(n.kind)}
            </text>
          </g>
        );
      })}
    </svg>
  );
}
