import { useCallback } from 'react';

/** Writes --mx/--my on the element so CSS can paint a cursor-following glow / border. */
export default function useSpotlight() {
  return useCallback((event) => {
    if (event.pointerType && event.pointerType !== 'mouse') return;
    const el = event.currentTarget;
    const r = el.getBoundingClientRect();
    el.style.setProperty('--mx', `${event.clientX - r.left}px`);
    el.style.setProperty('--my', `${event.clientY - r.top}px`);
  }, []);
}
