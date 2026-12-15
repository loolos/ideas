import { useEffect, useState } from 'react';

/**
 * Per-app persistent storage. Keys are prefixed `ideas:<appId>:` so apps never
 * collide; values are stored as JSON.
 */
export interface AppStorage {
  get<T>(key: string, fallback: T): T;
  set(key: string, value: unknown): void;
  remove(key: string): void;
  keys(): string[];
}

export function storagePrefix(appId: string): string {
  return `ideas:${appId}:`;
}

export function createStorage(appId: string): AppStorage {
  const prefix = storagePrefix(appId);
  return {
    get<T>(key: string, fallback: T): T {
      try {
        const raw = localStorage.getItem(prefix + key);
        return raw === null ? fallback : (JSON.parse(raw) as T);
      } catch {
        return fallback;
      }
    },
    set(key, value) {
      try {
        localStorage.setItem(prefix + key, JSON.stringify(value));
      } catch (err) {
        console.warn(`[${appId}] could not save "${key}"`, err);
      }
    },
    remove(key) {
      localStorage.removeItem(prefix + key);
    },
    keys() {
      const out: string[] = [];
      for (let i = 0; i < localStorage.length; i++) {
        const k = localStorage.key(i);
        if (k?.startsWith(prefix)) out.push(k.slice(prefix.length));
      }
      return out;
    },
  };
}

/** useState that is saved to the app's storage under `key`. */
export function usePersistentState<T>(storage: AppStorage, key: string, initial: T) {
  const [value, setValue] = useState<T>(() => storage.get(key, initial));
  useEffect(() => {
    storage.set(key, value);
  }, [storage, key, value]);
  return [value, setValue] as const;
}

/** Opens (and upgrades) the app's own IndexedDB database, named `ideas-<appId>`. */
export function openAppDB(
  appId: string,
  version: number,
  upgrade: (db: IDBDatabase, oldVersion: number) => void,
): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    const req = indexedDB.open(`ideas-${appId}`, version);
    req.onupgradeneeded = (e) => upgrade(req.result, e.oldVersion);
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
  });
}

/** Deletes everything an app saved: its localStorage keys and its IndexedDB database. */
export async function clearAppData(appId: string): Promise<void> {
  const storage = createStorage(appId);
  storage.keys().forEach((k) => storage.remove(k));
  await new Promise<void>((resolve) => {
    const req = indexedDB.deleteDatabase(`ideas-${appId}`);
    req.onsuccess = req.onerror = req.onblocked = () => resolve();
  });
}
