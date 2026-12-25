import { useEffect, useMemo, useRef, useState } from 'react';
import { tx } from '../../shared/i18n';
import { done, inSiege, target, type Game, type Outcome, type Report } from './engine';
import { FRONT_IDS, LEVELS, type FrontId, type FrontLine, type LevelId, type LonLat } from './levels';
import geo from './geo/geo.json';

type XY = [number, number];

const merc = (lat: number) => (Math.log(Math.tan(Math.PI / 4 + (lat * Math.PI) / 360)) * 180) / Math.PI;
const project = ([lon, lat]: LonLat): XY => [(lon - geo.west) * geo.k, (geo.top - merc(lat)) * geo.k];

interface Road {
  pts: XY[];
  /** How far along the front each point is: 0 at home, 1 to 3 at the cities. */
  at: number[];
}

function roadOf(line: FrontLine): Road {
  const first = [line.home.at, ...(line.via ?? []), line.cities[0].at].map(project);
  const lengths = first.slice(1).map((p, i) => Math.hypot(p[0] - first[i][0], p[1] - first[i][1]));
  const total = lengths.reduce((a, b) => a + b, 0);
  const at = [0];
  for (const l of lengths) at.push(at[at.length - 1] + l / total);
  return { pts: [...first, project(line.cities[1].at), project(line.cities[2].at)], at: [...at, 2, 3] };
}

/** The nearest point of a road: how far away it is, and how far along the front. */
function nearest(road: Road, [x, y]: XY): { dist: number; at: number } {
  let best = { dist: Infinity, at: 0 };
  for (let i = 1; i < road.pts.length; i++) {
    const [ax, ay] = road.pts[i - 1];
    const [bx, by] = road.pts[i];
    const len = (bx - ax) ** 2 + (by - ay) ** 2;
    const t = Math.max(0, Math.min(1, ((x - ax) * (bx - ax) + (y - ay) * (by - ay)) / len));
    const dist = Math.hypot(x - ax - t * (bx - ax), y - ay - t * (by - ay));
    if (dist < best.dist) best = { dist, at: road.at[i - 1] + t * (road.at[i] - road.at[i - 1]) };
  }
  return best;
}

function along(road: Road, at: number): XY {
  let i = 1;
  while (i < road.at.length - 1 && road.at[i] < at) i++;
  const t = (at - road.at[i - 1]) / (road.at[i] - road.at[i - 1]);
  const [ax, ay] = road.pts[i - 1];
  const [bx, by] = road.pts[i];
  return [ax + t * (bx - ax), ay + t * (by - ay)];
}

/** Which front every hexagon belongs to and when it changes hands; worked out once per level. */
function layout(level: LevelId) {
  const roads = Object.fromEntries(FRONT_IDS.map((id) => [id, roadOf(LEVELS[level].fronts[id])])) as Record<FrontId, Road>;
  const cells = (geo.cells as XY[]).map((c) => {
    let best: { front: FrontId; dist: number; at: number } = { front: 'west', dist: Infinity, at: 0 };
    for (const front of FRONT_IDS) {
      const n = nearest(roads[front], c);
      if (n.dist < best.dist - 1e-6) best = { front, ...n };
    }
    return { x: c[0], y: c[1], front: best.front, at: best.at };
  });
  return { roads, cells };
}
const layouts: Partial<Record<LevelId, ReturnType<typeof layout>>> = {};

/** How far a front has come, 0 to 3. The army camps just short of a city it besieges. */
export function reach(g: Game, id: FrontId): number {
  const city = target(g, id);
  if (!city) return 3;
  return g.fronts[id].taken + (g.fronts[id].pos / city.road) * 0.82;
}

const hexPath = (() => {
  const r = geo.hex + 0.35;
  const w = (r * Math.sqrt(3)) / 2;
  return `M0,${-r}L${w},${-r / 2}V${r / 2}L0,${r}L${-w},${r / 2}V${-r / 2}Z`;
})();

/** Where the month's result floats, seen from the army, so that three of them do not collide. */
const FLOAT: Record<FrontId, XY> = { west: [-30, -14], centre: [0, -30], east: [34, -14] };

function floatText(o: Outcome): { text: string; good: boolean } | null {
  switch (o.type) {
    case 'advance':
      return { text: `▲${o.steps}`, good: true };
    case 'retreat':
      return { text: `▼${o.steps}`, good: false };
    case 'progress':
      return { text: tx(`攻城 +${o.points}`, `Siege +${o.points}`), good: true };
    case 'relieved':
      return { text: tx('被赶走', 'Driven off'), good: false };
    case 'damage':
      return { text: tx(`城防 −${o.points}`, `Walls −${o.points}`), good: false };
    default:
      return null;
  }
}

interface Props {
  game: Game;
  /** The month that was just settled; its results float over the fronts. */
  report?: Report | null;
  /** Write the names of the cities. */
  labels?: boolean;
}

export function MapView({ game, report, labels }: Props) {
  const boxRef = useRef<HTMLDivElement>(null);
  const [size, setSize] = useState({ w: 0, h: 0 });
  useEffect(() => {
    const el = boxRef.current!;
    const ro = new ResizeObserver(() => setSize({ w: el.clientWidth, h: el.clientHeight }));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const level = LEVELS[game.level];
  const { roads, cells } = (layouts[game.level] ??= layout(game.level));
  const scale = Math.min(size.w / geo.width, size.h / geo.height);
  // On a low, wide map the peninsula stands at the left, so the notes at the right stay clear of it.
  const ox = labels ? Math.min((size.w - geo.width * scale) / 2, 52) : (size.w - geo.width * scale) / 2;
  const oy = (size.h - geo.height * scale) / 2;
  const px = ([x, y]: XY): XY => [ox + x * scale, oy + y * scale];

  const reached = FRONT_IDS.map((id) => reach(game, id)).join();
  const hexes = useMemo(() => {
    const [west, centre, east] = reached.split(',').map(Number);
    const by = { west, centre, east };
    return cells.map((c, i) => (
      <path key={i} d={hexPath} transform={`translate(${c.x},${c.y})`} className={c.at <= by[c.front] + 0.001 ? 'rq-hex rq-hex--mine' : 'rq-hex'} />
    ));
  }, [cells, reached]);

  return (
    <div className="rq-map" ref={boxRef}>
      <svg width={size.w} height={size.h} role="img" aria-label={tx('伊比利亚半岛战况图', 'Map of the war in Iberia')}>
        <g transform={`translate(${ox},${oy}) scale(${scale})`}>
          <path d={geo.land} className="rq-land" />
          {hexes}
          {FRONT_IDS.map((id) => (
            <path key={id} d={`M${roads[id].pts.map((p) => p.join()).join('L')}`} className="rq-road" />
          ))}
        </g>
        {size.w > 0 &&
          FRONT_IDS.map((id) =>
            level.fronts[id].cities.map((city, i) => {
              const [x, y] = px(project(city.at));
              const owned = i < game.fronts[id].taken;
              const now = i === game.fronts[id].taken;
              const share = now ? Math.min(1, game.fronts[id].siege / city.need) : 0;
              // Names point away from the middle, where the roads run close together.
              const left = id === 'west' && x > 52;
              const below = id === 'west' && !left;
              return (
                <g key={city.id} className={`rq-city${owned ? ' rq-city--mine' : ''}${now ? ' rq-city--now' : ''}`} transform={`translate(${x},${y})`}>
                  {share > 0 && <circle r={10} className="rq-city__ring" pathLength={1} strokeDasharray={`${share} 1`} transform="rotate(-90)" />}
                  <path d="M-6,5V-5H-3V-2H-1.5V-5H1.5V-2H3V-5H6V5Z" />
                  {labels && (now || city.id === level.prize) && (
                    <text x={below ? -7 : left ? -11 : 11} y={below ? 19 : 4} textAnchor={left ? 'end' : 'start'}>
                      {city.name}
                    </text>
                  )}
                </g>
              );
            }),
          )}
        {size.w > 0 &&
          FRONT_IDS.filter((id) => !done(game.fronts[id])).map((id) => {
            const at = Math.max(reach(game, id), 0.2);
            const [x, y] = px(along(roads[id], at));
            return (
              <g key={id} className="rq-army" style={{ transform: `translate(${x}px,${y}px)` }}>
                <circle r={inSiege(game, id) ? 5.5 : 4.5} />
                <path d="M0,-3V-19L12,-14.5L0,-10" />
              </g>
            );
          })}
        {size.w > 0 &&
          report &&
          FRONT_IDS.map((id) => {
            const f = floatText(report.fronts[id]);
            if (!f) return null;
            const [x, y] = px(along(roads[id], Math.max(reach(game, id), 0.2)));
            return (
              <g key={`${id}-${game.month}`} transform={`translate(${Math.min(Math.max(x + FLOAT[id][0], 44), size.w - 44)},${Math.max(y + FLOAT[id][1], 26)})`}>
                <text className={`rq-float${f.good ? '' : ' rq-float--bad'}`}>{f.text}</text>
              </g>
            );
          })}
      </svg>
    </div>
  );
}
