import { memo, useEffect, useRef, useState } from 'react';
import { tx } from '../../shared/i18n';
import { isActive, frontIds, inSiege, target, type Game, type Outcome, type Report } from './engine';
import { ASTURIAS, FRONTS, STAGE_FRONTS, type FrontId, type FrontLine, type LonLat, type StageId } from './campaign';
import geo from './geo/geo.json';

type XY = [number, number];

const merc = (lat: number) => (Math.log(Math.tan(Math.PI / 4 + (lat * Math.PI) / 360)) * 180) / Math.PI;
const project = ([lon, lat]: LonLat): XY => [(lon - geo.west) * geo.k, (geo.top - merc(lat)) * geo.k];

interface Road {
  pts: XY[];
  /** How far along the front each point is: 0 at the start, 1 and 2 at the cities. */
  at: number[];
}

function roadOf(line: FrontLine): Road {
  const first = [line.from, ...(line.via ?? []), line.cities[0].at].map(project);
  const lengths = first.slice(1).map((p, i) => Math.hypot(p[0] - first[i][0], p[1] - first[i][1]));
  const total = lengths.reduce((a, b) => a + b, 0);
  const at = [0];
  for (const l of lengths) at.push(at[at.length - 1] + l / total);
  const rest = line.cities.slice(1).map((c) => project(c.at));
  return { pts: [...first, ...rest], at: [...at, ...rest.map((_, i) => i + 2)] };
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

const roads = Object.fromEntries(Object.entries(FRONTS).map(([id, line]) => [id, roadOf(line)])) as Record<FrontId, Road>;

/** Whether a hexagon lies in the mountains that are never conquered. */
const [westEnd, southEnd] = project([ASTURIAS.west, ASTURIAS.south]);
const [eastEnd] = project([ASTURIAS.east, ASTURIAS.south]);
const isFree = ([x, y]: XY) => x > westEnd && x < eastEnd && y < southEnd;

/** Which front every hexagon belongs to and when it changes hands. */
const layout = (fronts: FrontId[]) =>
  (geo.cells as XY[]).map((c) => {
    let best: { front: FrontId; dist: number; at: number } = { front: fronts[0], dist: Infinity, at: 0 };
    for (const front of fronts) {
      const n = nearest(roads[front], c);
      if (n.dist < best.dist - 1e-6) best = { front, ...n };
    }
    return { x: c[0], y: c[1], front: best.front, at: best.at, free: isFree(c) };
  });

/** What the map shows in each stage: the part of it, in map units, and the hexagons. */
const VIEWS: Record<StageId, { x: number; y: number; w: number; h: number; cells: ReturnType<typeof layout> }> = {
  landing: { ...strait(), cells: layout(STAGE_FRONTS.landing) },
  conquest: { x: 0, y: 0, w: geo.width, h: geo.height, cells: layout(STAGE_FRONTS.conquest) },
};

/** A close-up around the crossing. */
function strait() {
  const [x, y] = project([-5.37, 36.02]);
  return { x: x - 26, y: y - 11, w: 52, h: 22 };
}

/** The steps of a road stop short of the cities at both ends, by this share of it. */
const GAP = 0.15;
/** Where on the front the army stands after `pos` steps from city number `leg`: 0 is the start, 1 the first city. */
const stepAt = (leg: number, pos: number, road: number) => leg + GAP + (1 - 2 * GAP) * (pos / road);

/** How far a front has come. The army camps just short of a city it besieges. */
function reach(g: Game, id: FrontId): number {
  const { taken, pos } = g.fronts[id];
  const city = target(g, id);
  return city && pos > 0 ? stepAt(taken, pos, city.road) : taken;
}

const hexPath = (() => {
  const r = geo.hex + 0.35;
  const w = (r * Math.sqrt(3)) / 2;
  return `M0,${-r}L${w},${-r / 2}V${r / 2}L0,${r}L${-w},${r / 2}V${-r / 2}Z`;
})();

/** The hexagons; drawn again only when a front moves. `reached` lists how far each front has come. */
const Hexes = memo(function Hexes({ stage, reached }: { stage: StageId; reached: string }) {
  // The ground around the main city is taken from the start.
  const least = stage === 'conquest' ? 0.12 : 0;
  const by = Object.fromEntries(reached.split(',').map((n, i) => [STAGE_FRONTS[stage][i], Math.max(least, Number(n))]));
  return VIEWS[stage].cells.map((c, i) => (
    <path key={i} d={hexPath} transform={`translate(${c.x},${c.y})`} className={c.free ? 'rq-hex rq-hex--free' : c.at <= by[c.front] + 0.001 ? 'rq-hex rq-hex--mine' : 'rq-hex'} />
  ));
});

/** Where the month's result floats, seen from the army, so that three of them do not collide. */
const FLOAT: Record<FrontId, XY> = { strait: [34, -14], west: [-30, -14], centre: [0, -30], east: [34, -14] };

function floatText(o: Outcome): { text: string; good: boolean } | null {
  if (o.type === 'advance') return { text: `▲${o.steps}`, good: true };
  if (o.type === 'retreat') return { text: `▼${o.steps}`, good: false };
  if (o.type === 'ease') return { text: o.foe ? `+${o.points}` : `−${o.points}`, good: o.foe };
  if (o.type === 'unpaid') return { text: '✕', good: false };
  if (o.type === 'besieged') return { text: `−${o.points}`, good: false };
  if (o.type === 'siege') return { text: `+${o.points}`, good: true };
  return null;
}

/** Every step of a front as a dash, so the way gone and the way left can be counted. */
function Steps({ game, id, px }: { game: Game; id: FrontId; px: (p: XY) => XY }) {
  const { taken, pos } = game.fronts[id];
  return (
    <g className={game.open.includes(id) ? 'rq-road' : 'rq-road rq-road--closed'}>
      {FRONTS[id].cities.flatMap((city, leg) =>
        Array.from({ length: city.road }, (_, i) => {
          const [ax, ay] = px(along(roads[id], stepAt(leg, i, city.road)));
          const [bx, by] = px(along(roads[id], stepAt(leg, i + 1, city.road)));
          // A small gap between two dashes.
          const cut = Math.min(0.2, 1.1 / Math.hypot(bx - ax, by - ay));
          const at = (t: number) => `${ax + (bx - ax) * t},${ay + (by - ay) * t}`;
          return <path key={`${leg}-${i}`} d={`M${at(cut)}L${at(1 - cut)}`} className={leg < taken || (leg === taken && i < pos) ? 'on' : ''} />;
        }),
      )}
    </g>
  );
}

/** The main city, where the army landed and every road of the campaign starts. */
function Home({ at: [x, y], bottom }: { at: XY; bottom: number }) {
  return (
    <g className="rq-city rq-city--mine rq-home" transform={`translate(${x},${Math.min(y, bottom - 9)})`}>
      <path d="M-6,5V-5H-3V-2H-1.5V-5H1.5V-2H3V-5H6V5Z" transform="scale(1.25)" />
      <text x={-12} y={5} textAnchor="end">
        {tx('主城', 'Main city')}
      </text>
    </g>
  );
}

interface Props {
  game: Game;
  /** Results that float over the fronts, and the month they belong to. */
  results?: { month: number; fronts: Report['fronts'] } | null;
}

export function MapView({ game, results }: Props) {
  const boxRef = useRef<HTMLDivElement>(null);
  const [size, setSize] = useState({ w: 0, h: 0 });
  useEffect(() => {
    const el = boxRef.current!;
    const ro = new ResizeObserver(() => setSize({ w: el.clientWidth, h: el.clientHeight }));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const ids = frontIds(game);
  const { stage } = game;
  const view = VIEWS[stage];
  const scale = Math.min(size.w / view.w, size.h / view.h);
  const ox = (size.w - view.w * scale) / 2 - view.x * scale;
  const oy = (size.h - view.h * scale) / 2 - view.y * scale;
  const px = ([x, y]: XY): XY => [ox + x * scale, oy + y * scale];

  const reached = ids.map((id) => reach(game, id)).join();
  return (
    <div className="rq-map" ref={boxRef}>
      <svg width={size.w} height={size.h} role="img" aria-label={tx('伊比利亚半岛战况图', 'Map of the war in Iberia')}>
        <g transform={`translate(${ox},${oy}) scale(${scale})`}>
          <path d={geo.land} className="rq-land" />
          <Hexes stage={stage} reached={reached} />
        </g>
        {size.w > 0 && ids.map((id) => <Steps key={id} game={game} id={id} px={px} />)}
        {size.w > 0 && stage === 'conquest' && (
          <g className="rq-city" transform={`translate(${px(project(ASTURIAS.at)).join()})`}>
            <text y={4} textAnchor="middle">
              {ASTURIAS.name}
            </text>
          </g>
        )}
        {size.w > 0 && stage === 'conquest' && <Home at={px(roads.centre.pts[0])} bottom={size.h} />}
        {size.w > 0 &&
          ids.map((id) => {
            const name = FRONTS[id].fromName;
            if (!name) return null;
            const [x, y] = px(roads[id].pts[0]);
            return (
              <g key={id} className="rq-city rq-city--mine" transform={`translate(${x},${y})`}>
                <path d="M-6,5V-5H-3V-2H-1.5V-5H1.5V-2H3V-5H6V5Z" />
                <text x={11} y={4}>
                  {name}
                </text>
              </g>
            );
          })}
        {size.w > 0 &&
          ids.map((id) =>
            FRONTS[id].cities.map((city, i) => {
              const [x, y] = px(project(city.at));
              const owned = i < game.fronts[id].taken;
              const now = i === game.fronts[id].taken;
              const share = now ? Math.min(1, game.fronts[id].siege / city.need) : 0;
              const threat = i === game.fronts[id].taken - 1 ? Math.min(1, (game.fronts[id].threat ?? 0) / city.need) : 0;
              // Names point away from the middle, where the roads run close together.
              const left = id === 'west' || id === 'strait';
              // Those of the centre stand above their city, or beside it once it is taken: the army's flag is above.
              const above = id === 'centre' && !owned;
              return (
                <g key={city.id} className={`rq-city${owned ? ' rq-city--mine' : ''}${now ? ' rq-city--now' : ''}`} transform={`translate(${x},${y})`}>
                  {share > 0 && <circle r={10} className="rq-city__ring" pathLength={1} strokeDasharray={`${share} 1`} transform="rotate(-90)" />}
                  {threat > 0 && <circle r={10} className="rq-city__ring rq-city__ring--foe" pathLength={1} strokeDasharray={`${threat} 1`} transform="rotate(-90)" />}
                  <path d="M-6,5V-5H-3V-2H-1.5V-5H1.5V-2H3V-5H6V5Z" />
                  {((now && (game.open.length === 0 || game.open.includes(id))) || owned) && (
                    <text x={above ? 0 : left ? -11 : 11} y={above ? -10 : 4} textAnchor={above ? 'middle' : left ? 'end' : 'start'}>
                      {city.name}
                    </text>
                  )}
                </g>
              );
            }),
          )}
        {size.w > 0 &&
          ids.filter((id) => isActive(game, id)).map((id) => {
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
          results &&
          ids.map((id) => {
            const o = results.fronts[id];
            const f = o && floatText(o);
            if (!f) return null;
            const [x, y] = px(along(roads[id], Math.max(reach(game, id), 0.2)));
            return (
              <g key={`${id}-${results.month}`} transform={`translate(${Math.min(Math.max(x + FLOAT[id][0], 44), size.w - 44)},${Math.max(y + FLOAT[id][1], 26)})`}>
                <text className={`rq-float${f.good ? '' : ' rq-float--bad'}`}>{f.text}</text>
              </g>
            );
          })}
      </svg>
    </div>
  );
}
