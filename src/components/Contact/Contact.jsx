import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send, CheckCircle, AlertCircle } from 'lucide-react';
import GithubIcon from '../icons/GithubIcon';
import LinkedinIcon from '../icons/LinkedinIcon';
import useReveal from '../../hooks/useReveal';
import './Contact.css';

const contactInfo = [
  { icon: <Mail size={20} />, label: 'Email', value: 'aiyazahmad049@gmail.com', href: 'mailto:aiyazahmad049@gmail.com' },
  { icon: <Phone size={20} />, label: 'Phone', value: '+91 9262249747', href: 'tel:+919262249747' },
  { icon: <MapPin size={20} />, label: 'Location', value: 'Nalanda, Bihar, India', href: null },
];

const socialLinks = [
  { icon: <GithubIcon size={20} />, label: 'GitHub', href: 'https://github.com/aiyazahmad049-cmyk', id: 'contact-github' },
  { icon: <LinkedinIcon size={20} />, label: 'LinkedIn', href: 'https://www.linkedin.com/in/aiyazahmad/', id: 'contact-linkedin' },
  { icon: <Mail size={20} />, label: 'Email', href: 'mailto:aiyazahmad049@gmail.com', id: 'contact-email' },
];

export default function Contact() {
  const ref = useReveal();
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [status, setStatus] = useState(null); // 'sending' | 'success' | 'error'

  const handleChange = (e) => {
    setForm(f => ({ ...f, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('sending');

    // Uses mailto as fallback — replace with EmailJS for real sending
    try {
      const mailtoLink = `mailto:aiyazahmad049@gmail.com?subject=${encodeURIComponent(form.subject || 'Portfolio Contact')}&body=${encodeURIComponent(`Name: ${form.name}\nEmail: ${form.email}\n\n${form.message}`)}`;
      window.location.href = mailtoLink;
      setStatus('success');
      setForm({ name: '', email: '', subject: '', message: '' });
    } catch {
      setStatus('error');
    }

    setTimeout(() => setStatus(null), 4000);
  };

  return (
    <section className="section contact-section" id="contact" ref={ref}>
      <div className="container">
        <div className="section-header">
          <span className="section-tag reveal">Get In Touch</span>
          <h2 className="section-title reveal reveal-delay-1">
            Let's <span>Connect</span>
          </h2>
          <p className="section-desc reveal reveal-delay-2">
            Open to internship opportunities, collaborations, and project discussions.
            Feel free to reach out!
          </p>
        </div>

        <div className="contact-grid">
          {/* Left: Info */}
          <div className="contact-info reveal">
            <h3 className="contact-info-title">Contact Information</h3>
            <p className="contact-info-desc">
              I'm always excited to connect with new people. Whether you're a
              recruiter, fellow developer, or just want to say hello — my inbox
              is always open.
            </p>

            <div className="contact-items">
              {contactInfo.map((c, i) => (
                <div key={i} className="contact-item-card">
                  <div className="contact-item-icon">{c.icon}</div>
                  <div>
                    <div className="contact-item-label">{c.label}</div>
                    {c.href
                      ? <a href={c.href} className="contact-item-value">{c.value}</a>
                      : <span className="contact-item-value">{c.value}</span>
                    }
                  </div>
                </div>
              ))}
            </div>

            <div className="contact-socials">
              {socialLinks.map(s => (
                <a
                  key={s.id}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="contact-social-btn"
                  aria-label={s.label}
                  id={s.id}
                >
                  {s.icon}
                  {s.label}
                </a>
              ))}
            </div>

            {/* Decorative gradient box */}
            <div className="contact-deco" />
          </div>

          {/* Right: Form */}
          <div className="contact-form-wrap glass-card reveal reveal-delay-2">
            <h3 className="contact-form-title">Send a Message</h3>
            <form className="contact-form" onSubmit={handleSubmit} id="contact-form">
              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="contact-name">Name</label>
                  <input
                    type="text"
                    id="contact-name"
                    name="name"
                    placeholder="Your Name"
                    value={form.name}
                    onChange={handleChange}
                    required
                    className="form-input"
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="contact-email">Email</label>
                  <input
                    type="email"
                    id="contact-email"
                    name="email"
                    placeholder="your@email.com"
                    value={form.email}
                    onChange={handleChange}
                    required
                    className="form-input"
                  />
                </div>
              </div>
              <div className="form-group">
                <label htmlFor="contact-subject">Subject</label>
                <input
                  type="text"
                  id="contact-subject"
                  name="subject"
                  placeholder="What's this about?"
                  value={form.subject}
                  onChange={handleChange}
                  className="form-input"
                />
              </div>
              <div className="form-group">
                <label htmlFor="contact-message">Message</label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={5}
                  placeholder="Tell me what you have in mind..."
                  value={form.message}
                  onChange={handleChange}
                  required
                  className="form-input form-textarea"
                />
              </div>

              {status === 'success' && (
                <div className="form-alert success">
                  <CheckCircle size={16} /> Message ready! Your email client will open.
                </div>
              )}
              {status === 'error' && (
                <div className="form-alert error">
                  <AlertCircle size={16} /> Something went wrong. Please try again.
                </div>
              )}

              <button
                type="submit"
                className="btn-primary contact-submit"
                disabled={status === 'sending'}
                id="contact-submit-btn"
              >
                {status === 'sending' ? 'Sending...' : (
                  <><Send size={16} /> Send Message</>
                )}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
