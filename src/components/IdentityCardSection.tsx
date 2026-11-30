import React, { useEffect, useRef, useState } from 'react';
import { Cpu, MapPin, RotateCw, ShieldCheck } from 'lucide-react';
import { IDENTITY_CARD_CAPABILITIES, PERSONAL_INFO } from '../data/portfolioData';
import { gsap, isCoarsePointer, prefersReducedMotion } from '../utils/smoothScroll';
import { ScrollReveal } from './ScrollReveal';
import { DecryptedText, ScrollVelocity, SplitText } from './reactbits';

const VERIFIED_RIBBON_STACK = [
  'Python',
  'JavaScript',
  'C / C++',
  'SQL',
  'React.js',
  'Next.js',
  'Tailwind CSS',
  'FastAPI',
  'Node.js',
  'Express.js',
  'TensorFlow',
  'PyTorch',
  'Scikit-learn',
  'NLP & LLMs',
  'PostgreSQL',
  'Supabase',
  'MongoDB',
  'Capacitor',
];

export const IdentityCardSection: React.FC = () => {
  const [flipped, setFlipped] = useState(false);
  const [dragging, setDragging] = useState(false);

  const stageRef = useRef<HTMLDivElement>(null);
  const rotatorRef = useRef<HTMLDivElement>(null);
  const glareRef = useRef<HTMLDivElement>(null);
  const dragInfo = useRef({
    active: false,
    startX: 0,
    startY: 0,
    deltaX: 0,
    deltaY: 0,
    moved: false,
  });

  // Sync card resting angle whenever flipped toggles
  useEffect(() => {
    const el = rotatorRef.current;
    if (!el) return;
    const targetY = flipped ? 180 : 0;
    if (prefersReducedMotion()) {
      el.style.transform = `rotateX(0deg) rotateY(${targetY}deg)`;
      return;
    }
    gsap.to(el, {
      rotateX: 0,
      rotateY: targetY,
      duration: 0.94,
      ease: 'expo.out',
      overwrite: 'auto',
    });
  }, [flipped]);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const el = rotatorRef.current;
    const stage = stageRef.current;
    if (!el || !stage || prefersReducedMotion()) return;

    const rect = stage.getBoundingClientRect();
    const px = Math.min(1, Math.max(0, (e.clientX - rect.left) / rect.width));
    const py = Math.min(1, Math.max(0, (e.clientY - rect.top) / rect.height));

    if (glareRef.current) {
      glareRef.current.style.setProperty('--card-gx', `${(px * 100).toFixed(1)}%`);
      glareRef.current.style.setProperty('--card-gy', `${(py * 100).toFixed(1)}%`);
    }

    if (dragInfo.current.active) {
      const dx = e.clientX - dragInfo.current.startX;
      const dy = e.clientY - dragInfo.current.startY;
      dragInfo.current.deltaX = dx;
      dragInfo.current.deltaY = dy;
      if (Math.abs(dx) > 6 || Math.abs(dy) > 6) {
        dragInfo.current.moved = true;
      }

      const baseY = flipped ? 180 : 0;
      const dragRotY = baseY + dx * 0.45;
      const dragRotX = Math.max(-18, Math.min(18, -dy * 0.16));

      gsap.to(el, {
        rotateY: dragRotY,
        rotateX: dragRotX,
        duration: 0.14,
        ease: 'power2.out',
        overwrite: 'auto',
      });
      return;
    }

    if (isCoarsePointer()) return;

    const baseY = flipped ? 180 : 0;
    const tiltY = (px - 0.5) * 16;
    const tiltX = -(py - 0.5) * 12;

    gsap.to(el, {
      rotateY: baseY + tiltY,
      rotateX: tiltX,
      duration: 0.56,
      ease: 'expo.out',
      overwrite: 'auto',
    });
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType === 'touch') return;
    dragInfo.current = {
      active: true,
      startX: e.clientX,
      startY: e.clientY,
      deltaX: 0,
      deltaY: 0,
      moved: false,
    };
    setDragging(true);
    (e.currentTarget as HTMLElement).setPointerCapture?.(e.pointerId);
  };

  const handlePointerUp = () => {
    if (!dragInfo.current.active) return;
    const { deltaX, moved } = dragInfo.current;
    dragInfo.current.active = false;
    setDragging(false);

    if (moved && Math.abs(deltaX) > 68) {
      setFlipped((prev) => !prev);
      return;
    }

    const el = rotatorRef.current;
    if (el && !prefersReducedMotion()) {
      gsap.to(el, {
        rotateX: 0,
        rotateY: flipped ? 180 : 0,
        duration: 0.78,
        ease: 'expo.out',
        overwrite: 'auto',
      });
    }
  };

  const handlePointerLeave = () => {
    if (dragInfo.current.active) {
      handlePointerUp();
      return;
    }
    const el = rotatorRef.current;
    if (!el || prefersReducedMotion()) return;
    gsap.to(el, {
      rotateX: 0,
      rotateY: flipped ? 180 : 0,
      duration: 0.78,
      ease: 'expo.out',
      overwrite: 'auto',
    });
  };

  const handleCardClick = () => {
    if (dragInfo.current.moved) {
      dragInfo.current.moved = false;
      return;
    }
    setFlipped((prev) => !prev);
  };

  return (
    <div className="editorial-band--alt">
      <section id="about" className="editorial-container" aria-label="About and Interactive Engineering Identity Card">
        <div className="identity-layout">
          {/* Left Column: Editorial Engineering Narrative & Philosophy */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
            <div>
              <div className="section-kicker">
                <DecryptedText text="01 · About & Engineering Identity" animateOn="view" />
              </div>
              <SplitText
                as="h2"
                text="Software Craft Meets Applied Artificial Intelligence."
                className="section-heading"
                splitType="words"
                stagger={0.068}
                duration={1.15}
              />
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              {PERSONAL_INFO.aboutBio.map((paragraph, idx) => (
                <ScrollReveal key={idx} delay={idx * 120} duration={1.18} distance={28}>
                  <p
                    style={{
                      fontSize: idx === 0 ? '1.03rem' : '0.95rem',
                      fontWeight: idx === 0 ? 500 : 400,
                      color: idx === 0 ? 'var(--text-heading)' : 'var(--text-muted)',
                      lineHeight: 1.76,
                    }}
                  >
                    {paragraph}
                  </p>
                </ScrollReveal>
              ))}
            </div>

            {/* Structured Focus Areas Strip (Zero Fake Percentages) */}
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(195px, 1fr))',
                gap: '0.85rem',
                paddingTop: '0.5rem',
              }}
            >
              {PERSONAL_INFO.aboutPillars.slice(0, 4).map((pillar, idx) => (
                <ScrollReveal
                  key={pillar.id}
                  delay={80 + idx * 105}
                  duration={1.15}
                  distance={30}
                  style={{ height: '100%' }}
                >
                  <div
                    className="editorial-surface"
                    style={{
                      height: '100%',
                      padding: '1rem 1.1rem',
                      display: 'flex',
                      flexDirection: 'column',
                      gap: '0.35rem',
                    }}
                  >
                    <div
                      style={{
                        fontFamily: 'var(--font-heading)',
                        fontSize: '0.9rem',
                        fontWeight: 700,
                        color: 'var(--text-heading)',
                      }}
                    >
                      {pillar.title}
                    </div>
                    <div style={{ fontSize: '0.81rem', color: 'var(--text-muted)', lineHeight: 1.52 }}>
                      {pillar.description}
                    </div>
                  </div>
                </ScrollReveal>
              ))}
            </div>

            {/* Explicit Flip Control & Interaction Legend */}
            <ScrollReveal delay={200} duration={1.1} distance={24}>
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  flexWrap: 'wrap',
                  gap: '0.85rem',
                  paddingTop: '0.5rem',
                }}
              >
                <button
                  type="button"
                  onClick={() => setFlipped((prev) => !prev)}
                  className="btn-secondary"
                  aria-pressed={flipped}
                >
                  <RotateCw size={15} />
                  <span>{flipped ? 'Show Identity Front' : 'Flip Card for Capabilities'}</span>
                </button>
                <span
                  style={{
                    fontFamily: 'var(--font-code)',
                    fontSize: '0.72rem',
                    color: 'var(--text-faint)',
                  }}
                >
                  Drag to rotate · Click or tap to flip
                </span>
              </div>
            </ScrollReveal>
          </div>

          {/* Right Column: Interactive 3D Draggable, Tilting & Flippable Identity Card */}
          <ScrollReveal direction="scale" delay={180} duration={1.28} distance={36}>
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.9rem' }}>
            <div
              ref={stageRef}
              className="id-card-stage"
              data-cursor="DRAG · FLIP"
              onPointerMove={handlePointerMove}
              onPointerDown={handlePointerDown}
              onPointerUp={handlePointerUp}
              onPointerLeave={handlePointerLeave}
              onClick={handleCardClick}
              role="button"
              tabIndex={0}
              aria-label={
                flipped
                  ? 'Engineering Identity Card showing technical capabilities — press Enter to flip to front'
                  : 'Engineering Identity Card showing Ayush H Mane profile — press Enter to flip to capabilities'
              }
              aria-pressed={flipped}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  setFlipped((prev) => !prev);
                }
              }}
            >
              <div
                ref={rotatorRef}
                className={`id-card-rotator ${dragging ? 'id-card-rotator--dragging' : ''}`}
              >
                {/* FRONT FACE — ARCHITECTURAL ENGINEERING PASS */}
                <div className="id-card-face id-card-face--front">
                  <div ref={glareRef} className="id-card-specular" aria-hidden="true" />

                  <div
                    style={{
                      position: 'relative',
                      zIndex: 2,
                      height: '100%',
                      padding: '1.75rem',
                      display: 'flex',
                      flexDirection: 'column',
                      justifyContent: 'space-between',
                      gap: '1.25rem',
                    }}
                  >
                    {/* Card Header Registration */}
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                      <span
                        style={{
                          fontFamily: 'var(--font-code)',
                          fontSize: '0.68rem',
                          letterSpacing: '0.14em',
                          color: 'var(--id-front-accent)',
                          fontWeight: 600,
                        }}
                      >
                        IDENTITY PASS · SIDE A
                      </span>
                      <span
                        style={{
                          width: '36px',
                          height: '26px',
                          borderRadius: '5px',
                          border: '1px solid var(--id-front-border)',
                          background: 'var(--id-front-chip-bg)',
                          display: 'inline-flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          color: 'var(--id-front-heading)',
                        }}
                      >
                        <Cpu size={14} />
                      </span>
                    </div>

                    {/* Primary Identity Display (Elevated 3D Parallax Depth) */}
                    <div
                      className="id-card-layer-elevated"
                      style={{ display: 'flex', flexDirection: 'column', gap: '0.55rem' }}
                    >
                      <div
                        style={{
                          width: '44px',
                          height: '2px',
                          background: 'var(--id-front-accent)',
                          marginBottom: '0.35rem',
                        }}
                      />
                      <div
                        style={{
                          fontFamily: 'var(--font-heading)',
                          fontSize: '1.78rem',
                          fontWeight: 800,
                          letterSpacing: '-0.03em',
                          lineHeight: 1.08,
                          color: 'var(--id-front-heading)',
                        }}
                      >
                        {PERSONAL_INFO.displayName}
                      </div>
                      <div
                        style={{
                          fontFamily: 'var(--font-code)',
                          fontSize: '0.78rem',
                          fontWeight: 700,
                          letterSpacing: '0.12em',
                          color: 'var(--id-front-accent)',
                        }}
                      >
                        SOFTWARE ENGINEER
                      </div>
                      <div
                        style={{
                          fontFamily: 'var(--font-code)',
                          fontSize: '0.72rem',
                          letterSpacing: '0.09em',
                          color: 'var(--id-front-sub)',
                        }}
                      >
                        AI &amp; FULL-STACK SPECIALIZATION
                      </div>
                    </div>

                    {/* Structured Verified Credential Grid */}
                    <div
                      style={{
                        display: 'grid',
                        gridTemplateColumns: '1fr 1fr',
                        gap: '0.9rem 1rem',
                        paddingTop: '1.15rem',
                        borderTop: '1px solid var(--id-front-border)',
                      }}
                    >
                      <div>
                        <div style={{ fontFamily: 'var(--font-code)', fontSize: '0.62rem', letterSpacing: '0.1em', color: 'var(--id-front-label)' }}>
                          BASE
                        </div>
                        <div style={{ fontSize: '0.84rem', fontWeight: 600, color: 'var(--id-front-heading)', marginTop: '0.18rem', display: 'inline-flex', alignItems: 'center', gap: '0.3rem' }}>
                          <MapPin size={12} color="var(--id-front-accent)" />
                          <span>Bengaluru, India</span>
                        </div>
                      </div>

                      <div>
                        <div style={{ fontFamily: 'var(--font-code)', fontSize: '0.62rem', letterSpacing: '0.1em', color: 'var(--id-front-label)' }}>
                          TRACK
                        </div>
                        <div style={{ fontSize: '0.84rem', fontWeight: 600, color: 'var(--id-front-heading)', marginTop: '0.18rem' }}>
                          B.E. AIML
                        </div>
                      </div>

                      <div style={{ gridColumn: '1 / -1' }}>
                        <div style={{ fontFamily: 'var(--font-code)', fontSize: '0.62rem', letterSpacing: '0.1em', color: 'var(--id-front-label)' }}>
                          INSTITUTION
                        </div>
                        <div style={{ fontSize: '0.84rem', fontWeight: 600, color: 'var(--id-front-heading)', marginTop: '0.18rem' }}>
                          Acharya Institute of Technology · VTU
                        </div>
                      </div>

                      <div>
                        <div style={{ fontFamily: 'var(--font-code)', fontSize: '0.62rem', letterSpacing: '0.1em', color: 'var(--id-front-label)' }}>
                          GRADUATION
                        </div>
                        <div style={{ fontSize: '0.84rem', fontWeight: 600, color: 'var(--id-front-heading)', marginTop: '0.18rem' }}>
                          Class of 2027
                        </div>
                      </div>

                      <div>
                        <div style={{ fontFamily: 'var(--font-code)', fontSize: '0.62rem', letterSpacing: '0.1em', color: 'var(--id-front-label)' }}>
                          STANDING
                        </div>
                        <div style={{ fontSize: '0.84rem', fontWeight: 600, color: 'var(--id-front-accent)', marginTop: '0.18rem' }}>
                          CGPA 7.35
                        </div>
                      </div>
                    </div>

                    {/* Card Footer Prompt */}
                    <div
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        paddingTop: '0.85rem',
                        borderTop: '1px solid var(--id-front-border)',
                        fontFamily: 'var(--font-code)',
                        fontSize: '0.67rem',
                        color: 'var(--id-front-sub)',
                      }}
                    >
                      <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.35rem' }}>
                        <ShieldCheck size={13} color="var(--id-front-accent)" />
                        <span>HEAD · ACHARYA KANNADA VEDIKE</span>
                      </span>
                      <span style={{ color: 'var(--id-front-heading)', fontWeight: 600 }}>FLIP →</span>
                    </div>
                  </div>
                </div>

                {/* BACK FACE — ACTUAL ENGINEERING CAPABILITIES (NO RATINGS) */}
                <div className="id-card-face id-card-face--back">
                  <div
                    style={{
                      height: '100%',
                      padding: '1.55rem 1.65rem',
                      display: 'flex',
                      flexDirection: 'column',
                      justifyContent: 'space-between',
                      gap: '0.9rem',
                    }}
                  >
                    <div
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        paddingBottom: '0.75rem',
                        borderBottom: '1px solid var(--border-subtle)',
                      }}
                    >
                      <div>
                        <div style={{ fontFamily: 'var(--font-code)', fontSize: '0.66rem', letterSpacing: '0.12em', color: 'var(--accent-text)', fontWeight: 700 }}>
                          CAPABILITY MATRIX · SIDE B
                        </div>
                        <div style={{ fontFamily: 'var(--font-heading)', fontSize: '0.98rem', fontWeight: 700, color: 'var(--text-heading)', marginTop: '0.15rem' }}>
                          Verified Technical Stack
                        </div>
                      </div>
                      <span style={{ fontFamily: 'var(--font-code)', fontSize: '0.68rem', color: 'var(--text-faint)' }}>
                        ← FRONT
                      </span>
                    </div>

                    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.72rem', flex: 1 }}>
                      {IDENTITY_CARD_CAPABILITIES.map((group) => (
                        <div
                          key={group.label}
                          style={{
                            display: 'flex',
                            flexDirection: 'column',
                            gap: '0.26rem',
                          }}
                        >
                          <div
                            style={{
                              fontFamily: 'var(--font-code)',
                              fontSize: '0.64rem',
                              fontWeight: 700,
                              letterSpacing: '0.1em',
                              textTransform: 'uppercase',
                              color: 'var(--accent-text)',
                            }}
                          >
                            {group.label}
                          </div>
                          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.32rem' }}>
                            {group.items.map((tech) => (
                              <span
                                key={tech}
                                style={{
                                  fontFamily: 'var(--font-code)',
                                  fontSize: '0.7rem',
                                  padding: '0.18rem 0.48rem',
                                  borderRadius: '4px',
                                  background: 'var(--bg-secondary)',
                                  border: '1px solid var(--border-subtle)',
                                  color: 'var(--text-heading)',
                                }}
                              >
                                {tech}
                              </span>
                            ))}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div
              style={{
                fontFamily: 'var(--font-code)',
                fontSize: '0.7rem',
                letterSpacing: '0.07em',
                color: 'var(--text-faint)',
                textAlign: 'center',
              }}
            >
              {flipped ? 'SIDE B · VERIFIED CAPABILITIES' : 'SIDE A · ENGINEERING IDENTITY'}
            </div>
          </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Subtle Scroll-Velocity Technical Stack Ribbon */}
      <ScrollVelocity
        items={VERIFIED_RIBBON_STACK}
        baseSpeed={30}
        ariaLabel="Verified engineering languages, frameworks, and tools"
      />
    </div>
  );
};
