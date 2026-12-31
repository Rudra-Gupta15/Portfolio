import { useEffect } from 'react';

const QUIET = 250;     // ms without a wheel event = the scroll gesture has ended
const MAX_HOLD = 1200; // never hold a long, continuous scroll for more than this

/*
  Catches a fast downward scroll so it can't fly past a short section.

  The section's content is sticky and its ::after adds the hold distance (see App.css).
  A gesture that starts above the section is kept at the middle of that distance until it
  ends. The content doesn't move within the distance, so the catch itself isn't visible.
  Menu links and the scrollbar are not affected.
*/
export default function useScrollStop(sectionRef, pinRef) {
  useEffect(() => {
    let startY = 0, lastWheel = -Infinity, heldSince = 0;

    const onWheel = (e) => {
      const now = performance.now();
      if (now - lastWheel > QUIET || e.deltaY < 0) { startY = window.scrollY; heldSince = 0; }
      lastWheel = now;
    };

    const onScroll = () => {
      const now = performance.now();
      if (now - lastWheel > QUIET) return;
      const section = sectionRef.current, pin = pinRef.current;
      const hold = parseFloat(getComputedStyle(section, '::after').height) || 0;
      if (!hold) return; // phones, tablets, reduced motion
      const y = window.scrollY;
      const start = section.getBoundingClientRect().top + y
        + parseFloat(getComputedStyle(section).paddingTop) - parseFloat(getComputedStyle(pin).top);
      const middle = start + hold / 2;
      if (startY >= start || y <= middle) return;
      if (!heldSince) heldSince = now;
      if (now - heldSince > MAX_HOLD) { startY = y; return; }
      window.scrollTo({ top: middle, behavior: 'instant' });
    };

    window.addEventListener('wheel', onWheel, { passive: true });
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('wheel', onWheel);
      window.removeEventListener('scroll', onScroll);
    };
  }, [sectionRef, pinRef]);
}
