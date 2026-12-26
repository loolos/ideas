import { memo, useEffect, useRef, useState } from 'react';
import { tx } from '../../../shared/i18n';
import geo from '../geo/north.json';
import { AMAYA, CAVE, GIJON, GORGE, ROAD, SLOPE, SOUTH, TOWN, WIDTH, atTown, besieging, groundAt, type Game, type Outcome, type Report } from './engine';

type XY = [number, number];

const merc = (lat: number) => (Math.log(Math.tan(Math.PI / 4 + (lat * Math.PI) / 360)) * 180) / Math.PI;
const project = (lon: number, lat: number): XY => [(lon - geo.west) * geo.k, (geo.top - merc(lat)) * geo.k];

const COVADONGA = project(-5.055, 43.309);
const LIEBANA = project(-4.623, 43.155);
/** From Covadonga down the valley past Cangas de Onís, then along the coast to Gijón. */
const WEST: XY[] = [COVADONGA, project(-5.13, 43.35), project(-5.3, 43.4), project(-5.48, 43.5), project(-5.661, 43.53)];
/** The enemy's city lies a good deal further south; it is drawn closer so that the roads stay large. */
const AMAYA_AT = project(-4.26, 42.97);
const PASS: XY[] = [COVADONGA, LIEBANA];
/** From Liébana over the mountains to Amaya. */
const DOWN: XY[] = [LIEBANA, project(-4.5, 43.06), AMAYA_AT];

const VIEW = (() => {
  const [x, y] = project(-5.86, 43.62);
  const [right, bottom] = project(-4.12, 42.88);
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
const stepAt = (step: number, road = ROAD) => GAP + (1 - 2 * GAP) * (step / road);

/** Land this close to a road belongs to whoever holds that stretch of it. */
const REACH = 24;

/** The stretches of the roads, from step to step, and the dice that fit there. */
const STRETCHES = [
  { road: WEST, steps: ROAD, ground: 'gorge', from: 0, to: GORGE, dice: WIDTH.gorge },
  { road: WEST, steps: ROAD, ground: 'slope', from: GORGE, to: SLOPE, dice: WIDTH.slope },
  { road: WEST, steps: ROAD, ground: 'plain', from: SLOPE, to: ROAD, dice: WIDTH.plain },
  { road: DOWN, steps: SOUTH, ground: 'slope', from: 0, to: SOUTH, dice: 2 },
] as const;

const CELLS = (geo.cells as XY[]).map((c, i) => {
  const [near, road] = (
    [
      [nearest(WEST, c), 'west'],
      [nearest(PASS, c), 'pass'],
      [nearest(DOWN, c), 'south'],
    ] as const
  ).reduce((a, b) => (b[0].dist < a[0].dist ? b : a));
  const [, lat] = c;
  const step = ((near.at - GAP) / (1 - 2 * GAP)) * ROAD;
  // Mountains stand south of the coast and close in on the road where it is narrow.
  const inland = lat > project(0, 43.36)[1];
  const ground = road === 'west' ? groundAt(step) : road === 'pass' ? 'gorge' : 'slope';
  const clear = near.dist;
  const size = clear < 5.5 || !inland ? 0 : clear < 15 ? (ground === 'gorge' ? 1.1 : ground === 'slope' ? 0.8 : 0) : i % 4 === 0 ? 1.35 : 0;
  return { x: c[0], y: c[1], road, at: near.at, near: near.dist < REACH, size };
});

const hexPath = (() => {
  const r = geo.hex + 0.25;
  const w = (r * Math.sqrt(3)) / 2;
  return `M0,${-r}L${w},${-r / 2}V${r / 2}L0,${r}L${-w},${r / 2}V${-r / 2}Z`;
})();

/** Land and mountains; drawn again only when the front moves. The numbers are the shares of the roads that are held. */
const Land = memo(function Land({ west, pass, south }: { west: number; pass: number; south: number }) {
  const held = { west, pass, south };
  return (
    <>
      <path d={geo.land} className="rq-land" />
      {CELLS.map((c, i) => (
        <path key={i} d={hexPath} transform={`translate(${c.x},${c.y})`} className={c.near && c.at <= held[c.road] ? 'rq-hex rq-hex--mine' : 'rq-hex'} />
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

function Place({ at: [x, y], name, mine, share, foe, side, gold = 0 }: { at: XY; name: string; mine: boolean; share: number; foe: boolean; side: 'above' | 'below'; gold?: number }) {
  return (
    <g className={`rq-city${mine ? ' rq-city--mine' : ''}`} transform={`translate(${x},${y})`}>
      {share > 0 && <circle r={11} className={`rq-city__ring${foe ? ' rq-city__ring--foe' : ''}`} pathLength={1} strokeDasharray={`${Math.min(1, share)} 1`} transform="rotate(-90)" />}
      <path d={castle} />
      {gold > 0 && (
        <g className="rq-city__gold" transform="translate(-15,3)" role="img" aria-label={tx(`奖励 ${gold} 金币`, `Gives ${gold} coins`)}>
          <circle r={5} />
          <text x={-7} y={4.5} textAnchor="end">
            {gold}
          </text>
        </g>
      )}
      <text y={side === 'above' ? -13 : 22} textAnchor="middle">
        {name}
      </text>
    </g>
  );
}

function floatText(o: Outcome): { text: string; good: boolean } | null {
  if (o.type === 'advance') return { text: o.kill ? tx('伏击！', 'Ambush!') : `▲${o.steps}`, good: true };
  if ((o.type === 'retreat' || o.type === 'besieged') && o.loses !== undefined) return { text: tx('骰子 −1', '−1 die'), good: false };
  if (o.type === 'retreat') return { text: `▼${o.steps}`, good: false };
  if (o.type === 'ease') return { text: o.foe ? `+${o.points}` : `−${o.points}`, good: o.foe };
  if (o.type === 'unpaid') return { text: '✕', good: false };
  if (o.type === 'besieged') return { text: `−${o.points}`, good: false };
  if (o.type === 'regain') return { text: o.done ? tx('夺回！', 'Won back!') : `+${o.points}`, good: true };
  if (o.type === 'siege') return { text: `+${o.points}`, good: true };
  return null;
}

interface Props {
  game: Game;
  /** Results that float over the roads, and the month they belong to. */
  results: { month: number; roads: Partial<Report['roads']> } | null;
}

/** Height of the enemy's dice in the top corner; the roads stay below them. */
const TOP = 30;

/** A close-up of the mountains: Gijón on the coast, Covadonga in the gorge, the walled town behind the peaks, Amaya beyond. */
export function ValleyMap({ game, results }: Props) {
  const box = useRef<HTMLDivElement>(null);
  const [size, setSize] = useState({ w: 0, h: 0 });
  useEffect(() => {
    const el = box.current!;
    const ro = new ResizeObserver(() => setSize({ w: el.clientWidth, h: el.clientHeight }));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const scale = Math.min(size.w / VIEW.w, (size.h - TOP) / VIEW.h);
  const ox = (size.w - VIEW.w * scale) / 2 - VIEW.x * scale;
  const oy = Math.max(TOP, (size.h - VIEW.h * scale) / 2) - VIEW.y * scale;
  const px = ([x, y]: XY): XY => [ox + x * scale, oy + y * scale];

  const atGijon = besieging(game, 'west');
  const front = px(along(WEST, stepAt(game.west)));
  // In the south the armies meet on the road, or before Covadonga once the town has fallen.
  const south = px(game.townStands ? along(DOWN, stepAt(game.south, SOUTH)) : along(PASS, 0.3));
  const pressed = !game.townStands || atTown(game);
  const spots = { west: front, south };
  return (
    <div className="rq-map" ref={box}>
      <svg width={size.w} height={size.h} role="img" aria-label={tx('科瓦东加山区战况图', 'Map of the war in the mountains')}>
        <g transform={`translate(${ox},${oy}) scale(${scale})`}>
          <Land west={game.result === 'won' ? 1 : stepAt(game.west)} pass={game.townStands ? 1 : 0.15} south={game.amayaTaken ? 1 : game.townStands ? stepAt(game.south, SOUTH) : -1} />
        </g>
        {size.w > 0 && (
          <>
            {STRETCHES.map(({ road, steps, ground, from, to, dice }, k) => {
              const points = Array.from({ length: (to - from) * 4 + 1 }, (_, i) => px(along(road, stepAt(from + i / 4, steps))));
              const [x, y] = px(along(road, stepAt((from + to) / 2, steps)));
              return (
                <g key={k} className={`rq-way rq-way--${ground}`}>
                  {/* The sides first, then the way between them. It is as wide as the dice it holds. */}
                  <polyline points={points.join(' ')} />
                  <polyline points={points.join(' ')} />
                  {size.h > 150 && (
                    <g transform={`translate(${x + 13},${y - 20})`}>
                      {Array.from({ length: dice }, (_, i) => (
                        <rect key={i} x={i * 11} width={9} height={9} rx={2} />
                      ))}
                    </g>
                  )}
                </g>
              );
            })}
            <g className="rq-road">
              {[
                { road: WEST, steps: ROAD, gone: game.west },
                { road: DOWN, steps: SOUTH, gone: game.amayaTaken ? SOUTH : game.townStands ? game.south : 0 },
              ].map(({ road, steps, gone }) =>
                Array.from({ length: steps }, (_, i) => {
                  const [ax, ay] = px(along(road, stepAt(i + 0.12, steps)));
                  const [bx, by] = px(along(road, stepAt(i + 0.88, steps)));
                  return <path key={`${steps}-${i}`} d={`M${ax},${ay}L${bx},${by}`} className={i < gone ? 'on' : ''} />;
                }),
              )}
            </g>
            <Place at={px(WEST[WEST.length - 1])} name={tx('希洪', 'Gijón')} mine={game.result === 'won'} share={game.siege / GIJON.need} foe={false} side="below" />
            <Place at={px(LIEBANA)} name={tx('利埃瓦纳', 'Liébana')} mine={game.townStands} share={game.town / TOWN.need} foe side="above" />
            <Place at={px(AMAYA_AT)} name={tx('阿马亚', 'Amaya')} mine={game.amayaTaken} share={game.amayaTaken ? 0 : game.amaya / AMAYA.need} foe={false} side="below" gold={game.amayaTaken ? 0 : AMAYA.gold} />
            <Place at={px(COVADONGA)} name={tx('科瓦东加', 'Covadonga')} mine={game.result !== 'lost'} share={game.cave / CAVE.need} foe side="below" />
            <g className="rq-army" style={{ transform: `translate(${front[0]}px,${front[1]}px)` }}>
              <circle r={atGijon ? 5.5 : 4.5} />
              <path d="M0,-3V-19L12,-14.5L0,-10" />
            </g>
            {!game.amayaTaken && (
              <g className={pressed ? 'rq-army rq-army--foe' : 'rq-army'} style={{ transform: `translate(${south[0]}px,${south[1]}px)` }}>
                <circle r={4.5} />
                <path d="M0,-3V-19L12,-14.5L0,-10" />
              </g>
            )}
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
