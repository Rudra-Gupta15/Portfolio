import { useEffect, useState } from 'react';
import {
  ArrowUpRight,
  Cpu,
  Gamepad2,
  Smartphone,
  Puzzle,
  Box,
  Layers,
  ShieldCheck,
  Package,
} from 'lucide-react';

const STUDIO_URL = 'https://oudrin-studio.vercel.app/';

const LOGOS = {
  'BalanceTab': '/images/logos/balancetab.png',
  'TimeMark': '/images/logos/timemark.png',
  'Growth Tracker': '/images/logos/growth-tracker.png',
  'VaultCraft': '/images/logos/vaultcraft.png',
  'GameValue': '/images/logos/gamevalue.png',
  'Snow Run': '/images/logos/snow-run.png',
  'SpendingLeft': '/images/logos/spendingleft.png',
  'Resume AI Analyzer': '/images/logos/resume-ai.png',
  'Oudrin Studio': '/images/logos/oudrin.png',
};

// products whose logo tile opens a live site
const LINKS = {
  'Oudrin Studio': STUDIO_URL,
};

const ROTATE_MS = 5000;

const DISCIPLINES = [
  {
    id: 'extensions',
    label: 'Extensions',
    icon: Puzzle,
    points: [
      ['Sub-50ms', 'Manifest V3 utilities built for daily browser flow'],
      ['Zero accounts', 'no background telemetry, 100% local storage'],
      ['7,230+', 'combined Chrome Web Store installs across 5 extensions'],
    ],
    products: ['BalanceTab', 'TimeMark', 'Growth Tracker', 'VaultCraft', 'GameValue'],
  },
  {
    id: 'games',
    label: 'Web Games',
    icon: Gamepad2,
    points: [
      ['60 FPS', 'HTML5 Canvas games powered by custom Newtonian physics'],
      ['Procedural', 'obstacle logic with responsive keyboard and touch controls'],
      ['Instant', 'browser play with zero heavy game-engine bloat'],
    ],
    products: ['Snow Run'],
  },
  {
    id: 'apps',
    label: 'Mobile Apps',
    icon: Smartphone,
    points: [
      ['Offline-first', 'Android utilities engineered for on-device data privacy'],
      ['Real-time', 'daily safe-to-spend limits and multi-account salary splits'],
      ['Lightweight', 'mobile UI with zero accounts or cloud tracking'],
    ],
    products: ['SpendingLeft'],
  },
  {
    id: 'ai',
    label: 'Web & AI',
    icon: Cpu,
    points: [
      ['Sub-100ms', 'page loads on high-velocity React platforms'],
      ['Dual-engine', 'ATS OCR and private on-device LLM evaluation'],
      ['Adaptive', 'layouts built for phones, laptops, and desktops'],
    ],
    products: ['Resume AI Analyzer', 'Oudrin Studio'],
  },
];

const SHOWCASE_CSS = `
  #studio-showcase {
    position: relative;
    z-index: 2;
  }
  .oudrin-header {
    display: flex;
    align-items: flex-end;
    justify-content: space-between;
    gap: 20px;
    flex-wrap: wrap;
    margin-bottom: 28px;
  }
  .oudrin-header-sub {
    font-size: 13.5px;
    color: var(--muted);
    line-height: 1.65;
    max-width: 390px;
  }
  .oudrin-grid {
    display: grid;
    grid-template-columns: minmax(0, 7fr) minmax(0, 3fr);
    gap: 24px;
    align-items: stretch;
  }

  /* Left: Standalone Browser Card */
  .oudrin-browser {
    display: flex;
    flex-direction: column;
    background: linear-gradient(165deg, rgba(255, 255, 255, 0.05) 0%, rgba(40, 40, 45, 0.22) 100%);
    backdrop-filter: blur(4px);
    -webkit-backdrop-filter: blur(4px);
    border: 1px solid rgba(255, 255, 255, 0.24);
    border-radius: 20px;
    overflow: hidden;
    box-shadow:
      0 24px 56px rgba(0, 0, 0, 0.55),
      0 0 36px rgba(255, 255, 255, 0.08),
      inset 0 1px 0 rgba(255, 255, 255, 0.08);
    transition: transform 0.35s cubic-bezier(0.22, 1, 0.36, 1), border-color 0.3s ease, box-shadow 0.3s ease;
  }
  .oudrin-browser:hover {
    transform: translateY(-4px);
    border-color: rgba(255, 255, 255, 0.45);
    box-shadow:
      0 30px 64px rgba(0, 0, 0, 0.62),
      0 0 44px rgba(255, 255, 255, 0.15),
      inset 0 1px 0 rgba(255, 255, 255, 0.12);
  }
  .oudrin-screen {
    position: relative;
    flex: 1;
    display: block;
    min-height: 310px;
    overflow: hidden;
    background: #0b0b0c;
  }
  .oudrin-screen img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    object-position: center top;
    display: block;
    transition: transform 0.55s cubic-bezier(0.22, 1, 0.36, 1);
  }
  .oudrin-browser:hover .oudrin-screen img {
    transform: scale(1.025);
  }
  .oudrin-screen-overlay {
    position: absolute;
    inset: 0;
    background: linear-gradient(180deg, transparent 58%, rgba(10, 10, 12, 0.88) 100%);
    display: flex;
    align-items: flex-end;
    justify-content: space-between;
    padding: 16px 18px;
    opacity: 0;
    transition: opacity 0.25s ease;
  }
  .oudrin-browser:hover .oudrin-screen-overlay {
    opacity: 1;
  }

  /* Right: Standalone Info Card */
  .oudrin-info-card {
    --acc: #d4d4d8;
    position: relative;
    overflow: hidden;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    gap: 16px;
    background:
      radial-gradient(circle at 92% 8%, rgba(255, 255, 255, 0.08) 0%, transparent 48%),
      radial-gradient(circle at 8% 95%, rgba(255, 255, 255, 0.03) 0%, transparent 48%),
      linear-gradient(155deg, rgba(255, 255, 255, 0.055) 0%, rgba(40, 40, 45, 0.22) 100%);
    border: 1px solid rgba(200, 200, 206, 0.16);
    border-radius: 20px;
    padding: 24px 22px 22px;
    backdrop-filter: blur(4px);
    -webkit-backdrop-filter: blur(4px);
    box-shadow:
      0 24px 56px rgba(0, 0, 0, 0.5),
      0 0 36px rgba(255, 255, 255, 0.04),
      inset 0 1px 0 rgba(255, 255, 255, 0.09);
  }
  .oudrin-info-card::after {
    content: '';
    position: absolute;
    top: -65px;
    right: -65px;
    width: 190px;
    height: 190px;
    border-radius: 50%;
    border: 1px solid rgba(200, 200, 206, 0.1);
    pointer-events: none;
  }
  .oudrin-top-row {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
    flex-wrap: wrap;
  }
  .oudrin-eyebrow {
    display: inline-flex;
    align-items: center;
    gap: 7px;
    font-size: 10.5px;
    font-weight: 700;
    letter-spacing: 0.14em;
    text-transform: uppercase;
    color: var(--gold2);
  }
  .oudrin-rating-pill {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    font-size: 11px;
    font-weight: 600;
    color: #f4f4f5;
    background: rgba(255, 255, 255, 0.05);
    border: 1px solid rgba(255, 255, 255, 0.14);
    padding: 4px 12px;
    border-radius: 999px;
    box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.06);
  }
  .oudrin-card-title {
    font-family: var(--fdisp);
    font-size: clamp(1.4rem, 1.9vw, 1.8rem);
    font-weight: 700;
    letter-spacing: -0.03em;
    color: #ffffff;
    line-height: 1.12;
    margin-top: 6px;
  }
  .oudrin-desc {
    font-size: 12px;
    line-height: 1.5;
    color: rgba(212, 212, 216, 0.75);
    margin-top: 6px;
  }
  .oudrin-tabs {
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    gap: 8px;
    width: 100%;
  }
  .oudrin-tab {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 6px;
    padding: 8px 8px;
    border-radius: 9px;
    font-size: 11px;
    font-weight: 600;
    background: rgba(255, 255, 255, 0.04);
    border: 1px solid rgba(255, 255, 255, 0.1);
    color: var(--soft);
    cursor: pointer;
    white-space: nowrap;
    transition: all 0.2s ease;
  }
  .oudrin-tab:hover {
    color: #ffffff;
    background: rgba(255, 255, 255, 0.08);
    border-color: rgba(255, 255, 255, 0.22);
  }
  .oudrin-tab.active {
    position: relative;
    background: linear-gradient(180deg, rgba(255, 255, 255, 0.1) 0%, rgba(63, 63, 70, 0.22) 100%);
    border-color: rgba(200, 200, 206, 0.45);
    color: #ffffff;
    font-weight: 700;
    box-shadow:
      inset 0 1px 0 rgba(255, 255, 255, 0.1),
      0 6px 18px rgba(20, 20, 22, 0.45);
  }
  .oudrin-tab.active::after {
    content: '';
    position: absolute;
    left: 28%;
    right: 28%;
    bottom: -1px;
    height: 2px;
    border-radius: 999px;
    background: var(--gold2);
    box-shadow: 0 0 8px rgba(255, 255, 255, 0.6);
    transform-origin: left center;
    animation: oudrinProgress var(--rotate-ms, 5000ms) linear forwards;
  }
  /* hovering the card pauses rotation: show the bar full and still */
  .oudrin-info-card.is-paused .oudrin-tab.active::after {
    animation: none;
    transform: scaleX(1);
  }
  @keyframes oudrinProgress {
    from { transform: scaleX(0); }
    to { transform: scaleX(1); }
  }
  @media (prefers-reduced-motion: reduce) {
    .oudrin-tab.active::after { animation: none; }
  }
  .oudrin-features {
    background:
      linear-gradient(180deg, rgba(255, 255, 255, 0.04) 0%, rgba(255, 255, 255, 0.02) 100%);
    border: 1px solid rgba(200, 200, 206, 0.14);
    transition: border-color 0.3s ease, background 0.3s ease;
    border-radius: 14px;
    padding: 13px 14px;
    display: grid;
  }
  .oudrin-panel {
    grid-area: 1 / 1;
    display: flex;
    flex-direction: column;
    gap: 8px;
    visibility: hidden;
    opacity: 0;
    transition: opacity 0.25s ease;
  }
  .oudrin-panel.active {
    visibility: visible;
    opacity: 1;
  }
  .oudrin-features-head {
    display: flex;
    align-items: center;
    gap: 8px;
    padding-bottom: 9px;
    margin-bottom: 2px;
    border-bottom: 1px solid rgba(200, 200, 206, 0.12);
    font-family: var(--fdisp);
    font-size: 10.5px;
    font-weight: 700;
    letter-spacing: 0.14em;
    text-transform: uppercase;
    color: #e4e4e7;
  }
  .oudrin-features-ico {
    display: inline-grid;
    place-items: center;
    width: 22px;
    height: 22px;
    border-radius: 7px;
    background: rgba(200, 200, 206, 0.1);
    border: 1px solid rgba(200, 200, 206, 0.22);
  }
  .oudrin-points {
    list-style: none;
    display: flex;
    flex-direction: column;
    gap: 7px;
    margin: 0;
    padding: 0;
  }
  .oudrin-points li {
    position: relative;
    padding-left: 16px;
    font-size: 11.5px;
    line-height: 1.5;
    color: rgba(200, 200, 206, 0.8);
  }
  /* glowing diamond bullet */
  .oudrin-points li::before {
    content: '';
    position: absolute;
    left: 2px;
    top: 0.55em;
    width: 6px;
    height: 6px;
    transform: rotate(45deg);
    border-radius: 1.5px;
    background: var(--gold2);
    box-shadow: 0 0 8px rgba(255, 255, 255, 0.55);
  }
  .oudrin-points strong {
    font-family: var(--fdisp);
    font-weight: 700;
    color: #ffffff;
    letter-spacing: -0.005em;
  }
  .oudrin-chips {
    display: flex;
    flex-wrap: wrap;
    gap: 10px;
    margin-top: 4px;
  }
  .oudrin-logo {
    position: relative;
    width: 44px;
    height: 44px;
    border-radius: 12px;
    padding: 5px;
    background: rgba(255, 255, 255, 0.05);
    border: 1px solid rgba(200, 200, 206, 0.2);
    box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.06), 0 4px 12px rgba(0, 0, 0, 0.25);
    transition: transform 0.2s ease, border-color 0.2s ease, box-shadow 0.2s ease;
  }
  .oudrin-logo img {
    width: 100%;
    height: 100%;
    object-fit: contain;
    border-radius: 8px;
    display: block;
  }
  .oudrin-logo:hover {
    transform: translateY(-3px);
    border-color: rgba(200, 200, 206, 0.5);
    box-shadow: 0 8px 18px rgba(0, 0, 0, 0.35), 0 0 14px rgba(200, 200, 206, 0.18);
  }
  /* name tooltip on hover */
  .oudrin-logo::after {
    content: attr(data-name);
    position: absolute;
    left: 50%;
    bottom: calc(100% + 8px);
    transform: translate(-50%, 4px);
    padding: 4px 8px;
    border-radius: 6px;
    background: #121214;
    border: 1px solid rgba(200, 200, 206, 0.25);
    color: #e4e4e7;
    font-size: 10px;
    font-weight: 600;
    white-space: nowrap;
    opacity: 0;
    pointer-events: none;
    transition: opacity 0.18s ease, transform 0.18s ease;
    z-index: 5;
  }
  .oudrin-logo:hover::after {
    opacity: 1;
    transform: translate(-50%, 0);
  }
  .oudrin-stats {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 8px;
  }
  .oudrin-stat {
    background: linear-gradient(180deg, rgba(255, 255, 255, 0.04) 0%, rgba(255, 255, 255, 0.015) 100%);
    border: 1px solid rgba(255, 255, 255, 0.09);
    border-radius: 10px;
    padding: 11px 6px;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 2px;
    text-align: center;
    box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.05);
    transition: border-color 0.2s ease, transform 0.2s ease;
  }
  .oudrin-stat:hover {
    border-color: rgba(255, 255, 255, 0.35);
    transform: translateY(-2px);
  }
  .oudrin-stat-val {
    font-family: var(--fdisp);
    font-size: 15px;
    font-weight: 700;
    color: #ffffff;
    line-height: 1.1;
    margin-top: 1px;
  }
  .oudrin-stat-lbl {
    font-size: 8.5px;
    font-weight: 600;
    letter-spacing: 0.06em;
    text-transform: uppercase;
    color: var(--muted);
    line-height: 1.2;
  }
  .oudrin-actions {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 12px;
    width: 100%;
  }
  .oudrin-btn-primary {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 6px;
    padding: 9px 10px;
    border-radius: 10px;
    background: linear-gradient(135deg, var(--gold2) 0%, var(--gold) 100%);
    color: #121214;
    font-size: 11.5px;
    font-weight: 700;
    white-space: nowrap;
    text-decoration: none;
    box-shadow: 0 6px 20px rgba(255, 255, 255, 0.22);
    transition: transform 0.2s ease, box-shadow 0.2s ease;
  }
  .oudrin-btn-primary:hover {
    transform: translateY(-2px);
    box-shadow: 0 10px 26px rgba(255, 255, 255, 0.42);
  }
  .oudrin-btn-secondary {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 6px;
    padding: 8px 10px;
    border-radius: 10px;
    background: rgba(255, 255, 255, 0.04);
    border: 1px solid rgba(255, 255, 255, 0.16);
    color: #f4f4f5;
    font-size: 11.5px;
    font-weight: 600;
    white-space: nowrap;
    text-decoration: none;
    transition: background 0.2s ease, border-color 0.2s ease, transform 0.2s ease;
  }
  .oudrin-btn-secondary:hover {
    background: rgba(255, 255, 255, 0.09);
    border-color: rgba(255, 255, 255, 0.38);
    transform: translateY(-1px);
  }
  @media (max-width: 1100px) {
    .oudrin-grid {
      grid-template-columns: 1fr;
    }
    /* full-width card again: tabs in one row, buttons side by side */
    .oudrin-tabs {
      grid-template-columns: repeat(4, 1fr);
    }
    .oudrin-actions {
      grid-template-columns: 1fr 1fr;
    }
    .oudrin-screen {
      min-height: 220px;
    }
  }
  @media (max-width: 1100px) {
    .oudrin-tabs {
      grid-template-columns: repeat(2, 1fr);
    }
    .oudrin-actions {
      grid-template-columns: 1fr;
    }
    .oudrin-info-card {
      padding: 20px 18px;
    }
  }
`;

export default function StudioShowcase() {
  const [activeId, setActiveId] = useState(DISCIPLINES[0].id);
  const [paused, setPaused] = useState(false);

  // auto-advance to the next discipline every 5s; restarts after a manual pick, pauses on hover
  useEffect(() => {
    if (paused) return undefined;
    const t = setTimeout(() => {
      const i = DISCIPLINES.findIndex(d => d.id === activeId);
      setActiveId(DISCIPLINES[(i + 1) % DISCIPLINES.length].id);
    }, ROTATE_MS);
    return () => clearTimeout(t);
  }, [activeId, paused]);
  const current = DISCIPLINES.find(d => d.id === activeId) || DISCIPLINES[0];

  return (
    <section id="studio-showcase">
      <style>{SHOWCASE_CSS}</style>
      <div className="sec-label">08 — Featured Website</div>

      <div className="oudrin-header">
        <h2 className="sec-h">Oudrin <em>Studio</em></h2>
        <p className="oudrin-header-sub">
          Consumer apps, Chrome extensions, 60 FPS canvas games, and private on-device AI tools — built local-first.
        </p>
      </div>

      <div className="oudrin-grid">
        {/* Left Card: Browser Preview */}
        <div className="oudrin-browser">
          <a
            href={STUDIO_URL}
            target="_blank"
            rel="noreferrer"
            className="oudrin-screen"
            title="Open Oudrin Studio Website"
          >
            <img src="/images/proj-rg-studio.png" alt="Oudrin Studio Website Preview" />
            <div className="oudrin-screen-overlay">
              <span style={{ fontSize: 12, fontWeight: 700, color: '#ffffff' }}>
                Oudrin Studio · Official Website
              </span>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5, fontSize: 11.5, fontWeight: 700, color: '#f4f4f5' }}>
                Open Live <ArrowUpRight size={14} />
              </span>
            </div>
          </a>
        </div>

        {/* Right Card: Studio Info */}
        <div
          className={`oudrin-info-card${paused ? ' is-paused' : ''}`}
          style={{ '--rotate-ms': `${ROTATE_MS}ms` }}
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
        >
          <div>
            <div className="oudrin-top-row">
              <span className="oudrin-eyebrow">
                <Box size={13} color="#e5e7eb" />
                Independent Product Studio
              </span>
            </div>

            <h3 className="oudrin-card-title">Oudrin Studio</h3>
            <p className="oudrin-desc">
              Unified home for 8 shipped products across Chrome Web Store, HTML5 Canvas, Android, and local-first Web AI.
            </p>
          </div>

          <div className="oudrin-tabs">
            {DISCIPLINES.map(d => {
              const Icon = d.icon;
              const isActive = activeId === d.id;
              return (
                <button
                  key={d.id}
                  type="button"
                  className={`oudrin-tab${isActive ? ' active' : ''}`}
                  onClick={() => setActiveId(d.id)}
                >
                  <Icon size={13} color={isActive ? '#d4d4d8' : '#a1a1aa'} />
                  {d.label}
                </button>
              );
            })}
          </div>

          {/* all panels share one grid cell, so the box always keeps the tallest (Extensions) height */}
          <div className="oudrin-features">
            {DISCIPLINES.map(d => (
              <div
                key={d.id}
                className={`oudrin-panel${d.id === current.id ? ' active' : ''}`}
                aria-hidden={d.id !== current.id}
              >
                <div className="oudrin-features-head">
                  <span className="oudrin-features-ico"><Layers size={12} color="#d4d4d8" /></span>
                  {d.label} Highlights
                </div>
                <ul className="oudrin-points">
                  {d.points.map(([key, rest]) => (
                    <li key={key}>
                      <span><strong>{key}</strong> {rest}</span>
                    </li>
                  ))}
                </ul>
                <div className="oudrin-chips">
                  {d.products.map(prod => LINKS[prod] ? (
                    <a key={prod} href={LINKS[prod]} target="_blank" rel="noreferrer"
                      className="oudrin-logo" data-name={prod} title={`Visit ${prod}`}
                      tabIndex={d.id === current.id ? 0 : -1}>
                      <img src={LOGOS[prod]} alt={prod} loading="lazy" />
                    </a>
                  ) : (
                    <span key={prod} className="oudrin-logo" data-name={prod}>
                      <img src={LOGOS[prod]} alt={prod} loading="lazy" />
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <div className="oudrin-stats">
            <div className="oudrin-stat">
              <Layers size={13} color="#e5e7eb" />
              <div className="oudrin-stat-val">5</div>
              <div className="oudrin-stat-lbl">Disciplines</div>
            </div>
            <div className="oudrin-stat">
              <Package size={13} color="#e5e7eb" />
              <div className="oudrin-stat-val">8</div>
              <div className="oudrin-stat-lbl">Products</div>
            </div>
            <div className="oudrin-stat">
              <ShieldCheck size={13} color="#e5e7eb" />
              <div className="oudrin-stat-val">100%</div>
              <div className="oudrin-stat-lbl">Local-First</div>
            </div>
          </div>

          <div className="oudrin-actions">
            <a href={STUDIO_URL} target="_blank" rel="noreferrer" className="oudrin-btn-primary">
              <ArrowUpRight size={14} /> View Studio
            </a>
            <a href={`${STUDIO_URL}products`} target="_blank" rel="noreferrer" className="oudrin-btn-secondary">
              All Products →
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
