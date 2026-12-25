import { tx } from '../../shared/i18n';
import { travelDays, yearColor, yearOf } from './data/derive';

const MONTHS = ['1', '2', '3', '4', '5', '6', '7', '8', '9', '10', '11', '12'];

/** A year as 12 rows of days; days on the road are coloured. */
export function Calendar({ year }: { year: number }) {
  const pad = (n: number) => String(n).padStart(2, '0');
  let count = 0;
  const rows = MONTHS.map((_, m) => {
    const days = new Date(Date.UTC(year, m + 1, 0)).getUTCDate();
    return Array.from({ length: days }, (_, d) => {
      const trip = travelDays.get(`${year}-${pad(m + 1)}-${pad(d + 1)}`);
      if (trip) count++;
      return trip;
    });
  });
  return (
    <figure className="fp-cal" aria-label={tx(`${year} 年在路上的日子`, `Days on the road in ${year}`)}>
      <figcaption>{tx(<>
        {year} 年在路上 <strong>{count}</strong> 天
      </>, <><strong>{count}</strong> days on the road in {year}</>)}</figcaption>
      {rows.map((days, m) => (
        <div key={m} className="fp-cal__row">
          <span className="fp-cal__m">{tx(<>{MONTHS[m]}月</>, <>{MONTHS[m]}</>)}</span>
          {days.map((trip, d) => (
            <span
              key={d}
              className="fp-cal__d"
              title={trip?.title}
              style={trip ? { background: yearColor(yearOf(trip.from)) } : undefined}
            />
          ))}
        </div>
      ))}
    </figure>
  );
}
