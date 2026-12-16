import { useState } from 'react';
import { AppShell } from '../../shared/ui';
import { createStorage, usePersistentState } from '../../shared/storage';
import { Avatar } from './Avatar';
import { CHAPTERS, COMING } from './chapters';
import { Chat } from './Chat';
import { crowns, type ChapterProgress, type Progress } from './engine';
import { PersonCard } from './PersonCard';
import { person } from './people';
import { Tree } from './Tree';
import './royal.css';

const storage = createStorage('royal-chat');

type Screen = { kind: 'list' } | { kind: 'chat'; id: string } | { kind: 'tree'; start: string };
type Sheet = { kind: 'person'; id: string; owner?: string } | { kind: 'members'; ids: string[]; owner: string } | null;

const FRESH: ChapterProgress = { pos: 1, picks: {} };

export default function App() {
  const [progress, setProgress] = usePersistentState<Progress>(storage, 'progress-v1', {});
  const [screen, setScreen] = useState<Screen>({ kind: 'list' });
  const [sheet, setSheet] = useState<Sheet>(null);

  const openPerson = (id: string, owner?: string) => setSheet({ kind: 'person', id, owner });
  const sheetView = sheet?.kind === 'person' ? (
    <PersonCard
      id={sheet.id}
      owner={sheet.owner}
      onOpen={(id) => openPerson(id, sheet.owner)}
      onTree={(id) => {
        setSheet(null);
        setScreen({ kind: 'tree', start: id });
      }}
      onClose={() => setSheet(null)}
    />
  ) : sheet?.kind === 'members' ? (
    <div className="rc-sheet" role="dialog" aria-modal="true" aria-label="群成员" onClick={() => setSheet(null)}>
      <div className="rc-sheet__panel" onClick={(e) => e.stopPropagation()}>
        <button type="button" className="rc-sheet__close" onClick={() => setSheet(null)} aria-label="关闭">
          ×
        </button>
        <div className="rc-sheet__title">群成员（{sheet.ids.length}）</div>
        <div className="rc-members">
          {sheet.ids.map((id) => (
            <button type="button" key={id} className="rc-node" onClick={() => openPerson(id, sheet.owner)}>
              <Avatar id={id} size={48} />
              <span className="rc-node__name">{person(id).name}</span>
              {id === sheet.owner && <span className="rc-node__years">♛ 群主</span>}
            </button>
          ))}
        </div>
      </div>
    </div>
  ) : null;

  if (screen.kind === 'chat') {
    const idx = CHAPTERS.findIndex((c) => c.id === screen.id);
    const ch = CHAPTERS[idx];
    const next = CHAPTERS[idx + 1];
    return (
      <>
        <Chat
          key={ch.id}
          chapter={ch}
          progress={progress[ch.id] ?? FRESH}
          onProgress={(p) => setProgress((all) => ({ ...all, [ch.id]: p }))}
          onPerson={openPerson}
          onMembers={(ids, owner) => setSheet({ kind: 'members', ids, owner })}
          onBack={() => setScreen({ kind: 'list' })}
          onNext={next ? () => setScreen({ kind: 'chat', id: next.id }) : undefined}
        />
        {sheetView}
      </>
    );
  }

  if (screen.kind === 'tree') {
    return (
      <AppShell
        title="王室族谱"
        actions={
          <button type="button" className="rc-btn" onClick={() => setScreen({ kind: 'list' })}>
            群聊
          </button>
        }
      >
        <Tree key={screen.start} start={screen.start} onPerson={(id) => openPerson(id)} />
        {sheetView}
      </AppShell>
    );
  }

  return (
    <AppShell
      title="王室群聊"
      actions={
        <button type="button" className="rc-btn" onClick={() => setScreen({ kind: 'tree', start: 'henry7' })}>
          族谱
        </button>
      }
    >
      <p className="rc-intro">
        欧洲王室的关系乱成一锅粥？把它们拉进群聊。群主就是王位：国王去世会「退出群聊」，王位传给谁就「转让群主」。关键时刻由你来选新群主，选完揭晓史实。
      </p>
      <div className="rc-list">
        {CHAPTERS.map((c, i) => {
          const p = progress[c.id];
          const { got, max } = crowns(c, p);
          const finished = !!p && p.pos >= c.msgs.length;
          const head =
            c.volume !== CHAPTERS[i - 1]?.volume ? (
              <div key={`v-${c.volume}`} className="rc-list__volume">
                {c.volume}
              </div>
            ) : null;
          return [
            head,
            <button type="button" key={c.id} className="rc-row" onClick={() => setScreen({ kind: 'chat', id: c.id })}>
              <span className="rc-row__avatar">
                <Avatar id={c.owner} size={48} />
                {!p && <span className="rc-dot" aria-label="未读" />}
              </span>
              <span className="rc-row__main">
                <span className="rc-row__top">
                  <span className="rc-row__title">
                    第{c.no}章 {c.title}
                  </span>
                  <span className="rc-row__years">{c.years}</span>
                </span>
                <span className="rc-row__group">{c.group}</span>
                <span className="rc-row__blurb">
                  {finished ? `已读完 · ♛ ${got}/${max}` : p ? `读到一半 · ♛ ${got}/${max}` : c.blurb}
                </span>
              </span>
            </button>,
          ];
        })}
        <div className="rc-list__volume">即将建群</div>
        {COMING.map((c) => (
          <div key={c.title} className="rc-row rc-row--soon">
            <span className="rc-row__main">
              <span className="rc-row__top">
                <span className="rc-row__title">{c.title}</span>
                <span className="rc-row__years">{c.years}</span>
              </span>
              <span className="rc-row__group">{c.volume}</span>
            </span>
          </div>
        ))}
      </div>
      <div className="rc-legend">
        <div className="rc-tree__label">消息标签</div>
        <p>
          <span className="rc-tag rc-tag--史实">史实</span> 确实发生过 <span className="rc-tag rc-tag--原话">原话</span> 有文献记载的话{' '}
          <span className="rc-tag rc-tag--传说">传说</span> 流传很广但来源可疑 <span className="rc-tag rc-tag--争议">争议</span> 至今没有定论。
          没有标签的聊天是演绎，只表达有据可查的态度。点标签可以展开注释。
        </p>
      </div>
      {sheetView}
    </AppShell>
  );
}
