import { Avatar } from './Avatar';
import { FamilyGraph } from './FamilyGraph';
import { CHAPTERS } from './chapters';
import { chapterPeople } from './engine';
import { relationSentence } from './kinship';
import { DYNASTY_LABEL, person } from './people';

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
  const chats = CHAPTERS.filter((c) => chapterPeople(c).has(id));
  return (
    <div className="rc-sheet" role="dialog" aria-modal="true" aria-label={`${p.name}的名片`} onClick={onClose}>
      <div className="rc-sheet__panel" onClick={(e) => e.stopPropagation()}>
        <button type="button" className="rc-sheet__close" onClick={onClose} aria-label="关闭">
          ×
        </button>
        <div className="rc-card__head">
          <Avatar id={id} size={76} />
          <div className="rc-card__names">
            <div className="rc-card__name">{p.name}</div>
            <div className="rc-card__orig">{p.orig}</div>
            <div className="rc-card__meta">
              <span className={`rc-dyn-chip rc-dyn-${p.dynasty}`}>{DYNASTY_LABEL[p.dynasty]}</span>
              <span>
                {p.born}–{p.died}
              </span>
            </div>
          </div>
        </div>
        {p.epithet && <div className="rc-card__epithet">「{p.epithet}」</div>}
        {p.reign && <div className="rc-card__reign">{p.reign}</div>}
        <p className="rc-card__bio">{p.bio}</p>
        {owner && owner !== id && <div className="rc-card__rel">{relationSentence(id, owner)}（群主）</div>}
        <div className="rc-card__row">
          <span className="rc-card__label">家族关系图（点任何人看他的名片）</span>
          <FamilyGraph id={id} onOpen={onOpen} />
        </div>
        {chats.length > 1 && (
          <div className="rc-card__row">
            <span className="rc-card__label">共同群聊</span>
            <div className="rc-card__chats">{chats.map((c) => `第${c.no}章 ${c.title}`).join('、')}</div>
          </div>
        )}
        <button type="button" className="rc-btn rc-btn--wide" onClick={() => onTree(id)}>
          在族谱里查看
        </button>
      </div>
    </div>
  );
}
