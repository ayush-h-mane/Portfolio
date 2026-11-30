import React, { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import {
  ArrowUpRight,
  Menu,
  Moon,
  Sun,
  Terminal,
  X,
} from 'lucide-react';
import { DISCIPLINE_DOORS, PERSONAL_INFO } from '../data/portfolioData';
import type { DisciplineDoorId, NavSection } from '../types/portfolio';
import {
  ScrollTrigger,
  gsap,
  lockSmoothScroll,
  prefersReducedMotion,
  unlockSmoothScroll,
} from '../utils/smoothScroll';

interface HeaderProps {
  activeSection: NavSection;
  onNavigate: (section: NavSection) => void;
  onSelectDoor: (doorId: DisciplineDoorId) => void;
  onOpenTerminal?: () => void;
  theme: 'light' | 'dark';
  onToggleTheme: (origin?: { x: number; y: number }) => void;
}

const NAV_LINKS: { id: NavSection; label: string; overlayLabel: string; index: string }[] = [
  { id: 'home', label: 'Home', overlayLabel: 'HOME', index: '00' },
  { id: 'about', label: 'About', overlayLabel: 'ABOUT', index: '01' },
  { id: 'work', label: 'Work', overlayLabel: 'WORK', index: '02' },
  { id: 'experience', label: 'Experience', overlayLabel: 'EXPERIENCE', index: '03' },
  { id: 'leadership', label: 'Leadership', overlayLabel: 'LEADERSHIP', index: '04' },
  { id: 'contact', label: 'Contact', overlayLabel: 'CONTACT', index: '05' },
];

function formatBengaluruTime(): string {
  try {
    return new Intl.DateTimeFormat('en-IN', {
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: true,
      timeZone: 'Asia/Kolkata',
    }).format(new Date());
  } catch {
    return 'IST';
  }
}

export const Header: React.FC<HeaderProps> = ({
  activeSection,
  onNavigate,
  onSelectDoor,
  onOpenTerminal,
  theme,
  onToggleTheme,
}) => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [localTime, setLocalTime] = useState<string>(() => formatBengaluruTime());
  const [indicator, setIndicator] = useState<{ left: number; width: number; ready: boolean }>({
    left: 0,
    width: 0,
    ready: false,
  });

  const overlayRef = useRef<HTMLDivElement>(null);
  const navRef = useRef<HTMLElement>(null);
  const linkRefs = useRef<Partial<Record<NavSection, HTMLAnchorElement | null>>>({});

  const measureIndicator = useCallback(() => {
    const activeEl = linkRefs.current[activeSection];
    if (!activeEl || activeEl.offsetWidth === 0) return;
    setIndicator({
      left: activeEl.offsetLeft,
      width: activeEl.offsetWidth,
      ready: true,
    });
  }, [activeSection]);

  useLayoutEffect(() => {
    measureIndicator();
  }, [measureIndicator]);

  useEffect(() => {
    const onResize = () => measureIndicator();
    window.addEventListener('resize', onResize, { passive: true });

    let ro: ResizeObserver | null = null;
    if (typeof ResizeObserver !== 'undefined' && navRef.current) {
      ro = new ResizeObserver(measureIndicator);
      ro.observe(navRef.current);
    }

    if (document.fonts?.ready) {
      document.fonts.ready.then(measureIndicator).catch(() => {});
    }

    return () => {
      window.removeEventListener('resize', onResize);
      ro?.disconnect();
    };
  }, [measureIndicator]);

  useEffect(() => {
    const st = ScrollTrigger.create({
      start: 16,
      end: 'max',
      onEnter: () => setScrolled(true),
      onLeaveBack: () => setScrolled(false),
    });
    setScrolled(window.scrollY > 16);

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);

    const clock = window.setInterval(() => {
      setLocalTime(formatBengaluruTime());
    }, 1000);

    return () => {
      st.kill();
      window.removeEventListener('keydown', onKeyDown);
      window.clearInterval(clock);
    };
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    lockSmoothScroll();
    let ctx: gsap.Context | null = null;
    if (overlayRef.current && !prefersReducedMotion()) {
      ctx = gsap.context(() => {
        gsap.fromTo(
          overlayRef.current,
          { opacity: 0 },
          { opacity: 1, duration: 0.45, ease: 'expo.out' }
        );
        gsap.fromTo(
          '.menu-stagger-item',
          { opacity: 0, y: 28 },
          {
            opacity: 1,
            y: 0,
            duration: 0.78,
            stagger: 0.065,
            delay: 0.08,
            ease: 'expo.out',
            clearProps: 'transform',
          }
        );
      }, overlayRef);
    }

    return () => {
      ctx?.revert();
      unlockSmoothScroll();
    };
  }, [menuOpen]);

  const handleLinkClick = (e: React.MouseEvent, section: NavSection) => {
    e.preventDefault();
    setMenuOpen(false);
    onNavigate(section);
  };

  const handleDoorJump = (doorId: DisciplineDoorId) => {
    setMenuOpen(false);
    onSelectDoor(doorId);
  };

  return (
    <>
      <header className={`site-header ${menuOpen ? 'site-header--menu-open' : ''}`}>
        <div className="header-split-shell">
          {/* Cluster 1 — Top-Left Real-Time Bengaluru Clock */}
          <div className={`header-cluster header-clock-cluster ${scrolled ? 'header-cluster--scrolled' : ''}`}>
            <a
              href="#home"
              onClick={(e) => handleLinkClick(e, 'home')}
              aria-label={`Bengaluru local time ${localTime} IST — Back to top`}
              className="header-clock"
            >
              <span className="header-live-dot" aria-hidden="true" />
              <span className="header-clock-city">BLR</span>
              <span className="header-clock-sep" aria-hidden="true">·</span>
              <time className="header-clock-time">{localTime}</time>
            </a>
          </div>

          {/* Cluster 2 — Centered Detached Navigation Pill */}
          <div className={`header-cluster header-nav-cluster ${scrolled ? 'header-cluster--scrolled' : ''}`}>
            <nav ref={navRef} aria-label="Primary navigation" className="desktop-nav">
              <span
                className="header-nav-indicator"
                aria-hidden="true"
                style={{
                  width: `${indicator.width}px`,
                  transform: `translate3d(${indicator.left}px, 0, 0)`,
                  opacity: indicator.ready ? 1 : 0,
                }}
              />
              {NAV_LINKS.map((link) => {
                const isActive = activeSection === link.id;
                return (
                  <a
                    key={link.id}
                    ref={(el) => {
                      linkRefs.current[link.id] = el;
                    }}
                    href={`#${link.id}`}
                    onClick={(e) => handleLinkClick(e, link.id)}
                    aria-current={isActive ? 'page' : undefined}
                    className={`header-nav-link ${isActive ? 'header-nav-link--active' : ''}`}
                  >
                    {link.label}
                  </a>
                );
              })}
            </nav>
          </div>

          {/* Cluster 3 — Top-Right Minimal Controls Cluster */}
          <div className={`header-cluster header-actions-cluster ${scrolled ? 'header-cluster--scrolled' : ''}`}>
            <button
              type="button"
              onClick={(e) => {
                const rect = e.currentTarget.getBoundingClientRect();
                onToggleTheme({
                  x: rect.left + rect.width / 2,
                  y: rect.top + rect.height / 2,
                });
              }}
              className="header-circle-btn header-theme-btn"
              aria-label={theme === 'light' ? 'Switch to night mode' : 'Switch to light mode'}
              title={theme === 'light' ? 'Switch to Night Theme' : 'Switch to Light Theme'}
            >
              <span className="theme-icon-stack" aria-hidden="true">
                <Moon
                  size={15}
                  className={`theme-icon theme-icon--moon ${theme === 'light' ? 'theme-icon--active' : ''}`}
                />
                <Sun
                  size={15}
                  className={`theme-icon theme-icon--sun ${theme === 'dark' ? 'theme-icon--active' : ''}`}
                />
              </span>
            </button>

            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={menuOpen}
              aria-controls="editorial-menu-overlay"
              className="header-circle-btn header-mobile-menu-btn"
            >
              {menuOpen ? <X size={16} /> : <Menu size={16} />}
            </button>
          </div>
        </div>
      </header>

      {/* Full-Screen Interactive Editorial Menu Overlay (Tablet & Mobile) */}
      {menuOpen && (
        <div
          ref={overlayRef}
          id="editorial-menu-overlay"
          role="dialog"
          aria-modal="true"
          aria-label="Site navigation menu"
          data-lenis-prevent
          className="menu-overlay"
        >
          <div className="menu-overlay-grid">
            {/* Left Primary Navigation Index */}
            <nav aria-label="Full navigation directory">
              <div
                className="menu-stagger-item"
                style={{
                  fontFamily: 'var(--font-code)',
                  fontSize: '0.72rem',
                  fontWeight: 600,
                  letterSpacing: '0.14em',
                  textTransform: 'uppercase',
                  color: 'var(--accent-text)',
                  marginBottom: '1rem',
                }}
              >
                Directory · {PERSONAL_INFO.shortLocation}
              </div>

              {NAV_LINKS.map((link) => {
                const isActive = activeSection === link.id;
                return (
                  <a
                    key={link.id}
                    href={`#${link.id}`}
                    onClick={(e) => handleLinkClick(e, link.id)}
                    aria-current={isActive ? 'page' : undefined}
                    className="menu-overlay-link menu-stagger-item"
                    style={{
                      color: isActive ? 'var(--accent-text)' : 'var(--text-heading)',
                    }}
                  >
                    <span>{link.overlayLabel}</span>
                    <span
                      style={{
                        fontFamily: 'var(--font-code)',
                        fontSize: '0.82rem',
                        fontWeight: 500,
                        color: isActive ? 'var(--accent-text)' : 'var(--text-faint)',
                      }}
                    >
                      {link.index}
                    </span>
                  </a>
                );
              })}
            </nav>

            {/* Right Discipline Portals & Direct Contact */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem', paddingTop: '0.5rem' }}>
              <div className="menu-stagger-item">
                <div
                  style={{
                    fontFamily: 'var(--font-code)',
                    fontSize: '0.72rem',
                    fontWeight: 600,
                    letterSpacing: '0.14em',
                    textTransform: 'uppercase',
                    color: 'var(--text-muted)',
                    marginBottom: '0.9rem',
                  }}
                >
                  Open a Discipline Portal
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.55rem' }}>
                  {DISCIPLINE_DOORS.map((door) => (
                    <button
                      key={door.id}
                      type="button"
                      onClick={() => handleDoorJump(door.id)}
                      className="editorial-surface editorial-surface--interactive"
                      style={{
                        width: '100%',
                        padding: '0.85rem 1rem',
                        cursor: 'pointer',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        gap: '0.75rem',
                        textAlign: 'left',
                      }}
                    >
                      <span style={{ display: 'flex', alignItems: 'center', gap: '0.7rem' }}>
                        <span style={{ fontFamily: 'var(--font-code)', fontSize: '0.72rem', color: 'var(--accent-text)', fontWeight: 700 }}>
                          {door.doorNumber}
                        </span>
                        <span style={{ fontFamily: 'var(--font-heading)', fontSize: '0.92rem', fontWeight: 600, color: 'var(--text-heading)' }}>
                          {door.title}
                        </span>
                      </span>
                      <ArrowUpRight size={15} color="var(--accent-text)" />
                    </button>
                  ))}
                </div>
              </div>

              <div
                className="menu-stagger-item"
                style={{
                  paddingTop: '1.25rem',
                  borderTop: '1px solid var(--border-subtle)',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '0.55rem',
                  fontSize: '0.88rem',
                  color: 'var(--text-muted)',
                }}
              >
                <div style={{ fontFamily: 'var(--font-code)', fontSize: '0.72rem', letterSpacing: '0.1em', color: 'var(--text-faint)' }}>
                  LOCATION &amp; DIRECT
                </div>
                <div style={{ color: 'var(--text-heading)', fontWeight: 600 }}>
                  {PERSONAL_INFO.location} · {localTime} IST
                </div>
                <a
                  href={`mailto:${PERSONAL_INFO.email}`}
                  style={{ color: 'var(--accent-text)', textDecoration: 'none', fontWeight: 600 }}
                >
                  {PERSONAL_INFO.email}
                </a>
                <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', marginTop: '0.35rem', alignItems: 'center' }}>
                  <a href={PERSONAL_INFO.github} target="_blank" rel="noopener noreferrer" style={{ textDecoration: 'none', fontWeight: 600, color: 'var(--text-heading)' }}>
                    GitHub ↗
                  </a>
                  <a href={PERSONAL_INFO.linkedin} target="_blank" rel="noopener noreferrer" style={{ textDecoration: 'none', fontWeight: 600, color: 'var(--text-heading)' }}>
                    LinkedIn ↗
                  </a>
                  <a href={PERSONAL_INFO.cvUrl} download="Ayush_H_Mane_Resume.pdf" style={{ textDecoration: 'none', fontWeight: 600, color: 'var(--text-heading)' }}>
                    Resume PDF ↓
                  </a>
                  {onOpenTerminal && (
                    <button
                      type="button"
                      onClick={() => {
                        setMenuOpen(false);
                        onOpenTerminal();
                      }}
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '0.35rem',
                        background: 'none',
                        border: 'none',
                        padding: 0,
                        font: 'inherit',
                        fontWeight: 600,
                        color: 'var(--accent-text)',
                        cursor: 'pointer',
                      }}
                    >
                      <Terminal size={13} />
                      <span>CLI</span>
                    </button>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
