import { useState } from 'react';
import type { Stats } from '../types';

export interface Question {
  /** The prompt, with a blank shown as ＿ for fill-in questions. */
  text: string;
  /** Where it comes from, shown after answering. */
  from: string;
  options: string[];
  answer: string;
}

interface QuizProps {
  title: string;
  hint: string;
  questions: Question[];
  /** Questions already asked this run, so they are not repeated. */
  turn: number;
  right: Stats;
  wrong: Stats;
  onDone: (effects: Stats, note: string) => void;
}

/** Picks the question for this turn: a different one each turn, shuffled per run start. */
function pick(questions: Question[], turn: number): Question {
  return questions[turn % questions.length];
}

/** A three-choice question, shared by the poetry and lantern-riddle games. */
export function QuizMini({ title, hint, questions, turn, right, wrong, onDone }: QuizProps) {
  const [q] = useState(() => {
    const base = pick(questions, turn);
    return { ...base, options: [...base.options].sort(() => Math.random() - 0.5) };
  });
  const [chosen, setChosen] = useState<string | null>(null);
  const ok = chosen === q.answer;

  return (
    <div className="hl-mini">
      <h3 className="hl-mini__title">{title}</h3>
      <p className="hl-mini__hint">{hint}</p>
      <p className="hl-quiz">{q.text}</p>
      <div className="hl-quiz__opts">
        {q.options.map((o) => (
          <button
            key={o}
            type="button"
            className={`hl-option${chosen && o === q.answer ? ' is-right' : ''}${chosen === o && !ok ? ' is-wrong' : ''}`}
            disabled={chosen !== null}
            onClick={() => setChosen(o)}
          >
            {o}
          </button>
        ))}
      </div>
      {chosen && (
        <>
          <p className="hl-mini__hint" aria-live="polite">
            {ok ? '对了。' : `不对，应是「${q.answer}」。`}出自{q.from}。
          </p>
          <button
            type="button"
            className="hl-btn hl-btn--primary"
            onClick={() => onDone(ok ? right : wrong, ok ? `答对了「${q.answer}」。` : `没答上来，应是「${q.answer}」。`)}
          >
            往下看
          </button>
        </>
      )}
    </div>
  );
}
