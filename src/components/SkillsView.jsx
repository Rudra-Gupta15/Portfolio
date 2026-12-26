import { useEffect, useRef } from 'react';

/*
  Living picture beside the skills list. The painting is one image; the drifting mist, birds,
  falling leaves, waterfall flow and sunlight are drawn over it in the painting's own coordinates
  (1402 x 1122), so they stay lined up at any size. Paused while off-screen.
*/
const BIRDS = [[0, 262, 1, 0], [38, 280, 0.8, 0.6], [70, 254, 0.7, 1.1], [10, 304, 0.75, 11], [46, 318, 0.6, 11.7]];
const LEAVES = [[760, 0], [860, 4.2], [940, 7.5], [1010, 2.1], [1090, 9.1], [1180, 5.6], [1260, 1.2], [1340, 7]];

export default function SkillsView() {
  const box = useRef(null), pan = useRef(null);

  useEffect(() => {
    const el = box.current;
    const io = new IntersectionObserver(([e]) => el.classList.toggle('off', !e.isIntersecting));
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // the view shifts slightly with the mouse
  const move = (e) => {
    const r = box.current.getBoundingClientRect();
    const dx = (e.clientX - r.left) / r.width - 0.5, dy = (e.clientY - r.top) / r.height - 0.5;
    pan.current.style.transform = `translate(${-dx * 34}px, ${-dy * 22}px)`;
  };
  const reset = () => { pan.current.style.transform = ''; };

  return (
    <div className="sv" ref={box} onMouseMove={move} onMouseLeave={reset}>
      <svg viewBox="20 200 1362 740" preserveAspectRatio="xMidYMid slice" role="img"
        aria-label="Illustration: a traveller with a backpack and an owl looking out over a valley toward snowy mountains">
        <defs>
          <radialGradient id="sv-m"><stop offset="0" stopColor="#fff" stopOpacity=".75" /><stop offset="1" stopColor="#fff" stopOpacity="0" /></radialGradient>
          <radialGradient id="sv-s"><stop offset="0" stopColor="#fff3c4" stopOpacity=".8" /><stop offset="1" stopColor="#fff3c4" stopOpacity="0" /></radialGradient>
          {/* keeps the mist off the traveller, the owl and the rock */}
          <linearGradient id="sv-g"><stop offset=".48" stopColor="#fff" /><stop offset=".6" stopColor="#000" /></linearGradient>
          <mask id="sv-k" maskUnits="userSpaceOnUse" x="0" y="0" width="1402" height="1122"><rect width="1402" height="1122" fill="url(#sv-g)" /></mask>
        </defs>
        <g className="sv-pan" ref={pan}>
          <image href="/images/skills-view.webp" width="1402" height="1122" />
          <g mask="url(#sv-k)">
            <g className="sv-mist">
              <ellipse cx="170" cy="470" rx="230" ry="26" fill="url(#sv-m)" />
              <ellipse cx="620" cy="565" rx="210" ry="28" fill="url(#sv-m)" />
            </g>
            <g className="sv-mist b">
              <ellipse cx="400" cy="690" rx="190" ry="24" fill="url(#sv-m)" />
              <ellipse cx="90" cy="712" rx="170" ry="28" fill="url(#sv-m)" />
            </g>
          </g>
          <g fill="none" stroke="#fff" strokeLinecap="round" opacity=".75">
            <path className="sv-fall" d="M337 578V660M344 576V662" strokeWidth="2.6" strokeDasharray="14 20" />
            <path className="sv-fall" d="M237 704V776M243 702V778" strokeWidth="2.6" strokeDasharray="12 22" />
          </g>
          {BIRDS.map(([x, y, s, d], i) => (
            <g key={i} transform={`translate(${x} ${y}) scale(${s})`}>
              <g className="sv-bird" style={{ animationDelay: `${d}s` }}>
                <path d="M0 0Q8-10 15 0Q22-10 30 0" fill="none" stroke="#22364f" strokeWidth="3" strokeLinecap="round" style={{ animationDelay: `${i * 0.13}s` }} />
              </g>
            </g>
          ))}
          <ellipse className="sv-sun" cx="1010" cy="250" rx="420" ry="260" fill="url(#sv-s)" />
          {LEAVES.map(([x, d], i) => (
            <g key={x} transform={`translate(${x} 190)`}>
              <path className="sv-leaf" d="M0 0Q9-9 20 0Q9 9 0 0Z" fill={i % 3 ? '#8fc531' : '#d9b62c'} style={{ animationDelay: `${d}s`, animationDuration: `${10 + (i % 4)}s` }} />
            </g>
          ))}
        </g>
      </svg>
    </div>
  );
}
