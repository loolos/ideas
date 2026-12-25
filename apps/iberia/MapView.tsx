import { tx } from '../../shared/i18n';
import { useEffect, useMemo, useRef, useState } from 'react';
import { geoMercator, geoPath, type GeoProjection } from 'd3-geo';
import { select } from 'd3-selection';
import 'd3-transition';
import { zoom as d3zoom, zoomIdentity, type ZoomBehavior, type ZoomTransform } from 'd3-zoom';
import { feature, mesh } from 'topojson-client';
import type { FeatureCollection, Geometry, MultiLineString } from 'geojson';
import type { GeometryCollection, Topology } from 'topojson-specification';
import { EXTENT, FRANCE, RIVERS, type LonLat, type Ring } from './geo';
import { PLACES, type PlaceId } from './places';
import { POLITIES, type PolityId } from './polities';
import type { Era } from './types';

interface World {
  land: FeatureCollection<Geometry>;
  borders: MultiLineString;
}

let cache: World | null = null;
async function loadWorld(): Promise<World> {
  if (cache) return cache;
  const topo = (await import('world-atlas/countries-50m.json')).default as unknown as Topology<{
    countries: GeometryCollection;
  }>;
  const land = feature(topo, topo.objects.countries) as FeatureCollection<Geometry>;
  const borders = mesh(topo, topo.objects.countries, (a, b) => a !== b);
  cache = { land, borders };
  return cache;
}

const MAX_ZOOM = 8;

interface Props {
  era: Era;
  selPolity: PolityId | null;
  selEvent: number | null;
  showBorders: boolean;
  onPolity: (p: PolityId) => void;
  onEvent: (i: number) => void;
}

function ringPath(ring: Ring, projection: GeoProjection): string {
  return 'M' + ring.map((p) => projection(p)!.map((v) => v.toFixed(1)).join(',')).join('L') + 'Z';
}

function linePath(line: Ring, projection: GeoProjection): string {
  return 'M' + line.map((p) => projection(p)!.map((v) => v.toFixed(1)).join(',')).join('L');
}

interface Label {
  key: string;
  x: number;
  y: number;
  text: string;
  cls: string;
  /** Always drawn, even if it overlaps. */
  force?: boolean;
}

/** Greedy label placement: skip a label whose box overlaps one already placed. */
function placeLabels(labels: Label[], width: number, height: number): Label[] {
  const boxes: [number, number, number, number][] = [];
  const out: Label[] = [];
  for (const l of labels) {
    // Rough text width: Chinese characters are square, Latin letters about half as wide.
    const w = l.text.length * tx(12, 6.4) + 2;
    const box: [number, number, number, number] = [l.x - w / 2, l.y - 11, l.x + w / 2, l.y + 4];
    const offscreen = box[2] < 0 || box[0] > width || box[3] < 0 || box[1] > height;
    if (offscreen) continue;
    const hit = boxes.some((b) => box[0] < b[2] && box[2] > b[0] && box[1] < b[3] && box[3] > b[1]);
    if (hit && !l.force) continue;
    boxes.push(box);
    out.push(l);
  }
  return out;
}

export function MapView({ era, selPolity, selEvent, showBorders, onPolity, onEvent }: Props) {
  const boxRef = useRef<HTMLDivElement>(null);
  const svgRef = useRef<SVGSVGElement>(null);
  const zoomRef = useRef<ZoomBehavior<SVGSVGElement, unknown> | null>(null);
  const [size, setSize] = useState({ width: 0, height: 0 });
  const [world, setWorld] = useState<World | null>(cache);
  const [t, setT] = useState<ZoomTransform>(zoomIdentity);

  useEffect(() => {
    let alive = true;
    loadWorld().then((w) => alive && setWorld(w));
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
    if (size.width === 0 || size.height === 0) return null;
    const p = geoMercator().fitExtent(
      [
        [2, 2],
        [size.width - 2, size.height - 2],
      ],
      { type: 'MultiPoint', coordinates: EXTENT },
    );
    return p.clipExtent([
      [-size.width, -size.height],
      [size.width * 2, size.height * 2],
    ]);
  }, [size.width, size.height]);

  const base = useMemo(() => {
    if (!projection || !world) return null;
    const path = geoPath(projection);
    return {
      land: path(world.land) ?? '',
      borders: path(world.borders) ?? '',
      rivers: RIVERS.map((r) => ({ name: r.name, d: linePath(r.line, projection) })),
    };
  }, [projection, world]);

  const areas = useMemo(() => {
    if (!projection) return [];
    const list = [...era.areas, { p: 'france' as const, ring: era.northRing ?? FRANCE, at: [2.4, 43.75] as LonLat, label: era.north }, ...era.africa];
    if (!era.north) list.splice(era.areas.length, 1);
    return list.map((a, i) => ({ ...a, key: `${era.id}-${i}`, d: ringPath(a.ring, projection) }));
  }, [era, projection]);

  useEffect(() => {
    if (!projection) return;
    const svg = select(svgRef.current!);
    const z = d3zoom<SVGSVGElement, unknown>()
      .scaleExtent([1, MAX_ZOOM])
      .translateExtent([
        [0, 0],
        [size.width, size.height],
      ])
      .on('zoom', (e: { transform: ZoomTransform }) => setT(e.transform));
    svg.call(z).on('dblclick.zoom', null);
    zoomRef.current = z;
    return () => {
      svg.on('.zoom', null);
    };
  }, [projection, size.width, size.height]);

  // Fly to the selected event's place.
  const focusPlace = selEvent !== null ? era.events[selEvent]?.place : undefined;
  useEffect(() => {
    if (!projection || !zoomRef.current || !focusPlace) return;
    const [x, y] = projection(PLACES[focusPlace].at)!;
    const svg = select(svgRef.current!);
    const current = svg.property('__zoom') as ZoomTransform | undefined;
    const k = Math.max(current?.k ?? 1, 2.2);
    const target = zoomIdentity.translate(size.width / 2 - k * x, size.height / 2 - k * y).scale(k);
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce) svg.call(zoomRef.current.transform, target);
    else svg.transition().duration(600).call(zoomRef.current.transform, target);
  }, [focusPlace, projection, size.width, size.height]);

  const resetZoom = () => {
    if (!zoomRef.current) return;
    select(svgRef.current!).transition().duration(400).call(zoomRef.current.transform, zoomIdentity);
  };

  const k = t.k;

  // Event pins grouped by place, numbered from 1 in list order.
  const eventPins = useMemo(() => {
    const groups = new Map<PlaceId, number[]>();
    era.events.forEach((e, i) => {
      if (!e.place) return;
      const list = groups.get(e.place) ?? [];
      list.push(i);
      groups.set(e.place, list);
    });
    return [...groups.entries()];
  }, [era]);

  const labels = useMemo(() => {
    if (!projection) return [];
    const list: Label[] = [];
    // Selected event place first, then area labels in reverse paint order (top layers first).
    if (focusPlace) {
      const [x, y] = t.apply(projection(PLACES[focusPlace].at)!);
      list.push({ key: 'ev', x, y: y - 14, text: PLACES[focusPlace].name, cls: 'ib-label ib-label--place', force: true });
    }
    const sel = areas.filter((a) => a.p === selPolity);
    // The bottom layer is usually the main power of the era, so it goes first; then top layers down.
    const others = areas.filter((a) => a.p !== selPolity);
    const rest = others.length ? [others[0], ...others.slice(1).reverse()] : [];
    for (const a of [...sel, ...rest]) {
      if (!a.at) continue;
      if (a.p === 'france' && k < 1.5) continue;
      const [x, y] = t.apply(projection(a.at)!);
      const text = a.label ?? POLITIES[a.p].name;
      const cls = `ib-label${a.p === selPolity ? ' ib-label--sel' : ''}${a.p === 'france' ? ' ib-label--out' : ''}`;
      list.push({ key: a.key, x, y, text, cls });
    }
    if (k >= 2.5 || selPolity) {
      for (const pin of era.pins) {
        if (k < 2.5 && pin.p !== selPolity) continue;
        const [x, y] = t.apply(projection(PLACES[pin.place].at)!);
        list.push({ key: `pin-${pin.place}`, x: x, y: y + 20, text: PLACES[pin.place].name, cls: 'ib-label ib-label--small' });
      }
    }
    return placeLabels(list, size.width, size.height);
  }, [areas, era.pins, focusPlace, k, projection, selPolity, size.width, size.height, t]);

  const dim = (p: PolityId) => selPolity !== null && p !== selPolity && p !== 'france';

  return (
    <div className="ib-map" ref={boxRef}>
      <svg ref={svgRef} width={size.width} height={size.height} role="img" aria-label={tx(`${era.snapshot}的伊比利亚半岛形势图`, `Map of the Iberian Peninsula, ${era.snapshot}`)}>
        <defs>
          <clipPath id="ib-land-clip">
            <path d={base?.land ?? ''} transform={t.toString()} />
          </clipPath>
        </defs>
        <rect width={size.width} height={size.height} className="ib-sea" />
        <g transform={t.toString()}>
          <path d={base?.land ?? ''} className="ib-land" />
        </g>
        <g clipPath="url(#ib-land-clip)">
          <g transform={t.toString()}>
            {areas.map((a) => {
              const pol = POLITIES[a.p];
              return (
                <path
                  key={a.key}
                  d={a.d}
                  className={`ib-area${a.p === selPolity ? ' ib-area--sel' : ''}${pol.kind === 'people' ? ' ib-area--people' : ''}`}
                  style={{ fill: pol.color, opacity: dim(a.p) ? 0.3 : undefined }}
                  strokeWidth={(a.p === selPolity ? 2 : 0.9) / k}
                  onClick={() => a.p !== 'france' && onPolity(a.p)}
                />
              );
            })}
          </g>
        </g>
        <g transform={t.toString()} className="ib-lines">
          {base?.rivers.map((r) => <path key={r.name} d={r.d} className="ib-river" strokeWidth={1.3 / k} />)}
          {showBorders && base && <path d={base.borders} className="ib-modern" strokeWidth={1.4 / k} strokeDasharray={`${4 / k} ${3 / k}`} />}
          <path d={base?.land ?? ''} className="ib-coast" strokeWidth={0.8 / k} />
        </g>
        {projection &&
          era.pins.map((pin) => {
            const [x, y] = t.apply(projection(PLACES[pin.place].at)!);
            const r = 4.5;
            return (
              <rect
                key={pin.place}
                x={x - r}
                y={y - r}
                width={r * 2}
                height={r * 2}
                className={`ib-pin${dim(pin.p) ? ' ib-pin--dim' : ''}`}
                style={{ fill: POLITIES[pin.p].color }}
                onClick={() => onPolity(pin.p)}
              />
            );
          })}
        {projection &&
          eventPins.map(([place, idx]) => {
            const [x, y] = t.apply(projection(PLACES[place].at)!);
            const sel = selEvent !== null && idx.includes(selEvent);
            const text = idx.length > 2 ? `${idx[0] + 1}+` : idx.map((i) => i + 1).join('·');
            const w = Math.max(20, text.length * 7.5 + 8);
            return (
              <g
                key={place}
                className={`ib-ev${sel ? ' ib-ev--sel' : ''}`}
                transform={`translate(${x},${y})`}
                onClick={() => onEvent(sel ? idx[(idx.indexOf(selEvent!) + 1) % idx.length] : idx[0])}
              >
                <rect x={-w / 2} y={-10} width={w} height={20} rx={10} />
                <text y={4.5}>{text}</text>
              </g>
            );
          })}
        {labels.map((l) => (
          <text key={l.key} x={l.x} y={l.y} className={l.cls}>
            {l.text}
          </text>
        ))}
      </svg>
      {k > 1.05 && (
        <button type="button" className="ib-map__reset" onClick={resetZoom} aria-label={tx("还原地图", 'Reset map')}>
          ⤢
        </button>
      )}
      <div className="ib-map__snap" aria-hidden="true">
        {era.snapshot}
      </div>
    </div>
  );
}
