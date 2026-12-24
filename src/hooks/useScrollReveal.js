import { useEffect } from 'react';

/*
  Scroll reveal: blocks slide / fade into place the first time they scroll into view.

  Each rule picks elements by CSS selector and gives them a direction:
    up    – rises from below
    left  – slides in from the left
    right – slides in from the right
    zoom  – grows in slightly
  `stagger` (ms) delays each matched element a little more than the previous one,
  so rows of cards appear one after another.

  After an element has appeared, the reveal classes are removed again so the
  element's own hover effects and transitions keep working exactly as before.
  Sections that already have their own reveal (Projects, Experience,
  Publications, Certifications, Achievements) are skipped.
*/
const RULES = [
  // section headings everywhere
  { sel: '.sec-label', dir: 'up' },
  { sel: '.sec-h', dir: 'up', delay: 80 },

  // About
  { sel: '.abt-bio-card', dir: 'left' },
  { sel: '.abt-stats-grid > .ab-stat-card', dir: 'right', stagger: 110 },
  { sel: '.abt-specs-row > .ab-spec', dir: 'up', stagger: 120 },
  { sel: '.abt-quote-card', dir: 'zoom' },

  // Skills
  { sel: '.skills-left .badge-group', dir: 'left', stagger: 90 },
  { sel: '.skills-right .nn-wrap', dir: 'right' },
  { sel: '.sk-row', dir: 'right', stagger: 80 },

  // Oudrin Studio showcase
  { sel: '.oudrin-browser', dir: 'left' },
  { sel: '.oudrin-info-card', dir: 'right', delay: 120 },

  // Contact
  { sel: '.ct-form', dir: 'left' },
  { sel: '.ct-card', dir: 'right', delay: 120 },
];

// elements that already animate themselves
const SKIP = '.sr-item, .htl-item, .proj-sr';

export default function useScrollReveal() {
  useEffect(() => {
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return undefined;

    const tagged = [];
    RULES.forEach(({ sel, dir, stagger = 0, delay = 0 }) => {
      document.querySelectorAll(sel).forEach((el, i) => {
        if (el.closest(SKIP) || el.classList.contains('rv')) return;
        el.classList.add('rv', `rv-${dir}`);
        el.style.setProperty('--rv-delay', `${delay + i * stagger}ms`);
        tagged.push(el);
      });
    });

    const finish = (el) => {
      el.classList.remove('rv', 'rv-in', 'rv-up', 'rv-left', 'rv-right', 'rv-zoom');
      el.style.removeProperty('--rv-delay');
    };

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (!e.isIntersecting) return;
          const el = e.target;
          io.unobserve(el);
          el.classList.add('rv-in');
          // once the slide-in is done, hand the element back to its normal styles
          const delay = parseFloat(el.style.getPropertyValue('--rv-delay')) || 0;
          setTimeout(() => finish(el), delay + 900);
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );

    tagged.forEach((el) => io.observe(el));
    return () => {
      io.disconnect();
      tagged.forEach(finish);
    };
  }, []);
}
