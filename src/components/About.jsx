import { useState } from 'react';

const ProjectsLogo = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#e4e4e7" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ display: 'block', margin: '0 auto' }}>
    <polygon points="12 2 2 7 12 12 22 7 12 2" />
    <polyline points="2 17 12 22 22 17" />
    <polyline points="2 12 12 17 22 12" />
  </svg>
);

const KaggleLogo = () => (
  <svg width="26" height="26" viewBox="0 0 24 24" style={{ display: 'block', margin: '0 auto', color: '#f4f4f5' }} aria-hidden="true">
    <rect x="0.75" y="0.75" width="22.5" height="22.5" rx="6" fill="rgba(255,255,255,0.06)" stroke="rgba(255,255,255,0.28)" strokeWidth="1" />
    <g transform="translate(2.4 2.4) scale(0.8)"><path d="M7.5 3.5v17M16.5 8.5 7.6 15.6M11.2 12.8 16.8 20.5" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" /></g>
  </svg>
);

const ChromeLogo = () => (
  <svg width="22" height="22" viewBox="0 0 48 48" style={{ display: 'block', margin: '0 auto' }}>
    <circle cx="24" cy="24" r="24" fill="#DB4437" />
    <path d="M24 24 L44 24 A20 20 0 0 1 12 42 Z" fill="#0F9D58" />
    <path d="M24 24 L12 42 A20 20 0 0 1 4 16 Z" fill="#F4B400" />
    <circle cx="24" cy="24" r="10" fill="#4285F4" stroke="#fff" strokeWidth="2" />
  </svg>
);

const DownloadsLogo = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#e4e4e7" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ display: 'block', margin: '0 auto' }}>
    <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
    <circle cx="9" cy="7" r="4" />
    <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
    <path d="M16 3.13a4 4 0 0 1 0 7.75" />
  </svg>
);

const AgentChipLogo = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#ffffff" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" style={{ display: 'block' }}>
    <rect x="4" y="4" width="16" height="16" rx="2" />
    <rect x="9" y="9" width="6" height="6" />
    <path d="M9 1v3M15 1v3M9 20v3M15 20v3M20 9h3M20 14h3M1 9h3M1 14h3" />
  </svg>
);

const VisionLogo = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#e4e4e7" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" style={{ display: 'block' }}>
    <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
    <circle cx="12" cy="12" r="3" />
  </svg>
);

const FullStackLogo = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#e4e4e7" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" style={{ display: 'block' }}>
    <polyline points="16 18 22 12 16 6" />
    <polyline points="8 6 2 12 8 18" />
    <line x1="14" y1="4" x2="10" y2="20" />
  </svg>
);

const STATS = [
  { n: '15+', icon: <ProjectsLogo />, label: 'Projects Built', sub: 'in production', color: '#ffffff' },
  { n: 'Top 2.1%', icon: <KaggleLogo />, label: 'Kaggle Global', sub: (
    <span style={{ display: 'flex', flexDirection: 'column', gap: '2px', alignItems: 'center' }}>
      <span>Datasets: 263 / 12.7k</span>
      <span>Notebooks: 2.3k / 61k</span>
    </span>
  ), color: '#ffffff' },
  { n: '5', icon: <ChromeLogo />, label: 'Extensions Built', sub: 'Chrome + Firefox compatible', color: '#ffffff' },
  { n: '7,230+', icon: <DownloadsLogo />, label: 'Downloads', sub: 'Across 5 Chrome Extensions', color: '#ffffff' },
];

const TRAITS = [
  {
    icon: (
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
        <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" fill="rgba(255, 255, 255,0.18)" />
      </svg>
    ),
    label: 'Fast Learner',
  },
  {
    icon: (
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round">
        <path d="M9 3h6M10 3v6l-4.5 8.5A2 2 0 0 0 7.2 20h9.6a2 2 0 0 0 1.7-2.5L14 9V3" fill="rgba(255, 255, 255,0.18)" />
      </svg>
    ),
    label: 'Research-Driven',
  },
  {
    icon: (
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="9" />
        <circle cx="12" cy="12" r="5" />
        <circle cx="12" cy="12" r="1.5" fill="currentColor" />
      </svg>
    ),
    label: 'Problem Solver',
  },
  {
    icon: (
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round">
        <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
        <circle cx="9" cy="7" r="4" />
        <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
        <path d="M16 3.13a4 4 0 0 1 0 7.75" />
      </svg>
    ),
    label: 'Team Player',
  },
  {
    icon: (
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round">
        <path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z" fill="rgba(255, 255, 255,0.18)" />
        <path d="M12 15l-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z" />
      </svg>
    ),
    label: 'Self-Starter',
  },
  {
    icon: (
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round">
        <path d="M9 18h6M10 22h4M15.09 14c.18-.98.65-1.74 1.41-2.5A4.65 4.65 0 0 0 18 8 6 6 0 0 0 6 8c0 1 .23 2.23 1.5 3.5A4.61 4.61 0 0 1 8.91 14" fill="rgba(255, 255, 255,0.18)" />
      </svg>
    ),
    label: 'Innovator',
  },
];

const SPECS = [
  {
    icon: <AgentChipLogo />, title: 'LLM & Autonomous Agents',
    desc: 'Building self-correcting AI systems like CodeFix and privacy-first local LLM assistants.',
    accent: '#ffffff', accentRgb: '255,255,255',
    chips: ['Ollama', 'FastAPI', 'LangChain'],
    stat: 'Zero', statLabel: 'Cloud Cost',
  },
  {
    icon: <VisionLogo />, title: 'Computer Vision',
    desc: 'Developing high-precision biometric systems and real-time ASL recognition models.',
    accent: '#ffffff', accentRgb: '255,255,255',
    chips: ['Face-API', 'OpenCV', 'YOLOv8'],
    stat: 'Local', statLabel: 'Processing',
  },
  {
    icon: <FullStackLogo />, title: 'Full-Stack Platforms',
    desc: 'Architecting production-ready platforms like PrepMaster and ConvoSec AI.',
    accent: '#ffffff', accentRgb: '255,255,255',
    chips: ['React', 'Node.js', 'Vercel'],
    stat: '4K+', statLabel: 'Users',
  },
];

export default function About() {
  const [activeSpec, setActiveSpec] = useState(0);

  return (
    <section id="about">
      <div className="sec-label">01 — About Me</div>
      <h2 className="sec-h" style={{ marginBottom: 36 }}>Who I <em>Am</em></h2>

      {/* ROW 1: Bio (left, tall) + 2x2 Stats (right) */}
      <div className="abt-row1">
        {/* Bio card */}
        <div className="ab-card abt-bio-card">
          {/* status line */}
          <div className="bio-meta">
            <span className="bio-status"><i />Open to opportunities</span>
            <span>Nagpur, India</span>
            <span>B.Tech Electronics · 8.64 CGPA</span>
          </div>

          {/* headline */}
          <h3 className="bio-lead">
            I build <span>privacy-first AI</span> and ship <span>products people actually use</span>.
          </h3>

          <div className="bio-story">
            <p>
              It started with Science and Computer Science at <b>St. Paul School, Nagpur</b>, where I wrote my first lines of code. I went on to study <b>Electronics Engineering at YCCE Nagpur</b> (2022–2026, 8.64 CGPA), specialising in VLSI and embedded systems, and got hands-on with real hardware as an <b>Engineering Intern at Raj Food Machine</b>, wiring sensors and automating industrial machines.
            </p>
            <p>
              Bridging hardware and AI became my focus. I built a multi-scale <b>ASL recognition system</b> with YOLOv8 and CNNs, published research on a sign language translator at <b>IEEE ICETEMS 2026</b>, and led sponsorship as Vice President of the ICON Technical Fest. On the side I taught myself Unity, shipped 2 games, and published <b>Chrome extensions with 7,230+ installs</b>.
            </p>
            <p>
              In 2026 I joined <b>Prevoyance IT Solutions</b> as an AI/ML Intern and moved into the <b>Jr. Software Developer (AI/ML)</b> role, where I now build LLM-powered applications and ML pipelines from concept to deployment.
            </p>
          </div>

          <div className="bio-divider"><span>Strengths</span></div>
          <div className="ab-trait-row">
            {TRAITS.map(t => (
              <span key={t.label} className="ab-trait">
                <span className="ab-trait-ico">{t.icon}</span>
                {t.label}
              </span>
            ))}
          </div>
        </div>

        {/* 2x2 Stats grid */}
        <div className="abt-stats-grid">
          {STATS.map(s => (
            <div key={s.label} className="ab-card ab-stat-card" style={{ '--sc': s.color }}>
              <div className="ab-stat-n">{s.n}</div>
              <div className="ab-stat-icon">{s.icon}</div>
              <div className="ab-stat-l">{s.label}</div>
              <div className="ab-stat-sub">{s.sub}</div>
            </div>
          ))}
        </div>
      </div>

      {/* ROW 2: 3 Spec cards */}
      <div className="abt-specs-row">
        {SPECS.slice(0, 3).map((s, i) => (
          <div
            key={s.title}
            className={'ab-card ab-spec' + (activeSpec === i ? ' ab-spec-active' : '')}
            style={{ '--accent': s.accent, '--accent-rgb': s.accentRgb }}
            onMouseEnter={() => setActiveSpec(i)}
            onClick={() => setActiveSpec(i)}
          >
            <div className="ab-spec-glow" />
            <div className="ab-spec-bar" />
            <div className="ab-spec-top">
              <span className="ab-spec-icon">{s.icon}</span>
              <span className="ab-spec-badge">{s.stat}<small>{s.statLabel}</small></span>
            </div>
            <div className="ab-spec-title">{s.title}</div>
            <div className="ab-spec-desc">{s.desc}</div>
            <div className="ab-spec-chips">
              {s.chips.map(c => <span key={c} className="ab-chip">{c}</span>)}
            </div>
          </div>
        ))}
      </div>


    </section>
  );
}
