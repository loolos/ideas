import { useState } from 'react';
import { pick, type Lang } from '../shared/i18n';
import type { AppMeta } from '../shared/types';
import { Button, Card } from '../shared/ui';
import { strings } from './strings';
import { tagName } from './tags';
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
  const [open, setOpen] = useState(false);

  return (
    <Card className="hub-card">
      <div className="hub-card__top">
        <a className="hub-card__head" href={`${import.meta.env.BASE_URL}apps/${app.id}/`}>
          <img className="hub-card__icon" src={app.icon} alt="" width={52} height={52} />
          <div className="hub-card__text">
            <h2 className="hub-card__name">{pick(app.name, lang)}</h2>
            <p className={open ? 'hub-card__desc' : 'hub-card__desc hub-card__desc--short'}>{pick(app.description, lang)}</p>
          </div>
        </a>
        <Button
          variant="ghost"
          className="hub-card__more"
          aria-expanded={open}
          aria-label={`${pick(app.name, lang)}: ${t('more')}`}
          onClick={() => setOpen(!open)}
        >
          {open ? '▴' : '⋯'}
        </Button>
      </div>

      {status === 'ready' && <p className="hub-card__status hub-card__status--ok">✓ {t('offlineReady')}</p>}
      {status === 'outdated' && <p className="hub-card__status">↻ {t('offlineOutdated')}</p>}
      {offline?.error && (
        <p className="hub-card__status hub-card__status--err" title={offline.error}>
          {t('failed')}
        </p>
      )}
      {busy && <progress className="hub-card__progress" value={offline?.progress ?? 0} max={1} />}

      {status === 'outdated' && (
        <Button onClick={onDownload} disabled={busy}>
          {busy ? t('downloading') : t('update')}
        </Button>
      )}

      {open && (
        <>
          <div className="hub-card__meta">
            {app.languages.map((l) => (
              <span key={l} className="hub-chip hub-chip--lang">
                {LANG_LABEL[l]}
              </span>
            ))}
            {app.tags.map((tag) => (
              <span key={tag} className="hub-chip">
                {tagName(tag, lang)}
              </span>
            ))}
            {app.status === 'experimental' && <span className="hub-chip hub-chip--exp">{t('experimental')}</span>}
          </div>
          <div className="hub-card__actions">
            {status === 'none' && (
              <Button onClick={onDownload} disabled={busy}>
                {busy ? t('downloading') : t('download')}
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
        </>
      )}
    </Card>
  );
}
