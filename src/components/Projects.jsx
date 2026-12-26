import { Fragment, useState, useEffect, useRef, useLayoutEffect } from 'react';
import usePinnedScroll from '../hooks/usePinnedScroll';
import useAutoScroll from '../hooks/useAutoScroll';
import { createPortal } from 'react-dom';

/* ─── Scroll-reveal hook ─── */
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

// card blurb: dashes (— – and spaced -) read as pauses, so turn them into commas
const cardText = (t = '') => t
  .replace(/\s*[—–]\s*/g, ', ')
  .replace(/\s+-\s+/g, ', ')
  .replace(/,\s*,/g, ',');

// ── Card colour theme ──
// Every card uses one shared recipe (deep navy + a glow of the project's accent colour).
// The accent comes from the project's own gradient, normalised to the same vividness and
// brightness so all cards match; greyish accents get a colour from a curated jewel palette.
const ACCENT_PALETTE = [230, 199, 172, 152, 262, 346, 38, 292, 188, 217]; // hues
const hexToHsl = (hex) => {
  const m = /^#?([0-9a-f]{6})/i.exec(hex || '');
  if (!m) return null;
  const n = parseInt(m[1], 16);
  const r = ((n >> 16) & 255) / 255, g = ((n >> 8) & 255) / 255, b = (n & 255) / 255;
  const max = Math.max(r, g, b), min = Math.min(r, g, b), l = (max + min) / 2;
  if (max === min) return { h: 0, s: 0, l };
  const d = max - min;
  const s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
  let h;
  if (max === r) h = (g - b) / d + (g < b ? 6 : 0);
  else if (max === g) h = (b - r) / d + 2;
  else h = (r - g) / d + 4;
  return { h: h * 60, s, l };
};
const accentFor = (p) => {
  const idx = Math.max(0, PROJECTS.indexOf(p));
  // try the brighter gradient stop first, then the other one
  const cand = [p.gradient && p.gradient[1], p.gradient && p.gradient[0]]
    .map(hexToHsl).find(c => c && c.s >= 0.3 && c.l > 0.12 && c.l < 0.92);
  if (!cand) return `hsl(${ACCENT_PALETTE[idx % ACCENT_PALETTE.length]} 50% 33%)`;
  // deeper, slightly muted tones: red -> light maroon, green -> olive, blue -> deep teal/navy
  let h = Math.round(cand.h);
  if (h >= 85 && h <= 160) h = Math.round(h - (h - 75) * 0.45);  // pull greens toward olive
  const sat = Math.round(Math.min(0.6, Math.max(0.45, cand.s)) * 100);
  const light = h >= 40 && h <= 160 ? 30 : 34;
  return `hsl(${h} ${sat}% ${light}%)`;
};

// shared line-icon style
const INK = { viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 1.6, strokeLinecap: 'round', strokeLinejoin: 'round', 'aria-hidden': true };
const projectNo = (p) => String(PROJECTS.indexOf(p) + 1).padStart(2, '0');

const REVEAL_CSS = `
  .proj-sr {
    opacity: 0;
    transform: translateY(28px) scale(0.97);
    transition:
      opacity  0.6s cubic-bezier(0.22, 1, 0.36, 1),
      transform 0.6s cubic-bezier(0.22, 1, 0.36, 1);
  }
  .proj-sr.sr--vis {
    opacity: 1;
    transform: translateY(0) scale(1);
  }
  .proj-sr-d0 { transition-delay: 0ms;   }
  .proj-sr-d1 { transition-delay: 100ms; }
  .proj-sr-d2 { transition-delay: 200ms; }
  .proj-sr-d3 { transition-delay: 300ms; }
`;

const PROJECTS = [
  {
    cat: 'web frontend',
    image: '/images/Port.png',
    type: 'Frontend · React · Vite',
    title: 'Personal Portfolio',
    subtitle: 'Dynamic 3D & Glassmorphic UI',
    gradient: ['#1e1b4b', '#06b6d4'],
    gradientBg: 'linear-gradient(135deg, #09090b 0%, #1e1b4b 40%, #0284c7 80%, #22d3ee 100%)',
    overview: 'My personal portfolio built to showcase my projects and skills with a highly interactive, animated, and dynamic glassmorphic design system.',
    bullets: [
      'Built from scratch using React, Vite, and custom CSS for a blazing fast experience',
      'Dynamic components including animated asteroids, driving cars, and floating planets',
      '100% custom styling — no CSS frameworks, strictly vanilla CSS with CSS modules and variables',
      'Fully responsive mobile-first design with smooth scroll-reveal animations'
    ],
    techDetails: 'Frontend built with React 18 via Vite. No external component libraries were used to ensure maximum performance and pixel-perfect design control. Vanilla CSS handles complex animations like scroll-reveals and SVG path animations.',
    outcome: 'A premium, highly personalized web experience designed and built entirely solo over a month',
    tags: ['React', 'Vite', 'JavaScript', 'CSS', 'UI/UX'],
    github: 'https://github.com/Rudra-Gupta15/Portfolio',
    live: 'https://rudra-gupta.vercel.app/',
  },
  {
    cat: 'web frontend',
    image: '/images/proj-rg-studio.png',
    logo: '/images/logos/oudrin.png',
    type: 'Studio Platform · React',
    title: 'Oudrin Studio',
    subtitle: 'Consumer Apps, Extensions & AI Tools',
    gradient: ['#18181b', '#0ea5e9'],
    gradientBg: 'linear-gradient(135deg, #131315 0%, #1f1f23 50%, #3a506b 100%)',
    overview: 'Official studio platform for Oudrin Studio (formerly RG Studio) — a software studio building local-first Chrome extensions, 60 FPS HTML5 Canvas games, offline-first Android apps, high-velocity web platforms, and dual-engine AI tools.',
    bullets: [
      'Showcases 5 core disciplines: Chrome Extensions, Web Games, Mobile Apps, Web Platforms, and AI Tools',
      'Features 8 products: BalanceTab, TimeMark, Growth Tracker, VaultCraft, GameValue, Snow Run, Resume AI Analyzer, and SpendingLeft',
      'Interactive product dossier pages with live capability explorers, multi-screen previews, and privacy breakdowns',
      'Adaptive, mobile-first React architecture engineered for zero-bloat performance across phones, laptops, and desktops',
    ],
    techDetails: 'Multi-page React + Vite studio platform hosted on Vercel featuring an interactive 5-product hero slideshow, capability spotlight explorer, privacy-first store metadata, and responsive cross-device layouts.',
    outcome: 'Unified home for 8 products across Chrome Web Store, HTML5 Canvas, Web AI, and Android',
    tags: ['React', 'Vite', 'Vercel', 'Web Platform', 'UI/UX'],
    live: 'https://oudrin-studio.vercel.app/',
    liveLabel: 'Visit Website',
  },
  {
    cat: 'app mobile',
    image: '/images/proj-spendingleft.jpg',
    type: 'Android App · Offline-First',
    title: 'SpendingLeft',
    logo: '/images/logos/spendingleft.png',
    subtitle: 'Daily Safe-to-Spend & Salary Planner',
    gradient: ['#0d3b42', '#e5e7eb'],
    gradientBg: 'linear-gradient(135deg, #071e22 0%, #0f363c 55%, #164e56 100%)',
    overview: 'An offline-first Android personal finance app that turns your monthly salary, bills, and multi-account balances into one clear daily safe-to-spend allowance — built with zero cloud tracking.',
    bullets: [
      'Real-time daily spending limit ("You can spend today") calculated automatically from remaining balance and days left',
      'Multi-account balance tracking & salary splitting across bank accounts, Slice, Airtel, and cash in hand',
      'Quick extra & emergency spend logging alongside monthly income vs. bill progress tracking',
      '10-step personalized onboarding with custom avatars, dark/light theme toggle, and 100% on-device storage',
    ],
    techDetails: 'Built as a standalone offline-first mobile application featuring persistent local storage, dynamic daily budget math, and a dark-teal & amber-gold UI.',
    outcome: 'Offline-first daily budget & salary planner — releasing soon on the App Store',
    tags: ['Android', 'Mobile App', 'Offline-First', 'UI/UX', 'FinTech'],
  },
  {
    cat: 'aiml',
    image: '/images/proj-heart-disease.png',
    type: 'Healthcare AI',
    title: 'Heart Disease Prediction',
    subtitle: 'ML-Powered Early Detection',
    gradient: ['#1f080d', '#ef4444'],
    gradientBg: 'linear-gradient(135deg, #120609 0%, #450a14 45%, #881327 80%, #be123c 100%)',
    overview: 'A clinical decision-support system predicting cardiovascular disease risk using Gradient Boosting with a Flask backend — delivering near-zero-latency predictions.',
    bullets: [
      'Gradient Boosting model tuned for high precision and recall',
      'Flask backend with .pkl pipelines — zero-latency predictions',
      'ROC-AUC validation to minimize false negatives in diagnosis',
      'Pandas/NumPy feature scaling & preprocessing pipeline',
    ],
    techDetails: 'Trained on Cleveland Heart Disease dataset. Serialized with joblib for fast inference. Flask API serves predictions in <50ms.',
    outcome: 'Early detection bridge for cardiovascular risks',
    tags: ['Gradient Boosting', 'Flask', 'Sklearn', 'Pandas', 'Python'],
    github: 'https://github.com/Rudra-Gupta15/heart-disease-prediction',
  },
  {
    cat: 'aiml',
    image: '/images/proj-ml-comparison.png',
    type: 'Research AI',
    title: 'ML Algorithm Comparison',
    subtitle: 'Benchmarking Framework',
    gradient: ['#1e293b', '#ea580c'],
    gradientBg: 'linear-gradient(135deg, #18181b 0%, #1e293b 50%, #334155 85%, #475569 100%)',
    overview: 'A comprehensive ML benchmarking framework that evaluates and visually compares multiple supervised and unsupervised algorithms across key performance metrics — helping pick the right model fast.',
    bullets: [
      'Side-by-side comparison of Accuracy, Precision, Recall, F1-Score',
      'Evaluates computational overhead and training time per model',
      'Visual confusion matrices, ROC curves, and PR curves',
      'Supports both supervised and unsupervised comparison pipelines',
    ],
    techDetails: 'Compares SVM, Random Forest, KNN, Logistic Regression & more. Auto-selects best model per dataset using cross-validation scoring.',
    outcome: 'Accelerates ML development by benchmarking performance fast',
    tags: ['Matplotlib', 'Sklearn', 'Python', 'Analytics', 'NumPy'],
    github: 'https://github.com/Rudra-Gupta15/Algorithm_Comparison'
  },
  {
    cat: 'web',
    image: '/images/proj-weather.png',
    type: 'ML Dashboard',
    title: 'Hyperlocal Weather Impact',
    subtitle: 'Forecasting & Analytics',
    gradient: ['#1a3a6b', '#f0a500'],
    gradientBg: 'linear-gradient(135deg, #0a1428 0%, #1a3a6b 45%, #c47f00 100%)',
    overview: 'End-to-end weather forecasting comparing 3 ML models through an interactive JS dashboard with live analytics — translating complex ML metrics into clear, actionable visuals.',
    bullets: [
      'Compares Linear Regression, Random Forest & Gradient Boosting',
      'Dashboard: MAE, RMSE, R² and actual vs. predicted charts',
      'Robust ML pipeline with feature lags and interaction terms',
      'JavaScript UI with live forecasts and analytics modal',
    ],
    techDetails: 'Feature engineering: lag features (t-1, t-7, t-30) + seasonal interaction terms. Flask API serves predictions to a vanilla JS frontend.',
    outcome: 'Complex ML results delivered through an interactive dashboard',
    tags: ['Scikit-learn', 'Flask', 'JavaScript', 'Python', 'NumPy'],
    github: 'https://github.com/Rudra-Gupta15/Hyperlocal_Weather_Impact_Prediction',
    live: 'https://weather-app-15-henna.vercel.app/',
  },
  {
    cat: 'web aiml',
    image: '/images/proj-versustech.png',
    type: 'Full-Stack Data Science',
    title: 'VersusTech',
    subtitle: 'Device Recommendation Engine',
    gradient: ['#18181b', '#71717a'],
    gradientBg: 'linear-gradient(135deg, #09090b 0%, #18181b 45%, #27272a 80%, #3f3f46 100%)',
    overview: 'A full-stack device recommendation engine helping users compare and choose smartphones/laptops using a multi-layered weighted scoring algorithm.',
    bullets: [
      'Multi-layered filtering scoring devices on 12+ weighted parameters',
      'RESTful Flask API serving real-time CSV-to-UI device data',
      'Advanced "Tech-Filter" for granular hardware spec filtering',
      'Automated Amazon & Flipkart marketplace price mapping',
    ],
    techDetails: 'Scoring engine weights specs by user priority. Flask API reads from regularly updated CSV dataset with 500+ devices.',
    outcome: 'Bridged hardware specs with user purchasing decisions',
    tags: ['Flask', 'Python', 'JavaScript', 'CSV', 'REST API'],
    github: 'https://github.com/Rudra-Gupta15/Advance-device-recommendation-system',
  },
  {
    cat: 'aiml web',
    image: '/images/proj-movie-recommender.png',
    type: 'ML + Streamlit',
    title: 'Movie Recommender System',
    subtitle: 'Content-Based Filtering',
    gradient: ['#1a1a1a', '#d1d1d1'],
    gradientBg: 'linear-gradient(135deg, #121212 0%, #2e2e2e 40%, #d1d1d1 100%)',
    overview: 'An interactive ML-powered web app that delivers personalized movie recommendations using content-based filtering. Fetches real-time posters and metadata from the TMDB API.',
    bullets: [
      'Smart recommendations via Cosine Similarity on metadata features',
      'Real-time movie posters & details via TMDB API integration',
      'Top 10 movies by genre discovery section',
      'Light/Dark mode toggle + custom navbar UX',
      'Live deployment on Streamlit Cloud',
    ],
    techDetails: 'Model trained in Google Colab using Pandas feature engineering. Cosine Similarity computes distances across cast, plot, and genre vectors. Flask-style Streamlit frontend.',
    outcome: 'Live Streamlit app for instant personalized movie discovery',
    tags: ['Python', 'Scikit-learn', 'Streamlit', 'TMDB API', 'Pandas'],
    github: 'https://github.com/Rudra-Gupta15/movie-recommender-system',
  },
  {
    cat: 'web',
    image: '/images/proj-snow-run.png',
    type: 'Game Development · React',
    title: 'Snow Run Game',
    logo: '/images/logos/snow-run.png',
    subtitle: 'Multi-Level Browser Racing Game',
    gradient: ['#006994', '#a8e6f0'],
    gradientBg: 'linear-gradient(135deg, #001f2e 0%, #006994 45%, #a8e6f0 100%)',
    overview: 'A thrilling browser-based multi-level racing game built purely with React + Vite + Tailwind CSS — no game engine. Speed through icy tracks, dodge polar bears, race to the finish, and fight the BOSS.',
    bullets: [
      'Multiple levels with progressively harder tracks, speed & complexity',
      'Keyboard controls — intuitive input handling for seamless gameplay',
      'Game states: start screen, level transitions, pause, game over',
      'Component-based architecture — modular React elements per game object',
      'Vite-powered build for snappy 60fps performance',
    ],
    techDetails: 'No canvas or game engine — all game physics via React state and hooks. CSS transforms handle movement. Collision detection via bounding-box logic in useEffect.',
    outcome: 'Full browser game with boss fight — zero game engine, pure React',
    tags: ['React', 'Vite', 'Tailwind CSS', 'JavaScript', 'Game Dev'],
    github: 'https://github.com/Rudra-Gupta15/Snow_Run_Game',
    live: 'https://snow-run-game.vercel.app/',
  },
  {
    cat: 'aiml dataset',
    image: '/images/proj-asl.png',
    type: 'College Major · AI/ML/IoT',
    title: 'ASL Recognition',
    subtitle: 'Multi-Scale Machine Learning',
    gradient: ['#321f0f', '#f5e6d3'],
    gradientBg: 'linear-gradient(135deg, #321f0f 0%, #5c3b1e 40%, #f5e6d3 100%)',
    overview: 'Real-time American Sign Language recognition using 3 parallel ML models trained across RGB, HSV, and Grayscale — achieving robust detection regardless of lighting conditions.',
    bullets: [
      '3 parallel models (RGB/HSV/Grayscale) — 9,000 training images total',
      'YOLOv8 + CNN with real-time prediction smoothing algorithm',
      'Tkinter GUI for sentence generation & live monitoring dashboard',
      'Supports full ASL alphabet and 1–10 numerical gestures',
    ],
    techDetails: 'YOLOv8 handles bounding box detection, CNN handles classification. Custom smoothing reduces flicker on borderline predictions.',
    outcome: 'Robust detection across 3 color scales in real-time',
    tags: ['YOLOv8', 'OpenCV', 'CNN', 'Tkinter', 'Python'],
    github: 'https://github.com/Rudra-Gupta15/Sign-Language-Translator-YOLO-CNN',
    kaggle: 'https://www.kaggle.com/datasets/rudrakumargupta/asl-sign-language-dataset-rgb-hsv-and-grayscale',
  },
  {
    cat: 'hardware',
    image: '/images/proj-raj-food-machines2.jpg',
    type: 'Electronics & IoT',
    title: 'Raj Food Machine',
    subtitle: 'Industrial Automation',
    gradient: ['#6a1a4a', '#e05b9a'],
    gradientBg: 'linear-gradient(135deg, #3a0d2a 0%, #6a1a4a 50%, #c0398a 100%)',
    overview: 'IoT-based automation system for an industrial food production facility — integrating sensors and hardware modules across Boondi, Frier, and Laddo machines.',
    bullets: [
      'IoT modules integrated across Boondi, Frier, and Laddo machines',
      'Hardware-software comms for real-time monitoring and control',
      'Sensor integration for automated process cycles and alerts',
      'Optimized for high-temperature industrial environments',
    ],
    techDetails: 'ESP32 microcontrollers with MQTT protocol. Temperature, pressure, and flow sensors feed real-time monitoring dashboards.',
    outcome: 'Automated cross-device industrial food production system',
    tags: ['IoT', 'ESP32', 'MQTT', 'Sensors', 'Electronics'],
  }, 


{
  cat: 'chrome',
  image: '/images/proj-yt-bookmark.png',
  type: 'Chrome Extension · Manifest V3',
  title: 'TimeMark ',
  logo: '/images/logos/timemark.png',
  subtitle: 'Video Timestamp Bookmarks',
  gradient: ['#8b0000', '#FF0000'],
  gradientBg: 'linear-gradient(135deg, #3a0000 0%, #8b0000 50%, #FF0000 100%)',

  overview:
    'A Chrome extension named TimeMark that lets you bookmark exact timestamps in any YouTube video and jump back to them instantly — with a pink in-player button, toast confirmations, and a full popup panel.',

  bullets: [
    '📈 Chrome Web Store: Version 2.0.1 • 1,540 installs • 27 users • 5.0 ★ Rating • 1.7% uninstall rate',
    '🌍 Top regions: Romania (52%), followed by USA (40%)',
    'Pink bookmark button (#e91e63) injected directly into YouTube player controls with green flash feedback on save',
    'Toast notification confirms each save with timestamp — warns on duplicates or missing video',
    'Popup panel shows video thumbnail, title, and live playback position updated in real time',
    'One-click seek to any saved bookmark — sorted by time, with delete-one and clear-all options',
    'Flat chrome.storage.local structure (ytbm_all array) with per-video filtering — no server, 100% local',
    'Duplicate guard blocks saves within 2 seconds of an existing bookmark for the same video',
    'Handles YouTube SPA navigation — MutationObserver re-injects the button across page changes without reload',
  ],

  techDetails:
    'Built with Manifest V3. content.js reads video.currentTime directly from the DOM and injects the bookmark button into .ytp-right-controls. chrome.scripting.executeScript is used by popup.js to seek the video by setting currentTime on the active tab. MutationObserver tracks URL changes for SPA re-injection. Bookmarks stored as a flat array keyed by ytbm_all, filtered client-side by videoId.',

  outcome:
    'Published on Chrome Web Store — Version 2.0.1, 1,540 installs, 27 users and a 5.0 ★ rating, with an international audience led by Romania (52%) and USA (40%).',

  tags: [
    'Chrome Extension',
    'Manifest V3',
    'JavaScript',
    'Chrome Storage API',
    'Content Scripts',
    'MutationObserver',
  ],

  webstore:
    'https://chromewebstore.google.com/detail/timemark-%E2%80%94-video-timestam/kdpmjbeocligojphcnadcjobbpbkkbea',
},

  {
    cat: 'aiml web dataset',
    image: '/images/proj-banking-chatbot.png',
    type: 'Machine Learning · Flask',
    title: 'Banking ChatBot',
    subtitle: 'TF-IDF + Cosine Similarity',
    gradient: ['#0a3d2e', '#808000'],
    gradientBg: 'linear-gradient(135deg, #0a3d2e 0%, #414f2e 50%, #808000 100%)',
    overview: 'A banking FAQ chatbot built with Python, Flask, and ML — no LLM, no API key, runs entirely offline. Uses TF-IDF vectorization and Cosine Similarity to match user questions against 100+ banking Q&A pairs with confidence scoring.',
    bullets: [
      '🤖 ML-powered matching — TF-IDF vectorization + Cosine Similarity for best answer retrieval',
      '🏦 100+ Banking Q&A pairs — accounts, loans, UPI, fraud, and general finance',
      '📂 5 categories — Basic Accounts, Digital Banking, Loans & Interest, Operations & Security, General Finance',
      '💬 Rule-based fallback — handles greetings, personal queries, and small talk',
      '📊 Confidence scoring — returns match confidence % with every response',
      '⚡ Evolved into RUD AI — the foundation for a full multi-mode Ollama-powered assistant',
    ],
    techDetails: 'Flask backend loads a pre-trained TF-IDF vectorizer and question vectors from Pickle files. On each query, Cosine Similarity is computed against all stored vectors — best match above 0.15 threshold is returned. Rule-based layer intercepts greetings and personal queries before ML inference. Frontend uses vanilla JS with a clean chat UI.',
    outcome: 'Offline ML chatbot — 100+ Q&A pairs, zero API cost, confidence-scored responses',
    tags: ['Python', 'Flask', 'Scikit-learn', 'TF-IDF', 'NLP', 'JavaScript'],
    github: 'https://github.com/Rudra-Gupta15/Banking-ChatBot',
    kaggle: 'https://www.kaggle.com/datasets/rudrakumargupta/banking-faq-dataset-for-chatbot-training',
  },
  {
    cat: 'aiml web dataset',
    image: '/images/proj-rud-ai.png',
    type: 'Conversational AI · Flask',
    title: 'RUD AI',
    subtitle: 'Multi-Mode AI Assistant',
    gradient: ['#1a1f00', '#4a5a00'],
    gradientBg: 'linear-gradient(135deg, #0d1000 0%, #1a1f00 50%, #4a5a00 100%)',
    overview: 'A fully offline conversational AI assistant with 6 specialized modes — powered by Ollama (llama3.1) and a custom Flask backend. No API key, no cost, runs entirely on local hardware.',
    bullets: [
      '6 intelligent modes: Normal, Banking, Cooking, Study, Entertainment, Fun',
      'Full conversation memory — context-aware responses across the session',
      'Banking mode powered by a custom 100+ Q&A knowledge base (CSV)',
      'Cooking mode with auto step-by-step recipe formatting',
      'Responsive UI — works seamlessly on mobile and desktop',
      '100% free — zero cloud dependency, runs on local Ollama runtime',
    ],
    techDetails: 'Flask backend routes requests to Ollama (llama3.1) with mode-specific system prompts. Banking knowledge base loaded from CSV into the prompt context. Frontend uses vanilla JS with auto-resizing textarea and animated typing indicator.',
    outcome: 'Production-grade local AI assistant — 6 modes, zero API cost',
    tags: ['Python', 'Flask', 'Ollama', 'JavaScript', 'NLP'],
    github: 'https://github.com/Rudra-Gupta15/Conversational_AI',
    kaggle: 'https://www.kaggle.com/datasets/rudrakumargupta/rud-ai-multi-mode-conversational-q-and-a-dataset',
  },
  {
    cat: 'web education dataset',
    image: '/images/proj-prepmaster.png',
    type: 'Quiz Platform · React · Vite',
    title: 'PrepMaster',
    subtitle: 'Complete Placement & Interview Prep',
    gradient: ['#2d1b69', '#7c3aed'],
    gradientBg: 'linear-gradient(135deg, #1f0a45 0%, #2d1b69 50%, #7c3aed 100%)',
    overview: 'A premium, high-performance quiz platform built to help students and professionals crack placements and technical interviews — featuring 4000+ curated questions, 5 career tracks, a smart quiz engine, and a dedicated topic notebook.',
    bullets: [
      '4000+ verified questions across TCS NQT, AI & ML, React, SAP, and DevOps tracks',
      'Smart Quiz Engine with per-question timer, progress tracking, and score breakdown',
      'Topic Notebook — detailed library explanations and point-wise notes for major tech stacks',
      'Custom Practice mode — filter by topic and difficulty to build personalized sessions',
      'Mobile-first design with animated hamburger drawer, viewport-locking, and Glassmorphism UI',
      '100% frontend — zero backend dependency, instant load with Vite build system',
    ],
    techDetails: 'Built with React.js and Vite for blazing-fast performance. Routing handled via React Router v6. Custom useQuiz hook manages quiz state, timer logic, and score tracking. 4000+ questions split across modular JS data files with a central index and EXAM_CONFIGS. Styled with vanilla CSS using a custom Glassmorphism design system.',
    outcome: 'Production-grade placement prep platform — 4000+ questions, 5 tracks, zero backend cost',
    tags: ['React', 'Vite', 'JavaScript', 'CSS', 'React Router'],
    github: 'https://github.com/Rudra-Gupta15/Prepmaster',
    live: 'https://prepmaster-gold.vercel.app',
    kaggle: 'https://www.kaggle.com/datasets/rudrakumargupta/prepmaster-placement-and-interview-quiz-questions',
  },
  {
    cat: 'aiml',
    image: '/images/proj-aimailassistant.png',
    type: 'AI Assistant · Python · FastAPI',
    title: 'AI Mail Assistant',
    subtitle: 'Local LLM-Powered Email & Messaging Automation',
    textColor: '#18181b',
    gradient: ['#f8fafc', '#e2e8f0'],
    gradientBg: 'linear-gradient(135deg, #ffffff 0%, #f8fafc 55%, #e2e8f0 100%)',
    overview: 'A powerful, privacy-first email and messaging assistant powered by Llama 3.1 via Ollama. Automatically classifies incoming messages and generates professional AI replies — fully local, zero cloud cost, with Gmail and WhatsApp integrations.',
    bullets: [
      'Smart Auto-Reply engine classifies messages as AUTO or HUMAN (needs attention)',
      'Approval Center — review and whitelist senders, with a manual "Process" button for complex messages',
      'AI Agent Signature — every AI-generated reply includes a transparency disclaimer footer',
      'Smart Timestamps — displays exact arrival date and time of pending emails on the dashboard',
      'Gmail Integration via Google Cloud Console; WhatsApp Integration via Twilio API',
      'Privacy-First: all AI processing runs locally via Ollama — no data leaves your machine',
      'Dynamic sidebar navigation: Overview, Connection, API Docs, Helper, and Automation Stats',
      'Built-in one-click "How to use" guide accessible from the sidebar',
    ],
    techDetails: 'Backend built with FastAPI and Python. AI processing handled entirely locally via Ollama running Llama 3.1. Gmail sync via Google Cloud Console OAuth2. WhatsApp integration via Twilio API. Pydantic models for data validation. Structured into api, services, models, and utils layers. Frontend served as static HTML/CSS/JS assets.',
    outcome: 'Production-ready local AI assistant — zero cloud AI cost, full privacy, Gmail + WhatsApp automation in one dashboard',
    tags: ['Python', 'FastAPI', 'Ollama', 'Llama 3.1', 'Gmail API', 'Twilio', 'Pydantic'],
    github: 'https://github.com/Rudra-Gupta15/ai-mail-assistant',
  },
  {
    cat: 'aiml',
    image: '/images/proj-resumeai.png',
    type: 'AI Tool · React · Groq · Ollama',
    title: 'ResumeAI',
    logo: '/images/logos/resume-ai.png',
    subtitle: 'Premium ATS Resume Analyzer',
    gradient: ['#0f2027', '#1a6b4a'],
    gradientBg: 'linear-gradient(135deg, #0f2027 0%, #1a6b4a 50%, #2ecc71 100%)',
    overview: 'An AI-powered ATS resume analyzer delivering instant scoring, domain-specific feedback, cross-functional career insights, and tailored project suggestions. Supports both cloud (Groq) and fully offline (Ollama) modes.',
    bullets: [
      '5-tab split-screen dashboard — ATS Scoring, Domain Review, Improvements, Project Ideas, and Abilities',
      'Dual processing engine: Online via Groq (Llama 3.3 70B) or fully Offline via Ollama — 100% private',
      'Smart Domain Detection — auto-identifies specific roles like "AIML Engineer" or "Full Stack Developer"',
      'Realistic ATS scoring — honest, unbiased section scores across 7 resume dimensions',
      'Cross-Functional Abilities — AI identifies 3–5 alternative roles based on transferable skills',
      'Multi-format support — PDF, DOCX, TXT, MD, and images (JPG, PNG, WebP via OCR)',
      'Real-time streaming feedback with smart rate-limit countdown timer for shared API key',
      'No build step — pure static HTML/CSS/JS with CDN dependencies, Vercel-ready',
    ],
    techDetails: 'Frontend built with React 18 via Babel standalone and Vanilla CSS — no bundler required. Cloud AI via Groq API (Llama 3.3 70B); local AI via Ollama. PDF parsing with pdf.js, OCR via Tesseract.js, DOCX parsing via Mammoth.js.',
    outcome: 'Zero-cost, privacy-first ATS analyzer — dual AI engine, 5-tab insights, runs in any browser with no setup',
    tags: ['React', 'JavaScript', 'Groq API', 'Ollama', 'Llama 3.3', 'pdf.js', 'Tesseract.js'],
    github: 'https://github.com/Rudra-Gupta15/ResumeAI-Premium-ATS-Analyzer',
    live: 'https://resume-ai-analyzer-coral.vercel.app/',
  },
  {
    cat: 'dataset',
    image: '/images/proj-comics.png',
    type: 'Data Science · Dataset Creation',
    title: 'Comic Books Dataset',
    subtitle: 'Global Comics 2000–2026',
    gradient: ['#1a1a2e', '#e94560'],
    gradientBg: 'linear-gradient(135deg, #0f1021 0%, #241638 45%, #6b1d3f 80%, #a82548 100%)',
    overview: 'The most comprehensive comic book dataset on Kaggle — 10,000 entries spanning Manga, Manhwa, Manhua, Marvel, DC, and European comics with 17 structured columns for analysis and ML.',
    bullets: [
      '10,000 comics across 26 years (2000–2026) with 17 analysis-ready columns',
      'Global coverage: Japan, USA, South Korea, China, Europe — 6 major regions',
      'Unique "Theme" column tracking visual art styles (B&W, Full Color, Webtoon)',
      'Perfect for EDA, rating prediction, genre classification, and NLP clustering',
    ],
    techDetails: 'Combines 40+ verified real entries with synthetically generated data following realistic distributions. Includes rare metadata like color style, awards, and format types across cultures.',
    outcome: 'Filled a massive gap on Kaggle — first structured dataset covering global comic traditions',
    tags: ['Pandas', 'Data Analysis', 'EDA', 'ML', 'NLP'],
    kaggle: 'https://www.kaggle.com/datasets/rudrakumargupta/comic-books-dataset-10000-entries',
  },
  {
    cat: 'dataset',
    image: '/images/proj-animation.png',
    type: 'Data Science · Dataset Creation',
    title: 'Animation Movies Dataset',
    subtitle: '147 Years of Cinema (1878–2029)',
    gradient: ['#151517', '#d97706'],
    gradientBg: 'linear-gradient(135deg, #09131f 0%, #16263a 45%, #4a3512 80%, #85580a 100%)',
    overview: '25,390 animated films spanning 147 years of cinema history, enriched with 44 features via TMDB API — including Director, Voice Cast, Animation Style, MPAA Rating, and a custom Data Quality Score system.',
    bullets: [
      '25,390 films across 147 years (1878–2029) with 44 analysis-ready columns',
      'Enriched via TMDB API: Director, Voice Cast, Budget, Box Office, MPAA Rating',
      'Custom Data Quality Score (0–5) for instant filtering — 80.9% at score 4–5',
      'Ready for rating prediction, hidden gem detection, and era classification',
    ],
    techDetails: 'Built using TMDB public API with additional enrichment calls for missing metadata. Includes Era classification, Popularity Tiers, ROI calculations, and Hidden Gem flags for ML-ready analysis.',
    outcome: '84.6% overall fill rate with quality scoring — cleanest animation dataset available',
    tags: ['TMDB API', 'Pandas', 'Data Enrichment', 'EDA', 'ML'],
    kaggle: 'https://www.kaggle.com/datasets/rudrakumargupta/animation-movies-complete-dataset-18782029',
  },

{
  cat: 'chrome',
  image: '/images/proj-balancetab.png',
  type: 'Chrome Extension · Manifest V3',
  title: 'BalanceTab',
  logo: '/images/logos/balancetab.png',
  subtitle: 'Gamer + Office New Tab Dashboard',
  gradient: ['#1a1a1a', '#555555'],
  gradientBg: 'linear-gradient(135deg, #000000 0%, #1a1a1a 45%, #444444 100%)',

  overview: 'A fully custom Chrome new tab replacement that fuses a gamer aesthetic with a productivity dashboard — live clock, real-time weather, smart multi-engine search, 7 built-in mini-games, AI quick links, recent tabs, and a local notebook.',

  bullets: [
    '📈 Chrome Web Store: Version 2.11.1 • 1,580 installs • 51 users • 5.0 ★ Rating • 2.5% uninstall rate',
    '🌍 Top regions: Romania (49%), followed by USA (37%)',
    'Replaces new tab with a sleek Orbitron-font dashboard with animated Yin-Yang background',
    'Live clock with real-time weather via Open-Meteo API + browser geolocation',
    'Smart search bar supporting Google, DuckDuckGo, Bing, YouTube, and GitHub engines',
    'AI Quick Links panel — one-click access to Claude, ChatGPT, Gemini, Perplexity, Copilot & Mistral',
    '7 built-in mini-games: Snake, Breakout, Flappy Bird, Cyber Pong, Super Mario, Dash Racer, Space Shooter',
    'Recent Tabs panel via chrome.sessions API — reopen closed tabs instantly',
    'Auto-saving Notebook — local notes via chrome.storage.local, never uploaded',
    'Productivity & Gaming quick-launch dock — Gmail, Slack, Notion, Steam, Discord & more',
  ],

  techDetails: 'Built with Manifest V3. Weather from Open-Meteo API via browser geolocation. Recent tabs via chrome.sessions + chrome.tabs APIs. All 7 games on HTML5 Canvas with pure JS game loops. Settings and notebook persisted in chrome.storage.local. Zero dependencies — no npm, no bundler, single HTML + JS file.',

  outcome: 'Published on Chrome Web Store — Version 2.11.1, 1,580 installs, 51 users and a 5.0 ★ rating, with Romania (49%) and USA (37%) leading its audience.',

  tags: [
    'Chrome Extension',
    'Manifest V3',
    'JavaScript',
    'Canvas API',
    'Open-Meteo API',
  ],

  webstore: 'https://chromewebstore.google.com/detail/balancetab-%E2%80%94-gamer-+-offi/nglnanlbnedkffjgncmokibcliabkpki',
},


  {
    cat: 'aiml',
    image: '/images/proj-jarvis.png',
    type: 'Desktop AI · FastAPI · React',
    title: 'JARVIS',
    subtitle: 'Advanced Desktop AI Assistant',
    gradient: ['#0a0a1a', '#00c2ff'],
    gradientBg: 'linear-gradient(135deg, #09090b 0%, #0a0a1a 40%, #18181b 70%, #00c2ff 100%)',
    overview: 'A premium, always-on desktop AI assistant inspired by Tony Stark\'s JARVIS — combining local LLM reasoning, offline voice recognition, and a 3D glassmorphic interface for an immersive experience.',
    bullets: [
      'Dual interaction modes: LIVE_SPEECH (wake-word "Jarvis") and TEXT_ONLY — switchable from dashboard',
      'Offline STT via Vosk (Kaldi-based) + Windows SAPI5 TTS with sequential speech queue',
      'Local LLM brain via Ollama (Llama 3.1 / Qwen2.5-VL / phi3) with history pruning',
      'Smart automation: dynamic path resolution, fuzzy app matching, web fallback for missing apps',
      'Floating 3D Globe desktop widget built with Three.js and glassmorphic design',
      '100% offline & free — zero cloud dependency, runs entirely on local hardware',
    ],
    techDetails: 'FastAPI backend powers voice, vision (Tesseract OCR), and LLM engines. Real-time SSE broadcasts sync interaction mode across the React/Vite Aura dashboard and floating widget. Context window managed via character-based truncation and conversational history pruning.',
    outcome: 'Full-stack local AI ecosystem — voice + vision + automation, zero API cost',
    tags: ['Python', 'FastAPI', 'Ollama', 'React', 'Vite', 'Vosk', 'Three.js', 'SSE'],
    github: 'https://github.com/Rudra-Gupta15/jarvis-desktop-assistant',
  },
  {
    cat: 'dataset',
    image: '/images/proj-llm-catalog.png',
    type: 'Data Science · Dataset Creation',
    title: 'LLM Catalog Dataset',
    subtitle: 'Specs, Price & Performance of 229 AI Models',
    gradient: ['#38bdf8', '#0284c7'],
    gradientBg: 'linear-gradient(135deg, #f8fafc 0%, #e0f2fe 55%, #bae6fd 100%)',
    textColor: '#18181b',
    overview: '229 large language models compared across 57 columns — covering specs, API pricing, hallucination rates, context windows, platform support, and capabilities. Hand-curated from official model cards and provider documentation across 40+ companies.',
    bullets: [
      '229 models from 40+ providers — OpenAI, Anthropic, Google, Meta, Mistral & more',
      '57 columns: specs, pricing, benchmarks, modalities, deployment & licensing',
      'Covers 14 model types: LLM, VLM, MoE, Code LLM, SLM, Reasoning LLM & more',
      'Timeline from 2021–2026 with Live, Beta, Legacy & Deprecated status tracking',
    ],
    techDetails: 'Built by manually cross-referencing official model cards, Hugging Face listings, and public benchmark leaderboards. Includes boolean _Flag columns for programmatic filtering, hallucination rate estimates, API pricing per 1M tokens, and platform performance ratings across Mac, Windows, and Linux.',
    outcome: '229 models · 57 columns · The most comprehensive open LLM comparison dataset on Kaggle',
    tags: ['LLM', 'Benchmarking', 'NLP', 'AI', 'Pandas', 'EDA', 'Model Comparison'],
    kaggle: 'https://www.kaggle.com/datasets/rudrakumargupta/llm-showdown-200-ai-models-57-metrics',
  },


{
  cat: 'chrome',
  image: '/images/proj-growth-tracker.png',
  type: 'Chrome Extension · Manifest V3',
  title: 'Growth Tracker',
  logo: '/images/logos/growth-tracker.png',
  subtitle: 'Productivity Tree',
  gradient: ['#1e3a0f', '#8db660'],
  gradientBg: 'linear-gradient(135deg, #0a1f05 0%, #1e3a0f 50%, #4a7c2f 100%)',

  overview:
    'A Chrome extension that tracks real browsing behavior all day and grows a live SVG tree based on actual productivity — not just a timer. Includes site blocking, Pomodoro mode, 15 achievements, 4 tree themes, weekly stats, and a full task manager. 100% local, zero accounts.',

  bullets: [
    '📈 Chrome Web Store: Version 2.8.0 • ~1,500 installs • 16 users • 0.8% uninstall rate',
    '🌍 Top regions: Romania (55%), followed by USA (39%)',
    '🗣️ Language distribution: English (US) (74%) and English (UK) (13%)',
    '💻 Platform distribution: ChromeOS (31%), Windows (6%), macOS and other operating systems',
    'Always-on behavioral tracking — tree reflects what Chrome actually sees you doing, not a manually started session',
    'declarativeNetRequest site blocker activates during focus sessions — blocks distractions, lifts automatically on break or stop',
    'Pomodoro mode with custom focus/break durations, interval notifications, and auto-blocking per cycle',
    'YouTube smart detection — classifies educational videos as productive using title keyword matching',
    '15 achievements across streaks, volume, behavior patterns (Early Bird, Night Owl, Comeback Kid, Century Club)',
    '4 animated SVG tree themes — Oasis (coconut), Desert (cactus), Sakura, and Midnight — each reacts to productivity %',
    'Weekly pulse chart, visit history, domain breakdowns, and calendar with daily notes — all stored locally via Chrome Storage API',
  ],

  techDetails:
    'Built with Manifest V3. background.js service worker handles all tracking via chrome.tabs and chrome.idle APIs, with a 1-minute alarm for periodic updates and midnight reset. Site blocking uses chrome.declarativeNetRequest dynamic rules — enabled on focus start, removed on stop. Pomodoro state machine lives in the service worker with chrome.notifications for interval alerts. customDomains synced via chrome.storage.onChanged listener. Four SVG tree renderers (createCoconutTree, createCactusTree, createSakuraTree, createMidnightTree) in tree.js with productivity-driven animations. Achievement engine in calculateAchievements() reads historyLog, targetHistory, and visitHistory.',

  outcome:
    'Published on Chrome Web Store — Version 2.8.0, ~1,500 installs and 16 users, with an international audience led by Romania (55%) and USA (39%).',

  tags: [
    'Chrome Extension',
    'Manifest V3',
    'JavaScript',
    'declarativeNetRequest',
    'Chrome Storage API',
    'SVG Animation',
    'Pomodoro',
  ],

  webstore:
    'https://chromewebstore.google.com/detail/growth-tracker-productivi/npdkgjbiebohlhaielkmojlaailppjoo?hl=en-US&utm_source=ext_sidebar',
},


  {
    cat: 'webdev,aiml',
    image: '/images/proj-attendance.png',
    type: 'Full Stack · Node.js · Face-API.js',
    title: 'Attendance-system',
    subtitle: 'Biometric Attendance System',
    gradient: ['#3a0a0a', '#8b0000'],
    gradientBg: 'linear-gradient(135deg, #000000 0%, #3a0a0a 50%, #8b0000 100%)',
    overview: 'A premium biometric attendance platform with real-time face descriptor extraction, glassmorphic UI, and a full developer management panel — built for precision, speed, and offline-first deployment.',
    bullets: [
      'Face descriptor extraction via face-api.js — 128-float biometric vectors for high-precision identity matching',
      'Live webcam capture with futuristic circular scanner UI for both registration and attendance flows',
      'RESTful Node.js + Express backend with 8 API endpoints covering signup, login, stats, and user CRUD',
      'File-based JSON storage for rapid prototyping — users.json for profiles, attendance.json for logs',
      'Developer Dashboard at /developer — real-time system stats, searchable user table, safe deletion',
      'Postman collection bundled for independent API testing without frontend dependency',
    ],
    techDetails: 'Express.js server handles biometric registration (base64 photo → users.json) and attendance verification via face descriptor comparison. Frontend uses vanilla JS with MediaDevices API for camera access. No cloud dependency — fully self-hosted on localhost:3000.',
    outcome: 'End-to-end biometric auth pipeline — face capture, vector matching, attendance logging, zero external APIs',
    tags: ['Node.js', 'Express', 'face-api.js', 'HTML5', 'CSS3', 'Vanilla JS', 'REST API', 'MediaDevices'],
    github: 'https://github.com/Rudra-Gupta15/Biometric-attendance-system/tree/main',
  },
  {
    cat: 'dataset',
    image: '/images/proj-games-dataset.png',
    type: 'Data Science · Dataset Creation',
    title: 'Ultimate Games Dataset',
    subtitle: '15,000 Games | 43 Features | 1979–2026',
    gradient: ['#1e1b4b', '#ea580c'],
    gradientBg: 'linear-gradient(135deg, #08040f 0%, #1c1033 45%, #5c1c12 80%, #9a3412 100%)',
    overview: '15,000 video games catalogued across 43 columns — covering ratings, playtime, genres, art styles, platforms, store availability, and engagement metrics. Sourced and cleaned from community and critic data spanning nearly five decades of gaming history.',
    bullets: [
      '15,000 games from 1979–2026 across PC, console, and multi-platform ecosystems',
      '43 columns: identity, release info, genres, ratings, playtime, stores & player status',
      'Dual rating system — user ratings + Metacritic scores with tier classifications',
      'Engagement & popularity scoring with achievements, library counts, and playtime tracking',
    ],
    techDetails: 'Built via automated data pipeline with post-processing cleanup. Includes boolean status columns (owned, beaten, playing, dropped) for player tracking, NLP-ready description_clean and all_tags fields, computed engagement_score and popularity_score, and decade grouping for trend analysis. Null handling documented per column with semantic tier fallbacks (unrated, no_score).',
    outcome: '15,000 games · 43 columns · A production-ready dataset for game analytics, recommendation systems, and ML classification',
    tags: ['Games', 'Steam', 'Metacritic', 'Ratings', 'EDA', 'NLP', 'Classification', 'Recommendations'],
    kaggle: 'https://www.kaggle.com/datasets/rudrakumargupta/ultimate-games-dataset',
  },
  {
    cat: 'aiml,webdev',
    image: '/images/proj-codefix.png',
    type: 'Full Stack · Flask · Ollama',
    title: 'CodeFix',
    subtitle: 'Multi-Language AI Autonomous Debugger',
    gradient: ['#111827', '#1f2937'],
    gradientBg: 'linear-gradient(135deg, #09090b 0%, #18181b 50%, #1e293b 100%)',
    overview: 'A professional AI-powered online IDE that supports 10+ programming languages with runtime-assisted debugging — local Ollama models handle live stack trace analysis and autonomous fix generation entirely offline.',
    bullets: [
      'Runtime-assisted debugging — live stack traces injected directly into the AI prompt for zero-shot accurate bug fixing',
      'Benchmarked 5 Ollama models (phi3:mini, qwen2.5vl:3b, qwen2.5-coder:7b, gemma2:9b, llama3.1) — selected gpt-oss:120b-cloud for structured output consistency and traceback reasoning accuracy',
      'Three-panel workflow: Errors (line-level bug cards), Explain (plain-language AI analysis), Fix (generated corrected file with one-click Apply)',
      'Click-to-navigate error gutter — AI returns exact line numbers, click any error card to jump directly to the broken line in CodeMirror',
      'Multi-file explorer with tab-based navigation — create, rename, edit, and switch files seamlessly',
      'Piston API integration for sandboxed code execution across Python, JavaScript, TypeScript, Java, C, C++, Go, PHP, Ruby, and Rust',
    ],
    techDetails: 'Flask REST backend exposes /api/run and /debug routes. Frontend built with vanilla JS and CodeMirror editor with direct Ollama API calls for fully offline local mode. Each language has its own runtime config and AI prompt template. gpt-oss:120b-cloud selected after benchmarking 5 Ollama models for structured output consistency and traceback reasoning accuracy.',
    outcome: 'End-to-end autonomous debug pipeline — code execution, error detection, AI fix generation, and one-click patch with zero external dependency',
    tags: ['Flask', 'Python', 'Ollama', 'CodeMirror', 'Piston API', 'Pylint', 'Vanilla JS', 'REST API', 'HTML5', 'CSS3'],
    github: 'https://github.com/Rudra-Gupta15/CodeFix---AI-Powered-Autonomous-Debugger',
  },
  {
    cat: 'aiml web',
    image: '/images/earth.jpeg',
    type: 'AI Environmental System · FastAPI',
    title: 'Earth Intelligence',
    subtitle: 'AI-Powered Multi-Hazard Satellite Monitoring',
    gradient: ['#0f0f0f', '#2a2a2a'],
    gradientBg: 'linear-gradient(135deg, #000000 0%, #0f0f0f 50%, #2a2a2a 100%)',

    boxShadow: '0 20px 40px rgba(0, 0, 0, 0.55)',
    overview: 'A unified, real-time environmental monitoring platform integrating live satellite and hazard data from NASA FIRMS and GDACS. Features a local AI reasoning layer that translates complex geographic data into human-readable risk assessments and categorical tiers.',
    bullets: [
      'Aggregates multi-hazard data (wildfires, floods, earthquakes, cyclones) into a single interactive Leaflet.js map',
      'AI-powered reasoning layer generates plain English risk summaries and categorical risk tiers for any location',
      'Local, privacy-preserving AI inference engine designed for government, military, and institutional deployments',
      'Analytics pipeline derives CO₂ emission estimates, air quality impact indices, and affected area calculations',
      'Modular FastAPI backend architecture allowing seamless integration of future satellite data streams',
      'Zero-build-tool frontend using Vanilla JS, HTML5, CSS3, and Chart.js for fast initial load times'
    ],
    techDetails: 'Backend: Python 3.10+, FastAPI, Pydantic, SQLite/PostgreSQL. Frontend: Vanilla JS, Leaflet.js, Chart.js. Integrates NASA FIRMS and GDACS JSON/RSS feeds. Supports offline private AI inference with future-proof abstractions for RAG and vision-language models.',
    outcome: 'AI platform processing live satellite data with risk assessments generated under 5 seconds',
    tags: ['FastAPI', 'Python', 'LLM', 'Leaflet.js', 'Vanilla JS', 'NASA API', 'GDACS'],
  },
  {
    cat: 'web aiml freelancer',
    image: '/images/convosecai.png',
    type: 'Full-Stack Platform · AI + Cybersecurity',
    title: 'ConvoSec AI',
    subtitle: 'Unified AI & Cybersecurity Learning Ecosystem',
    textColor: '#181717ff',
    gradient: ['#faf7f2', '#ede7dc'],
    gradientBg: 'linear-gradient(135deg, #fffdf9 0%, #faf7f2 50%, #ede7dc 100%)',
    overview: 'Full-stack platform designed and developed for ConvoSec AI, a firm specialized in AI and Cybersecurity project delivery and professional education. Built an end-to-end ecosystem featuring a dark-themed production frontend and a secure authenticated backend.',
    bullets: [
      'Engineered a high-performance dark-theme UI using Vite, React 18, and Framer Motion',
      'Developed a robust Express/SQLite backend with JWT-based security and Zod validation',
      'Integrated specialized modules for AI/Cybersecurity courses with progress tracking and syllabus management',
      'Implemented filtered project showcases and technical blogs to align with company core offerings',
      'Deployed a scalable infrastructure using Vercel (Frontend) and Render (Backend) with rate limiting',
    ],
    techDetails: 'Full-stack architecture using React 18, Vite 6, and Tailwind CSS. Backend powered by Node.js, Express 4, and SQLite with JWT authentication. Security hardened with Helmet, Morgan logging, and Zod schema validation.',
    outcome: 'Delivered full-stack MVP resulting in a direct job offer for full-time engineering',
    tags: ['React', 'Node.js', 'Express', 'SQLite', 'Tailwind CSS', 'Framer Motion'],
    live: 'https://convosecai.vercel.app',
  },
  {
    cat: 'web frontend freelancer',
    image: '/images/perfionixai.png',
    type: 'Frontend Design · Next.js 14 · Freelance',
    title: 'Perfionix AI',
    subtitle: 'AI Consulting & Product Showcase Frontend',
    textColor: '#0f3b57',
    gradient: ['#d9f3ff', '#bfe9ff'],
    gradientBg: 'linear-gradient(135deg, #eef9ff 0%, #d9f3ff 50%, #bfe9ff 100%)',
    overview: 'Premium public-facing website designed and developed from scratch for Perfionix AI Pvt. Ltd. Features a Cyber-Ops dark aesthetic with a Spline 3D hero, Framer Motion animations, and complete product showcase sections for four flagship AI products.',
    bullets: [
      'Spline 3D runtime hero with dynamic import and skeleton fallback — LCP under 2.5s on mid-range devices',
      'Custom Tailwind CSS design system with CSS variable tokens — neon cyan, deep violet, and charcoal applied site-wide',
      'Framer Motion scroll-triggered variants and layout animations at consistent 60fps across all browsers and devices',
      'Individual product sections for Click4AI, Laplacian, DocNavigator, and Friday Voice Assistant with Bento grid layouts',
      'Lighthouse Performance 92+ on desktop; validated across iPhone 14, iPad Pro, 1080p, 1440p, and 4K ultra-wide',
      'Modular component handoff — client team extended pages and integrated backend APIs without UI refactoring',
    ],
    techDetails: 'Next.js 14 (App Router), React 18, Tailwind CSS, CSS Variables, Framer Motion, Spline Runtime, Lucide React. React Client Components for animated sections; Server Components for static pages. Cross-browser QA on Chrome, Firefox, Safari.',
    outcome: 'Delivered within freelance timeline — live at perfionixai.com with 92+ Lighthouse score and a clean modular codebase ready for backend integration',
    tags: ['Next.js 14', 'React 18', 'Tailwind CSS', 'Framer Motion', 'Spline 3D', 'Lucide React', 'Freelance', 'Frontend Design'],
    live: 'https://www.perfionixai.com',
  },
  {
    cat: 'aiml web',
    image: '/images/proj-reposcan.png',
    type: 'Code Analysis · FastAPI · Local LLM',
    title: 'Github-Reposcan',
    subtitle: 'AI-Powered Repository Scanner & Vulnerability Analyzer',
    gradient: ['#171717', '#d4d4d8'],
    gradientBg: 'linear-gradient(135deg, #000000 0%, #171717 45%, #52525b 100%)',
    overview: 'An interactive repository scanner that blends deterministic static analysis with local LLM reasoning — paste any public repo URL and get a SonarQube-style report with AI-powered explanations, suggested fixes, and a built-in interactive IDE.',
    bullets: [
      'Hybrid analysis engine combines industry-standard static analyzers with a local LLM for contextual triage — no code ever leaves the machine',
      'Real-time "Mission Control" progress rail visualizes each stage of the scan pipeline as it runs',
      'Rich analytics dashboard — issue severity breakdown, language distribution, and a density-ranked "Fix These First" list',
      'Integrated in-browser IDE with file tree, syntax highlighting, and inline markers linking code directly to flagged issues',
      'Context-aware AI chat streams answers about the codebase, explains specific bugs, and can draft patches on request',
      'Goes beyond linters — a dedicated deep-scan pass hunts for logic bugs static tools miss, like race conditions and unhandled exceptions',
    ],
    techDetails: 'FastAPI backend orchestrates a multi-stage pipeline — cloning, static analysis, and LLM-based triage — while a React + Vite frontend renders the live dashboard and IDE. AI reasoning runs entirely on a locally hosted LLM, with results streamed to the client in real time via SSE.',
    outcome: 'Full SonarQube-style analysis and AI code review pipeline, running locally with zero cloud dependency',
    tags: ['FastAPI', 'React', 'Vite', 'Ollama', 'Python', 'SSE'],
    github: 'https://github.com/Rudra-Gupta15/Github_Scanner',
  },
  


{
  cat: 'chrome',
  image: '/images/proj-vaultcraft.png',
  type: 'Chrome Extension · Manifest V3',
  title: 'VaultCraft',
  logo: '/images/logos/vaultcraft.png',
  subtitle: 'Smart Inventory & Price Vault',

  textColor: '#2c1810',
  gradient: ['#13305e', '#2a5ca6'],
  gradientBg: 'linear-gradient(135deg, #0b1d3a 0%, #13305e 55%, #2a5ca6 100%)',

  overview:
    'A Chrome extension to organize what you own, track prices across stores, and plan monthly purchases — all stored locally with zero accounts.',

  bullets: [
    '📈 Chrome Web Store: Version 1.2.1 • 1,310 installs • 5 users • 5.0 ★ rating • 0.1% uninstall rate',
    '🌍 Top regions: Romania (73%), followed by USA (23%)',
    '🗣️ Language distribution: English (US) (71%) and English (UK) (29%)',
    '💻 Platform distribution: ChromeOS (17%), Windows and other operating systems (80%)',
    '📦 Inventory manager — add items with name, category, quantity, and notes',
    'Live price comparison across multiple stores via optional scripting permission',
    'Monthly purchase roadmap — plan what to buy and when',
    'Background alarm-based auto price sync keeps data fresh without manual refresh',
    'Custom styled alert/confirm dialogs — no native browser popups',
    '100% local via Chrome Storage API — no server, no login, no data collection',
    'Welcome and farewell onboarding flows for smooth first-run and uninstall experience',
  ],

  techDetails:
    'Built with Manifest V3. Storage abstracted into storage.js with chrome.storage.local. Background service worker uses chrome.alarms for periodic price sync. Optional permissions (tabs, scripting, host_permissions) requested at runtime only when price comparison is triggered — minimal footprint by default.',

  outcome:
    'Published on Chrome Web Store — Version 1.2.1, 1,310 installs, 5 users and a 5.0 ★ rating, with 73% of its regional audience from Romania.',

  tags: [
    'Chrome Extension',
    'Manifest V3',
    'JavaScript',
    'Chrome Storage API',
    'chrome.alarms',
    'Price Tracking',
  ],

  webstore:
    'https://chromewebstore.google.com/detail/vaultcraft-smart-inventor/aeadbbachelnncoamakagcidapdenglb',
},

{
  cat: 'chrome',
  image: '/images/proj-gamevalue.png',
  type: 'Chrome Extension · Manifest V3',
  title: 'GameValue ',
  logo: '/images/logos/gamevalue.png',
  subtitle: 'Steam Deal & Price Tracker',

  gradient: ['#1a1400', '#FFB000'],
  gradientBg: 'linear-gradient(135deg, #0B0D10 0%, #1a1400 50%, #2A1f00 100%)',

  overview:
    'A Chrome extension that finds Steam deals using real price history and gives a buy-vs-wait score — plus wishlist alerts and AI recommendations via a hosted backend.',

  bullets: [
    '📈 Chrome Web Store: Version 1.1.1 • ~1,300 installs • 6 users • 5.0 ★ rating • 0.2% uninstall rate',
    '🌍 Top regions: Romania (74%), followed by USA (21%)',
    '🗣️ Language distribution: English (US) (50%), German (17%) and Russian (17%)',
    '💻 Platform distribution: ChromeOS (16%), Windows and other operating systems (82%)',
    'Buy-vs-wait score calculated from historical price data — not just current discount',
    'Steam wishlist import — paste your Steam ID and track all wishlist games at once',
    'AI game recommendations via Groq LLM through a hosted Express backend on Render',
    'Wishlist deal alerts via chrome.notifications — fires when a tracked game hits a threshold',
    'Cold-start aware backend fetch — shows "server waking up" message instead of freezing',
    'Steam library browser with category filters and max price slider',
  ],

  techDetails:
    'Built with Manifest V3. Frontend in popup.html + app.js with dock-style tab navigation. Backend proxy on Render (steamradar.onrender.com) holds Groq and Steam API keys — no secrets in extension. chrome.alarms drives periodic wishlist checks. chrome.notifications fires deal alerts. Fetch wrapper handles cold-start delays (3s slow threshold, 60s abort timeout) with user-friendly messaging.',

  outcome:
    'Published on Chrome Web Store — Version 1.1.1, ~1,300 installs, 6 users and 5.0 ★ rating, with Romania accounting for 74% of its regional audience.',

  tags: [
    'Chrome Extension',
    'Manifest V3',
    'JavaScript',
    'Groq AI',
    'CheapShark API',
    'Steam API',
    'Express',
    'Render',
  ],

  webstore:
    'https://chromewebstore.google.com/detail/gamevalue-%E2%80%94-steam-deal-pr/obfhccegbcmojihajljanhnnpfikkhii',
},

];

const BEST_TITLES = new Set([
  'Personal Portfolio',
  'Oudrin Studio',
  'SpendingLeft',
  'Attendance-system',
  'ResumeAI',
  'ASL Recognition',
  'CodeFix',
  'RUD AI',
  'AI Mail Assistant',
  'TimeMark',
  'Earth Intelligence',
  'Github-Reposcan',
]);

const TABS = ['best', 'all', 'live', 'aiml', 'web', 'app', 'hardware', 'dataset', 'chrome', 'freelancer'];
const TABS_LABELS = {
  best: 'Best',
  all: 'All',
  live: 'Launched',
  aiml: 'AI / ML',
  web: 'Web & Game',
  app: 'Mobile Apps',
  hardware: 'Hardware',
  dataset: 'Datasets',
  chrome: 'Chrome Ext',
  freelancer: 'Live Web',
};
// small line icon for each filter
const TAB_ICONS = {
  best: <path d="m12 3 2.7 5.6 6.1.8-4.5 4.3 1.1 6.1-5.4-3-5.4 3 1.1-6.1L3.200 9.400l6.1-.8z" />,
  all: <><rect x="4" y="4" width="6.500" height="6.500" rx="1.500" /><rect x="13.500" y="4" width="6.500" height="6.500" rx="1.500" /><rect x="4" y="13.500" width="6.500" height="6.500" rx="1.500" /><rect x="13.500" y="13.500" width="6.500" height="6.500" rx="1.500" /></>,
  live: <path d="M4.500 16.500c-1.500 1.300-2 5-2 5s3.700-.5 5-2c.7-.8.7-2.100-.1-2.900a2.200 2.200 0 0 0-2.900-.1zM12 15l-3-3a22 22 0 0 1 2-4A12.900 12.900 0 0 1 22 2c0 2.700-.8 7.500-6 11a22 22 0 0 1-4 2z" />,
  aiml: <><circle cx="12" cy="5" r="2.200" /><circle cx="5" cy="18" r="2.200" /><circle cx="19" cy="18" r="2.200" /><path d="M11 7 6 16M13 7l5 9M7.200 18h9.600" /></>,
  web: <><rect x="3" y="4.500" width="18" height="15" rx="2" /><path d="M3 9h18M6.500 6.800h.01M9.500 6.800h.01" /></>,
  app: <><rect x="7" y="2.500" width="10" height="19" rx="2.500" /><path d="M11 18.500h2" /></>,
  hardware: <><rect x="7" y="7" width="10" height="10" rx="1.500" /><path d="M10 3v4M14 3v4M10 17v4M14 17v4M3 10h4M3 14h4M17 10h4M17 14h4" /></>,
  dataset: <><ellipse cx="12" cy="5.500" rx="7.500" ry="2.700" /><path d="M4.500 5.500v13c0 1.500 3.400 2.700 7.500 2.700s7.500-1.200 7.500-2.700v-13M4.500 12c0 1.500 3.400 2.700 7.500 2.700s7.500-1.200 7.500-2.700" /></>,
  chrome: <><circle cx="12" cy="12" r="9" /><circle cx="12" cy="12" r="3.600" /><path d="M12 8.400h8.200M8.900 13.800 4.800 6.700M15.100 13.800 11 20.900" /></>,
  freelancer: <><circle cx="12" cy="12" r="9" /><path d="M3 12h18M12 3c2.500 2.600 3.800 5.600 3.800 9S14.500 18.400 12 21c-2.500-2.600-3.800-5.600-3.800-9S9.500 5.600 12 3z" /></>,
};

function ProjectModal({ project, onClose, index, onPrev, onNext }) {
  const [lightbox, setLightbox] = useState(false);

  useEffect(() => {
    // Lock the page behind the popup. The page scrolls on <html> (not <body>), so lock that,
    // and pad by the scrollbar width so the layout doesn't jump when the scrollbar disappears.
    const html = document.documentElement;
    const scrollbar = window.innerWidth - html.clientWidth;
    const prev = { overflow: html.style.overflow, paddingRight: html.style.paddingRight };
    html.style.overflow = 'hidden';
    if (scrollbar > 0) html.style.paddingRight = `${scrollbar}px`;
    document.body.classList.add('modal-open', 'project-open');
    const handleKey = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft') onPrev?.();
      if (e.key === 'ArrowRight') onNext?.();
    };
    window.addEventListener('keydown', handleKey);
    return () => {
      html.style.overflow = prev.overflow;
      html.style.paddingRight = prev.paddingRight;
      document.body.classList.remove('modal-open', 'project-open');
      window.removeEventListener('keydown', handleKey);
    };
  }, [onClose, onPrev, onNext]);

  // Laptops: grow the text beside the picture until it fills the free height, without causing scrolling.
  const bodyRef = useRef(null);
  useLayoutEffect(() => {
    let live = true;
    const fit = () => {
      const el = bodyRef.current;
      if (!live || !el) return;
      el.style.removeProperty('--fs');
      if (window.innerWidth <= 900) return;
      // measure without a scrollbar: its width would squeeze the columns and change the result
      el.style.overflowY = 'hidden';
      let best = 14.5;
      for (let fs = 15; fs <= 19; fs += 0.5) {
        el.style.setProperty('--fs', `${fs}px`);
        if (el.scrollHeight > el.clientHeight) break;
        best = fs;
      }
      // one size below the largest that fits, so the text keeps some air around it
      el.style.setProperty('--fs', `${Math.max(14.5, best - 1)}px`);
      void el.offsetHeight;
      el.style.overflowY = '';
    };
    fit();
    document.fonts?.ready.then(fit);
    document.fonts?.addEventListener?.('loadingdone', fit);
    window.addEventListener('resize', fit);
    return () => { live = false; window.removeEventListener('resize', fit); document.fonts?.removeEventListener?.('loadingdone', fit); };
  }, [project]);
  if (!project) return null;

  // up to 6 points sit in one row, longer lists use two
  const points = (project.bullets || []).length;
  const stepCols = points > 6 ? Math.ceil(points / 2) : Math.max(points, 1);

  const num = index !== undefined && index >= 0 ? String(index + 1).padStart(2, '0') : '01';

  return createPortal(
    <div className="pmodal-overlay pj-overlay" onClick={onClose}>
      <div className="pj" role="dialog" aria-modal="true" aria-label={project.title} style={{ '--acc': accentFor(project), '--n': project.title.length + 4 }} onClick={e => e.stopPropagation()}>
        <div className="pj-bar">
          <span className="pj-count">Project <b>{num}</b> / {String(PROJECTS.length).padStart(2, '0')}</span>
          <span className="pj-type">{project.type}</span>
          <div className="pj-controls">
            <button type="button" onClick={onPrev} title="Previous project (←)" aria-label="Previous project"><svg {...INK}><path d="m14.5 6-6 6 6 6" /></svg></button>
            <button type="button" onClick={onNext} title="Next project (→)" aria-label="Next project"><svg {...INK}><path d="m9.5 6 6 6-6 6" /></svg></button>
            <button type="button" onClick={onClose} title="Close (Esc)" aria-label="Close"><svg {...INK}><path d="M6 6l12 12M18 6 6 18" /></svg></button>
          </div>
        </div>

        <div className="pj-body" key={project.title} ref={bodyRef}>
          <div className="pj-top">
            <button type="button" className="pj-shot" onClick={() => project.image && setLightbox(true)}
              aria-label={project.image ? 'View full image' : undefined}>
              {project.image ? <img src={project.image} alt={project.title} /> : <b>{project.title.trim()[0]}</b>}
              {project.image && <span>⤢ View full image</span>}
            </button>
            <div className="pj-info">
              <p className="pj-sub">{project.logo && <img src={project.logo} alt="" />}{project.subtitle}</p>
              <p className="pj-over">{cardText(project.overview)}</p>
              {project.techDetails && <p className="pj-tech"><b>Technical details</b>{cardText(project.techDetails)}</p>}
              <p className="pj-tags"><b>Tech stack</b>{(project.tags || []).slice(0, 5).join(' / ')}</p>
            </div>
          </div>
          {project.outcome && <p className="pj-band">{cardText(project.outcome)}</p>}
          {project.bullets && project.bullets.length > 0 && (
            <ol className="pj-steps" style={{ '--cols': stepCols }}>
              {project.bullets.map((t, i) => <li key={t} className={i % stepCols === 0 ? 'first' : undefined} style={{ '--i': i % stepCols }}><b aria-hidden="true">{i + 1}</b><span>{cardText(t)}</span></li>)}
            </ol>
          )}
        </div>

        <div className="pj-end">
          <div className="pj-name">
            <h2 className="pj-title"><i aria-hidden="true">{num}</i> {project.title}<em>.</em></h2>
          </div>
          <div className="pj-links">
          {(() => {
            const acts = [];
            if (project.live) acts.push({ href: project.live, label: project.liveLabel || 'Live Demo', kind: 'live' });
            if (project.webstore) acts.push({ href: project.webstore, label: 'Chrome Web Store', kind: 'live' });
            if (project.kaggle) acts.push({ href: project.kaggle, label: 'Kaggle', kind: 'kaggle' });
            if (project.github) acts.push({ href: project.github, label: 'GitHub', kind: 'github' });
            return acts.map((a, i) => (
              <a key={a.label} href={a.href} target="_blank" rel="noreferrer"
                className={`pj-btn${i === 0 ? ' pj-btn-primary' : ''}`}>
                {a.kind === 'github' ? (
                  <svg className="pj-btn-ico" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2A10 10 0 0 0 2 12c0 4.42 2.87 8.17 6.84 9.5.5.08.66-.23.66-.5v-1.69c-2.77.6-3.36-1.34-3.36-1.34-.46-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.87 1.52 2.34 1.07 2.91.83.09-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.92 0-1.11.38-2 1.03-2.71-.1-.25-.45-1.29.1-2.64 0 0 .84-.27 2.75 1.02.79-.22 1.65-.33 2.5-.33.85 0 1.71.11 2.5.33 1.91-1.29 2.75-1.02 2.75-1.02.55 1.35.2 2.39.1 2.64.65.71 1.03 1.6 1.03 2.71 0 3.82-2.34 4.66-4.57 4.91.36.31.69.92.69 1.85V21c0 .27.16.59.67.5C19.14 20.16 22 16.42 22 12A10 10 0 0 0 12 2z" /></svg>
                ) : a.kind === 'kaggle' ? (
                  <svg className="pj-btn-ico" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M7.5 3.5v17M16.5 8.5 7.6 15.6M11.2 12.8 16.8 20.5" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" /></svg>
                ) : (
                  <svg className="pj-btn-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z" /><path d="M12 15l-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z" /><path d="M9 12H4s.55-3.03 2-4c1.62-1.08 5 0 5 0" /><path d="M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5" /></svg>
                )}
                <span>{a.label}</span>
                <span className="pj-btn-arrow">{i === 0 ? '›' : '↗'}</span>
              </a>
            ));
          })()}
          </div>
        </div>
      </div>

      {/* Lightbox for the full-size screenshot */}
      {lightbox && (
        <div className="plightbox-overlay" onClick={(e) => { e.stopPropagation(); setLightbox(false); }}>
          <button className="plightbox-close" onClick={() => setLightbox(false)}>✕</button>
          <img src={project.image} alt={project.title} className="plightbox-img" onClick={e => e.stopPropagation()} />
        </div>
      )}
    </div>,
    document.body
  );
}

export default function Projects() {
  const [filter, setFilter] = useState('best');
  const [selected, setSelected] = useState(null);
  const scrollRef = useRef(null);
  const progressRef = useRef(null);
  const sectionRef = useScrollReveal('.proj-sr');
  const pinRef = useRef(null);

  // Laptops & desktops: the section pins and scrolling down slides the cards sideways.
  const trackMoveRef = useRef(() => {});
  const pinned = usePinnedScroll(sectionRef, pinRef, scrollRef, {
    deps: [filter],
    onMove: (pos, max) => trackMoveRef.current(pos, max),
  });

  // auto-advance on phones/tablets only; restart when the filter changes, stop while a project is open
  useAutoScroll(scrollRef, 5000, { enabled: !selected && !pinned, deps: [filter] });
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);

  trackMoveRef.current = (pos, max) => {
    if (progressRef.current && max > 0) progressRef.current.style.width = `${(pos / max) * 100}%`;
    setCanScrollLeft(pos > 10);
    setCanScrollRight(pos < max - 10);
  };

  const checkScroll = () => {
    const el = scrollRef.current;
    if (!el) return;
    setCanScrollLeft(el.scrollLeft > 10);
    setCanScrollRight(el.scrollLeft < el.scrollWidth - el.clientWidth - 10);
  };

  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;
    const check = () => {
      if (!scrollRef.current) return;
      setCanScrollLeft(scrollRef.current.scrollLeft > 10);
      setCanScrollRight(scrollRef.current.scrollLeft < scrollRef.current.scrollWidth - scrollRef.current.clientWidth - 10);
    };
    el.addEventListener('scroll', check, { passive: true });
    check();
    return () => el.removeEventListener('scroll', check);
  }, [filter]);

  const scroll = (dir) => {
    const el = scrollRef.current;
    if (!el) return;
    // when pinned, the cards follow the page scroll, so move the page instead
    if (pinned) window.scrollBy({ top: dir * 440, behavior: 'smooth' });
    else el.scrollBy({ left: dir * 440, behavior: 'smooth' });
  };

  const inTab = (p, tab) => {
    if (tab === 'best') return BEST_TITLES.has(p.title);
    if (tab === 'all') return true;
    if (tab === 'live') return !!(p.live || p.webstore);
    return (p.cat || '').includes(tab);
  };
  const visible = PROJECTS.filter(p => inTab(p, filter));

  const handlePrev = () => {
    if (!selected) return;
    const idx = visible.findIndex(p => p.title === selected.title);
    const prevIdx = (idx - 1 + visible.length) % visible.length;
    setSelected(visible[prevIdx]);
  };

  const handleNext = () => {
    if (!selected) return;
    const idx = visible.findIndex(p => p.title === selected.title);
    const nextIdx = (idx + 1) % visible.length;
    setSelected(visible[nextIdx]);
  };

  return (
    <section id="projects" ref={sectionRef} className={pinned ? 'proj-pinned' : undefined}>
      <style>{REVEAL_CSS}</style>
      <div className="proj-pin" ref={pinRef}>

      <div className="sec-label proj-sr proj-sr-d0">03 — Selected Work</div>

      <div className="proj-header-row proj-sr proj-sr-d1">
        <h2 className="sec-h">Selected <em>Projects</em></h2>
        <div className="proj-side">
          <div className="pnav-btns">
            <button className="pnav-btn" onClick={() => scroll(-1)} disabled={!canScrollLeft} aria-label="Previous projects">‹</button>
            <button className="pnav-btn" onClick={() => scroll(1)} disabled={!canScrollRight} aria-label="Next projects">›</button>
          </div>
        </div>
      </div>

      <div className="proj-tabs proj-sr proj-sr-d2">
        {TABS.map((tab, ti) => (
          <Fragment key={tab}>
          {ti > 0 && <i className="p-sep" aria-hidden="true" />}
          <button className={`p-tab${filter === tab ? ' active' : ''}`} onClick={() => setFilter(tab)}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{TAB_ICONS[tab]}</svg>
            {TABS_LABELS[tab]}
          </button>
          </Fragment>
        ))}
      </div>

      <div className="tabs-scroll-hint proj-sr proj-sr-d2">
        <span className="pscroll-arrow-anim">←</span>
        swipe tags
        <span className="pscroll-arrow-anim" style={{ animationDelay: '0.5s' }}>→</span>
      </div>

      <div className="pcard-nav proj-sr proj-sr-d3">
        <div className="pscroll-hint">
          <span className="pscroll-arrow-anim">←</span>
          {pinned ? 'scroll to explore' : 'swipe to explore'}
          <span className="pscroll-arrow-anim" style={{ animationDelay: '0.5s' }}>→</span>
        </div>
        <div className="pnav-btns">
          <button className="pnav-btn" onClick={() => scroll(-1)} disabled={!canScrollLeft}>‹</button>
          <button className="pnav-btn" onClick={() => scroll(1)} disabled={!canScrollRight}>›</button>
        </div>
      </div>

      <div className="pcard-scroll" ref={scrollRef} onScroll={(e) => {
        const t = e.currentTarget;
        const max = t.scrollWidth - t.clientWidth;
        if (max <= 0) return;
        if (progressRef.current) progressRef.current.style.width = (t.scrollLeft / max * 100) + '%';
        checkScroll();
      }}>
        <div className="pcard-track">
          {visible.map((p, i) => (
            <article key={p.title} className="pk" style={{ animationDelay: `${i * 0.07}s`, '--acc': accentFor(p), '--n': p.title.trim().length + 4 }}
              role="button" tabIndex={0} aria-label={`${p.title}, view details`}
              onClick={() => setSelected(p)}
              onKeyDown={e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); setSelected(p); } }}>
              <div className="pk-bar">
                <span className="pk-count">Project <b>{projectNo(p)}</b> / {PROJECTS.length}</span>
                <span className="pk-marks">
                  {(p.live || p.webstore) && <span><svg {...INK}><path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z" /><path d="m12 15-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z" /><path d="M9 12H4s.55-3.03 2-4c1.62-1.08 5 0 5 0M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5" /></svg>Launched</span>}
                  {p.cat.includes('freelancer') && <span><svg {...INK}><path d="M3 10.5 12 4l9 6.5" /><rect x="7" y="11" width="10" height="6.5" rx="1" /><path d="M5 20.5h14" /></svg>Freelance</span>}
                </span>
              </div>
              <div className="pk-shot">
                <b aria-hidden="true">{p.title.trim()[0]}</b>
                {p.image && <img src={p.image} alt={p.title} loading="lazy" onError={e => { e.target.style.display = 'none'; }} />}
              </div>
              <p className="pk-band">{p.logo && <img src={p.logo} alt="" loading="lazy" />}<span>{p.subtitle}</span></p>
              <div className="pk-info">
                <p>{cardText(p.overview || p.outcome)}</p>
                <div><b>Tech stack</b>{p.tags.slice(0, 3).map(t => <span key={t}>{t}</span>)}</div>
              </div>
              <div className="pk-end">
                <div className="pk-name"><h3><i aria-hidden="true">{projectNo(p)}</i> {p.title.trim()}<em>.</em></h3></div>
                <span className="pk-go" aria-hidden="true"><svg {...INK}><path d="M7 17 17 7M8.5 7H17v8.5" /></svg></span>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Progress bar */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginTop: 8, padding: '0 24px' }}>
        <div className="scrollbar-track">
          <div ref={progressRef} className="scrollbar-fill" style={{ width: '0%' }} />
        </div>
        <span className="scroll-note">
          {pinned ? 'keep scrolling to see every project' : 'drag or use arrows to explore'}
        </span>
      </div>
      </div>

      {selected && (
        <ProjectModal
          project={selected}
          onClose={() => setSelected(null)}
          index={PROJECTS.findIndex(p => p.title === selected.title)}
          onPrev={handlePrev}
          onNext={handleNext}
        />
      )}
    </section>
  );
}