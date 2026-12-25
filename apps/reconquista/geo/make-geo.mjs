/* global console, URL */
// Builds geo.json: the coast and the grid of hexagons that show who holds what.
//
//   node apps/reconquista/geo/make-geo.mjs
//
// Source: Natural Earth 1:50m (public domain) from the world-atlas package. Run it again
// only to change the map area or the size of the hexagons.
import { readFileSync, writeFileSync } from 'node:fs';
import { geoContains, geoPath, geoTransform } from 'd3-geo';
import { feature } from 'topojson-client';

const topo = JSON.parse(readFileSync(new URL('../../../node_modules/world-atlas/countries-50m.json', import.meta.url), 'utf8'));
const countries = feature(topo, topo.objects.countries).features;

const WEST = -9.6, EAST = 3.45, SOUTH = 35.85, NORTH = 43.9;
const WIDTH = 400;
const HEX = 7.6;
const merc = (lat) => (Math.log(Math.tan(Math.PI / 4 + (lat * Math.PI) / 360)) * 180) / Math.PI;
const unmerc = (m) => (Math.atan(Math.exp((m * Math.PI) / 180)) * 360) / Math.PI - 90;
const k = WIDTH / (EAST - WEST);
const top = merc(NORTH);
const height = Math.round((top - merc(SOUTH)) * k);

const near = (f) => {
  const b = geoPath().bounds(f);
  return b[0][0] < EAST + 1 && b[1][0] > WEST - 1 && b[0][1] < NORTH + 1 && b[1][1] > SOUTH - 1;
};
const project = geoTransform({
  point(lon, lat) {
    this.stream.point((lon - WEST) * k, (top - merc(Math.max(20, Math.min(70, lat)))) * k);
  },
});
// Only the pieces of coast that touch the map, rounded to a tenth.
const land = countries
  .filter(near)
  .flatMap((f) => (geoPath(project)(f) ?? '').split(/(?=M)/))
  .map((d) => d.replace(/-?\d+\.?\d*/g, (n) => String(Math.round(Number(n) * 10) / 10)))
  .filter((d) => {
    const pts = [...d.matchAll(/(-?[\d.]+),(-?[\d.]+)/g)].map((m) => [Number(m[1]), Number(m[2])]);
    return pts.length > 5 && pts.some(([x, y]) => x > -20 && x < WIDTH + 20 && y > -20 && y < height + 20);
  })
  .join('');

const iberia = countries.filter((f) => ['Spain', 'Portugal', 'Gibraltar', 'Andorra'].includes(f.properties.name));
const cells = [];
const dx = HEX * Math.sqrt(3);
for (let row = 0; row * HEX * 1.5 < height + HEX; row++) {
  for (let col = 0; col * dx < WIDTH + dx; col++) {
    const x = col * dx + (row % 2 ? dx / 2 : 0);
    const y = row * HEX * 1.5;
    const at = [WEST + x / k, unmerc(top - y / k)];
    // Mainland only: no Balearic Islands, no Ceuta or Melilla.
    if (at[1] < 35.95 || (at[0] > 1 && at[1] < 40.3)) continue;
    if (iberia.some((f) => geoContains(f, at))) cells.push([Math.round(x * 10) / 10, Math.round(y * 10) / 10]);
  }
}
const out = { west: WEST, top, k, width: WIDTH, height, hex: HEX, land, cells };
writeFileSync(new URL('./geo.json', import.meta.url), JSON.stringify(out) + '\n');
console.log(`${cells.length} cells, ${height} high, ${JSON.stringify(out).length} bytes`);
