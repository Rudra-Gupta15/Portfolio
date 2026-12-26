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

// moving tech strip under the hero: tools on the first row, skills on the second.
// day / night are the icon colours for the two themes
const TOOLS = [
  { label: 'TensorFlow', logo: 'tensorflow', day: 'FF6F00', night: 'FF8A2B' },
  { label: 'PyTorch', logo: 'pytorch', day: 'EE4C2C', night: 'FF6A4D' },
  { label: 'Unity 6', logo: 'unity', day: '111111', night: 'FFFFFF' },
  { label: 'YOLOv8', logo: 'ultralytics', day: '1B3BD1', night: '8FA5FF' },
  { label: 'IoT & Embedded', logo: 'arduino', day: '00878F', night: '3CC7CF' },
];
const SKILLS = [
  { label: 'Neural Networks', day: '1F62AE', night: '7DB4F0', svg: <><circle cx="5" cy="6" r="2" /><circle cx="5" cy="18" r="2" /><circle cx="12" cy="12" r="2" /><circle cx="19" cy="6" r="2" /><circle cx="19" cy="18" r="2" /><path d="M7 7l3 3.5M7 17l3-3.5M14 10.5 17 7M14 13.5l3 3.5" /></> },
  { label: 'Computer Vision', day: '1E8767', night: '62D0AB', svg: <><path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z" /><circle cx="12" cy="12" r="3" /></> },
  { label: 'Game Development', day: 'C2573A', night: 'F19C7F', svg: <><rect x="2" y="7" width="20" height="11" rx="5" /><path d="M7 12.5h4M9 10.5v4M15.5 11.5h.01M17.5 13.5h.01" /></> },
  { label: 'CNN-LSTM', day: 'B07A00', night: 'F9B000', svg: <><rect x="3" y="4" width="6" height="16" rx="1.5" /><rect x="11" y="7" width="4" height="10" rx="1" /><path d="M17 12h4M19 10l2 2-2 2" /></> },
];
const COPIES = 8;   // even number: the row moves by half its width, then repeats without a jump

const StripRow = ({ items, className }) => (
  <div className="ts-win">
    <div className={`ts-row ${className}`}>
      {Array.from({ length: COPIES }, (_, c) => items.map(m => (
        <span key={`${c}-${m.label}`} className="ts-item" aria-hidden={c > 0 || undefined} style={{ '--day': `#${m.day}`, '--night': `#${m.night}` }}>
          {m.logo ? (
            <>
              <img className="ts-day" src={`https://cdn.simpleicons.org/${m.logo}/${m.day}`} alt="" loading="lazy" />
              <img className="ts-night" src={`https://cdn.simpleicons.org/${m.logo}/${m.night}`} alt="" loading="lazy" />
            </>
          ) : (
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{m.svg}</svg>
          )}
          {m.label}
        </span>
      )))}
    </div>
  </div>
);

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
    // closer on laptops = bigger globe; phones keep the original size
    const camZ = () => (window.innerWidth > 1100 ? 2.95 : 3.8);
    camera.position.set(0, 0, camZ());

    // White orb: the far side is drawn fainter, dots are round.
    // (light mode flips the page colours, so App.css flips the canvas back)
    const dotScale = { value: 1 };
    const setDotScale = (h) => { dotScale.value = h * renderer.getPixelRatio() * 0.5; };
    setDotScale(H);
    const orbMaterial = (isDot, front, back) => new THREE.ShaderMaterial({
      transparent: true, depthWrite: false,
      uniforms: { uScale: dotScale, uFront: { value: front }, uBack: { value: back } },
      vertexShader: `
        ${isDot ? 'attribute float size; uniform float uScale;' : ''}
        varying float vFront;
        void main() {
          vec4 mv = modelViewMatrix * vec4(position, 1.0);
          vFront = smoothstep(-0.15, 0.15, (modelMatrix * vec4(position, 1.0)).z);
          ${isDot ? 'gl_PointSize = size * uScale / -mv.z;' : ''}
          gl_Position = projectionMatrix * mv;
        }`,
      fragmentShader: `
        uniform float uFront; uniform float uBack; varying float vFront;
        void main() {
          float a = mix(uBack, uFront, vFront);
          ${isDot ? 'a *= 1.0 - smoothstep(0.36, 0.5, length(gl_PointCoord - 0.5));' : ''}
          gl_FragColor = vec4(1.0, 1.0, 1.0, a);
        }`,
    });

    // Grid: 17 rings around, 18 circles through the poles
    const grid = [];
    const ring = (at) => { for (let i = 0; i < 96; i++) grid.push(...at(i / 96 * Math.PI * 2), ...at((i + 1) / 96 * Math.PI * 2)); };
    for (let i = 1; i < 18; i++) { const a = i / 18 * Math.PI, y = Math.cos(a), r = Math.sin(a); ring(t => [r * Math.cos(t), y, r * Math.sin(t)]); }
    for (let i = 0; i < 18; i++) { const a = i / 18 * Math.PI; ring(t => [Math.sin(t) * Math.cos(a), Math.cos(t), Math.sin(t) * Math.sin(a)]); }
    const gG = new THREE.BufferGeometry();
    gG.setAttribute('position', new THREE.Float32BufferAttribute(grid, 3));
    scene.add(new THREE.LineSegments(gG, orbMaterial(false, 0.8, 0.28)));

    // Dots
    const dN = 900, dP = new Float32Array(dN * 3), dS = new Float32Array(dN);
    for (let i = 0; i < dN; i++) {
      const p = Math.acos(-1 + 2 * Math.random()), t = Math.random() * Math.PI * 2;
      dP[i * 3] = Math.sin(p) * Math.cos(t); dP[i * 3 + 1] = Math.cos(p); dP[i * 3 + 2] = Math.sin(p) * Math.sin(t);
      dS[i] = 0.018 + Math.random() * 0.014;
    }
    const dG = new THREE.BufferGeometry();
    dG.setAttribute('position', new THREE.BufferAttribute(dP, 3));
    dG.setAttribute('size', new THREE.BufferAttribute(dS, 1));
    scene.add(new THREE.Points(dG, orbMaterial(true, 1, 0.45)));

    // Arcs
    const aN = 90, aP = new Float32Array(aN * 3);
    const arcs = [];
    for (let i = 0; i < aN; i++) arcs.push({ p1: Math.acos(-1 + 2 * Math.random()), t1: Math.random() * Math.PI * 2, p2: Math.acos(-1 + 2 * Math.random()), t2: Math.random() * Math.PI * 2, p: Math.random(), spd: 0.004 + Math.random() * 0.006, h: 0.3 + Math.random() * 0.5 });
    const aG = new THREE.BufferGeometry();
    aG.setAttribute('position', new THREE.BufferAttribute(aP, 3));
    aG.setAttribute('size', new THREE.BufferAttribute(new Float32Array(aN).fill(0.042), 1));
    const aM = new THREE.Points(aG, orbMaterial(true, 1, 0.5));
    aM.frustumCulled = false;
    scene.add(aM);


    function ap(p1, t1, p2, t2, h, p) {
      const x1 = Math.sin(p1) * Math.cos(t1), y1 = Math.cos(p1), z1 = Math.sin(p1) * Math.sin(t1);
      const x2 = Math.sin(p2) * Math.cos(t2), y2 = Math.cos(p2), z2 = Math.sin(p2) * Math.sin(t2);
      const mx = (x1 + x2) / 2 * (1 + h), my = (y1 + y2) / 2 * (1 + h), mz = (z1 + z2) / 2 * (1 + h);
      const [ax, ay, az] = p < .5 ? [x1 + (mx - x1) * p * 2, y1 + (my - y1) * p * 2, z1 + (mz - z1) * p * 2] : [mx + (x2 - mx) * (p * 2 - 1), my + (y2 - my) * (p * 2 - 1), mz + (z2 - mz) * (p * 2 - 1)];
      const l = Math.sqrt(ax * ax + ay * ay + az * az) || 1;
      return [ax / l, ay / l, az / l];
    }

    let drag = false, lx = 0, ly = 0, rY = 0, rX = 0.32, vx = 0, vy = 0;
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
      setDotScale(h);
      camera.position.z = camZ();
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
        <div className="hero-bg" aria-hidden="true">
          <img className="hero-bg-night" src="/images/hero-valley-night.webp" alt="" loading="lazy" />
          <img className="hero-bg-day" src="/images/hero-valley-day.webp" alt="" loading="lazy" />
          {/* moving details, drawn in the pictures' own coordinates (day and night match) */}
          <svg viewBox="0 0 1672 941" preserveAspectRatio="xMidYMax slice">
            <defs>
              <radialGradient id="hb-m"><stop offset="0" stopColor="var(--mist)" stopOpacity=".8" /><stop offset="1" stopColor="var(--mist)" stopOpacity="0" /></radialGradient>
              <radialGradient id="hb-s"><stop offset="0" stopColor="var(--sun)" stopOpacity=".9" /><stop offset="1" stopColor="var(--sun)" stopOpacity="0" /></radialGradient>
              <radialGradient id="hb-l"><stop offset="0" stopColor="#ffc46b" stopOpacity=".9" /><stop offset="1" stopColor="#ffa53a" stopOpacity="0" /></radialGradient>
            </defs>
            <ellipse className="sv-sun" cx="60" cy="40" rx="620" ry="420" fill="url(#hb-s)" />
            <g className="hb-night">
              {[[617, 228], [871, 187], [825, 83], [1201, 175], [768, 86], [1005, 98], [1079, 127], [1201, 89], [962, 214], [690, 204], [760, 391], [1090, 166]].map(([x, y], i) => (
                <circle key={x + y} className="hb-star" cx={x} cy={y} r={i % 3 ? 1.8 : 2.6} fill="#fff" style={{ animationDelay: `${(i * 0.7) % 4}s` }} />
              ))}
              {[[1078, 725], [1156, 718], [1204, 716], [1022, 704], [1282, 722], [1240, 712]].map(([x, y], i) => (
                <circle key={x} className="hb-lamp" cx={x} cy={y} r="13" fill="url(#hb-l)" style={{ animationDelay: `${i * 0.8}s` }} />
              ))}
            </g>
            <g className="sv-mist">
              <ellipse cx="620" cy="712" rx="260" ry="26" fill="url(#hb-m)" />
              <ellipse cx="1120" cy="632" rx="230" ry="22" fill="url(#hb-m)" />
            </g>
            <g className="sv-mist b">
              <ellipse cx="880" cy="600" rx="240" ry="22" fill="url(#hb-m)" />
              <ellipse cx="1500" cy="480" rx="170" ry="18" fill="url(#hb-m)" />
            </g>
            <path className="sv-fall" d="M1341 566V640M1348 560V644M1355 556V642" fill="none" stroke="var(--mist)" strokeWidth="2.6" strokeDasharray="14 20" strokeLinecap="round" opacity=".7" />
            {[[0, 1, 0], [40, 0.8, 0.7], [74, 0.7, 1.3], [14, 0.65, 14], [50, 0.55, 14.7]].map(([x, k, d], i) => (
              <g key={i} transform={`translate(${720 + x} ${420 + i * 15}) scale(${k})`}>
                <g className="hb-bird" style={{ animationDelay: `${d}s` }}>
                  <path d="M0 0Q8-10 15 0Q22-10 30 0" fill="none" stroke="var(--bird)" strokeWidth="2.8" strokeLinecap="round" style={{ animationDelay: `${i * 0.13}s` }} />
                </g>
              </g>
            ))}
          </svg>
        </div>
        <div className="hero-left">
          <p className="hero-tag">{text}<span className="hero-cursor">_</span></p>
          <h1 className="hero-name"><span className="fn">Rudra</span>{' '}<span className="gn">Gupta</span></h1>
          <div className="hx">
            <p className="hx-lead">Building AI That<br />People Actually Use</p>
            <p className="hx-text">
              Building intelligent systems, games and browser extensions that bridge the gap between hardware and artificial intelligence.{' '}<br />
              I take each product from first idea to launch, with privacy built in.
            </p>
            <div className="hx-btns">
              <a href="#contact" className="hx-main" onClick={e => handleNav(e, '#contact')}>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M22 2 11 13M22 2l-7 20-4-9-9-4z" /></svg>
                Start a Project
              </a>
              <a href="#projects" className="hx-more" onClick={e => handleNav(e, '#projects')}>
                <span><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M7 17 17 7M8 7h9v9" /></svg></span>
                Explore My Work
              </a>
            </div>
            <div className="hx-proof">
              <div className="hx-logos">
                {['balancetab', 'timemark', 'gamevalue'].map(n => <img key={n} src={`/images/logos/${n}.png`} alt="" />)}
              </div>
              <p>5 published Chrome extensions with{' '}<br />7,230+ installs around the world.<b>Chrome Web Store</b></p>
            </div>
          </div>
        </div>
        <div className="hero-right">
          <canvas ref={canvasRef}></canvas>
          <div className="globe-tip">drag to rotate</div>
        </div>
      </section>

      {/* Tech strip */}
      <div className="ts">
        <StripRow items={TOOLS} className="ts-tools" />
        <StripRow items={SKILLS} className="ts-skills" />
      </div>
    </>
  );
}
