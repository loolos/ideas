/* global process, console */
// Builds the maps of the later levels: land, mountains and big rivers (and deserts and lakes for level 3).
//
//   node apps/xingshang/venice/geo/make-sea.mjs <folder with Natural Earth .geojson files> [tea]
//
// Without `tea` it writes sea.json for level 2; with it, ../../tea/geo/road.json for level 3.
//
// Land comes from the world-atlas package (Natural Earth 1:10m, public domain). The folder needs
// ne_10m_geography_regions_polys and ne_10m_rivers_lake_centerlines (and ne_10m_lakes for level 3), see ../../geo/make-terrain.mjs.
import { readFileSync, writeFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { feature } from 'topojson-client';

const src = process.argv[2];
if (!src) throw new Error('usage: make-sea.mjs <folder>');
const load = (n) => JSON.parse(readFileSync(join(src, `${n}.geojson`), 'utf8'));
const world = createRequire(import.meta.url)('world-atlas/land-10m.json');

// Drawn area, a little larger than what the map lets you pan to.
const tea = process.argv[3] === 'tea';
const [W, E, S, N] = tea ? [88, 137, 16, 54] : [3, 43, 26, 50];
// Keep in step with project() in SeaMap.tsx and RoadMap.tsx.
const K = 24;
const [COS, LON0] = tea ? [0.777, 112] : [0.788, 20];
const project = ([lon, lat]) => [(lon - LON0) * COS * K, (46 - lat) * K];

/** Sutherland-Hodgman clip of a ring to the box. */
function clip(ring) {
  const edges = [
    [(p) => p[0] >= W, (a, b) => [W, a[1] + ((b[1] - a[1]) * (W - a[0])) / (b[0] - a[0])]],
    [(p) => p[0] <= E, (a, b) => [E, a[1] + ((b[1] - a[1]) * (E - a[0])) / (b[0] - a[0])]],
    [(p) => p[1] >= S, (a, b) => [a[0] + ((b[0] - a[0]) * (S - a[1])) / (b[1] - a[1]), S]],
    [(p) => p[1] <= N, (a, b) => [a[0] + ((b[0] - a[0]) * (N - a[1])) / (b[1] - a[1]), N]],
  ];
  let out = ring;
  for (const [inside, cut] of edges) {
    const pts = out;
    out = [];
    for (let i = 0; i < pts.length; i++) {
      const a = pts[(i + pts.length - 1) % pts.length];
      const b = pts[i];
      if (inside(b)) {
        if (!inside(a)) out.push(cut(a, b));
        out.push(b);
      } else if (inside(a)) out.push(cut(a, b));
    }
    if (!out.length) return [];
  }
  return out;
}

function simplify(pts, tol) {
  if (pts.length < 3) return pts;
  const keep = new Uint8Array(pts.length);
  keep[0] = keep[pts.length - 1] = 1;
  const stack = [[0, pts.length - 1]];
  while (stack.length) {
    const [a, b] = stack.pop();
    const [x1, y1] = pts[a];
    const [x2, y2] = pts[b];
    const dx = x2 - x1, dy = y2 - y1;
    const len = Math.hypot(dx, dy);
    let best = -1, bi = -1;
    for (let i = a + 1; i < b; i++) {
      const d = len ? Math.abs(dy * pts[i][0] - dx * pts[i][1] + x2 * y1 - y2 * x1) / len : Math.hypot(pts[i][0] - x1, pts[i][1] - y1);
      if (d > best) { best = d; bi = i; }
    }
    if (best > tol) { keep[bi] = 1; stack.push([a, bi], [bi, b]); }
  }
  return pts.filter((_, i) => keep[i]);
}
const r1 = (v) => Math.round(v * 10) / 10;
const area = (p) => Math.abs(p.reduce((a, [x, y], i) => { const [u, v] = p[(i + 1) % p.length]; return a + x * v - u * y; }, 0)) / 2;
const path = (pts, close) => 'M' + pts.map(([x, y]) => `${r1(x)},${r1(y)}`).join('L') + (close ? 'Z' : '');
const ringPath = (ring, tol, minArea) => {
  const c = clip(ring);
  if (c.length < 3) return '';
  const p = simplify(c.map(project), tol);
  return p.length < 3 || area(p) < minArea ? '' : path(p, true);
};
const polys = (g) => (g.type === 'Polygon' ? [g.coordinates] : g.type === 'MultiPolygon' ? g.coordinates : []);
const lines = (g) => (g.type === 'LineString' ? [g.coordinates] : g.type === 'MultiLineString' ? g.coordinates : []);
const inBox = ([lon, lat]) => lon >= W && lon <= E && lat >= S && lat <= N;

let land = '';
for (const f of feature(world, world.objects.land).features ?? [feature(world, world.objects.land)])
  for (const poly of polys(f.geometry)) for (const ring of poly) land += ringPath(ring, tea ? 0.5 : 0.3, tea ? 3 : 0.8);

let ranges = '';
for (const f of load('ne_10m_geography_regions_polys').features)
  if (f.properties.FEATURECLA === 'Range/mtn') for (const poly of polys(f.geometry)) ranges += ringPath(poly[0], 0.6, 4);

let rivers = '';
for (const f of load('ne_10m_rivers_lake_centerlines').features) {
  if (f.properties.scalerank > 5 || !f.geometry) continue;
  for (const l of lines(f.geometry)) {
    // Cut at the box edge, so nothing trails off the map.
    let run = [];
    const flush = () => { if (run.length > 1) rivers += path(simplify(run.map(project), 0.4), false); run = []; };
    for (const p of l) if (inBox(p)) run.push(p); else flush();
    flush();
  }
}

let deserts = '';
let lakes = '';
if (tea) {
  for (const f of load('ne_10m_geography_regions_polys').features)
    if (f.properties.FEATURECLA === 'Desert') for (const poly of polys(f.geometry)) deserts += ringPath(poly[0], 0.8, 20);
  for (const f of load('ne_10m_lakes').features) if (f.properties.scalerank <= 6) for (const poly of polys(f.geometry)) lakes += ringPath(poly[0], 0.4, 4);
}

const out = { source: 'Natural Earth 1:10m (public domain)', land, ranges, rivers, ...(tea ? { deserts, lakes } : {}) };
const file = join(dirname(fileURLToPath(import.meta.url)), tea ? '../../tea/geo/road.json' : 'sea.json');
writeFileSync(file, JSON.stringify(out));
console.log(file, (JSON.stringify(out).length / 1024).toFixed(0), 'KB', land.length, ranges.length, rivers.length);
