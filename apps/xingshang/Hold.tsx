import { tx } from '../../shared/i18n';
import type { ReactNode } from 'react';

export interface Aboard {
  id: string;
  emoji: string;
  n: number;
  /** How many of them were loaded here, just now; they are marked. */
  fresh?: number;
  /** What a tap on one of them does, for screen readers. */
  act: string;
  /** Whether a tap can take one off here. */
  free: boolean;
  /** Takes no room in the hold, like a horse on its own legs. */
  walks?: boolean;
}

/** Up to this much room every unit and every empty place is drawn; a bigger hold shows one tile per good with a count. */
const MAX_PLACES = 14;

function Ship() {
  return (
    <svg className="xs-hold__art" viewBox="0 0 320 30" preserveAspectRatio="none" aria-hidden>
      <path className="xs-hold__body" d="M2,0 H318 Q314,17 288,24 H40 Q12,20 2,0Z" />
      <path className="xs-hold__line" d="M8,9 H313" />
      <path className="xs-hold__sea" d="M0,25 q10,-6 20,0 t20,0 t20,0 t20,0 t20,0 t20,0 t20,0 t20,0 t20,0 t20,0 t20,0 t20,0 t20,0 t20,0 t20,0 t20,0" />
    </svg>
  );
}

function Camels() {
  return (
    <span className="xs-hold__camels" aria-hidden>
      {Array.from({ length: 6 }, (_, i) => (
        <span key={i}>🐫</span>
      ))}
    </span>
  );
}

interface Props {
  kind: 'ship' | 'camels';
  /** Room taken and room there is, in words of the level. */
  room: ReactNode;
  money: ReactNode;
  cap: number;
  goods: Aboard[];
  hint: string;
  /** A tutorial step about the hold, which lights it up. */
  tip?: ReactNode;
  onTake: (id: string) => void;
}

/** The ship or the caravan with everything aboard in one place. It stays on screen while the goods below scroll. */
export function Hold({ kind, room, money, cap, goods, hint, tip, onTake }: Props) {
  const used = goods.reduce((a, x) => a + (x.walks ? 0 : x.n), 0);
  const each = cap <= MAX_PLACES;
  return (
    <div className={tip ? 'xs-hold xs-lit' : 'xs-hold'}>
      <div className="xs-hold__head">
        <span>{room}</span>
        <span>{money}</span>
      </div>
      <div className="xs-hold__load">
        {goods.map((x) =>
          each ? (
            Array.from({ length: x.n }, (_, i) => (
              <button key={`${x.id}${i}`} type="button" className={i >= x.n - (x.fresh ?? 0) ? 'xs-unit xs-unit--fresh' : 'xs-unit'} aria-label={x.act} disabled={!x.free} onClick={() => onTake(x.id)}>
                <span aria-hidden>{x.emoji}</span>
              </button>
            ))
          ) : (
            <button key={x.id} type="button" className="xs-unit xs-unit--pile" aria-label={tx(`${x.act}，现有 ${x.n}`, `${x.act}, you have ${x.n}`)} disabled={!x.free} onClick={() => onTake(x.id)}>
              <span aria-hidden>
                {x.emoji}
                <b>{x.n}</b>
              </span>
            </button>
          ),
        )}
        {each && Array.from({ length: Math.max(0, cap - used) }, (_, i) => <span key={i} className="xs-place" />)}
        {!each && !goods.length && <span className="xs-units__note">{tx('还空着', 'Still empty')}</span>}
      </div>
      {kind === 'ship' ? <Ship /> : <Camels />}
      {tip || <p className="xs-hold__hint">{hint}</p>}
    </div>
  );
}
