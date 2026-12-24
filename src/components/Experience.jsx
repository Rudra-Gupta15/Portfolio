import { useRef, useEffect } from 'react';
import usePinnedScroll from '../hooks/usePinnedScroll';
import useAutoScroll from '../hooks/useAutoScroll';
import { tagLogo } from './Extras';

const TIMELINE = [
  /* {
    date: 'Current',
    role: 'Full-Stack Developer',
    org: 'ConvoSec AI · Startup',
    type: 'work',
    accent: '#10b981',
    desc: 'Leading the design and development of an intelligent AI & Cybersecurity platform — operating as a foundational Full-Stack Developer, Extension Developer, and AI/ML researcher.',
    bullets: [
      'Architected and deployed the official full-stack company platform.',
      'Integrating AI-driven solutions with robust cybersecurity protocols.',
      'Optimizing enterprise-grade deployment infrastructure on Vercel.',
    ],
    chips: ['React', 'Node.js', 'Cybersecurity', 'AI Solutions'],
  }, */
  {
  date: 'Current',
  role: 'Jr. Software Developer (AI/ML)',
  org: 'Prevoyance IT Solutions Pvt Ltd',
  type: 'work',
  accent: '#ffffff',
  desc: 'Building and developing real-world software solutions with a focus on AI/ML, LLMs, and scalable intelligent systems.',
  bullets: [
    'Developing production-ready AI/ML and software solutions.',
    'Building and integrating LLM-powered applications and intelligent systems.',
    'Designing scalable ML pipelines and optimizing model performance.',
    'Translating AI/ML concepts into practical software solutions for real-world use cases.',
  ],
  chips: ['AI/ML', 'LLM', 'Software Development', 'Python', 'Deep Learning', 'Problem Solving'],
  },
  {
    date: 'Current',
    role: 'Founder & Software Architect',
    org: 'Oudrin Studio · Independent',
    type: 'self',
    accent: '#38bdf8',
    desc: 'Founded Oudrin Studio — a software studio building local-first Chrome extensions, 60 FPS HTML5 Canvas games, offline-first Android apps, high-velocity web platforms, and dual-engine AI tools.',
    bullets: [
      'Shipping products across 5 disciplines: Chrome Extensions, Web Games, Mobile Apps, Web Platforms, and AI Tools.',
      'Built and launched 8 products: BalanceTab, TimeMark, Growth Tracker, VaultCraft, GameValue, Snow Run, Resume AI Analyzer, and SpendingLeft.',
      'Engineered around local-first privacy, zero telemetry, sub-50ms execution, and 60 FPS gameplay.',
    ],
    chips: ['React', 'Manifest V3', 'Canvas Games', 'Local-First AI', 'Product Design'],
  },



{
  date: 'Current',
  role: 'Chrome Extension Developer',
  org: 'Chrome Web Store · Independent',
  type: 'self',
  accent: '#34c4e8',

  desc: 'Independently building, publishing and maintaining browser extensions used by an international audience — with 7,230+ total installs across five published products.',

  bullets: [
    'Built 5 Chrome extensions: BalanceTab (productivity dashboard), TimeMark (YouTube bookmarks), Growth Tracker (productivity tracking), VaultCraft (inventory management) and GameValue (Steam deal tracking).',
    'Owned the complete product lifecycle — ideation, UI/UX, development, testing, publishing, analytics and updates.',
  ],

  chips: [
    'JavaScript',
    'Manifest V3',
    'Chrome APIs',
    'HTML/CSS',
    'Express.js',
    'REST APIs',
    'AI Integration',
  ],
},


    {
    date: 'Jan 2026 — Jun 2026',
    role: 'AIML Intern',
    org: 'Prevoyance IT Solutions Pvt Ltd',
    type: 'work',
    accent: '#ffffff',
    desc: 'Engineering real-world AI/ML solutions, focusing on LLMs and deep learning to solve complex problems.',
    bullets: [
      'Architecting & deploying production-grade LLM and DL solutions.',
      'Developed new learning concepts & optimized model architectures.',
      'Bridging research & scalable ML systems for business impact.',
      'End-to-end AI pipelines with advanced Python workflows.',
    ],
    chips: ['LLM', 'ML', 'DL', 'Python', 'Real-World AI', 'Problem Solving'],
  },
  {
    date: '2025 — 2026',
    role: 'Game Developer',
    org: 'Self-Directed · Unity 6',
    type: 'self',
    accent: '#a855f7',
    desc: 'Independently building games and interactive experiences using Unity.',
    bullets: [
      'Shipped 2 complete games using Unity 6 and C# scripting.',
      'Built 2D platformers with physics engines and particle systems.',
      'Developed 3D environments with enemy AI and lighting.',
      'Exploring procedural generation and shader programming.',
    ],
    chips: ['Unity 6', 'C#', 'Game Design', 'Physics'],
  },
  {
    date: '2022 — 2026',
    role: 'B.Tech Electronics Engineering',
    org: 'Yeshwantrao Chavan College of Engineering, Nagpur',
    type: 'edu',
    accent: '#4da8e8',
    desc: 'Focusing on VLSI Design and Embedded Systems. Current CGPA: 8.64.',
    bullets: [
      'Developed a Multi-scale ASL recognition system using YOLOv8 & CNN.',
      'Specialized in VLSI Design, Embedded Systems, and Digital Electronics.',
      'Led sponsorship and operations as Vice President for ICON Technical Fest.',
      'Integrating AI/ML solutions with hardware for real-world applications.',
    ],
    chips: ['VLSI', 'Embedded Systems', 'Digital Electronics'],
  },
  {
    date: '2022 — 2023',
    role: 'Engineering Intern',
    org: 'Raj Food Machine',
    type: 'work',
    accent: '#e0935b',
    desc: 'Solid foundation in circuit design, embedded systems, and IoT with hands-on hardware experience.',
    bullets: [
      'Integrated and calibrated sensors for industrial machinery monitoring.',
      'Configured motherboard connections for machine automation.',
      'Performed wiring, circuit connections, and electrical troubleshooting.',
      'Hardware assembly and testing of automated food-processing equipment.',
    ],
    chips: ['IoT', 'PLC', 'Sensors', 'Automation'],
  },
  {
    date: '2021 — 2022',
    role: 'Class XII — Science Stream',
    org: 'St. Paul School, Nagpur',
    type: 'edu',
    accent: '#5be05b',
    desc: 'Completed Higher Secondary education with a Science focus, scoring 77% in board examinations.',
    bullets: [
      'Chose the Science stream with subjects: Mathematics, Physics, Chemistry & Computer Science.',
      'Secured 77% in the Higher Secondary Board Examinations.',
      'Built early programming fundamentals through Computer Science coursework.',
    ],
    chips: ['Mathematics', 'Physics', 'Chemistry', 'Computer Science'],
  },
];

// ── card helpers ──
const Ico = ({ d, children }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    {d ? <path d={d} /> : children}
  </svg>
);
const ICONS = {
  box: <Ico><path d="M21 8 12 3 3 8v8l9 5 9-5z" /><path d="m3 8 9 5 9-5M12 13v8" /></Ico>,
  rocket: <Ico><path d="M5 15c-1.5 1.3-2 5-2 5s3.7-.5 5-2c.7-.8.7-2.1-.1-2.9A2.2 2.2 0 0 0 5 15z" /><path d="M12 15 9 12a22 22 0 0 1 2-4A13 13 0 0 1 22 2c0 2.7-.8 7.5-6 11a22 22 0 0 1-4 2z" /></Ico>,
  shield: <Ico><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" /><rect x="9.5" y="10.5" width="5" height="4" rx="1" /><path d="M10.5 10.5V9a1.5 1.5 0 0 1 3 0v1.5" /></Ico>,
  code: <Ico d="m8 17-5-5 5-5M16 7l5 5-5 5M14 4l-4 16" />,
  chart: <Ico d="M3 3v18h18M7 15l4-4 3 3 5-6" />,
  cpu: <Ico><rect x="6" y="6" width="12" height="12" rx="2" /><path d="M9 2v4M15 2v4M9 18v4M15 18v4M2 9h4M2 15h4M18 9h4M18 15h4" /></Ico>,
  brief: <Ico><rect x="3" y="7" width="18" height="13" rx="2" /><path d="M9 7V5h6v2M3 12h18" /></Ico>,
  cap: <Ico><path d="M2 9 12 4l10 5-10 5z" /><path d="M6 11v5c2 2 10 2 12 0v-5" /></Ico>,
  game: <Ico><rect x="2" y="7" width="20" height="11" rx="5" /><path d="M7 12.5h4M9 10.5v4M15.5 11.5h.01M17.5 13.5h.01" /></Ico>,
  user: <Ico><circle cx="12" cy="8" r="4" /><path d="M4 21c1-4 4.5-6 8-6s7 2 8 6" /></Ico>,
  chrome: <Ico><circle cx="12" cy="12" r="9" /><circle cx="12" cy="12" r="3.5" /><path d="M12 8.5h8.5M8.97 13.75 4.7 6.4M15.03 13.75 10.8 21" /></Ico>,
};
const POINT_ICONS = [ICONS.box, ICONS.rocket, ICONS.shield, ICONS.code, ICONS.chart, ICONS.cpu];
const TYPE_ICON = { work: ICONS.brief, self: ICONS.user, edu: ICONS.cap };

const orgLogo = (item) => {
  if (/oudrin/i.test(item.org)) return <img src="/images/oudrin-round.png" alt="" />;
  if (/chrome/i.test(item.org)) return ICONS.chrome;
  if (/unity/i.test(item.org)) return ICONS.game;
  if (item.type === 'edu') return ICONS.cap;
  return ICONS.brief;
};

// "Founder & Software Architect" -> "Founder &" / "Software Architect" (second part dimmed)
const splitRole = (role) => {
  const amp = role.indexOf(' & ');
  if (amp > 0) return <>{role.slice(0, amp + 2)}<span>{role.slice(amp + 2)}</span></>;
  const w = role.split(' ');
  if (w.length < 3) return role;
  const cut = Math.ceil(w.length / 2);
  return <>{w.slice(0, cut).join(' ')} <span>{w.slice(cut).join(' ')}</span></>;
};

// bold the organisation's name where it appears in the description
const highlightOrg = (desc, org) => {
  const name = org.split(' · ')[0].split(',')[0].trim();
  const i = name.length > 3 ? desc.indexOf(name) : -1;
  if (i < 0) return desc;
  return <>{desc.slice(0, i)}<strong>{name}</strong>{desc.slice(i + name.length)}</>;
};

const TYPE_BADGE = {
  work: { label: 'Work', color: '#ffffff' },
  self: { label: 'Self', color: '#a855f7' },
  edu: { label: 'Edu', color: '#4da8e8' },
};

export default function Experience() {
  const scrollRef = useRef(null);
  const sectionRef = useRef(null);
  const pinRef = useRef(null);

  // Laptops & desktops: the section pins and scrolling down slides the timeline sideways
  const pinned = usePinnedScroll(sectionRef, pinRef, scrollRef, {
    onMove: (pos, max) => {
      const fill = sectionRef.current?.querySelector('.htl-progress-fill');
      if (fill && max > 0) fill.style.width = `${(pos / max) * 100}%`;
    },
  });
  // phones/tablets keep the swipe carousel with auto-advance
  useAutoScroll(scrollRef, 5000, { enabled: !pinned });

  // Reveal: all cards fade in (staggered) when the timeline scrolls into view.
  // Observing the strip, not each card, so cards parked off to the side still appear.
  useEffect(() => {
    const strip = scrollRef.current;
    if (!strip) return undefined;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        strip.querySelectorAll('.htl-item').forEach(el => el.classList.add('htl-item--visible'));
        observer.disconnect();
      },
      { threshold: 0.1 }
    );
    observer.observe(strip);
    return () => observer.disconnect();
  }, []);

  const scroll = (dir) => {
    // when pinned, the cards follow the page scroll, so move the page instead
    if (pinned) window.scrollBy({ top: dir * 380, behavior: 'smooth' });
    else if (scrollRef.current) scrollRef.current.scrollBy({ left: dir * 380, behavior: 'smooth' });
  };

  return (
    <section id="work" ref={sectionRef}>
      <style>{`
        #work {
          overflow: visible;
          padding-bottom: 60px;
        }

        /* ─── Header ─── */
        .htl-header {
          display: flex;
          align-items: flex-end;
          justify-content: space-between;
          margin-bottom: 48px;
          gap: 24px;
          flex-wrap: wrap;
        }
        .htl-legend {
          display: flex;
          gap: 16px;
          margin-top: 14px;
          flex-wrap: wrap;
        }
        .htl-legend-item {
          display: flex;
          align-items: center;
          gap: 6px;
          font-size: 0.72rem;
          font-weight: 600;
          letter-spacing: 0.07em;
          text-transform: uppercase;
          color: var(--lc);
          opacity: 0.85;
        }
        .htl-legend-dot {
          width: 7px; height: 7px;
          border-radius: 50%;
          background: var(--lc);
        }
        .htl-scroll-btn {
          width: 38px; height: 38px;
          border-radius: 50%;
          border: 1px solid rgba(255, 255, 255,0.3);
          background: rgba(255, 255, 255,0.07);
          color: #ffffff;
          font-size: 1.1rem;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: background 0.2s, border-color 0.2s;
          flex-shrink: 0;
          line-height: 1;
        }
        .htl-scroll-btn:hover {
          background: rgba(255, 255, 255,0.18);
          border-color: rgba(255, 255, 255,0.6);
        }

        /* ─── Scroll track ─── */
        .htl-scroll {
          display: flex;
          gap: 0;
          overflow-x: auto;
          overflow-y: visible;
          -webkit-overflow-scrolling: touch;
          padding: 16px 24px 40px;
          scrollbar-width: none;
        }
        .htl-scroll::-webkit-scrollbar { display: none; }

        /* ─── Card item — starts hidden, revealed by JS ─── */
        .htl-item {
          flex: 0 0 340px;
          display: flex;
          flex-direction: column;
          align-items: center;
          position: relative;
          padding: 0 12px;
          /* initial hidden state */
          opacity: 0;
          transform: translateY(36px) scale(0.97);
          transition:
            opacity 0.6s cubic-bezier(0.22, 1, 0.36, 1),
            transform 0.6s cubic-bezier(0.22, 1, 0.36, 1);
        }
        /* staggered delays */
        .htl-item:nth-child(1) { transition-delay: 0ms; }
        .htl-item:nth-child(2) { transition-delay: 90ms; }
        .htl-item:nth-child(3) { transition-delay: 180ms; }
        .htl-item:nth-child(4) { transition-delay: 270ms; }
        .htl-item:nth-child(5) { transition-delay: 360ms; }
        .htl-item:nth-child(6) { transition-delay: 450ms; }

        /* revealed state */
        .htl-item--visible {
          opacity: 1;
          transform: translateY(0) scale(1);
        }

        /* connector line between nodes */
        .htl-item:not(:last-child)::after {
          content: '';
          position: absolute;
          top: 9px;
          left: calc(50% + 11px);
          right: -50%;
          height: 1px;
          background: linear-gradient(to right, rgba(255,255,255,0.12), rgba(255,255,255,0.02));
          z-index: 0;
        }

        /* ─── Node ─── */
        .htl-node {
          position: relative;
          z-index: 1;
          margin-bottom: 20px;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 8px;
        }
        .htl-dot {
          width: 18px; height: 18px;
          border-radius: 50%;
          border: 2px solid var(--dc);
          background: color-mix(in srgb, var(--dc) 20%, transparent);
          box-shadow: 0 0 12px color-mix(in srgb, var(--dc) 60%, transparent);
        }
        .htl-date-pill {
          font-size: 0.65rem;
          font-weight: 700;
          letter-spacing: 0.07em;
          text-transform: uppercase;
          color: var(--dc);
          background: color-mix(in srgb, var(--dc) 12%, transparent);
          border: 1px solid color-mix(in srgb, var(--dc) 30%, transparent);
          padding: 3px 10px;
          border-radius: 20px;
          white-space: nowrap;
        }

        /* ─── Card ─── */
        .htl-card {
          width: 100%;
          min-height: 430px;
          flex: 1;
          border: 1px solid color-mix(in srgb, var(--accent) 26%, rgba(255,255,255,0.08));
          border-radius: 18px;
          padding: 20px;
          background: linear-gradient(155deg, rgba(255, 255, 255, 0.055) 0%, rgba(40, 40, 45, 0.22) 100%);
          backdrop-filter: blur(4px);
          box-shadow: 0 16px 38px rgba(0, 0, 0, 0.28), inset 0 1px 0 rgba(255, 255, 255, 0.1);
          display: flex;
          flex-direction: column;
          gap: 10px;
          position: relative;
          overflow: hidden;
          box-shadow: 0 4px 24px rgba(0,0,0,0.35);
          transition: border-color 0.25s, background 0.25s, box-shadow 0.25s;
        }
        .htl-card:hover {
          border-color: color-mix(in srgb, var(--accent) 50%, transparent);
          background: rgba(255,255,255,0.045);
          box-shadow:
            0 6px 32px rgba(0,0,0,0.45),
            0 0 20px color-mix(in srgb, var(--accent) 15%, transparent);
        }
        .htl-card::before {
          content: '';
          position: absolute;
          top: 0; left: 0; right: 0;
          height: 2px;
          background: linear-gradient(90deg, transparent, var(--accent), transparent);
          opacity: 0.65;
        }

        .htl-card-top {
          display: flex;
          align-items: flex-start;
          justify-content: space-between;
          gap: 8px;
          margin-bottom: 4px;
        }
        .htl-role {
          font-size: 0.95rem;
          font-weight: 700;
          color: #ffffff;
          line-height: 1.3;
        }
        .htl-org {
          font-size: 0.72rem;
          color: rgba(255,255,255,0.42);
          margin-top: 3px;
          line-height: 1.4;
        }
        .htl-type-badge {
          font-size: 0.62rem;
          font-weight: 700;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          padding: 4px 10px;
          border-radius: 6px;
          background: rgba(255, 255, 255, 0.06) !important;
          border: 1px solid color-mix(in srgb, currentColor 55%, transparent) !important;
          white-space: nowrap;
          flex-shrink: 0;
        }
        .htl-desc {
          font-size: 0.78rem;
          color: rgba(255,255,255,0.52);
          line-height: 1.6;
        }
        .htl-bullets {
          list-style: none;
          padding: 0; margin: 0;
          display: flex;
          flex-direction: column;
          gap: 5px;
        }
        .htl-bullets li {
          font-size: 0.74rem;
          color: rgba(255,255,255,0.48);
          line-height: 1.55;
          padding-left: 14px;
          position: relative;
        }
        .htl-bullets li::before {
          content: '→';
          position: absolute;
          left: 0;
          color: var(--accent);
          opacity: 0.7;
          font-size: 0.65rem;
          top: 1px;
        }
        .htl-chips {
          display: flex;
          flex-wrap: wrap;
          gap: 5px;
          margin-top: auto;
          padding-top: 8px;
        }
        .htl-chip {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          font-size: 0.65rem;
          font-weight: 600;
          letter-spacing: 0.06em;
          text-transform: uppercase;
          padding: 2px 6px 2px 0;
          border: none;
          background: transparent;
          color: #cbd5e1;
        }
        .htl-chip::before {
          content: '';
          width: 6px;
          height: 6px;
          border-radius: 50%;
          background: var(--accent, #ffffff);
          box-shadow: 0 0 8px color-mix(in srgb, var(--accent, #ffffff) 65%, transparent);
          flex-shrink: 0;
        }

        /* ─── Progress bar ─── */
        .htl-progress-wrap {
          display: flex;
          align-items: center;
          gap: 12px;
          margin-top: 4px;
          padding: 0 24px;
        }
        .htl-progress-track {
          flex: 1;
          height: 2px;
          background: rgba(255,255,255,0.07);
          border-radius: 2px;
          overflow: hidden;
        }
        .htl-progress-fill {
          height: 100%;
          background: linear-gradient(90deg, rgba(255,255,255,0.55), #ffffff);
          border-radius: 2px;
          transition: width 0.1s ease;
          width: 0%;
        }
        .htl-hint {
          font-size: 0.62rem;
          color: rgba(255,255,255,0.2);
          letter-spacing: 0.06em;
          white-space: nowrap;
        }

        @media (max-width: 1100px) {
          .htl-item { flex: 0 0 290px; }
          .htl-card { min-height: 300px; }
        }
      `}</style>

      <div className="htl-pin" ref={pinRef}>
      <div className="sec-label">04 — Professional Path</div>

      <div className="htl-header">
        <div>
          <h2 className="sec-h" style={{ marginBottom: 0 }}>Professional <em>Path</em></h2>
          <p className="wintro-desc" style={{ marginTop: 10, marginBottom: 0 }}>
            From hardware labs to AI pipelines — a journey through electronics, machine learning, and game development.
          </p>
          <div className="htl-legend">
            {Object.entries(TYPE_BADGE).map(([k, v]) => (
              <span key={k} className="htl-legend-item" style={{ '--lc': v.color }}>
                <span className="htl-legend-dot" /> {v.label}
              </span>
            ))}
          </div>
        </div>
        <div style={{ display: 'flex', gap: 10 }}>
          <button className="htl-scroll-btn" onClick={() => scroll(-1)} aria-label="Previous">‹</button>
          <button className="htl-scroll-btn" onClick={() => scroll(1)} aria-label="Next">›</button>
        </div>
      </div>

      <div
        className="htl-scroll"
        ref={scrollRef}
        onScroll={(e) => {
          const t = e.currentTarget;
          const maxScroll = t.scrollWidth - t.clientWidth;
          if (maxScroll <= 0) return;
          const pct = (t.scrollLeft / maxScroll) * 100;
          const fill = sectionRef.current?.querySelector('.htl-progress-fill');
          if (fill) fill.style.width = pct + '%';
        }}
      >
        <div className="htl-track">
        {TIMELINE.map((item, i) => {
          const badge = TYPE_BADGE[item.type];
          return (
            <div className="htl-item" key={i}>
              <div className={`htl-node${item.date === 'Current' ? ' is-now' : ''}`}>
                <div className="htl-dot" style={{ '--dc': item.accent }} />
                <div className="htl-date-pill" style={{ '--dc': item.accent }}>
                  {item.date === 'Current' ? 'Now' : item.date}
                </div>
              </div>
              <div className="htl-card xc" style={{ '--accent': item.accent }}>
                <span className="xc-curve xc-curve-tl" aria-hidden="true" />
                <span className="xc-curve xc-curve-br" aria-hidden="true" />

                <div className="xc-head">
                  <div className="xc-logo">{orgLogo(item)}</div>
                  <div className="xc-head-text">
                    <h3 className="xc-role">{splitRole(item.role)}</h3>
                    <div className="xc-org">{item.org.split(' · ').join('  •  ')}</div>
                  </div>
                  <span className="xc-badge">{TYPE_ICON[item.type]}{badge.label}</span>
                </div>

                <div className="xc-rule"><i /></div>

                <p className="xc-desc">{highlightOrg(item.desc, item.org)}</p>

                {item.bullets.length > 0 && (
                  <ul className="xc-points">
                    {item.bullets.map((b, bi) => {
                      const k = b.indexOf(':');
                      return (
                        <li key={b}>
                          <span className="xc-point-ico">{POINT_ICONS[bi % POINT_ICONS.length]}</span>
                          <span className="xc-point-text">
                            {k > 0 && k < 60
                              ? <><strong>{b.slice(0, k + 1)}</strong> {b.slice(k + 1).trim()}</>
                              : b}
                          </span>
                        </li>
                      );
                    })}
                  </ul>
                )}

                {item.chips.length > 0 && (
                  <div className="xc-chips">
                    {item.chips.map(c => {
                      const logo = tagLogo(c);
                      return (
                        <span className="cc-tag xc-icon-tag" key={c} title={c}>
                          {logo ? <img src={logo} alt="" /> : <i />}
                          <em>{c}</em>
                        </span>
                      );
                    })}
                  </div>
                )}
              </div>
            </div>
          );
        })}
        </div>
      </div>

      <div className="htl-progress-wrap">
        <div className="htl-progress-track">
          <div className="htl-progress-fill" />
        </div>
        <span className="htl-hint">{pinned ? 'keep scrolling to follow the timeline' : 'drag or use arrows to explore'}</span>
      </div>
      </div>
    </section>
  );
}