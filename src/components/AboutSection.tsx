import React, { useEffect, useRef, useState } from 'react';
import { Brain, Compass, Rocket, Terminal, Users } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';
import type { AboutPillar } from '../types/portfolio';
import { gsap, prefersReducedMotion } from '../utils/smoothScroll';
import { ScrollReveal } from './ScrollReveal';
import { DecryptedText, SplitText, SpotlightCard, TiltedCard } from './reactbits';

interface AboutSectionProps {
  onPulseUniverse: () => void;
}

const PILLAR_ICONS: Record<AboutPillar['iconName'], React.ReactNode> = {
  Terminal: <Terminal size={18} />,
  Brain: <Brain size={18} />,
  Rocket: <Rocket size={18} />,
  Compass: <Compass size={18} />,
  Users: <Users size={18} />,
};

export const AboutSection: React.FC<AboutSectionProps> = ({ onPulseUniverse }) => {
  const [activePillarId, setActivePillarId] = useState<string>(PERSONAL_INFO.aboutPillars[0].id);
  const pillarsGridRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const grid = pillarsGridRef.current;
    if (!grid || prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.about-pillar-card',
        { opacity: 0, y: 18 },
        {
          opacity: 1,
          y: 0,
          duration: 0.56,
          stagger: 0.06,
          ease: 'power3.out',
          clearProps: 'transform',
          scrollTrigger: {
            trigger: grid,
            start: 'top 92%',
            once: true,
          },
        }
      );
    }, grid);

    return () => ctx.revert();
  }, []);

  return (
    <div className="section-band-gallery">
      <section id="about" className="section-container">
        <div className="section-header-block">
          <div className="section-kicker">
            <DecryptedText text="01 · About Me" animateOn="view" />
          </div>
          <SplitText
            as="h2"
            text="Personal Digital Environment & Engineering Philosophy"
            className="section-heading"
            splitType="words"
            stagger={0.04}
          />
        </div>

        <div className="about-grid">
          {/* Editorial Narrative + 5 Interactive Focus Pillars */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
            <ScrollReveal delay={50}>
              <SpotlightCard
                variant="glass"
                innerStyle={{
                  padding: '2rem',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '1.05rem',
                }}
              >
                {PERSONAL_INFO.aboutBio.map((paragraph, idx) => (
                  <p
                    key={idx}
                    style={{
                      fontSize: idx === 0 ? '1.04rem' : '0.95rem',
                      fontWeight: idx === 0 ? 500 : 400,
                      color: idx === 0 ? 'var(--text-heading)' : 'var(--text-body)',
                      lineHeight: 1.78,
                    }}
                  >
                    {paragraph}
                  </p>
                ))}
              </SpotlightCard>
            </ScrollReveal>

            {/* Five Interactive Engineering & Leadership Pillars */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              <div
                style={{
                  fontFamily: 'var(--font-code)',
                  fontSize: '0.72rem',
                  fontWeight: 600,
                  letterSpacing: '0.1em',
                  textTransform: 'uppercase',
                  color: 'var(--text-muted)',
                }}
              >
                Core Engineering Pillars — Select to Inspect
              </div>

              <div
                ref={pillarsGridRef}
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fit, minmax(175px, 1fr))',
                  gap: '0.65rem',
                }}
              >
                {PERSONAL_INFO.aboutPillars.map((pillar) => {
                  const isActive = activePillarId === pillar.id;
                  return (
                    <SpotlightCard
                      key={pillar.id}
                      variant="glass"
                      interactive
                      className="about-pillar-card"
                      style={{
                        borderColor: isActive ? 'var(--accent)' : 'var(--border-subtle)',
                        background: isActive ? 'var(--bg-surface)' : 'var(--bg-surface-glass)',
                      }}
                    >
                      <button
                        type="button"
                        onClick={() => {
                          setActivePillarId(pillar.id);
                          onPulseUniverse();
                        }}
                        onMouseEnter={() => setActivePillarId(pillar.id)}
                        aria-pressed={isActive}
                        style={{
                          width: '100%',
                          height: '100%',
                          padding: '1rem 1.05rem',
                          textAlign: 'left',
                          cursor: 'pointer',
                          background: 'transparent',
                          border: 'none',
                          display: 'flex',
                          flexDirection: 'column',
                          gap: '0.55rem',
                        }}
                      >
                        <span
                          style={{
                            width: '34px',
                            height: '34px',
                            borderRadius: '9px',
                            background: isActive ? 'var(--accent)' : 'var(--accent-soft)',
                            color: isActive ? 'var(--bg-page)' : 'var(--accent-text)',
                            display: 'inline-flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            transition: 'background-color 0.25s ease, color 0.25s ease',
                          }}
                        >
                          {PILLAR_ICONS[pillar.iconName]}
                        </span>
                        <span
                          style={{
                            fontFamily: 'var(--font-heading)',
                            fontSize: '0.9rem',
                            fontWeight: 700,
                            color: 'var(--text-heading)',
                          }}
                        >
                          {pillar.title}
                        </span>
                        <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)', lineHeight: 1.5 }}>
                          {pillar.description}
                        </span>
                      </button>
                    </SpotlightCard>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right Column: Authentic Portrait Card with React Bits TiltedCard */}
          <ScrollReveal delay={90}>
            <TiltedCard maxTilt={5.5} scaleOnHover={1.015}>
              <div
                className="gallery-panel-solid"
                style={{
                  overflow: 'hidden',
                  borderRadius: '22px',
                  boxShadow: 'var(--shadow-lg)',
                }}
              >
                <div
                  style={{
                    position: 'relative',
                    width: '100%',
                    aspectRatio: '4 / 4.45',
                    background: 'var(--bg-portrait-studio)',
                    overflow: 'hidden',
                  }}
                >
                  <img
                    src={PERSONAL_INFO.avatarImage}
                    alt="Ayush H Mane — Software Engineer with AI Specialization"
                    loading="lazy"
                    decoding="async"
                    style={{
                      width: '100%',
                      height: '100%',
                      objectFit: 'cover',
                      objectPosition: '50% 100%',
                      transform: 'scale(1.12)',
                      transformOrigin: '50% 100%',
                    }}
                  />
                </div>

                <div
                  style={{
                    padding: '1.35rem 1.5rem',
                    borderTop: '1px solid var(--border-subtle)',
                    display: 'grid',
                    gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
                    gap: '0.9rem',
                  }}
                >
                  <div>
                    <div
                      style={{
                        fontFamily: 'var(--font-code)',
                        fontSize: '0.67rem',
                        letterSpacing: '0.08em',
                        textTransform: 'uppercase',
                        color: 'var(--text-faint)',
                      }}
                    >
                      Location
                    </div>
                    <div style={{ fontSize: '0.86rem', fontWeight: 600, color: 'var(--text-heading)', marginTop: '0.18rem' }}>
                      Bengaluru, India
                    </div>
                  </div>
                  <div>
                    <div
                      style={{
                        fontFamily: 'var(--font-code)',
                        fontSize: '0.67rem',
                        letterSpacing: '0.08em',
                        textTransform: 'uppercase',
                        color: 'var(--text-faint)',
                      }}
                    >
                      Academic Track
                    </div>
                    <div style={{ fontSize: '0.86rem', fontWeight: 600, color: 'var(--text-heading)', marginTop: '0.18rem' }}>
                      B.E. AIML · CGPA 7.35
                    </div>
                  </div>
                  <div style={{ gridColumn: '1 / -1', paddingTop: '0.7rem', borderTop: '1px solid var(--border-subtle)' }}>
                    <div
                      style={{
                        fontFamily: 'var(--font-code)',
                        fontSize: '0.67rem',
                        letterSpacing: '0.08em',
                        textTransform: 'uppercase',
                        color: 'var(--text-faint)',
                      }}
                    >
                      Leadership &amp; Focus
                    </div>
                    <div style={{ fontSize: '0.86rem', fontWeight: 600, color: 'var(--accent-text)', marginTop: '0.18rem' }}>
                      Head of Acharya Kannada Vedike · Software &amp; AI Systems
                    </div>
                  </div>
                </div>
              </div>
            </TiltedCard>
          </ScrollReveal>
        </div>
      </section>
    </div>
  );
};
