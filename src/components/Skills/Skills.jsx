import React, { useState, useEffect } from 'react';
import { skillCategories } from '../../data/skills';
import useReveal from '../../hooks/useReveal';
import './Skills.css';

export default function Skills() {
  const [activeCategory, setActiveCategory] = useState(skillCategories[0].id);
  const [animate, setAnimate] = useState(false);
  const ref = useReveal();
  const active = skillCategories.find(c => c.id === activeCategory);

  useEffect(() => {
    setAnimate(false);
    const timeout = setTimeout(() => setAnimate(true), 50);
    return () => clearTimeout(timeout);
  }, [activeCategory]);

  return (
    <section className="section skills-section" id="skills" ref={ref}>
      <div className="container">
        <div className="section-header">
          <span className="section-tag reveal">Technical Skills</span>
          <h2 className="section-title reveal reveal-delay-1">
            My <span>Tech Stack</span>
          </h2>
          <p className="section-desc reveal reveal-delay-2">
            A curated overview of the technologies and tools I work with.
          </p>
        </div>

        {/* Category Tabs */}
        <div className="skill-tabs reveal reveal-delay-2">
          {skillCategories.map(cat => (
            <button
              key={cat.id}
              className={`skill-tab ${activeCategory === cat.id ? 'active' : ''}`}
              onClick={() => setActiveCategory(cat.id)}
              id={`skill-tab-${cat.id}`}
            >
              <span>{cat.icon}</span>
              <span>{cat.label}</span>
            </button>
          ))}
        </div>

        {/* Skill Bars */}
        <div className={`skill-bars ${animate ? 'animate' : ''}`}>
          {active.skills.map((skill, i) => (
            <div key={skill.name} className="skill-bar-item" style={{ animationDelay: `${i * 0.08}s` }}>
              <div className="skill-bar-meta">
                <span className="skill-name">{skill.name}</span>
                <span className="skill-pct">{skill.level}%</span>
              </div>
              <div className="skill-bar-track">
                <div
                  className="skill-bar-fill"
                  style={{ '--fill-width': `${skill.level}%` }}
                />
              </div>
            </div>
          ))}
        </div>

        {/* All skills badge cloud */}
        <div className="skills-cloud-wrapper reveal reveal-delay-4">
          <p className="skills-cloud-label">All Technologies</p>
          <div className="skills-cloud">
            {skillCategories.flatMap(cat =>
              cat.skills.map(s => (
                <span key={`${cat.id}-${s.name}`} className="skill-badge">
                  {s.name}
                </span>
              ))
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
