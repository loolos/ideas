import { tx } from '../../shared/i18n';
import { countries } from './data/countries';
import { visitedPlaces, visitsByPlace } from './data/derive';

/** Every place, grouped by country, most visited countries first. */
export function PlacesList() {
  const groups = Object.keys(countries)
    .map((code) => ({ code, name: countries[code].name, places: visitedPlaces.filter((p) => p.country === code) }))
    .filter((g) => g.places.length > 0)
    .sort((a, b) => b.places.length - a.places.length);

  return (
    <div className="fp-page">
      <p className="fp-lead">{tx(<>
        {groups.length} 個國家和地區，{visitedPlaces.length} 個地方。點一下在地圖上看。
      </>, <>{groups.length} countries and regions, {visitedPlaces.length} places. Tap one to see it on the map.</>)}</p>
      {groups.map((g) => (
        <section key={g.code} className="fp-group">
          <h2>
            {g.name} <span className="fp-muted">{g.places.length}</span>
          </h2>
          <ul className="fp-place-list">
            {g.places.map((p) => {
              const n = visitsByPlace.get(p.id)!.length;
              return (
                <li key={p.id}>
                  <a href={`#/place/${p.id}`}>
                    {p.name}
                    {n > 1 && <span className="fp-badge">×{n}</span>}
                  </a>
                </li>
              );
            })}
          </ul>
        </section>
      ))}
    </div>
  );
}
