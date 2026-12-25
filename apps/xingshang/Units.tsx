import { tx } from '../../shared/i18n';

interface Props {
  emoji: string;
  /** Where these units are, in two characters. */
  name: string;
  /** How many there are. */
  n: number;
  /** What a tap does, for screen readers. */
  act: string;
  /** How many of them can be moved now; the rest are dimmed. */
  free: number;
  /** Said in place of the units when there are none. */
  empty?: string;
  /** Units that were moved here, and go back with a tap. */
  moved?: boolean;
  onMove: () => void;
}

/** So many units are drawn at most; the rest is a number. */
const MAX_DRAWN = 5;

/** The units of one good that are not aboard, as one thing to tap: each tap moves one of them. */
export function Units({ emoji, name, n, act, free, empty, moved, onMove }: Props) {
  // A sixth one is drawn rather than written as "+1".
  const drawn = n > MAX_DRAWN + 1 ? MAX_DRAWN : n;
  return (
    <button type="button" className={moved ? 'xs-units xs-units--moved' : 'xs-units xs-next'} aria-label={tx(`${act}，${name}有 ${n}`, `${act}, ${name}: ${n}`)} disabled={!free} onClick={onMove}>
      <span className="xs-units__side">
        {name} <b>{n}</b>
      </span>
      <span className="xs-units__all">
        {Array.from({ length: drawn }, (_, i) => (
          <span key={i} className={i < free ? 'xs-units__one' : 'xs-units__one xs-units__one--stuck'}>
            {emoji}
          </span>
        ))}
        {drawn < n && <span className="xs-units__note">+{n - drawn}</span>}
        {empty && (!n || !free) && <span className="xs-units__note">{empty}</span>}
      </span>
    </button>
  );
}
