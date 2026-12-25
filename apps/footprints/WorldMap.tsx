import { tx } from '../../shared/i18n';
import { useEffect, useMemo, useRef, useState } from 'react';
import { geoNaturalEarth1, geoPath, type GeoProjection } from 'd3-geo';
import { select } from 'd3-selection';
import 'd3-transition';
import { zoom as d3zoom, zoomIdentity, type ZoomBehavior, type ZoomTransform } from 'd3-zoom';
import { feature } from 'topojson-client';
import type { Feature, FeatureCollection, Geometry } from 'geojson';
import type { Topology, GeometryCollection } from 'topojson-specification';
import type { Place } from './data/places';

export interface MapDot {
  place: Place;
  color: string;
  /** Radius on screen, in px. */
  size: number;
  faded?: boolean;
}

export interface MapRoute {
  points: Place[];
  color: string;
  dashed?: boolean;
}

interface Props {
  dots: MapDot[];
  routes?: MapRoute[];
  /** ISO numeric codes of countries to tint. */
  visited: Set<string>;
  /** Places to fit on screen; empty means the whole world. */
  focus: Place[];
  selected?: string | null;
  /** Show every dot's name, not only when zoomed in. */
  labels?: boolean;
  onSelect: (id: string) => void;
}

type CountryFeature = Feature<Geometry, { name: string }>;

let geoCache: CountryFeature[] | null = null;
async function loadCountries(): Promise<CountryFeature[]> {
  if (geoCache) return geoCache;
  const topo = (await import('world-atlas/countries-50m.json')).default as unknown as Topology<{
    countries: GeometryCollection<{ name: string }>;
  }>;
  const fc = feature(topo, topo.objects.countries) as FeatureCollection<Geometry, { name: string }>;
  // Antarctica takes a lot of room and nobody went there.
  geoCache = fc.features.filter((f) => f.id !== '010');
  return geoCache;
}

const MAX_ZOOM = 80;

function fitWorld(width: number, height: number, countries: CountryFeature[]): GeoProjection {
  return geoNaturalEarth1().fitExtent(
    [
      [8, 8],
      [width - 8, height - 8],
    ],
    { type: 'FeatureCollection', features: countries },
  );
}

/** Zoom transform that frames the given places, or the whole map when there are none. */
function frame(places: Place[], projection: GeoProjection, width: number, height: number): ZoomTransform {
  if (places.length === 0) return zoomIdentity;
  const pts = places.map((p) => projection([p.lon, p.lat])!);
  const xs = pts.map((p) => p[0]);
  const ys = pts.map((p) => p[1]);
  const [x0, x1, y0, y1] = [Math.min(...xs), Math.max(...xs), Math.min(...ys), Math.max(...ys)];
  // A single city still gets a region around it.
  const dx = Math.max(x1 - x0, width / 60);
  const dy = Math.max(y1 - y0, height / 60);
  const k = Math.min(MAX_ZOOM, 0.7 / Math.max(dx / width, dy / height));
  const cx = (x0 + x1) / 2;
  const cy = (y0 + y1) / 2;
  return zoomIdentity.translate(width / 2 - k * cx, height / 2 - k * cy).scale(k);
}

export function WorldMap({ dots, routes = [], visited, focus, selected, labels, onSelect }: Props) {
  const boxRef = useRef<HTMLDivElement>(null);
  const svgRef = useRef<SVGSVGElement>(null);
  const zoomRef = useRef<ZoomBehavior<SVGSVGElement, unknown> | null>(null);
  const [size, setSize] = useState({ width: 0, height: 0 });
  const [countries, setCountries] = useState<CountryFeature[] | null>(geoCache);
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

  const projection = useMemo(
    () => (countries && size.width > 0 ? fitWorld(size.width, size.height, countries) : null),
    [countries, size.width, size.height],
  );

  const shapes = useMemo(() => {
    if (!projection || !countries) return [];
    const path = geoPath(projection);
    return countries.map((f) => ({ id: String(f.id), d: path(f) ?? '' }));
  }, [projection, countries]);

  // Zoom and pan.
  useEffect(() => {
    if (!projection) return;
    const svg = select(svgRef.current!);
    const z = d3zoom<SVGSVGElement, unknown>()
      .scaleExtent([1, MAX_ZOOM])
      .translateExtent([
        [-size.width * 0.25, -size.height * 0.25],
        [size.width * 1.25, size.height * 1.25],
      ])
      .on('zoom', (e: { transform: ZoomTransform }) => setT(e.transform));
    svg.call(z).on('dblclick.zoom', null);
    zoomRef.current = z;
    return () => {
      svg.on('.zoom', null);
    };
  }, [projection, size.width, size.height]);

  // Fly to whatever should be in view.
  const focusKey = focus.map((p) => p.id).join(',');
  useEffect(() => {
    if (!projection || !zoomRef.current) return;
    const target = frame(focus, projection, size.width, size.height);
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const svg = select(svgRef.current!);
    if (reduce) svg.call(zoomRef.current.transform, target);
    else svg.transition().duration(700).call(zoomRef.current.transform, target);
    // focus is tracked through focusKey.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [focusKey, projection, size.width, size.height]);

  const k = t.k;
  const project = (p: Place) => projection!([p.lon, p.lat])!;
  const showAll = labels || k >= 6;

  return (
    <div className="fp-map" ref={boxRef}>
      {!projection && <div className="fp-map__loading">{tx('地圖載入中…', 'Loading map…')}</div>}
      <svg ref={svgRef} width={size.width} height={size.height} role="img" aria-label={tx("旅行足跡地圖", 'Travel map')}>
        {projection && (
          <g transform={t.toString()}>
            <g className="fp-map__land">
              {shapes.map((s) => (
                <path key={s.id} d={s.d} className={visited.has(s.id) ? 'is-visited' : undefined} />
              ))}
            </g>
            {routes.map((r, i) => (
              <polyline
                key={i}
                className="fp-map__route"
                points={r.points.map((p) => project(p).join(',')).join(' ')}
                stroke={r.color}
                strokeWidth={2.2 / k}
                strokeDasharray={r.dashed ? `${5 / k} ${4 / k}` : undefined}
              />
            ))}
          </g>
        )}
        {projection && (
          <g className="fp-map__dots">
            {dots.map(({ place, color, size: r, faded }) => {
              const [x, y] = t.apply(project(place));
              const isSel = place.id === selected;
              return (
                <g
                  key={place.id}
                  className={'fp-map__dot' + (faded ? ' is-faded' : '') + (isSel ? ' is-selected' : '')}
                  transform={`translate(${x},${y})`}
                  onClick={() => onSelect(place.id)}
                >
                  <circle r={16} className="fp-map__hit" />
                  <circle r={isSel ? r + 2 : r} fill={color} strokeWidth={1.5} />
                  {(showAll || isSel) && (
                    <text x={r + 3} y={4}>
                      {place.name}
                    </text>
                  )}
                </g>
              );
            })}
          </g>
        )}
      </svg>
    </div>
  );
}
