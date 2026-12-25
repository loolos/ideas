import { tx } from '../../shared/i18n';
import { useState, type ReactNode } from 'react';
import type { AppStorage } from '../../shared/storage';

const KEY = 'guides-v1';
interface State {
  /** The player ticked the box: no tutorial in either level any more. */
  off: boolean;
  seen: string[];
}

function read(storage: AppStorage): State {
  const saved = storage.get<State | null>(KEY, null);
  if (saved) return saved;
  // Tutorials read before they shared one list.
  const posts = storage.get('venice-posts-guide-v1', 0);
  const seen = [...(storage.get('camp-intro-v1', false) ? ['camp'] : []), ...(posts >= 1 ? ['v-posts'] : []), ...(posts >= 2 ? ['v-posts-more'] : [])];
  return { off: false, seen };
}

export interface Guide {
  id: string;
  title: string;
  /** What everyone reads: 20 to 30 characters, never more than 50 (docs/CONVENTIONS.md). */
  body: ReactNode;
  /** List items with the finer rules, folded. */
  more?: ReactNode;
  /** Leave out a tutorial whose subject is not on the screen yet. */
  when?: boolean;
  /** Taught on the screen itself the first time (see `tour`); the pop-up is only for asking again. */
  inPlace?: boolean;
  /** Pops up again even if it was read in an earlier game (once per visit to the screen). */
  again?: boolean;
}

/**
 * Tutorials of one screen. Each pops up once, the first time its subject is there, one after another.
 * Render `node`, and hold any clock on the screen while `open`.
 * `tour` is the id of an `inPlace` tutorial that is due: the screen walks through it and calls `finish`.
 */
export function useGuides(storage: AppStorage, list: Guide[]) {
  const [state, setState] = useState(() => read(storage));
  const [asked, setAsked] = useState<string | null>(null);
  const [tick, setTick] = useState(false);
  const [shown, setShown] = useState<string[]>([]);
  const due = state.off ? undefined : list.find((g) => g.when !== false && (!state.seen.includes(g.id) || (g.again && !shown.includes(g.id))));
  const guide = list.find((g) => g.id === asked) ?? (due?.inPlace ? undefined : due);
  const finish = (id: string, off = false) => {
    // Read again: another screen may have written since this one opened.
    const now = read(storage);
    const next = { off: now.off || off, seen: [...new Set([...now.seen, id])] };
    storage.set(KEY, next);
    setState(next);
    setAsked(null);
    setShown((x) => [...x, id]);
    setTick(false);
  };
  const node = guide && (
    <div className="xs-modal" role="dialog" aria-modal="true" aria-labelledby="xs-guide-title">
      <div className="xs-modal__box">
        <h3 id="xs-guide-title">{guide.title}</h3>
        <p className="xs-guide-body">{guide.body}</p>
        {guide.more && (
          <details key={guide.id} className="xs-about">
            <summary>{tx('细则', 'Details')}</summary>
            <ul>{guide.more}</ul>
          </details>
        )}
        {!state.off && (
          <label className="xs-guide-off">{tx(<>
            <input type="checkbox" checked={tick} onChange={(e) => setTick(e.target.checked)} />
            以后不再显示任何教程
          </>, <><input type="checkbox" checked={tick} onChange={(e) => setTick(e.target.checked)} />
            Never show tips again</>)}</label>
        )}
        <button type="button" className="xs-btn xs-btn--primary xs-next" onClick={() => finish(guide.id, tick)}>{tx('知道了', 'Got it')}</button>
      </div>
    </div>
  );
  return { open: !!guide, node, show: setAsked, tour: !guide && due?.inPlace ? due.id : null, finish };
}

/** On the cover: turn the tutorials off, or back on from the start. */
export function GuideSwitch({ storage }: { storage: AppStorage }) {
  const [state, setState] = useState(() => read(storage));
  const flip = () => {
    const next: State = { off: !state.off, seen: [] };
    storage.set(KEY, next);
    setState(next);
  };
  return (
    <button type="button" className="xs-btn xs-btn--small xs-guide-switch" role="switch" aria-checked={!state.off} onClick={flip}>{tx(<>
      新手教程：{state.off ? '关' : '开'}
    </>, <>Tips: {state.off ? 'off' : 'on'}</>)}</button>
  );
}
