import React, { useEffect, useRef, useState } from 'react';
import {
  Award,
  Calendar,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Clock,
  ExternalLink,
  GraduationCap,
  MapPin,
  ShieldCheck,
} from 'lucide-react';
import { PERSONAL_INFO, REAL_CERTIFICATIONS } from '../data/portfolioData';
import { gsap, prefersReducedMotion, refreshScrollTriggers } from '../utils/smoothScroll';
import { ScrollReveal } from './ScrollReveal';
import { DecryptedText, SplitText, SpotlightCard } from './reactbits';

export const EducationAndCertsSection: React.FC = () => {
  const [showVault, setShowVault] = useState(false);
  const vaultGridRef = useRef<HTMLDivElement>(null);
  const { education } = PERSONAL_INFO;
  const featuredCert = REAL_CERTIFICATIONS.find((c) => c.featured);
  const verifiedFiles = REAL_CERTIFICATIONS.filter((c) => !c.featured && c.fileUrl);

  useEffect(() => {
    refreshScrollTriggers(100);
    if (!showVault || prefersReducedMotion() || !vaultGridRef.current) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.vault-cert-card',
        { opacity: 0, y: 14 },
        {
          opacity: 1,
          y: 0,
          duration: 0.4,
          stagger: 0.04,
          ease: 'power2.out',
          clearProps: 'transform',
        }
      );
    }, vaultGridRef);
    return () => ctx.revert();
  }, [showVault]);

  return (
    <div className="section-band">
      <section id="education" className="section-container">
        <div className="section-header-block">
          <div className="section-kicker">
            <DecryptedText text="06 · Education & Certifications" animateOn="view" />
          </div>
          <SplitText
            as="h2"
            text="Academic Foundation & Verified Credentials"
            className="section-heading"
            splitType="words"
            stagger={0.045}
          />
        </div>

        <div className="edu-cert-grid">
          {/* Education Panel */}
          <ScrollReveal delay={50}>
            <SpotlightCard
              variant="solid"
              style={{ height: '100%' }}
              innerStyle={{
                padding: '2rem',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                gap: '1.35rem',
              }}
            >
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    flexWrap: 'wrap',
                    gap: '0.75rem',
                  }}
                >
                  <span
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '0.5rem',
                      fontFamily: 'var(--font-code)',
                      fontSize: '0.74rem',
                      fontWeight: 700,
                      color: 'var(--accent-text)',
                      letterSpacing: '0.07em',
                      textTransform: 'uppercase',
                    }}
                  >
                    <GraduationCap size={16} />
                    <span>Education</span>
                  </span>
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
                    <Calendar size={13} />
                    {education.period}
                  </span>
                </div>

                <h3
                  style={{
                    fontFamily: 'var(--font-heading)',
                    fontSize: 'clamp(1.2rem, 2vw, 1.45rem)',
                    fontWeight: 800,
                    color: 'var(--text-heading)',
                    lineHeight: 1.25,
                  }}
                >
                  {education.degree}
                </h3>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem' }}>
                  <div
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '0.45rem',
                      fontSize: '0.94rem',
                      fontWeight: 600,
                      color: 'var(--text-heading)',
                    }}
                  >
                    <MapPin size={15} color="var(--accent-text)" />
                    <span>{education.institution}</span>
                  </div>
                  <div style={{ fontSize: '0.9rem', color: 'var(--text-muted)', fontWeight: 500 }}>
                    {education.university}
                  </div>
                </div>
              </div>

              <div
                style={{
                  padding: '1rem 1.2rem',
                  borderRadius: '13px',
                  background: 'var(--bg-secondary)',
                  border: '1px solid var(--border-subtle)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  flexWrap: 'wrap',
                  gap: '0.75rem',
                }}
              >
                <span
                  style={{
                    fontFamily: 'var(--font-code)',
                    fontSize: '0.74rem',
                    fontWeight: 600,
                    textTransform: 'uppercase',
                    letterSpacing: '0.06em',
                    color: 'var(--text-muted)',
                  }}
                >
                  Academic Standing
                </span>
                <span
                  style={{
                    fontFamily: 'var(--font-heading)',
                    fontSize: '1.25rem',
                    fontWeight: 800,
                    color: 'var(--text-heading)',
                  }}
                >
                  CGPA: <span style={{ color: 'var(--accent-text)' }}>{education.cgpa}</span>
                </span>
              </div>
            </SpotlightCard>
          </ScrollReveal>

          {/* Featured Certification Panel */}
          {featuredCert && (
            <ScrollReveal delay={100}>
              <SpotlightCard
                variant="solid"
                style={{ height: '100%', borderColor: 'var(--accent-border)' }}
                innerStyle={{
                  padding: '2rem',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  gap: '1.35rem',
                }}
              >
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      flexWrap: 'wrap',
                      gap: '0.75rem',
                    }}
                  >
                    <span
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '0.5rem',
                        fontFamily: 'var(--font-code)',
                        fontSize: '0.74rem',
                        fontWeight: 700,
                        color: 'var(--accent-text)',
                        letterSpacing: '0.07em',
                        textTransform: 'uppercase',
                      }}
                    >
                      <Award size={16} />
                      <span>Certification</span>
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
                        {featuredCert.duration}
                      </span>
                    )}
                  </div>

                  <h3
                    style={{
                      fontFamily: 'var(--font-heading)',
                      fontSize: 'clamp(1.18rem, 2vw, 1.4rem)',
                      fontWeight: 800,
                      color: 'var(--text-heading)',
                      lineHeight: 1.28,
                    }}
                  >
                    {featuredCert.title}
                  </h3>

                  <div style={{ fontSize: '0.96rem', fontWeight: 600, color: 'var(--accent-text)' }}>
                    {featuredCert.issuer}
                  </div>
                </div>

                <div
                  style={{
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '0.85rem',
                    paddingTop: '1rem',
                    borderTop: '1px solid var(--border-subtle)',
                  }}
                >
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.45rem' }}>
                    {(featuredCert.skillsCovered || []).map((skill) => (
                      <span key={skill} className="tech-tag">
                        <CheckCircle2 size={12} color="var(--accent-text)" />
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </SpotlightCard>
            </ScrollReveal>
          )}
        </div>

        {/* Authentic Local Certificate Archive (Only real existing files in public/certificates/) */}
        {verifiedFiles.length > 0 && (
          <div style={{ marginTop: '1.75rem' }}>
            <button
              type="button"
              onClick={() => setShowVault((prev) => !prev)}
              aria-expanded={showVault}
              className="gallery-panel"
              style={{
                width: '100%',
                padding: '1rem 1.35rem',
                borderRadius: '14px',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: '1rem',
                color: 'var(--text-heading)',
              }}
            >
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.6rem', fontWeight: 600, fontSize: '0.92rem' }}>
                <ShieldCheck size={17} color="var(--accent-text)" />
                <span>Verified Course Certificate Files ({verifiedFiles.length} authentic documents)</span>
              </span>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.35rem', fontSize: '0.82rem', color: 'var(--accent-text)', fontWeight: 600 }}>
                <span>{showVault ? 'Hide Archive' : 'Browse Archive'}</span>
                {showVault ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
              </span>
            </button>

            {showVault && (
              <div ref={vaultGridRef} className="certs-vault-grid" style={{ marginTop: '1rem' }}>
                {verifiedFiles.map((cert) => (
                  <SpotlightCard
                    key={cert.title}
                    variant="glass"
                    interactive
                    className="vault-cert-card"
                    innerStyle={{
                      padding: '1.15rem',
                      display: 'flex',
                      flexDirection: 'column',
                      justifyContent: 'space-between',
                      gap: '0.85rem',
                    }}
                  >
                    <div>
                      <div style={{ fontFamily: 'var(--font-code)', fontSize: '0.68rem', color: 'var(--accent-text)', fontWeight: 600 }}>
                        {cert.issuer}
                      </div>
                      <h4
                        style={{
                          fontFamily: 'var(--font-heading)',
                          fontSize: '0.93rem',
                          fontWeight: 700,
                          color: 'var(--text-heading)',
                          marginTop: '0.3rem',
                          lineHeight: 1.35,
                        }}
                      >
                        {cert.title}
                      </h4>
                    </div>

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
                          paddingTop: '0.65rem',
                          borderTop: '1px solid var(--border-subtle)',
                        }}
                      >
                        <span>Open Certificate File</span>
                        <ExternalLink size={13} />
                      </a>
                    )}
                  </SpotlightCard>
                ))}
              </div>
            )}
          </div>
        )}
      </section>
    </div>
  );
};
