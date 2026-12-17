import { useEffect } from 'react';

/**
 * Auto-advances a horizontal scroller one card at a time, left to right,
 * wrapping back to the start after the last card.
 *
 * Pauses while the cursor is over a card (not the gaps around the cards);
 * moving off the card restarts the countdown. Drag / swipe / wheel and manual
 * scrolls (arrow buttons, keyboard, trackpad) also restart it, as does each
 * auto step. It holds while off-screen or the tab is hidden,
 * and restarts the countdown when it comes back into view.
 *
 * Targets respect each card's scroll-snap-align (start / center / end), so
 * mandatory snapping never pulls it back. Disabled for reduced-motion users.
 *
 * Cards are the scroller's children, or its single wrapper's children
 * (e.g. .cert-scroll > .cert-track > .cert-tile).
 */
export default function useAutoScroll(ref, interval = 5000, { enabled = true, deps = [] } = {}) {
  useEffect(() => {
    const el = ref.current;
    if (!el || !enabled) return undefined;
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return undefined;

    let visible = false;
    let overCard = false;
    let lastAction = Date.now(); // last user action OR auto step
    let lastAuto = 0;            // when we last scrolled programmatically

    const items = () => {
      const kids = Array.from(el.children);
      return kids.length === 1 ? Array.from(kids[0].children) : kids;
    };

    const advance = () => {
      const max = el.scrollWidth - el.clientWidth;
      if (max <= 4) return;

      const base = el.getBoundingClientRect().left - el.scrollLeft;
      const cw = el.clientWidth;
      const stops = items()
        .map(c => {
          const r = c.getBoundingClientRect();
          if (!r.width) return null; // hidden / filtered-out card
          const left = r.left - base;
          const align = getComputedStyle(c).scrollSnapAlign || '';
          let x = left;
          if (align.includes('center')) x = left + r.width / 2 - cw / 2;
          else if (align.includes('end')) x = left + r.width - cw;
          return Math.max(0, Math.min(x, max));
        })
        .filter(x => x !== null)
        .sort((a, b) => a - b);

      const next = stops.find(x => x > el.scrollLeft + 4);
      lastAuto = Date.now();
      // past the last card: glide back to the first
      el.scrollTo({ left: next === undefined ? 0 : next, behavior: 'smooth' });
    };

    // poll often, act only after a full quiet interval
    const id = setInterval(() => {
      if (!visible || document.hidden) return;
      if (overCard) { lastAction = Date.now(); return; } // paused while hovering a card
      if (Date.now() - lastAction < interval) return;
      lastAction = Date.now();
      advance();
    }, 250);

    const touch = () => { lastAction = Date.now(); };
    // a scroll we didn't start (arrow buttons, keys, trackpad) counts as user action
    const onScroll = () => { if (Date.now() - lastAuto > 2000) touch(); };

    // hovering a card pauses; the empty space between/around cards does not
    const onMove = (e) => {
      overCard = items().some(c => c.contains(e.target));
    };
    const onLeave = () => { overCard = false; touch(); };

    el.addEventListener('mousemove', onMove, { passive: true });
    el.addEventListener('mouseleave', onLeave);
    el.addEventListener('pointerdown', touch);
    el.addEventListener('wheel', touch, { passive: true });
    el.addEventListener('touchstart', touch, { passive: true });
    el.addEventListener('scroll', onScroll, { passive: true });

    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting && !visible) touch(); // full cycle after it comes into view
      visible = e.isIntersecting;
    }, { threshold: 0.25 });
    io.observe(el);

    return () => {
      clearInterval(id);
      io.disconnect();
      el.removeEventListener('mousemove', onMove);
      el.removeEventListener('mouseleave', onLeave);
      el.removeEventListener('pointerdown', touch);
      el.removeEventListener('wheel', touch);
      el.removeEventListener('touchstart', touch);
      el.removeEventListener('scroll', onScroll);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ref, interval, enabled, ...deps]);
}
