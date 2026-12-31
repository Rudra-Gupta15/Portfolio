import { useEffect, useRef } from 'react';

// Not shown at the moment: Skills.jsx uses <AppLayers /> in this place.
// To bring the squares back, import this file in Skills.jsx and swap the two.
const COLS = 26, ROWS = 5;
// red, dark green and navy, each in a full and a light shade; values in App.css
const COLORS = ['red', 'red-lt', 'green', 'green-lt', 'navy', 'navy-lt'];

// one made-up colour per day, fully random ('' = day off, about 4 in 10)
const makeActivity = (cols) => Array.from({ length: cols * ROWS }, () => (
  Math.random() < 0.4 ? '' : `var(--act-${COLORS[Math.floor(Math.random() * COLORS.length)]})`
));

export default function ImpactGraph() {
  const gridRef = useRef(null);

  // fills in like a GitHub contribution graph: day by day down each week, weeks left to right.
  // When the last week is done it rests, clears from the left and starts again. Paused off-screen.
  useEffect(() => {
    const grid = gridRef.current;
    if (!grid) return undefined;
    const cells = Array.from(grid.children);
    // phones show fewer columns, so read the real count
    const colCount = () => getComputedStyle(grid).gridTemplateColumns.split(' ').length;
    let cols = colCount(), days = makeActivity(cols);
    const cellOf = (day) => cells[(day % ROWS) * cols + Math.floor(day / ROWS)];
    const clear = () => cells.forEach(c => { c.style.backgroundColor = ''; });

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      const showAll = () => { cols = colCount(); days = makeActivity(cols); clear(); days.forEach((color, d) => { cellOf(d).style.backgroundColor = color; }); };
      showAll();
      window.addEventListener('resize', showAll);
      return () => window.removeEventListener('resize', showAll);
    }

    const TICK = 55, REST = 50;   // ms per day; ticks to rest on the finished graph
    let tick = 0, visible = true;
    const step = () => {
      if (!visible) return;
      if (tick < days.length) {
        const cell = cellOf(tick), color = days[tick];
        cell.style.backgroundColor = color;
        if (color) cell.animate([{ transform: 'scale(.3)' }, { transform: 'scale(1.15)', offset: 0.6 }, { transform: 'scale(1)' }], { duration: 320, easing: 'ease-out' });
      } else if (tick >= days.length + REST) {
        const week = tick - days.length - REST;
        if (week < cols) for (let r = 0; r < ROWS; r++) cellOf(week * ROWS + r).style.backgroundColor = '';
        else if (week > cols + 8) { days = makeActivity(cols); tick = -1; }
      }
      tick += 1;
    };
    const onResize = () => {
      const n = colCount();
      if (n === cols) return;
      cols = n; days = makeActivity(cols); tick = 0; clear();
    };
    window.addEventListener('resize', onResize);
    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; });
    io.observe(grid);
    const id = setInterval(step, TICK);
    return () => { clearInterval(id); io.disconnect(); window.removeEventListener('resize', onResize); clear(); };
  }, []);

  return (
    <>
      <h3 className="badge-group-title">Impact at a Glance</h3>
      <div className="act-panel">
        <div className="act-grid" ref={gridRef} aria-hidden="true">
          {Array.from({ length: COLS * ROWS }, (_, i) => <i key={i} />)}
        </div>
      </div>
    </>
  );
}
