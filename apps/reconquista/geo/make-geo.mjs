/* global console, URL */
// Builds the maps of both levels: the coast and the grid of hexagons that show who holds what.
// geo.json is the peninsula, north.json the mountains around Covadonga.
//
//   node apps/reconquista/geo/make-geo.mjs
//
// Source: Natural Earth 1:50m and 1:10m (public domain) from the world-atlas package. Run it again
// only to change the map area or the size of the hexagons.
import { readFileSync, writeFileSync } from 'node:fs';
import { geoContains, geoPath, geoTransform } from 'd3-geo';
import { feature } from 'topojson-client';

const merc = (lat) => (Math.log(Math.tan(Math.PI / 4 + (lat * Math.PI) / 360)) * 180) / Math.PI;
const unmerc = (m) => (Math.atan(Math.exp((m * Math.PI) / 180)) * 360) / Math.PI - 90;

function build({ file, scale, west, east, south, north, width, hex, keep }) {
  const topo = JSON.parse(readFileSync(new URL(`../../../node_modules/world-atlas/countries-${scale}.json`, import.meta.url), 'utf8'));
  const countries = feature(topo, topo.objects.countries).features;
  const k = width / (east - west);
  const top = merc(north);
  const height = Math.round((top - merc(south)) * k);

  const near = (f) => {
    const b = geoPath().bounds(f);
    return b[0][0] < east + 1 && b[1][0] > west - 1 && b[0][1] < north + 1 && b[1][1] > south - 1;
  };
  const project = geoTransform({
    point(lon, lat) {
      this.stream.point((lon - west) * k, (top - merc(Math.max(20, Math.min(70, lat)))) * k);
    },
  });
  // Only the pieces of coast that touch the map, rounded to a tenth.
  const land = countries
    .filter(near)
    .flatMap((f) => (geoPath(project)(f) ?? '').split(/(?=M)/))
    .map((d) => d.replace(/-?\d+\.?\d*/g, (n) => String(Math.round(Number(n) * 10) / 10)))
    .filter((d) => {
      const pts = [...d.matchAll(/(-?[\d.]+),(-?[\d.]+)/g)].map((m) => [Number(m[1]), Number(m[2])]);
      return pts.length > 5 && pts.some(([x, y]) => x > -20 && x < width + 20 && y > -20 && y < height + 20);
    })
    .join('');

  const iberia = countries.filter((f) => ['Spain', 'Portugal', 'Gibraltar', 'Andorra'].includes(f.properties.name));
  const cells = [];
  const dx = hex * Math.sqrt(3);
  for (let row = 0; row * hex * 1.5 < height + hex; row++) {
    for (let col = 0; col * dx < width + dx; col++) {
      const x = col * dx + (row % 2 ? dx / 2 : 0);
      const y = row * hex * 1.5;
      const at = [west + x / k, unmerc(top - y / k)];
      if (!keep(at)) continue;
      if (iberia.some((f) => geoContains(f, at))) cells.push([Math.round(x * 10) / 10, Math.round(y * 10) / 10]);
    }
  }
  const out = { west, top, k, width, height, hex, land, cells };
  writeFileSync(new URL(`./${file}`, import.meta.url), JSON.stringify(out) + '\n');
  console.log(`${file}: ${cells.length} cells, ${height} high, ${JSON.stringify(out).length} bytes`);
}

build({
  file: 'geo.json',
  scale: '50m',
  west: -9.6,
  east: 3.45,
  south: 35.85,
  north: 43.9,
  width: 400,
  hex: 7.6,
  // Mainland only: no Balearic Islands, no Ceuta or Melilla.
  keep: ([lon, lat]) => lat >= 35.95 && !(lon > 1 && lat < 40.3),
});
build({ file: 'north.json', scale: '10m', west: -6.75, east: -3.65, south: 42.3, north: 43.95, width: 400, hex: 6.4, keep: () => true });
