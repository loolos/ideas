import { useEffect, useMemo, useRef } from 'react';
import { Picture } from './art/Picture';
import { echoText, endingOf, isOver, newEndingOptions, tally, turningPoints } from './engine';
import type { Life, Run } from './types';

interface PlayProps {
  life: Life;
  run: Run;
  seen: string[];
  onChange: (run: Run) => void;
  onRestart: () => void;
  onHome: () => void;
}

export function Play({ life, run, seen, onChange, onRestart, onHome }: PlayProps) {
  const over = isOver(life, run);
  const step = `${run.choices.length}${run.reading}`;
  const next = useRef<HTMLButtonElement>(null);

  // A new question or the ending starts at the top; a result scrolls its "next" button into view.
  useEffect(() => {
    if (run.reading) next.current?.scrollIntoView({ block: 'nearest' });
    else window.scrollTo(0, 0);
  }, [step, run.reading]);

  const marked = useMemo(() => {
    if (run.reading) return null;
    const seenIds = life.endings.map((e) => e.id).filter((id) => seen.includes(`${life.id}:${id}`));
    return newEndingOptions(life, run.choices, seenIds);
  }, [life, run, seen]);

  if (over) return <EndingPage life={life} run={run} seen={seen} onRestart={onRestart} onHome={onHome} />;

  const index = run.reading ? run.choices.length - 1 : run.choices.length;
  const q = life.questions[index];
  const { flags } = tally(life, run.choices.slice(0, index));
  const chosen = run.reading ? q.options[run.choices[index]] : null;

  return (
    <div className="fs-page">
      <p className="fs-progress">
        <span>第 {index + 1} / 10 问</span>
        <span className="fs-when">
          {q.year} · {q.age} 岁
          {q.place && <span className="fs-place">{q.place}</span>}
        </span>
      </p>
      <Picture id={q.scene} />
      <h2 className="fs-title">{q.title}</h2>
      <p className="fs-text">
        {q.text}
        {echoText(q.echoes, flags)}
      </p>
      {chosen ? (
        <div aria-live="polite">
          <p className="fs-chosen">你选了：{chosen.label}</p>
          <p className="fs-text">{chosen.result}</p>
          <aside className="fs-fact">
            <strong>{life.factLabel}</strong>
            {chosen.fact ?? q.fact}
          </aside>
          <button ref={next} type="button" className="fs-btn fs-btn--primary" onClick={() => onChange({ ...run, reading: false })}>
            {run.choices.length === life.questions.length ? '看这一生的结局' : '往下走'}
          </button>
        </div>
      ) : (
        <>
          <ol className="fs-options">
            {q.options.map((o, i) => (
              <li key={o.label}>
                <button type="button" className="fs-option" onClick={() => onChange({ choices: [...run.choices, i], reading: true })}>
                  {o.label}
                  {marked?.includes(i) && <span className="fs-new">✦ 通向新结局</span>}
                </button>
              </li>
            ))}
          </ol>
          {marked?.length === 0 && <p className="fs-note fs-note--after">这条路走不到没见过的结局了。</p>}
        </>
      )}
    </div>
  );
}

function EndingPage({ life, run, seen, onRestart, onHome }: Omit<PlayProps, 'onChange'>) {
  const ending = endingOf(life, run.choices);
  const { flags } = tally(life, run.choices);
  // The latest crossroads are the ones the player remembers best.
  const turns = turningPoints(life, run.choices).slice(-3);
  const got = life.endings.filter((e) => seen.includes(`${life.id}:${e.id}`)).length;

  return (
    <div className="fs-page">
      <p className="fs-progress">
        <span>{life.name}的一生</span>
        <span>
          结局 {got} / {life.endings.length}
        </span>
      </p>
      <Picture id={ending.scene} />
      <h2 className="fs-title fs-title--ending">{ending.title}</h2>
      <p className="fs-text">
        {ending.text}
        {echoText(ending.echoes, flags)}
      </p>
      {turns.length > 0 && (
        <section className="fs-turns">
          <h3>差一步，就是另一个结局</h3>
          <ul>
            {turns.map(({ question, other }) => {
              const q = life.questions[question];
              return (
                <li key={question}>
                  <strong>
                    第 {question + 1} 问 · {q.title}
                  </strong>
                  <span>你选了「{q.options[run.choices[question]].label}」</span>
                  <span>若选「{q.options[other].label}」，结局会变</span>
                </li>
              );
            })}
          </ul>
        </section>
      )}
      <div className="fs-actions">
        <button type="button" className="fs-btn fs-btn--primary" onClick={onRestart}>
          再活一次
        </button>
        <button type="button" className="fs-btn" onClick={onHome}>
          换个人
        </button>
      </div>
    </div>
  );
}
