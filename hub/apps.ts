import type { AppMeta } from '../shared/types';

// Only meta.ts files are imported here, never app components: that keeps the hub small.
const modules = import.meta.glob<{ meta: AppMeta }>('../apps/*/meta.ts', { eager: true });

/** All apps, newest first. */
export const apps: AppMeta[] = Object.values(modules)
  .map((m) => m.meta)
  .sort((a, b) => b.added.localeCompare(a.added) || a.id.localeCompare(b.id));
