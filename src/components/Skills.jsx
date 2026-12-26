import { useEffect, useRef } from 'react';
import SkillsView from './SkillsView';

const COLS = 26, ROWS = 5;
// glow colours from the edge of a patch to its centre (meadow green to river blue, from the picture above)
const HEAT = ['#D3F1DD', '#8FDBB4', '#3DBB95', '#1F95B8', '#1F62AE'];

// a glowing patch with its own random place, size, stretch, tilt and wobbly outline
const makePatch = (cols) => {
  const rnd = (lo, hi) => lo + Math.random() * (hi - lo);
  return {
    x: rnd(0, cols), y: rnd(0, ROWS), rx: rnd(1.6, 5.5), ry: rnd(1, 2.4), tilt: rnd(0, Math.PI),
    w2: rnd(0.1, 0.35), w3: rnd(0.1, 0.35), p2: rnd(0, 6.3), p3: rnd(0, 6.3),
    age: 0, life: rnd(22, 55),
  };
};

// Skill badges: each badge is filled with its brand colour `c` (light: true = dark text),
// with the real full-colour logo (Devicon / Simple Icons) on a small white tile. Skills without an official logo use a small drawn icon (GLYPHS).
const DI = name => `https://cdn.jsdelivr.net/gh/devicons/devicon/icons/${name}/${name}-original.svg`;
const SI = (name, hex = '') => `https://cdn.simpleicons.org/${name}${hex ? `/${hex}` : ''}`;

const GLYPHS = {
  // sparkle — large language models
  llm: <svg viewBox="0 0 24 24" fill="#9333ea"><path d="M12 2l2.2 6.3L20.5 10l-6.3 2.2L12 18.5l-2.2-6.3L3.5 10l6.3-1.7z" /><path d="M19 15l.9 2.3 2.1.7-2.1.8L19 21l-.9-2.2-2.1-.8 2.1-.7z" opacity=".75" /></svg>,
  // chat bubble — natural language processing
  nlp: <svg viewBox="0 0 24 24" fill="none" stroke="#2563eb" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.4A8 8 0 1 1 21 12z" /><path d="M8.5 11h7M8.5 14h4.5" /></svg>,
  // terminal prompt — prompt engineering
  prompt: <svg viewBox="0 0 24 24" fill="none" stroke="#a16207" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="4" width="18" height="16" rx="3" /><path d="M7 10l3 2.5L7 15M12.5 15H17" /></svg>,
  // Kaggle "K" mark (the official icon is a wordmark, too small at chip size)
  kaggle: <svg viewBox="0 0 24 24" fill="#0ea5e9"><path d="M7 3h3v8.2L16.6 3H20l-7 8.6L20.4 21h-3.7l-5.2-6.9L10 15.8V21H7z" /></svg>,
  // app window — Tkinter desktop GUI
  tkinter: <svg viewBox="0 0 24 24" fill="none" stroke="#a16207" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="4" width="18" height="16" rx="2.5" /><path d="M3 9h18" /><circle cx="6.5" cy="6.5" r=".6" fill="#a16207" /><circle cx="9" cy="6.5" r=".6" fill="#a16207" /><path d="M7 13h6M7 16h4" /></svg>,
};

// Badge colours (`c`) are a hand-picked deep shade of each brand, so white text always reads well.
const BADGES = [
  { title: 'Programming Languages', items: [
    { label: 'Python', icon: DI('python'), c: '#2b5f8e' },
    { label: 'C', icon: DI('c'), c: '#3d4f8a' },
    { label: 'C++', icon: DI('cplusplus'), c: '#0b4f86' },
    { label: 'C#', icon: DI('csharp'), c: '#6a2c80' },
    { label: 'HTML5', icon: DI('html5'), c: '#b13d1c' },
    { label: 'CSS3', icon: DI('css3'), c: '#1d5aa0' },
    { label: 'JavaScript', icon: DI('javascript'), c: '#a8860c' },
    { label: 'SQL', icon: SI('postgresql'), c: '#335a85' },
  ]},
  { title: 'AI & Computer Vision', items: [
    { label: 'TensorFlow', icon: DI('tensorflow'), c: '#c05a0a' },
    { label: 'PyTorch', icon: DI('pytorch'), c: '#a93220' },
    { label: 'OpenCV', icon: DI('opencv'), c: '#5333b0' },
    { label: 'Keras', icon: DI('keras'), c: '#9b1c1c' },
    { label: 'NumPy', icon: DI('numpy'), c: '#1f6e8c' },
    { label: 'Pandas', icon: SI('pandas', '150458'), c: '#3a2472' },
    { label: 'YOLOv8', icon: SI('ultralytics'), c: '#0f7c86' },
    { label: 'LLM', glyph: 'llm', c: '#7a33b5' },
    { label: 'NLP', glyph: 'nlp', c: '#2456b0' },
    { label: 'Prompt Eng.', glyph: 'prompt', c: '#8f6a14' },
  ]},
  { title: 'Web & Backend', items: [
    { label: 'React', icon: DI('react'), c: '#1a7690' },
    { label: 'Node.js', icon: DI('nodejs'), c: '#3f7a2c' },
    { label: 'Flask', icon: SI('flask', '000000'), c: '#3b4250' },
    { label: 'MySQL', icon: DI('mysql'), c: '#10627e' },
    { label: 'Tkinter', glyph: 'tkinter', c: '#8a6d12' },
    { label: 'Anaconda', icon: DI('anaconda'), c: '#2f7a2a' },
  ]},
  { title: 'Mobile Development', items: [
    { label: 'Android', icon: DI('android'), c: '#2e8045' },
    { label: 'React Native', icon: DI('react'), c: '#164e63' },
    { label: 'Expo', icon: SI('expo', '000020'), c: '#2c313c' },
    { label: 'App Store', icon: SI('appstore'), c: '#0c63b8' },
  ]},
  { title: 'Tools & Platforms', items: [
    { label: 'Git', icon: DI('git'), c: '#bf3d1e' },
    { label: 'GitHub', icon: SI('github', '181717'), c: '#30363d' },
    { label: 'VS Code', icon: DI('vscode'), c: '#0b62a8' },
    { label: 'Jupyter', icon: DI('jupyter'), c: '#c2571a' },
    { label: 'Google Colab', icon: DI('googlecolab'), c: '#b5770a' },
    { label: 'Kaggle', glyph: 'kaggle', c: '#0b74a6' },
    { label: 'Arduino', icon: DI('arduino'), c: '#00787f' },
    { label: 'Cloudflare', icon: DI('cloudflare'), c: '#c4620e' },
    { label: 'ngrok', icon: SI('ngrok', '1f1e37'), c: '#2e2c52' },
    { label: 'Postman', icon: DI('postman'), c: '#c24a1f' },
  ]},
];


export default function Skills() {
  const gridRef = useRef(null);

  // random glowing patches appear anywhere, grow, then fade; paused off-screen
  useEffect(() => {
    const grid = gridRef.current;
    if (!grid) return undefined;
    const cells = Array.from(grid.children);
    const grain = cells.map(() => (Math.random() - 0.5) * 0.3);   // keeps the edges uneven
    // phones show fewer columns, so read the real count
    const colCount = () => getComputedStyle(grid).gridTemplateColumns.split(' ').length;
    let cols = colCount();
    const onResize = () => { cols = colCount(); };
    window.addEventListener('resize', onResize);
    const patches = Array.from({ length: cols < COLS ? 4 : 5 }, () => { const p = makePatch(cols); p.age = Math.random() * p.life * 0.6; return p; });

    const paint = () => cells.forEach((c, i) => {
      const cx = (i % cols) + 0.5, cy = Math.floor(i / cols) + 0.5;
      let heat = 0;
      patches.forEach(p => {
        const dx = cx - p.x, dy = cy - p.y, cos = Math.cos(p.tilt), sin = Math.sin(p.tilt);
        const u = (dx * cos + dy * sin) / p.rx, v = (dy * cos - dx * sin) / p.ry, ang = Math.atan2(v, u);
        const edge = 1 + p.w2 * Math.sin(2 * ang + p.p2) + p.w3 * Math.sin(3 * ang + p.p3);
        const size = Math.sin((Math.PI * p.age) / p.life);          // 0 -> full -> 0
        if (size > 0.05) heat = Math.max(heat, (1 - Math.hypot(u, v) / (edge * size)) * (0.55 + 0.45 * size));
      });
      if (heat > 0) heat += grain[i];
      c.style.backgroundColor = heat > 0.02 ? HEAT[Math.min(HEAT.length - 1, Math.floor(heat * HEAT.length * 1.15))] : '';
    });

    paint();
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return () => window.removeEventListener('resize', onResize);
    let visible = true;
    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; });
    io.observe(grid);
    const id = setInterval(() => {
      if (!visible) return;
      patches.forEach((p, i) => { p.age += 1; if (p.age >= p.life) patches[i] = makePatch(cols); });
      paint();
    }, 130);
    return () => { clearInterval(id); io.disconnect(); window.removeEventListener('resize', onResize); };
  }, []);

  return (
    <section id="skills">
      <div className="sec-label">02 — Capabilities</div>
      <h2 className="sec-h">Skills & <em>Technologies</em></h2>

      <div className="skills-wrap">
        <div className="skills-left">
            {BADGES.map(group => (
              <div className="badge-group" key={group.title}>
                <div className="badge-group-title">{group.title}</div>
                <div className="badge-row">
                  {group.items.map(b => (
                    <div key={b.label} className="badge" style={{ '--bc': b.c }}>
                      <span className="badge-logo">
                        {b.glyph ? GLYPHS[b.glyph] : (
                          <img src={b.icon} alt="" loading="lazy" onError={(e) => { e.currentTarget.style.display = 'none'; }} />
                        )}
                      </span>
                      {b.label}
                    </div>
                  ))}
                </div>
              </div>
            ))}
        </div>

        <div className="skills-right">
          <h3 className="badge-group-title">My Journey of Skills</h3>
          <SkillsView />
          <h3 className="badge-group-title">Impact at a Glance</h3>
          <div className="act-panel">
            <div className="act-grid" ref={gridRef} aria-hidden="true">
              {Array.from({ length: COLS * ROWS }, (_, i) => <i key={i} />)}
            </div>
          </div>
        </div>
      </div>

    </section>
  );
}
