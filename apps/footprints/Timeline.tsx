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
        <div><dt>旅程</dt><dd>{all.trips}</dd></div>
        <div><dt>國家和地區</dt><dd>{all.countries}</dd></div>
        <div><dt>地方</dt><dd>{all.places}</dd></div>
        <div><dt>天</dt><dd>{all.days}</dd></div>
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
                        {state === 'ongoing' && <span className="fp-tag">旅途中</span>}
                        {state === 'future' && <span className="fp-tag">計畫中</span>}
                      </span>
                      <span className="fp-trip__meta">
                        {tripDays(t)} 天 · {n} 地
                      </span>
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
