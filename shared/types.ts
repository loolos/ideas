import type { Lang, Localized } from './i18n';

export type AppStatus = 'experimental' | 'stable' | 'archived';

/** Metadata each app exports from apps/<id>/meta.ts. It ships in the hub bundle. */
export interface AppMeta {
  /** Must equal the folder name. */
  id: string;
  name: Localized;
  description: Localized;
  /** URL of the icon, usually `new URL('./icon.svg', import.meta.url).href`. */
  icon: string;
  /** UI languages the app supports. */
  languages: Lang[];
  tags: string[];
  status: AppStatus;
  /** Date the app was added, YYYY-MM-DD. Newer apps are listed first. */
  added: string;
}
