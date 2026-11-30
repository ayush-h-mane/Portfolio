import React, { useEffect, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, ArrowUpRight, MoveHorizontal } from 'lucide-react';
import { DISCIPLINE_DOORS } from '../data/portfolioData';
import type { DisciplineDoor, DisciplineDoorId } from '../types/portfolio';
import { gsap, prefersReducedMotion } from '../utils/smoothScroll';
import { ScrollReveal } from './ScrollReveal';
import { DecryptedText, SplitText } from './reactbits';

interface DoorWallSectionProps {
  activeDiscipline: DisciplineDoorId | 'all';
  onOpenDoor: (doorId: DisciplineDoorId) => void;
}

export const DoorWallSection: React.FC<DoorWallSectionProps> = ({
  activeDiscipline,
  onOpenDoor,
}) => {
  const [focusedDoorId, setFocusedDoorId] = useState<DisciplineDoorId>(
    activeDiscipline === 'all' ? DISCIPLINE_DOORS[0].id : activeDiscipline
  );
  const [openingDoorId, setOpeningDoorId] = useState<DisciplineDoorId | null>(null);
  const [isDragging, setIsDragging] = useState(false);

  const sectionRef = useRef<HTMLElement>(null);
  const corridorRef = useRef<HTMLDivElement>(null);
  const doorRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const dragState = useRef({ active: false, startX: 0, startScrollLeft: 0, moved: false });
  const openTimerRef = useRef<number | null>(null);

  useEffect(() => {
    if (activeDiscipline !== 'all') {
      setFocusedDoorId(activeDiscipline);
    }
  }, [activeDiscipline]);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el || prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.arch-door-unit',
        { opacity: 0, y: 44 },
        {
          opacity: 1,
          y: 0,
          duration: 1.22,
          stagger: 0.14,
          ease: 'expo.out',
          clearProps: 'transform',
          scrollTrigger: {
            trigger: '.door-wall-track',
            start: 'top 84%',
            once: true,
            fastScrollEnd: true,
          },
        }
      );
    }, el);

    return () => {
      ctx.revert();
      if (openTimerRef.current !== null) {
        window.clearTimeout(openTimerRef.current);
      }
    };
  }, []);

  // Sync mobile/tablet horizontal swipe scroll position with active dot & inspection plaque
  useEffect(() => {
    const corridor = corridorRef.current;
    if (!corridor) return;

    let rafId = 0;
    const onCorridorScroll = () => {
      if (rafId) return;
      rafId = requestAnimationFrame(() => {
        rafId = 0;
        if (corridor.scrollWidth <= corridor.clientWidth + 8) return;
        const centerX = corridor.scrollLeft + corridor.clientWidth / 2;
        let closestIdx = 0;
        let minDist = Infinity;
        doorRefs.current.forEach((btn, idx) => {
          if (!btn) return;
          const btnCenter = btn.offsetLeft + btn.offsetWidth / 2;
          const dist = Math.abs(btnCenter - centerX);
          if (dist < minDist) {
            minDist = dist;
            closestIdx = idx;
          }
        });
        const matched = DISCIPLINE_DOORS[closestIdx];
        if (matched) setFocusedDoorId(matched.id);
      });
    };

    corridor.addEventListener('scroll', onCorridorScroll, { passive: true });
    return () => {
      corridor.removeEventListener('scroll', onCorridorScroll);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, []);

  const focusedIndex = Math.max(
    0,
    DISCIPLINE_DOORS.findIndex((d) => d.id === focusedDoorId)
  );
  const focusedDoor: DisciplineDoor = DISCIPLINE_DOORS[focusedIndex] || DISCIPLINE_DOORS[0];

  const handleDoorActivate = (doorId: DisciplineDoorId) => {
    if (dragState.current.moved) return;
    setFocusedDoorId(doorId);
    setOpeningDoorId(doorId);

    if (openTimerRef.current !== null) {
      window.clearTimeout(openTimerRef.current);
    }

    const delay = prefersReducedMotion() ? 50 : 380;
    openTimerRef.current = window.setTimeout(() => {
      onOpenDoor(doorId);
      window.setTimeout(() => setOpeningDoorId(null), 460);
    }, delay);
  };

  const scrollToDoorIndex = (idx: number) => {
    const clamped = Math.max(0, Math.min(DISCIPLINE_DOORS.length - 1, idx));
    const door = DISCIPLINE_DOORS[clamped];
    if (!door) return;
    setFocusedDoorId(door.id);
    const btn = doorRefs.current[clamped];
    const corridor = corridorRef.current;
    if (btn && corridor && corridor.scrollWidth > corridor.clientWidth + 8) {
      const targetLeft = btn.offsetLeft - (corridor.clientWidth - btn.offsetWidth) / 2;
      corridor.scrollTo({ left: Math.max(0, targetLeft), behavior: prefersReducedMotion() ? 'auto' : 'smooth' });
    }
  };

  // Desktop pointer drag-to-pan across the architectural wall
  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType === 'touch') return;
    const corridor = corridorRef.current;
    if (!corridor || corridor.scrollWidth <= corridor.clientWidth + 4) return;

    dragState.current = {
      active: true,
      startX: e.clientX,
      startScrollLeft: corridor.scrollLeft,
      moved: false,
    };
    setIsDragging(true);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragState.current.active || !corridorRef.current) return;
    const dx = e.clientX - dragState.current.startX;
    if (Math.abs(dx) > 6) {
      dragState.current.moved = true;
    }
    corridorRef.current.scrollLeft = dragState.current.startScrollLeft - dx * 1.15;
  };

  const handlePointerUp = () => {
    if (!dragState.current.active) return;
    dragState.current.active = false;
    setIsDragging(false);
    window.setTimeout(() => {
      dragState.current.moved = false;
    }, 80);
  };

  return (
    <section
      ref={sectionRef}
      id="work"
      className="door-wall-band"
      aria-label="Interactive Discipline Door Wall"
    >
      {/* Top Architectural Header */}
      <div
        className="editorial-container"
        style={{ paddingBottom: '2.25rem' }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'flex-end',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: '1.25rem',
          }}
        >
          <div>
            <div className="section-kicker">
              <DecryptedText text="02 · Interactive Discipline Portals" animateOn="view" />
            </div>
            <SplitText
              as="h2"
              text="MY WORK, ONE PORTAL PER DISCIPLINE."
              className="section-heading"
              splitType="words"
              stagger={0.068}
              duration={1.15}
            />
            <ScrollReveal delay={140} duration={1.12} distance={24}>
              <p className="section-subtitle">
                Explore the technologies, systems and products I&apos;ve built. Hover a portal to
                preview its discipline, or select a door to open its engineering gallery.
              </p>
            </ScrollReveal>
          </div>

          {/* Wall Controls (Works smoothly across desktop, tablet, and mobile) */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <span
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.35rem',
                fontFamily: 'var(--font-code)',
                fontSize: '0.7rem',
                letterSpacing: '0.07em',
                color: 'var(--text-muted)',
                marginRight: '0.35rem',
              }}
            >
              <MoveHorizontal size={13} />
              <span>0{focusedIndex + 1} / 0{DISCIPLINE_DOORS.length}</span>
            </span>
            <button
              type="button"
              onClick={() => scrollToDoorIndex(focusedIndex - 1)}
              disabled={focusedIndex === 0}
              className="icon-btn"
              aria-label="Previous discipline portal"
              style={{ opacity: focusedIndex === 0 ? 0.45 : 1 }}
            >
              <ArrowLeft size={15} />
            </button>
            <button
              type="button"
              onClick={() => scrollToDoorIndex(focusedIndex + 1)}
              disabled={focusedIndex === DISCIPLINE_DOORS.length - 1}
              className="icon-btn"
              aria-label="Next discipline portal"
              style={{ opacity: focusedIndex === DISCIPLINE_DOORS.length - 1 ? 0.45 : 1 }}
            >
              <ArrowRight size={15} />
            </button>
          </div>
        </div>
      </div>

      {/* Horizontal Architectural Wall & Four Dimensional Arched Doors */}
      <div
        ref={corridorRef}
        className={`door-corridor-viewport ${isDragging ? 'door-corridor-viewport--dragging' : ''}`}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerLeave={handlePointerUp}
      >
        <div className="door-wall-track">
          {DISCIPLINE_DOORS.map((door, idx) => {
            const isOpening = openingDoorId === door.id;
            const isSelected = activeDiscipline === door.id || focusedDoorId === door.id;

            return (
              <button
                key={door.id}
                ref={(el) => {
                  doorRefs.current[idx] = el;
                }}
                type="button"
                data-cursor="OPEN PORTAL"
                onMouseEnter={() => setFocusedDoorId(door.id)}
                onFocus={() => setFocusedDoorId(door.id)}
                onClick={() => handleDoorActivate(door.id)}
                aria-label={`Open Door ${door.doorNumber}: ${door.title}`}
                aria-pressed={activeDiscipline === door.id}
                className={`arch-door-unit ${isOpening ? 'arch-door-unit--opening' : ''} ${
                  isSelected ? 'arch-door-unit--active' : ''
                }`}
              >
                {/* Portal Number Marker Above Arch */}
                <span
                  style={{
                    fontFamily: 'var(--font-code)',
                    fontSize: '0.68rem',
                    fontWeight: 600,
                    letterSpacing: '0.14em',
                    color: isSelected ? 'var(--accent-text)' : 'var(--text-faint)',
                    marginBottom: '0.55rem',
                    transition: 'color 0.2s ease',
                  }}
                >
                  DOOR {door.doorNumber}
                </span>

                {/* Dimensional Arched Architrave Frame */}
                <div className="arch-door-architrave">
                  <div className="arch-door-chamber">
                    {/* Illuminated Interior Chamber Preview */}
                    <div className="arch-door-chamber-content" aria-hidden="true">
                      <span
                        style={{
                          fontFamily: 'var(--font-code)',
                          fontSize: '0.65rem',
                          fontWeight: 700,
                          letterSpacing: '0.1em',
                          color: 'var(--door-chamber-kicker)',
                        }}
                      >
                        PORTAL {door.doorNumber}
                      </span>
                      <span
                        style={{
                          fontFamily: 'var(--font-heading)',
                          fontSize: '0.86rem',
                          fontWeight: 700,
                          lineHeight: 1.25,
                          color: 'var(--door-chamber-title)',
                        }}
                      >
                        {door.featuredWork[0]}
                      </span>
                      <span style={{ fontSize: '0.72rem', color: 'var(--door-chamber-sub)' }}>
                        {door.featuredWork[1]}
                      </span>
                    </div>

                    {/* Swinging 3D Architectural Door Leaf */}
                    <div
                      className={`arch-door-leaf arch-door-leaf--${door.finish} arch-door-leaf--${door.leafPattern}`}
                    >
                      {/* Brushed Brass Architectural Plaque */}
                      <div className="arch-door-plaque">
                        <div
                          style={{
                            fontFamily: 'var(--font-code)',
                            fontSize: '0.68rem',
                            fontWeight: 700,
                            letterSpacing: '0.1em',
                            lineHeight: 1.35,
                          }}
                        >
                          <div>{door.plaqueLine1}</div>
                          <div>{door.plaqueLine2}</div>
                        </div>
                      </div>

                      {/* Tactile Lever Handle & Escutcheon */}
                      <div className="arch-door-hardware" aria-hidden="true">
                        <div className="arch-door-lever" />
                        <div className="arch-door-keyhole" />
                      </div>
                    </div>
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Architectural Baseboard Molding */}
      <div className="door-wall-baseboard" aria-hidden="true" />

      {/* Mobile/Tablet Swipe Indicator Dots */}
      <div className="door-swipe-dots" role="tablist" aria-label="Swipe discipline portals">
        {DISCIPLINE_DOORS.map((door, idx) => (
          <button
            key={door.id}
            type="button"
            role="tab"
            aria-selected={focusedIndex === idx}
            aria-label={`Focus Door ${door.doorNumber}: ${door.title}`}
            onClick={() => scrollToDoorIndex(idx)}
            className={`door-swipe-dot ${focusedIndex === idx ? 'door-swipe-dot--active' : ''}`}
          />
        ))}
      </div>

      {/* Active Portal Architectural Inspection Bar */}
      <div
        className="editorial-container"
        style={{ paddingTop: '1.75rem', paddingBottom: '3.25rem' }}
      >
        <ScrollReveal delay={140} duration={1.18} distance={30}>
          <div
            className="editorial-surface"
            style={{
              padding: '1.5rem 1.75rem',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              flexWrap: 'wrap',
              gap: '1.5rem',
            }}
          >
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.45rem', maxWidth: '640px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem', flexWrap: 'wrap' }}>
                <span
                  style={{
                    fontFamily: 'var(--font-code)',
                    fontSize: '0.72rem',
                    fontWeight: 700,
                    letterSpacing: '0.1em',
                    color: 'var(--accent-text)',
                  }}
                >
                  DOOR {focusedDoor.doorNumber}
                </span>
                <span style={{ color: 'var(--border-strong)' }}>|</span>
                <h3
                  style={{
                    fontFamily: 'var(--font-heading)',
                    fontSize: '1.18rem',
                    fontWeight: 700,
                    color: 'var(--text-heading)',
                  }}
                >
                  {focusedDoor.title}
                </h3>
              </div>
              <p style={{ fontSize: '0.92rem', color: 'var(--text-muted)', lineHeight: 1.65 }}>
                {focusedDoor.description}
              </p>
              <div style={{ display: 'flex', alignItems: 'center', flexWrap: 'wrap', gap: '0.45rem', marginTop: '0.2rem' }}>
                <span style={{ fontFamily: 'var(--font-code)', fontSize: '0.68rem', color: 'var(--text-faint)', textTransform: 'uppercase', letterSpacing: '0.07em' }}>
                  Featured Work:
                </span>
                {focusedDoor.featuredWork.map((item) => (
                  <span key={item} className="tech-tag">
                    {item}
                  </span>
                ))}
              </div>
            </div>

            <button
              type="button"
              data-cursor="OPEN PORTAL"
              onClick={() => handleDoorActivate(focusedDoor.id)}
              className="btn-primary"
            >
              <span>Open {focusedDoor.title} Gallery</span>
              <ArrowUpRight size={15} />
            </button>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
};
