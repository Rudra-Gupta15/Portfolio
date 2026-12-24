import { useEffect, useRef, useState } from 'react';

const PIN_QUERY = '(min-width: 1101px)';
const NAV = 80; // keep the pinned block below the navbar

/*
  Pinned horizontal scroll (laptops & desktops).

  The section sticks in place while scrolling down moves its card strip right-to-left;
  when the last card is in view the page carries on. The strip is moved with a GPU
  transform and eased toward the target, so mouse-wheel steps glide instead of jumping.

  sectionRef – the <section>; its height is extended by the sideways travel distance
  pinRef     – the block that sticks (header + strip)
  scrollRef  – the horizontal scroller; its single child is the strip that moves
  onMove(pos, max) – optional, called while the strip moves (progress bars, arrows)

  Returns whether pinning is active (false on phones/tablets and for reduced motion).
*/
export default function usePinnedScroll(sectionRef, pinRef, scrollRef, { deps = [], onMove, snap = false } = {}) {
  const [pinned, setPinned] = useState(() => window.matchMedia(PIN_QUERY).matches);
  const moveRef = useRef(onMove);
  moveRef.current = onMove;

  useEffect(() => {
    const mq = window.matchMedia(PIN_QUERY);
    const onChange = () => setPinned(mq.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  useEffect(() => {
    const section = sectionRef.current, pin = pinRef.current, el = scrollRef.current;
    const track = el && el.firstElementChild;
    if (!section || !pin || !el || !track) return undefined;
    if (!pinned || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;

    pin.style.position = 'sticky';
    el.style.overflowX = 'hidden';
    el.style.scrollSnapType = 'none';
    track.style.willChange = 'transform';

    let dist = 0, top = NAV, padT = 0, ticking = false;
    let target = 0, current = 0, raf = 0, first = true;

    let lastT = 0;
    const animate = (now) => {
      if (snap) {
        current += (target - current) * 0.09; // Published Work: unchanged
      } else {
        // softer, frame-rate independent glide for the other sliders
        const dt = lastT ? Math.min(64, now - lastT) : 16.7;
        current += (target - current) * (1 - Math.pow(1 - 0.07, dt / 16.7));
      }
      lastT = now;
      if (Math.abs(target - current) < 0.3) current = target;
      track.style.transform = `translate3d(${-current}px, 0, 0)`;
      if (moveRef.current) moveRef.current(current, dist);
      raf = current !== target ? requestAnimationFrame(animate) : 0;
      if (!raf) lastT = 0;
    };

    const update = () => {
      ticking = false;
      if (dist <= 0) return;
      // how long the pinned block has been held = how far the strip should slide
      const held = top - (section.getBoundingClientRect().top + padT);
      target = Math.min(dist, Math.max(0, held));
      // snap mode: always rest on a whole card (one card in view at a time)
      if (snap && track.children.length > 1) {
        const step = track.children[1].offsetLeft - track.children[0].offsetLeft;
        if (step > 0) target = Math.min(dist, Math.round(target / step) * step);
      }
      if (first) { current = target; first = false; }
      if (!raf) raf = requestAnimationFrame(animate);
    };

    const measure = () => {
      // offsetWidth ignores the transform, so this stays correct while the strip is moved
      const ecs = getComputedStyle(el);
      const inner = track.offsetWidth + (parseFloat(ecs.paddingLeft) || 0) + (parseFloat(ecs.paddingRight) || 0);
      dist = Math.max(0, inner - el.clientWidth);
      const cs = getComputedStyle(section);
      padT = parseFloat(cs.paddingTop) || 0;
      const padB = parseFloat(cs.paddingBottom) || 0;
      // if the block is taller than the screen, let its top tuck under so the cards stay visible
      top = Math.min(NAV, window.innerHeight - pin.offsetHeight);
      pin.style.top = `${top}px`;
      section.style.height = `${padT + pin.offsetHeight + dist + padB}px`;
      update();
    };

    const onScroll = () => {
      if (!ticking) { ticking = true; requestAnimationFrame(update); }
    };

    // snap mode: one wheel / touchpad gesture = exactly one card
    let lock = false, quietT = 0, maxT = 0;
    const release = () => { lock = false; clearTimeout(quietT); clearTimeout(maxT); };
    const onWheel = (e) => {
      if (dist <= 0 || track.children.length < 2) return;
      const step = track.children[1].offsetLeft - track.children[0].offsetLeft;
      if (step <= 0) return;
      const held = top - (section.getBoundingClientRect().top + padT);
      if (held < -4 || held > dist + 4) return; // not pinned: normal page scroll
      const delta = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY;
      if (!delta) return;
      const last = Math.round(dist / step);
      const idx = Math.round(Math.min(dist, Math.max(0, held)) / step);
      const dir = delta > 0 ? 1 : -1;
      if (!lock && ((dir > 0 && idx >= last) || (dir < 0 && idx <= 0))) return; // leave the section
      e.preventDefault();
      clearTimeout(quietT);
      quietT = setTimeout(release, 220); // gesture ends when the wheel goes quiet
      if (lock) return;
      lock = true;
      maxT = setTimeout(release, 1100);
      const next = Math.min(last, Math.max(0, idx + dir));
      const sectionTop = section.getBoundingClientRect().top + window.scrollY;
      window.scrollTo({ top: sectionTop + padT - top + Math.min(dist, next * step), behavior: 'instant' });
    };
    if (snap) window.addEventListener('wheel', onWheel, { passive: false });

    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(pin);
    ro.observe(track);
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', measure);
    return () => {
      cancelAnimationFrame(raf);
      release();
      if (snap) window.removeEventListener('wheel', onWheel);
      ro.disconnect();
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', measure);
      section.style.height = '';
      pin.style.top = '';
      pin.style.position = '';
      el.style.overflowX = '';
      el.style.scrollSnapType = '';
      track.style.transform = '';
      track.style.willChange = '';
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pinned, ...deps]);

  return pinned;
}
