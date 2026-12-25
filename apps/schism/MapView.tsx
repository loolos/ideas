import { tx } from '../../shared/i18n';
import { useEffect, useMemo, useRef, useState } from 'react';
import { geoMercator, geoPath, type GeoProjection } from 'd3-geo';
import { select } from 'd3-selection';
import 'd3-transition';
import { zoom as d3zoom, zoomIdentity, type ZoomBehavior, type ZoomTransform } from 'd3-zoom';
import { feature } from 'topojson-client';
import type { Feature, FeatureCollection, Geometry } from 'geojson';
import type { Topology, GeometryCollection } from 'topojson-specification';
import { fillColor } from './branches';
import { CITIES, REGIONS, type Dot } from './places';
import type { Fill } from './types';

type Country = Feature<Geometry, { name: string }>;

let cache: Map<string, Country> | null = null;
async function loadCountries(): Promise<Map<string, Country>> {
  if (cache) return cache;
  const topo = (await import('world-atlas/countries-50m.json')).default as unknown as Topology<{
    countries: GeometryCollection<{ name: string }>;
  }>;
  const fc = feature(topo, topo.objects.countries) as FeatureCollection<Geometry, { name: string }>;
  cache = new Map(fc.features.map((f) => [String(f.id), f]));
  return cache;
}

/** The part of the world the story happens in. */
const EXTENT: [[number, number], [number, number]] = [
  [-11, 8],
  [58, 62],
];
const REGION_CODES = new Set(REGIONS.flatMap((r) => r.parts.map((p) => p.code)));
const MAX_ZOOM = 8;

export interface OrderMark {
  at: [number, number];
  icon: string;
  color: string;
  name: string;
}

interface Props {
  fills: Record<string, Fill>;
  highlight: string[];
  pins: string[];
  dots: Dot[];
  orders: OrderMark[];
  focus: string[];
  inset: 'china' | 'america' | null;
  onRegion?: (id: string) => void;
}

function frame(points: [number, number][], projection: GeoProjection, width: number, height: number): ZoomTransform {
  if (points.length === 0) return zoomIdentity;
  const pts = points.map((p) => projection(p)!);
  const xs = pts.map((p) => p[0]);
  const ys = pts.map((p) => p[1]);
  const [x0, x1, y0, y1] = [Math.min(...xs), Math.max(...xs), Math.min(...ys), Math.max(...ys)];
  const dx = Math.max(x1 - x0, width / 3.5);
  const dy = Math.max(y1 - y0, height / 3.5);
  const k = Math.max(1, Math.min(MAX_ZOOM, 0.75 / Math.max(dx / width, dy / height)));
  const cx = (x0 + x1) / 2;
  const cy = (y0 + y1) / 2;
  return zoomIdentity.translate(width / 2 - k * cx, height / 2 - k * cy).scale(k);
}

export function MapView({ fills, highlight, pins, dots, orders, focus, inset, onRegion }: Props) {
  const boxRef = useRef<HTMLDivElement>(null);
  const svgRef = useRef<SVGSVGElement>(null);
  const zoomRef = useRef<ZoomBehavior<SVGSVGElement, unknown> | null>(null);
  const [size, setSize] = useState({ width: 0, height: 0 });
  const [countries, setCountries] = useState<Map<string, Country> | null>(cache);
  const [t, setT] = useState<ZoomTransform>(zoomIdentity);

  useEffect(() => {
    let alive = true;
    loadCountries().then((c) => alive && setCountries(c));
    return () => {
      alive = false;
    };
  }, []);

  useEffect(() => {
    const el = boxRef.current!;
    const ro = new ResizeObserver(() => setSize({ width: el.clientWidth, height: el.clientHeight }));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const projection = useMemo(() => {
    if (size.width === 0) return null;
    return geoMercator().fitExtent(
      [
        [4, 4],
        [size.width - 4, size.height - 4],
      ],
      { type: 'MultiPoint', coordinates: EXTENT },
    );
  }, [size.width, size.height]);

  const shapes = useMemo(() => {
    if (!projection || !countries) return null;
    const path = geoPath(projection);
    const background: { id: string; d: string }[] = [];
    for (const [id, f] of countries) {
      if (REGION_CODES.has(id)) continue;
      const d = path(f);
      if (d) background.push({ id, d });
    }
    const regions = REGIONS.map((r) => ({
      id: r.id,
      name: r.name,
      label: projection(r.label)!,
      parts: r.parts.map((p, i) => {
        const clipY = p.north ?? p.south;
        return {
          key: `${p.code}-${i}`,
          d: path(countries.get(p.code)!) ?? '',
          clip: clipY === undefined ? undefined : { y: projection([0, clipY])![1], above: p.north !== undefined },
        };
      }),
    }));
    return { background, regions };
  }, [projection, countries]);

  useEffect(() => {
    if (!projection) return;
    const svg = select(svgRef.current!);
    const z = d3zoom<SVGSVGElement, unknown>()
      .scaleExtent([1, MAX_ZOOM])
      .translateExtent([
        [-size.width * 0.1, -size.height * 0.1],
        [size.width * 1.1, size.height * 1.1],
      ])
      .on('zoom', (e: { transform: ZoomTransform }) => setT(e.transform));
    svg.call(z).on('dblclick.zoom', null);
    zoomRef.current = z;
    return () => {
      svg.on('.zoom', null);
    };
  }, [projection, size.width, size.height]);

  const focusKey = focus.join(',');
  useEffect(() => {
    if (!projection || !zoomRef.current) return;
    const pts = focusKey ? focusKey.split(',').map((c) => CITIES[c].at).filter((p) => p[0] < 60 && p[0] > -30) : [];
    const target = frame(pts, projection, size.width, size.height);
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const svg = select(svgRef.current!);
    if (reduce) svg.call(zoomRef.current.transform, target);
    else svg.transition().duration(700).call(zoomRef.current.transform, target);
  }, [focusKey, projection, size.width, size.height]);

  const k = t.k;
  const hi = new Set(highlight);
  const pinSet = new Set(pins);
  const W = size.width;

  return (
    <div className="sc-map" ref={boxRef}>
      <svg ref={svgRef} width={size.width} height={size.height} role="img" aria-label={tx("地图", 'Map')}>
        <defs>
          {shapes?.regions.flatMap((r) =>
            r.parts
              .filter((p) => p.clip)
              .map((p) => (
                <clipPath key={`c-${r.id}-${p.key}`} id={`sc-clip-${r.id}-${p.key}`}>
                  {p.clip!.above ? (
                    <rect x={-1e4} y={-1e4} width={2e4} height={1e4 + p.clip!.y} />
                  ) : (
                    <rect x={-1e4} y={p.clip!.y} width={2e4} height={1e4} />
                  )}
                </clipPath>
              )),
          )}
        </defs>
        <g transform={t.toString()}>
          <rect x={-W} y={-size.height} width={W * 3} height={size.height * 3} className="sc-sea" />
          {shapes?.background.map((s) => <path key={s.id} d={s.d} className="sc-land" strokeWidth={0.5 / k} />)}
          {shapes?.regions.map((r) => {
            const f = fills[r.id] ?? 'none';
            return (
              <g
                key={r.id}
                className={`sc-region${hi.has(r.id) ? ' sc-region--hi' : ''}`}
                onClick={() => onRegion?.(r.id)}
                style={{ fill: fillColor(f) }}
              >
                {r.parts.map((p) => (
                  <path
                    key={p.key}
                    d={p.d}
                    clipPath={p.clip ? `url(#sc-clip-${r.id}-${p.key})` : undefined}
                    strokeWidth={(hi.has(r.id) ? 2.2 : 0.6) / k}
                  />
                ))}
              </g>
            );
          })}
        </g>
        {shapes?.regions
          .filter((r) => hi.has(r.id) || (k >= 2.2 && pinSet.size === 0))
          .map((r) => {
            const [x, y] = t.apply(r.label);
            return (
              <text key={`l-${r.id}`} x={x} y={y} className={`sc-rlabel${hi.has(r.id) ? ' sc-rlabel--hi' : ''}`}>
                {r.name}
              </text>
            );
          })}
        {projection &&
          dots.map((d) => {
            const [x, y] = t.apply(projection(d.at)!);
            return (
              <g key={d.label}>
                <circle cx={x} cy={y} r={5} style={{ fill: fillColor(d.fill) }} className="sc-dot" />
                {k >= 2.2 && (
                  <text x={x + 8} y={y + 4} className="sc-dlabel">
                    {d.label}
                  </text>
                )}
              </g>
            );
          })}
        {projection &&
          orders
            .filter((o) => o.at[0] < 60)
            .map((o) => {
              const [x, y] = t.apply(projection(o.at)!);
              return (
                <g key={`${o.name}-${o.at.join()}`} className="sc-order">
                  <rect x={x - 8} y={y - 8} width={16} height={16} rx={4} style={{ stroke: o.color }} />
                  {o.icon.length === 1 && (
                    <text x={x} y={y + 4.5} style={{ fill: o.color }}>
                      {o.icon}
                    </text>
                  )}
                </g>
              );
            })}
        {projection &&
          placePins(
            [...pinSet].filter((c) => CITIES[c].at[0] < 60),
            (at) => t.apply(projection(at)!),
            size.width,
            10,
          ).map(({ c, x, y, lx, ly }) => (
            <g key={c} className="sc-pin">
              <circle cx={x} cy={y} r={5} />
              <text x={lx} y={ly}>
                {CITIES[c].name}
              </text>
            </g>
          ))}
      </svg>
      {inset && countries && <Inset which={inset} countries={countries} orders={orders} pins={pins} />}
      <div className="sc-map__hint" aria-hidden="true">{tx('双指缩放 · 点地区看介绍', 'Pinch to zoom · tap a region to read about it')}</div>
    </div>
  );
}

/** Width of a 12px label: Chinese characters are square, Latin letters about half as wide. */
const labelWidth = (text: string) => [...text].reduce((w, ch) => w + (ch > '\u2e7f' ? 12 : 5.8), 0);

/** City labels above their pins, moved below, further up or down when they would cover one another. */
function placePins(cities: string[], at: (lonLat: [number, number]) => [number, number], width: number, gap: number) {
  const placed: { lx: number; ly: number; w: number }[] = [];
  return cities.map((c) => {
    const [x, y] = at(CITIES[c].at);
    const w = labelWidth(CITIES[c].name);
    // Pins outside the view keep their place; the others stay inside its edges.
    const lx = x < 0 || x > width ? x : Math.max(w / 2 + 3, Math.min(width - w / 2 - 3, x));
    const free = (ly: number) => placed.every((p) => Math.abs(p.ly - ly) >= 13 || Math.abs(p.lx - lx) >= (p.w + w) / 2 + 2);
    const ly = [y - gap, y + gap + 9, y - gap - 13, y + gap + 22].find(free) ?? y - gap;
    placed.push({ lx, ly, w });
    return { c, x, y, lx, ly };
  });
}

const INSETS = {
  china: { label: tx('中国', 'China'), code: '156', fit: null as [number, number][] | null, inside: (lon: number) => lon > 60 },
  america: { label: tx('美国', 'United States'), code: '840', fit: [[-124, 25], [-67, 49]] as [number, number][], inside: (lon: number) => lon < -30 },
};

function Inset({ which, countries, orders, pins }: { which: 'china' | 'america'; countries: Map<string, Country>; orders: OrderMark[]; pins: string[] }) {
  const cfg = INSETS[which];
  const land = countries.get(cfg.code)!;
  const W = 120;
  const H = 96;
  const projection = useMemo(
    () =>
      geoMercator().fitExtent(
        [
          [6, 6],
          [W - 6, H - 6],
        ],
        cfg.fit ? { type: 'MultiPoint', coordinates: cfg.fit } : land,
      ),
    [cfg, land],
  );
  const d = geoPath(projection)(land) ?? '';
  const marks = orders.filter((o) => cfg.inside(o.at[0]));
  const cityPins = pins.filter((c) => cfg.inside(CITIES[c].at[0]));
  return (
    <svg className="sc-inset" width={W} height={H} viewBox={`0 0 ${W} ${H}`} role="img" aria-label={tx(`${cfg.label}插图`, `Picture: ${cfg.label}`)}>
      <rect width={W} height={H} className="sc-sea" />
      <path d={d} className="sc-land" strokeWidth={0.6} />
      {marks.map((o) => {
        const [x, y] = projection(o.at)!;
        return (
          <g key={`${o.name}-${o.at.join()}`} className="sc-order">
            <rect x={x - 6} y={y - 6} width={12} height={12} rx={3} style={{ stroke: o.color }} strokeWidth={1} />
            <text x={x} y={y + 3} style={{ fill: o.color }}>
              {o.icon.length === 1 ? o.icon : ''}
            </text>
          </g>
        );
      })}
      {placePins(cityPins, (at) => projection(at)!, W, 6).map(({ c, x, y, lx, ly }) => (
        <g key={c} className="sc-pin">
          <circle cx={x} cy={y} r={3.5} strokeWidth={1.5} />
          <text x={lx} y={ly}>
            {CITIES[c].name}
          </text>
        </g>
      ))}
      <text x={6} y={H - 6} className="sc-inset__label">
        {cfg.label}
      </text>
    </svg>
  );
}
