import { useRef } from 'react';
import useScrollStop from '../hooks/useScrollStop';

// Always-visible, plain-text summary of the extensions, so visitors and search engines
// can read what each one does without opening a project card.
const STORE = 'https://chromewebstore.google.com/detail/';
const EXTENSIONS = [
  { name: 'TimeMark', id: 'kdpmjbeocligojphcnadcjobbpbkkbea', logo: 'timemark', tag: 'YouTube timestamp bookmarks',
    text: 'Save any moment in a YouTube video with one click, then jump straight back to it whenever you want.' },
  { name: 'BalanceTab', id: 'nglnanlbnedkffjgncmokibcliabkpki', logo: 'balancetab', tag: 'New tab dashboard',
    text: 'Turns every new tab into a dashboard with search, live weather, notes and games for a quick break.' },
  { name: 'Growth Tracker', id: 'npdkgjbiebohlhaielkmojlaailppjoo', logo: 'growth-tracker', tag: 'Productivity tracker',
    text: 'Grows a live tree from your browsing habits. Block distracting sites and run Pomodoro sessions.' },
  { name: 'VaultCraft', id: 'aeadbbachelnncoamakagcidapdenglb', logo: 'vaultcraft', tag: 'Shopping and price tracker',
    text: 'Keep a list of what you own, compare live prices across stores and plan your monthly buying.' },
  { name: 'GameValue', id: 'obfhccegbcmojihajljanhnnpfikkhii', logo: 'gamevalue', tag: 'Steam deal tracker',
    text: 'Checks real Steam price history and tells you to buy now or wait. Import your wishlist to get deal alerts.' },
];

export default function ExtensionList() {
  const sectionRef = useRef(null);
  const pinRef = useRef(null);
  useScrollStop(sectionRef, pinRef);

  return (
    <section id="extensions" className="extl" ref={sectionRef}>
      <div className="extl-pin" ref={pinRef}>
        <h2 className="extl-h">Chrome extensions by Rudra Gupta</h2>
        <ul className="extl-grid">
          {EXTENSIONS.map(e => (
            <li key={e.name}>
              <a href={STORE + e.id} target="_blank" rel="noreferrer" title={`Add ${e.name} to Chrome`}>
                <img className="extl-logo" src={`/images/logos/${e.logo}.png`} alt="" width="48" height="48" />
                <svg className="extl-arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M2 12h20M15.5 5.5 22 12l-6.5 6.5" /></svg>
                <div>
                  <h3>{e.name}</h3>
                  <span className="extl-tag">{e.tag}</span>
                  <p>{e.text}</p>
                </div>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
