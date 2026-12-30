/** Small pictures of the fourth level. */

/** Two hands that meet: favour. */
export function Hands() {
  return (
    <svg className="rq-hands" viewBox="0 0 26 18" aria-hidden="true">
      <path d="M1,3.5L6,2.5L12,5L20,2.5L25,3.5V12L21,12.5L14,17L5,12.5L1,12Z" />
      <path d="M12,5L8.5,9C10,10.5 12,10 14,8L20.5,13M11,13.5L13,15M6,2.5V12.5M20.5,2.5V12.5" />
    </svg>
  );
}

/** From here on a side leaves the player alone: a sword struck out. */
export function Truce() {
  return (
    <svg viewBox="0 0 16 16" aria-hidden="true">
      <path d="M13.5,2.5L5,11M3,9L7,13M5,11L2.5,13.5" />
      <path d="M2,2L14,14" className="bar" />
    </svg>
  );
}

/** Below this a side fights in earnest. */
export function Sword() {
  return (
    <svg viewBox="0 0 16 16" aria-hidden="true">
      <path d="M13.5,2.5L5,11M3,9L7,13M5,11L2.5,13.5" />
    </svg>
  );
}
