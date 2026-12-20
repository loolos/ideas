import { memo, useEffect, useMemo, useRef, useState } from 'react';
import { select } from 'd3-selection';
import { zoom as d3zoom, zoomIdentity, type ZoomBehavior } from 'd3-zoom';
import terrainData from './geo/terrain.json';
import { CITIES, LEG_VIA } from './data';

// Simple equirectangular projection, squeezed east-west for latitude ~40°N.
const K = 24;
const COS = 0.766;
export const project = (lon: number, lat: number): [number, number] => [(lon - 63) * COS * K, (46 - lat) * K];


/** Road from city i to city i+1, as map points. */
export function legPoints(i: number): [number, number][] {
  const a = CITIES[i];
  const b = CITIES[i + 1];
  return [project(a.lon, a.lat), ...LEG_VIA[i].map(([lo, la]) => project(lo, la)), project(b.lon, b.lat)];
}

/** Point at fraction t of a polyline. */
export function along(line: [number, number][], t: number): { at: [number, number]; dx: number } {
  const seg: number[] = [];
  let total = 0;
  for (let i = 1; i < line.length; i++) {
    const d = Math.hypot(line[i][0] - line[i - 1][0], line[i][1] - line[i - 1][1]);
    seg.push(d);
    total += d;
  }
  let r = Math.max(0, Math.min(1, t)) * total;
  for (let i = 0; i < seg.length; i++) {
    if (r <= seg[i] || i === seg.length - 1) {
      const f = seg[i] ? Math.min(1, r / seg[i]) : 0;
      const [x0, y0] = line[i];
      const [x1, y1] = line[i + 1];
      return { at: [x0 + (x1 - x0) * f, y0 + (y1 - y0) * f], dx: x1 - x0 };
    }
    r -= seg[i];
  }
  return { at: line[line.length - 1], dx: 1 };
}

interface Terrain {
  regions: { n: string; k: string; r: number; at: [number, number]; d?: string }[];
  rivers: { d: string; r: number; n?: string; at?: [number, number] }[];
  lakes: { d: string; n?: string; at?: [number, number] }[];
  peaks: { n: string; e: number; at: [number, number]; r: number; k: string }[];
}
// Natural Earth 1:10m, public domain. Built by geo/make-terrain.mjs.
const T = terrainData as unknown as Terrain;

/** Who held which land around 732; drawn as big faint words. */
const POWERS: { name: string; at: [number, number] }[] = [
  { name: '唐', at: [106.5, 37.2] },
  { name: '吐蕃', at: [90, 33.5] },
  { name: '突骑施', at: [76.5, 44.2] },
  { name: '粟特', at: [66.8, 40.9] },
  { name: '大食', at: [61.5, 37.6] },
  { name: '后突厥', at: [100, 45.5] },
];

const Ground = memo(function Ground() {
  const [w, h] = project(118, 27);
  const [x0, y0] = project(56, 51);
  return (
    <g>
      <rect x={x0} y={y0} width={w - x0} height={h - y0} className="xs-land" />
      {T.regions.map((r, i) => (r.d ? <path key={i} d={r.d} className={`xs-geo xs-geo--${r.k}`} /> : null))}
      {T.lakes.map((l, i) => (
        <path key={i} d={l.d} className="xs-lake" />
      ))}
      {T.rivers.map((r, i) => (
        <path key={i} d={r.d} className={`xs-river xs-river--${r.r <= 4 ? 'big' : r.r <= 6 ? 'mid' : 'small'}`} />
      ))}
      {CITIES.slice(0, -1).map((_, i) => (
        <polyline key={i} points={legPoints(i).map((p) => p.join(',')).join(' ')} className="xs-road" />
      ))}
    </g>
  );
});

/** Names, sized to stay readable at any zoom; more appear as you zoom in. */
function Labels({ k, z }: { k: number; z: number }) {
  const fs = (px: number) => px / k;
  const seen = new Set<string>();
  return (
    <g className="xs-labels">
      {POWERS.map((p) => {
        const [x, y] = project(...p.at);
        return (
          <text key={p.name} x={x} y={y} className="xs-power" style={{ fontSize: fs(18) }}>
            {p.name}
          </text>
        );
      })}
      {T.regions.map((r, i) =>
        r.r <= (z < 0.5 ? 2 : z < 1 ? 3 : z < 1.8 ? 4 : 9) ? (
          <text key={i} x={r.at[0]} y={r.at[1]} className={`xs-tlabel xs-tlabel--${r.k}`} style={{ fontSize: fs(r.k === 'range' ? 12 : 13) }}>
            {r.n}
          </text>
        ) : null,
      )}
      {z >= 0.8 &&
        T.rivers.map((r, i) => {
          if (!r.n || !r.at || seen.has(r.n)) return null;
          seen.add(r.n);
          return (
            <text key={i} x={r.at[0]} y={r.at[1]} className="xs-wlabel" style={{ fontSize: fs(12) }}>
              {r.n}
            </text>
          );
        })}
      {z >= 1.2 &&
        T.lakes.map((l, i) =>
          l.n && l.at ? (
            <text key={i} x={l.at[0]} y={l.at[1]} className="xs-wlabel" style={{ fontSize: fs(12) }}>
              {l.n}
            </text>
          ) : null,
        )}
      {z >= 1.6 &&
        T.peaks
          .filter((p) => p.r <= (z >= 2.5 ? 9 : 5))
          .map((p, i) => (
            <g key={i} transform={`translate(${p.at[0]},${p.at[1]}) scale(${1 / k})`} className="xs-peak">
              <path d="M-5,4L0,-5L5,4Z" />
              <text y={16} style={{ fontSize: 12 }}>
                {p.n} {p.e > 0 ? `${p.e}m` : ''}
              </text>
            </g>
          ))}
    </g>
  );
}

function Camel({ x, y }: { x: number; y: number }) {
  return (
    <path
      transform={`translate(${x.toFixed(1)},${y.toFixed(1)})`}
      className="xs-camel"
      d="M-6,2 L-6,-2 Q-5,-5 -3,-3 Q-2,-6 0,-3 Q1,-5.5 3,-3 L4,-3 L5,-6 L7,-6 L7,-4.5 L5.5,-4 L5,0 L5,2 L4,2 L4,0 L-4,0 L-4,2 Z"
    />
  );
}

interface Props {
  /** Caravan position on the map. */
  at: [number, number];
  /** Heading: east (+1) or west (-1). */
  facing: 1 | -1;
  camels: number;
  /** Leg being walked (0-based, city i to i+1), for highlight. */
  activeLeg: number | null;
  visited: number;
}

/** World units shown across the screen at zoom 1. */
const SPAN = 320;

export function MapView({ at, facing, camels, activeLeg, visited }: Props) {
  const box = useRef<HTMLDivElement>(null);
  const svg = useRef<SVGSVGElement>(null);
  const zb = useRef<ZoomBehavior<SVGSVGElement, unknown> | null>(null);
  const [size, setSize] = useState({ w: 360, h: 300 });
  const [tf, setTf] = useState({ x: 0, y: 0, k: 1 });
  const [follow, setFollow] = useState(true);
  const base = size.w / SPAN;

  useEffect(() => {
    const el = box.current;
    if (!el) return;
    const ro = new ResizeObserver(() => setSize({ w: el.clientWidth || 360, h: el.clientHeight || 300 }));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  useEffect(() => {
    const el = svg.current;
    if (!el) return;
    const z = d3zoom<SVGSVGElement, unknown>()
      .scaleExtent([base * 0.25, base * 6])
      .on('zoom', (e) => {
        setTf({ x: e.transform.x, y: e.transform.y, k: e.transform.k });
        if (e.sourceEvent) setFollow(false);
      });
    zb.current = z;
    select(el).call(z).on('dblclick.zoom', null);
    return () => {
      select(el).on('.zoom', null);
    };
  }, [base]);

  const centerOn = (p: [number, number], k: number) => {
    const el = svg.current;
    if (!el || !zb.current) return;
    zb.current.transform(select(el), zoomIdentity.translate(size.w / 2 - p[0] * k, size.h / 2 - p[1] * k).scale(k));
  };

  const atKey = `${at[0].toFixed(1)},${at[1].toFixed(1)}`;
  const firstK = useRef(true);
  useEffect(() => {
    if (!follow) return;
    const k = firstK.current ? base : tf.k || base;
    firstK.current = false;
    centerOn(at, k);
    // Recentre when the caravan moves, the screen resizes or following is switched back on.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [atKey, follow, size.w, size.h]);

  const zoomBy = (f: number) => {
    const el = svg.current;
    if (!el || !zb.current) return;
    if (follow) centerOn(at, Math.min(base * 6, Math.max(base * 0.25, tf.k * f)));
    else zb.current.scaleBy(select(el), f);
  };

  const k = tf.k;
  const zLevel = k / base;
  const n = Math.max(1, Math.min(camels, 9));
  const cityLayer = useMemo(
    () =>
      CITIES.map((c, i) => {
        const [x, y] = project(c.lon, c.lat);
        const below = c.id === 'shazhou' || c.id === 'qiuci' || c.id === 'changan';
        return (
          <g key={c.id} transform={`translate(${x},${y}) scale(${1 / k})`} className={i === visited ? 'xs-city xs-city--here' : 'xs-city'}>
            <rect x={-6} y={-6} width={12} height={12} rx={2} />
            <text y={below ? 22 : -11}>{c.name}</text>
          </g>
        );
      }),
    [k, visited],
  );

  return (
    <div className="xs-mapbox" ref={box}>
      <svg ref={svg} className="xs-mapsvg" width={size.w} height={size.h} role="img" aria-label="丝路地图，可拖动和缩放">
        <g transform={`translate(${tf.x},${tf.y}) scale(${k})`} style={{ ['--k' as string]: k }}>
          <Ground />
          {activeLeg !== null && <polyline points={legPoints(activeLeg).map((p) => p.join(',')).join(' ')} className="xs-road xs-road--on" />}
          <Labels k={k} z={zLevel} />
          {cityLayer}
          <g transform={`translate(${at[0]},${at[1]}) scale(${(facing * 1.25) / k},${1.25 / k})`}>
            {Array.from({ length: n }, (_, i) => (
              <Camel key={i} x={i * 11 - ((n - 1) * 11) / 2} y={i % 2 ? -1 : 1} />
            ))}
          </g>
        </g>
      </svg>
      <div className="xs-zoom">
        <button type="button" aria-label="放大" onClick={() => zoomBy(1.6)}>
          +
        </button>
        <button type="button" aria-label="缩小" onClick={() => zoomBy(1 / 1.6)}>
          −
        </button>
        {!follow && (
          <button type="button" className="xs-zoom__follow" onClick={() => setFollow(true)}>
            跟随
          </button>
        )}
      </div>
      <div className="xs-credit">地图数据 Natural Earth</div>
    </div>
  );
}
