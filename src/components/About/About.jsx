import React from 'react';
import { MapPin, Mail, Phone, Code2, Trophy, BookOpen } from 'lucide-react';
import GithubIcon from '../icons/GithubIcon';
import LinkedinIcon from '../icons/LinkedinIcon';
import useReveal from '../../hooks/useReveal';
import './About.css';

const stats = [
  { icon: <BookOpen size={20} />, value: '7.54', label: 'CGPA (B.Tech)', color: '#4f8ef7' },
  { icon: <Code2 size={20} />, value: '5+', label: 'Skills Mastered', color: '#8b5cf6' },
  { icon: <Trophy size={20} />, value: '3+', label: 'Certifications', color: '#06b6d4' },
];

const hobbies = ['🏏 Cricket', '🎵 Music', '💻 Coding', '🌐 Browsing Tech'];

export default function About() {
  const ref = useReveal();

  return (
    <section className="section about-section" id="about" ref={ref}>
      <div className="container">
        <div className="section-header">
          <span className="section-tag reveal">About Me</span>
          <h2 className="section-title reveal reveal-delay-1">
            Who Am <span>I?</span>
          </h2>
        </div>

        <div className="about-grid">
          {/* Left Card */}
          <div className="about-card glass-card reveal">
            <div className="about-card-inner">
              <h3 className="about-greeting">Hello, World! 👋</h3>
              <p className="about-text">
                I'm <strong>Md Aiyaz Ahmad</strong>, a passionate B.Tech Computer
                Science student at <strong>Budge Budge Institute of Technology (BBIT)</strong>,
                affiliated with MAKAUT, West Bengal.
              </p>
              <p className="about-text">
                With a strong foundation built through my Diploma from{' '}
                <strong>Govt. Polytechnic Patna-7</strong>, I transitioned to B.Tech
                via Lateral Entry, driven by my love for technology and problem-solving.
              </p>
              <p className="about-text">
                I enjoy building practical, real-world projects — from full-stack web apps
                to AI-powered platforms — while continuously sharpening my skills in C, Java,
                JavaScript, and web development.
              </p>

              {/* Contact Info */}
              <div className="about-contacts">
                <div className="contact-item">
                  <MapPin size={15} />
                  <span>Maqsoodpur, Nalanda, Bihar, India</span>
                </div>
                <div className="contact-item">
                  <Mail size={15} />
                  <a href="mailto:aiyazahmad049@gmail.com">aiyazahmad049@gmail.com</a>
                </div>
                <div className="contact-item">
                  <Phone size={15} />
                  <a href="tel:+919262249747">+91 9262249747</a>
                </div>
              </div>

              {/* Social */}
              <div className="about-socials">
                <a
                  href="https://github.com/aiyazahmad049-cmyk"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="about-social-btn"
                  id="about-github-btn"
                >
                  <GithubIcon size={16} /> GitHub
                </a>
                <a
                  href="https://www.linkedin.com/in/aiyazahmad/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="about-social-btn"
                  id="about-linkedin-btn"
                >
                  <LinkedinIcon size={16} /> LinkedIn
                </a>
              </div>
            </div>
          </div>

          {/* Right: Stats + Hobbies + Languages */}
          <div className="about-right">
            {/* Stats */}
            <div className="stats-grid reveal reveal-delay-1">
              {stats.map((s, i) => (
                <div key={i} className="stat-card glass-card" style={{ '--stat-color': s.color }}>
                  <div className="stat-icon" style={{ color: s.color }}>
                    {s.icon}
                  </div>
                  <div className="stat-value" style={{ color: s.color }}>{s.value}</div>
                  <div className="stat-label">{s.label}</div>
                </div>
              ))}
            </div>

            {/* Hobbies */}
            <div className="hobbies-card glass-card reveal reveal-delay-2">
              <h4 className="hobbies-title">Hobbies & Interests</h4>
              <div className="hobbies-list">
                {hobbies.map((h, i) => (
                  <span key={i} className="hobby-chip">{h}</span>
                ))}
              </div>
            </div>

            {/* Languages */}
            <div className="languages-card glass-card reveal reveal-delay-3">
              <h4 className="hobbies-title">Languages Known</h4>
              <div className="lang-list">
                {[
                  { lang: 'English', level: 'Advanced (C1)', pct: 90 },
                  { lang: 'Hindi', level: 'Advanced (C1)', pct: 95 },
                  { lang: 'Urdu', level: 'Advanced (C1)', pct: 85 },
                ].map((l, i) => (
                  <div key={i} className="lang-item">
                    <div className="lang-meta">
                      <span className="lang-name">{l.lang}</span>
                      <span className="lang-level">{l.level}</span>
                    </div>
                    <div className="lang-bar">
                      <div className="lang-fill" style={{ width: `${l.pct}%` }} />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
