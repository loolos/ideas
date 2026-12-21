import type { LonLat, Ring } from './geo';
import type { PlaceId } from './places';
import type { PolityId } from './polities';

/** One coloured area on the map. */
export interface Area {
  p: PolityId;
  ring: Ring;
  /** Where to write the label; no label when left out. */
  at?: LonLat;
  /** Label on the map, if not the polity's name. */
  label?: string;
  /** Extra line in the legend for this era. */
  note?: string;
}

/** A place too small to draw as an area: a colony, an enclave, a fort. */
export interface Pin {
  place: PlaceId;
  p: PolityId;
  note?: string;
}

export interface Culture {
  name: string;
  text: string;
  place?: PlaceId;
}

export interface HistEvent {
  /** Display year, e.g. "前 218" or "1492". */
  year: string;
  title: string;
  text: string;
  place?: PlaceId;
  /** Marks a legend or a disputed date. */
  tag?: '传说' | '争议';
}

export interface Era {
  id: string;
  /** Display span, e.g. "前 237—前 206 年". */
  span: string;
  /** What the map shows, e.g. "约前 219 年". */
  snapshot: string;
  title: string;
  summary: string;
  /** Label for the land north of the Pyrenees. */
  north?: string;
  /** Use a different ring for the land north of the Pyrenees. */
  northRing?: Ring;
  /** Iberian areas in paint order: later ones cover earlier ones. */
  areas: Area[];
  /** North African areas; the first should cover the whole African side. */
  africa: Area[];
  pins: Pin[];
  cultures: Culture[];
  events: HistEvent[];
}
