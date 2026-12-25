import { tx } from '../../shared/i18n';
import { useEffect, useState } from 'react';
import { AppShell } from '../../shared/ui';
import { createStorage, usePersistentState } from '../../shared/storage';
import { Picture } from './art/Picture';
import { endingOf, isOver, newRun } from './engine';
import { LIVES } from './lives';
import { Play } from './Play';
import type { Life, Run } from './types';
import './fusheng.css';

const storage = createStorage('fusheng');

type Screen = { kind: 'home' } | { kind: 'intro' | 'play'; id: string };

/** The screen lives in the browser history (home, intro, play), so the phone's back button goes one step back. */
const screenFromHistory = (): Screen => (history.state as { screen?: Screen } | null)?.screen ?? { kind: 'home' };

export default function App() {
  // One saved run per person, and the endings seen ("<lifeId>:<endingId>").
  const [runs, setRuns] = usePersistentState<Record<string, Run>>(storage, 'runs-v1', {});
  const [seen, setSeen] = usePersistentState<string[]>(storage, 'endings-v1', []);
  const [screen, setScreen] = useState<Screen>(screenFromHistory);

  useEffect(() => {
    const onPop = () => setScreen(screenFromHistory());
    window.addEventListener('popstate', onPop);
    return () => window.removeEventListener('popstate', onPop);
  }, []);

  const open = (next: Screen) => {
    history.pushState({ screen: next }, '');
    setScreen(next);
  };
  const back = () => history.back();

  const life = screen.kind === 'home' ? undefined : LIVES.find((l) => l.id === screen.id);
  const theme = life?.theme;

  useEffect(() => {
    if (theme) document.documentElement.dataset.theme = theme;
    else delete document.documentElement.dataset.theme;
  }, [theme]);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [screen]);

  const update = (l: Life, run: Run) => {
    setRuns((r) => ({ ...r, [l.id]: run }));
    if (isOver(l, run)) {
      const key = `${l.id}:${endingOf(l, run.choices).id}`;
      setSeen((s) => (s.includes(key) ? s : [...s, key]));
    }
  };
  const start = (l: Life) => {
    update(l, newRun());
    if (screen.kind !== 'play') open({ kind: 'play', id: l.id });
  };

  if (life && screen.kind === 'play') {
    return (
      <AppShell title={life.name} actions={<BackButton onClick={back} />}>
        <Play life={life} run={runs[life.id] ?? newRun()} seen={seen} onChange={(r) => update(life, r)} onRestart={() => start(life)} onHome={() => history.go(-2)} />
      </AppShell>
    );
  }

  if (life) {
    const run = runs[life.id];
    const resumable = run && run.choices.length > 0 && !isOver(life, run);
    return (
      <AppShell title={life.name} actions={<BackButton onClick={back} />}>
        <div className="fs-page">
          <Picture id={life.cover} />
          <p className="fs-era">{life.era}</p>
          <p className="fs-text">{life.intro}</p>
          <div className="fs-actions">
            {resumable && (
              <button type="button" className="fs-btn fs-btn--primary" onClick={() => open({ kind: 'play', id: life.id })}>{tx(<>
                接着过（第 {run.reading ? run.choices.length : run.choices.length + 1} 问）
              </>, <>Continue (question {run.reading ? run.choices.length : run.choices.length + 1})</>)}</button>
            )}
            <button type="button" className={`fs-btn${resumable ? '' : ' fs-btn--primary'}`} onClick={() => start(life)}>
              {resumable ? tx('从头再来', 'Start over') : tx('开始这一生', 'Begin this life')}
            </button>
          </div>
          <Endings life={life} seen={seen} />
          <p className="fs-note">{life.note}</p>
        </div>
      </AppShell>
    );
  }

  return (
    <AppShell title={tx("浮生十问", 'Ten Choices, One Life')}>
      <div className="fs-page">
        <p className="fs-lead">{tx('十道题，过完一个人的一生。', 'Ten questions, and a whole life goes by.')}</p>
        <ul className="fs-lives">
          {LIVES.map((l) => (
            <li key={l.id}>
              <button type="button" className="fs-life" onClick={() => open({ kind: 'intro', id: l.id })}>
                <Picture id={l.cover} />
                <span className="fs-life__name">{l.name}</span>
                <span className="fs-life__role">{l.role}</span>
                <span className="fs-life__meta">
                  <span>{l.era}</span>
                  <span>{tx(<>
                    结局 {l.endings.filter((e) => seen.includes(`${l.id}:${e.id}`)).length} / {l.endings.length}
                  </>, <>Endings {l.endings.filter((e) => seen.includes(`${l.id}:${e.id}`)).length} / {l.endings.length}</>)}</span>
                </span>
              </button>
            </li>
          ))}
        </ul>
      </div>
    </AppShell>
  );
}

function BackButton({ onClick }: { onClick: () => void }) {
  return (
    <button type="button" className="fs-back" onClick={onClick} aria-label={tx("返回上一页", 'Back')}>
      ←
    </button>
  );
}

/** The endings of one person: found ones open to be reread, the others give a hint once two are found. */
function Endings({ life, seen }: { life: Life; seen: string[] }) {
  const got = life.endings.filter((e) => seen.includes(`${life.id}:${e.id}`));
  if (got.length === 0) return <p className="fs-note">{tx(<>这一生有 {life.endings.length} 种结局。</>, <>This life has {life.endings.length} endings.</>)}</p>;
  return (
    <section>
      <h2 className="fs-subhead">{tx(<>
        结局 {got.length} / {life.endings.length}
      </>, <>Endings {got.length} / {life.endings.length}</>)}</h2>
      <ul className="fs-endings">
        {life.endings.map((e) =>
          got.includes(e) ? (
            <li key={e.id}>
              <details>
                <summary>{e.title}</summary>
                <Picture id={e.scene} />
                <p className="fs-text">{e.text}</p>
              </details>
            </li>
          ) : (
            <li key={e.id} className="is-unseen">
              {got.length >= 2 ? tx(`未见。提示：${e.hint}`, `Not seen yet. Hint: ${e.hint}`) : tx('未见', 'Not seen yet')}
            </li>
          ),
        )}
      </ul>
    </section>
  );
}
