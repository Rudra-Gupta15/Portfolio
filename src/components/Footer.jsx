import React, { memo, useMemo } from 'react';
import Skyline from './Skyline';

// ============================================================================
// DATA & ICONS
// ============================================================================
const SOCIAL_LINKS = [
  { 
    label: 'Email', 
    href: 'mailto:rudrakumargupta@gmail.com', 
    icon: 'M20 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z' 
  },
  { 
    label: 'LinkedIn', 
    href: 'https://www.linkedin.com/in/rudra-kumar-gupta/', 
    icon: 'M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.32 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.79M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z' 
  },
  { 
    label: 'GitHub', 
    href: 'https://github.com/Rudra-Gupta15', 
    icon: 'M12 2A10 10 0 0 0 2 12c0 4.42 2.87 8.17 6.84 9.5.5.08.66-.23.66-.5v-1.69c-2.77.6-3.36-1.34-3.36-1.34-.46-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.87 1.52 2.34 1.07 2.91.83.09-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.92 0-1.11.38-2 1.03-2.71-.1-.25-.45-1.29.1-2.64 0 0 .84-.27 2.75 1.02.79-.22 1.65-.33 2.5-.33.85 0 1.71.11 2.5.33 1.91-1.29 2.75-1.02 2.75-1.02.55 1.35.2 2.39.1 2.64.65.71 1.03 1.6 1.03 2.71 0 3.82-2.34 4.66-4.57 4.91.36.31.69.92.69 1.85V21c0 .27.16.59.67.5C19.14 20.16 22 16.42 22 12A10 10 0 0 0 12 2z' 
  },
  { 
    label: 'Kaggle', 
    href: 'https://www.kaggle.com/rudrakumargupta', 
    icon: 'M7.5 3.5v17M16.5 8.5 7.6 15.6M11.2 12.8 16.8 20.5', stroke: true 
  },
  {
    label: 'Oudrin Studio',
    href: 'https://oudrin-studio.vercel.app/',
    img: '/images/oudrin-round.png',
  },
];

const Asteroids = memo(() => {
  const streaks = useMemo(() => Array.from({ length: 12 }, (_, i) => ({
    id: i,
    left: Math.random() * 120 - 10,
    top: Math.random() * 45 - 10,
    delay: Math.random() * 10,
    dur: 4 + Math.random() * 5,
    width: 60 + Math.random() * 100,
    opacity: 0.4 + Math.random() * 0.5,
    angle: -30 - Math.random() * 8
  })), []);

  return (
    <div className="meteor-layer">
      {streaks.map(s => (
        <div 
          key={s.id} 
          className="meteor-streak" 
          style={{
            left: `${s.left}%`,
            top: `${s.top}%`,
            width: `${s.width}px`,
            animationDelay: `${s.delay}s`,
            animationDuration: `${s.dur}s`,
            opacity: s.opacity,
            '--angle': `${s.angle}deg`
          }} 
        />
      ))}
    </div>
  );
});

// Car component - sleek sedan, drawn facing right and mirrored for left-facing cars
const Wheel = ({ cx }) => (
  <g>
    <circle cx={cx} cy="48" r="10" fill="#0b0b0f" />
    <circle cx={cx} cy="48" r="10" fill="none" stroke="#1f2937" strokeWidth="1.5" />
    <g className="car-wheel">
      <circle cx={cx} cy="48" r="6.2" fill="#9ca3af" />
      <circle cx={cx} cy="48" r="6.2" fill="none" stroke="#e5e7eb" strokeWidth="0.8" />
      {[0, 72, 144, 216, 288].map(a => (
        <line key={a} x1={cx} y1="48" x2={cx} y2="42.6" stroke="#4b5563" strokeWidth="1.6"
          strokeLinecap="round" transform={`rotate(${a} ${cx} 48)`} />
      ))}
      <circle cx={cx} cy="48" r="1.8" fill="#f3f4f6" />
    </g>
  </g>
);

const Car = ({ bodyColor, windowColor, direction = true }) => {
  const uid = React.useId().replace(/:/g, '');
  const BODY = 'M10 45 Q8 37 15 34 L40 30 Q53 16 71 14 L99 14 Q112 15 123 28 L145 31 Q154 33 153 41 L152 46 Q151 50 147 50 L136 50 A12 12 0 0 0 112 50 L50 50 A12 12 0 0 0 26 50 L14 50 Q10 50 10 45 Z';
  return (
    <svg width="160" height="65" viewBox="0 0 160 65" overflow="visible">
      <defs>
        <linearGradient id={`shine-${uid}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#fff" stopOpacity="0.38" />
          <stop offset="40%" stopColor="#fff" stopOpacity="0.06" />
          <stop offset="70%" stopColor="#000" stopOpacity="0" />
          <stop offset="100%" stopColor="#000" stopOpacity="0.35" />
        </linearGradient>
        <linearGradient id={`glass-${uid}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor={windowColor} stopOpacity="0.85" />
          <stop offset="100%" stopColor="#18181b" stopOpacity="0.9" />
        </linearGradient>
        <radialGradient id={`glow-${uid}`}>
          <stop offset="0%" stopColor="#fef08a" stopOpacity="0.8" />
          <stop offset="100%" stopColor="#fef08a" stopOpacity="0" />
        </radialGradient>
      </defs>

      <g transform={direction ? 'translate(160 0) scale(-1 1)' : undefined}>
        {/* Ground shadow */}
        <ellipse cx="81" cy="58.5" rx="66" ry="3.5" fill="rgba(0,0,0,0.45)" />

        {/* Headlight beam */}
        <path d="M151 37 L186 31 L186 47 Z" fill={`url(#glow-${uid})`} opacity="0.55" className="car-headlight" />

        {/* Body + gloss */}
        <path d={BODY} fill={bodyColor} />
        <path d={BODY} fill={`url(#shine-${uid})`} />

        {/* Windows */}
        <path d="M45 30 Q56 19 70 17 L82 17 L82 30 Z" fill={`url(#glass-${uid})`} />
        <path d="M86 17 L99 17 Q110 18 118 29 L86 30 Z" fill={`url(#glass-${uid})`} />
        <path d="M62 20 L68 17.5 L58 30 L52 30 Z" fill="#fff" opacity="0.18" />
        <path d="M100 18 L105 19 L96 30 L91 30 Z" fill="#fff" opacity="0.15" />

        {/* Chrome belt line + character line */}
        <path d="M42 30.5 L121 30" stroke="#e5e7eb" strokeOpacity="0.45" strokeWidth="0.9" />
        <path d="M14 39 Q80 36 151 39" stroke="#fff" strokeOpacity="0.18" strokeWidth="1" fill="none" />

        {/* Door seam + handles */}
        <line x1="84" y1="30" x2="84" y2="49" stroke="#000" strokeOpacity="0.35" strokeWidth="0.8" />
        <rect x="72" y="34" width="6" height="1.5" rx="0.75" fill="#e5e7eb" opacity="0.7" />
        <rect x="98" y="34" width="6" height="1.5" rx="0.75" fill="#e5e7eb" opacity="0.7" />

        {/* Side mirror */}
        <path d="M116 28 L121 27 L121 30 L117 30 Z" fill={bodyColor} />

        {/* Headlight + tail light */}
        <path d="M145 33 L152 35 L152.5 39 L146 38 Z" fill="#fefce8" className="car-headlight" />
        <path d="M10 36 L14 35 L14 39.5 L9.5 40 Z" fill="#ef4444" />
        <circle cx="11.5" cy="37.5" r="4" fill="#ef4444" opacity="0.25" />

        {/* Bumper trims */}
        <rect x="9" y="44" width="10" height="2" rx="1" fill="#111827" opacity="0.8" />
        <rect x="142" y="44" width="11" height="2" rx="1" fill="#111827" opacity="0.8" />

        <Wheel cx={38} />
        <Wheel cx={124} />
      </g>
    </svg>
  );
};

// Motorbike with rider — drawn facing right, mirrored when direction is true (heading left)
const BikeWheel = ({ cx }) => (
  <g>
    <circle cx={cx} cy="45" r="10.5" fill="#0b0b0f" />
    <g className="car-wheel">
      <circle cx={cx} cy="45" r="6.5" fill="none" stroke="#9ca3af" strokeWidth="1.6" />
      {[0, 60, 120].map(a => (
        <line key={a} x1={cx - 6.5} y1="45" x2={cx + 6.5} y2="45" stroke="#6b7280" strokeWidth="1"
          transform={`rotate(${a} ${cx} 45)`} />
      ))}
      <circle cx={cx} cy="45" r="1.8" fill="#e5e7eb" />
    </g>
  </g>
);

const Bike = ({ bodyColor, riderColor, helmetColor, direction = false }) => {
  const uid = React.useId().replace(/:/g, '');
  return (
    <svg width="100" height="62" viewBox="0 0 100 62" overflow="visible">
      <defs>
        <radialGradient id={`bglow-${uid}`}>
          <stop offset="0%" stopColor="#fef08a" stopOpacity="0.8" />
          <stop offset="100%" stopColor="#fef08a" stopOpacity="0" />
        </radialGradient>
      </defs>
      <g transform={direction ? 'translate(100 0) scale(-1 1)' : undefined}>
        <ellipse cx="51" cy="57" rx="40" ry="3" fill="rgba(0,0,0,0.45)" />
        {/* headlight beam */}
        <path d="M77 29 L112 23 L112 39 Z" fill={`url(#bglow-${uid})`} opacity="0.5" className="car-headlight" />

        <BikeWheel cx={22} />
        <BikeWheel cx={80} />

        {/* swingarm, exhaust, engine */}
        <path d="M22 45 L44 39" stroke="#374151" strokeWidth="3.5" strokeLinecap="round" />
        <path d="M30 41 L56 41" stroke="#9ca3af" strokeWidth="3" strokeLinecap="round" />
        <rect x="40" y="33" width="18" height="10" rx="2.5" fill="#1f2937" />
        {/* front fork + fender */}
        <path d="M68 25 L80 45" stroke="#cbd5e1" strokeWidth="2.6" strokeLinecap="round" />
        <path d="M71 34 Q80 31 88 37" stroke={bodyColor} strokeWidth="2.6" fill="none" strokeLinecap="round" />
        {/* tank + tail */}
        <path d="M34 33 Q40 25 56 26 L67 29 Q62 36 50 36.5 Z" fill={bodyColor} />
        <path d="M34 33 Q40 25 56 26 L60 27" stroke="#fff" strokeOpacity="0.35" strokeWidth="1.2" fill="none" />
        <path d="M20 32 L34 31 L35 35 L22 35 Z" fill={bodyColor} />
        <path d="M27 31 Q36 27.5 47 29.5 L45 32.5 L29 33 Z" fill="#111827" />
        {/* handlebar, headlight, tail light */}
        <path d="M64 23 L70 21" stroke="#e5e7eb" strokeWidth="2" strokeLinecap="round" />
        <circle cx="73" cy="29" r="2.6" fill="#fefce8" className="car-headlight" />
        <rect x="18.5" y="32" width="3" height="2.6" rx="1" fill="#ef4444" />
        <circle cx="20" cy="33.3" r="3.5" fill="#ef4444" opacity="0.25" />

        {/* rider */}
        <path d="M43 30 L53 35 L51 42" stroke="#1e293b" strokeWidth="4.6" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        <path d="M44 29 L51 15" stroke={riderColor} strokeWidth="7.5" strokeLinecap="round" />
        <path d="M51 18 L65 23" stroke={riderColor} strokeWidth="3.8" strokeLinecap="round" />
        <circle cx="54" cy="10" r="6.2" fill={helmetColor} />
        <path d="M55 7.5 Q60.5 8 60 12 L55 12 Z" fill="#18181b" opacity="0.85" />
        <path d="M49.5 8 Q52 4.5 56 4.6" stroke="#fff" strokeOpacity="0.4" strokeWidth="1.2" fill="none" />
      </g>
    </svg>
  );
};

export default function PortfolioFooter() {
  return (
    <footer className="footer-container">
      <style>{`
        * { margin: 0; padding: 0; box-sizing: border-box; }
        
        .footer-container {
          position: relative;
          width: 100%;
          min-height: 700px;
          --walk: 96px;  /* sidewalk strip under the road, where the copyright sits */
          padding-bottom: 0;  /* drop the global footer padding so the copyright sits low on the sidewalk */
          /* night: same black as the page, no separate sky box */
          background: var(--bg, #0a0a0b);
          transition: background 0.8s ease;
          overflow: hidden;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
          /* Fading effect at the top */
          mask-image: linear-gradient(180deg, transparent 0%, black 50px, black 100%);
          -webkit-mask-image: linear-gradient(180deg, transparent 0%, black 50px, black 100%);
        }

        /* light mode: morning sky */
        html.light .footer-container {
          background: linear-gradient(180deg, #ffffff 0%, #eef5fc 45%, #fde7d3 100%);
        }

        /* ── drawn skyline: night (dark mode) / morning (light mode) ── */
        .skyline {
          position: absolute;
          left: 0;
          right: 0;
          bottom: calc(var(--walk) + max(20%, 9.85vw) - 2px);
          height: clamp(190px, 23vw, 350px);
          z-index: 1;
          pointer-events: none;
          /* night palette */
          --sk-f0: #0c1527; --sk-f1: #0e182c;
          --sk-m0: #111d35; --sk-m1: #14223d; --sk-m2: #172744;
          --sk-n0: #182a49; --sk-n1: #1b2f52; --sk-n2: #1e3358;
          --sk-t: #15274a; --sk-edge: #2a4a80;
          --sk-w: #34507f; --sk-on: #ffcf72; --sk-cool: #9fd6ff;
          --sk-ant: #3a4a66; --sk-beacon: #ff4d4d;
          --sk-sun: 0; --sk-cloud: 0;
        }
        html.light .skyline {
          /* morning palette */
          --sk-f0: #d6dfea; --sk-f1: #cdd7e4;
          --sk-m0: #b9c6d6; --sk-m1: #aebdd0; --sk-m2: #a4b4c9;
          --sk-n0: #93a5bc; --sk-n1: #8a9db6; --sk-n2: #8296b0;
          --sk-t: #9fb2ca; --sk-edge: #dfe8f3;
          --sk-w: #e4eef8; --sk-on: #e4eef8; --sk-cool: #e4eef8;
          --sk-ant: #7a8aa0; --sk-beacon: #ff6b6b;
          --sk-sun: 1; --sk-cloud: 1;
        }
        /* night sky layer: moon + stars, fades out in light mode */
        .sk-night {
          position: absolute;
          left: 0; right: 0; top: 40px;
          bottom: calc(var(--walk) + max(20%, 9.85vw) + 120px);
          z-index: 1;
          pointer-events: none;
          opacity: 1;
          transition: opacity 0.8s ease;
        }
        html.light .sk-night { opacity: 0; }
        /* crescent moon (SVG path) with a soft glow */
        .sk-moon {
          position: absolute;
          right: 9%;
          top: 6%;
          width: clamp(54px, 5.5vw, 86px);
          height: auto;
          aspect-ratio: 1;
          transform: rotate(-20deg);
          filter: drop-shadow(0 0 10px rgba(255, 246, 214, 0.45)) drop-shadow(0 0 32px rgba(255, 246, 214, 0.18));
        }
        .sk-star {
          position: absolute;
          border-radius: 50%;
          background: #ffffff;
          box-shadow: 0 0 4px rgba(255, 255, 255, 0.8);
          animation: sk-star ease-in-out infinite;
        }
        @keyframes sk-star { 0%, 100% { opacity: 0.25; } 50% { opacity: 1; } }

        .skyline svg { position: absolute; inset: 0; width: 100%; height: 100%; display: block; }
        .skyline rect, .skyline circle { transition: fill 0.8s ease; }
        .sk-f0 { fill: var(--sk-f0); } .sk-f1 { fill: var(--sk-f1); }
        .sk-m0 { fill: var(--sk-m0); } .sk-m1 { fill: var(--sk-m1); } .sk-m2 { fill: var(--sk-m2); }
        .sk-n0 { fill: var(--sk-n0); } .sk-n1 { fill: var(--sk-n1); } .sk-n2 { fill: var(--sk-n2); }
        .sk-t { fill: var(--sk-t); }
        .sk-edge { fill: var(--sk-edge); opacity: 0.6; }
        .sk-w { fill: var(--sk-w); }
        .sk-w.sk-on { fill: var(--sk-on); }
        .sk-w.sk-on.sk-cool { fill: var(--sk-cool); }
        .sk-tw { animation: sk-twinkle 7s ease-in-out infinite; }
        html.light .sk-tw { animation: none; }
        @keyframes sk-twinkle { 0%, 100% { opacity: 1; } 45% { opacity: 1; } 55% { opacity: 0.15; } 70% { opacity: 1; } }
        .sk-ant { stroke: var(--sk-ant); stroke-width: 2; transition: stroke 0.8s ease; }
        .sk-beacon { fill: var(--sk-beacon); animation: sk-blink 2s ease-in-out infinite; }
        @keyframes sk-blink { 0%, 100% { opacity: 1; } 50% { opacity: 0.15; } }

        .sk-sun {
          position: absolute;
          right: 7%;
          bottom: 78%;
          width: clamp(60px, 7vw, 110px);
          aspect-ratio: 1;
          border-radius: 50%;
          background: radial-gradient(circle, #fff3d6 0%, #ffd79a 55%, #ffc178 100%);
          box-shadow: 0 0 60px 20px rgba(255, 200, 130, 0.45);
          opacity: var(--sk-sun);
          transition: opacity 0.8s ease;
        }
        .sk-clouds { position: absolute; inset: -40% 0 40% 0; opacity: var(--sk-cloud); transition: opacity 0.8s ease; }
        .sk-cloud {
          position: absolute;
          height: 26px;
          border-radius: 26px;
          background: #ffffff;
          box-shadow: 0 6px 18px rgba(120, 150, 190, 0.15);
          animation: sk-drift linear infinite;
        }
        .sk-cloud::before, .sk-cloud::after { content: ''; position: absolute; background: #ffffff; border-radius: 50%; }
        .sk-cloud::before { width: 46%; height: 180%; left: 14%; bottom: 20%; }
        .sk-cloud::after { width: 34%; height: 140%; right: 14%; bottom: 25%; }
        .sk-cloud.c1 { width: 150px; top: 30%; animation-duration: 90s; animation-delay: -10s; }
        .sk-cloud.c2 { width: 110px; top: 48%; animation-duration: 120s; animation-delay: -60s; transform: scale(0.8); }
        .sk-cloud.c3 { width: 190px; top: 18%; animation-duration: 140s; animation-delay: -95s; }
        .sk-cloud.c4 { width: 90px; top: 58%; animation-duration: 100s; animation-delay: -35s; }
        @keyframes sk-drift { from { left: -220px; } to { left: 105%; } }
        @media (prefers-reduced-motion: reduce) {
          .sk-tw, .sk-beacon, .sk-cloud, .sk-star { animation: none; }
        }

        /* centre the copyright pill in the sidewalk strip */
        .footer-container .bottom-bar {
          margin-bottom: 24px;
        }

        .footer-container::before {
          content: none;
        }

        .meteor-layer { 
          position: absolute; 
          inset: 0; 
          pointer-events: none; 
          z-index: 2; 
        }
        
        .meteor-streak {
          position: absolute; 
          height: 1.5px;
          background: linear-gradient(
            90deg, 
            rgba(255, 255, 255, 1) 0%,
            rgba(56, 189, 248, 0.9) 25%,
            rgba(56, 189, 248, 0) 100%
          );
          box-shadow: 0 0 6px rgba(56, 189, 248, 0.6);
          opacity: 0;
          animation: falling-star linear infinite;
          filter: blur(0.2px);
        }
        
        @keyframes falling-star {
          0% { 
            transform: rotate(var(--angle, -35deg)) translateX(0px); 
            opacity: 0; 
          }
          6% { 
            opacity: 1; 
          }
          26% { 
            opacity: 1; 
          }
          32% { 
            transform: rotate(var(--angle, -35deg)) translateX(-1000px); 
            opacity: 0; 
          }
          100% { 
            transform: rotate(var(--angle, -35deg)) translateX(-1000px); 
            opacity: 0; 
          }
        }

        .moon {
          position: absolute;
          top: 60px;
          right: 80px;
          width: 120px;
          height: 120px;
          background: url('images/moon.png') center / cover no-repeat;
          border-radius: 50%;
          box-shadow: 0 0 40px rgba(255, 255, 255, 0.22), 0 0 90px rgba(255, 255, 255, 0.08);
          filter: brightness(1.15) contrast(1.05);
          z-index: 3;
        }

        .moon::before {
          content: '';
          position: absolute;
          width: 100%;
          height: 100%;
          background: radial-gradient(circle at 30% 30%, rgba(255, 255, 255, 0.3) 0%, transparent 50%);
          border-radius: 50%;
        }

        .top-content {
          position: relative; 
          z-index: 20;
          display: flex; 
          flex-direction: column; 
          align-items: center;
          padding-top: 80px;
          padding-bottom: 40px;
        }

        .status-pill {
          background: linear-gradient(135deg, rgba(255, 255, 255, 0.12), rgba(255, 255, 255, 0.04));
          backdrop-filter: blur(14px);
          -webkit-backdrop-filter: blur(14px);
          border: 1px solid rgba(34, 197, 94, 0.35);
          padding: 12px 26px 12px 22px;
          border-radius: 50px;
          font-size: 0.72rem;
          letter-spacing: 2.5px;
          color: #f1f5f9;
          margin-bottom: 32px;
          box-shadow:
            0 8px 30px rgba(0, 0, 0, 0.35),
            0 0 24px rgba(34, 197, 94, 0.12),
            inset 0 1px 0 rgba(255, 255, 255, 0.12);
          text-transform: uppercase;
          font-weight: 600;
          position: relative;
          animation: pulse-glow 3s ease-in-out infinite;
        }

        .status-pill .status-dot {
          position: relative;
          width: 9px;
          height: 9px;
          flex-shrink: 0;
        }

        /* expanding "live" ring around the green dot */
        .status-pill .status-dot::after {
          content: '';
          position: absolute;
          inset: 0;
          border-radius: 50%;
          background: #22c55e;
          animation: status-ping 1.8s cubic-bezier(0, 0, 0.2, 1) infinite;
        }

        @keyframes status-ping {
          0% { transform: scale(1); opacity: 0.7; }
          80%, 100% { transform: scale(2.6); opacity: 0; }
        }

        @keyframes pulse-glow {
          0%, 100% { box-shadow: 0 8px 30px rgba(0, 0, 0, 0.35), 0 0 24px rgba(34, 197, 94, 0.12), inset 0 1px 0 rgba(255, 255, 255, 0.12); }
          50% { box-shadow: 0 8px 30px rgba(0, 0, 0, 0.35), 0 0 34px rgba(34, 197, 94, 0.28), inset 0 1px 0 rgba(255, 255, 255, 0.16); }
        }

        .social-btn-brand img {
          position: relative;
          z-index: 1;
          width: 42px;
          height: 42px;
          border-radius: 50%;
          transition: transform 0.4s ease;
        }

        .social-btn-brand:hover img {
          transform: scale(1.1);
        }

        @keyframes pulse-dot {
          0%, 100% { opacity: 1; transform: translateY(-50%) scale(1); }
          50% { opacity: 0.6; transform: translateY(-50%) scale(1.2); }
        }

        .social-row { 
          display: flex; 
          gap: 18px; 
        }
        
        .social-btn {
          width: 56px; 
          height: 56px; 
          border-radius: 50%;
          background: linear-gradient(
            135deg,
            rgba(255, 255, 255, 0.08) 0%,
            rgba(255, 255, 255, 0.03) 100%
          );
          border: 1.5px solid rgba(255, 255, 255, 0.15);
          color: #e0f2fe; 
          display: flex; 
          align-items: center; 
          justify-content: center;
          transition: all 0.4s cubic-bezier(0.34, 1.56, 0.64, 1);
          cursor: pointer;
          text-decoration: none;
          position: relative;
          overflow: hidden;
        }

        .social-btn::before {
          content: '';
          position: absolute;
          inset: 0;
          background: #f4f4f5;
          opacity: 0;
          transition: opacity 0.4s ease;
        }

        .social-btn svg {
          position: relative;
          z-index: 1;
          transition: all 0.4s ease;
        }
        
        .social-btn:hover {
          border-color: #f4f4f5;
          transform: translateY(-8px) scale(1.05);
          box-shadow: 0 12px 28px rgba(255, 255, 255, 0.15);
        }

        .social-btn:hover::before {
          opacity: 1;
        }

        .social-btn:hover svg {
          color: #0b0b0c;
          transform: scale(1.1);
        }

        .social-btn:active {
          transform: translateY(-6px) scale(1.02);
        }

        /* The road covers the image's ground: 20% of the (bottom-anchored, cover-sized) image height */
        /* The road covers the image's ground: 20% of the (bottom-anchored, cover-sized) image height */
        .road {
          position: absolute;
          left: 0;
          right: 0;
          bottom: 0;
          /* sidewalk + the image's ground (20% of the cover-sized image, which sits var(--walk) up) */
          height: calc(var(--walk) + max(20%, 9.85vw));
          z-index: 14;
          pointer-events: none;
          /* black asphalt, grey curbs, dark pavement */
          background:
            linear-gradient(to top,
              #0a0a0b 0,
              #111113 var(--walk),
              #8a8a90 var(--walk),
              #8a8a90 calc(var(--walk) + 2px),
              #161617 calc(var(--walk) + 2px),
              #1b1b1d calc(100% - 4px),
              #6b6b70 calc(100% - 4px),
              #6b6b70 100%);
        }

        /* subtle asphalt grain */
        .road::before {
          content: '';
          position: absolute;
          left: 0;
          right: 0;
          bottom: calc(var(--walk) + 2px);
          top: 4px;
          background: repeating-linear-gradient(90deg, rgba(255,255,255,0.015) 0 2px, transparent 2px 7px);
        }

        /* white dashed centre line */
        .road-lane {
          position: absolute;
          left: 0;
          right: 0;
          bottom: calc(var(--walk) + (100% - var(--walk)) * 0.46);
          height: 3px;
          background: repeating-linear-gradient(90deg, rgba(255, 255, 255, 0.85) 0 34px, transparent 34px 70px);
          box-shadow: 0 0 6px rgba(255, 255, 255, 0.15);
        }

        .vehicle-stage {
          position: absolute;
          left: 0;
          right: 0;
          top: 0;
          bottom: var(--walk);
          pointer-events: none;
        }
        
        .car { 
          position: absolute; 
          animation: car-drive linear infinite;
          filter: drop-shadow(0 4px 12px rgba(0, 0, 0, 0.6));
          will-change: transform;
        }

        /* far lane (heading left): wheels sit just above the centre line */
        .car-2, .car-4, .bike-2 {
          right: -180px;
          bottom: calc(56% - 7px);
          z-index: 1;
          animation-name: car-drive-right;
        }

        /* near lane (heading right): wheels sit near the front curb */
        .car-1, .car-3, .bike-1 {
          left: -180px;
          bottom: calc(10% - 7px);
          z-index: 2;
          animation-name: car-drive-left;
        }

        .car-1 { animation-duration: 18s; }
        .car-3 { animation-duration: 20s; animation-delay: 7s; }
        .car-2 { animation-duration: 22s; animation-delay: 3s; }
        .car-4 { animation-duration: 24s; animation-delay: 11s; }
        .bike-1 { animation-duration: 13s; animation-delay: 4s; }
        .bike-2 { animation-duration: 15s; animation-delay: 9s; }

        /* the bike svg is a little shorter than a car's, so nudge its baseline */
        .bike { margin-bottom: 3px; }

        /* move with transform (GPU) instead of left/right, which forced a page layout every frame */
        @keyframes car-drive-left {
          from { transform: translateX(0); }
          to { transform: translateX(calc(100vw + 360px)); }
        }

        @keyframes car-drive-right {
          from { transform: translateX(0); }
          to { transform: translateX(calc(-100vw - 360px)); }
        }

        .car-wheel {
          transform-box: fill-box;
          transform-origin: center;
          animation: wheel-spin 0.6s linear infinite;
        }

        @keyframes wheel-spin {
          to { transform: rotate(360deg); }
        }

        .car-headlight {
          animation: headlight-pulse 1.5s ease-in-out infinite;
        }

        @keyframes headlight-pulse {
          0%, 100% { opacity: 0.9; }
          50% { opacity: 1; }
        }


        @media (max-width: 1100px) {
          .footer-container {
            min-height: 500px;
          }

          .top-content {
            padding-top: 60px;
          }

          .status-pill {
            font-size: 0.65rem;
            padding: 10px 24px;
          }

          .social-btn {
            width: 50px;
            height: 50px;
          }

          .social-row {
            gap: 14px;
          }


          .moon {
            width: 80px;
            height: 80px;
            top: 40px;
            right: 40px;
          }
        }

        @media (max-width: 1100px) {
          .footer-container {
            min-height: 450px;
            --walk: 104px;  /* copyright wraps to two lines on phones */
          }

          /* smaller vehicles so they fit the narrower road */
          .car:not(.bike) svg { width: 112px; height: auto; }
          .bike svg { width: 72px; height: auto; }

          .status-pill {
            font-size: 0.6rem;
            padding: 8px 20px;
            letter-spacing: 2px;
          }

          .social-btn {
            width: 46px;
            height: 46px;
          }

          .bottom-bar {
            font-size: 0.75rem;
            padding: 10px 24px;
            margin-bottom: 12px;
          }

          .moon {
            width: 60px;
            height: 60px;
            top: 30px;
            right: 20px;
          }
        }
      `}</style>

      <Skyline />
      <Asteroids />


      <div className="top-content">
        <div className="status-pill">
          <span className="status-dot"></span>
          AVAILABLE FOR NEW PROJECTS
        </div>
        <div className="social-row">
          {SOCIAL_LINKS.map(link => (
            <a 
              key={link.label} 
              href={link.href} 
              target="_blank" 
              rel="noreferrer" 
              className={`social-btn${link.img ? ' social-btn-brand' : ''}`}
              aria-label={link.label}
              title={link.label}
            >
              {link.img ? (
                <img src={link.img} alt="" />
              ) : (
                <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
                  {link.stroke ? <path d={link.icon} fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" /> : <path d={link.icon} />}
                </svg>
              )}
            </a>
          ))}
        </div>
      </div>

      {/* Street: far curb, asphalt with a dashed centre line, near curb + sidewalk */}
      <div className="road">
        <div className="road-lane" />
        <div className="vehicle-stage">
          {/* far lane — heading left */}
          <div className="car car-2">
            <Car bodyColor="#1e40af" windowColor="#0284c7" direction={true} />
          </div>
          <div className="car car-4">
            <Car bodyColor="#15803d" windowColor="#4ade80" direction={true} />
          </div>
          <div className="car bike bike-2">
            <Bike bodyColor="#e11d48" riderColor="#334155" helmetColor="#f8fafc" direction={true} />
          </div>

          {/* near lane — heading right */}
          <div className="car car-1">
            <Car bodyColor="#991b1b" windowColor="#38bdf8" direction={false} />
          </div>
          <div className="car car-3">
            <Car bodyColor="#a16207" windowColor="#fbbf24" direction={false} />
          </div>
          <div className="car bike bike-1">
            <Bike bodyColor="#0ea5e9" riderColor="#7c2d12" helmetColor="#facc15" direction={false} />
          </div>
        </div>
      </div>

      <div className="bottom-bar">
        © {new Date().getFullYear()} <span>Rudra Kumar Gupta</span> · Built & designed solo
      </div>
    </footer>
  );
}