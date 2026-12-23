import { useMemo, useState } from 'react';
import { useRegisterSW } from 'virtual:pwa-register/react';
import { makeT, useLang } from '../shared/i18n';
import { offlineSupported } from '../shared/offline';
import { clearAppData } from '../shared/storage';
import { AppShell, Button, Stack } from '../shared/ui';
import { AppCard } from './AppCard';
import { apps } from './apps';
import { strings } from './strings';
import { tagName } from './tags';
import { UpdateResult, applyHubUpdate, findHubUpdate, type CheckResult } from './updates';
import { useInstallPrompt } from './useInstallPrompt';
import { useOffline } from './useOffline';
import './hub.css';

function formatBytes(bytes: number): string {
  if (bytes < 1024 * 1024) return `${Math.round(bytes / 1024)} KB`;
  return `${(bytes / 1024 / 1024).toFixed(1)} MB`;
}

export function Hub() {
  const [lang, setLang] = useLang();
  const t = makeT(strings, lang);
  const [query, setQuery] = useState('');
  const [tag, setTag] = useState<string | null>(null);
  const [showArchived, setShowArchived] = useState(false);
  const install = useInstallPrompt();

  const [registration, setRegistration] = useState<ServiceWorkerRegistration | null>(null);
  const {
    needRefresh: [needRefresh],
    offlineReady: [offlineReady, setOfflineReady],
  } = useRegisterSW({
    immediate: true,
    onRegisteredSW: (_url, r) => {
      if (r) setRegistration(r);
    },
  });

  const ids = useMemo(() => apps.map((a) => a.id), []);
  const offline = useOffline(ids);
  const [check, setCheck] = useState<CheckResult | null>(null);

  const checkForUpdates = async () => {
    setOfflineReady(false);
    if (!navigator.onLine) return setCheck({ kind: 'offline' });
    setCheck({ kind: 'checking' });
    try {
      const hub = registration ? await findHubUpdate(registration) : false;
      const outdated = await offline.refresh();
      if (outdated === null) return setCheck({ kind: registration ? 'failed' : 'unavailable' });
      setCheck({ kind: 'done', hub: hub || needRefresh, apps: outdated });
    } catch {
      setCheck({ kind: 'failed' });
    }
  };

  const tags = useMemo(() => [...new Set(apps.flatMap((a) => a.tags))].sort(), []);
  const visible = apps.filter((a) => {
    if (a.status === 'archived' && !showArchived) return false;
    if (tag && !a.tags.includes(tag)) return false;
    const q = query.trim().toLowerCase();
    if (!q) return true;
    return [a.id, ...Object.values(a.name), ...Object.values(a.description), ...a.tags, ...a.tags.map((x) => tagName(x, lang))].some((s) =>
      s?.toLowerCase().includes(q),
    );
  });

  const pending = visible.filter((a) => {
    const s = offline.states[a.id]?.status;
    return s === 'none' || s === 'outdated';
  });
  const hasArchived = apps.some((a) => a.status === 'archived');

  return (
    <AppShell
      hideBack
      title="ideas"
      actions={
        <>
          {install && (
            <Button variant="primary" onClick={install} title={t('installHint')} aria-describedby="install-hint">
              {t('install')}
            </Button>
          )}
          <Button variant="ghost" onClick={() => setLang(lang === 'zh' ? 'en' : 'zh')} aria-label="Language">
            {lang === 'zh' ? 'EN' : '中文'}
          </Button>
        </>
      }
    >
      <Stack gap={16}>
        {check && (
          <UpdateResult
            result={check}
            lang={lang}
            onReload={() => applyHubUpdate(registration)}
            onUpdateAll={(list) => {
              list.forEach((id) => void offline.download(id));
              setCheck(null);
            }}
            onDismiss={() => setCheck(null)}
          />
        )}
        {needRefresh && check?.kind !== 'done' && (
          <div className="hub-banner" role="status">
            <span>{t('newVersion')}</span>
            <Button variant="primary" onClick={() => applyHubUpdate(registration)}>
              {t('reload')}
            </Button>
          </div>
        )}
        {offlineReady && (
          <div className="hub-banner" role="status">
            <span>{t('hubOffline')}</span>
            <Button variant="ghost" onClick={() => setOfflineReady(false)} aria-label="Dismiss">
              ✕
            </Button>
          </div>
        )}

        <p className="hub-tagline">{t('tagline')}</p>

        <Stack row gap={8}>
          <input
            className="hub-search"
            type="search"
            placeholder={t('search')}
            aria-label={t('search')}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
          <Button onClick={() => void checkForUpdates()} disabled={check?.kind === 'checking'}>
            {t('checkUpdates')}
          </Button>
          {offline.manifest && pending.length > 0 && (
            <Button onClick={() => pending.forEach((a) => void offline.download(a.id))}>{t('downloadAll')}</Button>
          )}
        </Stack>

        {tags.length > 0 && (
          <div className="hub-tags" role="group">
            <button className="hub-chip hub-chip--btn" aria-pressed={tag === null} onClick={() => setTag(null)}>
              {t('allTags')}
            </button>
            {tags.map((name) => (
              <button
                key={name}
                className="hub-chip hub-chip--btn"
                aria-pressed={tag === name}
                onClick={() => setTag(tag === name ? null : name)}
              >
                {tagName(name, lang)}
              </button>
            ))}
          </div>
        )}

        {apps.length === 0 && <p className="hub-empty">{t('empty')}</p>}
        {apps.length > 0 && visible.length === 0 && <p className="hub-empty">{t('noMatch')}</p>}

        <div className="hub-grid">
          {visible.map((app) => (
            <AppCard
              key={app.id}
              app={app}
              lang={lang}
              offline={offline.states[app.id]}
              onDownload={() => void offline.download(app.id)}
              onRemove={() => void offline.remove(app.id)}
              onClearData={() => void clearAppData(app.id)}
            />
          ))}
        </div>

        {install && (
          <p id="install-hint" className="hub-hint">
            {t('installHint')}
          </p>
        )}

        <footer className="hub-footer">
          {offline.usage !== null && (
            <span>
              {t('storageUsed')}: {formatBytes(offline.usage)}
            </span>
          )}
          {hasArchived && (
            <label>
              <input type="checkbox" checked={showArchived} onChange={(e) => setShowArchived(e.target.checked)} />{' '}
              {t('archived')}
            </label>
          )}
          {offlineSupported && offline.manifest === null && <span>{t('devNote')}</span>}
        </footer>
      </Stack>
    </AppShell>
  );
}
