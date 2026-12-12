import { useState } from 'react';
import { PROFILE } from '../data/vansh';

export default function Contact() {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState({ type: '', text: '' });
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.email.trim() || !formData.message.trim()) {
      setStatus({ type: 'err', text: 'Please fill in your name, email, and message.' });
      return;
    }

    setSubmitting(true);
    setStatus({ type: '', text: '' });

    try {
      const res = await fetch('https://formspree.io/f/mdabebdb', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({ ...formData, _subject: 'New message from portfolio' }),
      });

      if (res.ok) {
        setStatus({ type: 'ok', text: 'Message sent. Thanks for reaching out!' });
        setFormData({ name: '', email: '', message: '' });
      } else {
        setStatus({ type: 'err', text: 'Something went wrong. Please email me directly.' });
      }
    } catch {
      setStatus({ type: 'err', text: 'Network error. Please email me directly.' });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="contact" className="section reveal">
      <div className="wrap">
        <div className="section-head">
          <h2>Contact</h2>
          <span className="section-kicker">Say hello</span>
        </div>
        <div className="contact-grid">
          <div>
            <p>
              Have an opportunity or a project in mind? Send a message and I&apos;ll reply as soon
              as I can.
            </p>
            <ul className="contact-list">
              <li>
                <span>Email</span>
                <a href={`mailto:${PROFILE.email}`}>{PROFILE.email}</a>
              </li>
              <li>
                <span>LinkedIn</span>
                <a href={PROFILE.linkedin} target="_blank" rel="noopener noreferrer">
                  vansh-sharma-678323301
                </a>
              </li>
              <li>
                <span>GitHub</span>
                <a href={PROFILE.github} target="_blank" rel="noopener noreferrer">
                  vansh-sharma-eng
                </a>
              </li>
              <li>
                <span>Location</span>
                <span>{PROFILE.location}</span>
              </li>
            </ul>
            <a href={PROFILE.resumeUrl} download className="btn btn-ghost">
              Download resume
            </a>
          </div>

          <form className="form" onSubmit={handleSubmit} noValidate>
            <div className="field">
              <label htmlFor="name">Name</label>
              <input
                id="name"
                type="text"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                required
              />
            </div>
            <div className="field">
              <label htmlFor="email">Email</label>
              <input
                id="email"
                type="email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                required
              />
            </div>
            <div className="field">
              <label htmlFor="message">Message</label>
              <textarea
                id="message"
                rows={4}
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                required
              />
            </div>
            <button type="submit" className="btn" disabled={submitting}>
              {submitting ? 'Sending...' : 'Send message'}
            </button>
            {status.text && (
              <p className={`form-status ${status.type}`} role="status">
                {status.text}
              </p>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}
