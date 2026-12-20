/* global process, console */
// Builds terrain.json for the 行商 map from Natural Earth 1:10m data (public domain,
// https://www.naturalearthdata.com/), using the GeoJSON copies in
// https://github.com/nvkelso/natural-earth-vector/tree/master/geojson.
//
//   node apps/xingshang/geo/make-terrain.mjs <folder with the .geojson files>
//
// Needs: ne_10m_geography_regions_polys, ne_10m_rivers_lake_centerlines, ne_10m_lakes,
// ne_10m_geography_regions_elevation_points. Output is clipped to the map area,
// projected with the same projection as MapView.tsx, simplified and rounded.
import { readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const src = process.argv[2];
if (!src) throw new Error('usage: make-terrain.mjs <folder>');
const load = (n) => JSON.parse(readFileSync(join(src, `${n}.geojson`), 'utf8'));

const W = 56, E = 118, S = 27, N = 51;
// Keep in step with project() in MapView.tsx.
const K = 24;
const COS = 0.766;
const project = ([lon, lat]) => [(lon - 63) * COS * K, (46 - lat) * K];
const inBox = ([lon, lat]) => lon >= W && lon <= E && lat >= S && lat <= N;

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
    const len = Math.hypot(dx, dy) || 1;
    let best = -1, bi = -1;
    for (let i = a + 1; i < b; i++) {
      const d = Math.abs(dy * pts[i][0] - dx * pts[i][1] + x2 * y1 - y2 * x1) / len;
      if (d > best) { best = d; bi = i; }
    }
    if (best > tol) { keep[bi] = 1; stack.push([a, bi], [bi, b]); }
  }
  return pts.filter((_, i) => keep[i]);
}
const r1 = (v) => Math.round(v * 10) / 10;
const ring = (coords, closed, tol = 0.35) => {
  const all = coords.map(project);
  // A closed ring starts and ends on the same point, so simplify its two halves separately.
  const mid = Math.floor(all.length / 2);
  const kept = closed ? [...simplify(all.slice(0, mid + 1), tol), ...simplify(all.slice(mid), tol).slice(1)] : simplify(all, tol);
  const p = kept.map(([x, y]) => [r1(x), r1(y)]);
  if (p.length < (closed ? 3 : 2)) return '';
  return 'M' + p.map(([x, y]) => `${x},${y}`).join('L') + (closed ? 'Z' : '');
};
const polys = (g) => (g.type === 'Polygon' ? [g.coordinates] : g.type === 'MultiPolygon' ? g.coordinates : []);
const lines = (g) => (g.type === 'LineString' ? [g.coordinates] : g.type === 'MultiLineString' ? g.coordinates : []);
const touches = (g) => [...polys(g).flat(2), ...lines(g).flat()].some(inBox);
const centroid = (g) => {
  let best = null;
  for (const poly of polys(g)) if (!best || poly[0].length > best.length) best = poly[0];
  const xs = best.map(project);
  return [r1(xs.reduce((a, p) => a + p[0], 0) / xs.length), r1(xs.reduce((a, p) => a + p[1], 0) / xs.length)];
};

// Plain simplified-Chinese names, plus the Tang-era names players will meet in the game.
const RENAME = {
  天山山脈: '天山',
  帕米爾高原: '帕米尔高原（葱岭）',
  興都庫什山脈: '兴都库什山',
  卡拉庫姆沙漠: '卡拉库姆沙漠',
  鄂爾多斯沙漠: '鄂尔多斯沙漠',
  盧特沙漠: '卢特沙漠',
  唐努烏拉山脈: '唐努乌拉山',
  克佩特山脈: '科佩特山',
  蘇萊曼山脈: '苏莱曼山',
  基爾塔爾山脈: '基尔塔尔山',
  大漠: '戈壁',
  昆仑山脉: '昆仑山',
  阿尔金山脉: '阿尔金山',
  阿尔泰山脉: '阿尔泰山',
  喀喇昆仑山脉: '喀喇昆仑山',
  费尔干纳盆地: '费尔干纳盆地（拔汗那）',
  哈薩克草原: '哈萨克草原',
};
const KINDS = { Desert: 'desert', 'Range/mtn': 'range', Basin: 'basin', Plateau: 'plateau', Valley: 'valley', Geoarea: 'area', Plain: 'plain' };
const SKIP = new Set(['西伯利亚', '旁遮普地区', '中央平原', '印度次大陸', '俾路支斯坦']);

const regions = [];
for (const f of load('ne_10m_geography_regions_polys').features) {
  const p = f.properties;
  const kind = KINDS[p.FEATURECLA];
  if (!kind || !p.NAME_ZH || SKIP.has(p.NAME_ZH) || !touches(f.geometry)) continue;
  const fill = kind === 'desert' || kind === 'range' || kind === 'valley';
  const d = fill ? polys(f.geometry).map((poly) => poly.map((r) => ring(r, true, 0.5)).join('')).join('') : '';
  regions.push({ n: RENAME[p.NAME_ZH] ?? p.NAME_ZH, k: kind, r: p.SCALERANK, at: centroid(f.geometry), ...(d ? { d } : {}) });
}

const RIVER_ZH = {
  Huang: '黄河', Zarafshon: '泽拉夫尚河', Toxkan: '托什干河', Tarim: '塔里木河', Yarkant: '叶尔羌河', Aksu: '阿克苏河', Hotan: '和田河',
  'Amu  Darya': '阿姆河（乌浒水）', 'Syr  Darya': '锡尔河（药杀水）', Zeravshan: '泽拉夫尚河', Ile: '伊犁河', Wei: '渭河',
  Konqi: '孔雀河', Qarqan: '车尔臣河', Naryn: '纳伦河', Ruo: '弱水', Heihe: '黑河', Shule: '疏勒河', 'Hei He': '黑河',
};
const rivers = [];
for (const f of load('ne_10m_rivers_lake_centerlines').features) {
  const p = f.properties;
  if (p.scalerank > 8 || !touches(f.geometry)) continue;
  const d = lines(f.geometry).map((l) => ring(l, false, 0.3)).join('');
  if (!d) continue;
  const name = RIVER_ZH[p.name];
  let at;
  if (name) {
    const longest = lines(f.geometry).sort((a, b) => b.length - a.length)[0];
    const [x, y] = project(longest[Math.floor(longest.length / 2)]);
    at = [r1(x), r1(y)];
  }
  rivers.push({ d, r: p.scalerank, ...(name ? { n: name, at } : {}) });
}

const lakes = [];
for (const f of load('ne_10m_lakes').features) {
  const p = f.properties;
  if (p.scalerank > 9 || !touches(f.geometry)) continue;
  const d = polys(f.geometry).map((poly) => poly.map((r) => ring(r, true, 0.3)).join('')).join('');
  if (!d) continue;
  lakes.push({ d, ...(p.name_zh && p.scalerank <= 6 ? { n: p.name_zh, at: centroid(f.geometry) } : {}) });
}

const peaks = [];
for (const f of load('ne_10m_geography_regions_elevation_points').features) {
  const p = f.properties;
  if (!p.name_zh || !inBox(f.geometry.coordinates)) continue;
  const [x, y] = project(f.geometry.coordinates);
  peaks.push({ n: p.name_zh, e: p.elevation, at: [r1(x), r1(y)], r: p.scalerank, k: p.featurecla });
}

const out = { source: 'Natural Earth 1:10m (public domain)', regions, rivers, lakes, peaks };
const file = join(dirname(fileURLToPath(import.meta.url)), 'terrain.json');
writeFileSync(file, JSON.stringify(out));
console.log(file, (JSON.stringify(out).length / 1024).toFixed(0), 'KB', regions.length, rivers.length, lakes.length, peaks.length);
