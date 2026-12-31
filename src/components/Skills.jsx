import SkillsView from './SkillsView';
import AppLayers from './AppLayers';

// Skill badges: each badge is filled with its brand colour `c` (light: true = dark text),
// with the real full-colour logo (Devicon / Simple Icons) on a small white tile. Skills without an official logo use a small drawn icon (GLYPHS).
const DI = name => `https://cdn.jsdelivr.net/gh/devicons/devicon/icons/${name}/${name}-original.svg`;
const SI = (name, hex = '') => `https://cdn.simpleicons.org/${name}${hex ? `/${hex}` : ''}`;

const GLYPHS = {
  // puzzle piece — extension manifest
  manifest: <svg viewBox="0 0 24 24" fill="#2f6fe4"><path d="M20.5 11H19V7c0-1.1-.9-2-2-2h-4V3.5a2.5 2.5 0 0 0-5 0V5H4c-1.1 0-2 .9-2 2v3.8h1.5a2.7 2.7 0 0 1 0 5.4H2V20c0 1.1.9 2 2 2h3.8v-1.5a2.7 2.7 0 0 1 5.4 0V22H17c1.1 0 2-.9 2-2v-4h1.5a2.5 2.5 0 0 0 0-5z" /></svg>,
  // Chrome Web Store: store bag with the Chrome ball rising from the bottom (the official one-colour icon is hard to read this small)
  webstore: <svg viewBox="0 0 24 24"><path d="M1.5 5a2 2 0 0 1 2-2h17a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-17a2 2 0 0 1-2-2z" fill="#c9d8f2" /><rect x="8" y="5.4" width="8" height="2.4" rx="1.2" fill="#fff" /><path d="M12 21 5.6 14.6A9 9 0 0 1 18.4 14.6z" fill="#EA4335" /><path d="M12 21H3a9 9 0 0 1 2.6-6.4z" fill="#34A853" /><path d="M12 21h9a9 9 0 0 0-2.6-6.4z" fill="#FBBC05" /><path d="M7.4 21a4.6 4.6 0 0 1 9.2 0z" fill="#fff" /><path d="M8.6 21a3.4 3.4 0 0 1 6.8 0z" fill="#4285F4" /></svg>,
  // storage drum — chrome.storage
  storage: <svg viewBox="0 0 24 24" fill="none" stroke="#1f6b45" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><ellipse cx="12" cy="6" rx="7.5" ry="2.8" /><path d="M4.5 6v12c0 1.5 3.4 2.8 7.5 2.8s7.5-1.3 7.5-2.8V6M4.5 12c0 1.5 3.4 2.8 7.5 2.8s7.5-1.3 7.5-2.8" /></svg>,
  // sparkle — large language models
  llm: <svg viewBox="0 0 24 24" fill="#9333ea"><path d="M12 2l2.2 6.3L20.5 10l-6.3 2.2L12 18.5l-2.2-6.3L3.5 10l6.3-1.7z" /><path d="M19 15l.9 2.3 2.1.7-2.1.8L19 21l-.9-2.2-2.1-.8 2.1-.7z" opacity=".75" /></svg>,
  // chat bubble — natural language processing
  nlp: <svg viewBox="0 0 24 24" fill="none" stroke="#2563eb" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.4A8 8 0 1 1 21 12z" /><path d="M8.5 11h7M8.5 14h4.5" /></svg>,
  // terminal prompt — prompt engineering
  prompt: <svg viewBox="0 0 24 24" fill="none" stroke="#a16207" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="4" width="18" height="16" rx="3" /><path d="M7 10l3 2.5L7 15M12.5 15H17" /></svg>,
  // Kaggle "K" mark (the official icon is a wordmark, too small at chip size)
  kaggle: <svg viewBox="0 0 24 24" fill="#0ea5e9"><path d="M7 3h3v8.2L16.6 3H20l-7 8.6L20.4 21h-3.7l-5.2-6.9L10 15.8V21H7z" /></svg>,
  // app window — Tkinter desktop GUI
  tkinter: <svg viewBox="0 0 24 24" fill="none" stroke="#a16207" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="4" width="18" height="16" rx="2.5" /><path d="M3 9h18" /><circle cx="6.5" cy="6.5" r=".6" fill="#a16207" /><circle cx="9" cy="6.5" r=".6" fill="#a16207" /><path d="M7 13h6M7 16h4" /></svg>,
};

// Badge colours (`c`) are a hand-picked deep shade of each brand, so white text always reads well.
const BADGES = [
  { title: 'Programming Languages', items: [
    { label: 'Python', icon: DI('python'), c: '#2b5f8e' },
    { label: 'C', icon: DI('c'), c: '#3d4f8a' },
    { label: 'C++', icon: DI('cplusplus'), c: '#0b4f86' },
    { label: 'C#', icon: DI('csharp'), c: '#6a2c80' },
    { label: 'HTML5', icon: DI('html5'), c: '#b13d1c' },
    { label: 'CSS3', icon: DI('css3'), c: '#1d5aa0' },
    { label: 'JavaScript', icon: DI('javascript'), c: '#a8860c' },
    { label: 'SQL', icon: SI('postgresql'), c: '#335a85' },
  ]},
  { title: 'AI & Computer Vision', items: [
    { label: 'TensorFlow', icon: DI('tensorflow'), c: '#c05a0a' },
    { label: 'PyTorch', icon: DI('pytorch'), c: '#a93220' },
    { label: 'OpenCV', icon: DI('opencv'), c: '#5333b0' },
    { label: 'Keras', icon: DI('keras'), c: '#9b1c1c' },
    { label: 'NumPy', icon: DI('numpy'), c: '#1f6e8c' },
    { label: 'Pandas', icon: SI('pandas', '150458'), c: '#3a2472' },
    { label: 'YOLOv8', icon: SI('ultralytics'), c: '#0f7c86' },
    { label: 'LLM', glyph: 'llm', c: '#7a33b5' },
    { label: 'NLP', glyph: 'nlp', c: '#2456b0' },
    { label: 'Prompt Eng.', glyph: 'prompt', c: '#8f6a14' },
  ]},
  { title: 'Web & Backend', items: [
    { label: 'React', icon: DI('react'), c: '#1a7690' },
    { label: 'Node.js', icon: DI('nodejs'), c: '#3f7a2c' },
    { label: 'Flask', icon: SI('flask', '000000'), c: '#3b4250' },
    { label: 'MySQL', icon: DI('mysql'), c: '#10627e' },
    { label: 'Tkinter', glyph: 'tkinter', c: '#8a6d12' },
    { label: 'Anaconda', icon: DI('anaconda'), c: '#2f7a2a' },
  ]},
  { title: 'Extension Development', items: [
    { label: 'Chrome Ext.', icon: DI('chrome'), c: '#a8322a' },
    { label: 'Manifest V3', glyph: 'manifest', c: '#2456b0' },
    { label: 'Storage API', glyph: 'storage', c: '#1f6b45' },
    { label: 'Web Store', glyph: 'webstore', c: '#30363d' },
  ]},
  { title: 'Mobile Development', items: [
    { label: 'Android', icon: DI('android'), c: '#2e8045' },
    { label: 'React Native', icon: DI('react'), c: '#164e63' },
    { label: 'Expo', icon: SI('expo', '000020'), c: '#2c313c' },
    { label: 'App Store', icon: SI('appstore'), c: '#0c63b8' },
  ]},
  { title: 'Tools & Platforms', items: [
    { label: 'Git', icon: DI('git'), c: '#bf3d1e' },
    { label: 'GitHub', icon: SI('github', '181717'), c: '#30363d' },
    { label: 'VS Code', icon: DI('vscode'), c: '#0b62a8' },
    { label: 'Jupyter', icon: DI('jupyter'), c: '#c2571a' },
    { label: 'Google Colab', icon: DI('googlecolab'), c: '#b5770a' },
    { label: 'Kaggle', glyph: 'kaggle', c: '#0b74a6' },
    { label: 'Arduino', icon: DI('arduino'), c: '#00787f' },
    { label: 'Cloudflare', icon: DI('cloudflare'), c: '#c4620e' },
    { label: 'ngrok', icon: SI('ngrok', '1f1e37'), c: '#2e2c52' },
    { label: 'Postman', icon: DI('postman'), c: '#c24a1f' },
  ]},
];


export default function Skills() {
  return (
    <section id="skills">
      <div className="sec-label">02 — Capabilities</div>
      <h2 className="sec-h">Skills & <em>Technologies</em></h2>

      <div className="skills-wrap">
        <div className="skills-left">
            {BADGES.map(group => (
              <div className="badge-group" key={group.title}>
                <div className="badge-group-title">{group.title}</div>
                <div className="badge-row">
                  {group.items.map(b => (
                    <div key={b.label} className="badge" style={{ '--bc': b.c }}>
                      <span className="badge-logo">
                        {b.glyph ? GLYPHS[b.glyph] : (
                          <img src={b.icon} alt="" loading="lazy" onError={(e) => { e.currentTarget.style.display = 'none'; }} />
                        )}
                      </span>
                      {b.label}
                    </div>
                  ))}
                </div>
              </div>
            ))}
        </div>

        <div className="skills-right">
          <h3 className="badge-group-title">My Journey of Skills</h3>
          <SkillsView />
          <AppLayers />
        </div>
      </div>

    </section>
  );
}
