import React from 'react';
import { ArrowUp, ArrowUpRight, Download, Mail } from 'lucide-react';
import { DISCIPLINE_DOORS, PERSONAL_INFO } from '../data/portfolioData';
import type { DisciplineDoorId, NavSection } from '../types/portfolio';
import { scrollToSection } from '../utils/smoothScroll';
import { GithubIcon, LinkedinIcon } from './Icons';
import { ScrollReveal } from './ScrollReveal';

interface FooterProps {
  onNavigate?: (section: NavSection) => void;
  onSelectDoor?: (doorId: DisciplineDoorId) => void;
}

const FOOTER_NAV: { label: string; id: NavSection }[] = [
  { label: 'Home', id: 'home' },
  { label: 'About', id: 'about' },
  { label: 'Work', id: 'work' },
  { label: 'Experience', id: 'experience' },
  { label: 'Leadership', id: 'leadership' },
  { label: 'Contact', id: 'contact' },
];

export const Footer: React.FC<FooterProps> = ({ onNavigate, onSelectDoor }) => {
  const handleNav = (e: React.MouseEvent, id: NavSection) => {
    e.preventDefault();
    if (onNavigate) {
      onNavigate(id);
    } else {
      scrollToSection(id === 'home' ? 0 : `#${id}`);
    }
  };

  return (
    <footer
      style={{
        background: 'var(--footer-bg)',
        color: 'var(--footer-body)',
        borderTop: '1px solid var(--footer-border)',
      }}
    >
      <div
        style={{
          maxWidth: '1240px',
          margin: '0 auto',
          padding: '4.5rem 2rem 2.5rem',
          display: 'flex',
          flexDirection: 'column',
          gap: '3.25rem',
        }}
      >
        {/* Top Editorial Closing Banner */}
        <ScrollReveal delay={60} duration={1.18} distance={28} start="top 95%">
          <div
            style={{
              display: 'flex',
              alignItems: 'flex-end',
              justifyContent: 'space-between',
              flexWrap: 'wrap',
              gap: '2rem',
              paddingBottom: '2.75rem',
              borderBottom: '1px solid var(--footer-border)',
            }}
          >
          <div style={{ maxWidth: '640px' }}>
            <div
              style={{
                fontFamily: 'var(--font-code)',
                fontSize: '0.72rem',
                fontWeight: 600,
                letterSpacing: '0.14em',
                textTransform: 'uppercase',
                color: 'var(--footer-accent)',
                marginBottom: '0.8rem',
              }}
            >
              {PERSONAL_INFO.shortLocation} · {PERSONAL_INFO.careerGoal}
            </div>
            <h2
              style={{
                fontFamily: 'var(--font-heading)',
                fontSize: 'clamp(1.9rem, 4vw, 3.1rem)',
                fontWeight: 700,
                letterSpacing: '-0.03em',
                lineHeight: 1.08,
                color: 'var(--footer-heading)',
              }}
            >
              {PERSONAL_INFO.displayName}
            </h2>
            <p style={{ fontSize: '0.98rem', color: 'var(--footer-body)', marginTop: '0.6rem', lineHeight: 1.65 }}>
              {PERSONAL_INFO.title} — {PERSONAL_INFO.tagline}
            </p>
          </div>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.7rem' }}>
            <a
              href="#contact"
              onClick={(e) => handleNav(e, 'contact')}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.5rem',
                padding: '0.76rem 1.35rem',
                borderRadius: '6px',
                background: 'var(--footer-cta-bg)',
                color: 'var(--footer-cta-ink)',
                fontSize: '0.86rem',
                fontWeight: 600,
                textDecoration: 'none',
              }}
            >
              <Mail size={14} />
              <span>Start an Enquiry</span>
            </a>
            <a
              href={PERSONAL_INFO.cvUrl}
              download="Ayush_H_Mane_Resume.pdf"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.5rem',
                padding: '0.76rem 1.3rem',
                borderRadius: '6px',
                border: '1px solid var(--footer-border)',
                color: 'var(--footer-heading)',
                fontSize: '0.86rem',
                fontWeight: 600,
                textDecoration: 'none',
              }}
            >
              <Download size={14} />
              <span>Resume</span>
            </a>
          </div>
        </div>
        </ScrollReveal>

        {/* Structured Footer Columns */}
        <ScrollReveal delay={160} duration={1.18} distance={26} start="top 97%">
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))',
              gap: '2rem',
            }}
          >
          {/* Navigation */}
          <div>
            <h3 style={{ fontFamily: 'var(--font-code)', fontSize: '0.7rem', letterSpacing: '0.13em', textTransform: 'uppercase', color: 'var(--footer-muted)', marginBottom: '0.9rem' }}>
              Navigation
            </h3>
            <nav aria-label="Footer navigation" style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.55rem 1rem' }}>
              {FOOTER_NAV.map((link) => (
                <a
                  key={link.id}
                  href={`#${link.id}`}
                  onClick={(e) => handleNav(e, link.id)}
                  style={{ fontSize: '0.88rem', color: 'var(--footer-heading)', textDecoration: 'none', fontWeight: 500 }}
                >
                  {link.label}
                </a>
              ))}
            </nav>
          </div>

          {/* Engineering Portals */}
          <div>
            <h3 style={{ fontFamily: 'var(--font-code)', fontSize: '0.7rem', letterSpacing: '0.13em', textTransform: 'uppercase', color: 'var(--footer-muted)', marginBottom: '0.9rem' }}>
              Portals
            </h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              {DISCIPLINE_DOORS.map((door) => (
                <button
                  key={door.id}
                  type="button"
                  onClick={() => onSelectDoor?.(door.id)}
                  style={{
                    background: 'none',
                    border: 'none',
                    padding: 0,
                    textAlign: 'left',
                    fontSize: '0.86rem',
                    color: 'var(--footer-heading)',
                    cursor: 'pointer',
                    fontWeight: 500,
                  }}
                >
                  {door.doorNumber} · {door.title}
                </button>
              ))}
            </div>
          </div>

          {/* Professional Links & Focus */}
          <div>
            <h3 style={{ fontFamily: 'var(--font-code)', fontSize: '0.7rem', letterSpacing: '0.13em', textTransform: 'uppercase', color: 'var(--footer-muted)', marginBottom: '0.9rem' }}>
              Connect &amp; Focus
            </h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.55rem', fontSize: '0.86rem' }}>
              <a
                href={PERSONAL_INFO.github}
                target="_blank"
                rel="noopener noreferrer"
                style={{ display: 'inline-flex', alignItems: 'center', gap: '0.45rem', color: 'var(--footer-heading)', textDecoration: 'none' }}
              >
                <GithubIcon size={14} />
                <span>GitHub</span>
                <ArrowUpRight size={13} color="var(--footer-accent)" />
              </a>
              <a
                href={PERSONAL_INFO.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                style={{ display: 'inline-flex', alignItems: 'center', gap: '0.45rem', color: 'var(--footer-heading)', textDecoration: 'none' }}
              >
                <LinkedinIcon size={14} />
                <span>LinkedIn</span>
                <ArrowUpRight size={13} color="var(--footer-accent)" />
              </a>
              <div style={{ color: 'var(--footer-body)', marginTop: '0.25rem' }}>
                {PERSONAL_INFO.shortLocation} · {PERSONAL_INFO.careerGoal}
              </div>
            </div>
          </div>
        </div>
        </ScrollReveal>

        {/* Bottom Copyright & Back to Top */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: '1rem',
            paddingTop: '1.5rem',
            borderTop: '1px solid var(--footer-border)',
            fontSize: '0.8rem',
            color: 'var(--footer-muted)',
          }}
        >
          <span>© {new Date().getFullYear()} {PERSONAL_INFO.name}. Engineered in Bengaluru, India.</span>
          <button
            type="button"
            onClick={() => scrollToSection(0)}
            style={{
              background: 'none',
              border: 'none',
              color: 'var(--footer-heading)',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.4rem',
              fontFamily: 'var(--font-code)',
              fontSize: '0.75rem',
              letterSpacing: '0.07em',
              cursor: 'pointer',
            }}
          >
            <span>BACK TO TOP</span>
            <ArrowUp size={14} />
          </button>
        </div>
      </div>
    </footer>
  );
};
