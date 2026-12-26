import { useState } from 'react';

export default function Contact() {
  const [form, setForm] = useState({ name: '', subject: '', contact: '', related: 'to hire', customRelated: '', message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const response = await fetch("https://formsubmit.co/ajax/c99e20fd2b9a3c80171b560bf7d31b91", {
        method: "POST",
        headers: { 
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify({
          Name: form.name,
          Subject: form.subject,
          Contact_Info: form.contact,
          Related_To: form.related === 'custom' ? form.customRelated : form.related,
          Message: form.message,
          _subject: form.subject ? `Portfolio: ${form.subject}` : `New message from ${form.name} on Portfolio`
        })
      });

      if (response.ok) {
        alert('Message sent successfully!');
        setForm({ name: '', subject: '', contact: '', related: 'to hire', customRelated: '', message: '' });
      } else {
        alert('Failed to send message. Please try again.');
      }
    } catch (error) {
      console.error(error);
      alert('Error sending message. Please try again later.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const EMAIL = 'rudrakumargupta@gmail.com';
  const [copied, setCopied] = useState(false);
  const copyEmail = () => {
    navigator.clipboard?.writeText(EMAIL).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 1600);
    });
  };
  const set = (k) => (e) => setForm(f => ({ ...f, [k]: e.target.value }));
  const Ico = ({ children }) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{children}</svg>
  );

  return (
    <section id="contact">
      <div className="sec-label">09 — Let's Connect</div>

      <div className="ct-wrap">
        {/* LEFT: form */}
        <form className="ct-form" onSubmit={handleSubmit}>
          <div className="ct-eyebrow">Contact <i /></div>
          <h2 className="ct-title">Let's Build{' '}<br />Something Great</h2>

          <div className="ct-intro-row">
            <p className="ct-intro">
              Got a project, a question, or just want to say hi? I'd love to hear from you.
              Drop a message and I'll get back to you as soon as possible.
            </p>
          </div>

          <div className="ct-grid">
            <div className="ct-field">
              <label>Name</label>
              <input type="text" placeholder="Your name" value={form.name} onChange={set('name')} required />
            </div>
            <div className="ct-field">
              <label>Email / Phone</label>
              <input type="text" placeholder="you@example.com" value={form.contact} onChange={set('contact')} required />
            </div>
          </div>
          <div className="ct-field">
            <label>Subject</label>
            <input type="text" placeholder="What is this about?" value={form.subject} onChange={set('subject')} required />
          </div>
          <div className="ct-field">
            <label>Message</label>
            <textarea placeholder="Tell me more..." value={form.message} onChange={set('message')} required />
          </div>

          <div className="ct-submit-row">
            <button type="submit" className="ct-btn" disabled={isSubmitting}>
              {isSubmitting ? 'Sending…' : <>Send Message <b>→</b></>}
            </button>
            <span className="ct-secure">
              <Ico><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" /><path d="m9 12 2 2 4-4" /></Ico>
              Your information is secure and will never be shared.
            </span>
          </div>
        </form>

        {/* RIGHT: personal contact card */}
        <aside className="ct-card">
          <div className="ct-banner">
            <img className="ct-pic day" src="/images/hero-valley-day.webp" alt="" loading="lazy" />
            <img className="ct-pic night" src="/images/hero-valley-night.webp" alt="" loading="lazy" />
            <div className="ct-hello">
              <b>Rudra Gupta</b>
              <span>Build, learn, ship</span>
            </div>
          </div>

          <ul className="ct-rows">
            <li>
              <Ico><circle cx="12" cy="8" r="4" /><path d="M4 21c1-4 4.5-6 8-6s7 2 8 6" /></Ico>
              <div><small>Name</small><span>Rudra Kumar Gupta</span></div>
            </li>
            <li>
              <Ico><rect x="3" y="7" width="18" height="13" rx="2" /><path d="M9 7V5h6v2M3 12h18" /></Ico>
              <div><small>Role</small><span>Jr. Software Developer (AI/ML)</span></div>
            </li>
            <li>
              <Ico><path d="M12 21s7-6.2 7-12a7 7 0 0 0-14 0c0 5.8 7 12 7 12z" /><circle cx="12" cy="9" r="2.5" /></Ico>
              <div><small>Location</small><span>Nagpur, Maharashtra, India</span></div>
            </li>
            <li>
              <Ico><path d="M6.6 10.8a15 15 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1.1-.3c1.1.4 2.3.6 3.5.6a1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.3.2 2.5.6 3.6a1 1 0 0 1-.3 1z" /></Ico>
              <div><small>Mobile</small><a href="tel:+919075569787">+91 90755 69787</a></div>
            </li>
            <li>
              <Ico><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m3 7 9 6 9-6" /></Ico>
              <div><small>Email</small><a href={`mailto:${EMAIL}`}>{EMAIL}</a></div>
              <button type="button" className="ct-copy" onClick={copyEmail}>
                <Ico><rect x="9" y="9" width="11" height="11" rx="2" /><path d="M5 15V5a1 1 0 0 1 1-1h9" /></Ico>
                {copied ? 'Copied' : 'Copy'}
              </button>
            </li>
            <li className="ct-links-row">
              <Ico><path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1" /></Ico>
              <div>
                <small>Links</small>
                <div className="ct-links">
                  <a href="https://github.com/Rudra-Gupta15" target="_blank" rel="noreferrer">
                    <svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2A10 10 0 0 0 2 12c0 4.42 2.87 8.17 6.84 9.5.5.08.66-.23.66-.5v-1.69c-2.77.6-3.36-1.34-3.36-1.34-.46-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.87 1.52 2.34 1.07 2.91.83.09-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.92 0-1.11.38-2 1.03-2.71-.1-.25-.45-1.29.1-2.64 0 0 .84-.27 2.75 1.02.79-.22 1.65-.33 2.5-.33.85 0 1.71.11 2.5.33 1.91-1.29 2.75-1.02 2.75-1.02.55 1.35.2 2.39.1 2.64.65.71 1.03 1.6 1.03 2.71 0 3.82-2.34 4.66-4.57 4.91.36.31.69.92.69 1.85V21c0 .27.16.59.67.5C19.14 20.16 22 16.42 22 12A10 10 0 0 0 12 2z" /></svg>
                    <span>GitHub<em>/Rudra-Gupta15</em></span>
                  </a>
                  <a href="https://linkedin.com/in/rudra-kumar-gupta" target="_blank" rel="noreferrer">
                    <svg viewBox="0 0 24 24" fill="currentColor"><path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.32 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.79M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" /></svg>
                    <span>LinkedIn<em>/rudra-kumar-gupta</em></span>
                  </a>
                  <a href="https://www.kaggle.com/rudrakumargupta" target="_blank" rel="noreferrer">
                    <svg viewBox="0 0 24 24" fill="none"><path d="M7.5 3.5v17M16.5 8.5 7.6 15.6M11.2 12.8 16.8 20.5" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" /></svg>
                    <span>Kaggle<em>/rudrakumargupta</em></span>
                  </a>
                  <a href="https://oudrin-studio.vercel.app/" target="_blank" rel="noreferrer">
                    <img src="/images/oudrin-round.png" alt="" style={{ width: 22, height: 22, borderRadius: '50%', display: 'block' }} />
                    <span>Oudrin Studio<em>oudrin-studio.vercel.app</em></span>
                  </a>
                </div>
              </div>
            </li>
          </ul>
          <div className="ct-tagline"><i />Building intelligent systems that work in the real world.</div>
        </aside>
      </div>
    </section>
  );
}
