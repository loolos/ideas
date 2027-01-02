import { useState, type MouseEvent, type PointerEvent, type ReactNode } from 'react';
import { tx } from '../../shared/i18n';
import type { Item } from './decks';
import { ROUND_SECONDS } from './engine';
import type { Dir } from './mastery';
import { setSound, soundOn } from './sounds';

/** One side of a card: `f` the symbol, `b` the reading. */
export function Face({ item, side }: { item: Item; side: Dir }) {
  const text = side === 'f' ? item.front : item.back;
  // Fonts draw ㄧ upright or lying down; always show it lying, as on Taiwanese keyboards.
  if (text === 'ㄧ') return <span className="cd-yi" role="img" aria-label="ㄧ" />;
  const bracket = text.indexOf(' (');
  return (
    <span lang={side === 'f' ? item.frontLang : item.backLang} className={`cd-face cd-face--${side}`}>
      {bracket < 0 ? text : (
        <>
          {text.slice(0, bracket)}
          <small>{text.slice(bracket)}</small>
        </>
      )}
    </span>
  );
}

/**
 * Handlers for a game button that reacts when the finger lands. Browsers send no click for
 * a second finger, so with `onClick` two buttons pressed together would count as one or none.
 */
export const press = (act: () => void) => ({
  onPointerDown: (e: PointerEvent) => {
    if (e.button === 0) act();
  },
  // Enter and Space on a keyboard arrive as a click without a pointer.
  onClick: (e: MouseEvent) => {
    if (e.detail === 0) act();
  },
});

export const other = (dir: Dir): Dir => (dir === 'f' ? 'b' : 'f');

/** "ぬ = nu" */
export function Pair({ item }: { item: Item }) {
  return (
    <span className="cd-pair">
      <Face item={item} side="f" /> = <Face item={item} side="b" />
    </span>
  );
}

function SoundButton() {
  const [on, setOn] = useState(soundOn);
  return (
    <button
      type="button"
      className="cd-sound"
      aria-pressed={on}
      aria-label={tx('声音', 'Sound')}
      onClick={() => {
        setSound(!on);
        setOn(!on);
      }}
    >
      <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M4 9v6h4l5 4V5L8 9z" fill="currentColor" />
        {on ? <path d="M16.5 9a4.5 4.5 0 0 1 0 6M19 6.5a8 8 0 0 1 0 11" /> : <path d="m17 9.5 5 5m0-5-5 5" />}
      </svg>
    </button>
  );
}

export function Bar({ title, onBack }: { title: ReactNode; onBack?: () => void }) {
  return (
    <header className="ui-shell__bar">
      {onBack ? (
        <button type="button" className="ui-shell__back cd-back" onClick={onBack} aria-label={tx('返回', 'Back')}>
          ←
        </button>
      ) : (
        <a className="ui-shell__back" href={import.meta.env.BASE_URL} aria-label={tx('关闭，回到所有 app', 'Close and return to all ideas')}>
          <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
            <path d="M5 5 19 19M19 5 5 19" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
          </svg>
        </a>
      )}
      <h1 className="ui-shell__title">{title}</h1>
      <SoundButton />
    </header>
  );
}

/** The line above a game: progress, seconds left and combo, with the time as a bar below. */
export function Status({ left, time, full = ROUND_SECONDS, combo }: { left: ReactNode; time: number; full?: number; combo: number }) {
  const hurry = time <= 10 ? ' is-hurry' : '';
  return (
    <div className="cd-status">
      <span>{left}</span>
      <span className={`cd-time${hurry}`} data-fx="time">{tx(`${time} 秒`, `${time} s`)}</span>
      {/* A new key restarts the little jump of the number. */}
      <span key={combo} className={combo >= 5 ? 'cd-combo cd-combo--hot' : 'cd-combo'}>{tx('连击', 'Combo')} {combo}</span>
      <div className={`cd-progress${hurry}`}>
        <i style={{ width: `${Math.min(1, time / full) * 100}%` }} />
      </div>
    </div>
  );
}
