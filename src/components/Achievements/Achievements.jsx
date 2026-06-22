import React from 'react';
import { achievementsData } from '../../data/achievements';
import useReveal from '../../hooks/useReveal';
import './Achievements.css';

export default function Achievements() {
  const ref = useReveal();

  return (
    <section className="section achievements-section" id="achievements" ref={ref}>
      <div className="container">
        <div className="section-header">
          <span className="section-tag reveal">Beyond the Classroom</span>
          <h2 className="section-title reveal reveal-delay-1">
            <span>Achievements</span> & Activities
          </h2>
          <p className="section-desc reveal reveal-delay-2">
            Extracurricular milestones and co-curricular participation that shape who I am.
          </p>
        </div>

        <div className="achievements-grid">
          {achievementsData.map((ach, i) => (
            <div
              key={ach.id}
              className={`achievement-card glass-card reveal reveal-delay-${Math.min(i + 1, 5)}`}
            >
              <div className="ach-icon-wrap" style={{ background: `${ach.color}18`, border: `1px solid ${ach.color}30` }}>
                <span className="ach-icon">{ach.icon}</span>
              </div>

              <div className="ach-content">
                <div className="ach-meta">
                  <span className="ach-category" style={{ color: ach.color }}>{ach.category}</span>
                  <span className="ach-date">{ach.date}</span>
                </div>
                <h3 className="ach-title">{ach.title}</h3>
                <p className="ach-subtitle">{ach.subtitle}</p>
                <p className="ach-issuer">🏛️ {ach.issuer}</p>
                <p className="ach-desc">{ach.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
