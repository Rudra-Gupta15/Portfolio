import { useEffect, useRef, useState } from 'react';

// Small 3D objects (viewBox 100 x 100), one per layer of an AI app.
const bar = (x, y, w, fill, h = 3.4) => <rect key={`${x}-${y}`} x={x} y={y} width={w} height={h} rx={h / 2} fill={fill} />;

// a thick rounded tile: copies of its outline stepping back give the depth, `children` are drawn on the front
const DEPTH = 14;
function Tile({ id, x = 5, y = 14, w = 70, h = 72, r = 6, depth = DEPTH, front, side, top, children }) {
  return (
    <g transform={`matrix(1 .13 0 1 ${x} ${y})`}>
      <linearGradient id={`lay-${id}`} x1="0" y1="0" x2="0" y2="1">
        <stop offset=".03" stopColor={top} /><stop offset=".13" stopColor={side} />
      </linearGradient>
      {Array.from({ length: depth }, (_, k) => depth - k).map(k => (
        <rect key={k} x={k * 0.75} y={k * -0.5} width={w} height={h} rx={r} fill={`url(#lay-${id})`} />
      ))}
      <rect width={w} height={h} rx={r} fill={front} />
      <rect x=".5" y=".5" width={w - 1} height={h - 1} rx={r - 0.5} fill="none" stroke="#fff" strokeOpacity=".22" />
      {children}
    </g>
  );
}

const DOTS = <><circle cx="8" cy="8" r="2.5" fill="#f0616d" /><circle cx="16" cy="8" r="2.5" fill="#f3bd4e" /><circle cx="24" cy="8" r="2.5" fill="#6fcf86" /></>;

const FRONTEND = (
  <Tile id="fe" front="#2f4a86" side="#223766" top="#6d86bd">
    {DOTS}
    <rect x="4" y="15" width="62" height="53" rx="4" fill="#fff" />
    {bar(9, 21, 46, '#b9c1d3')}{bar(9, 27.5, 32, '#cfd5e2')}{bar(9, 34, 22, '#5b86ea', 4)}{bar(9, 41, 15, '#DE354C', 5)}
    <circle cx="54" cy="43" r="4.2" fill="#f3bd4e" />
    <path d="M8 64 22 48l10 10 8-7 20 13z" fill="#4fb873" />
  </Tile>
);

const API = (
  <Tile id="api" front="#edf0f7" side="#a9b3cb" top="#cfd6e5">
    <rect x="6" y="6" width="29" height="13" rx="3.5" fill="#22304f" />
    <text x="20.5" y="15.6" fill="#fff" fontSize="8.5" fontWeight="700" textAnchor="middle">POST</text>
    {bar(40, 11, 22, '#aab3c6')}{bar(7, 24, 34, '#c3cad9')}{bar(7, 30, 50, '#d3d8e4')}
    <rect x="4" y="38" width="62" height="29" rx="4" fill="#1b2538" />
    <text x="8" y="50" fill="#fff" fontSize="9" fontWeight="600">{'{'}</text><text x="58" y="63" fill="#fff" fontSize="9" fontWeight="600">{'}'}</text>
    {bar(15, 43.5, 14, '#f29aa6')}{bar(31, 43.5, 22, '#7fa2f5')}{bar(15, 50.5, 20, '#7fa2f5')}{bar(37, 50.5, 14, '#7ed3a1')}{bar(15, 57.5, 12, '#f29aa6')}{bar(29, 57.5, 18, '#7ed3a1')}
  </Tile>
);

const CODE_ROWS = [[0, 14, 22], [5, 16, 10, 12], [9, 12, 20], [9, 22], [5, 18, 20], [0, 12, 16, 10]];
const BACKEND = (
  <Tile id="be" front="#334155" side="#1f2937" top="#6b7a90">
    {DOTS}
    <rect x="4" y="15" width="62" height="53" rx="4" fill="#141d2b" />
    {CODE_ROWS.map(([pad, ...words], row) => {
      let x = 15 + pad;
      const y = 20.5 + row * 7.6;
      return (
        <g key={row}>
          {bar(8, y, 3, '#46536a')}
          {words.map((w, k) => { const at = x; x += w + 3; return bar(at, y, w, ['#b79af0', '#6f97f7', '#7ed3a1', '#f3bd4e'][(k + row) % 4]); })}
        </g>
      );
    })}
    <rect className="lay-cursor" x="63" y="57.5" width="1.6" height="5.6" fill="#fff" />
  </Tile>
);

const RING = [[35, 11], [57, 24], [57, 48], [35, 61], [13, 48], [13, 24]];
const NODES = [...RING, [35, 36]];
const MODEL = (
  <Tile id="ml" front="#ad2238" side="#DE354C" top="#f27f8d">
    <g stroke="#ffc2b0" strokeWidth="1" opacity=".7">
      {NODES.flatMap(([x, y], i) => NODES.slice(i + 1).map(([a, b]) => <line key={`${x}-${y}-${a}-${b}`} x1={x} y1={y} x2={a} y2={b} />))}
    </g>
    {NODES.map(([x, y], i) => <circle key={`${x}-${y}`} className="lay-node" style={{ '--c-n': i }} cx={x} cy={y} r="5" fill="#fff" />)}
  </Tile>
);

const DATABASE = (
  <>
    <linearGradient id="lay-drum" x1="0" x2="1"><stop offset="0" stopColor="#6f8fdc" /><stop offset=".45" stopColor="#4c6cc0" /><stop offset="1" stopColor="#2c4488" /></linearGradient>
    {[38, 25, 12].map(y => (
      <g key={y}>
        <path d={`M23 ${y}v11c0 4 12 7.5 27 7.5s27-3.5 27-7.5V${y}z`} fill="url(#lay-drum)" />
        <ellipse cx="50" cy={y} rx="27" ry="7.5" fill={y === 12 ? '#8ba6ea' : '#263c7a'} />
      </g>
    ))}
    <Tile id="db" x={8} y={45} w={74} h={43} r={5} depth={7} front="#fff" side="#2f4a86" top="#f27f8d">
      <path d="M0 5a5 5 0 0 1 5-5h64a5 5 0 0 1 5 5v6H0z" fill="#DE354C" />
      {bar(6, 4, 12, '#fff')}{bar(22, 4, 18, '#ffc9d0')}
      {[0, 1, 2, 3].map(r => <g key={r}>{bar(6, 15.5 + r * 6.6, 11, '#aab3c6')}{bar(24, 15.5 + r * 6.6, [19, 14, 20, 16][r], '#2f4a86')}{bar(50, 15.5 + r * 6.6, [16, 18, 12, 17][r], '#4fb873')}</g>)}
    </Tile>
  </>
);

// In the order a request travels through the app. Only tools from the skill badges are listed.
const LAYERS = [
  { name: 'Frontend', about: 'What people see and click', tools: ['React', 'JavaScript'], art: FRONTEND },
  { name: 'API', about: 'Carries requests to the server', tools: ['Flask', 'Postman'], art: API },
  { name: 'Backend', about: 'Runs the rules and logic', tools: ['Python', 'Node.js'], art: BACKEND },
  { name: 'ML model', about: 'Makes the prediction', tools: ['PyTorch', 'TensorFlow'], art: MODEL },
  { name: 'Database', about: 'Keeps the data safe', tools: ['MySQL'], art: DATABASE },
];

export default function AppLayers() {
  const ref = useRef(null);
  const [open, setOpen] = useState(false);

  // closed as one stack, slides apart when it scrolls into view
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => {
      if (e.intersectionRatio >= 0.5) setOpen(true);
      else if (!e.isIntersecting) setOpen(false);
    }, { threshold: [0, 0.5] });
    io.observe(ref.current);
    return () => io.disconnect();
  }, []);

  return (
    <>
      <h3 className="badge-group-title">How I Build an AI App</h3>
      <div className="act-panel">
        <ol className={`lay${open ? ' lay-open' : ''}`} ref={ref}>
          {LAYERS.map((l, i) => (
            <li key={l.name} style={{ '--i': i - 2, '--n': i }}>
              <svg className="lay-art" viewBox="0 0 100 100" aria-hidden="true">{l.art}</svg>
              <div className="lay-text"><b>{l.name}</b><em>{l.about}</em><small>{l.tools.map(t => <span key={t}>{t}</span>)}</small></div>
              {i < LAYERS.length - 1 && <span className="lay-link" aria-hidden="true" />}
            </li>
          ))}
        </ol>
      </div>
    </>
  );
}
