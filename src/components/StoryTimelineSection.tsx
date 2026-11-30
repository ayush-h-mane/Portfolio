import React, { useEffect, useRef, useState } from 'react';
import {
  Award,
  ChevronDown,
  ChevronUp,
  ExternalLink,
  ShieldCheck,
} from 'lucide-react';
import { REAL_CERTIFICATIONS, STORY_TIMELINE } from '../data/portfolioData';
import {
  ScrollTrigger,
  gsap,
  prefersReducedMotion,
  refreshScrollTriggers,
  scrollToSection,
} from '../utils/smoothScroll';
import { ScrollReveal } from './ScrollReveal';
import { DecryptedText, SplitText } from './reactbits';

export const StoryTimelineSection: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [showVault, setShowVault] = useState(false);

  const sectionRef = useRef<HTMLElement>(null);
  const spineTrackRef = useRef<HTMLDivElement>(null);
  const spineProgressRef = useRef<HTMLDivElement>(null);
  const eraDisplayRef = useRef<HTMLDivElement>(null);
  const vaultRef = useRef<HTMLDivElement>(null);
  const pillsRowRef = useRef<HTMLDivElement>(null);
  const milestoneRefs = useRef<(HTMLElement | null)[]>([]);

  const handleSelectMilestone = (idx: number) => {
    setActiveIndex(idx);
    const targetEl = milestoneRefs.current[idx];
    if (!targetEl) return;
    const isCompact = window.innerWidth <= 1024;
    scrollToSection(targetEl, { offset: isCompact ? -205 : -124 });
  };

  const activeMilestone = STORY_TIMELINE[activeIndex] || STORY_TIMELINE[0];
  const featuredCert = REAL_CERTIFICATIONS.find((c) => c.featured);
  const verifiedFiles = REAL_CERTIFICATIONS.filter((c) => !c.featured && c.fileUrl);

  useEffect(() => {
    const section = sectionRef.current;
    const spine = spineTrackRef.current;
    const progressLine = spineProgressRef.current;
    if (!section || !spine || !progressLine) return;

    if (prefersReducedMotion()) {
      progressLine.style.transform = 'scaleY(1)';
      return;
    }

    const ctx = gsap.context(() => {
      // Scrubbed vertical spine progression
      gsap.fromTo(
        progressLine,
        { scaleY: 0.1 },
        {
          scaleY: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: spine,
            start: 'top 72%',
            end: 'bottom 60%',
            scrub: 0.85,
          },
        }
      );

      // Slow editorial scroll entrance for each milestone card (preserves outer active/muted opacity)
      gsap.utils.toArray<HTMLElement>('.story-milestone-card').forEach((card) => {
        gsap.fromTo(
          card,
          { opacity: 0, y: 34 },
          {
            opacity: 1,
            y: 0,
            duration: 1.15,
            ease: 'expo.out',
            clearProps: 'transform,willChange',
            scrollTrigger: {
              trigger: card,
              start: 'top 87%',
              once: true,
              fastScrollEnd: true,
            },
          }
        );
      });

      // Update active milestone as each node enters the focal band
      const items = gsap.utils.toArray<HTMLElement>('.story-milestone-item');
      items.forEach((item, idx) => {
        ScrollTrigger.create({
          trigger: item,
          start: 'top 58%',
          end: 'bottom 38%',
          onEnter: () => setActiveIndex(idx),
          onEnterBack: () => setActiveIndex(idx),
        });
      });
    }, section);

    return () => ctx.revert();
  }, []);

  // Animate display era & subtitle smoothly whenever active milestone advances
  useEffect(() => {
    // Keep the active quick-jump pill visible inside the horizontal mobile strip
    const row = pillsRowRef.current;
    if (row && row.scrollWidth > row.clientWidth) {
      const btn = row.children[activeIndex] as HTMLElement | undefined;
      if (btn) {
        const targetLeft = Math.max(0, btn.offsetLeft - (row.clientWidth - btn.offsetWidth) / 2);
        row.scrollTo({ left: targetLeft, behavior: prefersReducedMotion() ? 'auto' : 'smooth' });
      }
    }

    if (prefersReducedMotion() || !eraDisplayRef.current) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        eraDisplayRef.current,
        { opacity: 0.15, y: 18 },
        { opacity: 1, y: 0, duration: 0.62, ease: 'expo.out', clearProps: 'transform' }
      );
    }, eraDisplayRef);
    return () => ctx.revert();
  }, [activeIndex]);

  useEffect(() => {
    refreshScrollTriggers(100);
    if (!showVault || prefersReducedMotion() || !vaultRef.current) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.vault-cert-item',
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 0.72, stagger: 0.065, ease: 'expo.out', clearProps: 'transform' }
      );
    }, vaultRef);
    return () => ctx.revert();
  }, [showVault]);

  return (
    <div className="editorial-band--alt">
      <section
        ref={sectionRef}
        id="experience"
        className="editorial-container"
        aria-label="Chronological Engineering Timeline"
      >
        <div className="story-split-layout">
          {/* Left Sticky Chronograph Panel (Inspired by Reference's Sticky Time Anchor) */}
          <div className="story-sticky-dial">
            <div style={{ position: 'relative' }}>
              {/* Subtle Concentric Architectural Compass Rings (Rotates gently with active milestone) */}
              <svg
                aria-hidden="true"
                viewBox="0 0 280 280"
                className="story-compass-svg"
                style={{
                  position: 'absolute',
                  top: '-36px',
                  left: '-28px',
                  width: '280px',
                  height: '280px',
                  opacity: 0.18,
                  pointerEvents: 'none',
                  transform: `rotate(${activeIndex * 24}deg)`,
                  transition: 'transform 880ms var(--ease-editorial)',
                }}
              >
                <circle cx="140" cy="140" r="132" fill="none" stroke="var(--text-muted)" strokeWidth="0.8" strokeDasharray="3 7" />
                <circle cx="140" cy="140" r="96" fill="none" stroke="var(--text-muted)" strokeWidth="0.7" />
                <circle cx="140" cy="140" r="62" fill="none" stroke="var(--accent)" strokeWidth="0.7" strokeDasharray="2 5" />
              </svg>

              <div className="story-dial-inner" style={{ position: 'relative', zIndex: 2, display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                <div className="story-dial-top-row">
                  <div className="story-dial-title-group">
                    <div className="section-kicker story-dial-kicker" style={{ marginBottom: 0 }}>
                      <DecryptedText text="03 · My Story" animateOn="view" />
                    </div>

                    <SplitText
                      as="h2"
                      text="LET'S GO BACK IN TIME."
                      className="section-heading story-dial-heading"
                      splitType="words"
                      stagger={0.068}
                      duration={1.15}
                    />

                    <p className="story-dial-subtitle" style={{ fontSize: '0.95rem', color: 'var(--text-muted)', lineHeight: 1.7, maxWidth: '380px' }}>
                      Every project, experience and responsibility has shaped the engineer I am becoming.
                    </p>
                  </div>

                  {/* Expressive Active Milestone Display */}
                  <div ref={eraDisplayRef} className="story-dial-era" style={{ marginTop: '0.85rem' }}>
                    <div
                      className="story-dial-era-value"
                      style={{
                        fontFamily: 'var(--font-heading)',
                        fontSize: 'clamp(2.8rem, 6vw, 4.6rem)',
                        fontWeight: 800,
                        letterSpacing: '-0.04em',
                        lineHeight: 0.98,
                        color: 'var(--text-heading)',
                      }}
                    >
                      {activeMilestone.displayEra}
                    </div>
                    <div
                      className="story-dial-era-period"
                      style={{
                        fontFamily: 'var(--font-code)',
                        fontSize: '0.73rem',
                        fontWeight: 600,
                        letterSpacing: '0.09em',
                        textTransform: 'uppercase',
                        color: 'var(--accent-text)',
                        marginTop: '0.65rem',
                      }}
                    >
                      {activeMilestone.durationOrPeriod}
                    </div>
                  </div>
                </div>

                {/* Progress Indicator (01 / 04) */}
                <div className="story-dial-progress" style={{ display: 'flex', alignItems: 'center', gap: '0.85rem', marginTop: '0.5rem' }}>
                  <span style={{ fontFamily: 'var(--font-code)', fontSize: '0.76rem', fontWeight: 700, color: 'var(--text-heading)', flexShrink: 0 }}>
                    {activeMilestone.index}{' '}
                    <span style={{ color: 'var(--text-faint)', fontWeight: 500 }}>
                      / 0{STORY_TIMELINE.length}
                    </span>
                  </span>
                  <div
                    className="story-dial-progress-track"
                    style={{
                      flex: 1,
                      maxWidth: '170px',
                      height: '2px',
                      background: 'var(--border-subtle)',
                      position: 'relative',
                      overflow: 'hidden',
                    }}
                  >
                    <div
                      style={{
                        position: 'absolute',
                        inset: 0,
                        background: 'var(--text-heading)',
                        transformOrigin: 'left center',
                        transform: `scaleX(${((activeIndex + 1) / STORY_TIMELINE.length).toFixed(3)})`,
                        transition: 'transform 620ms var(--ease-editorial)',
                      }}
                    />
                  </div>
                </div>

                {/* Quick Milestone Index Selector */}
                <div ref={pillsRowRef} className="story-dial-pills" style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem', marginTop: '0.35rem' }}>
                  {STORY_TIMELINE.map((m, idx) => (
                    <button
                      key={m.id}
                      type="button"
                      onClick={() => handleSelectMilestone(idx)}
                      className={`filter-tab ${activeIndex === idx ? 'filter-tab--active' : ''}`}
                      style={{ padding: '0.3rem 0.62rem', fontSize: '0.69rem' }}
                    >
                      {m.index} · {m.category.split(' ')[0]}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Right Chronological Scrolling Spine */}
          <div ref={spineTrackRef} style={{ position: 'relative' }}>
            {/* Base Spine Track */}
            <div
              aria-hidden="true"
              style={{
                position: 'absolute',
                left: '7px',
                top: '10px',
                bottom: '28px',
                width: '1.5px',
                background: 'var(--border-subtle)',
              }}
            />

            {/* GSAP Scrubbed Active Spine */}
            <div
              ref={spineProgressRef}
              aria-hidden="true"
              style={{
                position: 'absolute',
                left: '7px',
                top: '10px',
                bottom: '28px',
                width: '1.5px',
                background: 'var(--text-heading)',
                transformOrigin: 'top center',
                transform: 'scaleY(0.1)',
              }}
            />

            {STORY_TIMELINE.map((item, idx) => {
              const isActive = idx === activeIndex;
              return (
                <article
                  key={item.id}
                  ref={(el) => {
                    milestoneRefs.current[idx] = el;
                  }}
                  onClick={() => setActiveIndex(idx)}
                  className={`story-milestone-item ${
                    isActive ? 'story-milestone-item--active' : 'story-milestone-item--muted'
                  }`}
                  style={{ cursor: 'pointer' }}
                >
                  {/* Milestone Node Dot */}
                  <span
                    aria-hidden="true"
                    style={{
                      position: 'absolute',
                      left: '0px',
                      top: '6px',
                      width: '15px',
                      height: '15px',
                      borderRadius: '50%',
                      background: isActive ? 'var(--text-heading)' : 'var(--bg-secondary)',
                      border: `2px solid ${isActive ? 'var(--text-heading)' : 'var(--border-strong)'}`,
                      boxShadow: isActive ? '0 0 0 5px var(--accent-soft)' : 'none',
                      transition:
                        'background-color 420ms var(--ease-editorial), border-color 420ms var(--ease-editorial), box-shadow 460ms var(--ease-editorial)',
                    }}
                  />

                  <div
                    className="editorial-surface story-milestone-card"
                    style={{
                      padding: '1.65rem 1.8rem',
                      borderColor: isActive ? 'var(--accent-border)' : 'var(--border-subtle)',
                    }}
                  >
                    <div
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        flexWrap: 'wrap',
                        gap: '0.5rem',
                        marginBottom: '0.55rem',
                      }}
                    >
                      <span
                        style={{
                          fontFamily: 'var(--font-code)',
                          fontSize: '0.7rem',
                          fontWeight: 700,
                          letterSpacing: '0.1em',
                          textTransform: 'uppercase',
                          color: 'var(--accent-text)',
                        }}
                      >
                        {item.index} · {item.category}
                      </span>
                      <span
                        style={{
                          fontFamily: 'var(--font-code)',
                          fontSize: '0.71rem',
                          color: 'var(--text-muted)',
                        }}
                      >
                        {item.durationOrPeriod}
                      </span>
                    </div>

                    <h3
                      style={{
                        fontFamily: 'var(--font-heading)',
                        fontSize: '1.26rem',
                        fontWeight: 700,
                        color: 'var(--text-heading)',
                        lineHeight: 1.25,
                      }}
                    >
                      {item.role}
                    </h3>

                    <div
                      style={{
                        fontSize: '0.9rem',
                        fontWeight: 600,
                        color: 'var(--text-muted)',
                        marginTop: '0.2rem',
                      }}
                    >
                      {item.organization}
                    </div>

                    <p
                      style={{
                        fontSize: '0.92rem',
                        color: 'var(--text-body)',
                        lineHeight: 1.65,
                        marginTop: '0.85rem',
                      }}
                    >
                      {item.summary}
                    </p>

                    <ul
                      style={{
                        listStyle: 'none',
                        display: 'flex',
                        flexDirection: 'column',
                        gap: '0.45rem',
                        marginTop: '0.95rem',
                        paddingTop: '0.85rem',
                        borderTop: '1px solid var(--border-subtle)',
                      }}
                    >
                      {item.bullets.map((bullet) => (
                        <li
                          key={bullet}
                          style={{
                            display: 'flex',
                            gap: '0.6rem',
                            fontSize: '0.88rem',
                            color: 'var(--text-muted)',
                            lineHeight: 1.58,
                          }}
                        >
                          <span aria-hidden="true" style={{ color: 'var(--accent-text)', fontWeight: 700 }}>—</span>
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </article>
              );
            })}
          </div>
        </div>

        {/* Verified Academic & Technical Credentials Strip (Preserving Authentic Certificates) */}
        <ScrollReveal delay={100} duration={1.15} distance={28}>
          <div
            style={{
              marginTop: '2.5rem',
              paddingTop: '2.25rem',
              borderTop: '1px solid var(--border-subtle)',
            }}
          >
            <div
              className="editorial-surface"
              style={{
                padding: '1.35rem 1.6rem',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                flexWrap: 'wrap',
                gap: '1rem',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem' }}>
                <span
                  style={{
                    width: '40px',
                    height: '40px',
                    borderRadius: '6px',
                    background: 'var(--accent-soft)',
                    border: '1px solid var(--accent-border)',
                    color: 'var(--accent-text)',
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexShrink: 0,
                  }}
                >
                  <Award size={19} />
                </span>
                <div>
                  <div style={{ fontFamily: 'var(--font-code)', fontSize: '0.68rem', letterSpacing: '0.1em', color: 'var(--accent-text)', fontWeight: 700 }}>
                    VERIFIED CREDENTIALS
                  </div>
                  <div style={{ fontSize: '0.94rem', fontWeight: 600, color: 'var(--text-heading)', marginTop: '0.12rem' }}>
                    {featuredCert ? `${featuredCert.title} — ${featuredCert.issuer}` : 'Verified Technical Certificates'}
                  </div>
                </div>
              </div>

              {verifiedFiles.length > 0 && (
                <button
                  type="button"
                  onClick={() => setShowVault((prev) => !prev)}
                  aria-expanded={showVault}
                  className="btn-secondary"
                  style={{ padding: '0.52rem 0.95rem', fontSize: '0.8rem' }}
                >
                  <ShieldCheck size={15} />
                  <span>
                    {showVault
                      ? 'Hide Certificate Archive'
                      : `Browse ${verifiedFiles.length} Verified Certificates`}
                  </span>
                  {showVault ? <ChevronUp size={15} /> : <ChevronDown size={15} />}
                </button>
              )}
            </div>

            {showVault && (
              <div ref={vaultRef} className="certs-vault-grid" style={{ marginTop: '1rem' }}>
                {verifiedFiles.map((cert) => (
                  <article
                    key={cert.title}
                    className="editorial-surface vault-cert-item"
                    style={{
                      padding: '1.1rem',
                      display: 'flex',
                      flexDirection: 'column',
                      justifyContent: 'space-between',
                      gap: '0.75rem',
                    }}
                  >
                    <div>
                      <div style={{ fontFamily: 'var(--font-code)', fontSize: '0.67rem', color: 'var(--accent-text)', fontWeight: 600 }}>
                        {cert.issuer}
                      </div>
                      <h4 style={{ fontFamily: 'var(--font-heading)', fontSize: '0.9rem', fontWeight: 700, color: 'var(--text-heading)', marginTop: '0.25rem', lineHeight: 1.35 }}>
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
                          fontSize: '0.78rem',
                          fontWeight: 600,
                          color: 'var(--accent-text)',
                          textDecoration: 'none',
                          paddingTop: '0.6rem',
                          borderTop: '1px solid var(--border-subtle)',
                        }}
                      >
                        <span>Open Document</span>
                        <ExternalLink size={12} />
                      </a>
                    )}
                  </article>
                ))}
              </div>
            )}
          </div>
        </ScrollReveal>
      </section>
    </div>
  );
};
