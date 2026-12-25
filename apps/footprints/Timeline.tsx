import { tx } from '../../shared/i18n';
import type { CSSProperties } from 'react';
import { Calendar } from './Calendar';
import { formatRange, placesOfTrip, statsFor, tripDays, tripState, tripYears, yearColor, yearOf } from './data/derive';
import { trips } from './data/trips';

const years = [...tripYears].reverse();

/** Newest year first; inside a year, trips in date order. */
export function Timeline() {
  const all = statsFor(trips);
  return (
    <div className="fp-page">
      <dl className="fp-totals">
        <div><dt>{tx('旅程', 'Trips')}</dt><dd>{all.trips}</dd></div>
        <div><dt>{tx('國家和地區', 'Countries')}</dt><dd>{all.countries}</dd></div>
        <div><dt>{tx('地方', 'Places')}</dt><dd>{all.places}</dd></div>
        <div><dt>{tx('天', 'Days')}</dt><dd>{all.days}</dd></div>
      </dl>
      {years.map((y) => {
        const list = trips.filter((t) => yearOf(t.from) === y);
        return (
          <section key={y} className="fp-year" style={{ '--year': yearColor(y) } as CSSProperties}>
            <h2>{y}</h2>
            <Calendar year={y} />
            <ol className="fp-trips">
              {list.map((t) => {
                const state = tripState(t);
                const n = placesOfTrip(t).length;
                return (
                  <li key={t.id}>
                    <a className="fp-trip" href={`#/trip/${t.id}`}>
                      <span className="fp-trip__date">{formatRange(t.from, t.to, true)}</span>
                      <span className="fp-trip__title">
                        {t.title}
                        {state === 'ongoing' && <span className="fp-tag">{tx('旅途中', 'On the way')}</span>}
                        {state === 'future' && <span className="fp-tag">{tx('計畫中', 'Planned')}</span>}
                      </span>
                      <span className="fp-trip__meta">{tx(<>
                        {tripDays(t)} 天 · {n} 地
                      </>, <>{tripDays(t)} days · {n} {n === 1 ? 'place' : 'places'}</>)}</span>
                      <span className="fp-trip__note">{t.note}</span>
                    </a>
                  </li>
                );
              })}
            </ol>
          </section>
        );
      })}
    </div>
  );
}
