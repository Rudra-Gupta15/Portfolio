import React, { memo, useMemo } from 'react';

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
    icon: 'M9 3v18h3v-6.5l5.5 6.5H21l-6.5-7.5L21 3h-3.5L12 9.5V3H9z' 
  },
  {
    label: 'Oudrin Studio',
    href: 'https://oudrin-studio.vercel.app/',
    img: '/images/oudrin-mark.png',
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
          <stop offset="100%" stopColor="#0f172a" stopOpacity="0.9" />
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

export default function PortfolioFooter() {
  return (
    <footer className="footer-container">
      <style>{`
        * { margin: 0; padding: 0; box-sizing: border-box; }
        
        .footer-container {
          position: relative;
          width: 100%;
          min-height: 580px;
          background: #0a0e27 url('images/background.png') no-repeat center bottom;
          background-size: cover;
          overflow: hidden;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
          /* Fading effect at the top */
          mask-image: linear-gradient(180deg, transparent 0%, black 150px, black 100%);
          -webkit-mask-image: linear-gradient(180deg, transparent 0%, black 150px, black 100%);
        }

        .footer-container::before {
          content: '';
          position: absolute;
          inset: 0;
          background: linear-gradient(
            to bottom,
            rgba(2, 6, 23, 0.3) 0%,
            rgba(2, 6, 23, 0.5) 50%,
            rgba(2, 6, 23, 0.85) 100%
          );
          pointer-events: none;
          z-index: 1;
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
          background: #fef3c7;
          border-radius: 50%;
          box-shadow: 0 0 40px rgba(254, 243, 199, 0.4), inset -20px -20px 40px rgba(0, 0, 0, 0.2);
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
          width: 30px;
          height: 30px;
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
          background: linear-gradient(135deg, #0ea5e9, #06b6d4);
          opacity: 0;
          transition: opacity 0.4s ease;
        }

        .social-btn svg {
          position: relative;
          z-index: 1;
          transition: all 0.4s ease;
        }
        
        .social-btn:hover {
          border-color: #22d3ee;
          transform: translateY(-8px) scale(1.05);
          box-shadow: 
            0 12px 28px rgba(34, 211, 238, 0.4),
            0 0 40px rgba(34, 211, 238, 0.2);
        }

        .social-btn:hover::before {
          opacity: 1;
        }

        .social-btn:hover svg {
          color: #ffffff;
          transform: scale(1.1);
        }

        .social-btn:active {
          transform: translateY(-6px) scale(1.02);
        }

        .vehicle-stage {
          position: absolute; 
          bottom: 82px;
          width: 100%; 
          height: 100px;
          pointer-events: none; 
          z-index: 15;
          overflow: hidden;
        }
        
        .car { 
          position: absolute; 
          animation: car-drive linear infinite;
          filter: drop-shadow(0 4px 12px rgba(0, 0, 0, 0.6));
          will-change: transform;
        }

        .car-1 {
          left: -180px;
          bottom: 22px;
          animation-name: car-drive-left;
          animation-duration: 18s;
        }

        .car-2 {
          right: -180px;
          bottom: 14px;
          animation-name: car-drive-right;
          animation-duration: 22s;
          animation-delay: 3s;
        }

        .car-3 {
          left: -180px;
          bottom: 8px;
          animation-name: car-drive-left;
          animation-duration: 20s;
          animation-delay: 7s;
        }

        .car-4 {
          right: -180px;
          bottom: 18px;
          animation-name: car-drive-right;
          animation-duration: 24s;
          animation-delay: 11s;
        }
        
        @keyframes car-drive-left { 
          from { left: -180px; } 
          to { left: calc(100% + 180px); } 
        }

        @keyframes car-drive-right { 
          from { right: -180px; } 
          to { right: calc(100% + 180px); } 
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


        @media (max-width: 768px) {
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

          .vehicle-stage {
            bottom: 72px;
          }

          .moon {
            width: 80px;
            height: 80px;
            top: 40px;
            right: 40px;
          }
        }

        @media (max-width: 480px) {
          .footer-container {
            min-height: 450px;
          }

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

      <Asteroids />

      {/* Moon */}
      <div className="moon" />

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
                  <path d={link.icon} />
                </svg>
              )}
            </a>
          ))}
        </div>
      </div>

      <div className="vehicle-stage">
        {/* Red Car - Left side */}
        <div className="car car-1">
          <Car 
            bodyColor="#991b1b"
            windowColor="#38bdf8"
            direction={false}
          />
        </div>

        {/* Blue Car - Right side */}
        <div className="car car-2">
          <Car 
            bodyColor="#1e40af"
            windowColor="#0284c7"
            direction={true}
          />
        </div>

        {/* Yellow Car - Left side */}
        <div className="car car-3">
          <Car 
            bodyColor="#a16207"
            windowColor="#fbbf24"
            direction={false}
          />
        </div>

        {/* Green Car - Right side */}
        <div className="car car-4">
          <Car 
            bodyColor="#15803d"
            windowColor="#4ade80"
            direction={true}
          />
        </div>
      </div>

      <div className="bottom-bar">
        © {new Date().getFullYear()} <span>Rudra Kumar Gupta</span> · Built & designed solo
      </div>
    </footer>
  );
}