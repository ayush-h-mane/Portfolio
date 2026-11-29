import React from 'react';
import { Award, BookOpen, Calendar, CheckCircle2, GraduationCap, MapPin } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';
import { ScrollReveal } from './ScrollReveal';

export const EducationSection: React.FC = () => {
  const { education } = PERSONAL_INFO;

  return (
    <div className="section-band">
      <section id="education" className="section-container">
        <ScrollReveal>
          <div className="section-header-block">
            <div className="section-kicker">Education</div>
            <h2 className="section-heading">Academic Background</h2>
          </div>
        </ScrollReveal>

        <ScrollReveal delay={70}>
          <article
            className="surface-card"
            style={{
              padding: '2.1rem',
              display: 'flex',
              flexDirection: 'column',
              gap: '1.5rem',
              position: 'relative',
              overflow: 'hidden',
            }}
          >
            {/* Top Row: Degree, Institution, Timeline & CGPA */}
            <div
              style={{
                display: 'flex',
                alignItems: 'flex-start',
                justifyContent: 'space-between',
                flexWrap: 'wrap',
                gap: '1.5rem',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'flex-start', gap: '1rem', maxWidth: '680px' }}>
                <div
                  style={{
                    width: '48px',
                    height: '48px',
                    borderRadius: '12px',
                    background: 'var(--accent-soft)',
                    border: '1px solid var(--accent-border)',
                    color: 'var(--accent-text)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexShrink: 0,
                    marginTop: '2px',
                  }}
                >
                  <GraduationCap size={24} />
                </div>

                <div>
                  <span
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '0.4rem',
                      fontFamily: 'var(--font-code)',
                      fontSize: '0.75rem',
                      fontWeight: 600,
                      color: 'var(--accent-text)',
                      marginBottom: '0.35rem',
                    }}
                  >
                    <Calendar size={13} />
                    <span>{education.period}</span>
                  </span>

                  <h3
                    style={{
                      fontFamily: 'var(--font-heading)',
                      fontSize: 'clamp(1.2rem, 2.2vw, 1.5rem)',
                      fontWeight: 800,
                      color: 'var(--text-heading)',
                      lineHeight: 1.25,
                      letterSpacing: '-0.02em',
                    }}
                  >
                    {education.degree}
                  </h3>

                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      flexWrap: 'wrap',
                      gap: '0.5rem 1.25rem',
                      marginTop: '0.55rem',
                      fontSize: '0.94rem',
                    }}
                  >
                    <span
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '0.4rem',
                        color: 'var(--text-heading)',
                        fontWeight: 600,
                      }}
                    >
                      <MapPin size={15} color="var(--accent-text)" />
                      {education.institution}
                    </span>
                    <span style={{ color: 'var(--text-muted)', fontWeight: 500 }}>
                      {education.university}
                    </span>
                  </div>
                </div>
              </div>

              {/* CGPA Metric Pill */}
              <div
                style={{
                  padding: '0.95rem 1.35rem',
                  borderRadius: '14px',
                  background: 'var(--bg-subtle)',
                  border: '1px solid var(--border-subtle)',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.85rem',
                }}
              >
                <Award size={22} color="var(--accent-text)" />
                <div>
                  <div
                    style={{
                      fontSize: '0.7rem',
                      fontWeight: 700,
                      textTransform: 'uppercase',
                      letterSpacing: '0.07em',
                      color: 'var(--text-faint)',
                    }}
                  >
                    Current CGPA
                  </div>
                  <div
                    style={{
                      fontFamily: 'var(--font-heading)',
                      fontSize: '1.35rem',
                      fontWeight: 800,
                      color: 'var(--text-heading)',
                      lineHeight: 1.15,
                    }}
                  >
                    {education.cgpa}
                    <span style={{ fontSize: '0.85rem', fontWeight: 500, color: 'var(--text-muted)' }}>
                      {' '}
                      / 10
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Academic Focus Areas */}
            <div
              style={{
                paddingTop: '1.25rem',
                borderTop: '1px solid var(--border-subtle)',
                display: 'flex',
                flexDirection: 'column',
                gap: '0.85rem',
              }}
            >
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.5rem',
                  fontSize: '0.84rem',
                  fontWeight: 700,
                  textTransform: 'uppercase',
                  letterSpacing: '0.05em',
                  color: 'var(--text-muted)',
                }}
              >
                <BookOpen size={15} color="var(--accent-text)" />
                <span>Core Academic Focus</span>
              </div>

              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
                  gap: '0.65rem 1.25rem',
                }}
              >
                {education.focusAreas.map((area) => (
                  <div
                    key={area}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '0.5rem',
                      fontSize: '0.9rem',
                      color: 'var(--text-body)',
                    }}
                  >
                    <CheckCircle2 size={15} color="var(--accent-text)" style={{ flexShrink: 0 }} />
                    <span>{area}</span>
                  </div>
                ))}
              </div>
            </div>
          </article>
        </ScrollReveal>
      </section>
    </div>
  );
};
