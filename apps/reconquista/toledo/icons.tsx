/** Small pictures of the fifth level. */

/** A black sail: the Almoravids on their way. */
export function BlackShip() {
  return (
    <svg className="rq-ship" viewBox="0 0 30 28" aria-hidden="true">
      <path d="M14,1C22,5 25,12 24,19H14Z" />
      <path d="M12,5C7,9 4,14 4,19H12Z" />
      <path d="M1,21H29C27,26 23,27 20,27H9C5,27 2,25 1,21Z" />
    </svg>
  );
}

/** One for every month Toledo has to hold. */
export function Banner({ on }: { on: boolean }) {
  return (
    <svg className={`rq-banner${on ? ' on' : ''}`} viewBox="0 0 18 22" aria-hidden="true">
      <path d="M3,1V21" />
      <path d="M4,2H17L13,6.5L17,11H4Z" />
    </svg>
  );
}
