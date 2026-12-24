import { useMemo } from 'react';

/*
  Drawn city skyline for the footer (replaces the photo).
  Night in dark mode: navy towers, lit windows that twinkle, blinking antenna lights.
  Morning in light mode: pale towers, sky-reflecting windows, sun and drifting clouds.
  All colours come from CSS variables (see .skyline in Footer.jsx), so switching
  theme cross-fades the whole scene.
*/

const VW = 1600;
const VH = 420;

// small deterministic PRNG so the city looks the same on every visit
function rng(seed) {
  let s = seed >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

function buildLayer(r, { count, minH, maxH, minW, maxW, windows, shades }) {
  const out = [];
  let x = -20;
  while (x < VW + 20 && out.length < count) {
    const w = Math.round(minW + r() * (maxW - minW));
    const h = Math.round(minH + r() * (maxH - minH));
    out.push({ x, w, h, shade: Math.floor(r() * shades), windows, roof: r() });
    x += w + Math.round(r() * 6) - 2;
  }
  return out;
}

function windowsFor(b, r, lit) {
  const cells = [];
  const padX = 7, padTop = 12, cw = 6, gx = 11, gy = 15;
  const cols = Math.floor((b.w - padX * 2 + (gx - cw)) / gx);
  const rows = Math.floor((b.h - padTop - 14) / gy);
  if (cols < 1 || rows < 1) return cells;
  const offX = b.x + (b.w - (cols * gx - (gx - cw))) / 2;
  for (let row = 0; row < rows; row++) {
    for (let col = 0; col < cols; col++) {
      const on = r() < lit;
      cells.push({
        x: offX + col * gx,
        y: VH - b.h + padTop + row * gy,
        on,
        tw: on && r() < 0.06,          // a few lit windows twinkle
        warm: r() < 0.72,
        d: (r() * 9).toFixed(2),
      });
    }
  }
  return cells;
}

export default function Skyline() {
  const scene = useMemo(() => {
    const r = rng(20260415);
    const far = buildLayer(r, { count: 60, minH: 110, maxH: 230, minW: 34, maxW: 70, shades: 2 });
    const mid = buildLayer(r, { count: 40, minH: 140, maxH: 300, minW: 52, maxW: 104, shades: 3 });
    const front = buildLayer(r, { count: 40, minH: 70, maxH: 165, minW: 70, maxW: 140, shades: 3 });

    // landmark towers
    const towers = [
      { x: 742, w: 74, h: 372, spire: 44 },
      { x: 455, w: 58, h: 318, spire: 26 },
      { x: 1132, w: 62, h: 336, spire: 32 },
    ];

    const midWin = mid.flatMap(b => windowsFor(b, r, 0.24));
    const towerWin = towers.flatMap(b => windowsFor(b, r, 0.2));
    const frontWin = front.flatMap(b => windowsFor(b, r, 0.2));

    // antenna lights on the tallest roofs
    const beacons = [...towers.map(t => ({ x: t.x + t.w / 2, y: VH - t.h - t.spire }))];
    mid.filter(b => b.h > 255).forEach(b => beacons.push({ x: b.x + b.w / 2, y: VH - b.h - 16 }));

    // night stars scattered over the sky (percent positions within the footer sky)
    const stars = Array.from({ length: 70 }, () => ({
      x: (r() * 100).toFixed(2),
      y: (r() * 100).toFixed(2),
      s: r() < 0.15 ? 3 : r() < 0.5 ? 2 : 1.4,
      d: (r() * 5).toFixed(2),
      t: (2.5 + r() * 3.5).toFixed(2),
    }));

    return { far, mid, front, towers, midWin, towerWin, frontWin, beacons, stars };
  }, []);

  const win = (c, i) => (
    <rect
      key={i}
      x={c.x}
      y={c.y}
      width="6"
      height="8"
      className={`sk-w${c.on ? (c.warm ? ' sk-on' : ' sk-on sk-cool') : ''}${c.tw ? ' sk-tw' : ''}`}
      style={c.tw ? { animationDelay: `${c.d}s` } : undefined}
    />
  );

  return (
    <>
    {/* night sky: moon + twinkling stars (shown in dark mode) */}
    <div className="sk-night" aria-hidden="true">
      <svg className="sk-moon" viewBox="0 0 100 100">
        {/* symmetric crescent: outer circle arc + inner ellipse arc, both tips taper evenly */}
        <path d="M58 6 A44 44 0 1 0 58 94 A24 44 0 1 1 58 6 Z" fill="#f6f0da" />
      </svg>
      {scene.stars.map((st, i) => (
        <span key={i} className="sk-star" style={{ left: `${st.x}%`, top: `${st.y}%`, width: st.s, height: st.s, animationDelay: `${st.d}s`, animationDuration: `${st.t}s` }} />
      ))}
    </div>
    <div className="skyline" aria-hidden="true">
      {/* morning sun + clouds (shown in light mode) */}
      <div className="sk-sun" />
      <div className="sk-clouds">
        <span className="sk-cloud c1" /><span className="sk-cloud c2" /><span className="sk-cloud c3" /><span className="sk-cloud c4" />
      </div>

      <svg viewBox={`0 0 ${VW} ${VH}`} preserveAspectRatio="xMidYMax slice">
        {/* far layer — silhouettes */}
        <g className="sk-far">
          {scene.far.map((b, i) => (
            <rect key={i} x={b.x} y={VH - b.h} width={b.w} height={b.h} className={`sk-f${b.shade}`} />
          ))}
        </g>

        {/* mid layer */}
        <g className="sk-mid">
          {scene.mid.map((b, i) => (
            <g key={i}>
              <rect x={b.x} y={VH - b.h} width={b.w} height={b.h} className={`sk-m${b.shade}`} />
              {b.roof > 0.55 && <rect x={b.x + b.w * 0.25} y={VH - b.h - 10} width={b.w * 0.3} height="10" className={`sk-m${b.shade}`} />}
              {b.h > 255 && <line x1={b.x + b.w / 2} y1={VH - b.h} x2={b.x + b.w / 2} y2={VH - b.h - 16} className="sk-ant" />}
            </g>
          ))}
          {scene.midWin.map(win)}
        </g>

        {/* landmark towers */}
        <g className="sk-towers">
          {scene.towers.map((t, i) => (
            <g key={i}>
              <rect x={t.x} y={VH - t.h} width={t.w} height={t.h} className="sk-t" />
              <rect x={t.x + 8} y={VH - t.h - 14} width={t.w - 16} height="14" className="sk-t" />
              <rect x={t.x + t.w / 2 - 6} y={VH - t.h - 26} width="12" height="12" className="sk-t" />
              <line x1={t.x + t.w / 2} y1={VH - t.h - 26} x2={t.x + t.w / 2} y2={VH - t.h - t.spire} className="sk-ant" />
              <rect x={t.x} y={VH - t.h} width="3" height={t.h} className="sk-edge" />
            </g>
          ))}
          {scene.towerWin.map(win)}
        </g>

        {/* front layer */}
        <g className="sk-front">
          {scene.front.map((b, i) => (
            <rect key={i} x={b.x} y={VH - b.h} width={b.w} height={b.h} className={`sk-n${b.shade}`} />
          ))}
          {scene.frontWin.map(win)}
        </g>

        {/* blinking antenna lights */}
        {scene.beacons.map((b, i) => (
          <circle key={i} cx={b.x} cy={b.y} r="2.6" className="sk-beacon" style={{ animationDelay: `${(i * 0.37) % 2}s` }} />
        ))}
      </svg>
    </div>
    </>
  );
}
