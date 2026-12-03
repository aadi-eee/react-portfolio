import { useState } from 'react';
import { contact } from '../data.js';

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [sent, setSent] = useState(false);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Contact form submitted:', form);
    setSent(true);
    setForm({ name: '', email: '', message: '' });
  };

  return (
    <section>
      <div className="contact-card">
        <div className="contact-inner">
          <span className="contact-stamp">✉ little note, big hello</span>
          <h1 className="contact-title">Let’s make <em>something</em></h1>
          <p className="contact-note">
            Have a question, an idea, or just want to say hi? My inbox is open —
            come find me around the internet.
          </p>
          <div className="contact-links">
            <a className="contact-link" href={`mailto:${contact.email}`}>
              <span className="contact-icon" aria-hidden="true">✉</span>
              <span><span className="contact-label">Email me</span><span className="contact-detail">{contact.email}</span></span>
            </a>
            <a className="contact-link" href={contact.github} target="_blank" rel="noreferrer">
              <span className="contact-icon" aria-hidden="true">✿</span>
              <span><span className="contact-label">GitHub</span><span className="contact-detail">See what I’m building ↗</span></span>
            </a>
            <a className="contact-link" href={contact.instagram} target="_blank" rel="noreferrer">
              <span className="contact-icon" aria-hidden="true">♡</span>
              <span><span className="contact-label">Instagram</span><span className="contact-detail">Find me there ↗</span></span>
            </a>
          </div>
          <div className="contact-form-wrap">
            <h2 className="contact-form-title">Or send me a little note ♡</h2>
            <form onSubmit={handleSubmit}>
              <label htmlFor="contact-name">Your name
                <input id="contact-name" name="name" value={form.name} onChange={handleChange} required />
              </label>
              <label htmlFor="contact-email">Your email
                <input id="contact-email" name="email" type="email" value={form.email} onChange={handleChange} required />
              </label>
              <label htmlFor="contact-message">Your message
                <textarea id="contact-message" name="message" rows="4" value={form.message} onChange={handleChange} required />
              </label>
              <button className="btn" type="submit">Send note ✉</button>
              {sent && <p className="form-status" role="status">Note sent! (Check the console.)</p>}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
