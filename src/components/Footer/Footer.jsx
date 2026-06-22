import React from 'react';
import { Mail, Heart, ArrowUp } from 'lucide-react';
import GithubIcon from '../icons/GithubIcon';
import LinkedinIcon from '../icons/LinkedinIcon';
import './Footer.css';

export default function Footer() {
  const scrollTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });

  return (
    <footer className="footer">
      <div className="container footer-inner">
        <div className="footer-top">
          {/* Brand */}
          <div className="footer-brand">
            <span className="footer-logo">
              <span className="logo-bracket">&lt;</span>
              Aiyaz
              <span className="logo-bracket">/&gt;</span>
            </span>
            <p className="footer-tagline">
              B.Tech CSE Student · Full-Stack Enthusiast · Lifelong Learner
            </p>
          </div>

          {/* Quick Links */}
          <div className="footer-links">
            <h4 className="footer-links-title">Quick Links</h4>
            {['home', 'about', 'skills', 'projects', 'certifications', 'contact'].map(id => (
              <a
                key={id}
                href={`#${id}`}
                className="footer-link"
                onClick={(e) => { e.preventDefault(); document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' }); }}
              >
                {id.charAt(0).toUpperCase() + id.slice(1)}
              </a>
            ))}
          </div>

          {/* Contact */}
          <div className="footer-contact">
            <h4 className="footer-links-title">Contact</h4>
            <a href="mailto:aiyazahmad049@gmail.com" className="footer-link">
              aiyazahmad049@gmail.com
            </a>
            <a href="tel:+919262249747" className="footer-link">+91 9262249747</a>
            <div className="footer-socials">
              <a href="https://github.com/aiyazahmad049-cmyk" target="_blank" rel="noopener noreferrer" className="footer-social" aria-label="GitHub">
                <GithubIcon size={18} />
              </a>
              <a href="https://www.linkedin.com/in/aiyazahmad/" target="_blank" rel="noopener noreferrer" className="footer-social" aria-label="LinkedIn">
                <LinkedinIcon size={18} />
              </a>
              <a href="mailto:aiyazahmad049@gmail.com" className="footer-social" aria-label="Email">
                <Mail size={18} />
              </a>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <p className="footer-copy">
            © {new Date().getFullYear()} Md Aiyaz Ahmad. Built with <Heart size={12} className="heart" /> in React.
          </p>
          <button className="scroll-top-btn" onClick={scrollTop} aria-label="Scroll to top" id="footer-scroll-top">
            <ArrowUp size={16} />
          </button>
        </div>
      </div>

      {/* Glow */}
      <div className="footer-glow" />
    </footer>
  );
}
