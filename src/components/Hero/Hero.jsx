import React, { useEffect, useState } from 'react';
import { Mail, ArrowDown } from 'lucide-react';
import GithubIcon from '../icons/GithubIcon';
import LinkedinIcon from '../icons/LinkedinIcon';
import aiyazPhoto from '../../assets/aiyaz.jpg';
import './Hero.css';

const roles = [
  'B.Tech CSE Student',
  'Full-Stack Developer',
  'Problem Solver',
  'Open Source Enthusiast',
];

export default function Hero() {
  const [roleIndex, setRoleIndex] = useState(0);
  const [displayed, setDisplayed] = useState('');
  const [deleting, setDeleting] = useState(false);
  const [charIndex, setCharIndex] = useState(0);

  // Trigger reveal animations since Hero is always in viewport on load
  useEffect(() => {
    const timer = setTimeout(() => {
      const section = document.getElementById('home');
      if (section) {
        const revealEls = section.querySelectorAll('.reveal');
        revealEls.forEach((el, i) => {
          setTimeout(() => el.classList.add('visible'), i * 120);
        });
      }
    }, 200);
    return () => clearTimeout(timer);
  }, []);

  // Typing animation
  useEffect(() => {
    const currentRole = roles[roleIndex];
    let timeout;

    if (!deleting && charIndex < currentRole.length) {
      timeout = setTimeout(() => {
        setDisplayed(currentRole.slice(0, charIndex + 1));
        setCharIndex(c => c + 1);
      }, 80);
    } else if (!deleting && charIndex === currentRole.length) {
      timeout = setTimeout(() => setDeleting(true), 2000);
    } else if (deleting && charIndex > 0) {
      timeout = setTimeout(() => {
        setDisplayed(currentRole.slice(0, charIndex - 1));
        setCharIndex(c => c - 1);
      }, 40);
    } else if (deleting && charIndex === 0) {
      setDeleting(false);
      setRoleIndex(r => (r + 1) % roles.length);
    }

    return () => clearTimeout(timeout);
  }, [charIndex, deleting, roleIndex]);

  const scrollToSection = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="hero section" id="home">
      {/* Animated background orbs */}
      <div className="hero-orb hero-orb-1" />
      <div className="hero-orb hero-orb-2" />
      <div className="hero-orb hero-orb-3" />

      <div className="container hero-inner">
        {/* Left: Text Content */}
        <div className="hero-content">
          <div className="hero-badge reveal">
            <span className="badge-dot" />
            Available for Opportunities
          </div>

          <h1 className="hero-name reveal reveal-delay-1">
            Hi, I'm <br />
            <span className="gradient-text">Md Aiyaz Ahmad</span>
          </h1>

          <div className="hero-role reveal reveal-delay-2">
            <span className="role-prefix">I am a </span>
            <span className="role-typed">{displayed}</span>
            <span className="role-cursor">|</span>
          </div>

          <p className="hero-bio reveal reveal-delay-3">
            A motivated B.Tech CSE student at <strong>BBIT, MAKAUT</strong> with a strong
            passion for programming and web development. I enjoy solving problems and
            building practical projects that showcase my technical and logical skills.
          </p>

          <div className="hero-cta reveal reveal-delay-4">
            <button
              className="btn-primary"
              onClick={() => scrollToSection('projects')}
              id="hero-view-projects-btn"
            >
              View Projects
              <ArrowDown size={16} />
            </button>
            <a
              href="mailto:aiyazahmad049@gmail.com"
              className="btn-secondary"
              id="hero-contact-btn"
            >
              <Mail size={16} />
              Contact Me
            </a>
          </div>

          <div className="hero-socials reveal reveal-delay-5">
            <a
              href="https://github.com/aiyazahmad049-cmyk"
              target="_blank"
              rel="noopener noreferrer"
              className="social-link"
              aria-label="GitHub"
              id="hero-github-link"
            >
              <GithubIcon size={20} />
            </a>
            <a
              href="https://www.linkedin.com/in/aiyazahmad/"
              target="_blank"
              rel="noopener noreferrer"
              className="social-link"
              aria-label="LinkedIn"
              id="hero-linkedin-link"
            >
              <LinkedinIcon size={20} />
            </a>
            <a
              href="mailto:aiyazahmad049@gmail.com"
              className="social-link"
              aria-label="Email"
              id="hero-email-link"
            >
              <Mail size={20} />
            </a>
            <div className="social-divider" />
            <span className="social-info">Open to internships & collaborations</span>
          </div>
        </div>

        {/* Right: Photo */}
        <div className="hero-photo-wrap reveal reveal-delay-2">
          <div className="photo-ring photo-ring-1" />
          <div className="photo-ring photo-ring-2" />
          <div className="photo-container">
            <img
              src={aiyazPhoto}
              alt="Md Aiyaz Ahmad"
              className="hero-photo"
              id="hero-profile-photo"
            />
            <div className="photo-overlay" />
          </div>

          {/* Floating stats */}
          <div className="floating-card floating-card-top">
            <span className="floating-icon">🎓</span>
            <div>
              <div className="floating-value">7.54</div>
              <div className="floating-label">CGPA</div>
            </div>
          </div>
          <div className="floating-card floating-card-bottom">
            <span className="floating-icon">📜</span>
            <div>
              <div className="floating-value">3+</div>
              <div className="floating-label">Certifications</div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="scroll-indicator" onClick={() => scrollToSection('about')}>
        <div className="scroll-mouse">
          <div className="scroll-wheel" />
        </div>
        <span>Scroll Down</span>
      </div>
    </section>
  );
}
