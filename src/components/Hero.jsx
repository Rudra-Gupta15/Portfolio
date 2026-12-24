import { useEffect, useRef, useState } from 'react';

// Defined outside component so the array reference is stable across renders
const ROLES = [
  "Fullstack Developer",
  "Jr. Software Developer (AI/ML)",
  "Chrome Extension Developer",
  "IOT Engineer",
  "Electronics Engineer",
  "Kaggle Dataset & Code Expert"
];

// scrolling tech strip under the hero
const MARQUEE = [
  { label: 'Neural Networks', svg: <><circle cx="5" cy="6" r="2" /><circle cx="5" cy="18" r="2" /><circle cx="12" cy="12" r="2" /><circle cx="19" cy="6" r="2" /><circle cx="19" cy="18" r="2" /><path d="M7 7l3 3.5M7 17l3-3.5M14 10.5 17 7M14 13.5l3 3.5" /></> },
  { label: 'Computer Vision', svg: <><path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z" /><circle cx="12" cy="12" r="3" /></> },
  { label: 'YOLOv8', src: 'https://cdn.simpleicons.org/ultralytics/ffffff' },
  { label: 'Unity 6', src: 'https://cdn.simpleicons.org/unity/ffffff' },
  { label: 'TensorFlow', src: 'https://cdn.simpleicons.org/tensorflow/ffffff' },
  { label: 'Game Development', svg: <><rect x="2" y="7" width="20" height="11" rx="5" /><path d="M7 12.5h4M9 10.5v4M15.5 11.5h.01M17.5 13.5h.01" /></> },
  { label: 'PyTorch', src: 'https://cdn.simpleicons.org/pytorch/ffffff' },
  { label: 'IoT & Embedded', src: 'https://cdn.simpleicons.org/arduino/ffffff' },
  { label: 'CNN-LSTM', svg: <><rect x="3" y="4" width="6" height="16" rx="1.5" /><rect x="11" y="7" width="4" height="10" rx="1" /><path d="M17 12h4M19 10l2 2-2 2" /></> },
];

const ROLE_ICONS = {
  ai: <><path d="M9 3h6M12 3v3"/><rect x="5" y="6" width="14" height="12" rx="3"/><circle cx="9.5" cy="12" r="1.2"/><circle cx="14.5" cy="12" r="1.2"/><path d="M9 21h6"/></>,
  chip: <><rect x="7" y="7" width="10" height="10" rx="1.5"/><path d="M10 3v4M14 3v4M10 17v4M14 17v4M3 10h4M3 14h4M17 10h4M17 14h4"/></>,
  stack: <><path d="M12 3 3 8l9 5 9-5-9-5z"/><path d="m3 13 9 5 9-5"/></>,
  ext: <><path d="M10 4a2 2 0 1 1 4 0v2h4v4h-2a2 2 0 1 0 0 4h2v4h-4v-2a2 2 0 1 0-4 0v2H6v-4h2a2 2 0 1 0 0-4H6V6h4V4z"/></>,
  app: <><rect x="7" y="2.5" width="10" height="19" rx="2.5"/><path d="M11 18.5h2"/></>,
  game: <><path d="M7 9h10a4 4 0 0 1 4 4v1a3 3 0 0 1-5.4 1.8L14.5 14h-5l-1.1 1.8A3 3 0 0 1 3 14v-1a4 4 0 0 1 4-4z"/><path d="M8 11v3M6.5 12.5h3"/><circle cx="16" cy="12" r=".6"/></>,
};

export default function Hero() {
  const canvasRef = useRef(null);

  const [roleIndex, setRoleIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);
  const [text, setText] = useState('');
  const [typingSpeed, setTypingSpeed] = useState(150);

  useEffect(() => {
    const handleType = () => {
      const currentRole = ROLES[roleIndex];
      if (isDeleting) {
        setText(currentRole.substring(0, charIndex - 1));
        setCharIndex(prev => prev - 1);
        setTypingSpeed(50);
      } else {
        setText(currentRole.substring(0, charIndex + 1));
        setCharIndex(prev => prev + 1);
        setTypingSpeed(150);
      }

      if (!isDeleting && charIndex === currentRole.length) {
        setIsDeleting(true);
        setTypingSpeed(2000); // Wait before deleting
      } else if (isDeleting && charIndex === 0) {
        setIsDeleting(false);
        setRoleIndex(prev => (prev + 1) % ROLES.length);
        setTypingSpeed(500); // Wait before typing next
      }
    };

    const timer = setTimeout(handleType, typingSpeed);
    return () => clearTimeout(timer);
  }, [charIndex, isDeleting, roleIndex, typingSpeed]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    let globeCleanup = null;

    // Load Three.js dynamically
    const script = document.createElement('script');
    script.src = 'https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js';
    script.onload = () => { globeCleanup = initGlobe(canvas); };
    document.head.appendChild(script);

    return () => {
      if (globeCleanup) globeCleanup();
      if (document.head.contains(script)) document.head.removeChild(script);
    };
  }, []);

  function initGlobe(canvas) {
    const THREE = window.THREE;
    const W = Math.max(canvas.parentElement.offsetWidth || 400, 300);
    const H = Math.max(canvas.parentElement.offsetHeight || 500, 400);
    canvas.width = W; canvas.height = H;

    const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
    renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
    renderer.setSize(W, H);
    renderer.setClearColor(0x000000, 0);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(45, W / H, 0.1, 100);
    camera.position.set(0, 0, 3.8);

    // Wireframe sphere
    scene.add(new THREE.LineSegments(
      new THREE.EdgesGeometry(new THREE.SphereGeometry(1, 52, 52)),
      new THREE.LineBasicMaterial({ color: 0xa1a1aa, transparent: true, opacity: 0.55 })
    ));

    // Dots
    const dN = 2400, dP = new Float32Array(dN * 3);
    for (let i = 0; i < dN; i++) {
      const p = Math.acos(-1 + 2 * Math.random()), t = Math.random() * Math.PI * 2;
      dP[i * 3] = Math.sin(p) * Math.cos(t); dP[i * 3 + 1] = Math.cos(p); dP[i * 3 + 2] = Math.sin(p) * Math.sin(t);
    }
    const dG = new THREE.BufferGeometry();
    dG.setAttribute('position', new THREE.BufferAttribute(dP, 3));
    scene.add(new THREE.Points(dG, new THREE.PointsMaterial({ color: 0xffffff, size: 0.015, transparent: true, opacity: 1 })));

    // Arcs
    const aN = 200, aP = new Float32Array(aN * 3);
    const arcs = [];
    for (let i = 0; i < aN; i++) arcs.push({ p1: Math.acos(-1 + 2 * Math.random()), t1: Math.random() * Math.PI * 2, p2: Math.acos(-1 + 2 * Math.random()), t2: Math.random() * Math.PI * 2, p: Math.random(), spd: 0.004 + Math.random() * 0.006, h: 0.3 + Math.random() * 0.5 });
    const aG = new THREE.BufferGeometry();
    aG.setAttribute('position', new THREE.BufferAttribute(aP, 3));
    scene.add(new THREE.Points(aG, new THREE.PointsMaterial({ color: 0xffffff, size: 0.03, transparent: true, opacity: 1 })));


    // Stars
    const sN = 600, sP2 = new Float32Array(sN * 3);
    for (let i = 0; i < sN; i++) { sP2[i * 3] = (Math.random() - .5) * 14; sP2[i * 3 + 1] = (Math.random() - .5) * 14; sP2[i * 3 + 2] = (Math.random() - .5) * 14; }
    const sG = new THREE.BufferGeometry();
    sG.setAttribute('position', new THREE.BufferAttribute(sP2, 3));
    scene.add(new THREE.Points(sG, new THREE.PointsMaterial({ color: 0xffffff, size: 0.008, transparent: true, opacity: 0.45 })));

    function ap(p1, t1, p2, t2, h, p) {
      const x1 = Math.sin(p1) * Math.cos(t1), y1 = Math.cos(p1), z1 = Math.sin(p1) * Math.sin(t1);
      const x2 = Math.sin(p2) * Math.cos(t2), y2 = Math.cos(p2), z2 = Math.sin(p2) * Math.sin(t2);
      const mx = (x1 + x2) / 2 * (1 + h), my = (y1 + y2) / 2 * (1 + h), mz = (z1 + z2) / 2 * (1 + h);
      const [ax, ay, az] = p < .5 ? [x1 + (mx - x1) * p * 2, y1 + (my - y1) * p * 2, z1 + (mz - z1) * p * 2] : [mx + (x2 - mx) * (p * 2 - 1), my + (y2 - my) * (p * 2 - 1), mz + (z2 - mz) * (p * 2 - 1)];
      const l = Math.sqrt(ax * ax + ay * ay + az * az) || 1;
      return [ax / l, ay / l, az / l];
    }

    let drag = false, lx = 0, ly = 0, rY = 0, rX = 0, vx = 0, vy = 0;
    canvas.addEventListener('mousedown', e => { drag = true; lx = e.clientX; ly = e.clientY; vx = 0; vy = 0; });
    window.addEventListener('mousemove', e => { if (!drag) return; vx = (e.clientX - lx) * .005; vy = (e.clientY - ly) * .005; rY += vx; rX += vy; lx = e.clientX; ly = e.clientY; });
    window.addEventListener('mouseup', () => drag = false);

    // only animate while the globe is on screen
    let animId = 0, visible = true;
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      if (visible && !animId) loop();
    });
    io.observe(canvas);

    function loop() {
      if (!visible) { animId = 0; return; }
      animId = requestAnimationFrame(loop);
      if (!drag) { vx *= .96; vy *= .96; rY += vx; rX += vy; rY += .003; }
      rX = Math.max(-.6, Math.min(.6, rX));
      scene.children.forEach(c => { if (c.isLineSegments || c.isPoints) c.rotation.set(rX, rY, 0); });
      arcs.forEach((a, i) => { a.p += a.spd; if (a.p > 1) a.p = 0; const [x, y, z] = ap(a.p1, a.t1, a.p2, a.t2, a.h, a.p); aP[i * 3] = x; aP[i * 3 + 1] = y; aP[i * 3 + 2] = z; });
      aG.attributes.position.needsUpdate = true;
      renderer.render(scene, camera);
    }
    loop();

    // keep the globe round when the window / device size changes
    const ro = new ResizeObserver(() => {
      const w = Math.max(canvas.parentElement.offsetWidth || 400, 300);
      const h = Math.max(canvas.parentElement.offsetHeight || 500, 400);
      renderer.setSize(w, h);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
    });
    ro.observe(canvas.parentElement);

    return () => { cancelAnimationFrame(animId); io.disconnect(); ro.disconnect(); };
  }

  const handleNav = (e, href) => {
    e.preventDefault();
    const el = document.getElementById(href.replace('#', ''));
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      <section id="home">
        <div className="hero-left">
          <p className="hero-tag">{text}<span className="hero-cursor">_</span></p>
          <h1 className="hero-name"><span className="fn">Rudra</span>{' '}<span className="gn">Gupta</span></h1>
          <p className="hero-tagline">
            Building intelligent systems, games, browser extensions{' '}<br />
            and full-stack apps that bridge the gap between{' '}<br />
            hardware and artificial intelligence.
          </p>
          <div className="hero-roles hr2">
            {[['Jr. Software Developer', 'ai'], ['Electronics Engineer', 'chip'], ['Full-Stack Developer', 'stack'], ['Extension Developer', 'ext'], ['App Developer', 'app'], ['Game Developer', 'game']].map(([r, k]) => (
              <span key={r} className="hr2-role">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">{ROLE_ICONS[k]}</svg>
                {r}
              </span>
            ))}
          </div>
          <div className="hero-btns hb2">
            <a href="/resume.pdf" download="Rudra_Gupta_Resume.pdf" className="hb2-primary">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 3v12M7 10l5 5 5-5M4 21h16" /></svg>
              Download CV
            </a>
            <a href="#contact" className="hb2-ghost" onClick={e => handleNav(e, '#contact')}>
              Contact Me
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
            </a>
          </div>
          <div className="scroll-cue">
            <div className="scroll-line"></div>
            Scroll
          </div>
        </div>
        <div className="hero-right">
          <canvas ref={canvasRef}></canvas>
          <div className="globe-tip">drag to rotate</div>
        </div>
      </section>

      {/* Marquee */}
      <div className="marquee">
        <div className="marquee-track">
          {[...MARQUEE, ...MARQUEE].map((m, i) => (
            <span key={i} className="mq-item">
              {m.src
                ? <img src={m.src} alt="" loading="lazy" />
                : <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{m.svg}</svg>}
              {m.label}
            </span>
          ))}
        </div>
      </div>
    </>
  );
}
