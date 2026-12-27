/** Small pictures of the third level. */
import { tx } from '../../../shared/i18n';
import { HEARTS } from './engine';

const HEART = 'M8,14.5C3,10.5 1,8 1,5A3.6,3.6 0 0 1 8,3.4A3.6,3.6 0 0 1 15,5C15,8 13,10.5 8,14.5Z';

export function Heart({ off }: { off?: boolean }) {
  return (
    <svg className={`rq-heart${off ? ' rq-heart--off' : ''}`} viewBox="0 0 16 16" aria-hidden="true">
      <path d={HEART} />
    </svg>
  );
}

export function Hearts({ n }: { n: number }) {
  return (
    <span key={n} className="rq-hearts" role="img" aria-label={tx(`信任 ${n}，满 ${HEARTS.most}`, `Trust ${n} of ${HEARTS.most}`)}>
      {Array.from({ length: HEARTS.most }, (_, i) => (
        <Heart key={i} off={i >= n} />
      ))}
    </span>
  );
}

/** Crossed swords: a die fights beside the ally. */
export function Swords() {
  return (
    <svg viewBox="0 0 24 18" aria-hidden="true">
      <path d="M4,1.5L17,14M20,1.5L7,14M14,16L19,11.5M10,16L5,11.5" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
    </svg>
  );
}

/** Baggage left behind by the enemy. */
export function Chest() {
  return (
    <svg className="rq-chest" viewBox="0 0 44 34" aria-hidden="true">
      <path d="M3,15C3,6 8,3 13,3H31C36,3 41,6 41,15Z" />
      <path d="M3,15H41V31H3Z" />
      <path d="M12,3V31M32,3V31M3,15H41" className="rq-chest__band" />
      <circle cx="22" cy="17" r="4" />
    </svg>
  );
}

/** An ally's die on its way to the player. */
export function Return() {
  return (
    <svg viewBox="0 0 20 14" aria-hidden="true">
      <path d="M6.5,1.5L2,5.5L6.5,9.5M2.5,5.5H13A4,3.6 0 0 1 13,12.6H8" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/** Which way a line moves; the enemy is on the right, as on the progress bar. */
export function Move({ back }: { back?: boolean }) {
  return (
    <svg className="rq-sign" viewBox="0 0 22 16" aria-hidden="true">
      <path d="M2,8H19M13,2L19,8L13,14" transform={back ? 'matrix(-1,0,0,1,21,0)' : undefined} fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/** An ally who has left the war. */
export function BrokenHeart() {
  return (
    <svg className="rq-line__sign" viewBox="0 0 16 16" aria-hidden="true">
      <path d={HEART} />
      <path d="M8,2.6L6,6.4L9.6,8.4L7.4,14.6" className="rq-line__crack" />
    </svg>
  );
}

/** An ally's banner beside the player's. */
export function Banners() {
  return (
    <svg className="rq-line__sign rq-line__sign--wide" viewBox="0 0 40 26" aria-hidden="true">
      <path d="M18,3V25M22,3V25" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      <path d="M17,3H2L6,8.5L2,14H17Z" className="ally" />
      <path d="M23,3H38L34,8.5L38,14H23Z" className="leon" />
    </svg>
  );
}

/** Every week. */
export function Weekly() {
  return (
    <svg className="rq-line__weekly" viewBox="0 0 18 18" aria-hidden="true">
      <path d="M15,9A6,6 0 1 1 12.8,4.4M13.6,1V5H9.6" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
