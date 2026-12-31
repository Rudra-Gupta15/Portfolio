import { useState } from 'react';

/*
  About — resume-style layout:
  left: ID badge hanging from a lanyard (photo goes in /public/images/rudra-photo.jpg)
  right: "Hi, I'm Rudra", short intro, Experience / Education & Leadership / What I've Done columns, and tools.
*/

const PHOTO = '/images/rudra-photo.jpg';

const SI = (name, hex = '') => `https://cdn.simpleicons.org/${name}${hex ? `/${hex}` : ''}`;

const EXPERIENCE = [
  { role: 'Jr. Software Developer (AI/ML)', org: 'Prevoyance IT Solutions', when: 'Jul 2026 – present' },
  { role: 'AI/ML Intern', org: 'Prevoyance IT Solutions', when: 'Jan 2026 – Jun 2026' },
  { role: 'Chrome Extension Developer', org: 'Independent · 5 extensions, 8,700+ installs', when: 'present' },
  { role: 'Engineering Intern', org: 'Raj Food Machine', when: '2022 – 2023' },
];

const EDUCATION = [
  { role: 'B.Tech Electronics Engineering', org: 'YCCE Nagpur · 7.77 CGPA', when: '2022 – 2026' },
  { role: 'Published Researcher', org: 'IEEE ICETEMS 2026 · sign language recognition', when: '2026' },
  { role: 'Vice President, ICON Technical Fest', org: 'Sponsorship & operations · YCCE', when: '' },
  { role: 'Class XII, Science', org: 'St. Paul School, Nagpur · 77%', when: '2021 – 2022' },
];

const Ico = ({ children }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{children}</svg>
);

// what I've done: headline results
const DONE = [
  { n: '15+', label: 'Projects built', icon: <Ico><path d="M12 3 3 8l9 5 9-5-9-5z" /><path d="m3 13 9 5 9-5" /></Ico> },
  { n: '8,700+', label: 'Extension installs', icon: <Ico><path d="M12 3v12M7 10l5 5 5-5M4 21h16" /></Ico> },
  { n: '5', label: 'Chrome extensions', icon: <Ico><circle cx="12" cy="12" r="9" /><circle cx="12" cy="12" r="3.6" /><path d="M12 8.4h8.2M8.9 13.8 4.8 6.7M15.1 13.8 11 20.9" /></Ico> },
  { n: 'Top 2.1%', label: 'Kaggle global', icon: <Ico><path d="M7.5 3.5v17M16.5 8.5 7.6 15.6M11.2 12.8 16.8 20.5" /></Ico> },
];

const TOOLS = [
  ['Python', SI('python')], ['PyTorch', SI('pytorch')], ['TensorFlow', SI('tensorflow')], ['OpenCV', SI('opencv')],
  ['React', SI('react')], ['Node.js', SI('nodedotjs')], ['Unity', SI('unity', '000000')], ['Git', SI('git')],
];

function Column({ title, items }) {
  return (
    <div className="ab2-col">
      <h4 className="ab2-col-h">{title}</h4>
      <ul className="ab2-list">
        {items.map(it => (
          <li key={it.role}>
            <b>{it.role}</b>
            <span>{it.org}</span>
            {it.when && <small>{it.when}</small>}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function About() {
  const [photoOk, setPhotoOk] = useState(true);

  return (
    <section id="about">
      <div className="sec-label">01 — About Me</div>

      <div className="ab2">
        {/* ── ID badge on a lanyard ── */}
        <div className="ab2-badge-wrap" aria-hidden="true">
          <div className="ab2-badge">
            <div className="ab2-strap" />
            <div className="ab2-clip"><span /></div>
            <div className="ab2-idcard">
              <div className="ab2-slot" />
              <div className="ab2-photo">
                {photoOk ? (
                  <img src={PHOTO} alt="" onError={() => setPhotoOk(false)} />
                ) : (
                  <div className="ab2-photo-ph">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round"><circle cx="12" cy="8.5" r="4" /><path d="M4 21c1.2-4.2 4.3-6.5 8-6.5s6.8 2.3 8 6.5" /></svg>
                    <span>Photo</span>
                  </div>
                )}
              </div>
              <div className="ab2-id-name">Rudra Kumar Gupta</div>
              <div className="ab2-id-role">Jr. Software Developer · AI/ML</div>
              <div className="ab2-id-bar" />
            </div>
          </div>
        </div>

        {/* ── info ── */}
        <div className="ab2-info">
          <div className="ab2-meta">
            <span className="bio-status"><i />Open to opportunities</span>
            <span>Nagpur, India</span>
          </div>

          <h2 className="ab2-hi">Hi, I'm <span>Rudra</span></h2>
          <p className="ab2-intro">
            Jr. Software Developer (AI/ML) and Electronics Engineer building privacy-first AI, LLM-powered apps,
            computer vision systems, browser extensions and games. I care about clean code, fast performance and
            products that feel effortless to use.
          </p>

          <div className="ab2-cols">
            <Column title="Experience" items={EXPERIENCE} />
            <Column title="Education & Leadership" items={EDUCATION} />
            <div className="ab2-col">
              <h4 className="ab2-col-h">What I've Done</h4>
              <ul className="ab2-done">
                {DONE.map(d => (
                  <li key={d.label}>
                    <span className="ab2-ci">{d.icon}</span>
                    <span className="ab2-done-t"><b>{d.n}</b><small>{d.label}</small></span>
                  </li>
                ))}
              </ul>
              <h4 className="ab2-col-h ab2-tools-h">Tools</h4>
              <div className="ab2-tools">
                {TOOLS.map(([name, src]) => (
                  <span key={name} className="ab2-tool" title={name}><img src={src} alt={name} loading="lazy" /></span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
