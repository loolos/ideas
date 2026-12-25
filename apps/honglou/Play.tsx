import { tx } from '../../shared/i18n';
import { useMemo } from 'react';
import { afterResult, choose, newEndingOptions } from './engine';
import type { CharacterDef, RunState } from './types';

interface PlayProps {
  def: CharacterDef;
  run: RunState;
  seen: string[];
  onChange: (run: RunState) => void;
  onHome: () => void;
  onRestart: () => void;
}

export function Play({ def, run, seen, onChange, onHome, onRestart }: PlayProps) {
  const marked = useMemo(() => newEndingOptions(def, run, seen), [def, run, seen]);

  if (run.phase === 'ending') {
    const ending = def.endings.find((e) => e.id === run.endingId) ?? def.endings[0];
    const got = def.endings.filter((e) => seen.includes(`${def.id}:${e.id}`)).length;
    return (
      <div className="hl-page">
        <article className="hl-ending">
          <span className="hl-tag">{ending.source}</span>
          <h2 className="hl-ending__title">{ending.title}</h2>
          <p className="hl-ending__basis">{ending.basis}</p>
          <p className="hl-ending__text">{ending.text}</p>
          <p className="hl-ending__verse">{ending.verse}</p>
        </article>
        <p className="hl-mini__hint">{tx(<>
          {def.name}的结局已见 {got} / {def.endings.length}。
        </>, <>{def.name}: {got} of {def.endings.length} endings seen.</>)}</p>
        <div className="hl-actions">
          <button type="button" className="hl-btn hl-btn--primary" onClick={onRestart}>{tx('再走一遍', 'Live it again')}</button>
          <button type="button" className="hl-btn hl-btn--ghost" onClick={onHome}>{tx('回薄命司', 'Back to the registry')}</button>
        </div>
      </div>
    );
  }

  const event = def.events[run.turn];
  // Saves from before the mini games were removed may still be in the 'mini' phase.
  const phase = (run.phase as string) === 'mini' ? 'result' : run.phase;
  const whisper = run.phase === 'event' ? def.whisper?.(run) : null;

  return (
    <div className="hl-page">
      <p className="hl-progress">{tx(<>
        第 {run.turn + 1} / {def.events.length} 回
      </>, <>Part {run.turn + 1} / {def.events.length}</>)}</p>
      {whisper && <p className="hl-whisper">{whisper}</p>}
      <article className="hl-event">
        <header>
          <h2 className="hl-event__title">{event.title}</h2>
          <p className="hl-event__chapter">{event.chapter}</p>
        </header>
        <p className="hl-event__text">{event.text}</p>

        {phase === 'event' && (
          <ol className="hl-options">
            {event.options.map((o, i) => (
              <li key={i}>
                <button type="button" className="hl-option" onClick={() => onChange(choose(def, run, i))}>
                  {o.label}
                  {o.canon && <span className="hl-canon">{tx('原作', 'As in the novel')}</span>}
                  {marked?.includes(i) && <span className="hl-new">{tx('✦ 通向新结局', '✦ To a new ending')}</span>}
                </button>
              </li>
            ))}
          </ol>
        )}

        {marked?.length === 0 && <p className="hl-dead-end">{tx('这条路走不到没见过的结局了。', 'This road no longer leads to an ending you haven’t seen.')}</p>}

        {phase !== 'event' && run.choice !== undefined && (
          <div className="hl-result">
            <p className="hl-result__choice">{tx(<>
              你选了：{event.options[run.choice].label}
              {event.options[run.choice].canon
                ? '（与原作相同）'
                : event.options.some((o) => o.canon) && `（原作中是：${event.options.find((o) => o.canon)!.label}）`}
            </>, <>You chose: {event.options[run.choice].label}
              {event.options[run.choice].canon
                ? ' (as in the novel)'
                : event.options.some((o) => o.canon) && ` (in the novel: ${event.options.find((o) => o.canon)!.label})`}</>)}</p>
            <p>{event.options[run.choice].result}</p>
          </div>
        )}
      </article>

      {phase === 'result' && (
        <button type="button" className="hl-btn hl-btn--primary" onClick={() => onChange(afterResult(def, run))}>{tx('往下看', 'Go on')}</button>
      )}
    </div>
  );
}
