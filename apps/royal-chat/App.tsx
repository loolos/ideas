import { useState } from 'react';
import { AppShell } from '../../shared/ui';
import { createStorage, usePersistentState } from '../../shared/storage';
import { Avatar } from './Avatar';
import { CHAPTERS, COMING } from './chapters';
import { Chat } from './Chat';
import { crowns, type ChapterProgress, type Progress } from './engine';
import { PersonCard } from './PersonCard';
import { setLang, t, loc, type Lang } from './i18n';
import { nameOf } from './people';
import { Tree } from './Tree';
import './royal.css';

const storage = createStorage('royal-chat');

type Screen = { kind: 'list' } | { kind: 'chat'; id: string } | { kind: 'tree'; start: string };
type Sheet = { kind: 'person'; id: string; owner?: string } | { kind: 'members'; ids: string[]; owner: string; names: Record<string, string> } | null;

const FRESH: ChapterProgress = { pos: 1, picks: {} };

export default function App() {
  const [progress, setProgress] = usePersistentState<Progress>(storage, 'progress-v1', {});
  const [screen, setScreen] = useState<Screen>({ kind: 'list' });
  const [sheet, setSheet] = useState<Sheet>(null);
  const [lang, setLangState] = usePersistentState<Lang>(storage, 'lang', 'zh');
  const [order, setOrder] = usePersistentState<'volume' | 'year'>(storage, 'order', 'volume');
  const startYear = (c: (typeof CHAPTERS)[number]) => parseInt(c.years, 10);
  const listed = order === 'year' ? [...CHAPTERS].sort((a, b) => startYear(a) - startYear(b) || a.no - b.no) : CHAPTERS;
  // Plain helpers read the language from i18n.ts, so set it before anything renders.
  setLang(lang);
  const langButton = (
    <button type="button" className="rc-btn rc-lang" onClick={() => setLangState(lang === 'zh' ? 'en' : 'zh')} aria-label={t('Switch to English', '切换到中文')}>
      {lang === 'zh' ? 'EN' : '中'}
    </button>
  );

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
    <div className="rc-sheet" role="dialog" aria-modal="true" aria-label={t('群成员', 'Members')} onClick={() => setSheet(null)}>
      <div className="rc-sheet__panel" onClick={(e) => e.stopPropagation()}>
        <button type="button" className="rc-sheet__close" onClick={() => setSheet(null)} aria-label={t('关闭', 'Close')}>
          ×
        </button>
        <div className="rc-sheet__title">{t(`群成员（${sheet.ids.length}）`, `Members (${sheet.ids.length})`)}</div>
        <div className="rc-members">
          {sheet.ids.map((id) => (
            <button type="button" key={id} className="rc-node" onClick={() => openPerson(id, sheet.owner)}>
              <Avatar id={id} size={48} />
              <span className="rc-node__name">{sheet.names[id] ?? nameOf(id)}</span>
              {id === sheet.owner && <span className="rc-node__years">{t('♛ 群主', '♛ Crown')}</span>}
            </button>
          ))}
        </div>
      </div>
    </div>
  ) : null;

  if (screen.kind === 'chat') {
    const idx = listed.findIndex((c) => c.id === screen.id);
    const ch = listed[idx];
    const next = listed[idx + 1];
    return (
      <>
        <Chat
          key={ch.id}
          chapter={ch}
          progress={progress[ch.id] ?? FRESH}
          onProgress={(p) => setProgress((all) => ({ ...all, [ch.id]: p }))}
          onPerson={openPerson}
          onMembers={(ids, owner, names) => setSheet({ kind: 'members', ids, owner, names })}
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
        title={t('王室族谱', 'Royal family tree')}
        actions={
          <>
            {langButton}
            <button type="button" className="rc-btn" onClick={() => setScreen({ kind: 'list' })}>
              {t('群聊', 'Chats')}
            </button>
          </>
        }
      >
        <Tree key={screen.start} start={screen.start} onPerson={(id) => openPerson(id)} />
        {sheetView}
      </AppShell>
    );
  }

  return (
    <AppShell
      title={t('王室群聊', 'Royal Group Chat')}
      actions={
        <>
          {langButton}
          <button type="button" className="rc-btn" onClick={() => setScreen({ kind: 'tree', start: 'henry7' })}>
            {t('族谱', 'Tree')}
          </button>
        </>
      }
    >
      <p className="rc-intro">
        {t(
          '欧洲王室的关系乱成一锅粥？把它们拉进群聊。群主就是王位：国王去世会「退出群聊」，王位传给谁就「转让群主」。关键时刻由你来选新群主，选完揭晓史实。',
          'Europe’s royal families are a tangle. So put them in group chats. The group owner holds the crown: a king who dies “leaves the group”, and the crown passes as “new group owner”. At key moments you choose the next owner, then see what really happened.',
        )}
      </p>
      <div className="rc-order" role="group" aria-label={t('排序', 'Order')}>
        <button type="button" className={`rc-order__btn ${order === 'volume' ? 'is-on' : ''}`} aria-pressed={order === 'volume'} onClick={() => setOrder('volume')}>
          {t('按卷', 'By volume')}
        </button>
        <button type="button" className={`rc-order__btn ${order === 'year' ? 'is-on' : ''}`} aria-pressed={order === 'year'} onClick={() => setOrder('year')}>
          {t('按年份', 'By year')}
        </button>
      </div>
      <div className="rc-list">
        {listed.map((c, i) => {
          const p = progress[c.id];
          const { got, max } = crowns(c, p);
          const finished = !!p && p.pos >= c.msgs.length;
          const head =
            order === 'volume' && c.volume !== listed[i - 1]?.volume ? (
              <div key={`v-${c.volume}`} className="rc-list__volume">
                {loc(c, 'volume')}
              </div>
            ) : null;
          return [
            head,
            <button type="button" key={c.id} className="rc-row" onClick={() => setScreen({ kind: 'chat', id: c.id })}>
              <span className="rc-row__avatar">
                <Avatar id={c.owner} size={48} />
                {!p && <span className="rc-dot" aria-label={t('未读', 'Unread')} />}
              </span>
              <span className="rc-row__main">
                <span className="rc-row__top">
                  <span className="rc-row__title">
                    {t(`第${c.no}章 `, `Ch. ${c.no} `)}
                    {loc(c, 'title')}
                  </span>
                  <span className="rc-row__years">{c.years}</span>
                </span>
                <span className="rc-row__group">
                  {order === 'year' && <>{loc(c, 'volume')} · </>}
                  {loc(c, 'group')}
                </span>
                <span className="rc-row__blurb">
                  {finished
                    ? t(`已读完 · ♛ ${got}/${max}`, `Finished · ♛ ${got}/${max}`)
                    : p
                      ? t(`读到一半 · ♛ ${got}/${max}`, `In progress · ♛ ${got}/${max}`)
                      : loc(c, 'blurb')}
                </span>
              </span>
            </button>,
          ];
        })}
        {COMING.length > 0 && <div className="rc-list__volume">{t('即将建群', 'Coming soon')}</div>}
        {COMING.map((c) => (
          <div key={c.title} className="rc-row rc-row--soon">
            <span className="rc-row__main">
              <span className="rc-row__top">
                <span className="rc-row__title">{loc(c, 'title')}</span>
                <span className="rc-row__years">{c.years}</span>
              </span>
              <span className="rc-row__group">{loc(c, 'volume')}</span>
            </span>
          </div>
        ))}
      </div>
      <div className="rc-legend">
        <div className="rc-tree__label">{t('消息标签', 'Message tags')}</div>
        {lang === 'zh' ? (
          <p>
            <span className="rc-tag rc-tag--史实">史实</span> 确实发生过 <span className="rc-tag rc-tag--原话">原话</span> 有文献记载的话{' '}
            <span className="rc-tag rc-tag--传说">传说</span> 流传很广但来源可疑 <span className="rc-tag rc-tag--争议">争议</span> 至今没有定论。
            没有标签的聊天是演绎，只表达有据可查的态度。点标签可以展开注释。
          </p>
        ) : (
          <p>
            <span className="rc-tag rc-tag--史实">Fact</span> it happened <span className="rc-tag rc-tag--原话">Quote</span> words on record{' '}
            <span className="rc-tag rc-tag--传说">Legend</span> widely told, doubtful source <span className="rc-tag rc-tag--争议">Disputed</span> still argued
            over. Untagged chat is dramatised and only voices attitudes we can document. Tap a tag to read the note.
          </p>
        )}
      </div>
      {sheetView}
    </AppShell>
  );
}
