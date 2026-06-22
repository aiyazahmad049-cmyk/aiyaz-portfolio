import React, { useState } from 'react';
import { ExternalLink, Code2, ChevronDown, ChevronUp } from 'lucide-react';
import GithubIcon from '../icons/GithubIcon';
import { projectsData } from '../../data/projects';
import useReveal from '../../hooks/useReveal';
import './Projects.css';

export default function Projects() {
  const ref = useReveal();
  const [expanded, setExpanded] = useState(null);

  return (
    <section className="section projects-section" id="projects" ref={ref}>
      <div className="container">
        <div className="section-header">
          <span className="section-tag reveal">What I've Built</span>
          <h2 className="section-title reveal reveal-delay-1">
            My <span>Projects</span>
          </h2>
          <p className="section-desc reveal reveal-delay-2">
            Real-world projects that demonstrate my skills and passion for building impactful software.
          </p>
        </div>

        <div className="projects-grid">
          {projectsData.map((project, i) => (
            <article
              key={project.id}
              className={`project-card glass-card reveal reveal-delay-${Math.min(i + 1, 5)} ${project.featured ? 'featured' : ''}`}
            >
              {/* Top gradient banner */}
              <div className="project-banner" style={{ background: project.gradient }}>
                <Code2 size={40} color="rgba(255,255,255,0.2)" />
                {project.featured && (
                  <span className="project-featured-badge">⭐ Featured Project</span>
                )}
              </div>

              <div className="project-body">
                {/* Status */}
                <span className="project-status">{project.statusLabel}</span>

                {/* Title & Tagline */}
                <h3 className="project-title">{project.title}</h3>
                <p className="project-tagline">{project.tagline}</p>

                {/* Description */}
                <p className="project-desc">{project.description}</p>

                {/* Expandable tech detail */}
                {expanded === project.id && (
                  <div className="project-tech-detail">
                    <div className="detail-grid">
                      {project.problem && (
                        <div className="detail-item">
                          <span className="detail-label">🎯 Problem</span>
                          <p className="detail-text">{project.problem}</p>
                        </div>
                      )}
                      {project.solution && (
                        <div className="detail-item">
                          <span className="detail-label">💡 Solution</span>
                          <p className="detail-text">{project.solution}</p>
                        </div>
                      )}
                    </div>
                    <div className="tech-stack-grid">
                      {Object.entries(project.techStack).map(([layer, techs]) => (
                        <div key={layer} className="tech-layer">
                          <span className="tech-layer-label">{layer}</span>
                          <div className="tech-layer-items">
                            {techs.map(t => (
                              <span key={t} className="tech-chip">{t}</span>
                            ))}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Tags */}
                <div className="project-tags">
                  {project.tags.map(tag => (
                    <span key={tag} className="project-tag">{tag}</span>
                  ))}
                </div>

                {/* Actions */}
                <div className="project-actions">
                  <button
                    className="btn-secondary project-expand-btn"
                    onClick={() => setExpanded(expanded === project.id ? null : project.id)}
                    id={`project-expand-${project.id}`}
                  >
                    {expanded === project.id ? (
                      <><ChevronUp size={15} /> Less Info</>
                    ) : (
                      <><ChevronDown size={15} /> More Info</>
                    )}
                  </button>
                  <div className="project-links">
                    {project.githubUrl && (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="project-link"
                        aria-label="GitHub"
                        id={`project-github-${project.id}`}
                      >
                        <GithubIcon size={17} />
                      </a>
                    )}
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="project-link"
                        aria-label="Live Demo"
                        id={`project-live-${project.id}`}
                      >
                        <ExternalLink size={17} />
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* CTA to GitHub */}
        <div className="projects-cta reveal">
          <p className="projects-cta-text">More projects coming soon. Follow along on GitHub!</p>
          <a
            href="https://github.com/aiyazahmad049-cmyk"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-secondary"
            id="projects-github-cta"
          >
            <GithubIcon size={16} />
            View GitHub Profile
          </a>
        </div>
      </div>
    </section>
  );
}
