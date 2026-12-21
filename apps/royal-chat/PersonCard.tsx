import { Avatar } from './Avatar';
import { FamilyGraph } from './FamilyGraph';
import { CHAPTERS } from './chapters';
import { chapterPeople } from './engine';
import { relationSentence } from './kinship';
import { getLang, t } from './i18n';
import { dynastyLabel, person, textOf } from './people';
import { NAMES } from './names';

interface Props {
  id: string;
  /** The current group owner, to show how this person relates to them. */
  owner?: string;
  onOpen: (id: string) => void;
  onTree: (id: string) => void;
  onClose: () => void;
}

export function PersonCard({ id, owner, onOpen, onTree, onClose }: Props) {
  const p = person(id);
  const tx = textOf(id);
  const chats = CHAPTERS.filter((c) => chapterPeople(c).has(id));
  return (
    <div className="rc-sheet" role="dialog" aria-modal="true" aria-label={t(`${tx.name}的名片`, `${tx.name}’s card`)} onClick={onClose}>
      <div className="rc-sheet__panel" onClick={(e) => e.stopPropagation()}>
        <button type="button" className="rc-sheet__close" onClick={onClose} aria-label={t('关闭', 'Close')}>
          ×
        </button>
        <div className="rc-card__head">
          <Avatar id={id} size={76} />
          <div className="rc-card__names">
            <div className="rc-card__name">{tx.name}</div>
            {p.orig !== tx.name && <div className="rc-card__orig">{p.orig}</div>}
            {NAMES[id] && (
              <div className="rc-card__orig">
                {NAMES[id].map(([from, zh, en], i) => (
                  <span key={i}>
                    {i > 0 && ' → '}
                    {getLang() === 'en' ? en : zh}
                    {from && ` (${from.slice(0, 4)})`}
                  </span>
                ))}
              </div>
            )}
            <div className="rc-card__meta">
              <span className={`rc-dyn-chip rc-dyn-${p.dynasty}`}>{dynastyLabel(p.dynasty)}</span>
              <span>
                {p.born}–{p.died}
              </span>
            </div>
          </div>
        </div>
        {tx.epithet && <div className="rc-card__epithet">{t(`「${tx.epithet}」`, `“${tx.epithet}”`)}</div>}
        {tx.reign && <div className="rc-card__reign">{tx.reign}</div>}
        <p className="rc-card__bio">{tx.bio}</p>
        {owner && owner !== id && <div className="rc-card__rel">{relationSentence(id, owner)}
            {t('（群主）', ' (current crown)')}</div>}
        <div className="rc-card__row">
          <span className="rc-card__label">{t('家族关系图（点任何人看他的名片）', 'Family graph (tap anyone for their card)')}</span>
          <FamilyGraph id={id} onOpen={onOpen} />
        </div>
        {chats.length > 1 && (
          <div className="rc-card__row">
            <span className="rc-card__label">{t('共同群聊', 'Also in')}</span>
            <div className="rc-card__chats">{chats.map((c) => t(`第${c.no}章 ${c.title}`, `Ch. ${c.no} ${c.en?.title ?? c.title}`)).join(t('、', ', '))}</div>
          </div>
        )}
        <button type="button" className="rc-btn rc-btn--wide" onClick={() => onTree(id)}>
          {t('在族谱里查看', 'Show in the family tree')}
        </button>
      </div>
    </div>
  );
}
