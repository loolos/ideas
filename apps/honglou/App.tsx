import { useMemo, useState } from 'react';
import { AppShell } from '../../shared/ui';
import { createStorage, usePersistentState } from '../../shared/storage';
import { COMING, PLAYABLE, getCharacter } from './characters';
import { newRun } from './engine';
import { Play } from './Play';
import type { CharacterDef, RunState } from './types';
import './honglou.css';

const storage = createStorage('honglou');

type Screen = { kind: 'home' } | { kind: 'intro'; id: string } | { kind: 'play' };

export default function App() {
  // One saved run per character, and the set of endings seen ("<charId>:<endingId>").
  const [runs, setRuns] = usePersistentState<Record<string, RunState>>(storage, 'runs-v1', {});
  const [seen, setSeen] = usePersistentState<string[]>(storage, 'endings-v1', []);
  const [screen, setScreen] = useState<Screen>({ kind: 'home' });
  const [activeId, setActiveId] = useState<string | null>(null);

  const active = activeId ? getCharacter(activeId) : undefined;
  const run = activeId ? runs[activeId] : undefined;

  const updateRun = (next: RunState) => {
    setRuns((r) => ({ ...r, [next.charId]: next }));
    if (next.phase === 'ending' && next.endingId) {
      const key = `${next.charId}:${next.endingId}`;
      setSeen((s) => (s.includes(key) ? s : [...s, key]));
    }
  };

  const start = (def: CharacterDef, fresh: boolean) => {
    if (fresh || !runs[def.id] || runs[def.id].phase === 'ending') updateRun(newRun(def));
    setActiveId(def.id);
    setScreen({ kind: 'play' });
  };

  const home = () => setScreen({ kind: 'home' });

  if (screen.kind === 'play' && active && run) {
    return (
      <AppShell title={`金陵残梦 · ${active.name}`}>
        <Play def={active} run={run} seen={seen} onChange={updateRun} onHome={home} onRestart={() => start(active, true)} />
      </AppShell>
    );
  }

  if (screen.kind === 'intro') {
    const def = getCharacter(screen.id);
    if (def) {
      const saved = runs[def.id];
      const resumable = saved && saved.phase !== 'ending';
      return (
        <AppShell title={`金陵残梦 · ${def.name}`}>
          <Intro def={def} seen={seen} />
          <div className="hl-actions">
            {resumable && (
              <button type="button" className="hl-btn hl-btn--primary" onClick={() => start(def, false)}>
                接着上回（第 {saved.turn + 1} 回）
              </button>
            )}
            <button type="button" className={`hl-btn${resumable ? '' : ' hl-btn--primary'}`} onClick={() => start(def, true)}>
              {resumable ? '重新开局' : '开局'}
            </button>
            <button type="button" className="hl-btn hl-btn--ghost" onClick={home}>
              回薄命司
            </button>
          </div>
        </AppShell>
      );
    }
  }

  return (
    <AppShell title="金陵残梦">
      <Home seen={seen} onPick={(id) => setScreen({ kind: 'intro', id })} />
    </AppShell>
  );
}

function Home({ seen, onPick }: { seen: string[]; onPick: (id: string) => void }) {
  const total = useMemo(() => PLAYABLE.reduce((n, c) => n + c.endings.length, 0), []);
  return (
    <div className="hl-page">
      <header className="hl-hero">
        <p className="hl-hero__eyebrow">太虚幻境 · 薄命司</p>
        <h2 className="hl-hero__title">金陵残梦</h2>
        <p className="hl-hero__lead">
          每回三选一，替她们走一遍命里的路。原著的结局只是其中一种。
        </p>
        <p className="hl-hero__count">
          已见结局 {seen.length} / {total}
        </p>
      </header>
      <ul className="hl-cabinet">
        {PLAYABLE.map((c) => {
          const got = c.endings.filter((e) => seen.includes(`${c.id}:${e.id}`)).length;
          return (
            <li key={c.id}>
              <button type="button" className="hl-drawer" onClick={() => onPick(c.id)}>
                <span className="hl-drawer__name">{c.name}</span>
                <span className="hl-drawer__epithet">{c.epithet}</span>
                <span className="hl-drawer__mech">{c.mechanic}</span>
                <span className="hl-drawer__seal">
                  {got}/{c.endings.length}
                </span>
              </button>
            </li>
          );
        })}
        {COMING.map((c) => (
          <li key={c.name}>
            <div className="hl-drawer is-locked" aria-disabled="true">
              <span className="hl-drawer__name">{c.name}</span>
              <span className="hl-drawer__epithet">{c.epithet}</span>
              <span className="hl-drawer__mech">未开</span>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

function Intro({ def, seen }: { def: CharacterDef; seen: string[] }) {
  return (
    <div className="hl-page">
      <header className="hl-hero">
        <p className="hl-hero__eyebrow">{def.mechanic}</p>
        <h2 className="hl-hero__title">{def.name}</h2>
        <p className="hl-hero__lead">{def.howTo}</p>
      </header>
      <h3 className="hl-subhead">结局</h3>
      <ul className="hl-endings">
        {def.endings.map((e) => {
          const got = seen.includes(`${def.id}:${e.id}`);
          return (
            <li key={e.id} className={got ? 'is-got' : ''}>
              <span className="hl-tag">{e.source}</span>
              <span className="hl-endings__title">{got ? e.title : '？？？'}</span>
              {got && <span className="hl-endings__verse">{e.verse}</span>}
            </li>
          );
        })}
      </ul>
    </div>
  );
}
