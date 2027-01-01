import { memo, useEffect, useRef, useState } from 'react';
import { tx } from '../../../shared/i18n';
import geo from '../geo/geo.json';
import { BUFFERS, CITIES, COUNTDOWN, HOLD, PLACES, TAIFA, before, gate, owns, roadLength, routeEnd, type CityId, type Game, type Outcome, type Place } from './engine';
import { CITY } from './names';
import { isBlack } from './settle';

type XY = [number, number];

const merc = (lat: number) => (Math.log(Math.tan(Math.PI / 4 + (lat * Math.PI) / 360)) * 180) / Math.PI;
const project = (lon: number, lat: number): XY => [(lon - geo.west) * geo.k, (geo.top - merc(lat)) * geo.k];
const AT = Object.fromEntries((Object.keys(PLACES) as Place[]).map((c) => [c, project(...PLACES[c])])) as Record<Place, XY>;
const VIEW = (() => {
  const [x, y] = project(-9.2, 43.3);
  const [right, bottom] = project(1.4, 35.2);
  return { x, y, w: right - x, h: bottom - y };
})();

type Realm = CityId | 'home' | 'south' | 'other';
/** Every hexagon belongs to the nearest of these. `south` is Seville, which calls the Almoravids and opens its harbour to them. */
const SEATS: { realm: Realm; at: XY }[] = (
  [
    ['home', -3.7, 42.34], ['home', -5.57, 42.6], ['home', -8.2, 42.6], ['home', -8.4, 40.9], ['home', -4.9, 41.4], ['home', -6.2, 41.2],
    ['toledo', -4.02, 39.86], ['toledo', -2.9, 40.4],
    ['badajoz', -6.97, 38.88], ['badajoz', -8.7, 39.0], ['badajoz', -8.0, 38.6],
    ['cordoba', -4.78, 37.88], ['cordoba', -4.2, 38.4],
    ['valencia', -0.38, 39.47], ['valencia', -1.1, 39.5],
    ['south', -5.99, 37.39], ['south', -5.45, 36.13], ['south', -7.9, 37.3], ['south', -6.9, 37.6],
    ['other', -3.6, 37.18], ['other', -1.13, 37.98], ['other', -0.3, 38.6], ['other', -0.9, 41.65], ['other', -1.64, 42.6], ['other', 0.6, 42.2], ['other', 2.0, 41.6], ['other', 0.5, 40.8],
  ] as [Realm, number, number][]
).map(([realm, lon, lat]) => ({ realm, at: project(lon, lat) }));
const CELLS = (geo.cells as XY[]).map(([x, y]) => {
  const far = ([a, b]: XY) => Math.hypot(a - x, b - y);
  return { x, y, realm: SEATS.reduce((a, b) => (far(b.at) < far(a.at) ? b : a)).realm };
});
const hexPath = (() => {
  const r = geo.hex + 0.15;
  const w = (r * Math.sqrt(3)) / 2;
  return `M0,${-r}L${w},${-r / 2}V${r / 2}L0,${r}L${-w},${r / 2}V${-r / 2}Z`;
})();

/** Drawn again only when land changes hands. `owners` names the owner of the four cities, then of the south. */
const Land = memo(function Land({ owners }: { owners: string }) {
  const list = owners.split(' ');
  const colour = (r: Realm) => (r === 'home' ? 'castile' : r === 'other' ? 'other' : list[r === 'south' ? 4 : CITIES.indexOf(r)]);
  return (
    <>
      <path d={geo.land} className="rq-land" />
      {CELLS.map((c, i) => (
        <path key={i} d={hexPath} transform={`translate(${c.x},${c.y})`} className={`rq-hex rq-hex--${colour(c.realm)}`} />
      ))}
    </>
  );
});

/** Black sails gather off the coast in the second half of the countdown. */
const FLEET: XY[] = ([[-4.6, 35.75], [-6.7, 36.0], [-3.6, 35.9], [-7.5, 36.25], [-5.0, 35.45], [-2.6, 36.0], [-7.0, 35.5], [-3.9, 35.5], [-8.3, 36.0], [-2.9, 35.5]] as XY[]).map((p) => project(...p));
export const sails = (g: Game) => (g.phase === 'host' ? FLEET.length : Math.max(0, Math.ceil((g.countdown / COUNTDOWN.full - 0.5) * 2 * FLEET.length)));

const castle = 'M-6,5V-5H-3V-2H-1.5V-5H1.5V-2H3V-5H6V5Z';
const LEFT: Place[] = ['badajoz', 'cordoba', 'leon'];

function floatText(o: Outcome): { text: string; good: boolean } | null {
  if (o.type === 'siege') return { text: `+${o.points}`, good: true };
  if (o.type === 'besieged') return { text: `−${o.points}`, good: false };
  if (o.type === 'slip') return { text: `−${o.points}`, good: false };
  return o.type === 'ease' ? { text: `+${o.points}`, good: true } : null;
}

interface Props {
  game: Game;
  /** Results that float over the cities, and the month they belong to. */
  results: { month: number; items: { city: CityId; outcome: Outcome }[] } | null;
}

export function ToledoMap({ game, results }: Props) {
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
  const between = (a: Place, b: Place, share: number): XY => {
    const [[ax, ay], [bx, by]] = [px(AT[a]), px(AT[b])];
    return [ax + share * (bx - ax), ay + share * (by - ay)];
  };
  const host = game.phase === 'host';
  const owner = (c: CityId) => (owns(game, c) ? 'castile' : isBlack(game, c) ? 'almoravid' : 'taifa');
  const ring = (c: CityId) => (owns(game, c) ? game.threat[c] / HOLD[c].need : host ? 0 : game.roads[c].siege / TAIFA[c].need);
  return (
    <div className="rq-map" ref={box}>
      <svg width={size.w} height={size.h} role="img" aria-label={tx(`半岛地图，你有 ${game.owned.length} 座城`, `Map of the peninsula; you have taken ${game.owned.length} cities`)}>
        {size.w > 0 && (
          <>
            <g transform={`translate(${ox},${oy}) scale(${sx},${sy})`}>
              <Land owners={[...CITIES.map(owner), host ? 'almoravid' : 'south'].join(' ')} />
            </g>
            {!host && (
              <g className="rq-road rq-road--march">
                {CITIES.filter((c) => !owns(game, c)).map((c) => {
                  const { from, pos } = game.roads[c];
                  const [a, m, b] = [0.1, 0.1 + 0.76 * (pos / roadLength(game, c)), 0.86].map((t) => between(from, c, t).join());
                  return (
                    <g key={c}>
                      <path d={`M${m}L${b}`} className="rest" />
                      {pos > 0 && <path d={`M${a}L${m}`} className="done" />}
                    </g>
                  );
                })}
              </g>
            )}
            {host &&
              BUFFERS.map((r) => {
                const { pos, dice } = game.routes[r];
                const g = gate(r);
                const head = pos <= g ? between('algeciras', r, 0.06 + 0.84 * (pos / g)) : between(r, 'toledo', 0.1 + 0.76 * ((pos - g) / (routeEnd(r) - g)));
                const via = px(AT[r]);
                // The armies before Toledo fight as one and share a badge.
                const count = dice.length || (before(game, 'toledo')[0] === r ? game.storm.length : 0);
                // Armies in the same place stand side by side.
                const aside = pos === 0 || pos >= routeEnd(r) ? { badajoz: -23, cordoba: 0, valencia: 23 }[r] : 0;
                return (
                  <g key={r} className="rq-horde">
                    <path className="rest" d={`M${px(AT.algeciras)}L${via}L${px(AT.toledo)}`} />
                    <path className="done" d={`M${px(AT.algeciras)}${pos > g ? `L${via}` : ''}L${head}`} />
                    {count > 0 && (
                      <g transform={`translate(${head[0] + aside},${head[1] + (aside || pos === 0 || pos >= routeEnd(r) ? 14 : 0)})`}>
                        <rect x={-11} y={-9} width={22} height={18} rx={5} />
                        <text y={4.5}>{count}</text>
                      </g>
                    )}
                  </g>
                );
              })}
            {(Object.keys(PLACES) as Place[]).map((c) => {
              const [x, y] = px(AT[c]);
              const city = (CITIES as Place[]).includes(c) ? (c as CityId) : null;
              const share = city ? ring(city) : 0;
              const left = LEFT.includes(c);
              return (
                <g key={c} className={`rq-city rq-city--${city ? owner(city) : c === 'algeciras' ? (host ? 'almoravid' : 'taifa') : 'castile'}${c === 'toledo' ? ' rq-city--prize' : ''}`} transform={`translate(${x},${y})`}>
                  {share > 0 && <circle r={11} className={`rq-city__ring${owns(game, c as CityId) ? ' rq-city__ring--foe' : ''}`} pathLength={1} strokeDasharray={`${Math.min(1, share)} 1`} transform="rotate(-90)" />}
                  <path d={castle} />
                  <text x={left ? -9 : 9} y={4} textAnchor={left ? 'end' : 'start'}>
                    {CITY[c]}
                  </text>
                </g>
              );
            })}
            {FLEET.slice(0, sails(game)).map((p, i) => (
              <g key={i} transform={`translate(${px(p)})`}>
                <g className="rq-sail" style={{ animationDelay: `${(i % 4) * -0.7}s` }}>
                  <path d="M0,-11C6,-8 8,-3 7,2H0ZM-1.5,-8C-5,-5 -7,-2 -7,2H-1.5ZM-9,3.5H9C8,7 6,8 4,8H-4C-7,8 -8,6 -9,3.5Z" />
                </g>
              </g>
            ))}
            {results?.items.map(({ city, outcome }) => {
              const f = floatText(outcome);
              if (!f) return null;
              const [x, y] = px(AT[city]);
              return (
                <g key={`${city}-${results.month}`} transform={`translate(${Math.min(Math.max(x, 30), size.w - 30)},${Math.max(y - 12, 26)})`}>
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
