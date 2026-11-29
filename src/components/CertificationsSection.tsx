import React, { useState } from 'react';
import { Award, CheckCircle2, Clock, ExternalLink, ShieldCheck } from 'lucide-react';
import { REAL_CERTIFICATIONS } from '../data/portfolioData';
import type { CertificationItem } from '../types/portfolio';
import { ScrollReveal } from './ScrollReveal';

type CertCategoryFilter = 'All' | CertificationItem['category'];

const CERT_FILTERS: CertCategoryFilter[] = ['All', 'AI & ML', 'Data & Systems', 'Professional'];

export const CertificationsSection: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<CertCategoryFilter>('All');

  const featuredCert = REAL_CERTIFICATIONS.find((c) => c.featured);
  const additionalCerts = REAL_CERTIFICATIONS.filter((c) => !c.featured);

  const filteredAdditional =
    activeCategory === 'All'
      ? additionalCerts
      : additionalCerts.filter((c) => c.category === activeCategory);

  return (
    <div className="section-band-tinted">
      <section id="certifications" className="section-container">
        <ScrollReveal>
          <div className="section-header-block">
            <div className="section-kicker">Certifications</div>
            <h2 className="section-heading">Verified Training &amp; Credentials</h2>
            <p className="section-subtitle">
              Completed industry training and verified technical certificates with direct credential
              documentation.
            </p>
          </div>
        </ScrollReveal>

        {/* Featured Internship Certificate: Glow Logics Solutions */}
        {featuredCert && (
          <ScrollReveal delay={50}>
            <article
              className="surface-card"
              style={{
                padding: '1.75rem 2rem',
                marginBottom: '2rem',
                borderColor: 'var(--accent-border)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                flexWrap: 'wrap',
                gap: '1.25rem',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'flex-start', gap: '1rem', maxWidth: '720px' }}>
                <div
                  style={{
                    width: '48px',
                    height: '48px',
                    borderRadius: '12px',
                    background: 'linear-gradient(135deg, var(--accent) 0%, var(--accent-secondary) 100%)',
                    color: '#ffffff',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexShrink: 0,
                    boxShadow: '0 6px 16px rgba(37, 99, 235, 0.25)',
                  }}
                >
                  <Award size={22} />
                </div>

                <div>
                  <div style={{ display: 'flex', alignItems: 'center', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '0.35rem' }}>
                    <span className="status-pill status-pill--completed">
                      <CheckCircle2 size={12} />
                      Internship &amp; Course Completion
                    </span>
                    {featuredCert.duration && (
                      <span
                        style={{
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: '0.35rem',
                          fontFamily: 'var(--font-code)',
                          fontSize: '0.75rem',
                          color: 'var(--text-muted)',
                          fontWeight: 600,
                        }}
                      >
                        <Clock size={13} />
                        Duration: {featuredCert.duration}
                      </span>
                    )}
                  </div>

                  <h3
                    style={{
                      fontFamily: 'var(--font-heading)',
                      fontSize: '1.22rem',
                      fontWeight: 800,
                      color: 'var(--text-heading)',
                      lineHeight: 1.3,
                    }}
                  >
                    {featuredCert.title}
                  </h3>
                  <div style={{ fontSize: '0.94rem', fontWeight: 600, color: 'var(--accent-text)', marginTop: '0.2rem' }}>
                    {featuredCert.issuer}
                  </div>
                </div>
              </div>

              {featuredCert.skillsCovered && (
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.45rem' }}>
                  {featuredCert.skillsCovered.map((skill) => (
                    <span key={skill} className="tech-tag">
                      {skill}
                    </span>
                  ))}
                </div>
              )}
            </article>
          </ScrollReveal>
        )}

        {/* Filter Row for Additional Verified Certificates */}
        <ScrollReveal delay={80}>
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              flexWrap: 'wrap',
              gap: '1rem',
              marginBottom: '1.25rem',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <ShieldCheck size={17} color="var(--accent-text)" />
              <h3
                style={{
                  fontFamily: 'var(--font-heading)',
                  fontSize: '1rem',
                  fontWeight: 700,
                  color: 'var(--text-heading)',
                }}
              >
                Verified Course Certificates ({additionalCerts.length})
              </h3>
            </div>

            <div
              role="tablist"
              aria-label="Filter course certificates"
              style={{ display: 'flex', flexWrap: 'wrap', gap: '0.45rem' }}
            >
              {CERT_FILTERS.map((cat) => {
                const active = activeCategory === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setActiveCategory(cat)}
                    className={`filter-tab ${active ? 'filter-tab--active' : ''}`}
                    style={{ padding: '0.38rem 0.85rem', fontSize: '0.8rem' }}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>
          </div>
        </ScrollReveal>

        {/* Verified Certificates Grid */}
        <div className="certs-grid">
          {filteredAdditional.map((cert, idx) => (
            <ScrollReveal key={cert.title} delay={Math.min(idx * 40, 240)}>
              <article
                className="surface-card surface-card-interactive"
                style={{
                  padding: '1.25rem',
                  height: '100%',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  gap: '1rem',
                }}
              >
                <div>
                  <span
                    style={{
                      fontFamily: 'var(--font-code)',
                      fontSize: '0.7rem',
                      fontWeight: 600,
                      color: 'var(--accent-text)',
                    }}
                  >
                    {cert.issuer}
                  </span>
                  <h4
                    style={{
                      fontFamily: 'var(--font-heading)',
                      fontSize: '0.96rem',
                      fontWeight: 700,
                      color: 'var(--text-heading)',
                      lineHeight: 1.38,
                      marginTop: '0.35rem',
                    }}
                  >
                    {cert.title}
                  </h4>
                </div>

                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: '0.5rem',
                    paddingTop: '0.75rem',
                    borderTop: '1px solid var(--border-subtle)',
                  }}
                >
                  <span style={{ fontSize: '0.74rem', color: 'var(--text-faint)', fontWeight: 500 }}>
                    {cert.category}
                  </span>

                  {cert.fileUrl && (
                    <a
                      href={cert.fileUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '0.35rem',
                        fontSize: '0.8rem',
                        fontWeight: 600,
                        color: 'var(--accent-text)',
                        textDecoration: 'none',
                      }}
                    >
                      <span>View Certificate</span>
                      <ExternalLink size={13} />
                    </a>
                  )}
                </div>
              </article>
            </ScrollReveal>
          ))}
        </div>
      </section>
    </div>
  );
};
