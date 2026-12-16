import { Avatar } from './Avatar';
import { CHAPTERS } from './chapters';
import { chapterPeople } from './engine';
import { relationSentence } from './kinship';
import { DYNASTY_LABEL, childrenOf, parentsOf, person, spousesOf } from './people';
import type { Person } from './types';

interface Props {
  id: string;
  /** The current group owner, to show how this person relates to them. */
  owner?: string;
  onOpen: (id: string) => void;
  onTree: (id: string) => void;
  onClose: () => void;
}

function Chips({ label, people, onOpen }: { label: string; people: Person[]; onOpen: (id: string) => void }) {
  if (!people.length) return null;
  return (
    <div className="rc-card__row">
      <span className="rc-card__label">{label}</span>
      <div className="rc-chips">
        {people.map((p) => (
          <button type="button" key={p.id} className="rc-chip" onClick={() => onOpen(p.id)}>
            <Avatar id={p.id} size={28} />
            <span>{p.name}</span>
          </button>
        ))}
      </div>
    </div>
  );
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
        <Chips label="父母" people={parentsOf(id)} onOpen={onOpen} />
        <Chips label="配偶" people={spousesOf(id)} onOpen={onOpen} />
        <Chips label="子女" people={childrenOf(id)} onOpen={onOpen} />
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
