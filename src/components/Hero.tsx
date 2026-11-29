import React, { useEffect, useRef } from 'react';
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Download,
  Mail,
  MapPin,
} from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './Icons';
import { PERSONAL_INFO } from '../data/portfolioData';
import type { NavSection } from '../types/portfolio';
import { gsap, prefersReducedMotion } from '../utils/smoothScroll';
import { BlurText, DecryptedText, Magnet, SplitText } from './reactbits';

interface HeroProps {
  onNavigate: (section: NavSection) => void;
}

export const Hero: React.FC<HeroProps> = ({ onNavigate }) => {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section || prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.hero-gsap-item',
        { opacity: 0, y: 16 },
        {
          opacity: 1,
          y: 0,
          duration: 0.6,
          stagger: 0.065,
          delay: 0.08,
          ease: 'power3.out',
          clearProps: 'transform',
        }
      );

      // Subtle architectural rise reveal for the transparent portrait cutout
      gsap.fromTo(
        '.hero-portrait-cutout',
        { opacity: 0, y: 26 },
        {
          opacity: 1,
          y: 0,
          duration: 0.85,
          delay: 0.14,
          ease: 'power3.out',
          clearProps: 'transform',
        }
      );
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="home"
      className="hero-editorial-section"
      aria-label="Personal Introduction"
    >
      <div className="hero-editorial-grid">
        {/* Left Editorial Typography & Personal Introduction */}
        <div className="hero-copy-col">
          {/* Editorial Eyebrow */}
          <div className="hero-gsap-item">
            <span
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.5rem',
                fontFamily: 'var(--font-code)',
                fontSize: '0.72rem',
                fontWeight: 600,
                letterSpacing: '0.11em',
                textTransform: 'uppercase',
                color: 'var(--accent-text)',
              }}
            >
              <MapPin size={13} />
              <span>{PERSONAL_INFO.location}</span>
            </span>
          </div>

          {/* Primary Name & Role */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.55rem' }}>
            <SplitText
              as="h1"
              text={PERSONAL_INFO.displayName}
              splitType="chars"
              trigger="mount"
              delay={0.04}
              stagger={0.022}
              duration={0.58}
              y={30}
              style={{
                fontFamily: 'var(--font-heading)',
                fontSize: 'clamp(2.55rem, 5.6vw, 4.35rem)',
                fontWeight: 800,
                letterSpacing: '-0.032em',
                lineHeight: 1.03,
                color: 'var(--text-heading)',
              }}
            />

            <p
              style={{
                fontFamily: 'var(--font-code)',
                fontSize: 'clamp(0.82rem, 1.3vw, 0.95rem)',
                fontWeight: 600,
                letterSpacing: '0.11em',
                color: 'var(--accent-text)',
                textTransform: 'uppercase',
              }}
            >
              <DecryptedText text={PERSONAL_INFO.titleUpper} animateOn="mount" speed={20} />
            </p>
          </div>

          {/* Tagline */}
          <BlurText
            as="p"
            text={`“${PERSONAL_INFO.tagline}”`}
            trigger="mount"
            delay={0.14}
            stagger={0.032}
            duration={0.5}
            style={{
              fontFamily: 'var(--font-heading)',
              fontSize: 'clamp(1.1rem, 1.9vw, 1.38rem)',
              fontWeight: 600,
              color: 'var(--text-heading)',
              lineHeight: 1.4,
              letterSpacing: '-0.02em',
            }}
          />

          {/* Introduction Paragraph */}
          <p
            className="hero-gsap-item"
            style={{
              fontSize: '0.99rem',
              lineHeight: 1.76,
              color: 'var(--text-muted)',
              maxWidth: '590px',
            }}
          >
            {PERSONAL_INFO.intro}
          </p>

          {/* Structured Supporting Academic & Location Metadata */}
          <div className="hero-gsap-item hero-meta-strip">
            <div>
              <div style={{ fontFamily: 'var(--font-code)', fontSize: '0.67rem', letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--text-faint)' }}>
                Degree &amp; Specialization
              </div>
              <div style={{ fontSize: '0.88rem', fontWeight: 600, color: 'var(--text-heading)', marginTop: '0.18rem' }}>
                {PERSONAL_INFO.education.degree}
              </div>
            </div>
            <div>
              <div style={{ fontFamily: 'var(--font-code)', fontSize: '0.67rem', letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--text-faint)' }}>
                Institution &amp; University
              </div>
              <div style={{ fontSize: '0.88rem', fontWeight: 600, color: 'var(--text-heading)', marginTop: '0.18rem' }}>
                {PERSONAL_INFO.education.institution} · VTU
              </div>
            </div>
            <div>
              <div style={{ fontFamily: 'var(--font-code)', fontSize: '0.67rem', letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--text-faint)' }}>
                Expected Graduation
              </div>
              <div style={{ fontSize: '0.88rem', fontWeight: 600, color: 'var(--text-heading)', marginTop: '0.18rem' }}>
                {PERSONAL_INFO.education.graduationYear} · CGPA {PERSONAL_INFO.education.cgpa}
              </div>
            </div>
            <div>
              <div style={{ fontFamily: 'var(--font-code)', fontSize: '0.67rem', letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--text-faint)' }}>
                Leadership
              </div>
              <div style={{ fontSize: '0.88rem', fontWeight: 600, color: 'var(--accent-text)', marginTop: '0.18rem' }}>
                {PERSONAL_INFO.leadershipTitle}
              </div>
            </div>
          </div>

          {/* Primary Actions */}
          <div
            className="hero-gsap-item hero-cta-row"
            style={{
              display: 'flex',
              alignItems: 'center',
              flexWrap: 'wrap',
              gap: '0.7rem',
            }}
          >
            <Magnet strength={6}>
              <button
                type="button"
                className="btn-primary"
                onClick={() => onNavigate('work')}
              >
                <span>Explore My Work</span>
                <ArrowRight size={15} />
              </button>
            </Magnet>

            <Magnet strength={5}>
              <a
                href={PERSONAL_INFO.cvUrl}
                download="Ayush_H_Mane_Resume.pdf"
                className="btn-secondary"
              >
                <Download size={15} />
                <span>Download Resume</span>
              </a>
            </Magnet>

            <Magnet strength={5}>
              <a
                href="#contact"
                className="btn-secondary"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('contact');
                }}
              >
                <Mail size={15} />
                <span>Contact Me</span>
              </a>
            </Magnet>
          </div>

          {/* Quiet Social Strip + Scroll Indicator */}
          <div
            className="hero-gsap-item"
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              flexWrap: 'wrap',
              gap: '1rem',
              paddingTop: '0.35rem',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '1.15rem' }}>
              <a
                href={PERSONAL_INFO.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub profile"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.4rem',
                  fontSize: '0.84rem',
                  fontWeight: 600,
                  color: 'var(--text-heading)',
                  textDecoration: 'none',
                }}
              >
                <GithubIcon size={15} />
                <span>GitHub</span>
                <ArrowUpRight size={13} color="var(--accent-text)" />
              </a>
              <a
                href={PERSONAL_INFO.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn profile"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.4rem',
                  fontSize: '0.84rem',
                  fontWeight: 600,
                  color: 'var(--text-heading)',
                  textDecoration: 'none',
                }}
              >
                <LinkedinIcon size={15} />
                <span>LinkedIn</span>
                <ArrowUpRight size={13} color="var(--accent-text)" />
              </a>
            </div>

            <button
              type="button"
              onClick={() => onNavigate('work')}
              className="btn-ghost"
              style={{
                padding: '0.35rem 0.6rem',
                fontFamily: 'var(--font-code)',
                fontSize: '0.72rem',
                letterSpacing: '0.07em',
                color: 'var(--text-muted)',
              }}
            >
              <span>ENTER THE PORTALS</span>
              <ArrowDown size={13} />
            </button>
          </div>
        </div>

        {/* Right Column: Large Frameless Transparent Portrait Cutout */}
        <div className="hero-portrait-col">
          <img
            src={PERSONAL_INFO.avatarImage}
            alt="Ayush H Mane — Software Engineer with AI Specialization"
            decoding="async"
            className="hero-portrait-cutout"
          />
        </div>
      </div>
    </section>
  );
};
