import type { AppMeta } from '../shared/types';

// Only meta.ts files are imported here, never app components: that keeps the hub small.
const modules = import.meta.glob<{ meta: AppMeta }>('../apps/*/meta.ts', { eager: true });

/** All apps, newest first. */
export const apps: AppMeta[] = Object.values(modules)
  .map((m) => m.meta)
  .sort((a, b) => b.added.localeCompare(a.added) || a.id.localeCompare(b.id));

export const appIds = apps.map((app) => app.id);
export const tags = [...new Set(apps.flatMap((app) => app.tags))].sort();
export const hasArchived = apps.some((app) => app.status === 'archived');

interface AppFilters {
  query: string;
  tag: string | null;
  showArchived: boolean;
}

export function filterApps({ query, tag, showArchived }: AppFilters): AppMeta[] {
  const search = query.trim().toLowerCase();
  return apps.filter((app) => {
    if (!showArchived && app.status === 'archived') return false;
    if (tag && !app.tags.includes(tag)) return false;
    if (!search) return true;

    const fields = [app.id, ...Object.values(app.name), ...Object.values(app.description), ...app.tags];
    return fields.some((field) => field?.toLowerCase().includes(search));
  });
}
