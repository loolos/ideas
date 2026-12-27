import { useId } from 'react';
import { Face } from '../DieView';

const CRACK = 'L18,11L27,19L17,29L24,44';
const HALVES = [
  `M8,0H25${CRACK}H8A8,8 0 0 1 0,36V8A8,8 0 0 1 8,0Z`,
  'M25,0H36A8,8 0 0 1 44,8V36A8,8 0 0 1 36,44H24L17,29L27,19L18,11Z',
];

/** A die in two halves with a jagged edge, its dots still on it, and a few splinters. */
export function BrokenDie({ face, own, ...place }: { face: number; own?: boolean; x?: number; y?: number; width?: number; height?: number }) {
  const id = useId().replace(/[^a-zA-Z0-9]/g, '');
  return (
    <svg viewBox="0 0 44 44" className={`rq-broken${own ? ' rq-broken--own' : ''}`} aria-hidden="true" {...place}>
      {HALVES.map((d, i) => (
        <g key={d} className="rq-broken__half">
          <clipPath id={`${id}${i}`}>
            <path d={d} />
          </clipPath>
          <path d={d} className="rq-broken__body" />
          <g clipPath={`url(#${id}${i})`}>
            <svg width="44" height="44" className="rq-broken__face" viewBox="0 0 44 44">
              <Face face={face} />
            </svg>
          </g>
          <path d={`M25,0${CRACK}`} className="rq-broken__edge" />
        </g>
      ))}
      <path d="M19,-9L25,-6L20,-2ZM27,47L31,53L23,52ZM20,23L25,21L24,27Z" className="rq-broken__bits" />
    </svg>
  );
}
