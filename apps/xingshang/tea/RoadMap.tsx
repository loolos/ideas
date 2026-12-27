import { memo, useEffect, useRef, useState, type ReactNode } from 'react';
import { tx } from '../../../shared/i18n';
import { along } from '../path';
import { MARKET_IDS, MARKETS, POINTS, TEAS, TEA_IDS, type Spot, type TeaId } from './data';
import { closed, costOf, losing, moving, offered, onSale, sellPrice, size, type Game } from './engine';
import land from './geo/road.json';

// Same projection as ../venice/geo/make-sea.mjs, area `tea`.
const K = 24;
const COS = 0.777;
const project = ([lon, lat]: Spot): Spot => [(lon - 112) * COS * K, (46 - lat) * K];
/** What the map shows from top to bottom, and the longitude in the middle. */
const NORTH = 51.7;
const SOUTH = 21.6;
const MIDDLE = 112.6;

const LINES = POINTS.map((p) => [p.at, ...p.way].map(project));
const pointsOf = (l: Spot[]) => l.map((p) => p.map((v) => v.toFixed(1)).join(',')).join(' ');

/** Where each point's card hangs: a side of the map, and the latitude of its middle. The lowest two stand on the bottom edge. */
const CARDS: { side: 'left' | 'right'; lat: number; low?: boolean }[] = [
  { side: 'right', lat: 25.2, low: true },
  { side: 'right', lat: 34.4 },
  { side: 'left', lat: 35.6 },
  { side: 'left', lat: 25.2, low: true },
  { side: 'left', lat: 44.7 },
];
const TOWNS: { name: string; at: Spot; side: 'start' | 'end'; small?: boolean; tea?: TeaId }[] = [
  { name: tx('张家口', 'Zhangjiakou'), at: [114.9, 40.8], side: 'start', small: true },
  { name: tx('库伦（今乌兰巴托）', 'Urga (now Ulaanbaatar)'), at: [106.9, 47.9], side: 'start', small: true },
  { name: POINTS[0].name, at: POINTS[0].at, side: 'end', tea: 'wuyi' },
  { name: POINTS[1].name, at: POINTS[1].at, side: 'start' },
  { name: POINTS[2].name, at: POINTS[2].at, side: 'start' },
];

const Ground = memo(function Ground() {
  return (
    <g>
      <path d={land.land} className="xt-land" />
      <path d={land.deserts} className="xs-geo--desert" fillOpacity={0.6} />
      <path d={land.ranges} className="xs-geo--range" />
      <path d={land.rivers} className="xs-river xs-river--mid" />
      <path d={land.lakes} className="xs-lake" />
    </g>
  );
});

/** The tea road on real ground. `t` runs from 0 to 1 while a season is under way. */
export function RoadMap({ game: g, t, card }: { game: Game; t: number | null; card: (at: number) => ReactNode }) {
  const box = useRef<HTMLDivElement>(null);
  const [size0, setSize] = useState({ w: 330, h: 420 });
  useEffect(() => {
    const el = box.current;
    if (!el) return;
    const ro = new ResizeObserver(() => setSize({ w: el.clientWidth || 330, h: el.clientHeight || 420 }));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);
  const { w, h } = size0;
  const k = h / ((NORTH - SOUTH) * K);
  const [mx] = project([MIDDLE, 0]);
  const [, top] = project([0, NORTH]);
  const px = ([x, y]: Spot): Spot => [(x - mx) * k + w / 2, (y - top) * k];
  const seen = POINTS.map((_, i) => i).filter((i) => g.open.includes(i) || offered(g).includes(i));
  const markets = MARKET_IDS.filter((m) => seen.includes(MARKETS[m].via));
  const teas = TEA_IDS.filter((x) => x === 'wuyi' || g.open.includes(TEAS[x].from));

  const cost = (x: TeaId) => (onSale(g, x) ? tx(`进${costOf(g, x)}`, `buy ${costOf(g, x)}`) : '');

  return (
    <div className="xt-map" ref={box}>
      <svg width={w} height={h} role="img" aria-label={tx('茶路地图：从武夷山经汉口、祁县到恰克图', 'Map of the tea road from Wuyi through Hankou and Qixian to Kyakhta')}>
        <g transform={`translate(${w / 2 - mx * k},${-top * k}) scale(${k})`}>
          <Ground />
          {seen.map((i) => (
            <polyline key={i} points={pointsOf(LINES[i])} className={`xt-way${!g.open.includes(i) || closed(g.season, i) ? ' xt-way--shut' : ''}`} />
          ))}
        </g>
        {seen.map((i) => {
          const c = CARDS[i];
          const [x, y] = px(i === 4 ? project([112.1, 40]) : LINES[i][0]);
          const cy = px(project([0, c.lat]))[1];
          return <line key={i} x1={x} y1={y} x2={c.side === 'left' ? 100 : w - 100} y2={cy} className="xt-lead" />;
        })}
        {TOWNS.map((c) => {
          const [x, y] = px(project(c.at));
          return (
            <g key={c.name} transform={`translate(${x},${y})`} className={c.small ? 'xt-town xt-town--small' : 'xt-town'}>
              <circle r={c.small ? 3 : 5} />
              <text x={c.side === 'start' ? 9 : -9} y={c.side === 'end' ? 0 : 4} textAnchor={c.side}>{c.name}</text>
              {c.tea && <text x={9} y={4}>{cost(c.tea)}</text>}
            </g>
          );
        })}
        {seen.includes(3) && (
          <g transform={`translate(${px(LINES[3][0]).join(',')})`} className="xt-town">
            <circle r={5} />
            <text x={-9} y={-6} textAnchor="end">{POINTS[3].name} {cost('hu')}</text>
          </g>
        )}
        {markets.map((m) => {
          const line = LINES[MARKETS[m].via];
          const [x, y] = px(line[line.length - 1]);
          const east = m === 'kyakhta';
          const via = MARKETS[m].via;
          const sold = size(moving(g, via)) - size(losing(g, via));
          return (
            <g key={m} transform={`translate(${x},${y})`} className="xt-town xt-town--market">
              <circle r={6} />
              <text x={east ? 11 : -11} y={4} textAnchor={east ? 'start' : 'end'}>
                {MARKETS[m].name} {teas.map((x) => `${TEAS[x].emoji}${sellPrice(g, x, m)}`).join(' ')}
              </text>
              {t !== null && t > 0.85 && sold > 0 && <text x={east ? 11 : -11} y={20} textAnchor={east ? 'start' : 'end'} className="xt-sold">{tx(`卖 ${sold} 担`, `${sold} sold`)}</text>}
            </g>
          );
        })}
        {t !== null &&
          g.open.map((i) => {
            const n = size(moving(g, i));
            if (!n) return null;
            const lost = size(losing(g, i));
            const { at, dx } = along(LINES[i], Math.min(1, t / 0.85));
            const [x, y] = px(at);
            const hit = lost > 0 && t > 0.45;
            return (
              <g key={i} transform={`translate(${x},${y})`} className="xt-train">
                <circle r={17} />
                <text className="xt-train__icon" y={5} transform={dx > 0 ? 'scale(-1,1)' : undefined}>{POINTS[i].icon}</text>
                <text className="xt-train__n" x={15} y={-8}>{hit ? n - lost : n}</text>
                {hit && <text className="xt-train__lost" y={-22 - (t - 0.45) * 26}>−{lost}</text>}
              </g>
            );
          })}
      </svg>
      {seen.map((i) => (
        <div key={i} className={`xt-spot xt-spot--${CARDS[i].side}`} style={CARDS[i].low ? { bottom: 4, transform: 'none' } : { top: px(project([0, CARDS[i].lat]))[1] }}>
          {card(i)}
        </div>
      ))}
      <div className="xs-credit xt-credit">{tx('地图数据 Natural Earth', 'Map: Natural Earth')}</div>
    </div>
  );
}
