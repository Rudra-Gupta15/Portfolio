import { useEffect, useRef } from 'react';

// Main tools used in each area (shown as logo tiles; name on hover)
const W_ = n => `https://cdn.simpleicons.org/${n}/ffffff`;
const SKILLS = [
  { n: '01', label: 'Python & Machine Learning', tools: [['Python', W_('python')], ['scikit-learn', W_('scikitlearn')], ['NumPy', W_('numpy')], ['Flask', W_('flask')]] },
  { n: '02', label: 'LLM & Generative AI', tools: [['Ollama', W_('ollama')], ['LangChain', W_('langchain')], ['Hugging Face', W_('huggingface')], ['FastAPI', W_('fastapi')]] },
  { n: '03', label: 'Computer Vision & Deep Learning', tools: [['OpenCV', W_('opencv')], ['PyTorch', W_('pytorch')], ['TensorFlow', W_('tensorflow')], ['YOLOv8', W_('ultralytics')]] },
  { n: '04', label: 'Data Science & Kaggle', tools: [['Pandas', W_('pandas')], ['Jupyter', W_('jupyter')], ['Matplotlib', W_('plotly')], ['Kaggle', "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'%3E%3Cpath d='M7.5 3.5v17M16.5 8.5 7.6 15.6M11.2 12.8 16.8 20.5' fill='none' stroke='white' stroke-width='2.6' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E"]] },
  { n: '05', label: 'Chrome Extensions', tools: [['Chrome APIs', W_('googlechrome')], ['JavaScript', W_('javascript')], ['HTML5', W_('html5')], ['CSS3', W_('css')]] },
];

// headline numbers for the activity panel
const STATS = [['15+', 'Projects'], ['7,230+', 'Installs'], ['11', 'Datasets'], ['Top 2.1%', 'Kaggle']];
const COLS = 26, ROWS = 7;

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

  // activity grid: a soft wave of lit cells sweeps across (decorative), paused off-screen
  useEffect(() => {
    const grid = gridRef.current;
    if (!grid) return undefined;
    const cells = Array.from(grid.children);
    const level = cells.map(() => Math.random());
    let t = 0, visible = true;
    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; });
    io.observe(grid);
    const id = setInterval(() => {
      if (!visible) return;
      t += 1;
      cells.forEach((c, i) => {
        const col = i % COLS;
        const on = (col + COLS - (t % COLS)) % COLS < 14;
        c.style.opacity = on ? (0.12 + level[i] * 0.88).toFixed(2) : '0.06';
      });
    }, 130);
    return () => { clearInterval(id); io.disconnect(); };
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
          <h3 className="badge-group-title">Impact at a Glance</h3>
          <div className="act-panel">
            <div className="act-stats">
              {STATS.map(([v, l]) => (
                <div key={l}><b>{v}</b><small>{l}</small></div>
              ))}
            </div>
            <div className="act-grid" ref={gridRef} aria-hidden="true">
              {Array.from({ length: COLS * ROWS }, (_, i) => <i key={i} />)}
            </div>
            <div className="act-foot"><span>Building since 2022</span><span>Less <i /><i /><i /><i /> More</span></div>
          </div>
          <div className="sk-rows">
            {SKILLS.map(sk => (
              <div className="sk-row" key={sk.n}>
                <span className="sk-i">{sk.n}</span>
                <span className="sk-n">{sk.label}</span>
                <span className="sk-tools">
                  {sk.tools.map(([name, src]) => (
                    <span key={name} className="cc-tag sk-tool" title={name}>
                      <img src={src} alt="" loading="lazy" onError={(e) => { e.currentTarget.style.display = 'none'; }} />
                      <em>{name}</em>
                    </span>
                  ))}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

    </section>
  );
}
