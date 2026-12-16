import { countries } from './countries';
import { placeById, places, type Place } from './places';
import { trips, type Stop, type Trip } from './trips';

export interface Visit {
  trip: Trip;
  stop: Stop;
}

const DAY = 86_400_000;
const toTime = (d: string) => Date.parse(`${d}T00:00:00Z`);

/** Days from `from` to `to`, both counted. */
export const dayCount = (from: string, to: string) => Math.round((toTime(to) - toTime(from)) / DAY) + 1;

/** Today as YYYY-MM-DD in the viewer's time zone. */
export function today(): string {
  const d = new Date();
  const pad = (n: number) => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
}

export type TripState = 'past' | 'ongoing' | 'future';

export function tripState(trip: Trip, now = today()): TripState {
  if (trip.to < now) return 'past';
  if (trip.from > now) return 'future';
  return 'ongoing';
}

export const yearOf = (d: string) => Number(d.slice(0, 4));

export const tripYears = [...new Set(trips.map((t) => yearOf(t.from)))].sort();

/** One colour per year, chosen to read on both the light map and the dark theme. */
const YEAR_COLORS = ['#e0663c', '#2f8f83', '#6a5acd', '#c99a1c', '#c2477e'];
export const yearColor = (year: number) => YEAR_COLORS[(year - tripYears[0]) % YEAR_COLORS.length];

export const visitsByPlace: Map<string, Visit[]> = (() => {
  const map = new Map<string, Visit[]>();
  for (const trip of trips) {
    for (const stop of trip.stops) {
      if (!placeById.has(stop.place)) throw new Error(`Unknown place ${stop.place} in ${trip.id}`);
      const list = map.get(stop.place) ?? [];
      list.push({ trip, stop });
      map.set(stop.place, list);
    }
  }
  return map;
})();

/** Places in visit order, without repeats. */
export const visitedPlaces: Place[] = places.filter((pl) => visitsByPlace.has(pl.id));

export function placesOfTrip(trip: Trip): Place[] {
  const seen = new Set<string>();
  const out: Place[] = [];
  for (const st of trip.stops) {
    if (seen.has(st.place)) continue;
    seen.add(st.place);
    out.push(placeById.get(st.place)!);
  }
  return out;
}

export function tripDays(trip: Trip) {
  return dayCount(trip.from, trip.to);
}

/** Every calendar day spent on a trip, as YYYY-MM-DD, with the trip it belongs to. */
export const travelDays: Map<string, Trip> = (() => {
  const map = new Map<string, Trip>();
  for (const trip of trips) {
    for (let t = toTime(trip.from); t <= toTime(trip.to); t += DAY) {
      map.set(new Date(t).toISOString().slice(0, 10), trip);
    }
  }
  return map;
})();

export interface Stats {
  trips: number;
  countries: number;
  places: number;
  days: number;
}

export function statsFor(list: Trip[]): Stats {
  const placeIds = new Set<string>();
  const countryIds = new Set<string>();
  const days = new Set<string>();
  for (const trip of list) {
    for (const st of trip.stops) {
      placeIds.add(st.place);
      countryIds.add(placeById.get(st.place)!.country);
    }
    for (let t = toTime(trip.from); t <= toTime(trip.to); t += DAY) days.add(new Date(t).toISOString().slice(0, 10));
  }
  return { trips: list.length, countries: countryIds.size, places: placeIds.size, days: days.size };
}

export const countryName = (code: string) => countries[code]?.name ?? code;

/** "2025/7/4" or "2025/7/4–7/9"; the year is left out when `noYear`. */
export function formatRange(from: string, to: string, noYear = false) {
  const [fy, fm, fd] = from.split('-').map(Number);
  const [ty, tm, td] = to.split('-').map(Number);
  const head = noYear ? `${fm}/${fd}` : `${fy}/${fm}/${fd}`;
  if (from === to) return head;
  const tail = fy === ty ? `${tm}/${td}` : `${ty}/${tm}/${td}`;
  return `${head}–${tail}`;
}
