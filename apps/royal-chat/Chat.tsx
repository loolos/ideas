import { useEffect, useRef, useState } from 'react';
import { Avatar } from './Avatar';
import { groupState, isQuestion, isRight, type ChapterProgress } from './engine';
import { person } from './people';
import type { Chapter, ChoiceMsg, Msg, Note, QuizMsg } from './types';

interface Props {
  chapter: Chapter;
  progress: ChapterProgress;
  onProgress: (p: ChapterProgress) => void;
  onPerson: (id: string, owner: string) => void;
  onBack: () => void;
  onNext?: () => void;
  onMembers: (members: string[], owner: string) => void;
}

function TagButton({ note }: { note: Note }) {
  const [open, setOpen] = useState(false);
  if (!note.tag) return null;
  return (
    <>
      <button
        type="button"
        className={`rc-tag rc-tag--${note.tag}`}
        onClick={() => note.note && setOpen((o) => !o)}
        aria-expanded={note.note ? open : undefined}
      >
        {note.tag}
        {note.note ? (open ? ' ▴' : ' ▾') : ''}
      </button>
      {open && note.note && <span className="rc-note">{note.note}</span>}
    </>
  );
}

function Who({ id, onPerson }: { id: string; onPerson: (id: string) => void }) {
  return (
    <button type="button" className="rc-name-link" onClick={() => onPerson(id)}>
      {person(id).name}
    </button>
  );
}

function System({ children, note }: { children: React.ReactNode; note?: Note }) {
  return (
    <div className="rc-sys">
      <div className="rc-sys__text">
        {children}
        {note && <TagButton note={note} />}
      </div>
    </div>
  );
}

function Bubble({ who, onPerson, children, note }: { who: string; onPerson: (id: string) => void; children: React.ReactNode; note?: Note }) {
  return (
    <div className="rc-msg">
      <button type="button" className="rc-msg__avatar" onClick={() => onPerson(who)} aria-label={`${person(who).name}的名片`}>
        <Avatar id={who} size={40} />
      </button>
      <div className="rc-msg__body">
        <div className="rc-msg__name">{person(who).name}</div>
        <div className="rc-bubble">
          {children}
          {note && <TagButton note={note} />}
        </div>
      </div>
    </div>
  );
}

function Mine({ children }: { children: React.ReactNode }) {
  return (
    <div className="rc-msg rc-msg--mine">
      <div className="rc-msg__body">
        <div className="rc-bubble rc-bubble--mine">{children}</div>
      </div>
      <div className="rc-me" aria-hidden="true">
        我
      </div>
    </div>
  );
}

function ChoiceView({ m, pick, onPerson }: { m: ChoiceMsg; pick?: number; onPerson: (id: string) => void }) {
  const fact = m.options.find((o) => o.fact)!;
  const chosen = pick === undefined ? undefined : m.options[pick];
  return (
    <>
      <div className="rc-crown-card">
        <div className="rc-crown-card__title">♛ 群主之位空缺</div>
        <div>{m.prompt}</div>
      </div>
      {chosen && (
        <>
          <Mine>
            我把王冠交给 <b>{person(chosen.who).name}</b>
          </Mine>
          <div className={`rc-reveal ${chosen.fact ? 'rc-reveal--fact' : ''}`}>
            <div className="rc-reveal__title">{chosen.fact ? '♛ 与史实一致' : '史实'}</div>
            <div className="rc-reveal__who">
              <Avatar id={fact.who} size={32} /> <Who id={fact.who} onPerson={onPerson} />
            </div>
            <p>{m.history}</p>
          </div>
          {!chosen.fact && chosen.whatIf && (
            <div className="rc-reveal rc-reveal--alt">
              <div className="rc-reveal__title">架空推演：如果是{person(chosen.who).name}</div>
              <p>{chosen.whatIf}</p>
            </div>
          )}
          {!chosen.fact && <System>历史没有如果。</System>}
        </>
      )}
    </>
  );
}

function QuizView({ m, pick, onPerson }: { m: QuizMsg; pick?: number; onPerson: (id: string) => void }) {
  return (
    <>
      <Bubble who={m.asker} onPerson={onPerson}>
        {m.prompt}
      </Bubble>
      {pick !== undefined && (
        <>
          <Mine>{m.options[pick].text}</Mine>
          <Bubble who={m.asker} onPerson={onPerson}>
            <span className={isRight(m, pick) ? 'rc-ok' : 'rc-no'}>{isRight(m, pick) ? '♛ 答对了。' : '不对哦。'}</span>
            {m.explain}
          </Bubble>
        </>
      )}
    </>
  );
}

function Line({ m, pick, onPerson }: { m: Msg; pick?: number; onPerson: (id: string) => void }) {
  switch (m.k) {
    case 'date':
      return (
        <div className="rc-date">
          <span>{m.text}</span>
        </div>
      );
    case 'say':
      return (
        <Bubble who={m.who} onPerson={onPerson} note={m}>
          {m.text}
        </Bubble>
      );
    case 'sys':
      return <System note={m}>{m.text}</System>;
    case 'join':
      return (
        <System note={m}>
          <Who id={m.who} onPerson={onPerson} /> 加入了群聊{m.why ? `（${m.why}）` : ''}
        </System>
      );
    case 'leave':
      return (
        <System note={m}>
          <Who id={m.who} onPerson={onPerson} /> 退出了群聊{m.why ? `（${m.why}）` : ''}
        </System>
      );
    case 'owner':
      return (
        <div className="rc-sys rc-sys--owner">
          <div className="rc-sys__text">
            ♛ 群主已转让给 <Who id={m.who} onPerson={onPerson} />
            <TagButton note={m} />
          </div>
        </div>
      );
    case 'rename':
      return <System>群名已改为「{m.name}」</System>;
    case 'choice':
      return <ChoiceView m={m} pick={pick} onPerson={onPerson} />;
    case 'quiz':
      return <QuizView m={m} pick={pick} onPerson={onPerson} />;
  }
}

export function Chat({ chapter, progress, onProgress, onPerson, onBack, onNext, onMembers }: Props) {
  const { pos, picks } = progress;
  const shown = chapter.msgs.slice(0, pos);
  const last = shown[shown.length - 1];
  const waiting = last && isQuestion(last) && picks[pos - 1] === undefined ? last : undefined;
  const done = pos >= chapter.msgs.length && !waiting;
  const state = groupState(chapter, pos);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Wait a frame so the footer has its final height, then follow the newest message.
    const id = requestAnimationFrame(() => {
      const el = scrollRef.current;
      if (el) el.scrollTo({ top: el.scrollHeight, behavior: 'smooth' });
    });
    return () => cancelAnimationFrame(id);
  }, [pos, picks]);

  const advance = () => {
    if (waiting || done) return;
    onProgress({ pos: pos + 1, picks });
  };
  const answer = (i: number) => onProgress({ pos, picks: { ...picks, [pos - 1]: i } });
  const openPerson = (id: string) => onPerson(id, state.owner);

  return (
    <div className="rc-chat">
      <header className="rc-chat__bar">
        <button type="button" className="rc-icon-btn" onClick={onBack} aria-label="返回群列表">
          ‹
        </button>
        <div className="rc-chat__title">
          <div className="rc-chat__name">
            {state.name}（{state.members.length}）
          </div>
          <div className="rc-chat__sub">
            第{chapter.no}章 {chapter.title} · {chapter.years}
          </div>
        </div>
        <button type="button" className="rc-icon-btn" onClick={() => onMembers(state.members, state.owner)} aria-label="群成员">
          ⋯
        </button>
      </header>
      <div
        className="rc-chat__scroll"
        ref={scrollRef}
        onClick={(e) => {
          if (!(e.target as Element).closest('button')) advance();
        }}
      >
        <div className="rc-owner-strip">
          群主：
          <button type="button" className="rc-name-link" onClick={() => openPerson(state.owner)}>
            <Avatar id={state.owner} size={22} /> {person(state.owner).name}
          </button>
        </div>
        {shown.map((m, i) => (
          <Line key={i} m={m} pick={picks[i]} onPerson={openPerson} />
        ))}
      </div>
      <footer className="rc-chat__foot">
        {waiting?.k === 'choice' && (
          <div className="rc-options">
            <div className="rc-options__hint">选一位新群主：</div>
            {waiting.options.map((o, i) => (
              <button type="button" key={o.who} className="rc-option rc-option--person" onClick={() => answer(i)}>
                <Avatar id={o.who} size={36} />
                <span>
                  <b>{person(o.who).name}</b>
                  <small>{o.claim}</small>
                </span>
              </button>
            ))}
          </div>
        )}
        {waiting?.k === 'quiz' && (
          <div className="rc-options">
            <div className="rc-options__hint">回复 @{person(waiting.asker).name}：</div>
            {waiting.options.map((o, i) => (
              <button type="button" key={i} className="rc-option" onClick={() => answer(i)}>
                {o.text}
              </button>
            ))}
          </div>
        )}
        {!waiting && !done && (
          <button type="button" className="rc-next" onClick={advance}>
            继续 ▸
          </button>
        )}
        {done && (
          <div className="rc-done">
            <button type="button" className="rc-btn" onClick={onBack}>
              回到群列表
            </button>
            {onNext && (
              <button type="button" className="rc-btn rc-btn--primary" onClick={onNext}>
                下一章 ▸
              </button>
            )}
          </div>
        )}
      </footer>
    </div>
  );
}
