const reducedMotion = () =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/** Smoothly scroll to a section (CSS `scroll-margin-top` accounts for the fixed header). */
export function scrollToSection(id, { updateHash = true } = {}) {
  const el = document.getElementById(id);
  if (!el) return;
  el.scrollIntoView({ behavior: reducedMotion() ? 'auto' : 'smooth', block: 'start' });
  if (updateHash) window.history.replaceState(null, '', `#${id}`);
  // Move keyboard/screen-reader focus to the target without jumping the page.
  if (!el.hasAttribute('tabindex')) el.setAttribute('tabindex', '-1');
  el.focus({ preventScroll: true });
}

/** onClick factory for in-page anchors: <a href="#team" onClick={goTo('team')}> */
export const goTo = (id, after) => (event) => {
  event.preventDefault();
  after?.();
  scrollToSection(id);
};
