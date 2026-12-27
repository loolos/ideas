/** Small pieces that all levels use. */
import { useEffect, type ReactNode } from 'react';
import { tx } from '../../shared/i18n';

export function Switch({ on, onFlip, children }: { on: boolean; onFlip: () => void; children: ReactNode }) {
  return (
    <button type="button" role="switch" aria-checked={on} className="rq-switch" onClick={onFlip}>
      {children}
      <i />
    </button>
  );
}

export function Gear() {
  return (
    <svg viewBox="-12 -12 24 24" width="22" height="22" aria-hidden="true" fill="none" stroke="currentColor">
      <circle r="6.5" strokeWidth="2.4" />
      <circle r="2.2" strokeWidth="2" />
      <circle r="9" strokeWidth="3.2" strokeDasharray="3.4 3.67" />
    </svg>
  );
}

export function Stars({ month, limits }: { month: number; limits: readonly [number, number] }) {
  const n = month <= limits[0] ? 3 : month <= limits[1] ? 2 : 1;
  return (
    <span className="rq-stars" role="img" aria-label={tx(`${n} 星`, `${n} of 3 stars`)}>
      {'★'.repeat(n)}
      <i>{'★'.repeat(3 - n)}</i>
    </span>
  );
}

export function Coin() {
  return (
    <svg className="rq-coin" viewBox="0 0 16 16" aria-label={tx('金币', 'coins')} role="img">
      <circle cx="8" cy="8" r="7" />
      <circle cx="8" cy="8" r="4" />
    </svg>
  );
}

/** What something in the shop costs. */
export function Price({ full, n }: { full: boolean; n: number }) {
  if (full) return <small>{tx('已满', 'Full')}</small>;
  return (
    <span className="rq-coins">
      <Coin /> {n}
    </span>
  );
}

export function Castle() {
  return (
    <svg viewBox="-7 -6 14 12" aria-hidden="true">
      <path d="M-6,5V-5H-3V-2H-1.5V-5H1.5V-2H3V-5H6V5Z" />
    </svg>
  );
}

/** On a siege bar: a catapult when the player besieges, a shield when the player is besieged. */
export function SiegeMark({ held }: { held?: boolean }) {
  return held ? (
    <svg className="rq-gauge__mark" viewBox="0 0 20 16" aria-hidden="true">
      <path d="M10,1L16,3V8C16,12 13,14 10,15.5C7,14 4,12 4,8V3Z" />
    </svg>
  ) : (
    <svg className="rq-gauge__mark" viewBox="0 0 20 16" aria-hidden="true">
      <circle cx="3.4" cy="3" r="2.6" />
      <path d="M5,3.6L16,8.4M1.5,12H18.5M7,12L11,6L14.5,12" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" />
      <circle cx="5" cy="13.6" r="2" />
      <circle cx="15" cy="13.6" r="2" />
      <path d="M14.5,7H18.5V11H14.5Z" />
    </svg>
  );
}

export function Sheet({ children, onClose }: { children: ReactNode; onClose?: () => void }) {
  useEffect(() => {
    if (!onClose) return;
    const key = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', key);
    return () => window.removeEventListener('keydown', key);
  }, [onClose]);
  return (
    <div className="rq-veil" onClick={onClose}>
      <div className="rq-sheet" role="dialog" aria-modal="true" onClick={(e) => e.stopPropagation()}>
        {children}
      </div>
    </div>
  );
}
