import { countryName, formatRange, tripState, visitsByPlace } from './data/derive';
import type { Place } from './data/places';
import { Spots } from './Spots';

interface Props {
  place: Place;
  onClose: () => void;
}

/** City card: slides up over the map. */
export function PlaceSheet({ place, onClose }: Props) {
  const visits = visitsByPlace.get(place.id) ?? [];
  return (
    <section className="fp-sheet" aria-label={place.name}>
      <header className="fp-sheet__head">
        <div>
          <h2>{place.name}</h2>
          <p className="fp-muted">
            {place.en} · {countryName(place.country)}
          </p>
        </div>
        <button type="button" className="fp-icon-btn" onClick={onClose} aria-label="關閉">
          ✕
        </button>
      </header>
      <p>{place.intro}</p>
      <Spots spots={place.spots} />
      <h3 className="fp-sub">到訪紀錄</h3>
      <ul className="fp-visits">
        {visits.map(({ trip, stop }, i) => (
          <li key={i}>
            <a href={`#/trip/${trip.id}/${place.id}`} className="fp-visit">
              <span>{formatRange(stop.from, stop.to)}</span>
              <span className="fp-muted">
                {trip.title}
                {tripState(trip) === 'future' && '（計畫中）'}
              </span>
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}
