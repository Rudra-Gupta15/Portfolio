import { useRef } from 'react';
import usePinnedScroll from '../hooks/usePinnedScroll';
import useAutoScroll from '../hooks/useAutoScroll';
import BuildStage from './BuildStage';

// oldest first: every step adds to the same building
const STEPS = [
  { step: 'Blueprint', date: '2021 – 2022', role: 'Class XII, Science', org: 'St. Paul School, Nagpur',
    desc: 'Set the direction: Science with Computer Science, and my first lines of code.',
    points: ['Maths, Physics, Chemistry, Computers', '77% in the Higher Secondary boards', 'First programming fundamentals', 'Base for an engineering degree'] },
  { step: 'Foundation', date: '2022 – 2026', role: 'B.Tech Electronics', org: 'YCCE Nagpur · 7.77 CGPA',
    desc: 'Laid the base in electronics, then started combining hardware with AI.',
    points: ['VLSI, embedded and digital electronics', 'ASL recognition with YOLOv8 and CNN', 'Paper presented at IEEE ICETEMS 2026', 'Vice President, ICON Technical Fest'] },
  { step: 'First floors', date: '2022 – 2023', role: 'Engineering Intern', org: 'Raj Food Machine',
    desc: 'First real structure: hands-on work with industrial food-processing machines.',
    points: ['Integrated and calibrated sensors', 'Motherboard setup for automation', 'Wiring and electrical troubleshooting', 'Hardware assembly and testing'] },
  { step: 'Frame going up', date: '2025 – 2026', role: 'Game Developer', org: 'Self-directed · Unity 6',
    desc: 'Taught myself Unity and shipped 2 complete games with C# scripting.',
    points: ['2D platformers with real physics', '3D worlds with enemy AI and lighting', 'Levels, menus and game states', 'Procedural generation and shaders'] },
  { step: 'Full frame', date: 'Jan – Jun 2026', role: 'AI/ML Intern', org: 'Prevoyance IT Solutions',
    desc: 'Built LLM and deep learning solutions for real-world problems.',
    points: ['Production-grade LLM and DL solutions', 'Optimized model architectures', 'Research turned into scalable systems', 'End-to-end Python AI pipelines'] },
  { step: 'Walls and glass', date: 'Now', role: 'Chrome Extension Developer', org: 'Independent',
    desc: '5 published extensions used internationally, with 8,700+ installs.',
    points: ['BalanceTab, TimeMark, Growth Tracker', 'VaultCraft and GameValue', 'Design, code, testing and publishing', 'Analytics and regular updates'] },
  { step: 'Final fit-out', date: 'Now', role: 'Founder & Software Architect', org: 'Oudrin Studio',
    desc: 'Independent studio with 8 launched products across 5 disciplines.',
    points: ['Chrome extensions and web games', 'Android apps and web platforms', 'Dual-engine AI tools', 'Local-first, with zero telemetry'] },
  { step: 'Finished product', date: 'Jul 2026 – now', role: 'Jr. Software Developer (AI/ML)', org: 'Prevoyance IT Solutions',
    desc: 'Building production-ready AI/ML software for real-world use cases.',
    points: ['LLM-powered applications', 'Scalable ML pipelines', 'Model performance optimization', 'AI concepts turned into products'] },
];
export default function Experience() {
  const scrollRef = useRef(null);
  const sectionRef = useRef(null);
  const pinRef = useRef(null);
  const fillRef = useRef(null);

  const track = (pos, max) => {
    if (max <= 0) return;
    if (fillRef.current) fillRef.current.style.width = `${(pos / max) * 100}%`;
  };

  // laptops & desktops: the section pins and scrolling down slides the cards sideways
  const pinned = usePinnedScroll(sectionRef, pinRef, scrollRef, { onMove: track });
  // phones/tablets keep the swipe carousel with auto-advance
  useAutoScroll(scrollRef, 5000, { enabled: !pinned });

  // when pinned, the cards follow the page scroll, so move the page instead
  const move = (dir) => {
    const cards = scrollRef.current && scrollRef.current.firstElementChild.children;
    if (!cards) return;
    const by = dir * (cards[1].offsetLeft - cards[0].offsetLeft);
    if (pinned) window.scrollBy({ top: by, behavior: 'smooth' });
    else scrollRef.current.scrollBy({ left: by, behavior: 'smooth' });
  };

  return (
    <section id="work" ref={sectionRef}>
      <div className="pp-pin" ref={pinRef}>
        <div className="sec-label">04 — Professional Path</div>
        <div className="pp-head">
          <div>
            <h2 className="sec-h" style={{ marginBottom: 0 }}>Professional <em>Path</em></h2>
            <p>From the first goal to a finished product: every step adds to the same building.</p>
          </div>
          <div className="pp-nav">
            <button type="button" className="htl-scroll-btn" onClick={() => move(-1)} aria-label="Previous step">‹</button>
            <button type="button" className="htl-scroll-btn" onClick={() => move(1)} aria-label="Next step">›</button>
          </div>
        </div>

        <div className="pp-scroll" ref={scrollRef} onScroll={(e) => { if (!pinned) track(e.currentTarget.scrollLeft, e.currentTarget.scrollWidth - e.currentTarget.clientWidth); }}>
          <div className="pp-track">
            {STEPS.map((s, i) => (
              <article className="pp-card" key={s.role}>
                <div className="pp-pic"><BuildStage stage={i + 1} /><span className="pp-tab">0{i + 1}</span></div>
                <div className="pp-body">
                  <div className="pp-step"><span>{s.step}</span><span>{s.date}</span></div>
                  <h3>{s.role}</h3>
                  <div className="pp-org">{s.org}</div>
                  <p>{s.desc}</p>
                  <ul className="pp-points">{s.points.map(t => <li key={t}>{t}</li>)}</ul>
                </div>
              </article>
            ))}
          </div>
        </div>

        <div className="htl-progress-wrap">
          <div className="htl-progress-track"><div className="htl-progress-fill" ref={fillRef} /></div>
          <span className="htl-hint">{pinned ? 'keep scrolling to finish the building' : 'swipe to finish the building'}</span>
        </div>
      </div>
    </section>
  );
}
