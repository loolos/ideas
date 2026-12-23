interface Side {
  /** Where these units are, in two characters. */
  name: string;
  /** How many there are. */
  n: number;
  /** What a tap on one of them does, for screen readers. */
  act: string;
  /** How many of them can be moved now; the rest are dimmed. */
  free: number;
  /** Said in place of the units when there are none. */
  empty?: string;
}

/** So many units are drawn at most; the rest is a number. */
const MAX_DRAWN = 6;

/**
 * Units of a good as things to tap: each tap moves one from its side to the other.
 * The side they start on comes first, so it stays put while the other one fills up.
 */
export function Units({ emoji, from, to, onMove }: { emoji: string; from: Side; to: Side; onMove: (d: 1 | -1) => void }) {
  const row = (s: Side, d: 1 | -1) => {
    // Leave room for the "+N" when not all of them fit.
    const drawn = d > 0 && s.n > MAX_DRAWN ? MAX_DRAWN - 1 : s.n;
    return (
      <div className={d > 0 ? 'xs-units__row' : 'xs-units__row xs-units__row--to'}>
        <span className="xs-units__side">
          {s.name}
          <b>{s.n}</b>
        </span>
        <span className="xs-units__all">
          {Array.from({ length: drawn }, (_, i) => (
            <button key={i} type="button" className="xs-unit" aria-label={s.act} disabled={i >= s.free} onClick={() => onMove(d)}>
              <span aria-hidden>{emoji}</span>
            </button>
          ))}
          {drawn < s.n && <span className="xs-units__note">+{s.n - drawn}</span>}
          {!s.n && s.empty && <span className="xs-units__note">{s.empty}</span>}
        </span>
      </div>
    );
  };
  return (
    <div className="xs-units">
      {row(from, 1)}
      {row(to, -1)}
    </div>
  );
}
