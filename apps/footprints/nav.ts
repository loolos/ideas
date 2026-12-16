/** Navigation is a hash route, so the back button and shared links work offline. */
export function go(path: string) {
  window.location.hash = path;
}
