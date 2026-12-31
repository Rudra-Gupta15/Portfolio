import { useRef, useState, useEffect } from 'react';
import useAutoScroll from '../hooks/useAutoScroll';
import usePinnedScroll from '../hooks/usePinnedScroll';
import { createPortal } from 'react-dom';
import { Target, Bot, Crown, Trophy } from 'lucide-react';
import OudrinMark from './OudrinMark';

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

// pixel picture + short text for each achievement card
const ACH_ART = {
  'Kaggle Dataset & Code Expert': { pic: 'kaggle', sub: 'Expert in Datasets & Code', text: 'Ranked 263 of 12,666 in Datasets (peak 217) and 2,336 of 61,392 in Code (peak 2,271), with 3 of 4 silvers needed for Master.' },
  'Chrome Extension Developer': { pic: 'extensions', sub: '8,700+ installs', text: 'Designed, built and launched 5 browser extensions on the Chrome Web Store with Manifest V3.' },
  'Founder — Oudrin Studio': { pic: 'founder', sub: '5 disciplines, 8 products', text: 'Independent studio building local-first extensions, web games, Android apps and AI tools.' },
  'Vice President — Sponsorship': { pic: 'sponsor', sub: 'ICON Technical Fest', text: 'Worked with sponsors and corporate partners to secure funding and support for the fest, and led team coordination.' },
  'Event Manager — RoboRace': { pic: 'roborace', sub: 'ICON Technical Fest', text: 'Ran a flagship robotics competition end to end: event logistics, participants, judging criteria and on-ground operations.' },
  'Nagpur District Chess Qualifier': { pic: 'chess', sub: 'Nagpur district level', text: 'Won at district level in chess, demonstrating advanced strategy and strong analytical problem-solving skills.' },
  'Inter-School Chess Champion': { pic: 'champion', sub: 'Nagpur', text: 'Won the inter-school chess championship, showing strategic thinking and competitive excellence throughout.' },
};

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
    icon: <svg className="kaggle-tile" viewBox="0 0 100 100" style={{ stroke: 'none' }}><path d="M30 13H40V46L65 28H79L55 53L79 82H65.5L44.5 64.5L40 68V82H30Z" fill="#1f1f1f" /></svg>,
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
    tags: ['Data Science', 'Datasets', 'AI']
  },
 {
  icon: <ChromeLogo size={22} />,
  title: 'Chrome Extension Developer',
  loc: '8,700+ Combined Installs',
  date: '2026',
  sub: 'Designed, built, and launched 5 browser extensions on the Chrome Web Store (BalanceTab, TimeMark, Growth Tracker, VaultCraft, and GameValue) using Manifest V3, reaching 8,700+ combined installs.',
  accent: '#10b981',
  accentRgb: '16,185,129',
  badge: 'Extensions',
  tags: ['Manifest V3', 'Chrome API', 'Publishing', 'Product Development']
},
  {
    icon: <OudrinMark style={{ stroke: 'none' }} />,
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
  [/vercel/i, SI_W('vercel')], [/^ieee$/i, GLYPH("<path d='M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z'/><path d='M14 3v6h6M8 13h8M8 17h5'/>")], [/javascript|pure js/i, SI_W('javascript')],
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

// one symbol per certificate status
const STATUS_ICONS = {
  CERTIFIED: <><circle cx="12" cy="9" r="6" /><path d="m9.5 9 1.800 1.800 3.200-3.300M8.500 14.200 7 21.500l5-2.700 5 2.700-1.500-7.300" /></>,
  COMPLETED: <path d="m4.500 12.500 5 5 10-11" />,
  INTERNSHIP: <><rect x="3" y="7.500" width="18" height="12.500" rx="2" /><path d="M9 7.500V5.500a1.500 1.500 0 0 1 1.500-1.500h3A1.500 1.500 0 0 1 15 5.500v2M3 13h18" /></>,
  PARTICIPATED: <><circle cx="9" cy="8" r="3.500" /><path d="M2.500 20c.6-4 3-6 6.500-6s5.900 2 6.500 6M16 4.800a3.500 3.500 0 0 1 0 6.400M18.500 14.600c1.700.9 2.700 2.700 3 5.400" /></>,
};

// achievement tags whose default symbol would repeat on the same card
const PX_SYMBOLS = {
  'Data Science': GLYPH("<path d='M4 4v16h16'/><path d='M8 16v-4M12 16V8M16 16v-6'/>"),
  'Manifest V3': GLYPH("<path d='M10 4a2 2 0 1 1 4 0v2h4v4h-2a2 2 0 1 0 0 4h2v4h-4v-2a2 2 0 1 0-4 0v2H6v-4h2a2 2 0 1 0 0-4H6V6h4z'/>"),
  Management: GLYPH("<circle cx='9' cy='8' r='3.5'/><path d='M2.5 20c.6-4 3-6 6.500-6s5.900 2 6.500 6M16 4.800a3.500 3.500 0 0 1 0 6.400M18.500 14.600c1.700.9 2.700 2.700 3 5.400'/>"),
  Operations: GLYPH("<circle cx='12' cy='12' r='3.500'/><path d='M12 2v4M12 18v4M4.900 4.900l2.900 2.900M16.200 16.200l2.900 2.900M2 12h4M18 12h4M4.900 19.100l2.900-2.900M16.200 7.800l2.900-2.900'/>"),
  Logic: GLYPH("<path d='M9 18h6M10 22h4M15 14c.2-1 .7-1.700 1.500-2.500A4.700 4.700 0 0 0 18 8 6 6 0 0 0 6 8c0 1 .2 2.200 1.500 3.500.8.8 1.300 1.500 1.500 2.500'/>"),
  Excellence: GLYPH("<path d='m12 3 2.700 5.600 6.100.8-4.500 4.300 1.100 6.100-5.400-3-5.400 3 1.100-6.100L3.200 9.400l6.100-.8z'/>"),
  Strategy: GLYPH("<circle cx='6' cy='19' r='2.500'/><circle cx='18' cy='5' r='2.500'/><path d='M8.500 19H15a3.500 3.500 0 0 0 0-7H9a3.500 3.500 0 0 1 0-7h6.500'/>"),
};

// issuer name short enough for the card (the popup shows it in full)
const shortIssuer = (n) => n.split(' · ')[0].replace(/ Pvt\.? Ltd\.?$/, '').replace('Yeshwantrao Chavan College of Engineering', 'YCCE Nagpur');

// Icon tile for a tag. Official logos: brand colours on white.
// Tags with no official logo: white symbol on a solid colour (blue / green / terracotta, by position).
const TILE_COLORS = ['#1F62AE', '#1E8767', '#C2573A'];
const KINDS = ['work', 'self', 'edu'];
// achievements: own products green, college fest terracotta, competitions blue
const achKind = (a) => (/extension|founder/i.test(a.badge) ? 'self' : /leadership|event/i.test(a.badge) ? 'edu' : 'work');
// With `tone`: quiet version, symbol in that colour on white.
export function TagTile({ name, i = 0, logo, tone, className = '' }) {
  let src = logo || tagLogo(name);
  const quiet = tone && src && src.startsWith('data:');
  if (quiet) src = src.replace(/'white'/g, `'${encodeURIComponent(tone)}'`);
  const drawn = src && src.startsWith('data:') && !quiet;
  if (src && !drawn && !logo) src = /\/unity\//.test(src) ? src.replace(/ffffff$/, '000000') : src.replace(/\/ffffff$/, '');
  return (
    <span className={`cc-tag ${className}${drawn ? ' cc-solid' : ''}${quiet ? ' cc-soft' : ''}`} style={drawn ? { '--tile': TILE_COLORS[i % 3] } : undefined} title={name}>
      {src ? <img src={src} alt="" /> : <i />}
      <em>{name}</em>
    </span>
  );
}

// status badges + meta-row emojis -> white line icons
const SPEC_ICONS = {
  cal: <><rect x="3.500" y="5" width="17" height="15.500" rx="2" /><path d="M3.500 10h17M8 3v4M16 3v4" /></>,
  tag: <><path d="M3.500 12.500V4.500a1 1 0 0 1 1-1h8l8 8-9 9z" /><circle cx="8" cy="8" r="1.400" /></>,
  star: <path d="m12 3.500 2.600 5.400 5.900.8-4.300 4.100 1.100 5.900-5.300-2.900-5.300 2.900 1.100-5.900-4.300-4.100 5.900-.8z" />,
  user: <><circle cx="12" cy="8" r="4" /><path d="M4.500 20.500c.8-4 3.700-6 7.500-6s6.700 2 7.500 6" /></>,
  globe: <><circle cx="12" cy="12" r="8.500" /><path d="M3.500 12h17M12 3.500c2.500 2.500 3.600 5.300 3.600 8.500s-1.100 6-3.600 8.500c-2.500-2.500-3.600-5.300-3.600-8.500S9.500 6 12 3.500z" /></>,
  pin: <><path d="M12 21s7-6.200 7-11.500a7 7 0 1 0-14 0C5 14.800 12 21 12 21z" /><circle cx="12" cy="9.500" r="2.500" /></>,
  doc: <path d="M14 3H6.500a1.500 1.500 0 0 0-1.500 1.500v15A1.500 1.500 0 0 0 6.500 21h11a1.500 1.500 0 0 0 1.500-1.500V8zM14 3v5h5M8.500 13h7M8.500 17h5" />,
  eye: <><path d="M2.500 12S6 5.500 12 5.500 21.500 12 21.500 12 18 18.500 12 18.500 2.500 12 2.500 12z" /><circle cx="12" cy="12" r="3" /></>,
  layers: <path d="m12 3-9 5 9 5 9-5zM3 12.500l9 5 9-5M3 16.500l9 5 9-5" />,
  shield: <path d="M12 21.500s7.500-3.700 7.500-9.500V5.500L12 3 4.500 5.500V12c0 5.800 7.500 9.500 7.500 9.500zM8.500 12l2.500 2.500 4.500-5" />,
  gauge: <path d="M4 18a9 9 0 1 1 16 0M12 14l4-5M12 14h.01" />,
  bolt: <path d="M13 2.500 4.500 13.500H12l-1 8 8.500-11H12z" />,
  lock: <><rect x="5" y="10.500" width="14" height="10" rx="2" /><path d="M8 10.500V7.500a4 4 0 0 1 8 0v3" /></>,
};

// published work, one card each: photo, specs row, headline figure and link
export const WORKS = [
  { kind: 'work', flag: 'Published paper', title: 'Sign Language Translator', sub: 'Machine learning algorithms on RGB color space', img: '/images/cert-ieee-icetems.jpeg',
    text: 'Researched and presented a real-time sign language recognition system at the 3rd International Conference on Emerging Trends in Engineering and Medical Sciences.',
    specs: [['cal', '6–7 Mar 2026', 'Presented'], ['pin', 'YCCE Nagpur', 'Venue'], ['doc', 'IEEE', 'Maharashtra Section']], big: 'ICETEMS 2026', cta: 'View IEEE paper', href: 'https://ieeexplore.ieee.org/document/11469377' },
  { kind: 'edu', flag: 'Live website', title: 'ConvoSec AI', sub: 'Official company platform', img: '/images/convosecai.png',
    text: 'Full-stack platform for an AI and cybersecurity firm: a learning management system, project showcases and a secure authenticated backend. It led to a full-time engineering offer.',
    specs: [['layers', 'Full stack', 'Role'], ['bolt', 'React + Node', 'Built with'], ['shield', 'JWT', 'Security'], ['pin', 'Nagpur', 'Location']], big: 'convosecai.com', cta: 'Visit website', href: 'https://www.convosecai.com' },
  { kind: 'edu', flag: 'Live website', title: 'Perfionix AI', sub: 'Enterprise website', img: '/images/perfionixai.png',
    text: 'Public website designed and developed from scratch, with a Spline 3D hero, Framer Motion animations and a complete showcase of the company\'s four flagship AI products.',
    specs: [['gauge', '92+', 'Lighthouse'], ['bolt', 'Next.js 14', 'Built with'], ['user', 'Freelance', 'Project'], ['pin', 'Nagpur', 'Location']], big: 'perfionixai.com', cta: 'Visit website', href: 'https://www.perfionixai.com' },
  { kind: 'edu', flag: 'Live website', title: 'Oudrin Studio', sub: 'Consumer apps, extensions & AI tools', img: '/images/proj-oudrin.webp',
    text: 'Official platform of the independent studio I founded to build useful, local-first digital tools: Chrome extensions, web games, Android apps, websites and AI tools.',
    specs: [['layers', '5', 'Disciplines'], ['lock', 'Local-first', 'Approach'], ['bolt', 'React', 'Built with'], ['pin', 'Nagpur', 'Location']], big: '8 products', cta: 'Visit studio', href: 'https://oudrin-studio.vercel.app/' },
  { kind: 'self', flag: 'Chrome extension', title: 'BalanceTab', sub: 'Gamer + productivity dashboard', img: '/images/proj-balancetab.png',
    text: 'New tab replacement for Chrome and Edge that mixes gamer style with productivity: 7 canvas mini-games, real-time weather, an AI quick-launch dock and local-only storage.',
    specs: [['star', '5.0 / 5', 'Rating'], ['user', '51', 'Active users'], ['tag', 'v2.11.1', 'Version'], ['cal', '25 Mar 2026', 'Released']], big: '~1,900 installs', cta: 'View extension', href: 'https://chromewebstore.google.com/detail/balancetab-%E2%80%94-gamer-+-offi/nglnanlbnedkffjgncmokibcliabkpki' },
  { kind: 'self', flag: 'Chrome extension', title: 'TimeMark', sub: 'YouTube timestamp bookmarks', img: '/images/proj-yt-bookmark.png',
    text: 'Bookmark exact moments in any YouTube video with a native in-player button, high-precision seeking and a popup panel that updates in real time.',
    specs: [['star', '5.0 / 5', 'Rating'], ['user', '27', 'Active users'], ['tag', 'v2.0.1', 'Version'], ['cal', '24 Mar 2026', 'Released']], big: '1,850 installs', cta: 'View extension', href: 'https://chromewebstore.google.com/detail/timemark-%E2%80%94-video-timestam/kdpmjbeocligojphcnadcjobbpbkkbea' },
  { kind: 'self', flag: 'Chrome extension', title: 'Growth Tracker', sub: 'Productivity tree', img: '/images/proj-growth-tracker.png',
    text: 'Tracks real browsing all day and grows a live tree based on actual productivity. Includes Pomodoro mode, site blocking, weekly stats and a full task manager, all stored locally.',
    specs: [['lock', '100% local', 'Data'], ['user', '16', 'Active users'], ['tag', 'v2.8.0', 'Version'], ['cal', '10 Apr 2026', 'Released']], big: '1,810 installs', cta: 'View extension', href: 'https://chromewebstore.google.com/detail/growth-tracker-productivi/npdkgjbiebohlhaielkmojlaailppjoo?hl=en-US&utm_source=ext_sidebar' },
  { kind: 'self', flag: 'Chrome extension', title: 'VaultCraft', sub: 'Smart inventory manager', img: '/images/proj-vaultcraft.png?v=2',
    text: 'Organise what you own, track prices across stores and plan monthly purchases with automatic price sync. Everything stays on your device, with no account and no server.',
    specs: [['star', '5.0 / 5', 'Rating'], ['lock', '100% local', 'Data'], ['tag', 'v1.2.1', 'Version'], ['cal', 'Aug 2026', 'Released']], big: '1,620 installs', cta: 'View extension', href: 'https://chromewebstore.google.com/detail/vaultcraft-smart-inventor/aeadbbachelnncoamakagcidapdenglb' },
  { kind: 'self', flag: 'Chrome extension', title: 'GameValue', sub: 'Steam deal price tracker', img: '/images/proj-gamevalue.png?v=2',
    text: 'Finds Steam deals using real price history and gives a buy-or-wait score, with wishlist alerts and AI recommendations from a hosted backend.',
    specs: [['star', '5.0 / 5', 'Rating'], ['bolt', 'Groq AI', 'Powered by'], ['tag', 'v1.1.1', 'Version'], ['cal', 'Aug 2026', 'Released']], big: '1,610 installs', cta: 'View extension', href: 'https://chromewebstore.google.com/detail/gamevalue-%E2%80%94-steam-deal-pr/obfhccegbcmojihajljanhnnpfikkhii' },
];

/* ══════════════════════════════════════════
   PUBLICATIONS
══════════════════════════════════════════ */
export function Publications() {
  const sectionRef = useScrollReveal('.sr-item');
  const scrollRef = useRef(null);
  const progressRef = useRef(null);
  const pinRef = useRef(null);
  // laptops & desktops: section pins and scrolling down slides the cards sideways
  const pinned = usePinnedScroll(sectionRef, pinRef, scrollRef, {
    snap: true,
    onMove: (pos, max) => {
      if (progressRef.current && max > 0) progressRef.current.style.width = `${(pos / max) * 100}%`;
    },
  });
  useAutoScroll(scrollRef, 5000, { enabled: !pinned });


  const scroll = (dir) => {
    if (!scrollRef.current) return;
    const cards = scrollRef.current.firstElementChild.children;
    const step = cards[1].offsetLeft - cards[0].offsetLeft;
    if (pinned) window.scrollBy({ top: dir * step, behavior: 'smooth' });
    else scrollRef.current.scrollBy({ left: dir * step, behavior: 'smooth' });
  };

  const onScroll = (e) => {
    const t = e.currentTarget;
    const { scrollLeft, scrollWidth, clientWidth } = t;
    const max = scrollWidth - clientWidth;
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
            <span>Showing 9 published works — 8,700+ total installs · 58 active users across 5 extensions</span>
          </div>
          <div className="cert-scroll-hint sr-item sr-d2">
            <span>scroll or drag to explore</span>
            <span className="cert-arrow-anim">→</span>
          </div>
        </div>
      </div>
      <div className="pub-scroll-wrap" style={{ marginTop: 24 }}>
        <div className="pub-scroll" ref={scrollRef} onScroll={onScroll}>
          <div className="pub-track">
            {WORKS.map((w, i) => (
              <article key={w.title} className={`gx xt-${w.kind} sr-item sr-d${Math.min(i, 5)}`}>
                <div className="gx-photo"><img src={w.img} alt={w.title} loading="lazy" /></div>
                <img className="gx-peak" src="/images/peak-sketch.svg" alt="" aria-hidden="true" />
                <svg className="gx-route" viewBox="0 0 560 430" aria-hidden="true">
                  <path d="M300 42 286 128 262 190 250 262 214 330 196 430" /><circle cx="300" cy="42" r="10" /><circle className="in" cx="300" cy="42" r="3.5" />
                </svg>
                <div className="gx-info">
                  <div className="gx-flag">{w.flag}</div>
                  <h3 className="gx-title">{w.title}</h3>
                  <div className="gx-sub">{w.sub}</div>
                  <p className="gx-text">{w.text}</p>
                  <ul className="gx-specs">
                    {w.specs.map(([ico, val, label]) => (
                      <li key={label}><svg viewBox="0 0 24 24" aria-hidden="true">{SPEC_ICONS[ico]}</svg><b>{val}</b><small>{label}</small></li>
                    ))}
                  </ul>
                  <div className="gx-foot">
                    <strong className="gx-big">{w.big}</strong>
                    <a className="gx-btn" href={w.href} target="_blank" rel="noreferrer"><b>{w.cta} <i>→</i></b></a>
                  </div>
                </div>
                <div className="gx-nav">
                  <span><b>{String(i + 1).padStart(2, '0')}</b> / {String(WORKS.length).padStart(2, '0')}</span>
                  <div>
                    <button type="button" onClick={() => scroll(-1)} disabled={i === 0} aria-label="Previous work">←</button>
                    <button type="button" onClick={() => scroll(1)} disabled={i === WORKS.length - 1} aria-label="Next work">→</button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
      <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginTop: 8, padding: '0 24px' }}>
        <div className="scrollbar-track">
          <div ref={progressRef} className="scrollbar-fill" style={{ width: '0%' }} />
        </div>
        <span className="scroll-note">drag or use arrows to explore</span>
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
              <div key={c.title} className={`cp xt-${KINDS[i % 3]} sr-item sr-d${Math.min(i, 7)}`} role="button" tabIndex={0}
                aria-label={`View certificate: ${c.title}`} onClick={() => setSelected(c)}
                onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); setSelected(c); } }}>
                <div className="cp-sheet">
                  <div className="cp-art">
                    <div className="cp-photo">
                      {c.image
                        ? <img src={c.image} alt="" loading="lazy" />
                        /* no scan available: small drawn certificate */
                        : <div className="cp-blank"><small>Certificate of Completion</small><b>Rudra Gupta</b><span>{c.title}</span></div>}
                    </div>
                  </div>
                  <div className="cp-info">
                    <span className="cp-num">{String(i + 1).padStart(2, '0')}</span>
                    <h3 className="cp-title">{c.title}</h3>
                    <p className="cp-from">{shortIssuer(c.issuer)}<br />{c.dateShort || c.date}</p>
                  </div>
                  <span className="cp-btn">View certificate
                    <svg viewBox="0 0 24 12" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M1 6h21M17 1l5 5-5 5" /></svg>
                  </span>
                  <span className="cp-stamp" title={c.badge.toLowerCase()}>
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{STATUS_ICONS[c.badge]}</svg>
                  </span>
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
        <span className="scroll-note">drag or use arrows to explore</span>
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
            {ACHIEVEMENTS.map((a, i) => {
              const extra = ACH_ART[a.title];
              return (
                <div key={a.title} className={`px xt-${achKind(a)} sr-item sr-d${Math.min(i, 7)}`}>
                  <div className="px-in">
                    <img className="px-pic" src={`/images/pixel/${extra.pic}.png`} alt="" loading="lazy" />
                    <div className="px-body">
                      <div className="px-top">
                        <h3 className="px-title">{a.title.split(' — ').map((part, k) => <span key={part}>{k > 0 && <br />}{part}</span>)}</h3>
                        <span className="px-ico logo-box" aria-hidden="true">{a.icon}</span>
                      </div>
                      <div className="px-sub">{extra.sub} · {a.date}</div>
                      <p className="px-desc">{extra.text}</p>
                      <div className="px-tags">
                        {a.tags.map(t => (
                          <span key={t} className="px-sym" tabIndex={0} role="img" aria-label={t}>
                            <img src={PX_SYMBOLS[t] || tagLogo(t)} alt="" />
                            <em>{t}</em>
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
      <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginTop: 8, padding: '0 24px' }}>
        <div className="scrollbar-track">
          <div ref={progressRef} className="scrollbar-fill" style={{ width: '0%' }} />
        </div>
        <span className="scroll-note">drag or use arrows to explore</span>
      </div>
      </div>
    </section>
  );
}