import React from 'react';
import { ExternalLink, Award } from 'lucide-react';
import { certificatesData } from '../../data/certificates';
import useReveal from '../../hooks/useReveal';
import './Certifications.css';

export default function Certifications() {
  const ref = useReveal();

  return (
    <section className="section certifications-section" id="certifications" ref={ref}>
      <div className="container">
        <div className="section-header">
          <span className="section-tag reveal">Credentials</span>
          <h2 className="section-title reveal reveal-delay-1">
            My <span>Certifications</span>
          </h2>
          <p className="section-desc reveal reveal-delay-2">
            Verified credentials from recognized institutions demonstrating continuous learning.
          </p>
        </div>

        <div className="certs-grid">
          {certificatesData.map((cert, i) => (
            <div
              key={cert.id}
              className={`cert-card glass-card reveal reveal-delay-${Math.min(i + 1, 5)}`}
            >
              {/* Top accent line */}
              <div className="cert-accent" style={{ background: cert.color }} />

              <div className="cert-body">
                {/* Icon & Category */}
                <div className="cert-top">
                  <div className="cert-emoji" style={{ background: `${cert.color}20` }}>
                    {cert.icon}
                  </div>
                  <span className="cert-category" style={{ color: cert.color }}>
                    {cert.category}
                  </span>
                </div>

                {/* Title */}
                <h3 className="cert-title">{cert.title}</h3>

                {/* Issuer */}
                <div className="cert-issuer">
                  <Award size={14} style={{ color: cert.color }} />
                  {cert.issuer}
                </div>

                {/* Description */}
                <p className="cert-desc">{cert.description}</p>

                {/* Meta */}
                <div className="cert-meta">
                  <div className="cert-meta-row">
                    <span className="cert-meta-label">Issued</span>
                    <span className="cert-meta-value">{cert.date}</span>
                  </div>
                  <div className="cert-meta-row">
                    <span className="cert-meta-label">Credential ID</span>
                    <span className="cert-meta-value cert-id">{cert.credentialId}</span>
                  </div>
                </div>

                {/* Verify link */}
                {cert.verifyUrl && (
                  <a
                    href={cert.verifyUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="cert-verify"
                    style={{ color: cert.color, borderColor: `${cert.color}40` }}
                    id={`cert-verify-${cert.id}`}
                  >
                    <ExternalLink size={13} />
                    Verify Certificate
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
