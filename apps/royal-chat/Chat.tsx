import { createContext, useContext, useEffect, useMemo, useRef, useState } from 'react';
import { Avatar } from './Avatar';
import { addressTerm } from './kinship';
import { linkify } from './linkify';
import { marriedBy, messageTimes, titleAt, wearsCrown } from './titles';
import { groupState, isBlocking, isRight, recalledLines, type ChapterProgress } from './engine';
import { TAG_EN, getLang, loc, t } from './i18n';
import { nameOf } from './people';
import { chapterNamers, nameBefore, nameFrom, nickDate, type Namer } from './names';
import type { Chapter, ChoiceMsg, DowryMsg, ForwardMsg, Msg, Note, QuizMsg, SpeakMsg } from './types';

interface Props {
  chapter: Chapter;
  progress: ChapterProgress;
  onProgress: (p: ChapterProgress) => void;
  onPerson: (id: string, owner: string) => void;
  onBack: () => void;
  onNext?: () => void;
  onMembers: (members: string[], owner: string, names: Record<string, string>) => void;
}

type Noted = Note & { en?: { note?: string } };

function TagButton({ note, onPerson }: { note: Noted; onPerson: (id: string) => void }) {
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
        {getLang() === 'en' ? TAG_EN[note.tag] : note.tag}
        {note.note ? (open ? ' ▴' : ' ▾') : ''}
      </button>
      {open && note.note && <span className="rc-note">{linkify(loc(note, 'note'), onPerson)}</span>}
    </>
  );
}

function Who({ id, onPerson }: { id: string; onPerson: (id: string) => void }) {
  const nm = useName();
  return (
    <button type="button" className="rc-name-link" onClick={() => onPerson(id)}>
      {nm(id)}
    </button>
  );
}

/** Names as they stand at the message being drawn (see names.ts). */
const NameContext = createContext<Namer>(nameOf);
const useName = () => useContext(NameContext);

/** The story time of the message being drawn, for speakers' titles. */
const WhenContext = createContext<number | undefined>(undefined);

function System({ children, note, onPerson }: { children: React.ReactNode; note?: Noted; onPerson: (id: string) => void }) {
  return (
    <div className="rc-sys">
      <div className="rc-sys__text">
        {children}
        {note && <TagButton note={note} onPerson={onPerson} />}
      </div>
    </div>
  );
}

function Bubble({ who, onPerson, children, note }: { who: string; onPerson: (id: string) => void; children: React.ReactNode; note?: Noted }) {
  const nm = useName();
  return (
    <div className="rc-msg">
      <button type="button" className="rc-msg__avatar" onClick={() => onPerson(who)} aria-label={t(`${nm(who)}的名片`, `${nm(who)}’s card`)}>
        <TimedAvatar id={who} size={40} />
      </button>
      <div className="rc-msg__body">
        <SpeakerName who={who} />
        <div className="rc-bubble">
          {children}
          {note && <TagButton note={note} onPerson={onPerson} />}
        </div>
      </div>
    </div>
  );
}

function TimedAvatar({ id, size }: { id: string; size: number }) {
  return <Avatar id={id} size={size} noCrown={!wearsCrown(id, useContext(WhenContext))} />;
}

function SpeakerName({ who }: { who: string }) {
  const nm = useName();
  const title = titleAt(who, useContext(WhenContext));
  return (
    <div className="rc-msg__name">
      {nm(who)}
      {title && <span className="rc-msg__title">{t(`（${title}）`, ` (${title})`)}</span>}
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
        {t('我', 'Me')}
      </div>
    </div>
  );
}

function ChoiceView({ m, pick, onPerson }: { m: ChoiceMsg; pick?: number; onPerson: (id: string) => void }) {
  const nm = useName();
  const fact = m.options.find((o) => o.fact)!;
  const chosen = pick === undefined ? undefined : m.options[pick];
  return (
    <>
      <div className="rc-crown-card">
        <div className="rc-crown-card__title">{t('♛ 群主之位空缺', '♛ The crown is vacant')}</div>
        <div>{linkify(loc(m, 'prompt'), onPerson)}</div>
      </div>
      {chosen && (
        <>
          <Mine>
            {t('我把王冠交给 ', 'I give the crown to ')}<b>{nm(chosen.who)}</b>
          </Mine>
          <div className={`rc-reveal ${chosen.fact ? 'rc-reveal--fact' : ''}`}>
            <div className="rc-reveal__title">{chosen.fact ? t('♛ 与史实一致', '♛ Just as history went') : t('史实', 'What really happened')}</div>
            <div className="rc-reveal__who">
              <Avatar id={fact.who} size={32} /> <Who id={fact.who} onPerson={onPerson} />
            </div>
            <p>{linkify(loc(m, 'history'), onPerson)}</p>
          </div>
          {!chosen.fact && chosen.whatIf && (
            <div className="rc-reveal rc-reveal--alt">
              <div className="rc-reveal__title">{t(`架空推演：如果是${nm(chosen.who)}`, `What if it had been ${nm(chosen.who)}?`)}</div>
              <p>{linkify(loc(chosen, 'whatIf'), onPerson)}</p>
            </div>
          )}
          {!chosen.fact && <System onPerson={onPerson}>{t('历史没有如果。', 'History has no what-ifs.')}</System>}
        </>
      )}
    </>
  );
}

function QuizView({ m, pick, onPerson }: { m: QuizMsg; pick?: number; onPerson: (id: string) => void }) {
  return (
    <>
      <Bubble who={m.asker} onPerson={onPerson}>
        {linkify(loc(m, 'prompt'), onPerson)}
      </Bubble>
      {pick !== undefined && (
        <>
          <Mine>{loc(m.options[pick], 'text')}</Mine>
          <Bubble who={m.asker} onPerson={onPerson}>
            <span className={isRight(m, pick) ? 'rc-ok' : 'rc-no'}>{isRight(m, pick) ? t('♛ 答对了。', '♛ Right. ') : t('不对哦。', 'Not quite. ')}</span>
            {linkify(loc(m, 'explain'), onPerson)}
          </Bubble>
        </>
      )}
    </>
  );
}

function SpeakView({ m, pick, onPerson }: { m: SpeakMsg; pick?: number; onPerson: (id: string) => void }) {
  const nm = useName();
  const real = m.options.find((o) => o.real)!;
  const chosen = pick === undefined ? undefined : m.options[pick];
  return (
    <>
      <div className="rc-crown-card rc-crown-card--speak">
        <div className="rc-crown-card__title">{t(`🎭 你来替${nm(m.who)}说一句`, `🎭 You speak for ${nm(m.who)}`)}</div>
        <div>{linkify(loc(m, 'prompt'), onPerson)}</div>
      </div>
      {chosen && (
        <>
          <Bubble who={m.who} onPerson={onPerson}>
            <ReplyTo m={{ who: m.who, to: m.to, text: chosen.text }} onPerson={onPerson} />
            {loc(chosen, 'text')}
          </Bubble>
          <div className={`rc-reveal ${chosen.real ? 'rc-reveal--fact' : ''}`}>
            <div className="rc-reveal__title">{chosen.real ? t('♛ 这就是原话', '♛ Those were the real words') : t('原话其实是', 'What was really said')}</div>
            {!chosen.real && <p className="rc-quote">{t('「', '“')}{loc(real, 'text')}{t('」', '”')}</p>}
            <p>{linkify(loc(m, 'note'), onPerson)}</p>
          </div>
        </>
      )}
    </>
  );
}

function ForwardView({ m, pick, onPerson }: { m: ForwardMsg; pick?: number; onPerson: (id: string) => void }) {
  const chosen = pick === undefined ? undefined : m.options[pick];
  const en = getLang() === 'en';
  return (
    <>
      <Bubble who={m.from} onPerson={onPerson}>
        <div className="rc-letter">
          <div className="rc-letter__title">📜 {en ? (m.en?.letter?.title ?? m.letter.title) : m.letter.title}</div>
          <div className="rc-letter__text">{linkify(en ? (m.en?.letter?.text ?? m.letter.text) : m.letter.text, onPerson)}</div>
        </div>
      </Bubble>
      <div className="rc-crown-card rc-crown-card--forward">
        <div className="rc-crown-card__title">{t('📨 这封信转发给谁？', '📨 Where does this letter go?')}</div>
        <div>{linkify(loc(m, 'prompt'), onPerson)}</div>
      </div>
      {chosen && (
        <>
          <Mine>
            {t('转发给 ', 'Forward to ')}
            <b>{loc(chosen, 'name')}</b>
          </Mine>
          <div className={`rc-reveal ${chosen.correct ? 'rc-reveal--fact' : ''}`}>
            <div className="rc-reveal__title">
              {chosen.correct ? t('♛ 与史实一致', '♛ Just as history went') : t(`史实：它到了${loc(m.options.find((o) => o.correct)!, 'name')}手里`, `In fact it reached ${loc(m.options.find((o) => o.correct)!, 'name')}`)}
            </div>
            <p>{linkify(loc(m, 'history'), onPerson)}</p>
          </div>
        </>
      )}
    </>
  );
}

function DowryView({ m, opened, onPerson }: { m: DowryMsg; opened: boolean; onPerson: (id: string) => void }) {
  return (
    <>
      <Bubble who={m.from} onPerson={onPerson}>
        <div className={`rc-envelope ${opened ? 'rc-envelope--open' : ''}`}>
          <div className="rc-envelope__head">
            <span className="rc-envelope__seal" aria-hidden="true">🧧</span>
            <span>
              <b>{loc(m, 'title')}</b>
              <small>{opened ? t('已领取', 'Opened') : t('嫁妆红包', 'Dowry envelope')}</small>
            </span>
          </div>
          {opened && (
            <div className="rc-envelope__body">
              <ul className="rc-lands">
                {m.items.map((it, i) => (
                  <li key={i} style={{ animationDelay: `${i * 0.25}s` }}>
                    <span className="rc-land">
                      {it.from && <i className={`rc-land__dot rc-land__from rc-dyn-${it.from}`} aria-hidden="true" />}
                      {it.from && it.to && <span className="rc-land__arrow" aria-hidden="true">→</span>}
                      {it.to && <i className={`rc-land__dot rc-land__to rc-dyn-${it.to}`} aria-hidden="true" style={{ animationDelay: `${i * 0.25 + 0.4}s` }} />}
                      <b>{loc(it, 'name')}</b>
                    </span>
                    {it.detail && <small>{linkify(loc(it, 'detail'), onPerson)}</small>}
                  </li>
                ))}
              </ul>
              <p>{linkify(loc(m, 'note'), onPerson)}</p>
            </div>
          )}
        </div>
      </Bubble>
      {opened && (
        <System onPerson={onPerson}>
          🧧 <Who id={m.taker} onPerson={onPerson} /> {t('领取了', 'took')} <Who id={m.from} onPerson={onPerson} /> {t('的红包', '’s envelope')}
          <span className="rc-taker-why">{linkify(loc(m, 'takerWhy'), onPerson)}</span>
        </System>
      )}
    </>
  );
}

function Recalled({ m, onPerson }: { m: { who: string; text: string; en?: { text?: string } }; onPerson: (id: string) => void }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="rc-sys">
      <div className="rc-sys__text">
        <Who id={m.who} onPerson={onPerson} /> {t('撤回了一条消息', 'unsent a message')}{' '}
        <button type="button" className="rc-tag" onClick={() => setOpen((o) => !o)} aria-expanded={open}>
          {open ? t('收起 ▴', 'Hide ▴') : t('查看 ▾', 'Show ▾')}
        </button>
        {open && <span className="rc-note rc-note--recalled">{linkify(loc(m, 'text'), onPerson)}</span>}
      </div>
    </div>
  );
}

/** A line that already opens by calling someone, e.g. "爹，" or "陛下，". */
const OPENS_WITH_ADDRESS = /^(爹|爸|娘|妈|陛下|殿下|亲爱的|表|堂|姑|叔|舅|姐|妹|哥|弟|儿子|女儿|孩子|侄|外甥|岳父|嫂|夫人|伯爵|公爵|护国公|欢迎)/;

/**
 * "@[avatar]约克公爵理查 爹，……": who a line is said to, tappable, and the kinship
 * term if the text does not already open with one.
 */
function ReplyTo({ m, onPerson }: { m: { who: string; to?: string; text: string }; onPerson: (id: string) => void }) {
  const nm = useName();
  const when = useContext(WhenContext);
  if (!m.to) return null;
  let term = addressTerm(m.who, m.to);
  if (term === '亲爱的' && !marriedBy(m.who, m.to, when)) term = null;
  return (
    <>
      <button type="button" className="rc-at" onClick={() => onPerson(m.to!)} aria-label={t(`对${nm(m.to)}说`, `To ${nm(m.to)}`)}>
        @<TimedAvatar id={m.to} size={20} />
        {nm(m.to)}
      </button>{' '}
      {term && !OPENS_WITH_ADDRESS.test(m.text) && !m.text.startsWith(term) && `${term}，`}
    </>
  );
}

function Line({ m, pick, recalled, onPerson }: { m: Msg; pick?: number; recalled?: boolean; onPerson: (id: string) => void }) {
  const nm = useName();
  if (recalled && m.k === 'say') return <Recalled m={m} onPerson={onPerson} />;
  if (recalled && m.k === 'speak' && pick !== undefined) return <Recalled m={{ who: m.who, ...m.options[pick] }} onPerson={onPerson} />;
  switch (m.k) {
    case 'date':
      return (
        <div className="rc-date">
          <span>{loc(m, 'text')}</span>
        </div>
      );
    case 'say':
      return (
        <Bubble who={m.who} onPerson={onPerson} note={m}>
          <ReplyTo m={m} onPerson={onPerson} />
          {linkify(loc(m, 'text'), onPerson)}
        </Bubble>
      );
    case 'sys':
      return (
        <System note={m} onPerson={onPerson}>
          {linkify(loc(m, 'text'), onPerson)}
        </System>
      );
    case 'join':
      return (
        <System note={m} onPerson={onPerson}>
          <Who id={m.who} onPerson={onPerson} /> {t('加入了群聊', 'joined the group')}
          {m.why && <>{t('（', ' (')}{linkify(loc(m, 'why'), onPerson)}{t('）', ')')}</>}
        </System>
      );
    case 'leave':
      return (
        <System note={m} onPerson={onPerson}>
          <Who id={m.who} onPerson={onPerson} /> {t('退出了群聊', 'left the group')}
          {m.why && <>{t('（', ' (')}{linkify(loc(m, 'why'), onPerson)}{t('）', ')')}</>}
        </System>
      );
    case 'owner':
      return (
        <div className="rc-sys rc-sys--owner">
          <div className="rc-sys__text">
            {t('♛ 群主已转让给 ', '♛ The crown passes to ')}<Who id={m.who} onPerson={onPerson} />
            <TagButton note={m} onPerson={onPerson} />
          </div>
        </div>
      );
    case 'rename':
      return <System onPerson={onPerson}>{t(`群名已改为「${m.name}」`, `Group renamed to “${loc(m, 'name')}”`)}</System>;
    case 'choice':
      return <ChoiceView m={m} pick={pick} onPerson={onPerson} />;
    case 'quiz':
      return <QuizView m={m} pick={pick} onPerson={onPerson} />;
    case 'speak':
      return <SpeakView m={m} pick={pick} onPerson={onPerson} />;
    case 'forward':
      return <ForwardView m={m} pick={pick} onPerson={onPerson} />;
    case 'dowry':
      return <DowryView m={m} opened={pick !== undefined} onPerson={onPerson} />;
    case 'nick':
      return (
        <System onPerson={onPerson}>
          <button type="button" className="rc-name-link" onClick={() => onPerson(m.who)}>
            {nameBefore(m.who, m.at)}
          </button>{' '}
          {t('把群昵称改成了', 'changed their name to')}「{nameFrom(m.who, m.at)}」<span className="rc-taker-why">{nickDate(m.at)}</span>
        </System>
      );
    case 'gossip':
      return (
        <div className="rc-gossip">
          <div className="rc-gossip__title">{t('🍵 吃瓜时间', '🍵 Court gossip')}</div>
          <div>
            {linkify(loc(m, 'text'), onPerson)}
            <TagButton note={m} onPerson={onPerson} />
          </div>
        </div>
      );
    case 'recall':
      return (
        <System onPerson={onPerson}>
          🗑 {t(`${nm(m.who)}的消息被撤回：`, `${nm(m.who)}’s messages are struck out: `)}
          {linkify(loc(m, 'why'), onPerson)}
        </System>
      );
  }
}

export function Chat({ chapter, progress, onProgress, onPerson, onBack, onNext, onMembers }: Props) {
  const { pos, picks } = progress;
  const shown = chapter.msgs.slice(0, pos);
  const last = shown[shown.length - 1];
  const waiting = last && isBlocking(last) && picks[pos - 1] === undefined ? last : undefined;
  const done = pos >= chapter.msgs.length && !waiting;
  const state = groupState(chapter, pos);
  const groupName = getLang() === 'en' ? state.nameEn : state.name;
  const scrollRef = useRef<HTMLDivElement>(null);
  // Story time at each message: the latest date line before it.
  const times = useMemo(() => messageTimes(chapter.msgs), [chapter]);
  const recalled = useMemo(() => recalledLines(chapter, pos), [chapter, pos]);
  const namers = useMemo(() => chapterNamers(chapter, times), [chapter, times]);
  const nm = namers[Math.max(0, pos - 1)];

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
        <button type="button" className="rc-icon-btn" onClick={onBack} aria-label={t('返回群列表', 'Back to chats')}>
          ‹
        </button>
        <div className="rc-chat__title">
          <div className="rc-chat__name">
            {t(`${groupName}（${state.members.length}）`, `${groupName} (${state.members.length})`)}
          </div>
          <div className="rc-chat__sub">
            {t(`第${chapter.no}章 `, `Ch. ${chapter.no} `)}
            {loc(chapter, 'title')} · {chapter.years}
          </div>
        </div>
        <button type="button" className="rc-icon-btn" onClick={() => onMembers(state.members, state.owner, Object.fromEntries(state.members.map((id) => [id, nm(id)])))} aria-label={t('群成员', 'Members')}>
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
          {t('群主：', 'Crown: ')}
          <button type="button" className="rc-name-link" onClick={() => openPerson(state.owner)}>
            <Avatar id={state.owner} size={22} /> {nm(state.owner)}
          </button>
        </div>
        {shown.map((m, i) => (
          <WhenContext.Provider key={i} value={times[i]}>
            <NameContext.Provider value={namers[i]}>
              <Line m={m} pick={picks[i]} recalled={recalled.has(i)} onPerson={openPerson} />
            </NameContext.Provider>
          </WhenContext.Provider>
        ))}
      </div>
      <footer className="rc-chat__foot">
        {waiting?.k === 'choice' && (
          <div className="rc-options">
            <div className="rc-options__hint">{t('选一位新群主：', 'Choose the next holder of the crown:')}</div>
            {waiting.options.map((o, i) => (
              <button type="button" key={o.who} className="rc-option rc-option--person" onClick={() => answer(i)}>
                <Avatar id={o.who} size={36} />
                <span>
                  <b>{nm(o.who)}</b>
                  <small>{loc(o, 'claim')}</small>
                </span>
              </button>
            ))}
          </div>
        )}
        {waiting?.k === 'quiz' && (
          <div className="rc-options">
            <div className="rc-options__hint">{t(`回复 @${nm(waiting.asker)}：`, `Reply to @${nm(waiting.asker)}:`)}</div>
            {waiting.options.map((o, i) => (
              <button type="button" key={i} className="rc-option" onClick={() => answer(i)}>
                {loc(o, 'text')}
              </button>
            ))}
          </div>
        )}
        {waiting?.k === 'speak' && (
          <div className="rc-options">
            <div className="rc-options__hint">{t(`替 ${nm(waiting.who)} 说：`, `Speak as ${nm(waiting.who)}:`)}</div>
            {waiting.options.map((o, i) => (
              <button type="button" key={i} className="rc-option" onClick={() => answer(i)}>
                {loc(o, 'text')}
              </button>
            ))}
          </div>
        )}
        {waiting?.k === 'forward' && (
          <div className="rc-options">
            <div className="rc-options__hint">{t('转发给：', 'Forward to:')}</div>
            {waiting.options.map((o, i) => (
              <button type="button" key={i} className={`rc-option ${o.who ? 'rc-option--person' : ''}`} onClick={() => answer(i)}>
                {o.who && <Avatar id={o.who} size={36} />}
                <span>
                  <b>{loc(o, 'name')}</b>
                </span>
              </button>
            ))}
          </div>
        )}
        {waiting?.k === 'dowry' && (
          <button type="button" className="rc-next rc-next--red" onClick={() => answer(0)}>
            {t('🧧 拆红包', '🧧 Open the envelope')}
          </button>
        )}
        {!waiting && !done && (
          <button type="button" className="rc-next" onClick={advance}>
            {t('继续 ▸', 'Next ▸')}
          </button>
        )}
        {done && (
          <div className="rc-done">
            <button type="button" className="rc-btn" onClick={onBack}>
              {t('回到群列表', 'Back to chats')}
            </button>
            {onNext && (
              <button type="button" className="rc-btn rc-btn--primary" onClick={onNext}>
                {t('下一章 ▸', 'Next chapter ▸')}
              </button>
            )}
          </div>
        )}
      </footer>
    </div>
  );
}
