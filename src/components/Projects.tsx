import React, { useEffect, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Clock,
  Layers,
} from 'lucide-react';
import { GithubIcon } from './Icons';
import { FEATURED_PROJECTS } from '../data/portfolioData';
import type { Project, ProjectFilterCategory, ProjectStatus } from '../types/portfolio';
import { gsap, prefersReducedMotion, refreshScrollTriggers } from '../utils/smoothScroll';
import { ProjectModal } from './ProjectModal';
import { ProjectVisual } from './ProjectVisual';
import { ScrollReveal } from './ScrollReveal';
import { DecryptedText, ShinyText, SplitText, SpotlightCard } from './reactbits';

interface ProjectsProps {
  activeProjectIndex: number;
  onSelectProjectIndex: (index: number) => void;
}

const CATEGORIES: ProjectFilterCategory[] = [
  'All',
  'Full-Stack',
  'AI & ML',
  'Cybersecurity',
  'GenAI & NLP',
];

const getStatusClass = (status: ProjectStatus): string => {
  if (status === 'DEPLOYED') return 'status-pill status-pill--deployed';
  if (status === 'IN DEVELOPMENT') return 'status-pill status-pill--dev';
  return 'status-pill status-pill--completed';
};

export const Projects: React.FC<ProjectsProps> = ({
  activeProjectIndex,
  onSelectProjectIndex,
}) => {
  const [activeFilter, setActiveFilter] = useState<ProjectFilterCategory>('All');
  const [detailTab, setDetailTab] = useState<'problem' | 'solution' | 'contribution'>('problem');
  const [modalProject, setModalProject] = useState<Project | null>(null);
  const plaqueRef = useRef<HTMLDivElement>(null);
  const tabBodyRef = useRef<HTMLParagraphElement>(null);
  const catalogRef = useRef<HTMLDivElement>(null);

  const filteredProjects = FEATURED_PROJECTS.filter((project) => {
    if (activeFilter === 'All') return true;
    return project.filterCategories.includes(activeFilter);
  });

  const currentProject = FEATURED_PROJECTS[activeProjectIndex] || FEATURED_PROJECTS[0];

  useEffect(() => {
    if (prefersReducedMotion() || !plaqueRef.current) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        plaqueRef.current,
        { opacity: 0.25, y: 12 },
        { opacity: 1, y: 0, duration: 0.42, ease: 'power2.out', clearProps: 'transform' }
      );
    }, plaqueRef);
    return () => ctx.revert();
  }, [activeProjectIndex]);

  useEffect(() => {
    if (prefersReducedMotion() || !tabBodyRef.current) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        tabBodyRef.current,
        { opacity: 0.2, y: 6 },
        { opacity: 1, y: 0, duration: 0.28, ease: 'power2.out', clearProps: 'transform' }
      );
    }, tabBodyRef);
    return () => ctx.revert();
  }, [detailTab]);

  useEffect(() => {
    refreshScrollTriggers(100);
    if (prefersReducedMotion() || !catalogRef.current) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.exhibit-tile-card',
        { opacity: 0, y: 16 },
        {
          opacity: 1,
          y: 0,
          duration: 0.44,
          stagger: 0.045,
          ease: 'power3.out',
          clearProps: 'transform',
        }
      );
    }, catalogRef);
    return () => ctx.revert();
  }, [activeFilter]);

  const handleStep = (dir: -1 | 1) => {
    const next = (activeProjectIndex + dir + FEATURED_PROJECTS.length) % FEATURED_PROJECTS.length;
    onSelectProjectIndex(next);
  };

  return (
    <div className="section-band-gallery">
      <section id="projects" className="section-container">
        {/* Header & Exhibition Controls */}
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
              <DecryptedText text="03 · Interactive Digital Exhibition" animateOn="view" />
            </div>
            <SplitText
              as="h2"
              text="Featured Engineering Exhibition"
              className="section-heading"
              splitType="words"
              stagger={0.045}
            />
            <p className="section-subtitle">
              Step through six selected builds—anchored by the deployed AKV Nuditaranga 2026
              flagship platform—complete with engineering context, problem framing, and architecture.
            </p>
          </div>

          {/* Step Controls */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.55rem' }}>
            <span
              style={{
                fontFamily: 'var(--font-code)',
                fontSize: '0.78rem',
                fontWeight: 600,
                color: 'var(--text-muted)',
                marginRight: '0.25rem',
              }}
            >
              {currentProject.index} / 0{FEATURED_PROJECTS.length}
            </span>
            <button
              type="button"
              onClick={() => handleStep(-1)}
              className="icon-btn"
              aria-label="Previous exhibited project"
            >
              <ArrowLeft size={16} />
            </button>
            <button
              type="button"
              onClick={() => handleStep(1)}
              className="icon-btn"
              aria-label="Next exhibited project"
            >
              <ArrowRight size={16} />
            </button>
          </div>
        </div>

        {/* Main Interactive Exhibition Stage */}
        <ScrollReveal delay={50}>
          <article
            className="gallery-panel-solid exhibition-stage-grid"
            style={{
              overflow: 'hidden',
              borderRadius: '22px',
              borderColor: 'var(--accent-border)',
              boxShadow: 'var(--shadow-lg)',
              marginBottom: '2.25rem',
            }}
          >
            {/* Left Spatial Visual Stage */}
            <ProjectVisual key={currentProject.id} project={currentProject} />

            {/* Right Curated Engineering Plaque */}
            <div
              ref={plaqueRef}
              style={{
                padding: '2rem',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                gap: '1.3rem',
              }}
            >
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.9rem' }}>
                {/* Exhibit Index + Status + Category */}
                <div style={{ display: 'flex', alignItems: 'center', flexWrap: 'wrap', gap: '0.55rem' }}>
                  <DecryptedText
                    text={`PROJECT ${currentProject.index}`}
                    animateOn="change"
                    speed={16}
                    style={{
                      fontFamily: 'var(--font-code)',
                      fontSize: '0.74rem',
                      fontWeight: 700,
                      color: 'var(--accent-text)',
                    }}
                  />
                  <span className={getStatusClass(currentProject.status)}>
                    {currentProject.status === 'IN DEVELOPMENT' ? (
                      <Clock size={12} />
                    ) : (
                      <span className="status-dot" />
                    )}
                    <span>{currentProject.status}</span>
                    {currentProject.flagship ? (
                      <>
                        <span>·</span>
                        <ShinyText text="FLAGSHIP" speedSeconds={4.5} />
                      </>
                    ) : null}
                  </span>
                </div>

                <div
                  style={{
                    fontFamily: 'var(--font-code)',
                    fontSize: '0.73rem',
                    color: 'var(--text-muted)',
                  }}
                >
                  {currentProject.categoryLabel}
                </div>

                <div>
                  <h3
                    style={{
                      fontFamily: 'var(--font-heading)',
                      fontSize: 'clamp(1.38rem, 2.3vw, 1.85rem)',
                      fontWeight: 800,
                      color: 'var(--text-heading)',
                      lineHeight: 1.2,
                      letterSpacing: '-0.025em',
                    }}
                  >
                    {currentProject.title}
                  </h3>
                  <p
                    style={{
                      fontSize: '0.92rem',
                      fontWeight: 600,
                      color: 'var(--accent-text)',
                      marginTop: '0.28rem',
                    }}
                  >
                    {currentProject.subtitle}
                  </p>
                </div>

                <p style={{ fontSize: '0.94rem', color: 'var(--text-body)', lineHeight: 1.72 }}>
                  {currentProject.description}
                </p>

                {/* Structured Engineering Narrative Tabs: Problem / Solution / Contribution */}
                <div
                  style={{
                    padding: '1rem 1.1rem',
                    borderRadius: '13px',
                    background: 'var(--bg-secondary)',
                    border: '1px solid var(--border-subtle)',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '0.7rem',
                  }}
                >
                  <div
                    role="tablist"
                    aria-label="Project engineering breakdown"
                    style={{ display: 'flex', gap: '0.4rem', flexWrap: 'wrap' }}
                  >
                    {(
                      [
                        { id: 'problem', label: 'Problem Statement' },
                        { id: 'solution', label: 'Solution' },
                        { id: 'contribution', label: 'My Contribution' },
                      ] as const
                    ).map((tab) => {
                      const active = detailTab === tab.id;
                      return (
                        <button
                          key={tab.id}
                          type="button"
                          role="tab"
                          aria-selected={active}
                          onClick={() => setDetailTab(tab.id)}
                          style={{
                            padding: '0.32rem 0.72rem',
                            borderRadius: '8px',
                            border: '1px solid',
                            borderColor: active ? 'var(--accent)' : 'var(--border-subtle)',
                            background: active ? 'var(--bg-surface)' : 'transparent',
                            color: active ? 'var(--accent-text)' : 'var(--text-muted)',
                            fontSize: '0.76rem',
                            fontWeight: 600,
                            cursor: 'pointer',
                          }}
                        >
                          {tab.label}
                        </button>
                      );
                    })}
                  </div>

                  <p
                    ref={tabBodyRef}
                    style={{ fontSize: '0.88rem', color: 'var(--text-body)', lineHeight: 1.65 }}
                  >
                    {detailTab === 'problem'
                      ? currentProject.problemStatement
                      : detailTab === 'solution'
                        ? currentProject.solution
                        : currentProject.contribution}
                  </p>
                </div>

                {/* Technology Stack */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
                  <span
                    style={{
                      fontFamily: 'var(--font-code)',
                      fontSize: '0.69rem',
                      fontWeight: 600,
                      textTransform: 'uppercase',
                      letterSpacing: '0.07em',
                      color: 'var(--text-faint)',
                    }}
                  >
                    {currentProject.technologiesLabel || 'Technology Stack'}
                  </span>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.42rem' }}>
                    {currentProject.technologies.map((tech) => (
                      <span key={tech} className="tech-tag">
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Action Row (Authentic Links Only) */}
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  flexWrap: 'wrap',
                  gap: '0.65rem',
                  paddingTop: '1rem',
                  borderTop: '1px solid var(--border-subtle)',
                }}
              >
                {currentProject.liveUrl && (
                  <a
                    href={currentProject.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-primary"
                    style={{ padding: '0.62rem 1.15rem', fontSize: '0.85rem' }}
                  >
                    <span>Live Website</span>
                    <ArrowUpRight size={15} />
                  </a>
                )}

                {currentProject.githubUrl && (
                  <a
                    href={currentProject.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-secondary"
                    style={{ padding: '0.62rem 1.1rem', fontSize: '0.85rem' }}
                  >
                    <GithubIcon size={15} />
                    <span>GitHub</span>
                  </a>
                )}

                <button
                  type="button"
                  onClick={() => setModalProject(currentProject)}
                  className="btn-ghost"
                  style={{ padding: '0.62rem 0.9rem', fontSize: '0.85rem' }}
                >
                  <Layers size={15} />
                  <span>Full Specifications</span>
                </button>
              </div>
            </div>
          </article>
        </ScrollReveal>

        {/* Exhibition Index & Category Filter */}
        <ScrollReveal delay={80}>
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              flexWrap: 'wrap',
              gap: '0.9rem',
              marginBottom: '1.25rem',
            }}
          >
            <div
              style={{
                fontFamily: 'var(--font-code)',
                fontSize: '0.75rem',
                fontWeight: 600,
                letterSpacing: '0.09em',
                textTransform: 'uppercase',
                color: 'var(--text-muted)',
              }}
            >
              Exhibition Catalogue — Select a Project to Inspect
            </div>

            <div
              role="tablist"
              aria-label="Filter exhibition projects"
              style={{ display: 'flex', flexWrap: 'wrap', gap: '0.45rem' }}
            >
              {CATEGORIES.map((category) => {
                const isActive = activeFilter === category;
                return (
                  <button
                    key={category}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveFilter(category)}
                    className={`filter-tab ${isActive ? 'filter-tab--active' : ''}`}
                    style={{ padding: '0.38rem 0.85rem', fontSize: '0.79rem' }}
                  >
                    {category}
                  </button>
                );
              })}
            </div>
          </div>
        </ScrollReveal>

        {/* Interactive Index Tiles with React Bits SpotlightCard */}
        <div ref={catalogRef} className="exhibition-index-grid">
          {filteredProjects.map((project) => {
            const globalIndex = FEATURED_PROJECTS.findIndex((p) => p.id === project.id);
            const isSelected = globalIndex === activeProjectIndex;
            return (
              <SpotlightCard
                key={project.id}
                variant="glass"
                interactive
                className="exhibit-tile-card"
                onClick={() => {
                  onSelectProjectIndex(globalIndex);
                  setDetailTab('problem');
                }}
                style={{
                  cursor: 'pointer',
                  borderColor: isSelected ? 'var(--accent)' : 'var(--border-subtle)',
                  background: isSelected ? 'var(--bg-surface)' : 'var(--bg-surface-glass)',
                }}
                innerStyle={{
                  padding: '1.25rem',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  gap: '0.85rem',
                }}
              >
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      gap: '0.5rem',
                    }}
                  >
                    <span
                      style={{
                        fontFamily: 'var(--font-code)',
                        fontSize: '0.72rem',
                        fontWeight: 700,
                        color: 'var(--accent-text)',
                      }}
                    >
                      {project.index}
                    </span>
                    <span className={getStatusClass(project.status)} style={{ fontSize: '0.65rem', padding: '0.18rem 0.55rem' }}>
                      {project.status}
                    </span>
                  </div>

                  <h4
                    style={{
                      fontFamily: 'var(--font-heading)',
                      fontSize: '1.02rem',
                      fontWeight: 700,
                      color: 'var(--text-heading)',
                      lineHeight: 1.3,
                    }}
                  >
                    {project.title}
                  </h4>

                  <p
                    style={{
                      fontSize: '0.82rem',
                      color: 'var(--text-muted)',
                      lineHeight: 1.55,
                    }}
                  >
                    {project.categoryLabel}
                  </p>
                </div>

                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: '0.5rem',
                    paddingTop: '0.7rem',
                    borderTop: '1px solid var(--border-subtle)',
                  }}
                >
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      onSelectProjectIndex(globalIndex);
                      setModalProject(project);
                    }}
                    style={{
                      background: 'none',
                      border: 'none',
                      color: 'var(--accent-text)',
                      fontSize: '0.8rem',
                      fontWeight: 600,
                      cursor: 'pointer',
                      padding: 0,
                    }}
                  >
                    Inspect Details →
                  </button>

                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem' }}>
                    {project.githubUrl && (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`${project.title} GitHub repository`}
                        onClick={(e) => e.stopPropagation()}
                        style={{ color: 'var(--text-muted)', display: 'inline-flex' }}
                      >
                        <GithubIcon size={15} />
                      </a>
                    )}
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`${project.title} live website`}
                        onClick={(e) => e.stopPropagation()}
                        style={{ color: 'var(--accent-text)', display: 'inline-flex' }}
                      >
                        <ArrowUpRight size={15} />
                      </a>
                    )}
                  </div>
                </div>
              </SpotlightCard>
            );
          })}
        </div>

        {/* Full Architecture & Engineering Detail Modal */}
        <ProjectModal project={modalProject} onClose={() => setModalProject(null)} />
      </section>
    </div>
  );
};
