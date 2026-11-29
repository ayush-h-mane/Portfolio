import React, { useEffect, useRef } from 'react';
import { Briefcase, CheckCircle2, Code2 } from 'lucide-react';
import { EXPERIENCE_ITEMS } from '../data/portfolioData';
import { gsap, prefersReducedMotion } from '../utils/smoothScroll';
import { DecryptedText, SplitText, SpotlightCard } from './reactbits';

export const Experience: React.FC = () => {
  const timelineRef = useRef<HTMLDivElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const timeline = timelineRef.current;
    const line = lineRef.current;
    if (!timeline || !line) return;

    if (prefersReducedMotion()) {
      line.style.transform = 'scaleY(1)';
      return;
    }

    const ctx = gsap.context(() => {
      // Scrubbed GSAP ScrollTrigger progression bar along the career spine
      gsap.fromTo(
        line,
        { scaleY: 0.14 },
        {
          scaleY: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: timeline,
            start: 'top 78%',
            end: 'bottom 62%',
            scrub: 0.55,
          },
        }
      );

      // Staggered milestone card + node reveal
      gsap.utils.toArray<HTMLElement>('.exp-milestone-card').forEach((card, idx) => {
        gsap.fromTo(
          card,
          { opacity: 0, y: 26 },
          {
            opacity: 1,
            y: 0,
            duration: 0.68,
            delay: idx * 0.08,
            ease: 'power3.out',
            clearProps: 'transform',
            scrollTrigger: {
              trigger: card,
              start: 'top 90%',
              once: true,
            },
          }
        );
      });
    }, timeline);

    return () => ctx.revert();
  }, []);

  return (
    <div className="section-band">
      <section id="experience" className="section-container">
        <div className="section-header-block">
          <div className="section-kicker">
            <DecryptedText text="04 · Cinematic Career Timeline" animateOn="view" />
          </div>
          <SplitText
            as="h2"
            text="Experience & Engineering Journey"
            className="section-heading"
            splitType="words"
            stagger={0.045}
          />
          <p className="section-subtitle">
            Practical industry training in Artificial Intelligence paired with independent
            software development from architecture through deployment.
          </p>
        </div>

        <div
          ref={timelineRef}
          style={{
            position: 'relative',
            maxWidth: '920px',
            paddingLeft: '2.25rem',
            display: 'flex',
            flexDirection: 'column',
            gap: '2rem',
          }}
        >
          {/* Base Vertical Track */}
          <div
            aria-hidden="true"
            style={{
              position: 'absolute',
              left: '9px',
              top: '14px',
              bottom: '14px',
              width: '2px',
              background: 'var(--border-subtle)',
              borderRadius: '2px',
            }}
          />

          {/* GSAP ScrollTrigger Scrubbed Active Progression Line */}
          <div
            ref={lineRef}
            aria-hidden="true"
            style={{
              position: 'absolute',
              left: '9px',
              top: '14px',
              bottom: '14px',
              width: '2px',
              background: 'linear-gradient(180deg, var(--accent) 0%, var(--accent-highlight) 100%)',
              borderRadius: '2px',
              transformOrigin: 'top center',
              transform: 'scaleY(0.14)',
            }}
          />

          {EXPERIENCE_ITEMS.map((item) => (
            <div key={item.id} className="exp-milestone-card" style={{ position: 'relative' }}>
              {/* Timeline Milestone Marker */}
              <span
                aria-hidden="true"
                style={{
                  position: 'absolute',
                  left: '-2.25rem',
                  top: '2rem',
                  width: '20px',
                  height: '20px',
                  borderRadius: '50%',
                  background: 'var(--bg-page)',
                  border: '2px solid var(--accent)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  zIndex: 2,
                }}
              >
                <span
                  style={{
                    width: '7px',
                    height: '7px',
                    borderRadius: '50%',
                    background: 'var(--accent)',
                  }}
                />
              </span>

              <SpotlightCard
                variant="glass"
                interactive
                innerStyle={{
                  padding: '1.85rem 2rem',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '1.15rem',
                }}
              >
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'flex-start',
                    justifyContent: 'space-between',
                    flexWrap: 'wrap',
                    gap: '1rem',
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.9rem' }}>
                    <span
                      style={{
                        width: '44px',
                        height: '44px',
                        borderRadius: '12px',
                        background: 'var(--accent-soft)',
                        border: '1px solid var(--accent-border)',
                        color: 'var(--accent-text)',
                        display: 'inline-flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        flexShrink: 0,
                      }}
                    >
                      {item.type === 'Internship' ? <Briefcase size={20} /> : <Code2 size={20} />}
                    </span>

                    <div>
                      <span
                        style={{
                          fontFamily: 'var(--font-code)',
                          fontSize: '0.7rem',
                          fontWeight: 700,
                          color: 'var(--text-faint)',
                          letterSpacing: '0.08em',
                        }}
                      >
                        MILESTONE {item.index}
                      </span>
                      <h3
                        style={{
                          fontFamily: 'var(--font-heading)',
                          fontSize: '1.22rem',
                          fontWeight: 800,
                          color: 'var(--text-heading)',
                          lineHeight: 1.25,
                        }}
                      >
                        {item.role}
                      </h3>
                      <div
                        style={{
                          fontSize: '0.92rem',
                          fontWeight: 600,
                          color: 'var(--accent-text)',
                          marginTop: '0.15rem',
                        }}
                      >
                        {item.company}
                      </div>
                    </div>
                  </div>

                  <span
                    style={{
                      fontFamily: 'var(--font-code)',
                      fontSize: '0.74rem',
                      fontWeight: 600,
                      padding: '0.28rem 0.75rem',
                      borderRadius: '999px',
                      background: 'var(--bg-secondary)',
                      border: '1px solid var(--border-subtle)',
                      color: 'var(--text-muted)',
                    }}
                  >
                    {item.period}
                  </span>
                </div>

                <ul
                  style={{
                    listStyle: 'none',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '0.68rem',
                    paddingTop: '0.85rem',
                    borderTop: '1px solid var(--border-subtle)',
                  }}
                >
                  {item.bullets.map((bullet) => (
                    <li
                      key={bullet}
                      style={{
                        display: 'flex',
                        alignItems: 'flex-start',
                        gap: '0.6rem',
                        fontSize: '0.94rem',
                        color: 'var(--text-body)',
                        lineHeight: 1.62,
                      }}
                    >
                      <CheckCircle2
                        size={16}
                        color="var(--accent-text)"
                        style={{ marginTop: '3px', flexShrink: 0 }}
                      />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </SpotlightCard>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};
