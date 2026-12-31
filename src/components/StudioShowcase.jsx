import { WORKS } from './Extras';
import OudrinMark from './OudrinMark';

const STUDIO_URL = 'https://oudrin-studio.vercel.app/';
const storeLink = (name) => (WORKS.find(w => w.title === name) || {}).href;

// the eight shipped products shown on the wheel
const PRODUCTS = [
  { name: 'BalanceTab', type: 'Extension', img: 'proj-balancetab.png', logo: 'balancetab', href: storeLink('BalanceTab') },
  { name: 'Snow Run', type: 'Web game', img: 'proj-snow-run.jpg', logo: 'snow-run', href: 'https://snow-run-game.vercel.app/' },
  { name: 'TimeMark', type: 'Extension', img: 'proj-yt-bookmark.png', logo: 'timemark', href: storeLink('TimeMark') },
  { name: 'SpendingLeft', type: 'Android app', img: 'proj-spendingleft.jpg', logo: 'spendingleft', href: `${STUDIO_URL}products` },
  { name: 'Growth Tracker', type: 'Extension', img: 'proj-growth-tracker.png', logo: 'growth-tracker', href: storeLink('Growth Tracker') },
  { name: 'Resume AI', type: 'AI tool', img: 'proj-resumeai.webp', logo: 'resume-ai', href: 'https://resume-ai-analyzer-coral.vercel.app/' },
  { name: 'VaultCraft', type: 'Extension', img: 'proj-vaultcraft.png', logo: 'vaultcraft', href: storeLink('VaultCraft') },
  { name: 'GameValue', type: 'Extension', img: 'proj-gamevalue.png', logo: 'gamevalue', href: storeLink('GameValue') },
];
// shown twice so the wheel has no gap; the second set is hidden from screen readers
const TILES = [...PRODUCTS, ...PRODUCTS];

const STATS = [['5', 'Disciplines'], ['8', 'Products'], ['100%', 'Local-first']];

export default function StudioShowcase() {
  return (
    <section id="studio-showcase">
      <div className="sec-label">08 — Featured Website</div>
      <h2 className="sec-h">Oudrin <em>Studio</em></h2>

      <div className="os">
        <img className="os-site" src="/images/proj-oudrin.webp" alt="" aria-hidden="true" loading="lazy" />
        <div className="os-wheel">
          {TILES.map((p, i) => {
            const copy = i >= PRODUCTS.length;
            return (
              <div className="os-spoke" key={i} style={{ '--a': `${(360 / TILES.length) * i}deg` }} aria-hidden={copy || undefined}>
                <a className="os-tile" href={p.href} target="_blank" rel="noreferrer" tabIndex={copy ? -1 : undefined}>
                  <img className="os-shot" src={`/images/${p.img}`} alt="" />
                  <span className="os-name"><img src={`/images/logos/${p.logo}.png`} alt="" /><span><b>{p.name}</b><small>{p.type}</small></span></span>
                </a>
              </div>
            );
          })}
        </div>
        <div className="os-dome" aria-hidden="true" />

        <div className="os-text">
          <OudrinMark className="os-logo" />
          <h3>Eight products,<br />one studio</h3>
          <p>Chrome extensions, web games, Android apps and AI tools, all built local-first.</p>
          <div className="os-btns">
            <a className="os-main" href={STUDIO_URL} target="_blank" rel="noreferrer">
              <i aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M13 6l6 6-6 6" /></svg></i>
              View studio
            </a>
            <a className="os-all" href={`${STUDIO_URL}products`} target="_blank" rel="noreferrer">All products</a>
          </div>
          <ul className="os-stats">{STATS.map(([n, l]) => <li key={l}><b>{n}</b><span>{l}</span></li>)}</ul>
        </div>
      </div>
    </section>
  );
}
