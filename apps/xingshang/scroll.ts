/** The screen area scrolls instead of the page (see `.xs-app`); every new screen starts at its top. */
export function toTop() {
  // No return value: newer browsers return a promise here, which an effect must not pass on.
  document.querySelector('.xs-app')?.scrollTo(0, 0);
}
