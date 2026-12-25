import { tx } from '../../shared/i18n';
import { useEffect, useMemo, useState, type CSSProperties } from 'react';
import { AppShell } from '../../shared/ui';
import { countries } from './data/countries';
import {
  placesOfTrip,
  statsFor,
  tripState,
  tripYears,
  visitedPlaces,
  visitsByPlace,
  yearColor,
  yearOf,
} from './data/derive';
import { placeById } from './data/places';
import { trips } from './data/trips';
import { go } from './nav';
import { PlaceSheet } from './PlaceSheet';
import { PlacesList } from './PlacesList';
import { Timeline } from './Timeline';
import { TripPage } from './TripPage';
import { WorldMap, type MapDot, type MapRoute } from './WorldMap';
import './footprints.css';

type Route =
  | { view: 'map'; place?: string }
  | { view: 'timeline' }
  | { view: 'places' }
  | { view: 'trip'; trip: string; place?: string };

function parseHash(hash: string): Route {
  const [view, id, sub] = hash.replace(/^#\/?/, '').split('/');
  if (view === 'timeline') return { view: 'timeline' };
  if (view === 'places') return { view: 'places' };
  if (view === 'trip' && trips.some((t) => t.id === id)) return { view: 'trip', trip: id, place: sub || undefined };
  if (view === 'place' && placeById.has(id)) return { view: 'map', place: id };
  return { view: 'map' };
}

function useRoute(): Route {
  const [route, setRoute] = useState(() => parseHash(window.location.hash));
  useEffect(() => {
    const on = () => setRoute(parseHash(window.location.hash));
    window.addEventListener('hashchange', on);
    return () => window.removeEventListener('hashchange', on);
  }, []);
  return route;
}

const TABS = [
  { view: 'map', label: tx('地圖', 'Map'), icon: '🗺️', href: '#/' },
  { view: 'timeline', label: tx('時間線', 'Timeline'), icon: '🗓️', href: '#/timeline' },
  { view: 'places', label: tx('城市', 'Places'), icon: '📍', href: '#/places' },
] as const;

export function App() {
  const route = useRoute();
  const [year, setYear] = useState<number | 'all'>('all');

  useEffect(() => {
    if (route.view !== 'map') window.scrollTo(0, 0);
  }, [route.view]);

  const tab = route.view === 'trip' ? 'timeline' : route.view;

  return (
    <AppShell title={tx("旅跡", 'Footprints')}>
      <div className={'fp-body' + (route.view === 'map' || route.view === 'trip' ? ' fp-body--full' : '')}>
        {route.view === 'map' && <MapView year={year} setYear={setYear} selected={route.place ?? null} />}
        {route.view === 'trip' && <TripPage tripId={route.trip} placeId={route.place ?? null} />}
        {route.view === 'timeline' && <Timeline />}
        {route.view === 'places' && <PlacesList />}
      </div>
      <nav className="fp-tabs" aria-label={tx("主選單", 'Main menu')}>
        {TABS.map((t) => (
          <a key={t.view} href={t.href} className={'fp-tab' + (tab === t.view ? ' is-active' : '')} aria-current={tab === t.view ? 'page' : undefined}>
            <span aria-hidden="true">{t.icon}</span>
            {t.label}
          </a>
        ))}
      </nav>
    </AppShell>
  );
}

function MapView({ year, setYear, selected }: { year: number | 'all'; setYear: (y: number | 'all') => void; selected: string | null }) {
  const shown = useMemo(() => (year === 'all' ? trips : trips.filter((t) => yearOf(t.from) === year)), [year]);
  const stats = statsFor(shown);

  const { dots, routes, visited } = useMemo(() => {
    const placeIds = new Set(shown.flatMap((t) => t.stops.map((s) => s.place)));
    const dots: MapDot[] = visitedPlaces
      .filter((p) => placeIds.has(p.id))
      .map((p) => {
        const visits = visitsByPlace.get(p.id)!.filter((v) => shown.includes(v.trip));
        const last = visits[visits.length - 1];
        return {
          place: p,
          color: yearColor(yearOf(last.trip.from)),
          size: Math.min(8, 4 + visits.length),
          faded: visits.every((v) => tripState(v.trip) === 'future'),
        };
      });
    const routes: MapRoute[] =
      year === 'all'
        ? []
        : shown.map((t) => ({ points: placesOfTrip(t), color: yearColor(yearOf(t.from)), dashed: tripState(t) !== 'past' }));
    const visited = new Set([...placeIds].map((id) => countries[placeById.get(id)!.country].num));
    return { dots, routes, visited };
  }, [shown, year]);

  const sel = selected ? placeById.get(selected) : undefined;

  return (
    <div className="fp-mapview">
      <div className="fp-chips" role="group" aria-label={tx("依年份篩選", 'Filter by year')}>
        {(['all', ...tripYears] as const).map((y) => (
          <button
            key={y}
            type="button"
            className={'fp-chip' + (year === y ? ' is-active' : '')}
            aria-pressed={year === y}
            style={y === 'all' ? undefined : ({ '--chip': yearColor(y) } as CSSProperties)}
            onClick={() => {
              setYear(y);
              go('/');
            }}
          >
            {y === 'all' ? tx('全部', 'All') : y}
          </button>
        ))}
      </div>
      <p className="fp-stats">{tx(<>
        {stats.countries} 國家和地區 · {stats.places} 地 · {stats.days} 天
      </>, <>{stats.countries} countries · {stats.places} places · {stats.days} days</>)}</p>
      <WorldMap
        dots={dots}
        routes={routes}
        visited={visited}
        focus={sel ? [sel] : []}
        selected={selected}
        onSelect={(id) => go(`/place/${id}`)}
      />
      {sel && <PlaceSheet place={sel} onClose={() => go('/')} />}
    </div>
  );
}
