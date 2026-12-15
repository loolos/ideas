import { makeT, pick, type Lang } from '../shared/i18n';
import { Button } from '../shared/ui';
import { apps } from './apps';
import { strings } from './strings';

export type CheckResult =
  | { kind: 'checking' }
  | { kind: 'offline' }
  | { kind: 'failed' }
  | { kind: 'unavailable' }
  | { kind: 'done'; hub: boolean; apps: string[] };

/**
 * Asks the browser to fetch the service worker again. Resolves true when a new
 * version of the hub is installed and waiting to take over.
 */
export async function findHubUpdate(registration: ServiceWorkerRegistration): Promise<boolean> {
  await registration.update();
  if (registration.waiting) return true;
  const worker = registration.installing;
  if (!worker) return false;
  return new Promise((resolve) => {
    const timer = setTimeout(() => resolve(Boolean(registration.waiting)), 30_000);
    worker.addEventListener('statechange', () => {
      if (worker.state === 'installed' || worker.state === 'redundant') {
        clearTimeout(timer);
        resolve(Boolean(registration.waiting));
      }
    });
  });
}

/** Lets the waiting service worker take over, then reloads the page on the new version. */
export function applyHubUpdate(registration: ServiceWorkerRegistration | null): void {
  const waiting = registration?.waiting;
  if (!waiting) return window.location.reload();
  navigator.serviceWorker.addEventListener('controllerchange', () => window.location.reload(), { once: true });
  waiting.postMessage({ type: 'SKIP_WAITING' });
}

interface Props {
  result: CheckResult;
  lang: Lang;
  onReload: () => void;
  onUpdateAll: (ids: string[]) => void;
  onDismiss: () => void;
}

/** Banner showing the outcome of "Check for updates". */
export function UpdateResult({ result, lang, onReload, onUpdateAll, onDismiss }: Props) {
  const t = makeT(strings, lang);
  const dismiss = (
    <Button variant="ghost" onClick={onDismiss} aria-label={t('dismiss')}>
      ✕
    </Button>
  );

  if (result.kind === 'checking') {
    return (
      <div className="hub-banner" role="status">
        <span>{t('checking')}</span>
      </div>
    );
  }
  if (result.kind !== 'done') {
    const key = { offline: 'checkOffline', failed: 'checkFailed', unavailable: 'checkUnavailable' } as const;
    return (
      <div className="hub-banner" role="status">
        <span>{t(key[result.kind])}</span>
        {dismiss}
      </div>
    );
  }
  if (!result.hub && result.apps.length === 0) {
    return (
      <div className="hub-banner" role="status">
        <span>✓ {t('upToDate')}</span>
        {dismiss}
      </div>
    );
  }

  const names = result.apps.map((id) => {
    const app = apps.find((a) => a.id === id);
    return app ? pick(app.name, lang) : id;
  });
  return (
    <div className="hub-banner hub-banner--stack" role="status">
      {result.hub && (
        <div className="hub-banner__row">
          <span>{t('hubUpdateReady')}</span>
          <Button variant="primary" onClick={onReload}>
            {t('reload')}
          </Button>
        </div>
      )}
      {result.apps.length > 0 && (
        <div className="hub-banner__row">
          <span>
            {t('appsUpdateReady')} {names.join(lang === 'zh' ? '、' : ', ')}
          </span>
          <Button variant="primary" onClick={() => onUpdateAll(result.apps)}>
            {t('updateAll')}
          </Button>
        </div>
      )}
      <div className="hub-banner__row hub-banner__row--end">{dismiss}</div>
    </div>
  );
}
