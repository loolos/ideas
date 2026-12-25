import { tx } from '../../../shared/i18n';
import { memo, useEffect, useRef, useState } from 'react';
import { select } from 'd3-selection';
import { zoom as d3zoom, zoomIdentity, type ZoomBehavior } from 'd3-zoom';
import seaData from './geo/sea.json';
import { PORTS, PORT_IDS, ROUTES, portEmoji, routeKey, type PortId } from './data';

// Same projection as geo/make-sea.mjs: equirectangular, squeezed for latitude ~38°N.
const K = 24;
const COS = 0.788;
const project = (lon: number, lat: number): [number, number] => [(lon - 20) * COS * K, (46 - lat) * K];
const [X0, Y0] = project(4.5, 48.5);
const [X1, Y1] = project(41.5, 27);

/** Sea lane between two ports, in sailing order. */
export function lane(from: PortId, to: PortId): [number, number][] {
  const key = routeKey(from, to);
  const [a, b] = [PORTS[key[0] as PortId], PORTS[key[1] as PortId]];
  const line = [project(a.lon, a.lat), ...ROUTES[key].via.map(([lo, la]) => project(lo, la)), project(b.lon, b.lat)];
  return key[0] === from ? line : line.reverse();
}
const pointsOf = (l: [number, number][]) => l.map((p) => p.map((v) => v.toFixed(1)).join(',')).join(' ');

const SEAS: [string, number, number][] = [
  [tx('亚得里亚海', 'Adriatic'), 16.1, 42.75],
  [tx('爱奥尼亚海', 'Ionian Sea'), 18.6, 37.6],
  [tx('爱琴海', 'Aegean'), 25, 38.3],
  [tx('地中海', 'Mediterranean'), 22.5, 33.9],
  [tx('黑海', 'Black Sea'), 32, 43.2],
];
const LANDS: [string, number, number][] = [
  [tx('意大利', 'Italy'), 13.4, 42.6],
  [tx('奥斯曼', 'Ottomans'), 31.5, 39.3],
  [tx('马穆鲁克', 'Mamluks'), 30.6, 29.4],
  [tx('哈夫斯', 'Hafsids'), 9.4, 34.6],
];

const Ground = memo(function Ground() {
  return (
    <g>
      <rect x={X0 - 60} y={Y0 - 60} width={X1 - X0 + 120} height={Y1 - Y0 + 120} className="xv-sea" />
      <path d={seaData.land} className="xv-land" />
      <path d={seaData.ranges} className="xs-geo--range" />
      <path d={seaData.rivers} className="xs-river xs-river--mid" />
    </g>
  );
});

interface Props {
  here?: PortId;
  /** Lanes to draw; the last one can be marked as being sailed. */
  lanes: [PortId, PortId][];
  active?: [PortId, PortId];
  ship?: { at: [number, number]; facing: 1 | -1 };
  /** A small fixed map that lets the page scroll under the finger. */
  still?: boolean;
  /** Which round it is, for ports that change. */
  trip?: number;
  closed?: PortId[];
}

/** Zoom relative to the whole-sea view at which the ship is followed. */
const FOLLOW = 1.9;

export function SeaMap({ here, lanes, active, ship, still, trip = 1, closed = [] }: Props) {
  const box = useRef<HTMLDivElement>(null);
  const svg = useRef<SVGSVGElement>(null);
  const zb = useRef<ZoomBehavior<SVGSVGElement, unknown> | null>(null);
  const [size, setSize] = useState({ w: 360, h: still ? 200 : 300 });
  const [tf, setTf] = useState({ x: 0, y: 0, k: 1 });
  const [follow, setFollow] = useState(true);

  // The five ports with a margin for their names.
  const [fx0, fy0] = project(8.2, 46.6);
  const [fx1, fy1] = project(32.6, 28.9);
  const fit = Math.min(size.w / (fx1 - fx0), size.h / (fy1 - fy0));

  useEffect(() => {
    const el = box.current;
    if (!el) return;
    const ro = new ResizeObserver(() => setSize({ w: el.clientWidth || 360, h: el.clientHeight || 200 }));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  useEffect(() => {
    const el = svg.current;
    if (!el) return;
    const z = d3zoom<SVGSVGElement, unknown>()
      .scaleExtent([Math.max(fit, size.w / (X1 - X0), size.h / (Y1 - Y0)), fit * 10])
      .extent([[0, 0], [size.w, size.h]])
      .translateExtent([[X0, Y0], [X1, Y1]])
      .on('zoom', (e) => {
        setTf({ x: e.transform.x, y: e.transform.y, k: e.transform.k });
        if (e.sourceEvent) setFollow(false);
      });
    zb.current = z;
    const sel = select(el);
    if (!still) sel.call(z).on('dblclick.zoom', null);
    return () => {
      sel.on('.zoom', null);
    };
  }, [fit, size.w, size.h, still]);

  const center = (p: [number, number], k: number) => {
    const el = svg.current;
    if (!el || !zb.current) return;
    // translateTo keeps the view inside the drawn area.
    zb.current.transform(select(el), zoomIdentity.scale(k));
    zb.current.translateTo(select(el), p[0], p[1]);
  };

  const zoomed = useRef(FOLLOW);
  const key = ship ? `${ship.at[0].toFixed(1)},${ship.at[1].toFixed(1)}` : 'all';
  useEffect(() => {
    if (!follow) return;
    if (ship && !still) center(ship.at, Math.min(fit * 10, fit * zoomed.current));
    else center([(fx0 + fx1) / 2, (fy0 + fy1) / 2], fit);
    // Recentre when the ship moves, the box resizes or following is switched back on.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key, follow, size.w, size.h]);

  const zoomBy = (f: number) => {
    const el = svg.current;
    if (!el || !zb.current) return;
    if (follow && ship) {
      zoomed.current = Math.min(10, Math.max(1, zoomed.current * f));
      center(ship.at, fit * zoomed.current);
    } else zb.current.scaleBy(select(el), f);
  };

  const k = tf.k;
  return (
    <div className={still ? 'xs-mapbox xv-still' : 'xs-mapbox'} ref={box}>
      <svg ref={svg} className="xs-mapsvg" width={size.w} height={size.h} role="img" aria-label={still ? tx('地中海航线图', 'Map of Mediterranean routes') : tx('地中海地图，可拖动和缩放', 'Mediterranean map, drag and zoom')}>
        <g transform={`translate(${tf.x},${tf.y}) scale(${k})`}>
          <Ground />
          {lanes.map(([a, b]) => (
            <polyline key={a + b} points={pointsOf(lane(a, b))} className="xv-lane" />
          ))}
          {active && <polyline points={pointsOf(lane(...active))} className="xv-lane xv-lane--on" />}
          {[...SEAS.map((s) => [...s, 'xv-seaname'] as const), ...LANDS.map((s) => [...s, 'xv-landname'] as const)].map(([n, lo, la, c]) => {
            const [x, y] = project(lo, la);
            // Small maps only have room for the ports.
            return k / fit < 1.3 && (still || c === 'xv-landname') ? null : (
              <text key={n} x={x} y={y} className={c} style={{ fontSize: 12 / k }}>
                {n}
              </text>
            );
          })}
          {PORT_IDS.map((p) => {
            const [x, y] = project(PORTS[p].lon, PORTS[p].lat);
            const side = p === 'V' || p === 'T' ? 'start' : p === 'A' || p === 'K' ? 'end' : 'middle';
            return (
              <g key={p} transform={`translate(${x},${y}) scale(${1 / k})`} className={`xv-port${p === here ? ' xv-port--here' : ''}${closed.includes(p) ? ' xv-port--closed' : ''}`}>
                <circle r={5.5} />
                <text x={side === 'start' ? 10 : side === 'end' ? -10 : 0} y={side === 'middle' ? 20 : p === 'A' ? 15 : 4} textAnchor={side}>
                  {portEmoji(p, trip)} {PORTS[p].name}
                </text>
              </g>
            );
          })}
          {ship && (
            <g transform={`translate(${ship.at[0]},${ship.at[1]}) scale(${(ship.facing * 1.3) / k},${1.3 / k})`} className="xv-ship">
              <path d="M-11,2 L12,2 Q10,9 5,9 L-6,9 Q-10,8 -11,2 Z" />
              <path className="xv-sail" d="M-1,-13 Q9,-7 0,0 L-6,0 Q-2,-6 -1,-13 Z" />
              <path d="M-1.6,-14 h1.2 v16 h-1.2 Z" />
            </g>
          )}
        </g>
      </svg>
      {!still && (
        <div className="xs-zoom">
          <button type="button" aria-label={tx("放大", 'Zoom in')} onClick={() => zoomBy(1.6)}>
            +
          </button>
          <button type="button" aria-label={tx("缩小", 'Zoom out')} onClick={() => zoomBy(1 / 1.6)}>
            −
          </button>
          {!follow && (
            <button type="button" className="xs-zoom__follow" onClick={() => setFollow(true)}>{tx('跟随', 'Follow')}</button>
          )}
        </div>
      )}
      <div className="xs-credit">{tx('地图数据 Natural Earth', 'Map data: Natural Earth')}</div>
    </div>
  );
}
