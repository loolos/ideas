import { pick, type Lang } from '../shared/i18n';
import type { AppMeta } from '../shared/types';
import { Button, Card } from '../shared/ui';
import { strings } from './strings';
import type { AppOfflineState } from './useOffline';

interface Props {
  app: AppMeta;
  lang: Lang;
  offline: AppOfflineState | undefined;
  onDownload: () => void;
  onRemove: () => void;
  onClearData: () => void;
}

const LANG_LABEL: Record<Lang, string> = { en: 'EN', zh: '中文' };

export function AppCard({ app, lang, offline, onDownload, onRemove, onClearData }: Props) {
  const t = (key: keyof typeof strings) => pick(strings[key], lang);
  const status = offline?.status ?? 'unavailable';
  const busy = offline?.progress !== undefined;

  return (
    <Card className="hub-card">
      <a className="hub-card__head" href={`${import.meta.env.BASE_URL}apps/${app.id}/`}>
        <img className="hub-card__icon" src={app.icon} alt="" width={56} height={56} />
        <div className="hub-card__text">
          <h2 className="hub-card__name">{pick(app.name, lang)}</h2>
          <p className="hub-card__desc">{pick(app.description, lang)}</p>
        </div>
      </a>

      <div className="hub-card__meta">
        {app.languages.map((l) => (
          <span key={l} className="hub-chip hub-chip--lang">
            {LANG_LABEL[l]}
          </span>
        ))}
        {app.tags.map((tag) => (
          <span key={tag} className="hub-chip">
            {tag}
          </span>
        ))}
        {app.status === 'experimental' && <span className="hub-chip hub-chip--exp">{t('experimental')}</span>}
      </div>

      {status === 'ready' && <p className="hub-card__status hub-card__status--ok">✓ {t('offlineReady')}</p>}
      {status === 'outdated' && <p className="hub-card__status">↻ {t('offlineOutdated')}</p>}
      {offline?.error && (
        <p className="hub-card__status hub-card__status--err" title={offline.error}>
          {t('failed')}
        </p>
      )}
      {busy && <progress className="hub-card__progress" value={offline?.progress ?? 0} max={1} />}

      <div className="hub-card__actions">
        <a className="ui-btn ui-btn--primary" href={`${import.meta.env.BASE_URL}apps/${app.id}/`}>
          {t('open')}
        </a>
        {status === 'none' && (
          <Button onClick={onDownload} disabled={busy}>
            {busy ? t('downloading') : t('download')}
          </Button>
        )}
        {status === 'outdated' && (
          <Button onClick={onDownload} disabled={busy}>
            {busy ? t('downloading') : t('update')}
          </Button>
        )}
        {(status === 'ready' || status === 'outdated') && (
          <Button variant="ghost" onClick={onRemove} disabled={busy}>
            {t('remove')}
          </Button>
        )}
        <Button
          variant="ghost"
          className="hub-card__clear"
          onClick={() => {
            if (window.confirm(t('confirmClear'))) onClearData();
          }}
        >
          {t('clearData')}
        </Button>
      </div>
    </Card>
  );
}
