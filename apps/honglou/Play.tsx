import { afterResult, choose, endTurn } from './engine';
import type { CharacterDef, RunState, Stats } from './types';

interface PlayProps {
  def: CharacterDef;
  run: RunState;
  seen: string[];
  onChange: (run: RunState) => void;
  onHome: () => void;
  onRestart: () => void;
}

export function Play({ def, run, seen, onChange, onHome, onRestart }: PlayProps) {
  if (run.phase === 'ending') {
    const ending = def.endings.find((e) => e.id === run.endingId) ?? def.endings[0];
    const got = def.endings.filter((e) => seen.includes(`${def.id}:${e.id}`)).length;
    return (
      <div className="hl-page">
        <StatBar def={def} stats={run.stats} />
        <article className="hl-ending">
          <span className="hl-tag">{ending.source}</span>
          <h2 className="hl-ending__title">{ending.title}</h2>
          <p className="hl-ending__basis">{ending.basis}</p>
          <p className="hl-ending__text">{ending.text}</p>
          <p className="hl-ending__verse">{ending.verse}</p>
        </article>
        <p className="hl-mini__hint">
          {def.name}的结局已见 {got} / {def.endings.length}。
        </p>
        <div className="hl-actions">
          <button type="button" className="hl-btn hl-btn--primary" onClick={onRestart}>
            再走一遍
          </button>
          <button type="button" className="hl-btn hl-btn--ghost" onClick={onHome}>
            回薄命司
          </button>
        </div>
      </div>
    );
  }

  const event = def.events[run.turn];
  const Mini = def.Mini;
  const whisper = run.phase === 'event' ? def.whisper?.(run) : null;

  return (
    <div className="hl-page">
      <StatBar def={def} stats={run.stats} />
      <p className="hl-progress">
        第 {run.turn + 1} / {def.events.length} 回
      </p>
      {run.phase === 'event' && run.turn > 0 && run.lastNote && (
        <div className="hl-recap">
          <p>{run.lastNote}</p>
          <Delta def={def} delta={run.lastDelta} />
        </div>
      )}
      {whisper && <p className="hl-whisper">{whisper}</p>}
      <article className="hl-event">
        <header>
          <h2 className="hl-event__title">{event.title}</h2>
          <p className="hl-event__chapter">{event.chapter}</p>
        </header>
        <p className="hl-event__text">{event.text}</p>

        {run.phase === 'event' && (
          <ol className="hl-options">
            {event.options.map((o, i) => (
              <li key={i}>
                <button type="button" className="hl-option" onClick={() => onChange(choose(def, run, i))}>
                  {o.label}
                  {o.canon && <span className="hl-canon">原作</span>}
                </button>
              </li>
            ))}
          </ol>
        )}

        {run.phase !== 'event' && run.choice !== undefined && (
          <div className="hl-result">
            <p className="hl-result__choice">
              你选了：{event.options[run.choice].label}
              {event.options[run.choice].canon
                ? '（与原作相同）'
                : event.options.some((o) => o.canon) && `（原作中是：${event.options.find((o) => o.canon)!.label}）`}
            </p>
            <p>{event.options[run.choice].result}</p>
            <Delta def={def} delta={event.options[run.choice].effects} />
          </div>
        )}
      </article>

      {run.phase === 'result' && (
        <button type="button" className="hl-btn hl-btn--primary" onClick={() => onChange(afterResult(def, run))}>
          往下看
        </button>
      )}

      {run.phase === 'mini' && (
        <Mini key={`${run.charId}-${run.turn}`} run={run} event={event} onDone={(effects, note) => onChange(endTurn(def, run, effects, note))} />
      )}
    </div>
  );
}

function StatBar({ def, stats }: { def: CharacterDef; stats: Stats }) {
  return (
    <ul className="hl-stats">
      {def.stats
        .filter((s) => !s.hidden && s.bar !== false)
        .map((s) => {
          const v = stats[s.key] ?? 0;
          const pct = (v / s.max) * 100;
          const warn = (s.bad === 'low' && pct <= 25) || (s.bad === 'high' && pct >= 75);
          return (
            <li key={s.key} className={`hl-stat${warn ? ' is-warn' : ''}`}>
              <span className="hl-stat__label">{s.label}</span>
              <span className="hl-stat__track" aria-hidden="true">
                <span className="hl-stat__fill" style={{ width: `${pct}%` }} />
              </span>
              <span className="hl-stat__value">{v}</span>
            </li>
          );
        })}
    </ul>
  );
}

function Delta({ def, delta }: { def: CharacterDef; delta?: Stats }) {
  const parts = Object.entries(delta ?? {})
    .map(([k, v]) => ({ s: def.stats.find((d) => d.key === k), v }))
    .filter((p) => p.s && !p.s.hidden && p.v !== 0);
  if (!parts.length) return null;
  return (
    <p className="hl-delta">
      {parts.map(({ s, v }) => (
        <span key={s!.key} className={(v > 0) !== (s!.bad === 'high') ? 'is-up' : 'is-down'}>
          {s!.label} {v > 0 ? `+${v}` : v}
        </span>
      ))}
    </p>
  );
}
