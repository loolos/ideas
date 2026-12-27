import { memo, useEffect, useRef, useState } from 'react';
import { tx } from '../../../shared/i18n';
import geo from '../geo/geo.json';
import { ALLIES, CAMP, CITY, FORT, LINES, ROAD, besieging, type Game, type LineId, type Outcome, type Report } from './engine';
import { ALLY } from './names';

type XY = [number, number];

const merc = (lat: number) => (Math.log(Math.tan(Math.PI / 4 + (lat * Math.PI) / 360)) * 180) / Math.PI;
const project = (lon: number, lat: number): XY => [(lon - geo.west) * geo.k, (geo.top - merc(lat)) * geo.k];

/** From the city of each line to the enemy: the camp south of the Duero, and a fort each on the way to Medinaceli and Zaragoza. */
const LINE: Record<LineId, [XY, XY]> = {
  main: [project(-4.83, 41.59), project(-5.35, 40.35)],
  castile: [project(-3.7, 42.34), project(-2.75, 41.15)],
  navarre: [project(-1.64, 42.81), project(-0.88, 41.65)],
};
const DUERO = [project(-2.5, 41.75), project(-3.07, 41.56), project(-3.7, 41.67), project(-4.3, 41.6), project(-4.83, 41.5), project(-5.4, 41.5), project(-5.75, 41.5), project(-6.4, 41.45), project(-7.3, 41.1)];

const VIEW = (() => {
  const [x, y] = project(-6.5, 43.0);
  const [right, bottom] = project(0.1, 40.1);
  return { x, y, w: right - x, h: bottom - y };
})();

/** The dashes stop short of the places at both ends, by this share of the road. */
const GAP = 0.12;
const stepAt = (id: LineId, step: number) => GAP + (1 - 2 * GAP) * (step / (id === 'main' ? ROAD.main : ROAD.ally));
const along = (id: LineId, share: number): XY => {
  const [[ax, ay], [bx, by]] = LINE[id];
  return [ax + share * (bx - ax), ay + share * (by - ay)];
};

/** Every hexagon belongs to the nearest line, and changes hands when the front there passes it. */
const CELLS = (geo.cells as XY[]).map(([x, y]) => {
  let best = { line: 'main' as LineId, dist: Infinity, at: 0 };
  for (const id of LINES) {
    const [[ax, ay], [bx, by]] = LINE[id];
    const at = ((x - ax) * (bx - ax) + (y - ay) * (by - ay)) / ((bx - ax) ** 2 + (by - ay) ** 2);
    const t = Math.max(0, Math.min(1, at));
    const dist = Math.hypot(x - ax - t * (bx - ax), y - ay - t * (by - ay));
    if (dist < best.dist) best = { line: id, dist, at };
  }
  return { x, y, ...best };
});

const hexPath = (() => {
  const r = geo.hex + 0.15;
  const w = (r * Math.sqrt(3)) / 2;
  return `M0,${-r}L${w},${-r / 2}V${r / 2}L0,${r}L${-w},${r / 2}V${-r / 2}Z`;
})();

/** Land and the river; drawn again only when a front moves. The numbers are the shares of the lines that are held. */
const Land = memo(function Land({ main, castile, navarre }: Record<LineId, number>) {
  const held = { main, castile, navarre };
  return (
    <>
      <path d={geo.land} className="rq-land" />
      {CELLS.map((c, i) => (
        <path key={i} d={hexPath} transform={`translate(${c.x},${c.y})`} className={c.at <= held[c.line] ? `rq-hex rq-hex--${c.line}` : 'rq-hex'} />
      ))}
      <polyline points={DUERO.join(' ')} className="rq-river" />
    </>
  );
});

function floatText(o: Outcome): { text: string; good: boolean } | null {
  switch (o.type) {
    case 'advance':
      return { text: `▲${o.steps}`, good: true };
    case 'retreat':
      return { text: `▼${o.steps}`, good: false };
    case 'siege':
      return { text: `+${o.points}`, good: true };
    case 'besieged':
      return { text: `−${o.points}`, good: false };
    case 'ease':
      return { text: o.foe ? `+${o.points}` : `−${o.points}`, good: o.foe };
    default:
      return null;
  }
}

const castle = 'M-6,5V-5H-3V-2H-1.5V-5H1.5V-2H3V-5H6V5Z';
const tent = 'M-9,5L-1.5,-7H1.5L9,5H2.5L0,-1L-2.5,5Z';

function Place({ at: [x, y], name, line, mine, share, foe, camp }: { at: XY; name: string; line: LineId; mine: boolean; share: number; foe?: boolean; camp?: boolean }) {
  return (
    <g className={`rq-city${mine ? ` rq-city--${line}` : ''}`} transform={`translate(${x},${y})`}>
      {share > 0 && <circle r={11} className={`rq-city__ring${foe ? ' rq-city__ring--foe' : ''}`} pathLength={1} strokeDasharray={`${Math.min(1, share)} 1`} transform="rotate(-90)" />}
      <path d={camp ? tent : castle} />
      <text x={camp ? 13 : 0} y={camp ? 4 : -9} textAnchor={camp ? 'start' : 'middle'}>
        {name}
      </text>
    </g>
  );
}

interface Props {
  game: Game;
  /** Results that float over the lines, and the week they belong to. */
  results: { week: number; lines: Partial<Report['lines']> } | null;
}

/** Room for the names of the cities, and on the left for the enemy's clock. */
const TOP = 20;

/** The north of the peninsula with the three lines side by side. */
export function SimancasMap({ game, results }: Props) {
  const box = useRef<HTMLDivElement>(null);
  const [size, setSize] = useState({ w: 0, h: 0 });
  useEffect(() => {
    const el = box.current!;
    const ro = new ResizeObserver(() => setSize({ w: el.clientWidth, h: el.clientHeight }));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  // On a low map the land is stretched sideways a little, so that the lines stay apart.
  const sy = Math.min(size.w / VIEW.w, (size.h - TOP) / VIEW.h);
  const sx = Math.min(size.w / VIEW.w, sy * 1.6);
  const ox = (size.w - VIEW.w * sx) / 2 - VIEW.x * sx;
  const oy = Math.max(TOP, (size.h - VIEW.h * sy) / 2) - VIEW.y * sy;
  const px = ([x, y]: XY): XY => [ox + x * sx, oy + y * sy];

  const pos = (id: LineId) => (id === 'main' ? game.pos : game.allies[id].pos);
  const share = (id: LineId) => {
    if (id === 'main') return game.result === 'won' ? 9 : game.result === 'lost' && game.city >= CITY.need ? -9 : stepAt(id, game.pos);
    const { state } = game.allies[id];
    return state === 'joined' ? 9 : state === 'gone' ? -9 : stepAt(id, game.allies[id].pos);
  };
  const open = LINES.filter((id) => id === 'main' || game.allies[id].state === 'ally');
  return (
    <div className="rq-map" ref={box}>
      <svg width={size.w} height={size.h} role="img" aria-label={tx('杜罗河三条战线的战况图', 'Map of the three lines along the Duero')}>
        <g transform={`translate(${ox},${oy}) scale(${sx},${sy})`}>
          <Land main={share('main')} castile={share('castile')} navarre={share('navarre')} />
        </g>
        {size.w > 0 && (
          <>
            <g className="rq-road">
              {open.map((id) =>
                Array.from({ length: id === 'main' ? ROAD.main : ROAD.ally }, (_, i) => {
                  const [ax, ay] = px(along(id, stepAt(id, i + 0.15)));
                  const [bx, by] = px(along(id, stepAt(id, i + 0.85)));
                  return <path key={`${id}-${i}`} d={`M${ax},${ay}L${bx},${by}`} className={i < pos(id) ? 'on' : ''} />;
                }),
              )}
            </g>
            <Place at={px(LINE.main[1])} name={tx('哈里发大营', 'Caliph’s camp')} line="main" mine={game.result === 'won'} share={game.camp / CAMP.need} camp />
            <Place at={px(LINE.main[0])} name={tx('西曼卡斯', 'Simancas')} line="main" mine={game.city < CITY.need} share={game.city / CITY.need} foe />
            {ALLIES.map((id) => (
              <Place key={`fort-${id}`} at={px(LINE[id][1])} name="" line={id} mine={game.allies[id].state === 'joined'} share={game.allies[id].state === 'ally' ? game.allies[id].siege / FORT.need : 0} />
            ))}
            {ALLIES.map((id) => (
              <Place key={id} at={px(LINE[id][0])} name={ALLY[id].city} line={id} mine={game.allies[id].state !== 'gone'} share={game.allies[id].state === 'ally' ? game.allies[id].city / CITY.need : 0} foe />
            ))}
            {open.map((id) => {
              const [x, y] = px(along(id, stepAt(id, pos(id))));
              return (
                <g key={id} className={`rq-army rq-army--${id}`} style={{ transform: `translate(${x}px,${y}px)` }}>
                  <circle r={besieging(game, id) ? 5.5 : 4} />
                  <path d="M0,-3V-17L11,-13L0,-9" />
                </g>
              );
            })}
            {results &&
              LINES.map((id) => {
                const o = results.lines[id];
                const f = o && floatText(o);
                if (!f) return null;
                const [x, y] = px(along(id, stepAt(id, pos(id))));
                return (
                  <g key={`${id}-${results.week}`} transform={`translate(${Math.min(Math.max(x + 22, 30), size.w - 30)},${Math.max(y - 4, 26)})`}>
                    <text className={`rq-float${f.good ? '' : ' rq-float--bad'}`}>{f.text}</text>
                  </g>
                );
              })}
          </>
        )}
      </svg>
    </div>
  );
}
