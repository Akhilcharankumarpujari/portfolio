import React, { useState } from 'react';
import { personalInfo, socialLinks } from '../data/portfolioData';
import { SocialIcon } from './Icons';

export default function Contact() {
  const [form, setForm] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [status, setStatus] = useState('idle');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (status !== 'idle') return;
    setStatus('sending');
    setTimeout(() => {
      setStatus('sent');
    }, 1200);
  };

  return (
    <section id="contact">
      <div className="sec-eyebrow reveal">Get in Touch</div>
      <h2 className="sec-title reveal">Let&apos;s Build Something</h2>
      <p className="sec-sub reveal">{personalInfo.contactSubtitle}</p>

      <div className="contact-grid">
        <div className="reveal">
          <div className="contact-info-item">
            <div className="contact-info-icon">
              <SocialIcon name="mail" size={18} />
            </div>
            <div>
              <div className="contact-info-label">Email</div>
              <div className="contact-info-val">
                <a href={`mailto:${personalInfo.email}`}>{personalInfo.email}</a>
              </div>
            </div>
          </div>

          <div className="contact-info-item">
            <div className="contact-info-icon">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 13.1a19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 3.6 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 9.91a16 16 0 0 0 6.29 6.29l1.28-.93a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" />
              </svg>
            </div>
            <div>
              <div className="contact-info-label">Phone</div>
              <div className="contact-info-val">
                <a href={personalInfo.phoneHref}>{personalInfo.phone}</a>
              </div>
            </div>
          </div>

          <div className="contact-info-item">
            <div className="contact-info-icon">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                <circle cx="12" cy="10" r="3" />
              </svg>
            </div>
            <div>
              <div className="contact-info-label">Location</div>
              <div className="contact-info-val">{personalInfo.location}</div>
            </div>
          </div>

          <div className="social-row">
            {socialLinks
              .filter((item) => item.id !== 'email')
              .map((item) => (
                <a
                  key={item.id}
                  href={item.href}
                  target={item.external ? '_blank' : undefined}
                  rel={item.external ? 'noreferrer' : undefined}
                  download={item.download}
                  className="social-btn"
                >
                  <SocialIcon name={item.icon} size={14} />
                  {item.label}
                </a>
              ))}
          </div>
        </div>

        <div className="reveal reveal-d1">
          <form className="contact-form" onSubmit={handleSubmit}>
            <div className="form-row">
              <div className="field">
                <label htmlFor="contact-name">Full Name</label>
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  placeholder="Your name"
                  value={form.name}
                  onChange={handleChange}
                  required
                />
              </div>
              <div className="field">
                <label htmlFor="contact-email">Email Address</label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  placeholder="your@email.com"
                  value={form.email}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>
            <div className="field">
              <label htmlFor="contact-subject">Subject</label>
              <input
                id="contact-subject"
                name="subject"
                type="text"
                placeholder="What's this about?"
                value={form.subject}
                onChange={handleChange}
              />
            </div>
            <div className="field">
              <label htmlFor="contact-message">Message</label>
              <textarea
                id="contact-message"
                name="message"
                placeholder="Tell me about your project or opportunity…"
                value={form.message}
                onChange={handleChange}
                required
              />
            </div>
            <button type="submit" className="form-submit" disabled={status !== 'idle'}>
              {status === 'sending'
                ? 'Sending…'
                : status === 'sent'
                ? 'Sent!'
                : 'Send Message →'}
            </button>
            {status === 'sent' && (
              <p className="form-note">Message sent! I&apos;ll get back to you soon.</p>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}
