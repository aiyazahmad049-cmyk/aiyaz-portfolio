import React from 'react';
import { GraduationCap, CheckCircle, Clock } from 'lucide-react';
import { educationData } from '../../data/education';
import useReveal from '../../hooks/useReveal';
import './Education.css';

export default function Education() {
  const ref = useReveal();

  return (
    <section className="section education-section" id="education" ref={ref}>
      <div className="container">
        <div className="section-header">
          <span className="section-tag reveal">My Academic Journey</span>
          <h2 className="section-title reveal reveal-delay-1">
            <span>Education</span> Timeline
          </h2>
          <p className="section-desc reveal reveal-delay-2">
            From high school to engineering — a journey driven by curiosity and ambition.
          </p>
        </div>

        <div className="timeline">
          {educationData.map((edu, i) => (
            <div
              key={edu.id}
              className={`timeline-item reveal reveal-delay-${Math.min(i + 1, 5)}`}
            >
              {/* Connector */}
              <div className="timeline-connector">
                <div className="timeline-dot" style={{ background: edu.color, boxShadow: `0 0 16px ${edu.color}60` }}>
                  <GraduationCap size={16} color="#fff" />
                </div>
                {i < educationData.length - 1 && <div className="timeline-line" />}
              </div>

              {/* Card */}
              <div className="timeline-card glass-card">
                <div className="edu-header">
                  <div>
                    <div className="edu-duration" style={{ color: edu.color }}>{edu.duration}</div>
                    <h3 className="edu-degree">
                      {edu.degree}
                      {edu.type && <span className="edu-type">({edu.type})</span>}
                    </h3>
                    <div className="edu-institution">{edu.institution}</div>
                    <div className="edu-university">{edu.university}</div>
                  </div>

                  <div className="edu-grade-block" style={{ borderColor: `${edu.color}40` }}>
                    <div className="edu-grade" style={{ color: edu.color }}>{edu.grade}</div>
                    <div className="edu-grade-type">{edu.gradeType}</div>
                    <div className={`edu-status ${edu.status}`}>
                      {edu.status === 'ongoing'
                        ? <><Clock size={11} /> Ongoing</>
                        : <><CheckCircle size={11} /> Completed</>
                      }
                    </div>
                  </div>
                </div>

                {edu.highlights.length > 0 && (
                  <ul className="edu-highlights">
                    {edu.highlights.map((h, j) => (
                      <li key={j} className="edu-highlight-item">
                        <span className="highlight-dot" style={{ background: edu.color }} />
                        {h}
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
