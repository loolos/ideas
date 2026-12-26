import { memo, useEffect, useRef, useState } from 'react';
import { tx } from '../../../shared/i18n';
import geo from '../geo/north.json';
import { CAVE, GIJON, ROAD, TOWN, besieging, groundAt, type Game, type Outcome, type Report } from './engine';

type XY = [number, number];

const merc = (lat: number) => (Math.log(Math.tan(Math.PI / 4 + (lat * Math.PI) / 360)) * 180) / Math.PI;
const project = (lon: number, lat: number): XY => [(lon - geo.west) * geo.k, (geo.top - merc(lat)) * geo.k];

const COVADONGA = project(-5.055, 43.309);
const LIEBANA = project(-4.623, 43.155);
/** From Covadonga down the valley past Cangas de Onís, then along the coast to Gijón. */
const WEST: XY[] = [COVADONGA, project(-5.13, 43.35), project(-5.3, 43.4), project(-5.48, 43.5), project(-5.661, 43.53)];
const SOUTH: XY[] = [COVADONGA, LIEBANA];

const VIEW = (() => {
  const [x, y] = project(-5.86, 43.66);
  const [right, bottom] = project(-4.36, 43.02);
  return { x, y, w: right - x, h: bottom - y };
})();

const lengths = (road: XY[]) => road.slice(1).map((p, i) => Math.hypot(p[0] - road[i][0], p[1] - road[i][1]));

/** The point at a share of a road, 0 at Covadonga. */
function along(road: XY[], share: number): XY {
  const parts = lengths(road);
  let left = share * parts.reduce((a, b) => a + b, 0);
  let i = 0;
  while (i < parts.length - 1 && left > parts[i]) left -= parts[i++];
  const t = left / parts[i];
  return [road[i][0] + t * (road[i + 1][0] - road[i][0]), road[i][1] + t * (road[i + 1][1] - road[i][1])];
}

/** The nearest point of a road: how far away it is, and which share of the road lies before it. */
function nearest(road: XY[], [x, y]: XY) {
  const parts = lengths(road);
  const total = parts.reduce((a, b) => a + b, 0);
  let best = { dist: Infinity, at: 0 };
  let gone = 0;
  parts.forEach((len, i) => {
    const [ax, ay] = road[i];
    const [bx, by] = road[i + 1];
    const t = Math.max(0, Math.min(1, ((x - ax) * (bx - ax) + (y - ay) * (by - ay)) / len ** 2));
    const dist = Math.hypot(x - ax - t * (bx - ax), y - ay - t * (by - ay));
    if (dist < best.dist) best = { dist, at: (gone + t * len) / total };
    gone += len;
  });
  return best;
}

/** The dashes stop short of the places at both ends, by this share of the road. */
const GAP = 0.07;
const stepAt = (step: number) => GAP + (1 - 2 * GAP) * (step / ROAD);

/** Land this close to a road belongs to whoever holds that stretch of it. */
const REACH = 24;

const CELLS = (geo.cells as XY[]).map((c, i) => {
  const west = nearest(WEST, c);
  const south = nearest(SOUTH, c);
  const road = west.dist <= south.dist ? ('west' as const) : ('south' as const);
  const near = road === 'west' ? west : south;
  const [, lat] = c;
  const step = ((near.at - GAP) / (1 - 2 * GAP)) * ROAD;
  // Mountains stand south of the coast and close in on the road where it is narrow.
  const inland = lat > project(0, 43.36)[1];
  const ground = road === 'west' ? groundAt(step) : 'gorge';
  const clear = Math.min(west.dist, south.dist);
  const size = clear < 5.5 || !inland ? 0 : clear < 15 ? (ground === 'gorge' ? 1.1 : ground === 'slope' ? 0.8 : 0) : i % 4 === 0 ? 1.35 : 0;
  return { x: c[0], y: c[1], road, at: near.at, near: near.dist < REACH, size };
});

const hexPath = (() => {
  const r = geo.hex + 0.25;
  const w = (r * Math.sqrt(3)) / 2;
  return `M0,${-r}L${w},${-r / 2}V${r / 2}L0,${r}L${-w},${r / 2}V${-r / 2}Z`;
})();

/** Land and mountains; drawn again only when the front moves. `west` and `south` are the shares of the roads that are held. */
const Land = memo(function Land({ west, south }: { west: number; south: number }) {
  return (
    <>
      <path d={geo.land} className="rq-land" />
      {CELLS.map((c, i) => (
        <path key={i} d={hexPath} transform={`translate(${c.x},${c.y})`} className={c.near && c.at <= (c.road === 'west' ? west : south) ? 'rq-hex rq-hex--mine' : 'rq-hex'} />
      ))}
      {CELLS.filter((c) => c.size > 0).map((c) => (
        <g key={`${c.x},${c.y}`} className="rq-peak" transform={`translate(${c.x},${c.y}) scale(${c.size})`}>
          <path d="M-6,4.5L0,-6.5L6,4.5Z" />
          <path d="M0,-6.5L2.2,-2.4L0.4,-3.2L-0.9,-1.6L-2.1,-2.7Z" />
        </g>
      ))}
    </>
  );
});

const castle = 'M-6,5V-5H-3V-2H-1.5V-5H1.5V-2H3V-5H6V5Z';

function Place({ at: [x, y], name, mine, share, foe, side }: { at: XY; name: string; mine: boolean; share: number; foe: boolean; side: 'above' | 'below' }) {
  return (
    <g className={`rq-city${mine ? ' rq-city--mine' : ''}`} transform={`translate(${x},${y})`}>
      {share > 0 && <circle r={11} className={`rq-city__ring${foe ? ' rq-city__ring--foe' : ''}`} pathLength={1} strokeDasharray={`${Math.min(1, share)} 1`} transform="rotate(-90)" />}
      <path d={castle} />
      <text y={side === 'above' ? -13 : 22} textAnchor="middle">
        {name}
      </text>
    </g>
  );
}

function floatText(o: Outcome): { text: string; good: boolean } | null {
  if (o.type === 'advance') return { text: o.kill ? tx('伏击！', 'Ambush!') : `▲${o.steps}`, good: true };
  if (o.type === 'retreat') return { text: `▼${o.steps}`, good: false };
  if (o.type === 'unpaid') return { text: '✕', good: false };
  if (o.type === 'besieged') return { text: `−${o.points}`, good: false };
  if (o.type === 'siege') return { text: `+${o.points}`, good: true };
  return null;
}

interface Props {
  game: Game;
  /** Results that float over the roads, and the month they belong to. */
  results: { month: number; roads: Partial<Report['roads']> } | null;
}

/** A close-up of the mountains: Gijón on the coast, Covadonga in the gorge, the walled town behind the peaks. */
export function ValleyMap({ game, results }: Props) {
  const box = useRef<HTMLDivElement>(null);
  const [size, setSize] = useState({ w: 0, h: 0 });
  useEffect(() => {
    const el = box.current!;
    const ro = new ResizeObserver(() => setSize({ w: el.clientWidth, h: el.clientHeight }));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const scale = Math.min(size.w / VIEW.w, size.h / VIEW.h);
  const ox = (size.w - VIEW.w * scale) / 2 - VIEW.x * scale;
  const oy = (size.h - VIEW.h * scale) / 2 - VIEW.y * scale;
  const px = ([x, y]: XY): XY => [ox + x * scale, oy + y * scale];

  const atGijon = besieging(game);
  const front = px(along(WEST, stepAt(game.west)));
  // The enemy in the south stands before the town, or before Covadonga once it has fallen.
  const south = px(along(SOUTH, game.townStands ? 1 : 0.2));
  const foe: XY = game.townStands ? [south[0] + 24, south[1] + 8] : south;
  const spots = { west: front, south: foe };
  return (
    <div className="rq-map" ref={box}>
      <svg width={size.w} height={size.h} role="img" aria-label={tx('科瓦东加山区战况图', 'Map of the war in the mountains')}>
        <g transform={`translate(${ox},${oy}) scale(${scale})`}>
          <Land west={game.result === 'won' ? 1 : stepAt(game.west)} south={game.townStands ? 1 : 0.15} />
        </g>
        {size.w > 0 && (
          <>
            <g className="rq-road">
              {Array.from({ length: ROAD }, (_, i) => {
                const [ax, ay] = px(along(WEST, stepAt(i + 0.12)));
                const [bx, by] = px(along(WEST, stepAt(i + 0.88)));
                return <path key={i} d={`M${ax},${ay}L${bx},${by}`} className={i < game.west ? 'on' : ''} />;
              })}
            </g>
            <Place at={px(WEST[WEST.length - 1])} name={tx('希洪', 'Gijón')} mine={game.result === 'won'} share={game.siege / GIJON.need} foe={false} side="below" />
            <Place at={px(LIEBANA)} name={tx('利埃瓦纳', 'Liébana')} mine={game.townStands} share={game.townStands ? game.town / TOWN.need : 0} foe side="above" />
            <Place at={px(COVADONGA)} name={tx('科瓦东加', 'Covadonga')} mine={game.result !== 'lost'} share={game.cave / CAVE.need} foe side="below" />
            <g className="rq-army" style={{ transform: `translate(${front[0]}px,${front[1]}px)` }}>
              <circle r={atGijon ? 5.5 : 4.5} />
              <path d="M0,-3V-19L12,-14.5L0,-10" />
            </g>
            <g className="rq-army rq-army--foe" style={{ transform: `translate(${foe[0]}px,${foe[1]}px)` }}>
              <circle r={4.5} />
              <path d="M0,-3V-19L12,-14.5L0,-10" />
            </g>
            {results &&
              (['west', 'south'] as const).map((id) => {
                const o = results.roads[id];
                const f = o && floatText(o);
                if (!f) return null;
                const [x, y] = spots[id];
                return (
                  <g key={`${id}-${results.month}`} transform={`translate(${Math.min(Math.max(x, 44), size.w - 44)},${Math.max(y - 26, 26)})`}>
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
