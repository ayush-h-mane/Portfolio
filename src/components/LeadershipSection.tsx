import React, { useEffect, useRef, useState } from 'react';
import { Award, CheckCircle2, Maximize2, X } from 'lucide-react';
import { LEADERSHIP_PROFILE } from '../data/portfolioData';
import type { LeadershipGalleryItem } from '../types/portfolio';
import {
  gsap,
  lockSmoothScroll,
  prefersReducedMotion,
  unlockSmoothScroll,
} from '../utils/smoothScroll';
import { ScrollReveal } from './ScrollReveal';
import { DecryptedText, SplitText, TiltedCard } from './reactbits';

export const LeadershipSection: React.FC = () => {
  const [lightboxItem, setLightboxItem] = useState<LeadershipGalleryItem | null>(null);
  const lightboxCardRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!lightboxItem) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxItem(null);
    };
    lockSmoothScroll();
    window.addEventListener('keydown', onKeyDown);

    let ctx: gsap.Context | null = null;
    if (lightboxCardRef.current && !prefersReducedMotion()) {
      ctx = gsap.context(() => {
        gsap.fromTo(
          lightboxCardRef.current,
          { opacity: 0, scale: 0.95, y: 12 },
          { opacity: 1, scale: 1, y: 0, duration: 0.3, ease: 'power3.out', clearProps: 'transform' }
        );
      }, lightboxCardRef);
    }

    return () => {
      ctx?.revert();
      unlockSmoothScroll();
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [lightboxItem]);

  return (
    <div className="editorial-band">
      <section id="leadership" className="editorial-container" aria-label="Leadership — Acharya Kannada Vedike">
        <div className="section-header-block">
          <div className="section-kicker">
            <DecryptedText text="04 · Leadership — Acharya Kannada Vedike" animateOn="view" />
          </div>
          <SplitText
            as="h2"
            text={LEADERSHIP_PROFILE.displayTitle}
            className="section-heading"
            splitType="words"
            stagger={0.04}
          />
          <p className="section-subtitle">
            {LEADERSHIP_PROFILE.institution} · Technical Ownership, Cultural Programs &amp; Digital Transformation
          </p>
        </div>

        <div className="leadership-editorial-grid">
          {/* Left Editorial Ownership Dossier */}
          <ScrollReveal delay={40}>
            <article
              className="editorial-surface"
              style={{
                padding: '2rem',
                borderColor: 'var(--accent-border)',
                display: 'flex',
                flexDirection: 'column',
                gap: '1.35rem',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.9rem' }}>
                <span
                  style={{
                    width: '46px',
                    height: '46px',
                    borderRadius: '6px',
                    background: 'var(--text-heading)',
                    color: 'var(--bg-page)',
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexShrink: 0,
                  }}
                >
                  <Award size={21} />
                </span>
                <div>
                  <div
                    style={{
                      fontFamily: 'var(--font-code)',
                      fontSize: '0.68rem',
                      fontWeight: 700,
                      letterSpacing: '0.1em',
                      textTransform: 'uppercase',
                      color: 'var(--accent-text)',
                    }}
                  >
                    Institutional Position
                  </div>
                  <h3
                    style={{
                      fontFamily: 'var(--font-heading)',
                      fontSize: '1.25rem',
                      fontWeight: 700,
                      color: 'var(--text-heading)',
                      lineHeight: 1.22,
                      marginTop: '0.15rem',
                    }}
                  >
                    {LEADERSHIP_PROFILE.displayTitle}
                  </h3>
                  <div style={{ fontSize: '0.88rem', fontWeight: 600, color: 'var(--text-muted)', marginTop: '0.15rem' }}>
                    {LEADERSHIP_PROFILE.institution}
                  </div>
                </div>
              </div>

              <p style={{ fontSize: '0.96rem', color: 'var(--text-body)', lineHeight: 1.75 }}>
                {LEADERSHIP_PROFILE.description}
              </p>

              <div style={{ paddingTop: '1rem', borderTop: '1px solid var(--border-subtle)' }}>
                <div
                  style={{
                    fontFamily: 'var(--font-code)',
                    fontSize: '0.69rem',
                    fontWeight: 700,
                    letterSpacing: '0.1em',
                    textTransform: 'uppercase',
                    color: 'var(--text-muted)',
                    marginBottom: '0.8rem',
                  }}
                >
                  Leadership Highlights
                </div>
                <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
                  {LEADERSHIP_PROFILE.contributions.map((item) => (
                    <li
                      key={item}
                      style={{
                        display: 'flex',
                        alignItems: 'flex-start',
                        gap: '0.6rem',
                        fontSize: '0.92rem',
                        color: 'var(--text-body)',
                        lineHeight: 1.56,
                      }}
                    >
                      <CheckCircle2
                        size={15}
                        color="var(--accent-text)"
                        style={{ marginTop: '3px', flexShrink: 0 }}
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          </ScrollReveal>

          {/* Right Editorial Authentic AKV Media Gallery */}
          <div className="leadership-gallery-grid">
            {LEADERSHIP_PROFILE.gallery.map((media, idx) => (
              <ScrollReveal key={media.id} delay={60 + idx * 50}>
                <TiltedCard maxTilt={4} scaleOnHover={1.012} style={{ height: '100%' }}>
                  <button
                    type="button"
                    data-cursor="VIEW MORE"
                    onClick={() => setLightboxItem(media)}
                    aria-label={`Inspect ${media.title}`}
                    className="editorial-surface editorial-surface--interactive editorial-media-zoom"
                    style={{
                      width: '100%',
                      height: '100%',
                      padding: 0,
                      overflow: 'hidden',
                      textAlign: 'left',
                      cursor: 'pointer',
                      display: 'flex',
                      flexDirection: 'column',
                    }}
                  >
                    <div
                      style={{
                        position: 'relative',
                        width: '100%',
                        aspectRatio: '4 / 3',
                        background: 'var(--bg-secondary)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        padding: '1.75rem',
                        overflow: 'hidden',
                      }}
                    >
                      <img
                        src={media.image}
                        alt={media.title}
                        loading="lazy"
                        decoding="async"
                        style={{
                          width: '100%',
                          height: '100%',
                          maxHeight: '240px',
                          objectFit: 'contain',
                          borderRadius: '4px',
                        }}
                      />
                      <span
                        aria-hidden="true"
                        style={{
                          position: 'absolute',
                          top: '10px',
                          right: '10px',
                          width: '28px',
                          height: '28px',
                          borderRadius: '5px',
                          background: 'var(--bg-surface)',
                          border: '1px solid var(--border-subtle)',
                          color: 'var(--text-heading)',
                          display: 'inline-flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                        }}
                      >
                        <Maximize2 size={12} />
                      </span>
                    </div>

                    <div style={{ padding: '0.9rem 1rem', borderTop: '1px solid var(--border-subtle)' }}>
                      <span
                        style={{
                          fontFamily: 'var(--font-code)',
                          fontSize: '0.65rem',
                          fontWeight: 600,
                          letterSpacing: '0.09em',
                          textTransform: 'uppercase',
                          color: 'var(--accent-text)',
                        }}
                      >
                        {media.tag}
                      </span>
                      <div
                        style={{
                          fontFamily: 'var(--font-heading)',
                          fontSize: '0.9rem',
                          fontWeight: 700,
                          color: 'var(--text-heading)',
                          marginTop: '0.2rem',
                          lineHeight: 1.3,
                        }}
                      >
                        {media.title}
                      </div>
                      <p style={{ fontSize: '0.78rem', color: 'var(--text-muted)', marginTop: '0.25rem', lineHeight: 1.48 }}>
                        {media.caption}
                      </p>
                    </div>
                  </button>
                </TiltedCard>
              </ScrollReveal>
            ))}
          </div>
        </div>

        {/* Lightbox Preview Modal */}
        {lightboxItem && (
          <div
            role="dialog"
            aria-modal="true"
            aria-label={lightboxItem.title}
            data-lenis-prevent
            onClick={() => setLightboxItem(null)}
            style={{
              position: 'fixed',
              inset: 0,
              zIndex: 230,
              background: 'rgba(17, 19, 23, 0.84)',
              backdropFilter: 'blur(8px)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              padding: '1.5rem',
            }}
          >
            <div
              ref={lightboxCardRef}
              onClick={(e) => e.stopPropagation()}
              style={{
                maxWidth: '740px',
                width: '100%',
                background: 'var(--bg-surface)',
                border: '1px solid var(--border-strong)',
                borderRadius: '10px',
                overflow: 'hidden',
                boxShadow: 'var(--shadow-lg)',
              }}
            >
              <div
                style={{
                  padding: '1rem 1.25rem',
                  borderBottom: '1px solid var(--border-subtle)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                }}
              >
                <div>
                  <div style={{ fontFamily: 'var(--font-heading)', fontSize: '0.98rem', fontWeight: 700, color: 'var(--text-heading)' }}>
                    {lightboxItem.title}
                  </div>
                  <div style={{ fontSize: '0.79rem', color: 'var(--text-muted)' }}>
                    {lightboxItem.caption}
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setLightboxItem(null)}
                  className="icon-btn"
                  aria-label="Close gallery preview"
                >
                  <X size={16} />
                </button>
              </div>
              <div
                style={{
                  padding: '1.25rem',
                  background: 'var(--bg-secondary)',
                  display: 'flex',
                  justifyContent: 'center',
                }}
              >
                <img
                  src={lightboxItem.image}
                  alt={lightboxItem.title}
                  style={{ maxHeight: '72vh', width: 'auto', objectFit: 'contain', borderRadius: '6px' }}
                />
              </div>
            </div>
          </div>
        )}
      </section>
    </div>
  );
};
