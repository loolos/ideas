/**
 * Download, update and remove single apps for offline use. Each app gets its own
 * Cache Storage cache (`ideas-app-<id>`) holding the files listed for it in
 * offline-manifest.json; the service worker serves from any of these caches.
 */

export interface OfflineEntry {
  hash: string;
  files: string[];
}

export interface OfflineManifest {
  hub: OfflineEntry;
  apps: Record<string, OfflineEntry>;
}

export type OfflineStatus = 'unavailable' | 'none' | 'ready' | 'outdated';

const BASE = import.meta.env.BASE_URL;
const RECORD_KEY = 'ideas:hub:downloads';

export const offlineSupported = 'caches' in globalThis && 'serviceWorker' in navigator;

const cacheName = (id: string) => `ideas-app-${id}`;

function readRecord(): Record<string, string> {
  try {
    return JSON.parse(localStorage.getItem(RECORD_KEY) ?? '{}') as Record<string, string>;
  } catch {
    return {};
  }
}

function writeRecord(record: Record<string, string>) {
  localStorage.setItem(RECORD_KEY, JSON.stringify(record));
}

/** The manifest exists only in production builds; returns null in dev. */
export async function loadManifest(): Promise<OfflineManifest | null> {
  try {
    const res = await fetch(`${BASE}offline-manifest.json`, { cache: 'no-cache' });
    if (!res.ok || !res.headers.get('content-type')?.includes('json')) return null;
    return (await res.json()) as OfflineManifest;
  } catch {
    return null;
  }
}

export async function getStatus(id: string, entry: OfflineEntry | undefined): Promise<OfflineStatus> {
  if (!offlineSupported || !entry) return 'unavailable';
  const saved = readRecord()[id];
  if (!saved || !(await caches.has(cacheName(id)))) return 'none';
  return saved === entry.hash ? 'ready' : 'outdated';
}

/** Fetches every file of the app into its cache. Replaces an older copy. */
export async function downloadApp(
  id: string,
  entry: OfflineEntry,
  onProgress?: (done: number, total: number) => void,
): Promise<void> {
  await caches.delete(cacheName(id));
  const cache = await caches.open(cacheName(id));
  const urls = [`${BASE}apps/${id}/`, ...entry.files.map((f) => BASE + f)];
  let done = 0;
  try {
    // A few requests at a time keeps it fast without flooding slow connections.
    const queue = [...urls];
    const worker = async () => {
      for (let url = queue.shift(); url; url = queue.shift()) {
        const res = await fetch(url, { cache: 'reload' });
        if (!res.ok) throw new Error(`${url}: HTTP ${res.status}`);
        await cache.put(url, res);
        onProgress?.(++done, urls.length);
      }
    };
    await Promise.all(Array.from({ length: 4 }, worker));
  } catch (err) {
    await caches.delete(cacheName(id));
    throw err;
  }
  writeRecord({ ...readRecord(), [id]: entry.hash });
  if (navigator.storage?.persist) void navigator.storage.persist();
}

export async function removeApp(id: string): Promise<void> {
  await caches.delete(cacheName(id));
  const record = readRecord();
  delete record[id];
  writeRecord(record);
}

/** Bytes used and available for this site, when the browser reports it. */
export async function storageEstimate(): Promise<{ usage: number; quota: number } | null> {
  if (!navigator.storage?.estimate) return null;
  const { usage = 0, quota = 0 } = await navigator.storage.estimate();
  return { usage, quota };
}
