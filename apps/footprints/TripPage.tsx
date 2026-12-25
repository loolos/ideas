import { tx } from '../../shared/i18n';
import { useEffect, useRef } from 'react';
import { countryName, formatRange, placesOfTrip, tripDays, tripState, yearColor, yearOf } from './data/derive';
import { placeById } from './data/places';
import { trips } from './data/trips';
import { go } from './nav';
import { Spots } from './Spots';
import { WorldMap, type MapDot } from './WorldMap';

interface Props {
  tripId: string;
  placeId: string | null;
}

/** One trip: its route on the map, then its stops in order. Tapping a stop opens it. */
export function TripPage({ tripId, placeId }: Props) {
  const index = trips.findIndex((t) => t.id === tripId);
  const trip = trips[index];
  const prev = trips[index - 1];
  const next = trips[index + 1];
  const color = yearColor(yearOf(trip.from));
  const state = tripState(trip);
  const points = placesOfTrip(trip);
  const countriesSeen = [...new Set(points.map((p) => p.country))].map(countryName);

  const dots: MapDot[] = points.map((p) => ({ place: p, color, size: 5 }));
  const selected = placeId && placeById.has(placeId) ? placeById.get(placeId)! : null;

  const listRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!placeId) listRef.current?.scrollTo(0, 0);
  }, [tripId, placeId]);
  useEffect(() => {
    if (!placeId) return;
    const el = document.getElementById(`stop-${placeId}`);
    el?.scrollIntoView({ block: 'nearest' });
  }, [placeId]);

  return (
    <div className="fp-trippage">
      <div className="fp-trippage__map">
        <WorldMap
          dots={dots}
          routes={[{ points, color, dashed: state !== 'past' }]}
          visited={new Set()}
          focus={selected ? [selected] : points}
          selected={placeId}
          labels={points.length <= 8}
          onSelect={(id) => go(`/trip/${trip.id}/${id}`)}
        />
      </div>
      <div className="fp-trippage__body" ref={listRef}>
        <header className="fp-trippage__head">
          <a className="fp-back" href="#/timeline">{tx('← 時間線', '← Timeline')}</a>
          <h2>
            {trip.title}
            {state === 'ongoing' && <span className="fp-tag">{tx('旅途中', 'On the way')}</span>}
            {state === 'future' && <span className="fp-tag">{tx('計畫中', 'Planned')}</span>}
          </h2>
          <p className="fp-muted">{tx(<>
            {formatRange(trip.from, trip.to)} · {tripDays(trip)} 天 · {countriesSeen.join('、')}
          </>, <>{formatRange(trip.from, trip.to)} · {tripDays(trip)} days · {countriesSeen.join(', ')}</>)}</p>
          <p>{trip.note}</p>
        </header>
        <ol className="fp-stops">
          {trip.stops.map((st, i) => {
            const p = placeById.get(st.place)!;
            const open = st.place === placeId;
            return (
              <li key={i} id={`stop-${st.place}`} className={open ? 'is-open' : undefined}>
                <a
                  className="fp-stop"
                  href={open ? `#/trip/${trip.id}` : `#/trip/${trip.id}/${st.place}`}
                  aria-expanded={open}
                >
                  <span className="fp-stop__n" style={{ background: color }}>
                    {i + 1}
                  </span>
                  <span className="fp-stop__name">{p.name}</span>
                  <span className="fp-stop__date">{formatRange(st.from, st.to, true)}</span>
                </a>
                {open && (
                  <div className="fp-stop__detail">
                    <p>{p.intro}</p>
                    <Spots spots={p.spots} />
                    <a href={`#/place/${p.id}`}>{tx(<>在世界地圖上看 {p.name} →</>, <>See {p.name} on the world map →</>)}</a>
                  </div>
                )}
              </li>
            );
          })}
        </ol>
        <nav className="fp-pager" aria-label={tx("其他旅程", 'Other trips')}>
          {prev ? (
            <a href={`#/trip/${prev.id}`}>
              <span className="fp-muted">{tx('← 上一趟', '← Previous')}</span>
              {prev.title}
            </a>
          ) : (
            <span />
          )}
          {next ? (
            <a href={`#/trip/${next.id}`} className="fp-pager__next">
              <span className="fp-muted">{tx('下一趟 →', 'Next →')}</span>
              {next.title}
            </a>
          ) : (
            <span />
          )}
        </nav>
      </div>
    </div>
  );
}
