import { useRef, useState, useEffect } from 'react';
import useAutoScroll from '../hooks/useAutoScroll';
import usePinnedScroll from '../hooks/usePinnedScroll';
import { createPortal } from 'react-dom';
import { Target, Bot, Crown, Trophy, Rocket, BarChart3 } from 'lucide-react';

/* ══════════════════════════════════════════
   SCROLL-REVEAL HOOK
   Watches every element matching `selector`
   inside the returned ref, adds --visible
   once it enters viewport. Fires once only.
══════════════════════════════════════════ */
function useScrollReveal(selector) {
  const ref = useRef(null);
  useEffect(() => {
    const root = ref.current;
    if (!root) return;
    const els = root.querySelectorAll(selector);
    if (!els.length) return;

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add('sr--vis');
            io.unobserve(e.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: '0px 0px -24px 0px' }
    );

    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [selector]);
  return ref;
}

/* ══════════════════════════════════════════
   GLOBAL REVEAL CSS (injected once)
══════════════════════════════════════════ */
const REVEAL_CSS = `
  .sr-item {
    opacity: 0;
    transform: translateY(30px) scale(0.97);
    transition:
      opacity  0.6s cubic-bezier(0.22, 1, 0.36, 1),
      transform 0.6s cubic-bezier(0.22, 1, 0.36, 1);
  }
  .sr-item.sr--vis {
    opacity: 1;
    transform: translateY(0) scale(1);
  }
  /* delay helpers */
  .sr-d0 { transition-delay: 0ms;   }
  .sr-d1 { transition-delay: 100ms; }
  .sr-d2 { transition-delay: 200ms; }
  .sr-d3 { transition-delay: 300ms; }
  .sr-d4 { transition-delay: 400ms; }
  .sr-d5 { transition-delay: 500ms; }
  .sr-d6 { transition-delay: 600ms; }
  .sr-d7 { transition-delay: 700ms; }

  /* ── cert tile shadow fix ── */
  .cert-scroll-wrap {
    overflow: visible !important;
    padding-bottom: 24px;
  }
  .cert-scroll {
    overflow-x: auto !important;
    overflow-y: hidden !important;
    padding-bottom: 24px !important;
    -webkit-overflow-scrolling: touch;
    scroll-snap-type: x mandatory;
    scroll-behavior: smooth;
  }
  .cert-track {
    overflow: visible !important;
  }
`;

/* ══════════════════════════════════════════
   CERTS DATA
══════════════════════════════════════════ */
const CERTS = [
  {
    image: '/images/cert-prevoyance-internship.jpg',
    topBadge: 'FEATURED CREDENTIAL',
    title: 'AI/ML Internship Completed!',
    program: 'Prevoyance IT Solutions Pvt. Ltd.',
    issuer: 'Prevoyance IT Solutions Pvt. Ltd.',
    date: '1 Jan 2026 – 1 Jun 2026',
    dateShort: 'Jun 2026',
    desc: 'Awarded for outstanding performance and dedication in completing the 6-month AI/ML internship at Prevoyance IT Solutions Pvt. Ltd.',
    highlights: [
      'Worked on real-world AI/ML projects and solutions',
      'Explored LLMs, Machine Learning models and AI applications',
      'Gained hands-on experience in model training, evaluation and deployment',
      'Strengthened problem-solving, research and teamwork skills',
    ],
    accent: '#ffffff',
    accentRgb: '255,255,255',
    tags: ['AI/ML', 'LLMS', 'MACHINE LEARNING', 'PREVOYANCE IT'],
    badge: 'INTERNSHIP',
    verifyUrl: null,
  },
  {
    image: '/images/cert-ai-beginners.jpg',
    topBadge: 'VERIFIED CERTIFICATION',
    title: 'Artificial Intelligence Beginners Guide',
    program: 'SkillUp by Simplilearn',
    issuer: 'Simplilearn',
    date: '24 Feb 2026',
    dateShort: 'Feb 2026',
    desc: 'Completed the Artificial Intelligence Beginners Guide on Simplilearn SkillUp covering core AI concepts.',
    highlights: [
      'Mastered foundational AI & Machine Learning concepts',
      'Explored neural networks, computer vision, and real-world AI use cases',
      'Earned verified completion certificate (Code: 9886142)',
    ],
    accent: '#f97316',
    accentRgb: '249,115,22',
    tags: ['ARTIFICIAL INTELLIGENCE', 'SIMPLILEARN', 'BEGINNERS'],
    badge: 'CERTIFIED',
    verifyUrl: null,
  },
  {
    image: '/images/cert-claude-101.jpg',
    topBadge: 'VERIFIED CERTIFICATION',
    title: 'Claude 101',
    program: 'Anthropic',
    issuer: 'Anthropic',
    date: '2026',
    dateShort: '2026',
    desc: 'Completed Claude 101 by Anthropic covering fundamentals of working with Claude AI & prompt engineering.',
    highlights: [
      'Completed official Anthropic prompt engineering & Claude API fundamentals',
      'Learned structured prompting, system messages, and XML formatting',
      'Applied responsible AI safety guidelines and LLM workflow patterns',
    ],
    accent: '#d97706',
    accentRgb: '217,119,6',
    tags: ['CLAUDE', 'ANTHROPIC', 'PROMPT ENG.'],
    badge: 'CERTIFIED',
    verifyUrl: null,
  },
  {
    image: '/images/cert-aws-ml.png',
    topBadge: 'VERIFIED CERTIFICATION',
    title: 'Getting Started with AWS Machine Learning',
    program: 'AWS Training · Coursera',
    issuer: 'Amazon Web Services · Coursera',
    date: '25 Mar 2026',
    dateShort: 'Mar 2026',
    desc: 'Authorized by Amazon Web Services and offered through Coursera — covering cloud-based AI workflows.',
    highlights: [
      'Authorized course by AWS covering cloud machine learning services',
      'Hands-on experience with Amazon SageMaker, Rekognition & Comprehend',
      'Built end-to-end cloud ML pipelines and automated data workflows',
    ],
    accent: '#f59e0b',
    accentRgb: '245,158,11',
    tags: ['AWS', 'MACHINE LEARNING', 'CLOUD AI'],
    badge: 'CERTIFIED',
    verifyUrl: 'https://coursera.org/verify/E7TD3VGWVBZW',
  },
  {
    image: '/images/cert-genai-beginners.jpg',
    topBadge: 'VERIFIED CERTIFICATION',
    title: 'Generative AI for Beginners',
    program: 'SkillUp by Simplilearn',
    issuer: 'Simplilearn',
    date: '18 Apr 2026',
    dateShort: 'Apr 2026',
    desc: 'Explored Large Language Models (LLMs), image generation, and practical GenAI applications.',
    highlights: [
      'Hands-on training in Large Language Models (LLMs) and Prompt Engineering',
      'Understood diffusion models, GANs, and generative AI architecture',
      'Earned verified completion certificate (Code: 10122834)',
    ],
    accent: '#8b5cf6',
    accentRgb: '139,92,246',
    tags: ['GENERATIVE AI', 'LLMS', 'SIMPLILEARN'],
    badge: 'CERTIFIED',
    verifyUrl: null,
  },
  {
    image: '/images/cert-ml-python.jpg',
    topBadge: 'VERIFIED CERTIFICATION',
    title: 'Machine Learning Using Python',
    program: 'SkillUp by Simplilearn',
    issuer: 'Simplilearn',
    date: '21 Apr 2026',
    dateShort: 'Apr 2026',
    desc: 'Covered supervised and unsupervised learning algorithms, model building, and ML pipelines in Python.',
    highlights: [
      'Built end-to-end ML pipelines using Scikit-Learn, Pandas, and NumPy',
      'Model evaluation, feature scaling, hyperparameter tuning & cross-validation',
      'Earned verified completion certificate (Code: 10134812)',
    ],
    accent: '#10b981',
    accentRgb: '16,185,129',
    tags: ['MACHINE LEARNING', 'PYTHON', 'SIMPLILEARN'],
    badge: 'CERTIFIED',
    verifyUrl: null,
  },
  {
    image: '/images/cert-ai-aware.png',
    topBadge: 'VERIFIED CERTIFICATION',
    title: 'AI Aware',
    program: 'AI For All',
    issuer: 'Intel · Digital India · CBSE',
    date: '12 Feb 2026',
    dateShort: 'Feb 2026',
    desc: 'Completed the AI Aware stage of the AI For All program — foundational AI concepts.',
    highlights: [
      'Foundational certification by Intel and Digital India',
      'Understanding of AI impact, computer vision, and data science concepts',
    ],
    accent: '#0071c5',
    accentRgb: '0,113,197',
    tags: ['ARTIFICIAL INTELLIGENCE', 'INTEL', 'DIGITAL INDIA'],
    badge: 'CERTIFIED',
    verifyUrl: null,
  },
  {
    image: '/images/cert-ai-appreciate.png',
    topBadge: 'VERIFIED CERTIFICATION',
    title: 'AI Appreciate',
    program: 'AI For All',
    issuer: 'Intel · Digital India · CBSE',
    date: '12 Feb 2026',
    dateShort: 'Feb 2026',
    desc: 'Completed the AI Appreciate stage — deeper appreciation of AI capabilities & ethical implications.',
    highlights: [
      'Advanced appreciation stage of Intel AI For All program',
      'Explored AI ethics, privacy-first AI development, and societal impact',
    ],
    accent: '#00aaff',
    accentRgb: '0,170,255',
    tags: ['AI ETHICS', 'INTEL', 'APPLIED AI'],
    badge: 'CERTIFIED',
    verifyUrl: null,
  },
  {
    image: '/images/cert-python-iit.jpg',
    topBadge: 'ACADEMIC CREDENTIAL',
    title: 'Python 3.4.3 Training',
    program: 'Spoken Tutorial · IIT Bombay',
    issuer: 'IIT Bombay · YCCE',
    date: '21 June 2023',
    dateShort: 'Jun 2023',
    desc: 'Passed online exam conducted remotely from IIT Bombay. Credits: 4 | Score: 65%.',
    highlights: [
      'Passed remote online exam conducted directly by IIT Bombay',
      'Earned 4 academic credits in core Python programming & data structures',
    ],
    accent: '#ffd43b',
    accentRgb: '255,212,59',
    tags: ['PYTHON', 'IIT BOMBAY', 'PROGRAMMING'],
    badge: 'CERTIFIED',
    verifyUrl: null,
  },
  {
    image: '/images/cert-cpp-dsa.jpg',
    topBadge: 'VERIFIED CERTIFICATION',
    title: 'Data Structures & Algorithms in C++',
    program: 'Great Learning Academy',
    issuer: 'Great Learning Academy',
    date: 'March 2024',
    dateShort: 'Mar 2024',
    desc: 'Covers core DSA concepts, problem-solving techniques, and algorithmic thinking.',
    highlights: [
      'Algorithmic problem-solving and time/space complexity analysis',
      'Arrays, Linked Lists, Trees, Graphs, Sorting & Searching algorithms',
    ],
    accent: '#a855f7',
    accentRgb: '168,85,247',
    tags: ['C++', 'DSA', 'ALGORITHMS'],
    badge: 'CERTIFIED',
    verifyUrl: 'https://verify.mygreatlearning.com/TFINJJEO',
  },
  {
    image: null,
    topBadge: 'COURSE COMPLETION',
    title: 'Complete C# Unity 2D Game Dev',
    program: 'Udemy Course',
    issuer: 'Udemy · GameDev.tv Team',
    date: '2024',
    dateShort: '2024',
    desc: 'Mastered 2D game mechanics and C# scripting in Unity 6, including physics, enemy AI, and tilemaps.',
    highlights: [
      'Mastered 2D physics, tilemaps, and character controller scripting',
      'Built AI state machines, pathfinding, and animation controllers in Unity',
    ],
    accent: '#a855f7',
    accentRgb: '168,85,247',
    tags: ['UNITY', 'C#', '2D GAMES'],
    badge: 'COMPLETED',
    verifyUrl: null,
  },
  {
    image: null,
    topBadge: 'COURSE COMPLETION',
    title: 'Complete C# Unity 3D Game Dev',
    program: 'Udemy Course',
    issuer: 'Udemy · GameDev.tv Team',
    date: '2024',
    dateShort: '2024',
    desc: 'Advanced 3D creation in Unity 6 — lighting, physics, particle systems, and advanced C# patterns.',
    highlights: [
      'Advanced 3D environment creation, lighting, and particle systems',
      'Implemented C# design patterns, object pooling, and game state managers',
    ],
    accent: '#5be05b',
    accentRgb: '91,224,91',
    tags: ['UNITY 6', 'C#', '3D GAMES'],
    badge: 'COMPLETED',
    verifyUrl: null,
  },
  {
    image: '/images/cert-aeromodel.jpg',
    topBadge: 'WORKSHOP',
    title: 'Glider Making Workshop',
    program: 'Avion · YCCE',
    issuer: 'Yeshwantrao Chavan College of Engineering',
    date: '2024',
    dateShort: '2024',
    desc: 'Hands-on glider making workshop by Avion (Aeromodelling Club) in collaboration with Aerovision.',
    highlights: [
      'Hands-on aerodynamics, wing design, and center of gravity calculations',
      'Fabricated and balanced micro-glider models for competitive flight testing',
    ],
    accent: '#06b6d4',
    accentRgb: '6,182,212',
    tags: ['AEROMODELLING', 'MECHANICAL', 'WORKSHOP'],
    badge: 'PARTICIPATED',
    verifyUrl: null,
  },
  {
    image: '/images/cert-drawing.jpg',
    topBadge: 'COMPETITION',
    title: 'Drawing Competition — Kalasparsh',
    program: 'KALASPARSH Art Club',
    issuer: 'Yeshwantrao Chavan College of Engineering',
    date: '2024',
    dateShort: '2024',
    desc: 'Participated in the Kalasparsh Drawing Competition, showcasing creative imagination and artistry.',
    highlights: [
      'Showcased creative imagination, visual design, and artistic execution',
    ],
    accent: '#ec4899',
    accentRgb: '236,72,153',
    tags: ['ART', 'DRAWING', 'CREATIVE'],
    badge: 'PARTICIPATED',
    verifyUrl: null,
  },
];

/* ══════════════════════════════════════════
   ACHIEVEMENTS DATA
══════════════════════════════════════════ */
const ChromeLogo = ({ size = 22 }) => (
  <svg className="keep-color" width={size} height={size} viewBox="0 0 48 48">
    <circle cx="24" cy="24" r="24" fill="#DB4437" />
    <path d="M24 24 L44 24 A20 20 0 0 1 12 42 Z" fill="#0F9D58" />
    <path d="M24 24 L12 42 A20 20 0 0 1 4 16 Z" fill="#F4B400" />
    <circle cx="24" cy="24" r="10" fill="#4285F4" stroke="#fff" strokeWidth="2" />
  </svg>
);

const ACHIEVEMENTS = [
  {
    icon: <BarChart3 size={22} color="#4da8e8" strokeWidth={1.9} />,
    title: 'Kaggle Dataset & Code Expert',
    loc: (
      <span style={{ display: 'inline-block', textAlign: 'left', lineHeight: '1.4', verticalAlign: 'middle' }}>
        Datasets: 263 / 12,666 <br />
        Code: 2,336 / 61,392
      </span>
    ),
    date: '2026',
    sub: 'Kaggle: Dataset Expert (Rank 263/12,666, Peak 217 • 3/4 Silver to Master) • Code Expert (Rank 2,336/61,392, Peak 2,271).',
    accent: '#4da8e8',
    accentRgb: '77,168,232',
    badge: 'Kaggle',
    tags: ['Data Science', 'datasets', 'AI']
  },
 {
  icon: <ChromeLogo size={22} />,
  title: 'Chrome Extension Developer',
  loc: '7,230+ Combined Installs',
  date: '2026',
  sub: 'Designed, built, and launched 5 browser extensions on the Chrome Web Store (BalanceTab, TimeMark, Growth Tracker, VaultCraft, and GameValue) using Manifest V3, reaching 7,230+ combined installs.',
  accent: '#10b981',
  accentRgb: '16,185,129',
  badge: 'Extensions',
  tags: ['Manifest V3', 'Chrome API', 'Publishing', 'Product Development']
},
  {
    icon: <Rocket size={22} color="#38bdf8" strokeWidth={1.9} />,
    title: 'Founder — Oudrin Studio',
    loc: '5 Disciplines · 8 Products',
    date: '2026',
    sub: 'Founded an independent software studio building zero-bloat, local-first Chrome extensions, 60 FPS HTML5 Canvas games, offline-first Android apps, websites, and dual-engine AI tools.',
    accent: '#38bdf8',
    accentRgb: '56,189,248',
    badge: 'Founder',
    tags: ['Leadership', 'Product Strategy', 'Studio', 'Local-First']
  },
  {
    icon: <Target size={22} color="#ffffff" strokeWidth={1.9} />,
    title: 'Vice President — Sponsorship',
    loc: 'College Technical Fest (ICON)',
    date: '2025',
    sub: 'Coordinated with sponsors and corporate partners to secure funding and support for the technical fest. Led team coordination and managed relationships throughout the event.',
    accent: '#ffffff',
    accentRgb: '255,255,255',
    badge: 'Leadership',
    tags: ['Sponsorship', 'Management', 'Leadership']
  },
  {
    icon: <Bot size={22} color="#e05b9a" strokeWidth={1.9} />,
    title: 'Event Manager — RoboRace',
    loc: 'College Technical Fest (ICON)',
    date: '2024',
    sub: 'Managed and executed RoboRace, a flagship robotics competition at ICON. Handled end-to-end event logistics, participant coordination, judging criteria, and on-ground operations.',
    accent: '#e05b9a',
    accentRgb: '224,91,154',
    badge: 'Event Management',
    tags: ['Robotics', 'Event Management', 'Operations']
  },
  {
    icon: <Crown size={22} color="#ec4899" strokeWidth={1.9} />,
    title: 'Nagpur District Chess Qualifier',
    loc: 'Nagpur District Level',
    date: '2017',
    sub: 'District-level chess victory demonstrating advanced strategy and analytical problem-solving skills.',
    accent: '#ec4899',
    accentRgb: '236,72,153',
    badge: 'Chess',
    tags: ['Logic', 'Excellence']
  },
  {
    icon: <Trophy size={22} color="#a855f7" strokeWidth={1.9} />,
    title: 'Inter-School Chess Champion',
    loc: 'Nagpur',
    date: '2016',
    sub: 'Championship victory in inter-school chess competition, showcasing strategic thinking and competitive excellence.',
    accent: '#a855f7',
    accentRgb: '168,85,247',
    badge: 'Chess',
    tags: ['Strategy', 'Competition']
  },
];

/* ══════════════════════════════════════════
   CERT MODAL
══════════════════════════════════════════ */
const ACRONYMS = /^(AWS|AI|ML|DL|NLP|LLM|LLMS|API|APIS|IOT|CNN|GCP|SQL|UI|UX|IBM|AR|VR|3D|2D)$/i;
const niceTag = (t) => t.split(/(\s+|-|\/)/).map(w => ACRONYMS.test(w) ? w.toUpperCase().replace('LLMS', 'LLMs').replace('APIS', 'APIs').replace('IOT', 'IoT') : w.charAt(0).toUpperCase() + w.slice(1).toLowerCase()).join('');

function CertModal({ cert, onClose }) {
  useEffect(() => {
    document.body.style.overflow = 'hidden';
    document.body.classList.add('modal-open');
    const handleKey = (e) => { if (e.key === 'Escape') onClose(); };
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = '';
      document.body.classList.remove('modal-open');
      window.removeEventListener('keydown', handleKey);
    };
  }, [onClose]);

  if (!cert) return null;

  return createPortal(
    <div className="cm2-overlay" onClick={onClose}>
      <div className="cm2" onClick={e => e.stopPropagation()} role="dialog" aria-label={cert.title}>
        <button className="cm2-close" onClick={onClose} aria-label="Close">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M6 6l12 12M18 6 6 18" /></svg>
        </button>

        <div className="cm2-shot">
          {cert.image
            ? <a href={cert.image} target="_blank" rel="noreferrer"><img src={cert.image} alt={cert.title} /></a>
            : <div className="cm2-shot-empty"><span>{cert.program}</span><b>{cert.title}</b></div>}
        </div>

        <div className="cm2-info">
          <div className="cm2-eyebrow">{cert.program}</div>
          <h3 className="cm2-title">{cert.title}</h3>
          <div className="cm2-issuer">{cert.issuer}</div>

          <div className="cm2-meta">
            <span className="cm2-date">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="5" width="18" height="16" rx="2" /><path d="M16 3v4M8 3v4M3 10h18" /></svg>
              {cert.date}
            </span>
            <span className="cm2-badge">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="m5 12 5 5L20 7" /></svg>
              {cert.badge}
            </span>
          </div>

          <p className="cm2-desc">{cert.desc}</p>

          {cert.highlights && cert.highlights.length > 0 && (
            <ul className="cm2-points">
              {cert.highlights.map(h => <li key={h}>{h}</li>)}
            </ul>
          )}

          <div className="cm2-tags">
            {cert.tags.map(t => {
              const logo = tagLogo(t);
              return (
                <span key={t} className="cm2-tag">
                  {logo && <img src={logo} alt="" />}
                  {niceTag(t)}
                </span>
              );
            })}
          </div>

          {cert.verifyUrl && (
            <a href={cert.verifyUrl} target="_blank" rel="noreferrer" className="cm2-verify">
              Verify Certificate
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M7 17 17 7M8 7h9v9" /></svg>
            </a>
          )}
        </div>
      </div>
    </div>,
    document.body
  );
}

/* ── logos for publication tags (white, to match the monochrome pills) ── */
const SI_W = n => `https://cdn.simpleicons.org/${n}/ffffff`;
const GLYPH = d => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='white' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'>${d}</svg>`)}`;
const TAG_GLYPHS = {
  cpu: GLYPH("<rect x='6' y='6' width='12' height='12' rx='2'/><path d='M9 2v4M15 2v4M9 18v4M15 18v4M2 9h4M2 15h4M18 9h4M18 15h4'/>"),
  eye: GLYPH("<path d='M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z'/><circle cx='12' cy='12' r='3'/>"),
  hand: GLYPH("<path d='M18 11V6a2 2 0 0 0-4 0M14 10V4a2 2 0 0 0-4 0v2M10 10.5V6a2 2 0 0 0-4 0v8a8 8 0 0 0 16 0v-3a2 2 0 0 0-4 0'/>"),
  shield: GLYPH("<path d='M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z'/>"),
  spark: GLYPH("<path d='M12 3l2 5.5L19.5 10 14 12l-2 5.5L10 12 4.5 10 10 8.5z'/>"),
  layers: GLYPH("<path d='M12 2 2 7l10 5 10-5z'/><path d='m2 17 10 5 10-5M2 12l10 5 10-5'/>"),
  brush: GLYPH("<path d='M18 2l4 4-11 11-4-4z'/><path d='M7 13c-3 0-4 3-4 6 3 0 6-1 6-4'/>"),
  game: GLYPH("<rect x='2' y='7' width='20' height='11' rx='5'/><path d='M7 12.5h4M9 10.5v4'/>"),
  tag: GLYPH("<path d='M20.6 13.4 13.4 20.6a2 2 0 0 1-2.8 0L3 13V3h10l7.6 7.6a2 2 0 0 1 0 2.8z'/><circle cx='7.5' cy='7.5' r='1.5'/>"),
  bolt: GLYPH("<path d='M13 2 3 14h9l-1 8 10-12h-9z'/>"),
  timer: GLYPH("<circle cx='12' cy='13' r='8'/><path d='M12 9v4l2 2M9 2h6'/>"),
  plug: GLYPH("<path d='M9 2v6M15 2v6M6 8h12v4a6 6 0 0 1-12 0zM12 18v4'/>"),
  cloud: GLYPH("<path d='M17.5 19a4.5 4.5 0 1 0-1-8.9A6 6 0 0 0 5 12a4 4 0 0 0 .5 7z'/>"),
  code: GLYPH("<path d='m8 17-5-5 5-5M16 7l5 5-5 5'/>"),
};
const TAG_LOGOS = [
  [/^html\/css$/i, SI_W('html5')], [/^express\.js$/i, SI_W('express')], [/^chrome apis$/i, SI_W('googlechrome')],
  [/^rest apis$/i, GLYPH("<path d='M9 2v6M15 2v6M6 8h12v4a6 6 0 0 1-12 0zM12 18v4'/>")],
  [/^ai\/ml$|^ml$|^dl$|deep learning|^llm$|real-world ai|ai solutions|ai integration/i, GLYPH("<path d='M12 3l2 5.5L19.5 10 14 12l-2 5.5L10 12 4.5 10 10 8.5z'/>")],
  [/software development/i, GLYPH("<path d='m8 17-5-5 5-5M16 7l5 5-5 5'/>")],
  [/problem solving/i, GLYPH("<path d='M9 18h6M10 22h4M15 14c.2-1 .7-1.7 1.5-2.5A4.7 4.7 0 0 0 18 8 6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.8.8 1.3 1.5 1.5 2.5'/>")],
  [/product design|game design/i, GLYPH("<path d='M12 19l7-7 3 3-7 7zM18 13l-1.5-7.5L2 2l3.5 14.5L13 18z'/><circle cx='11' cy='11' r='2'/>")],
  [/vlsi|digital electronics|embedded|^plc$/i, GLYPH("<rect x='6' y='6' width='12' height='12' rx='2'/><path d='M9 2v4M15 2v4M9 18v4M15 18v4M2 9h4M2 15h4M18 9h4M18 15h4'/>")],
  [/^iot$|sensors/i, GLYPH("<path d='M5 12.5a10 10 0 0 1 14 0M8.5 16a5 5 0 0 1 7 0M2 9a15 15 0 0 1 20 0'/><circle cx='12' cy='19.5' r='1' fill='white'/>")],
  [/automation/i, GLYPH("<circle cx='12' cy='12' r='3'/><path d='M12 2v3M12 19v3M4.2 4.2l2.1 2.1M17.7 17.7l2.1 2.1M2 12h3M19 12h3M4.2 19.8l2.1-2.1M17.7 6.3l2.1-2.1'/>")],
  [/mathematics/i, GLYPH("<path d='M5 7h6M8 4v6M14 7h5M5 17l5-5M10 17l-5-5M14 15h5M14 19h5'/>")],
  [/physics/i, GLYPH("<circle cx='12' cy='12' r='1.5' fill='white'/><ellipse cx='12' cy='12' rx='10' ry='4'/><ellipse cx='12' cy='12' rx='10' ry='4' transform='rotate(60 12 12)'/><ellipse cx='12' cy='12' rx='10' ry='4' transform='rotate(120 12 12)'/>")],
  [/chemistry/i, GLYPH("<path d='M9 3h6M10 3v6l-5 9a2 2 0 0 0 1.7 3h10.6a2 2 0 0 0 1.7-3l-5-9V3'/>")],
  [/computer science/i, GLYPH("<rect x='4' y='5' width='16' height='11' rx='1.5'/><path d='M2 19h20'/>")],
  [/^chrome api$/i, SI_W('googlechrome')],
  [/publishing/i, GLYPH("<path d='M12 3v12M7 8l5-5 5 5M4 21h16'/>")],
  [/product dev/i, GLYPH("<path d='M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.8-3.8a6 6 0 0 1-7.9 7.9l-6.9 6.9a2.1 2.1 0 0 1-3-3l6.9-6.9a6 6 0 0 1 7.9-7.9z'/>")],
  [/product strategy|^strategy$/i, GLYPH("<path d='M12 2 2 7l10 5 10-5z'/><path d='m2 17 10 5 10-5M2 12l10 5 10-5'/>")],
  [/leadership/i, GLYPH("<path d='m2 8 4 10h12l4-10-6 4-4-6-4 6z'/>")],
  [/sponsorship/i, GLYPH("<path d='M11 15h2a2 2 0 1 0 0-4h-3c-.6 0-1.1.2-1.4.6L3 17'/><path d='m7 21 1.6-1.4c.3-.4.8-.6 1.4-.6h4c1.1 0 2.1-.4 2.8-1.2l4.6-4.4a2 2 0 0 0-2.8-2.8l-4.2 3.9'/><path d='m2 16 6 6'/>")],
  [/management|operations/i, GLYPH("<rect x='3' y='4' width='18' height='17' rx='2'/><path d='M8 2v4M16 2v4M3 10h18M8 15l2 2 4-4'/>")],
  [/robotics/i, GLYPH("<rect x='4' y='8' width='16' height='12' rx='2'/><path d='M12 4v4M9 13h.01M15 13h.01M9 17h6'/>")],
  [/competition|excellence/i, GLYPH("<path d='M8 21h8M12 17v4M7 4h10v5a5 5 0 0 1-10 0z'/><path d='M17 5h3a3 3 0 0 1-3 4M7 5H4a3 3 0 0 0 3 4'/>")],
  [/logic/i, GLYPH("<path d='M9 3h6M10 3v6l-5 9a2 2 0 0 0 1.7 3h10.6a2 2 0 0 0 1.7-3l-5-9V3'/>")],
  [/data science|datasets/i, GLYPH("<ellipse cx='12' cy='5' rx='8' ry='3'/><path d='M4 5v14c0 1.7 3.6 3 8 3s8-1.3 8-3V5M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3'/>")],
  [/studio/i, GLYPH("<path d='M3 21h18M5 21V9l7-5 7 5v12M9 21v-6h6v6'/>")],
  [/local-first/i, GLYPH("<rect x='4' y='4' width='16' height='12' rx='2'/><path d='M8 20h8M12 16v4'/>")],
  [/^claude$/i, SI_W('claude')], [/^anthropic$/i, SI_W('anthropic')], [/^python$/i, SI_W('python')],
  [/^unity/i, SI_W('unity')], [/^c\+\+$/i, SI_W('cplusplus')], [/^intel$/i, SI_W('intel')],
  [/^aws$|cloud ai/i, GLYPH("<path d='M17.5 19a4.5 4.5 0 1 0-1-8.9A6 6 0 0 0 5 12a4 4 0 0 0 .5 7z'/>")],
  [/prompt/i, GLYPH("<path d='m8 17-5-5 5-5M16 7l5 5-5 5M14 4l-4 16'/>")],
  [/^c#$|programming|dsa|algorithm/i, GLYPH("<path d='m8 17-5-5 5-5M16 7l5 5-5 5'/>")],
  [/games/i, GLYPH("<rect x='2' y='7' width='20' height='11' rx='5'/><path d='M7 12.5h4M9 10.5v4'/>")],
  [/llm|generative|artificial intelligence|applied ai|ai\/ml|ai ethics/i, GLYPH("<path d='M12 3l2 5.5L19.5 10 14 12l-2 5.5L10 12 4.5 10 10 8.5z'/>")],
  [/art|drawing|creative/i, GLYPH("<path d='M18 2l4 4-11 11-4-4z'/><path d='M7 13c-3 0-4 3-4 6 3 0 6-1 6-4'/>")],
  [/iit|simplilearn|beginners|workshop|digital india|prevoyance/i, GLYPH("<path d='M2 9 12 4l10 5-10 5z'/><path d='M6 11v5c2 2 10 2 12 0v-5'/>")],
  [/aero|mechanical/i, GLYPH("<path d='M2 16l20-8-8 12-2-5z'/>")],
  [/^react/i, SI_W('react')], [/^lucide/i, SI_W('lucide')], [/node/i, SI_W('nodedotjs')],
  [/vercel/i, SI_W('vercel')], [/^ieee$/i, SI_W('ieee')], [/javascript|pure js/i, SI_W('javascript')],
  [/^express/i, SI_W('express')], [/next\.?js/i, SI_W('nextdotjs')], [/tailwind/i, SI_W('tailwindcss')],
  [/framer/i, SI_W('framer')], [/^render$/i, SI_W('render')], [/steam/i, SI_W('steam')],
  [/manifest|extension|chrome|storage api|content script|declarativenet/i, SI_W('googlechrome')],
  [/machine learning/i, TAG_GLYPHS.cpu], [/computer vision/i, TAG_GLYPHS.eye], [/sign language/i, TAG_GLYPHS.hand],
  [/cyber/i, TAG_GLYPHS.shield], [/\bai\b|groq/i, TAG_GLYPHS.spark], [/full stack|web platform/i, TAG_GLYPHS.layers],
  [/canvas games/i, TAG_GLYPHS.game], [/canvas|svg|spline/i, TAG_GLYPHS.brush], [/price/i, TAG_GLYPHS.tag],
  [/performance/i, TAG_GLYPHS.bolt], [/pomodoro/i, TAG_GLYPHS.timer], [/meteo/i, TAG_GLYPHS.cloud],
  [/api/i, TAG_GLYPHS.plug], [/observer/i, TAG_GLYPHS.code],
];
export const tagLogo = (name) => (TAG_LOGOS.find(([re]) => re.test(name)) || [])[1];

// status badges + meta-row emojis -> white line icons
const MORE = {
  globe: GLYPH("<circle cx='12' cy='12' r='9'/><path d='M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18'/>"),
  mic: GLYPH("<rect x='9' y='3' width='6' height='11' rx='3'/><path d='M5 11a7 7 0 0 0 14 0M12 18v3M8 21h8'/>"),
  live: GLYPH("<circle cx='12' cy='12' r='2' fill='white'/><path d='M8.5 15.5a5 5 0 0 1 0-7M15.5 8.5a5 5 0 0 1 0 7M5.6 18.4a9 9 0 0 1 0-12.8M18.4 5.6a9 9 0 0 1 0 12.8'/>"),
  rocket: GLYPH("<path d='M5 15c-1.5 1.3-2 5-2 5s3.7-.5 5-2c.7-.8.7-2.1-.1-2.9A2.2 2.2 0 0 0 5 15z'/><path d='M12 15 9 12a22 22 0 0 1 2-4A13 13 0 0 1 22 2c0 2.7-.8 7.5-6 11a22 22 0 0 1-4 2z'/>"),
  brief: GLYPH("<rect x='3' y='7' width='18' height='13' rx='2'/><path d='M9 7V5h6v2M3 12h18'/>"),
  building: GLYPH("<path d='M3 21h18M5 21V9l7-5 7 5v12M9 21v-6h6v6'/>"),
  puzzle: GLYPH("<path d='M10 3h4v3a2 2 0 1 0 4 0h3v5h-3a2 2 0 1 0 0 4h3v6h-6v-3a2 2 0 1 0-4 0v3H5v-6h3a2 2 0 1 0 0-4H5V6h5z'/>"),
  grid: GLYPH("<rect x='3' y='3' width='7' height='7' rx='1.5'/><rect x='14' y='3' width='7' height='7' rx='1.5'/><rect x='3' y='14' width='7' height='7' rx='1.5'/><rect x='14' y='14' width='7' height='7' rx='1.5'/>"),
  pin: GLYPH("<path d='M12 21s7-6.2 7-12a7 7 0 0 0-14 0c0 5.8 7 12 7 12z'/><circle cx='12' cy='9' r='2.5'/>"),
  cal: GLYPH("<rect x='3' y='5' width='18' height='16' rx='2'/><path d='M3 10h18M8 3v4M16 3v4'/>"),
  star: GLYPH("<path d='m12 3 2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z'/>"),
  user: GLYPH("<circle cx='12' cy='8' r='4'/><path d='M4 21c1-4 4.5-6 8-6s7 2 8 6'/>"),
  laptop: GLYPH("<rect x='4' y='5' width='16' height='11' rx='1.5'/><path d='M2 19h20'/>"),
  down: GLYPH("<path d='M3 7l7 7 4-4 7 7M21 12v5h-5'/>"),
  dl: GLYPH("<path d='M12 3v12M7 10l5 5 5-5M4 21h16'/>"),
  box: GLYPH("<path d='M21 8 12 3 3 8v8l9 5 9-5z'/><path d='m3 8 9 5 9-5M12 13v8'/>"),
};
const BADGE_ICONS = [
  [/^ieee$/i, SI_W('ieee')], [/conference/i, MORE.globe], [/presented/i, MORE.mic], [/live/i, MORE.live],
  [/launch|startup/i, MORE.rocket], [/freelance/i, MORE.brief], [/full stack/i, TAG_GLYPHS.layers],
  [/studio|enterprise/i, MORE.building], [/disciplines/i, MORE.grid], [/^v\d/i, TAG_GLYPHS.tag],
  [/.*/, MORE.puzzle],   // extension / product names
];
const META_ICONS = [
  ['\u26A1', TAG_GLYPHS.bolt], ['\u2B50', MORE.star], ['\u{1F30D}', MORE.globe], ['\u{1F310}', MORE.globe],
  ['\u{1F3DB}', MORE.building], ['\u{1F464}', MORE.user], ['\u{1F4BB}', MORE.laptop], ['\u{1F4C5}', MORE.cal],
  ['\u{1F4C9}', MORE.down], ['\u{1F4CD}', MORE.pin], ['\u{1F4E5}', MORE.dl], ['\u{1F4E6}', MORE.box],
];
const EMOJI_RE = /^[\p{Extended_Pictographic}\p{Regional_Indicator}\uFE0F\u200D]+\s*/u;
const makeIcon = (src, cls) => {
  const img = document.createElement('img');
  img.src = src; img.alt = ''; img.className = cls;
  return img;
};

/* ══════════════════════════════════════════
   PUBLICATIONS
══════════════════════════════════════════ */
export function Publications() {
  const sectionRef = useScrollReveal('.sr-item');
  const scrollRef = useRef(null);
  const progressRef = useRef(null);
  const [canScroll, setCanScroll] = useState({ left: false, right: true });
  const pinRef = useRef(null);
  // laptops & desktops: section pins and scrolling down slides the cards sideways
  const pinned = usePinnedScroll(sectionRef, pinRef, scrollRef, {
    snap: true,
    onMove: (pos, max) => {
      if (progressRef.current && max > 0) progressRef.current.style.width = `${(pos / max) * 100}%`;
      setCanScroll({ left: pos > 10, right: pos < max - 10 });
    },
  });
  useAutoScroll(scrollRef, 5000, { enabled: !pinned });

  // two-tone titles: dim the last few words (plain-text titles only); logos in the tags
  useEffect(() => {
    const root = sectionRef.current;
    if (!root) return;
    root.querySelectorAll('.pub-tag').forEach(tag => {
      if (tag.dataset.logo) return;
      const src = tagLogo(tag.textContent.trim());
      if (!src) return;
      const img = document.createElement('img');
      img.src = src;
      img.alt = '';
      img.className = 'pub-tag-logo';
      img.onerror = () => { img.remove(); tag.classList.remove('has-logo'); };
      tag.prepend(img);
      tag.classList.add('has-logo');
      tag.dataset.logo = '1';
    });
    // status badges: icon instead of dot (and strip any emoji from the label)
    root.querySelectorAll('.pub-badge').forEach(badge => {
      if (badge.dataset.icon) return;
      const t = badge.firstChild;
      if (t && t.nodeType === 3) t.textContent = t.textContent.replace(EMOJI_RE, '');
      const src = (BADGE_ICONS.find(([re]) => re.test(badge.textContent.trim())) || [])[1];
      badge.prepend(makeIcon(src, 'pub-badge-ico'));
      badge.classList.add('has-ico');
      badge.dataset.icon = '1';
    });
    // meta row: replace the leading emoji with a matching line icon
    root.querySelectorAll('.pub-meta > span').forEach(span => {
      if (span.dataset.icon) return;
      const t = span.firstChild;
      if (!t || t.nodeType !== 3) return;
      const m = t.textContent.match(EMOJI_RE);
      if (!m) return;
      const hit = META_ICONS.find(([e]) => m[0].startsWith(e));
      t.textContent = t.textContent.slice(m[0].length);
      span.prepend(makeIcon(hit ? hit[1] : MORE.globe, 'pub-meta-ico'));
      span.dataset.icon = '1';
    });
    root.querySelectorAll('.pub-title').forEach(h => {
      if (h.dataset.split || h.children.length) return;
      const text = h.textContent.trim();
      const words = text.split(/\s+/);
      if (words.length < 3) return;
      const n = Math.min(3, Math.max(1, Math.floor(words.length / 3)));
      h.textContent = words.slice(0, -n).join(' ') + ' ';
      const span = document.createElement('span');
      span.className = 'pub-title-accent';
      span.textContent = words.slice(-n).join(' ');
      h.appendChild(span);
      h.dataset.split = '1';
    });
  }, [sectionRef]);

  const scroll = (dir) => {
    if (!scrollRef.current) return;
    const { clientWidth } = scrollRef.current;
    if (pinned) { window.scrollBy({ top: dir * clientWidth * 0.8, behavior: 'smooth' }); return; }
    scrollRef.current.scrollBy({ left: dir * (clientWidth + 80), behavior: 'smooth' });
  };

  const onScroll = (e) => {
    const t = e.currentTarget;
    const { scrollLeft, scrollWidth, clientWidth } = t;
    const max = scrollWidth - clientWidth;
    setCanScroll({
      left: scrollLeft > 10,
      right: scrollLeft < max - 10
    });
    if (max > 0 && progressRef.current) {
      const pct = (scrollLeft / max) * 100;
      progressRef.current.style.width = pct + '%';
    }
  };

  return (
    <section id="publications" ref={sectionRef}>
      <div className="xs-pin" ref={pinRef}>
      <style>{REVEAL_CSS}</style>
      <div className="sec-label sr-item sr-d0">05 — Research &amp; Publications</div>
      <div className="cert-header-row">
        <div>
          <h2 className="sec-h sr-item sr-d1" style={{ marginBottom: 6 }}>Published <em>Work</em></h2>
          <div className="cert-scroll-hint sr-item sr-d2" style={{ marginTop: 8 }}>
            <span>Showing 9 published works — 7,230+ total installs · 58 active users across 5 extensions</span>
          </div>
          <div className="cert-scroll-hint sr-item sr-d2">
            <span>scroll or drag to explore</span>
            <span className="cert-arrow-anim">→</span>
          </div>
        </div>
        <div className="cert-nav-btns sr-item sr-d2">
          <button className="cert-nav-btn" onClick={() => scroll(-1)} disabled={!canScroll.left}>‹</button>
          <button className="cert-nav-btn" onClick={() => scroll(1)} disabled={!canScroll.right}>›</button>
        </div>
      </div>
      <div className="pub-scroll-wrap" style={{ marginTop: 24 }}>
        <div className="pub-scroll" ref={scrollRef} onScroll={onScroll}>
          <div className="pub-track">
            {/* IEEE Publication */}
            <div className="pub-card sr-item sr-d2">
              <div className="pub-card-left">
                <div className="pub-img-frame">
                  <img src="/images/cert-ieee-icetems.jpeg" alt="IEEE Certificate" className="pub-cert-img" />
                </div>
                <a
                  href="https://ieeexplore.ieee.org/document/11469377"
                  target="_blank"
                  rel="noreferrer"
                  className="pub-link"
                >
                  View IEEE Paper ↗
                </a>
              </div>
              <div className="pub-card-right">
                <div className="pub-badge-row">
                  <span className="pub-badge ieee">IEEE</span>
                  <span className="pub-badge conf">International Conference</span>
                  <span className="pub-badge presented">Presented</span>
                </div>
                <h3 className="pub-title">Sign Language Translator using Machine Learning Algorithms on RGB Color Space</h3>
                <div className="pub-conf">3rd International Conference on Emerging Trends in Engineering and Medical Sciences <strong>(ICETEMS 2026)</strong></div>
                <div className="pub-meta">
                  <span>📅 6–7 March 2026</span>
                  <span>📍 YCCE, Nagpur, India</span>
                  <span>🏛️ IEEE Maharashtra Section</span>
                </div>
                <p className="pub-desc">Researched and presented a real-time sign language recognition system leveraging machine learning algorithms on RGB color space data.</p>
                <div className="pub-tags">
                  {['Machine Learning', 'Computer Vision', 'Sign Language', 'IEEE'].map(t => (
                    <span key={t} className="pub-tag">{t}</span>
                  ))}
                </div>
              </div>
            </div>

            {/* ConvoSec AI Official Website */}
            <div className="pub-card sr-item sr-d3">
              <div className="pub-card-left">
                <div className="pub-img-frame">
                  <img
                    src="/images/convosecai.png"
                    alt="ConvoSec AI Website"
                    className="pub-cert-img"
                  />
                </div>
                <a
                  href="https://www.convosecai.com"
                  target="_blank"
                  rel="noreferrer"
                  className="pub-link"
                >
                  Visit Website ↗
                </a>
              </div>

              <div className="pub-card-right">
                <div className="pub-badge-row">
                  <span className="pub-badge presented" style={{ background: '#0ea5e922', border: '1px solid #0ea5e966', color: '#38bdf8' }}>FULL STACK</span>
                  <span className="pub-badge live">Live Website</span>
                  <span className="pub-badge startup">Startup + Education</span>
                </div>

                <h3 className="pub-title">
                  ConvoSec AI — Official Company Platform
                </h3>

                <div className="pub-conf">
                  End-to-end AI & Cybersecurity ecosystem designed for{" "}
                  <strong>ConvoSec AI</strong>
                </div>

                <div className="pub-meta">
                  <span>🌐 www.convosecai.com</span>
                  <span>📍 Nagpur, India</span>
                  <span>⚡ React • Node.js • JWT Security</span>
                </div>

                <p className="pub-desc">
                  Designed and developed the full-stack infrastructure for ConvoSec AI, a multi-faceted firm focusing on AI+Cybersecurity project delivery and professional education. The platform features a high-fidelity learning management system, project showcases, and a secure authenticated backend—leading to a direct full-time engineering offer.
                </p>

                <div className="pub-tags">
                  {[
                    "React",
                    "Node.js",
                    "Cybersecurity",
                    "AI Platform",
                    "Full Stack",
                    "Vercel"
                  ].map((t) => (
                    <span key={t} className="pub-tag">
                      {t}
                    </span>
                  ))}

                </div>
              </div>
            </div>

            {/* Perfionix AI Enterprise Website */}
            <div className="pub-card sr-item sr-d4">
              <div className="pub-card-left">
                <div className="pub-img-frame">
                  <img
                    src="/images/perfionixai.png"
                    alt="Perfionix AI Website"
                    className="pub-cert-img"
                  />
                </div>
                <a
                  href="https://www.perfionixai.com"
                  target="_blank"
                  rel="noreferrer"
                  className="pub-link"
                >
                  Visit Website ↗
                </a>
              </div>

              <div className="pub-card-right">
                <div className="pub-badge-row">
                  <span className="pub-badge presented" style={{ background: '#0ea5e922', border: '1px solid #0ea5e966', color: '#38bdf8' }}>FREELANCE</span>
                  <span className="pub-badge live">Live Website</span>
                  <span className="pub-badge conf" style={{ background: '#a855f722', border: '1px solid #a855f766', color: '#c084fc' }}>ENTERPRISE</span>
                </div>

                <h3 className="pub-title">
                  Perfionix AI — Enterprise Website
                </h3>

                <div className="pub-conf">
                  AI Consulting & Product Showcase Frontend for{" "}
                  <strong>Perfionix AI Pvt. Ltd.</strong>
                </div>

                <div className="pub-meta">
                  <span>🌐 www.perfionixai.com</span>
                  <span>📍 Nagpur, India</span>
                  <span>⚡ Next.js 14 • Framer Motion • Spline 3D</span>
                </div>

                <p className="pub-desc">
                  Premium public-facing website designed and developed from scratch for Perfionix AI Pvt. Ltd. Features a Cyber-Ops dark aesthetic with a Spline 3D hero, Framer Motion animations, and complete product showcase sections for four flagship AI products. Delivered with a 92+ Lighthouse performance score.
                </p>

                <div className="pub-tags">
                  {[
                    "Next.js 14",
                    "React 18",
                    "Tailwind CSS",
                    "Framer Motion",
                    "Spline 3D",
                    "Lucide React"
                  ].map((t) => (
                    <span key={t} className="pub-tag">
                      {t}
                    </span>
                  ))}

                </div>
              </div>
            </div>

            {/* Oudrin Studio Official Platform */}
            <div className="pub-card sr-item sr-d4">
              <div className="pub-card-left">
                <div className="pub-img-frame">
                  <img
                    src="/images/proj-rg-studio.png"
                    alt="Oudrin Studio Platform"
                    className="pub-cert-img"
                  />
                </div>
                <a
                  href="https://oudrin-studio.vercel.app/"
                  target="_blank"
                  rel="noreferrer"
                  className="pub-link"
                >
                  Visit Studio ↗
                </a>
              </div>

              <div className="pub-card-right">
                <div className="pub-badge-row">
                  <span className="pub-badge presented" style={{ background: '#0ea5e922', border: '1px solid #0ea5e966', color: '#38bdf8' }}>STUDIO</span>
                  <span className="pub-badge live">Live Website</span>
                  <span className="pub-badge conf" style={{ background: '#a855f722', border: '1px solid #a855f766', color: '#c084fc' }}>5 DISCIPLINES</span>
                </div>

                <h3 className="pub-title">
                  Oudrin Studio — Consumer Apps, Extensions &amp; AI Tools
                </h3>

                <div className="pub-conf">
                  Independent Creative Studio —{" "}
                  <strong>Extensions, Games, Mobile Apps, Web &amp; AI</strong>
                </div>

                <div className="pub-meta">
                  <span>🌐 oudrin-studio.vercel.app</span>
                  <span>📍 Nagpur, India</span>
                  <span>⚡ 5 Disciplines · 8 Products</span>
                </div>

                <p className="pub-desc">
                  Official platform for Oudrin Studio (formerly RG Studio), founded by Rudra Gupta to build useful, local-first, zero-bloat digital tools. Showcases 8 shipped products across Chrome extensions, 60 FPS HTML5 Canvas games, offline-first Android apps, high-velocity websites, and dual-engine AI tools.
                </p>

                <div className="pub-tags">
                  {[
                    "React",
                    "Web Platform",
                    "Extensions",
                    "Canvas Games",
                    "Local-First AI",
                    "Vercel"
                  ].map((t) => (
                    <span key={t} className="pub-tag">
                      {t}
                    </span>
                  ))}

                </div>
              </div>
            </div>

            {/* BalanceTab Extension */}
            <div className="pub-card sr-item sr-d3">
              <div className="pub-card-left">
                <div className="pub-img-frame">
                  <img src="/images/proj-balancetab.png" alt="BalanceTab Extension" className="pub-cert-img" />
                </div>
                <a
                  href="https://chromewebstore.google.com/detail/balancetab-%E2%80%94-gamer-+-offi/nglnanlbnedkffjgncmokibcliabkpki"
                  target="_blank"
                  rel="noreferrer"
                  className="pub-link"
                >
                  View Extension ↗
                </a>
              </div>
              <div className="pub-card-right">
                <div className="pub-badge-row">
                  <span className="pub-badge presented" style={{ background: '#3b82f622', border: '1px solid #3b82f666', color: '#60a5fa' }}>BalanceTab</span>
                  <span className="pub-badge conf" style={{ background: '#0ea5e922', border: '1px solid #0ea5e966', color: '#38bdf8' }}>EXTENSION</span>
                  <span className="pub-badge conf" style={{ background: '#a855f722', border: '1px solid #a855f766', color: '#c084fc' }}>v2.11.1</span>
                  <span className="pub-badge presented" style={{ background: '#10b98122', border: '1px solid #10b98166', color: '#34d399' }}>🚀 LAUNCHED</span>
                </div>
                <h3 className="pub-title">Gamer + Productivity Dashboard — BalanceTab</h3>
                <div className="pub-conf"> Chrome &amp; Edge New Tab Replacement </div>
                <div className="pub-meta">                
                <span>📅 25 March 2026</span>
                <span>📦 Chrome Web Store (v2.11.1)</span>
                <span>👤 51 Users</span>
                <span>📥 1,580 Installs</span>
                <span>⭐ 5.0/5 Rating</span>
                <span>🇷🇴 49% Romania · 🇺🇸 37% USA</span>
                <span>💻 ChromeOS 30% · Windows 13%</span>
                </div>
                <p className="pub-desc">
                  Fuses gamer aesthetics with a productivity dashboard. Features an Orbitron-font dashboard, 7 HTML5 Canvas mini-games, real-time weather, an AI quick-launch dock, and zero-cloud local storage.
                </p>
                <div className="pub-tags">
                  {['Manifest V3', 'Canvas API', 'Open-Meteo API', 'Pure JS', 'Performance'].map(t => (
                    <span key={t} className="pub-tag">{t}</span>
                  ))}
                </div>
              </div>
            </div>

            {/* TimeMark Extension */}
            <div className="pub-card sr-item sr-d4">
              <div className="pub-card-left">
                <div className="pub-img-frame">
                  <img src="/images/proj-yt-bookmark.png" alt="TimeMark Extension" className="pub-cert-img" />
                </div>
                <a
                  href="https://chromewebstore.google.com/detail/timemark-%E2%80%94-video-timestam/kdpmjbeocligojphcnadcjobbpbkkbea"
                  target="_blank"
                  rel="noreferrer"
                  className="pub-link"
                >
                  View Extension ↗
                </a>
              </div>
              <div className="pub-card-right">
                <div className="pub-badge-row">
                  <span className="pub-badge presented" style={{ background: '#e91e6322', border: '1px solid #e91e6366', color: '#f06292' }}>TimeMark</span>
                  <span className="pub-badge conf" style={{ background: '#0ea5e922', border: '1px solid #0ea5e966', color: '#38bdf8' }}>EXTENSION</span>
                  <span className="pub-badge conf" style={{ background: '#a855f722', border: '1px solid #a855f766', color: '#c084fc' }}>v2.0.1</span>
                  <span className="pub-badge presented" style={{ background: '#10b98122', border: '1px solid #10b98166', color: '#34d399' }}>🚀 LAUNCHED</span>
                </div>
                <h3 className="pub-title">YouTube Timestamp Bookmarks — TimeMark</h3>
                <div className="pub-conf"> Native Browser Integration &amp; Utility </div>
                <div className="pub-meta">               
                <span>📅 24 March 2026</span>
                <span>📦 Chrome Web Store (v2.0.1)</span>
                <span>👤 27 Users</span>
                <span>📥 1,540 Installs</span>
                <span>⭐ 5.0/5 Rating</span>
                <span>📉 2.5% Uninstall Rate</span>
                <span>🇷🇴 52% Romania · 🇺🇸 40% USA</span>
                </div>
                <p className="pub-desc">
                  Lets users bookmark exact timestamps in any YouTube video with a native in-player button. Features high-precision seeking, green flash feedback, and a dynamic popup panel with real-time playback updates.
                </p>
                <div className="pub-tags">
                  {['Manifest V3', 'JavaScript', 'MutationObserver', 'Content Scripts', 'Storage API'].map(t => (
                    <span key={t} className="pub-tag">{t}</span>
                  ))}
                </div>
              </div>
            </div>

            {/* Growth Tracker Extension */}
            <div className="pub-card sr-item sr-d5">
              <div className="pub-card-left">
                <div className="pub-img-frame">
                  <img src="/images/proj-growth-tracker.png" alt="Growth Tracker Extension" className="pub-cert-img" />
                </div>
                <a
                  href="https://chromewebstore.google.com/detail/growth-tracker-productivi/npdkgjbiebohlhaielkmojlaailppjoo?hl=en-US&utm_source=ext_sidebar"
                  target="_blank"
                  rel="noreferrer"
                  className="pub-link"
                >
                  View Extension ↗
                </a>
              </div>
              <div className="pub-card-right">
                <div className="pub-badge-row">
                  <span className="pub-badge presented" style={{ background: '#14532d22', border: '1px solid #14532d66', color: '#4ade80' }}>Growth Tracker</span>
                  <span className="pub-badge conf" style={{ background: '#0ea5e922', border: '1px solid #0ea5e966', color: '#38bdf8' }}>EXTENSION</span>
                  <span className="pub-badge conf" style={{ background: '#a855f722', border: '1px solid #a855f766', color: '#c084fc' }}>v2.8.0</span>
                  <span className="pub-badge presented" style={{ background: '#10b98122', border: '1px solid #10b98166', color: '#34d399' }}>🚀 LAUNCHED</span>
                </div>
                <h3 className="pub-title">Productivity Tree — Growth Tracker</h3>
                <div className="pub-conf"> Chrome New Tab · Behavioral Productivity Tracker </div>
                <div className="pub-meta">                 
                <span>📅 10 April 2026</span>
                <span>📦 Chrome Web Store (v2.8.0)</span>
                <span>👤 16 Users</span>
                <span>📥 ~1,500 Installs</span>
                <span>🇷🇴 55% Romania · 🇺🇸 39% USA</span>
                <span>💻 ChromeOS 31% · Windows 6%</span>
                </div>
                <p className="pub-desc">
                  Tracks real browsing behavior all day and grows a live SVG tree based on actual productivity — not a manually started timer. Features Pomodoro mode, declarativeNetRequest site blocking, YouTube smart detection, weekly stats, and a full task manager. Zero data collection, 100% local.
                </p>
                <div className="pub-tags">
                  {['declarativeNetRequest', 'SVG Animation', 'Chrome Storage API', 'Pomodoro', 'Pure JS'].map(t => (
                    <span key={t} className="pub-tag">{t}</span>
                  ))}
                </div>
              </div>
            </div>

            {/* VaultCraft Extension */}
            <div className="pub-card sr-item sr-d3">
              <div className="pub-card-left">
                <div className="pub-img-frame">
                  <img src="/images/proj-vaultcraft.png?v=2" alt="VaultCraft Extension" className="pub-cert-img" />
                </div>
                <a
                  href="https://chromewebstore.google.com/detail/vaultcraft-smart-inventor/aeadbbachelnncoamakagcidapdenglb"
                  target="_blank"
                  rel="noreferrer"
                  className="pub-link"
                >
                  View Extension ↗
                </a>
              </div>
              <div className="pub-card-right">
                <div className="pub-badge-row">
                  <span className="pub-badge presented" style={{ background: '#0B254522', border: '1px solid #0B254566', color: '#60a5fa' }}>VaultCraft</span>
                  <span className="pub-badge conf" style={{ background: '#0ea5e922', border: '1px solid #0ea5e966', color: '#38bdf8' }}>EXTENSION</span>
                  <span className="pub-badge conf" style={{ background: '#2E7D3222', border: '1px solid #2E7D3266', color: '#4ade80' }}>v1.2.1</span>
                  <span className="pub-badge presented" style={{ background: '#10b98122', border: '1px solid #10b98166', color: '#34d399' }}>🚀 LAUNCHED</span>
                </div>
                <h3 className="pub-title">Smart Inventory Manager — VaultCraft</h3>
                <div className="pub-conf">Chrome Web Store · Local-First Inventory &amp; Price Tracker</div>
                <div className="pub-meta">
                <span>📅 August 2026</span>
                <span>📦 Chrome Web Store (v1.2.1)</span>
                <span>👤 5 Users</span>
                <span>📥 1,310 Installs</span>
                <span>⭐ 5.0/5 Rating</span>
                <span>🇷🇴 73% Romania · 🇺🇸 23% USA</span>

                </div>
                <p className="pub-desc">
                  Organise what you own, track prices across stores, and plan monthly purchases — all stored 100% locally with zero accounts, no server, and no data collection. Features a monthly purchase roadmap and background alarm-based auto price sync.
                </p>
                <div className="pub-tags">
                  {['Manifest V3', 'Chrome Storage API', 'chrome.alarms', 'Price Tracking', 'Pure JS'].map(t => (
                    <span key={t} className="pub-tag">{t}</span>
                  ))}
                </div>
              </div>
            </div>

            {/* GameValue Extension */}
            <div className="pub-card sr-item sr-d4">
              <div className="pub-card-left">
                <div className="pub-img-frame">
                  <img src="/images/proj-gamevalue.png?v=2" alt="GameValue Extension" className="pub-cert-img" />
                </div>
                <a
                  href="https://chromewebstore.google.com/detail/gamevalue-%E2%80%94-steam-deal-pr/obfhccegbcmojihajljanhnnpfikkhii"
                  target="_blank"
                  rel="noreferrer"
                  className="pub-link"
                >
                  View Extension ↗
                </a>
              </div>
              <div className="pub-card-right">
                <div className="pub-badge-row">
                  <span className="pub-badge presented" style={{ background: '#FFB00022', border: '1px solid #FFB00066', color: '#fbbf24' }}>GameValue</span>
                  <span className="pub-badge conf" style={{ background: '#0ea5e922', border: '1px solid #0ea5e966', color: '#38bdf8' }}>EXTENSION</span>
                  <span className="pub-badge conf" style={{ background: '#a855f722', border: '1px solid #a855f766', color: '#c084fc' }}>v1.1.1</span>
                  <span className="pub-badge presented" style={{ background: '#10b98122', border: '1px solid #10b98166', color: '#34d399' }}>🚀 LAUNCHED</span>
                </div>
                <h3 className="pub-title">Steam Deal Price Tracker — GameValue</h3>
                <div className="pub-conf">Chrome Web Store · AI-Powered Game Deal Scorer</div>
                <div className="pub-meta">
                  <span>📅 August 2026</span>
                  <span>📦 Chrome Web Store (v1.1.1)</span>
                  <span>👤 6 Users</span>
                  <span>📥 ~1,300 Installs</span>
                  <span>⭐ 5.0/5 Rating</span>
                  <span>⚡ Groq AI · CheapShark API · Steam API</span>
                  <span>🌍 Romania 74% · USA 21%</span>
                </div>
                <p className="pub-desc">
                  Finds Steam deals using real price history and gives a buy-vs-wait score — plus wishlist alerts and AI recommendations via a hosted Express backend on Render. No API keys are stored in the extension.
                </p>
                <div className="pub-tags">
                  {['Manifest V3', 'Groq AI', 'CheapShark API', 'Steam API', 'Express', 'Render'].map(t => (
                    <span key={t} className="pub-tag">{t}</span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginTop: 8, padding: '0 24px' }}>
        <div className="scrollbar-track">
          <div ref={progressRef} className="scrollbar-fill" style={{ width: '0%' }} />
        </div>
        <span style={{ fontSize: '0.62rem', color: 'rgba(255,255,255,0.2)', letterSpacing: '0.06em', whiteSpace: 'nowrap' }}>drag or use arrows to explore</span>
      </div>
      </div>
    </section>
  );
}

/* ══════════════════════════════════════════
   CERTIFICATIONS
══════════════════════════════════════════ */
export function Certifications() {
  const scrollRef = useRef(null);
  const progressRef = useRef(null);
  const sectionRef = useScrollReveal('.sr-item');
  const [selected, setSelected] = useState(null);
  const [canScroll, setCanScroll] = useState({ left: false, right: true });
  const pinRef = useRef(null);
  // laptops & desktops: section pins and scrolling down slides the cards sideways
  const pinned = usePinnedScroll(sectionRef, pinRef, scrollRef, {
    onMove: (pos, max) => {
      if (progressRef.current && max > 0) progressRef.current.style.width = `${(pos / max) * 100}%`;
      setCanScroll({ left: pos > 10, right: pos < max - 10 });
    },
  });
  useAutoScroll(scrollRef, 5000, { enabled: !pinned });

  const scroll = (dir) => {
    if (!scrollRef.current) return;
    const { clientWidth } = scrollRef.current;
    if (pinned) { window.scrollBy({ top: dir * clientWidth * 0.8, behavior: 'smooth' }); return; }
    scrollRef.current.scrollBy({ left: dir * clientWidth * 0.8, behavior: 'smooth' });
  };

  const onScroll = (e) => {
    const t = e.currentTarget;
    const { scrollLeft, scrollWidth, clientWidth } = t;
    const max = scrollWidth - clientWidth;
    setCanScroll({
      left: scrollLeft > 10,
      right: scrollLeft < max - 10
    });
    if (max > 0 && progressRef.current) {
      const pct = (scrollLeft / max) * 100;
      progressRef.current.style.width = pct + '%';
    }
  };

  return (
    <section id="certs" ref={sectionRef}>
      <div className="xs-pin" ref={pinRef}>
      <div className="sec-label sr-item sr-d0">06 — Certifications &amp; Courses</div>
      <div className="cert-header-row">
        <div>
          <h2 className="sec-h sr-item sr-d1" style={{ marginBottom: 6 }}>Continuous <em>Learning</em></h2>
          <div className="cert-scroll-hint sr-item sr-d2" style={{ marginTop: 8 }}>
            <span>{CERTS.length} certifications & course completions</span>
          </div>
          <div className="cert-scroll-hint sr-item sr-d2">
            <span>scroll to explore</span>
            <span className="cert-arrow-anim">→</span>
          </div>
        </div>
        <div className="cert-nav-btns sr-item sr-d2">
          <button className="cert-nav-btn" onClick={() => scroll(-1)} disabled={!canScroll.left}>‹</button>
          <button className="cert-nav-btn" onClick={() => scroll(1)} disabled={!canScroll.right}>›</button>
        </div>
      </div>
      <div className="cert-scroll-wrap">
        <div className="cert-scroll" ref={scrollRef} onScroll={onScroll}>
          <div className="cert-track">
            {CERTS.map((c, i) => (
              <div
                key={c.title}
                className={`cert-tile sr-item sr-d${Math.min(i, 7)}`}
                style={{
                  '--accent': c.badge === 'INTERNSHIP' ? '#ffffff' : '#4da8e8',
                  '--accent-rgb': c.badge === 'INTERNSHIP' ? '255,255,255' : '77,168,232',
                }}
                onClick={() => setSelected(c)}
              >
                <span className="cc-curve cc-curve-tl" aria-hidden="true" />
                <span className="cc-curve cc-curve-br" aria-hidden="true" />

                {/* Certificate preview in a framed tile */}
                <div className="cc-frame">
                  {c.image ? (
                    <img src={c.image} alt={c.title} />
                  ) : (
                    /* no scan available: drawn placeholder certificate keeps the layout consistent */
                    <div className="cc-demo" aria-label={`${c.title} certificate`}>
                      <div className="cc-demo-inner">
                        <span className="cc-demo-kicker">Certificate of {c.badge === 'INTERNSHIP' ? 'Internship' : 'Completion'}</span>
                        <span className="cc-demo-name">Rudra Gupta</span>
                        <span className="cc-demo-line">has successfully completed</span>
                        <span className="cc-demo-course">{c.title}</span>
                        <div className="cc-demo-foot">
                          <span>{c.issuer}</span>
                          <i className="cc-demo-seal" />
                          <span>{c.dateShort || c.date}</span>
                        </div>
                      </div>
                    </div>
                  )}
                </div>

                <div className="cert-tile-content cc-body">
                  <span className="cc-badge"><i />{c.badge}</span>
                  <h3 className="cc-title">{c.title}</h3>
                  <div className="cc-rule"><i /></div>

                  <div className="cc-meta">
                    <span>
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M3 21h18M5 21V10M19 21V10M9 21V10M15 21V10M2 10l10-6 10 6z" /></svg>
                      {c.issuer}
                    </span>
                    <span>
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="5" width="18" height="16" rx="2" /><path d="M3 10h18M8 3v4M16 3v4" /></svg>
                      {c.dateShort || c.date}
                    </span>
                  </div>

                  {c.highlights && c.highlights.length > 0 && (
                    <div className="cc-hl">
                      <div className="cc-hl-label">
                        <svg viewBox="0 0 24 24" fill="currentColor"><path d="m12 3 2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z" /></svg>
                        Key Highlights
                      </div>
                      <ul>
                        {c.highlights.slice(0, 2).map((h, hi) => (
                          <li key={hi}>
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="9" /><path d="m8 12 3 3 5-6" /></svg>
                            <span>{h}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  <div className="cc-tags">
                    {c.tags.slice(0, 3).map(t => {
                      const logo = tagLogo(t);
                      return (
                        <span key={t} className="cc-tag" title={t}>
                          {logo ? <img src={logo} alt="" /> : <i />}
                          <em>{t}</em>
                        </span>
                      );
                    })}
                  </div>

                  <div className="cc-btn">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5" /></svg>
                    <span>Click to View Certificate</span>
                    <b>→</b>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
      <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginTop: 16, padding: '0 24px' }}>
        <div className="scrollbar-track">
          <div ref={progressRef} className="scrollbar-fill" style={{ width: '0%' }} />
        </div>
        <span style={{ fontSize: '0.62rem', color: 'rgba(255,255,255,0.2)', letterSpacing: '0.06em', whiteSpace: 'nowrap' }}>drag or use arrows to explore</span>
      </div>
      </div>
      {selected && <CertModal cert={selected} onClose={() => setSelected(null)} />}
    </section>
  );
}

/* ══════════════════════════════════════════
   ACHIEVEMENTS
══════════════════════════════════════════ */
export function Achievements() {
  const scrollRef = useRef(null);
  const progressRef = useRef(null);
  const sectionRef = useScrollReveal('.sr-item');
  const [canScroll, setCanScroll] = useState({ left: false, right: true });
  const pinRef = useRef(null);
  // laptops & desktops: section pins and scrolling down slides the cards sideways
  const pinned = usePinnedScroll(sectionRef, pinRef, scrollRef, {
    onMove: (pos, max) => {
      if (progressRef.current && max > 0) progressRef.current.style.width = `${(pos / max) * 100}%`;
      setCanScroll({ left: pos > 10, right: pos < max - 10 });
    },
  });
  useAutoScroll(scrollRef, 5000, { enabled: !pinned });

  const scroll = (dir) => {
    if (!scrollRef.current) return;
    const { clientWidth } = scrollRef.current;
    if (pinned) { window.scrollBy({ top: dir * clientWidth * 0.8, behavior: 'smooth' }); return; }
    scrollRef.current.scrollBy({ left: dir * clientWidth * 0.8, behavior: 'smooth' });
  };

  const onScroll = (e) => {
    const t = e.currentTarget;
    const { scrollLeft, scrollWidth, clientWidth } = t;
    const max = scrollWidth - clientWidth;
    setCanScroll({
      left: scrollLeft > 10,
      right: scrollLeft < max - 10
    });
    if (max > 0 && progressRef.current) {
      const pct = (scrollLeft / max) * 100;
      progressRef.current.style.width = pct + '%';
    }
  };

  return (
    <section id="achievements" ref={sectionRef}>
      <div className="xs-pin" ref={pinRef}>
      <div className="sec-label sr-item sr-d0">07 — Leadership &amp; Achievements</div>
      <div className="cert-header-row">
        <div>
          <h2 className="sec-h sr-item sr-d1" style={{ marginBottom: 6 }}>Beyond <em>Code</em></h2>
          <div className="cert-scroll-hint sr-item sr-d2" style={{ marginTop: 8 }}>
            <span>{ACHIEVEMENTS.length} professional milestones & awards</span>
          </div>
          <div className="cert-scroll-hint sr-item sr-d2">
            <span>scroll or drag to explore</span>
            <span className="cert-arrow-anim">→</span>
          </div>
        </div>
        <div className="cert-nav-btns sr-item sr-d2">
          <button className="cert-nav-btn" onClick={() => scroll(-1)} disabled={!canScroll.left}>‹</button>
          <button className="cert-nav-btn" onClick={() => scroll(1)} disabled={!canScroll.right}>›</button>
        </div>
      </div>
      <div className="cert-scroll-wrap" style={{ marginTop: 24 }}>
        <div className="cert-scroll" ref={scrollRef} onScroll={onScroll}>
          <div className="cert-track">
            {ACHIEVEMENTS.map((a, i) => (
              <div
                key={a.title}
                className={`ach-tile sr-item sr-d${Math.min(i, 7)}`}
                style={{ '--accent': a.accent, '--accent-rgb': a.accentRgb }}
              >
                <div className="ach-tile-glow" />
                <div className="ach-tile-top-bar">
                  <div className="ach-tile-icon-wrap">{a.icon}</div>
                  <span className="ach-tile-badge">{a.badge}</span>
                </div>
                <div className="ach-tile-content">
                  <h3 className="ach-tile-title">{a.title}</h3>
                  <div className="ach-tile-meta">
                    <span className="ach-tile-loc">{a.loc}</span>
                    <span className="ach-tile-sep">•</span>
                    <span className="ach-tile-date">{a.date}</span>
                  </div>
                  <div className="ach-tile-desc">{a.sub}</div>
                  <div className="ach-tile-tags">
                    {a.tags.map(t => {
                      const logo = tagLogo(t);
                      return (
                        <span key={t} className="cc-tag ach-icon-tag" title={t}>
                          {logo ? <img src={logo} alt="" /> : <i />}
                          <em>{t}</em>
                        </span>
                      );
                    })}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
      <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginTop: 8, padding: '0 24px' }}>
        <div className="scrollbar-track">
          <div ref={progressRef} className="scrollbar-fill" style={{ width: '0%' }} />
        </div>
        <span style={{ fontSize: '0.62rem', color: 'rgba(255,255,255,0.2)', letterSpacing: '0.06em', whiteSpace: 'nowrap' }}>drag or use arrows to explore</span>
      </div>
      </div>
    </section>
  );
}