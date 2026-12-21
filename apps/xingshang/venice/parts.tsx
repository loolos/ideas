import { CREW, KIND_NAME, PORTS, STATS, STAT_NAME, type CrewId, type Kind, type Stat } from './data';
import type { Game, Note } from './engine';

export function Face({ id, size = 40, badge }: { id: CrewId; size?: number; badge?: string }) {
  const p = CREW[id];
  return (
    <span className="xs-member__face">
      <span className="xs-face" style={{ width: size, height: size, background: p.color, fontSize: size * 0.45 }} aria-hidden>
        {p.glyph}
      </span>
      {badge && <span className="xs-badge xs-badge--hurt">{badge}</span>}
    </span>
  );
}

export const KindChip = ({ kind }: { kind: Kind }) => <span className={`xs-chip xv-chip--${kind}`}>{KIND_NAME[kind]}</span>;

/** Four stats in one line; `focus` marks the one that matters right now. */
export function StatLine({ stats, weak, focus }: { stats: Record<Stat, number>; weak?: boolean; focus?: Stat }) {
  return (
    <span className={weak ? 'xv-stats xv-stats--weak' : 'xv-stats'}>
      {STATS.map((s) => (
        <span key={s} className={focus === s ? 'xv-stat xv-stat--on' : 'xv-stat'}>
          {STAT_NAME[s]} <b>{stats[s]}</b>
        </span>
      ))}
    </span>
  );
}

export function Notes({ notes }: { notes: Note[] }) {
  if (!notes.length) return null;
  return (
    <ul className="xs-log xv-notes">
      {notes.map((n, i) => (
        <li key={i} className={`xs-log__item xs-log__item--${n.tone}`}>
          {n.who?.slice(0, 1).map((c) => <Face key={c} id={c} size={22} />)}
          <span>{n.text}</span>
        </li>
      ))}
    </ul>
  );
}

const LegTitle = ({ l }: { l: Game['log'][number] }) => (
  <div className="xs-log__leg">
    第 {l.trip} 趟 {PORTS[l.from].name} → {PORTS[l.to].name}
  </div>
);

export function VoyageLog({ log }: { log: Game['log'] }) {
  if (!log.length) return <p className="xs-muted xs-small">还没有出过海。</p>;
  return (
    <ol className="xs-log">
      {[...log].reverse().map((l) => (
        <li key={l.trip}>
          <LegTitle l={l} />
          <ul>
            {l.items.map((n, i) => (
              <li key={i} className={`xs-log__item xs-log__item--${n.tone}`}>
                <span>{n.text}</span>
              </li>
            ))}
            {!l.items.length && <li className="xs-log__item xs-log__item--note">还没遇到什么事。</li>}
          </ul>
        </li>
      ))}
    </ol>
  );
}
