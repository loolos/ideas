import { useCallback, useEffect, useState } from 'react';
import {
  downloadApp,
  getStatus,
  loadManifest,
  removeApp,
  storageEstimate,
  type OfflineManifest,
  type OfflineStatus,
} from '../shared/offline';

export interface AppOfflineState {
  status: OfflineStatus;
  /** 0..1 while downloading. */
  progress?: number;
  error?: string;
}

/** Offline status of every app plus actions to change it. */
export function useOffline(ids: string[]) {
  const [manifest, setManifest] = useState<OfflineManifest | null | undefined>(undefined);
  const [states, setStates] = useState<Record<string, AppOfflineState>>({});
  const [usage, setUsage] = useState<number | null>(null);

  const patch = useCallback((id: string, next: Partial<AppOfflineState>) => {
    setStates((s) => ({ ...s, [id]: { ...(s[id] ?? { status: 'none' }), ...next } }));
  }, []);

  const refreshUsage = useCallback(async () => {
    const est = await storageEstimate();
    setUsage(est?.usage ?? null);
  }, []);

  const idsKey = ids.join(',');
  useEffect(() => {
    let cancelled = false;
    void (async () => {
      const m = await loadManifest();
      const entries = await Promise.all(
        idsKey.split(',').filter(Boolean).map(async (id) => [id, { status: await getStatus(id, m?.apps[id]) }] as const),
      );
      if (cancelled) return;
      setManifest(m);
      setStates(Object.fromEntries(entries));
      void refreshUsage();
    })();
    return () => {
      cancelled = true;
    };
  }, [idsKey, refreshUsage]);

  const download = useCallback(
    async (id: string) => {
      const entry = manifest?.apps[id];
      if (!entry) return;
      patch(id, { progress: 0, error: undefined });
      try {
        await downloadApp(id, entry, (done, total) => patch(id, { progress: done / total }));
        patch(id, { status: 'ready', progress: undefined });
      } catch (err) {
        patch(id, { status: 'none', progress: undefined, error: String(err) });
      }
      void refreshUsage();
    },
    [manifest, patch, refreshUsage],
  );

  const remove = useCallback(
    async (id: string) => {
      await removeApp(id);
      patch(id, { status: 'none', error: undefined });
      void refreshUsage();
    },
    [patch, refreshUsage],
  );

  return { manifest, states, usage, download, remove };
}
