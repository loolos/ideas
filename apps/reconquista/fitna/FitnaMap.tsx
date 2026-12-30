import { memo, useEffect, useRef, useState } from 'react';
import { tx } from '../../../shared/i18n';
import geo from '../geo/geo.json';
import { FRONT, GOAL, OWN, PLACES, SIDES, THEIR, atRisk, attacks, target, won, type CityId, type Front, type Game, type Outcome, type Owner, type SideId } from './engine';
import { CITY } from './names';

type XY = [number, number];

const merc = (lat: number) => (Math.log(Math.tan(Math.PI / 4 + (lat * Math.PI) / 360)) * 180) / Math.PI;
const project = (lon: number, lat: number): XY => [(lon - geo.west) * geo.k, (geo.top - merc(lat)) * geo.k];
const IDS = Object.keys(PLACES) as CityId[];
const AT = Object.fromEntries(IDS.map((c) => [c, project(...PLACES[c])])) as Record<CityId, XY>;

const VIEW = (() => {
  const [x, y] = project(-8.6, 43.3);
  const [right, bottom] = project(2.4, 35.9);
  return { x, y, w: right - x, h: bottom - y };
})();

/** Lands that keep out of this war: León, Navarre, the counts in the east, Zaragoza and the west. */
const OTHERS: XY[] = ([[-5.57, 42.6], [-7.9, 42.6], [-1.64, 42.6], [2.0, 41.9], [0.6, 42.2], [-0.9, 41.65], [-6.4, 40.6], [-8.2, 40.2], [-8.0, 38.7], [-9.1, 38.7], [-8.0, 37.2]] as XY[]).map((p) => project(...p));

/** The land of Algeciras reaches up the Guadalquivir, so that it meets the land of Mérida. */
const SEATS: { city: CityId; at: XY }[] = [...IDS.map((city) => ({ city, at: AT[city] })), { city: 'algeciras', at: project(-6.0, 37.3) }];

/** Every hexagon belongs to the nearest city and has the colour of its owner. */
const CELLS = (geo.cells as XY[]).map(([x, y]) => {
  const far = ([a, b]: XY) => Math.hypot(a - x, b - y);
  const seat = SEATS.reduce((a, b) => (far(b.at) < far(a.at) ? b : a));
  return { x, y, city: far(seat.at) <= Math.min(...OTHERS.map(far)) ? seat.city : null };
});
const hexPath = (() => {
  const r = geo.hex + 0.15;
  const w = (r * Math.sqrt(3)) / 2;
  return `M0,${-r}L${w},${-r / 2}V${r / 2}L0,${r}L${-w},${r / 2}V${-r / 2}Z`;
})();

/** Drawn again only when a city changes hands. `owners` lists the owner of every city in order. */
const Land = memo(function Land({ owners }: { owners: string }) {
  const list = owners.split(' ');
  return (
    <>
      <path d={geo.land} className="rq-land" />
      {CELLS.map((c, i) => (
        <path key={i} d={hexPath} transform={`translate(${c.x},${c.y})`} className={`rq-hex rq-hex--${c.city ? list[IDS.indexOf(c.city)] : 'other'}`} />
      ))}
    </>
  );
});

/** On which side of a city its name stands, so that names keep apart. */
const NAME: Partial<Record<CityId, 'left' | 'right'>> = { medinaceli: 'right', alcala: 'left', toledo: 'left', calatrava: 'right', cordoba: 'left', jaen: 'right', merida: 'left', algeciras: 'left', valencia: 'right', tortosa: 'right', burgos: 'right' };
const castle = 'M-6,5V-5H-3V-2H-1.5V-5H1.5V-2H3V-5H6V5Z';

function Place({ id, at: [x, y], owner, ring, foe }: { id: CityId; at: XY; owner: Owner; ring: number; foe?: boolean }) {
  const left = NAME[id] === 'left';
  return (
    <g className={`rq-city rq-city--${owner}`} transform={`translate(${x},${y})`}>
      {ring > 0 && <circle r={10} className={`rq-city__ring${foe ? ' rq-city__ring--foe' : ''}`} pathLength={1} strokeDasharray={`${Math.min(1, ring)} 1`} transform="rotate(-90)" />}
      <path d={castle} />
      <text x={left ? -9 : 9} y={4} textAnchor={left ? 'end' : 'start'}>
        {CITY[id]}
      </text>
    </g>
  );
}

function floatText(o: Outcome): { text: string; good: boolean } | null {
  if (o.type === 'siege') return { text: `+${o.points}`, good: true };
  if (o.type === 'besieged') return { text: `−${o.points}`, good: false };
  if (o.type === 'ease') return { text: o.foe ? `+${o.points}` : `−${o.points}`, good: o.foe };
  return null;
}

interface Props {
  game: Game;
  /** Results that float over the cities they were about, and the month they belong to. */
  results: { month: number; items: { side: SideId; city: CityId; outcome: Outcome }[] } | null;
}

const steps = 2 * FRONT.half;
/** The lines stop short of the cities at both ends, by this share of the road. */
const GAP = 0.16;

export function FitnaMap({ game, results }: Props) {
  const box = useRef<HTMLDivElement>(null);
  const [size, setSize] = useState({ w: 0, h: 0 });
  useEffect(() => {
    const el = box.current!;
    const ro = new ResizeObserver(() => setSize({ w: el.clientWidth, h: el.clientHeight }));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  // On a low map the land is stretched sideways, so that the names find room.
  const sy = size.h / VIEW.h;
  const sx = Math.min(size.w / VIEW.w, sy * 1.7);
  const ox = (size.w - VIEW.w * sx) / 2 - VIEW.x * sx;
  const oy = -VIEW.y * sy;
  const px = ([x, y]: XY): XY => [ox + x * sx, oy + y * sy];
  const road = (f: Front, step: number): XY => {
    const [ax, ay] = px(AT[f.ends.cordoba]);
    const [bx, by] = px(AT[f.ends.berbers]);
    const t = GAP + (1 - 2 * GAP) * (step / steps);
    return [ax + t * (bx - ax), ay + t * (by - ay)];
  };

  /** Siege rings: of the player, of the sides against the player, and of the sides against each other. */
  const rings: Partial<Record<CityId, { share: number; foe?: boolean }>> = {};
  for (const f of game.fronts) if (f.siege > 0) rings[f.pos > 0 ? f.ends.berbers : f.ends.cordoba] = { share: f.siege / FRONT.need, foe: true };
  for (const id of SIDES) {
    const s = game.sides[id];
    if (s.siege > 0 && Object.values(game.owner).includes(id)) rings[target(game, id)] = { share: s.siege / THEIR.need };
    if (s.threat > 0 && game.owner.burgos === 'castile') rings[atRisk(game, id)] = { share: s.threat / OWN.need, foe: true };
  }
  const alive = (f: Front) => SIDES.every((id) => game.owner[f.ends[id]] === id);
  return (
    <div className="rq-map" ref={box}>
      <svg width={size.w} height={size.h} role="img" aria-label={tx(`半岛地图，你有 ${won(game)}/${GOAL} 座城`, `Map of the peninsula; you have won ${won(game)} of ${GOAL} cities`)}>
        {size.w > 0 && (
          <>
            <g transform={`translate(${ox},${oy}) scale(${sx},${sy})`}>
              <Land owners={IDS.map((c) => game.owner[c]).join(' ')} />
            </g>
            <g className="rq-road rq-road--war">
              {game.fronts.filter(alive).map((f) =>
                SIDES.map((id) => {
                  // Two lines that meet where the armies stand: the roads are too short on a phone for single steps.
                  const meet = FRONT.half + f.pos;
                  const [ax, ay] = road(f, id === 'cordoba' ? 0 : steps);
                  const [bx, by] = road(f, meet);
                  return <path key={`${f.ends.cordoba}-${f.ends.berbers}-${id}`} d={`M${ax},${ay}L${bx},${by}`} className={id} />;
                }),
              )}
            </g>
            {/* Somebody may have just lost his last city: then an attack has no start or no aim. */}
            {SIDES.filter((id) => attacks(game, id) && [id, 'castile'].every((o) => (Object.values(game.owner) as string[]).includes(o))).map((id) => {
              const city = target(game, id);
              const from = IDS.filter((c) => game.owner[c] === 'castile').reduce((a, b) => (Math.hypot(AT[b][0] - AT[city][0], AT[b][1] - AT[city][1]) < Math.hypot(AT[a][0] - AT[city][0], AT[a][1] - AT[city][1]) ? b : a));
              const [ax, ay] = px(AT[from]);
              const [bx, by] = px(AT[city]);
              const at = (t: number) => `${ax + t * (bx - ax)},${ay + t * (by - ay)}`;
              return <path key={id} d={`M${at(0.25)}L${at(0.72)}`} className="rq-thrust" />;
            })}
            {IDS.map((c) => (
              <Place key={c} id={c} at={px(AT[c])} owner={game.owner[c]} ring={rings[c]?.share ?? 0} foe={rings[c]?.foe} />
            ))}
            {results?.items.map(({ side, city, outcome }) => {
              const f = floatText(outcome);
              if (!f) return null;
              const [x, y] = px(AT[city]);
              return (
                <g key={`${side}-${results.month}`} transform={`translate(${Math.min(Math.max(x, 30), size.w - 30)},${Math.max(y - 12, 26)})`}>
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
