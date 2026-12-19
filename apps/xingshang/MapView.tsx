import { memo } from 'react';
import { CITIES, LEG_VIA } from './data';

// Simple equirectangular projection, squeezed east-west for latitude ~40°N.
const K = 24;
const COS = 0.766;
export const project = (lon: number, lat: number): [number, number] => [(lon - 63) * COS * K, (46 - lat) * K];

const pts = (list: [number, number][]) => list.map(([lo, la]) => project(lo, la).map((v) => v.toFixed(1)).join(',')).join(' ');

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

// Hand-placed terrain outlines (lon, lat). Rough, for a sense of place only.
const DESERTS: { name?: string; at?: [number, number]; poly: [number, number][] }[] = [
  {
    name: '塔克拉玛干',
    at: [83.2, 38.9],
    poly: [
      [77.6, 39.0],
      [79.5, 40.3],
      [82, 40.8],
      [85, 40.9],
      [87.6, 40.3],
      [88.8, 39.2],
      [87.5, 38.0],
      [84.5, 37.3],
      [81.2, 37.1],
      [78.6, 37.7],
    ],
  },
  {
    name: '莫贺延碛',
    at: [94.6, 41.55],
    poly: [
      [92.6, 42.2],
      [95.6, 42.0],
      [97.2, 41.2],
      [96.2, 40.75],
      [93.2, 41.0],
    ],
  },
  {
    poly: [
      [89.6, 40.8],
      [92.5, 40.6],
      [93.6, 39.9],
      [91.2, 39.6],
      [89.3, 40.0],
    ],
  },
  {
    name: '戈壁',
    at: [102.5, 41.6],
    poly: [
      [97.5, 43.5],
      [104, 43.3],
      [108, 42.2],
      [107, 40.7],
      [103, 40.3],
      [99, 41.3],
    ],
  },
  {
    poly: [
      [101.8, 39.8],
      [104.6, 39.3],
      [105.2, 38.3],
      [103.4, 38.6],
      [101.6, 39.2],
    ],
  },
];

const RANGES: { name?: string; at?: [number, number]; line: [number, number][] }[] = [
  {
    name: '天山',
    at: [84.5, 43.45],
    line: [
      [70.8, 41.4],
      [74.5, 40.9],
      [77.5, 41.6],
      [80.5, 42.1],
      [83.5, 42.6],
      [86.5, 43.2],
      [89, 43.5],
      [92, 43.4],
      [94.7, 43.4],
    ],
  },
  {
    name: '昆仑山',
    at: [84.5, 35.7],
    line: [
      [75.6, 37.0],
      [78.5, 36.4],
      [82, 36.1],
      [86, 36.1],
      [90, 36.5],
      [93.5, 36.4],
    ],
  },
  {
    name: '祁连山',
    at: [97.2, 38.1],
    line: [
      [94.5, 39.2],
      [97, 39.0],
      [99.3, 38.4],
      [101.5, 37.6],
      [102.8, 37.0],
    ],
  },
  {
    name: '葱岭',
    at: [74.3, 37.5],
    line: [
      [72.2, 39.4],
      [73.8, 39.3],
      [74.8, 38.6],
      [75.1, 37.8],
      [74.6, 37.0],
    ],
  },
  {
    line: [
      [68.5, 39.2],
      [70.2, 39.4],
      [72.1, 39.6],
    ],
  },
  {
    name: '秦岭',
    at: [106.4, 33.5],
    line: [
      [104.2, 34.1],
      [106, 33.9],
      [108, 33.8],
      [110.3, 34.0],
    ],
  },
  {
    line: [
      [103, 35.3],
      [105.2, 35.6],
      [106.4, 35.3],
    ],
  },
];

const RIVERS: [number, number][][] = [
  // Yellow River
  [
    [99.5, 35.3],
    [101.7, 36.0],
    [103.8, 36.1],
    [104.9, 37.1],
    [105.9, 38.0],
    [106.6, 39.4],
    [107.8, 40.6],
    [110.5, 40.4],
    [111.1, 38.6],
    [110.6, 36.4],
    [110.3, 34.6],
    [112, 34.8],
  ],
  // Wei River
  [
    [104.6, 34.9],
    [107.2, 34.4],
    [110.2, 34.6],
  ],
  // Tarim
  [
    [76.2, 39.6],
    [79.3, 40.5],
    [82, 41.0],
    [84.6, 41.1],
    [87.2, 40.6],
    [88.4, 39.8],
  ],
  // Zarafshan
  [
    [70.4, 39.4],
    [68.4, 39.5],
    [66.4, 39.7],
    [64.6, 39.8],
  ],
  // Syr Darya
  [
    [73.2, 40.9],
    [71.4, 40.95],
    [69.6, 40.3],
    [68.6, 40.9],
    [67.6, 42.2],
  ],
];

const REGION_LABELS: { name: string; at: [number, number] }[] = [
  { name: '河西走廊', at: [99.2, 39.9] },
  { name: '吐蕃', at: [96, 34.6] },
  { name: '突骑施', at: [76.5, 43.6] },
  { name: '粟特', at: [67.3, 40.75] },
  { name: '大食', at: [64.8, 37.8] },
  { name: '唐', at: [107.3, 36.6] },
];

/** Little ^ marks along a mountain line. */
function ridge(line: [number, number][]): string {
  const p = line.map(([lo, la]) => project(lo, la));
  let d = '';
  for (let i = 1; i < p.length; i++) {
    const [x0, y0] = p[i - 1];
    const [x1, y1] = p[i];
    const len = Math.hypot(x1 - x0, y1 - y0);
    const n = Math.max(1, Math.round(len / 9));
    for (let j = 0; j < n; j++) {
      const f = (j + 0.5) / n;
      const x = x0 + (x1 - x0) * f;
      const y = y0 + (y1 - y0) * f;
      d += `M${(x - 4).toFixed(1)},${(y + 2.5).toFixed(1)}L${x.toFixed(1)},${(y - 3.5).toFixed(1)}L${(x + 4).toFixed(1)},${(y + 2.5).toFixed(1)}`;
    }
  }
  return d;
}

const Terrain = memo(function Terrain() {
  const [w, h] = project(112, 30);
  const lop = project(90.3, 40.5);
  return (
    <g>
      <rect x={-40} y={-40} width={w + 80} height={h + 80} className="xs-land" />
      {DESERTS.map((d, i) => (
        <polygon key={i} points={pts(d.poly)} className="xs-desert" />
      ))}
      {RIVERS.map((r, i) => (
        <polyline key={i} points={pts(r)} className="xs-river" />
      ))}
      <ellipse cx={lop[0]} cy={lop[1]} rx={7} ry={4} className="xs-lake" />
      {RANGES.map((r, i) => (
        <path key={i} d={ridge(r.line)} className="xs-ridge" />
      ))}
      {[...DESERTS, ...RANGES].map((x, i) =>
        x.name && x.at ? (
          <text key={i} x={project(...x.at)[0]} y={project(...x.at)[1]} className="xs-tlabel">
            {x.name}
          </text>
        ) : null,
      )}
      {REGION_LABELS.map((r) => (
        <text key={r.name} x={project(...r.at)[0]} y={project(...r.at)[1]} className="xs-rlabel">
          {r.name}
        </text>
      ))}
      {CITIES.slice(0, -1).map((_, i) => (
        <polyline key={i} points={legPoints(i).map((p) => p.join(',')).join(' ')} className="xs-road" />
      ))}
    </g>
  );
});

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

export function MapView({ at, facing, camels, activeLeg, visited }: Props) {
  const VW = 300;
  const VH = 300;
  const n = Math.max(1, Math.min(camels, 9));
  return (
    <svg className="xs-mapsvg" viewBox={`${(at[0] - VW / 2).toFixed(1)} ${(at[1] - VH / 2).toFixed(1)} ${VW} ${VH}`} preserveAspectRatio="xMidYMid slice" role="img" aria-label="丝路地图">
      <Terrain />
      {activeLeg !== null && <polyline points={legPoints(activeLeg).map((p) => p.join(',')).join(' ')} className="xs-road xs-road--on" />}
      {CITIES.map((c, i) => {
        const [x, y] = project(c.lon, c.lat);
        const below = c.id === 'shazhou' || c.id === 'qiuci' || c.id === 'changan';
        return (
          <g key={c.id} className={i === visited ? 'xs-city xs-city--here' : 'xs-city'}>
            <rect x={x - 5} y={y - 5} width={10} height={10} rx={2} />
            <text x={x} y={below ? y + 19 : y - 10}>
              {c.name}
            </text>
          </g>
        );
      })}
      <g transform={`translate(${at[0].toFixed(1)},${at[1].toFixed(1)}) scale(${facing},1)`}>
        {Array.from({ length: n }, (_, i) => (
          <Camel key={i} x={i * 11 - ((n - 1) * 11) / 2} y={i % 2 ? -1 : 1} />
        ))}
      </g>
    </svg>
  );
}
