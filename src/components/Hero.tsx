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
import { gsap, isCoarsePointer, prefersReducedMotion } from '../utils/smoothScroll';
import { HeroAmbientCanvas } from './HeroAmbientCanvas';
import { BlurText, Magnet, SplitText } from './reactbits';

interface HeroProps {
  onNavigate: (section: NavSection) => void;
}

const HERO_MARQUEE_ITEMS = [
  'FULL-STACK ARCHITECTURE',
  'APPLIED AI & MACHINE LEARNING',
  'AKV NUDITARANGA 2026',
  'MULTILINGUAL NLP TRANSFORMERS',
  'FASTAPI · REACT · POSTGRESQL',
  'GENERATIVE AI & LLM WORKFLOWS',
  'BENGALURU, INDIA',
];

export const Hero: React.FC<HeroProps> = ({ onNavigate }) => {
  const sectionRef = useRef<HTMLElement>(null);
  const bgTypeTopRef = useRef<HTMLDivElement>(null);
  const bgTypeBotRef = useRef<HTMLDivElement>(null);
  const beamRef = useRef<HTMLDivElement>(null);
  const portraitStageRef = useRef<HTMLDivElement>(null);
  const portraitImgRef = useRef<HTMLImageElement>(null);

  // Opening choreography + scroll-linked poster depth parallax
  useEffect(() => {
    const section = sectionRef.current;
    if (!section || prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.hero-gsap-item',
        { opacity: 0, y: 28 },
        {
          opacity: 1,
          y: 0,
          duration: 1.08,
          stagger: 0.095,
          delay: 0.62,
          ease: 'expo.out',
          clearProps: 'transform',
        }
      );

      gsap.fromTo(
        '.hero-name-rule',
        { scaleX: 0 },
        {
          scaleX: 1,
          duration: 1.15,
          delay: 0.82,
          ease: 'expo.out',
        }
      );

      gsap.fromTo(
        '.hero-bg-type-row',
        { opacity: 0, scale: 0.96 },
        {
          opacity: 1,
          scale: 1,
          duration: 1.5,
          stagger: 0.16,
          delay: 0.68,
          ease: 'expo.out',
        }
      );

      gsap.fromTo(
        '.hero-portrait-cutout',
        { opacity: 0, y: 52, scale: 0.95 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 1.38,
          delay: 0.66,
          ease: 'expo.out',
          clearProps: 'transform',
        }
      );

      // Scroll-driven poster depth separation as visitor glides into About
      if (portraitStageRef.current) {
        gsap.to(portraitStageRef.current, {
          y: -38,
          ease: 'none',
          scrollTrigger: {
            trigger: section,
            start: 'top top',
            end: 'bottom top',
            scrub: 0.85,
          },
        });
      }

      if (bgTypeTopRef.current) {
        gsap.to(bgTypeTopRef.current, {
          xPercent: -9,
          ease: 'none',
          scrollTrigger: {
            trigger: section,
            start: 'top top',
            end: 'bottom top',
            scrub: 0.95,
          },
        });
      }

      if (bgTypeBotRef.current) {
        gsap.to(bgTypeBotRef.current, {
          xPercent: 9,
          ease: 'none',
          scrollTrigger: {
            trigger: section,
            start: 'top top',
            end: 'bottom top',
            scrub: 0.95,
          },
        });
      }

      gsap.to('.hero-scroll-cue', {
        opacity: 0,
        y: 10,
        ease: 'none',
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: '+=240',
          scrub: true,
        },
      });
    }, section);

    return () => ctx.revert();
  }, []);

  // Multi-layer mouse 3D depth parallax (portrait, background poster typography & studio light beam)
  useEffect(() => {
    const section = sectionRef.current;
    if (!section || isCoarsePointer() || prefersReducedMotion()) return;

    const img = portraitImgRef.current;
    const bgTop = bgTypeTopRef.current;
    const bgBot = bgTypeBotRef.current;
    const beam = beamRef.current;

    const qImgX = img ? gsap.quickTo(img, 'x', { duration: 0.85, ease: 'expo.out' }) : null;
    const qImgY = img ? gsap.quickTo(img, 'y', { duration: 0.85, ease: 'expo.out' }) : null;
    const qTopX = bgTop ? gsap.quickTo(bgTop, 'x', { duration: 1.2, ease: 'expo.out' }) : null;
    const qBotX = bgBot ? gsap.quickTo(bgBot, 'x', { duration: 1.2, ease: 'expo.out' }) : null;
    const qBeamX = beam ? gsap.quickTo(beam, 'x', { duration: 1.15, ease: 'expo.out' }) : null;

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse' && e.pointerType !== 'pen') return;
      const rect = section.getBoundingClientRect();
      const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
      const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2;

      qImgX?.(nx * 10);
      qImgY?.(ny * 6);
      qTopX?.(-nx * 28);
      qBotX?.(nx * 24);
      qBeamX?.(nx * 46);
    };

    const onLeave = () => {
      qImgX?.(0);
      qImgY?.(0);
      qTopX?.(0);
      qBotX?.(0);
      qBeamX?.(0);
    };

    section.addEventListener('pointermove', onMove, { passive: true });
    section.addEventListener('pointerleave', onLeave);
    return () => {
      section.removeEventListener('pointermove', onMove);
      section.removeEventListener('pointerleave', onLeave);
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      id="home"
      className="hero-editorial-section"
      aria-label="Personal Introduction"
    >
      {/* Layer 0: Interactive Living Wave Field, Constellation & Click Shockwaves */}
      <HeroAmbientCanvas />

      {/* Atmospheric Studio Volumetric Light Cone & Ambient Orbs */}
      <div ref={beamRef} className="hero-volumetric-beam" aria-hidden="true" />
      <div className="hero-ambient-orb hero-ambient-orb--a" aria-hidden="true" />
      <div className="hero-ambient-orb hero-ambient-orb--b" aria-hidden="true" />

      {/* Layer 1: Colossal Kinetic Background Poster Typography (Sits Behind Frameless Cutout) */}
      <div className="hero-bg-type-layer" aria-hidden="true">
        <div ref={bgTypeTopRef} className="hero-bg-type-row hero-bg-type-row--top">
          <span>AI SYSTEMS</span>
          <span className="hero-bg-type-stroke">· FULL-STACK ·</span>
          <span>ENGINEER</span>
        </div>
        <div ref={bgTypeBotRef} className="hero-bg-type-row hero-bg-type-row--bottom">
          <span className="hero-bg-type-stroke">BENGALURU</span>
          <span>· EDITION 2026 ·</span>
          <span className="hero-bg-type-stroke">PORTFOLIO</span>
        </div>
      </div>

      {/* Foreground Asymmetric Editorial Poster Grid */}
      <div className="hero-editorial-grid">
        {/* Left Column: Clean Monumental Editorial Typography, Pitch & Magnetic CTAs */}
        <div className="hero-copy-col">
          {/* Live Status Pill + Kinetic Activity Waveform */}
          <div className="hero-gsap-item hero-top-meta">
            <span className="hero-status-pill">
              <span className="hero-status-beacon" aria-hidden="true" />
              <MapPin size={12} />
              <span>{PERSONAL_INFO.shortLocation} · AI &amp; Full-Stack</span>
            </span>
            <span className="hero-wave-eq" aria-hidden="true">
              <i />
              <i />
              <i />
              <i />
            </span>
          </div>

          {/* Monumental Display Headline + Sweeping Accent Hairline */}
          <div className="hero-title-lockup">
            <div className="hero-gsap-item hero-pretitle">
              SOFTWARE ENGINEER · AI &amp; FULL-STACK SPECIALIZATION
            </div>
            <SplitText
              as="h1"
              text={PERSONAL_INFO.displayName}
              splitType="chars"
              trigger="mount"
              delay={0.62}
              stagger={0.04}
              duration={1.15}
              y={44}
              className="hero-display-title"
            />
            <div className="hero-name-rule" aria-hidden="true" />
          </div>

          {/* Punchy Two-Line Editorial Value Statement */}
          <div className="hero-pitch-wrap">
            <BlurText
              as="p"
              text="Building Intelligent Systems."
              trigger="mount"
              delay={0.78}
              stagger={0.055}
              duration={1.02}
              className="hero-pitch-primary"
            />
            <BlurText
              as="p"
              text="Engineering Solutions That Matter."
              trigger="mount"
              delay={0.92}
              stagger={0.055}
              duration={1.06}
              className="hero-pitch-accent"
            />
          </div>

          {/* Clean Editorial Introduction Paragraph */}
          <p
            className="hero-gsap-item"
            style={{
              fontSize: '0.99rem',
              lineHeight: 1.78,
              color: 'var(--text-muted)',
              maxWidth: '585px',
            }}
          >
            {PERSONAL_INFO.intro}
          </p>

          {/* Clean Frameless Architectural Credential Line */}
          <div className="hero-gsap-item hero-meta-strip">
            <div>
              <div className="hero-meta-label">Degree &amp; Track</div>
              <div className="hero-meta-value">
                {PERSONAL_INFO.education.degree}
              </div>
            </div>
            <div>
              <div className="hero-meta-label">Institution · Standing</div>
              <div className="hero-meta-value">
                Acharya Institute · VTU ({PERSONAL_INFO.education.graduationYear} · CGPA {PERSONAL_INFO.education.cgpa})
              </div>
            </div>
            <div>
              <div className="hero-meta-label">Leadership</div>
              <div className="hero-meta-value" style={{ color: 'var(--accent-text)' }}>
                {PERSONAL_INFO.leadershipTitle}
              </div>
            </div>
            <div>
              <div className="hero-meta-label">Focus</div>
              <div className="hero-meta-value">
                Full-Stack Systems &amp; Applied AI
              </div>
            </div>
          </div>

          {/* Magnetic Primary Actions */}
          <div
            className="hero-gsap-item hero-cta-row"
            style={{
              display: 'flex',
              alignItems: 'center',
              flexWrap: 'wrap',
              gap: '0.7rem',
            }}
          >
            <Magnet strength={7}>
              <button
                type="button"
                className="btn-primary hero-cta-sheen"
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

          {/* Quiet Social Strip + Animated Scroll Cue */}
          <div
            className="hero-gsap-item"
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              flexWrap: 'wrap',
              gap: '1rem',
              paddingTop: '0.15rem',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '1.15rem' }}>
              <a
                href={PERSONAL_INFO.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub profile"
                className="hero-social-link"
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
                className="hero-social-link"
              >
                <LinkedinIcon size={15} />
                <span>LinkedIn</span>
                <ArrowUpRight size={13} color="var(--accent-text)" />
              </a>
            </div>

            <button
              type="button"
              onClick={() => onNavigate('about')}
              className="hero-scroll-cue"
            >
              <span className="hero-scroll-mouse" aria-hidden="true">
                <span className="hero-scroll-dot" />
              </span>
              <span>SCROLL TO EXPLORE</span>
              <ArrowDown size={13} />
            </button>
          </div>
        </div>

        {/* Right Column: Large Clean Frameless Portrait Cutout (Zero Box, Zero Rings) */}
        <div ref={portraitStageRef} className="hero-portrait-col">
          {/* Soft Atmospheric Rim Glow Behind Cutout */}
          <div className="hero-portrait-aura" aria-hidden="true" />

          <img
            ref={portraitImgRef}
            src={PERSONAL_INFO.avatarImage}
            alt="Ayush H Mane — Software Engineer with AI Specialization"
            decoding="async"
            className="hero-portrait-cutout"
          />
        </div>
      </div>

      {/* Seamless Bottom Kinetic Discipline Marquee Strip (Pauses on Hover) */}
      <div className="hero-marquee-strip" aria-hidden="true">
        <div className="hero-marquee-track">
          {[0, 1].map((dup) => (
            <div key={dup} className="hero-marquee-segment">
              {HERO_MARQUEE_ITEMS.map((item) => (
                <span key={`${dup}-${item}`} className="hero-marquee-item">
                  <span className="hero-marquee-dot" />
                  <span>{item}</span>
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
