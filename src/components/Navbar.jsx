import { useState, useEffect, useRef } from 'react';

// Home is the logo, Contact is "Let's Talk", and Resume is its own button on the right.
// `covers` lists extra sections that keep a link highlighted.
const NAV_LINKS = [
  { label: 'About',        href: '#about' },
  { label: 'Skills',       href: '#skills' },
  { label: 'Projects',     href: '#projects' },
  { label: 'Experience',   href: '#work' },
  { label: 'Publications', href: '#publications' },
  { label: 'Achievements', href: '#certs', covers: ['achievements'] },
  { label: 'Studio',       href: '#studio-showcase' },
];

export default function Navbar() {
  const [light, setLight] = useState(() => document.documentElement.classList.contains('light'));
  const toggleTheme = () => {
    const next = !light;
    setLight(next);
    document.documentElement.classList.toggle('light', next);
    try { sessionStorage.setItem('theme', next ? 'light' : 'dark'); } catch (e) { /* ignore */ }
  };

  const [scrolled, setScrolled]   = useState(false);
  const progressRef = useRef(null);
  const [active,   setActive]     = useState('home');


  useEffect(() => {
    // runs at most once per frame; the progress bar is moved directly so scrolling doesn't re-render React
    let ticking = false;
    const update = () => {
      ticking = false;
      const scrollY = window.scrollY;
      const total   = document.body.scrollHeight - window.innerHeight;
      if (progressRef.current) {
        progressRef.current.style.width = `${total > 0 ? (scrollY / total) * 100 : 0}%`;
      }
      setScrolled(scrollY > 60);

      const sections = ['home','about','skills','projects','work','publications','certs','achievements','studio-showcase','contact'];
      for (let i = sections.length - 1; i >= 0; i--) {
        const el = document.getElementById(sections[i]);
        if (el && el.getBoundingClientRect().top <= 120) {
          setActive(sections[i]);
          break;
        }
      }
    };
    const onScroll = () => {
      if (!ticking) { ticking = true; requestAnimationFrame(update); }
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleNav = (e, href) => {
    e.preventDefault();
    const el = document.getElementById(href.replace('#', ''));
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      <div id="progress-bar" ref={progressRef} />

      <nav className={`navbar${scrolled ? ' scrolled' : ''}`}>

        {/* ── LOGO IMAGE IN CIRCLE ── */}
        <a href="#home" className="nav-logo-circle" onClick={e => handleNav(e, '#home')}>
          <img src="/images/oudrin-round.png" alt="Rudra Gupta logo, back to top" />
        </a>

        {/* Nav Links */}
        <ul className="nav-links">
          {NAV_LINKS.map(({ label, href, covers = [] }) => {
            const id = href.replace('#', '');
            return (
              <li key={label}>
                <a
                   href={href}
                   className={active === id || covers.includes(active) ? 'active' : ''}
                   onClick={e => handleNav(e, href)}
                  >
                   {label}
                 </a>
              </li>
            );
          })}
        </ul>

        {/* Right side */}
        <div className="nav-right">
          <button type="button" className="mode-toggle" onClick={toggleTheme}
            aria-label={light ? 'Switch to dark mode' : 'Switch to light mode'} title={light ? 'Dark mode' : 'Light mode'}>
            {light ? (
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9z" /></svg>
            ) : (
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="4" /><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" /></svg>
            )}
          </button>
          <a href="/resume.pdf" className="nav-resume" target="_blank" rel="noopener noreferrer">Resume</a>
          <a href="#contact" className="btn-lets-talk" onClick={e => handleNav(e, '#contact')}>
            Let's Talk
          </a>
        </div>

      </nav>
    </>
  );
}
