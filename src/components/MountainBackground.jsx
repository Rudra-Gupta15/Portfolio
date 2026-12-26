/*
  Colourful valley fixed to the bottom of the screen, behind every section
  (same painting as the Skills picture, without the traveller).
  Mist, birds, leaves and the waterfall are drawn over it in its own coordinates (1700 x 502).
  valley-day-inv.webp is stored colour-flipped because light mode inverts the whole page.
*/
const BIRDS = [[0, 1, 0], [42, 0.8, 0.7], [78, 0.7, 1.3], [16, 0.7, 15], [54, 0.6, 15.8]];
const LEAVES = [[120, 0], [420, 9], [830, 4], [1190, 13], [1420, 6.5], [1640, 2]];

export default function MountainBackground() {
  return (
    <div className="mtn" aria-hidden="true">
      <img className="mtn-day" src="/images/valley-day-inv.webp" alt="" loading="lazy" />
      <img className="mtn-night" src="/images/valley-night.webp" alt="" loading="lazy" />
      <svg viewBox="0 0 1700 502" preserveAspectRatio="xMidYMax slice">
        <defs>
          <radialGradient id="mtn-m"><stop offset="0" stopColor="var(--mist)" stopOpacity=".8" /><stop offset="1" stopColor="var(--mist)" stopOpacity="0" /></radialGradient>
        </defs>
        <g className="sv-mist">
          <ellipse cx="260" cy="225" rx="280" ry="26" fill="url(#mtn-m)" />
          <ellipse cx="1180" cy="300" rx="320" ry="34" fill="url(#mtn-m)" />
        </g>
        <g className="sv-mist b">
          <ellipse cx="640" cy="335" rx="260" ry="28" fill="url(#mtn-m)" />
          <ellipse cx="1560" cy="235" rx="260" ry="28" fill="url(#mtn-m)" />
        </g>
        <path className="sv-fall" d="M337 338V420M344 336V422" fill="none" stroke="var(--mist)" strokeWidth="2.6" strokeDasharray="14 20" strokeLinecap="round" opacity=".7" />
        {BIRDS.map(([x, s, d], i) => (
          <g key={i} transform={`translate(${x} ${70 + i * 13}) scale(${s})`}>
            <g className="mtn-bird" style={{ animationDelay: `${d}s` }}>
              <path d="M0 0Q8-10 15 0Q22-10 30 0" fill="none" stroke="var(--bird)" strokeWidth="2.6" strokeLinecap="round" style={{ animationDelay: `${i * 0.13}s` }} />
            </g>
          </g>
        ))}
        {LEAVES.map(([x, d], i) => (
          <g key={x} transform={`translate(${x} 0)`}>
            <path className="mtn-leaf" d="M0 0Q9-9 20 0Q9 9 0 0Z" fill={i % 2 ? 'var(--leaf)' : 'var(--leaf2)'} style={{ animationDelay: `${d}s`, animationDuration: `${15 + (i % 3) * 2}s` }} />
          </g>
        ))}
      </svg>
    </div>
  );
}
