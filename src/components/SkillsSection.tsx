import React, { useEffect, useRef, useState } from 'react';
import {
  Boxes,
  Brain,
  ChevronRight,
  Cloud,
  Code2,
  Database,
  Grid,
  Layout,
  Orbit,
  Server,
  Smartphone,
  Sparkles,
  Wrench,
} from 'lucide-react';
import { SKILL_CATEGORIES } from '../data/portfolioData';
import type { SkillCategoryGroup } from '../types/portfolio';
import { gsap, prefersReducedMotion, refreshScrollTriggers } from '../utils/smoothScroll';
import { ScrollReveal } from './ScrollReveal';
import { DecryptedText, ScrollVelocity, SplitText, SpotlightCard } from './reactbits';

interface SkillsSectionProps {
  activeSkillIndex: number;
  onSelectSkillIndex: (index: number) => void;
}

const CATEGORY_ICONS: Record<SkillCategoryGroup['iconName'], React.ReactNode> = {
  Code2: <Code2 size={18} />,
  Layout: <Layout size={18} />,
  Server: <Server size={18} />,
  Smartphone: <Smartphone size={18} />,
  Brain: <Brain size={18} />,
  Sparkles: <Sparkles size={18} />,
  Database: <Database size={18} />,
  Cloud: <Cloud size={18} />,
  Wrench: <Wrench size={18} />,
  Boxes: <Boxes size={18} />,
};

const VERIFIED_RIBBON_STACK = [
  'Python',
  'TypeScript',
  'JavaScript',
  'React',
  'Next.js',
  'Node.js',
  'Express.js',
  'PyTorch',
  'Scikit-learn',
  'LangChain',
  'RAG Pipelines',
  'PostgreSQL',
  'MongoDB',
  'Firebase',
  'Three.js',
  'GSAP',
  'Lenis',
  'Vercel',
];

export const SkillsSection: React.FC<SkillsSectionProps> = ({
  activeSkillIndex,
  onSelectSkillIndex,
}) => {
  const [viewMode, setViewMode] = useState<'galaxy' | 'matrix'>('galaxy');
  const activeCategory = SKILL_CATEGORIES[activeSkillIndex] || SKILL_CATEGORIES[0];
  const detailPanelRef = useRef<HTMLDivElement>(null);
  const matrixGridRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    refreshScrollTriggers(100);
  }, [viewMode]);

  // Crisp GSAP micro-stagger whenever switching active skill constellation node
  useEffect(() => {
    if (viewMode !== 'galaxy' || prefersReducedMotion() || !detailPanelRef.current) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.skill-node-tile',
        { opacity: 0, y: 10, scale: 0.98 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.36,
          stagger: 0.035,
          ease: 'power2.out',
          clearProps: 'transform',
        }
      );
    }, detailPanelRef);
    return () => ctx.revert();
  }, [activeSkillIndex, viewMode]);

  // Stagger matrix cards when expanding all 10 categories
  useEffect(() => {
    if (viewMode !== 'matrix' || prefersReducedMotion() || !matrixGridRef.current) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.skill-matrix-card',
        { opacity: 0, y: 18 },
        {
          opacity: 1,
          y: 0,
          duration: 0.45,
          stagger: 0.04,
          ease: 'power3.out',
          clearProps: 'transform',
        }
      );
    }, matrixGridRef);
    return () => ctx.revert();
  }, [viewMode]);

  return (
    <div className="section-band">
      <section id="skills" className="section-container">
        <div
          className="section-header-block"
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
              <DecryptedText text="02 · Interactive Technology Galaxy" animateOn="view" />
            </div>
            <SplitText
              as="h2"
              text="Technical Stack & Connected Systems"
              className="section-heading"
              splitType="words"
              stagger={0.045}
            />
            <p className="section-subtitle">
              Hover or select any technology node to illuminate its orbital cluster in the 3D
              universe and inspect the tools I actively build with.
            </p>
          </div>

          {/* Interactive Galaxy vs Complete Matrix Toggle */}
          <div
            role="tablist"
            aria-label="Skills presentation mode"
            style={{ display: 'flex', gap: '0.45rem', flexWrap: 'wrap' }}
          >
            <button
              type="button"
              role="tab"
              aria-selected={viewMode === 'galaxy'}
              onClick={() => setViewMode('galaxy')}
              className={`filter-tab ${viewMode === 'galaxy' ? 'filter-tab--active' : ''}`}
              style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem' }}
            >
              <Orbit size={14} />
              <span>Orbital Explorer</span>
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={viewMode === 'matrix'}
              onClick={() => setViewMode('matrix')}
              className={`filter-tab ${viewMode === 'matrix' ? 'filter-tab--active' : ''}`}
              style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem' }}
            >
              <Grid size={14} />
              <span>All 10 Categories</span>
            </button>
          </div>
        </div>

        {viewMode === 'galaxy' ? (
          <div className="galaxy-layout">
            {/* Left Orbital Category Selector Rail (All 10 Categories) */}
            <ScrollReveal delay={40}>
              <div
                role="tablist"
                aria-label="Technology categories"
                style={{ display: 'flex', flexDirection: 'column', gap: '0.48rem' }}
              >
                {SKILL_CATEGORIES.map((category, idx) => {
                  const isActive = idx === activeSkillIndex;
                  return (
                    <button
                      key={category.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onMouseEnter={() => onSelectSkillIndex(idx)}
                      onClick={() => onSelectSkillIndex(idx)}
                      className="gallery-panel"
                      style={{
                        width: '100%',
                        padding: '0.82rem 1rem',
                        borderRadius: '13px',
                        cursor: 'pointer',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        gap: '0.75rem',
                        textAlign: 'left',
                        borderColor: isActive ? 'var(--accent)' : 'var(--border-subtle)',
                        background: isActive ? 'var(--bg-surface)' : 'var(--bg-surface-glass)',
                        transform: isActive ? 'translateX(4px)' : 'none',
                      }}
                    >
                      <span style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', minWidth: 0 }}>
                        <span
                          style={{
                            fontFamily: 'var(--font-code)',
                            fontSize: '0.72rem',
                            fontWeight: 600,
                            color: isActive ? 'var(--accent-text)' : 'var(--text-faint)',
                            flexShrink: 0,
                          }}
                        >
                          {category.index}
                        </span>
                        <span
                          style={{
                            color: isActive ? 'var(--accent-text)' : 'var(--text-muted)',
                            display: 'inline-flex',
                            flexShrink: 0,
                          }}
                        >
                          {CATEGORY_ICONS[category.iconName]}
                        </span>
                        <span
                          style={{
                            fontFamily: 'var(--font-heading)',
                            fontSize: '0.92rem',
                            fontWeight: isActive ? 700 : 600,
                            color: isActive ? 'var(--text-heading)' : 'var(--text-body)',
                            overflow: 'hidden',
                            textOverflow: 'ellipsis',
                            whiteSpace: 'nowrap',
                          }}
                        >
                          {category.title}
                        </span>
                      </span>

                      <span
                        style={{
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: '0.35rem',
                          fontFamily: 'var(--font-code)',
                          fontSize: '0.72rem',
                          color: isActive ? 'var(--accent-text)' : 'var(--text-faint)',
                          flexShrink: 0,
                        }}
                      >
                        <span>{category.skills.length}</span>
                        <ChevronRight size={14} />
                      </span>
                    </button>
                  );
                })}
              </div>
            </ScrollReveal>

            {/* Right Expanded Architectural Category Panel with React Bits SpotlightCard */}
            <ScrollReveal delay={90}>
              <SpotlightCard
                variant="solid"
                style={{
                  borderColor: 'var(--accent-border)',
                  boxShadow: 'var(--shadow-md)',
                }}
                innerStyle={{
                  padding: '2.1rem',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '1.6rem',
                }}
              >
                <div ref={detailPanelRef} style={{ display: 'flex', flexDirection: 'column', gap: '1.6rem' }}>
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'flex-start',
                      justifyContent: 'space-between',
                      flexWrap: 'wrap',
                      gap: '1rem',
                      paddingBottom: '1.25rem',
                      borderBottom: '1px solid var(--border-subtle)',
                    }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.95rem' }}>
                      <span
                        style={{
                          width: '48px',
                          height: '48px',
                          borderRadius: '13px',
                          background: 'var(--accent)',
                          color: 'var(--bg-page)',
                          display: 'inline-flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          flexShrink: 0,
                        }}
                      >
                        {CATEGORY_ICONS[activeCategory.iconName]}
                      </span>
                      <div>
                        <div
                          style={{
                            fontFamily: 'var(--font-code)',
                            fontSize: '0.72rem',
                            fontWeight: 600,
                            letterSpacing: '0.1em',
                            textTransform: 'uppercase',
                            color: 'var(--accent-text)',
                          }}
                        >
                          <DecryptedText
                            text={`Node ${activeCategory.index} · ${activeCategory.domain}`}
                            animateOn="change"
                            speed={18}
                          />
                        </div>
                        <h3
                          style={{
                            fontFamily: 'var(--font-heading)',
                            fontSize: '1.4rem',
                            fontWeight: 800,
                            color: 'var(--text-heading)',
                            lineHeight: 1.25,
                            marginTop: '0.2rem',
                          }}
                        >
                          {activeCategory.title}
                        </h3>
                      </div>
                    </div>
                  </div>

                  <p style={{ fontSize: '0.96rem', color: 'var(--text-muted)', lineHeight: 1.7 }}>
                    {activeCategory.summary}
                  </p>

                  {/* Active Category Technologies */}
                  <div
                    style={{
                      display: 'grid',
                      gridTemplateColumns: 'repeat(auto-fit, minmax(175px, 1fr))',
                      gap: '0.75rem',
                    }}
                  >
                    {activeCategory.skills.map((skill) => (
                      <div
                        key={skill.name}
                        className="skill-node-tile"
                        style={{
                          padding: '0.9rem 1rem',
                          borderRadius: '12px',
                          background: 'var(--bg-secondary)',
                          border: '1px solid var(--border-subtle)',
                          display: 'flex',
                          alignItems: 'center',
                          gap: '0.7rem',
                        }}
                      >
                        <span
                          style={{
                            fontFamily: 'var(--font-code)',
                            fontSize: '0.72rem',
                            fontWeight: 700,
                            color: 'var(--accent-text)',
                            background: 'var(--accent-soft)',
                            border: '1px solid var(--accent-border)',
                            padding: '0.22rem 0.48rem',
                            borderRadius: '7px',
                            flexShrink: 0,
                          }}
                        >
                          {skill.badge}
                        </span>
                        <span
                          style={{
                            fontSize: '0.9rem',
                            fontWeight: 600,
                            color: 'var(--text-heading)',
                          }}
                        >
                          {skill.name}
                        </span>
                      </div>
                    ))}
                  </div>

                  {/* Quick Cross-Category Overview Strip */}
                  <div
                    style={{
                      paddingTop: '1.15rem',
                      borderTop: '1px solid var(--border-subtle)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      flexWrap: 'wrap',
                      gap: '0.75rem',
                    }}
                  >
                    <span style={{ fontFamily: 'var(--font-code)', fontSize: '0.74rem', color: 'var(--text-faint)' }}>
                      Synced with 3D Constellation Node {activeCategory.index} / 10
                    </span>
                    <button
                      type="button"
                      onClick={() => setViewMode('matrix')}
                      className="btn-ghost"
                      style={{ padding: '0.45rem 0.8rem', fontSize: '0.82rem' }}
                    >
                      <span>Expand all 10 categories</span>
                      <ChevronRight size={14} />
                    </button>
                  </div>
                </div>
              </SpotlightCard>
            </ScrollReveal>
          </div>
        ) : (
          <div ref={matrixGridRef} className="skills-all-grid">
            {SKILL_CATEGORIES.map((category, idx) => (
              <SpotlightCard
                key={category.id}
                variant="glass"
                interactive
                className="skill-matrix-card"
                onMouseEnter={() => onSelectSkillIndex(idx)}
                style={{ height: '100%' }}
                innerStyle={{
                  padding: '1.35rem',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '1rem',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                  <span
                    style={{
                      width: '36px',
                      height: '36px',
                      borderRadius: '10px',
                      background: 'var(--accent-soft)',
                      border: '1px solid var(--accent-border)',
                      color: 'var(--accent-text)',
                      display: 'inline-flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      flexShrink: 0,
                    }}
                  >
                    {CATEGORY_ICONS[category.iconName]}
                  </span>
                  <div>
                    <div style={{ fontFamily: 'var(--font-code)', fontSize: '0.68rem', color: 'var(--text-faint)' }}>
                      {category.index}
                    </div>
                    <h3
                      style={{
                        fontFamily: 'var(--font-heading)',
                        fontSize: '0.96rem',
                        fontWeight: 700,
                        color: 'var(--text-heading)',
                        lineHeight: 1.25,
                      }}
                    >
                      {category.title}
                    </h3>
                  </div>
                </div>

                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.42rem' }}>
                  {category.skills.map((skill) => (
                    <span key={skill.name} className="tech-tag">
                      {skill.name}
                    </span>
                  ))}
                </div>
              </SpotlightCard>
            ))}
          </div>
        )}
      </section>

      {/* Subtle React Bits ScrollVelocity Architectural Technology Ribbon */}
      <ScrollVelocity
        items={VERIFIED_RIBBON_STACK}
        baseSpeed={32}
        ariaLabel="Core verified engineering technologies"
      />
    </div>
  );
};
