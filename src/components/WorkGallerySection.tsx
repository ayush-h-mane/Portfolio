import React, { useEffect, useRef, useState } from 'react';
import {
  ArrowUp,
  ArrowUpRight,
  CheckCircle2,
  Clock,
  Globe,
  Layers,
  Maximize2,
  X,
} from 'lucide-react';
import { DISCIPLINE_DOORS, FEATURED_PROJECTS } from '../data/portfolioData';
import type { DisciplineDoorId, Project, ProjectStatus } from '../types/portfolio';
import {
  gsap,
  lockSmoothScroll,
  prefersReducedMotion,
  refreshScrollTriggers,
  scrollToSection,
  unlockSmoothScroll,
} from '../utils/smoothScroll';
import { GithubIcon } from './Icons';
import { ProjectModal } from './ProjectModal';
import { ProjectVisual } from './ProjectVisual';
import { ScrollReveal } from './ScrollReveal';
import { DecryptedText, SplitText, SpotlightCard } from './reactbits';

interface WorkGallerySectionProps {
  activeDiscipline: DisciplineDoorId | 'all';
  onSelectDiscipline: (discipline: DisciplineDoorId | 'all') => void;
}

const getStatusClass = (status: ProjectStatus): string => {
  if (status === 'DEPLOYED') return 'status-pill status-pill--deployed';
  if (status === 'IN DEVELOPMENT') return 'status-pill status-pill--dev';
  return 'status-pill status-pill--completed';
};

export const WorkGallerySection: React.FC<WorkGallerySectionProps> = ({
  activeDiscipline,
  onSelectDiscipline,
}) => {
  const [modalProject, setModalProject] = useState<Project | null>(null);
  const [previewImage, setPreviewImage] = useState<{ src: string; caption: string } | null>(null);
  const galleryRef = useRef<HTMLDivElement>(null);

  const activeDoor =
    activeDiscipline === 'all'
      ? null
      : DISCIPLINE_DOORS.find((d) => d.id === activeDiscipline) || null;

  const visibleProjects =
    activeDiscipline === 'all'
      ? FEATURED_PROJECTS
      : FEATURED_PROJECTS.filter((p) => p.disciplines.includes(activeDiscipline));

  useEffect(() => {
    if (prefersReducedMotion() || !galleryRef.current) {
      refreshScrollTriggers(120);
      return;
    }

    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>('.work-exhibit-block').forEach((block) => {
        gsap.fromTo(
          block,
          { opacity: 0, y: 40 },
          {
            opacity: 1,
            y: 0,
            duration: 1.2,
            ease: 'expo.out',
            clearProps: 'transform,willChange',
            scrollTrigger: {
              trigger: block,
              start: 'top 86%',
              once: true,
              fastScrollEnd: true,
            },
          }
        );
      });

      gsap.utils.toArray<HTMLElement>('.work-media-curtain').forEach((media) => {
        gsap.fromTo(
          media,
          { clipPath: 'inset(10% 0% 0% 0%)', opacity: 0.78 },
          {
            clipPath: 'inset(0% 0% 0% 0%)',
            opacity: 1,
            duration: 1.26,
            ease: 'expo.out',
            clearProps: 'clipPath',
            scrollTrigger: {
              trigger: media,
              start: 'top 86%',
              once: true,
              fastScrollEnd: true,
            },
          }
        );
      });
    }, galleryRef);

    refreshScrollTriggers(100);
    return () => ctx.revert();
  }, [activeDiscipline]);

  useEffect(() => {
    if (!previewImage) return;
    lockSmoothScroll();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setPreviewImage(null);
    };
    window.addEventListener('keydown', onKey);
    return () => {
      unlockSmoothScroll();
      window.removeEventListener('keydown', onKey);
    };
  }, [previewImage]);

  // Separate flagship / large split showcases from the paired dossier row when showing all
  const dossierIds = new Set(['suspicious-url-detection-ml', 'ai-financial-report-analysis']);
  const primaryExhibits =
    activeDiscipline === 'all'
      ? visibleProjects.filter((p) => !dossierIds.has(p.id))
      : visibleProjects;
  const dossierExhibits =
    activeDiscipline === 'all'
      ? visibleProjects.filter((p) => dossierIds.has(p.id))
      : [];

  return (
    <div className="editorial-band">
      <section
        id="work-gallery"
        className="editorial-container"
        aria-label="Dedicated Engineering Work Gallery"
      >
        {/* Curated Discipline Gallery Header */}
        <div
          className="section-header-block"
          style={{
            display: 'flex',
            flexDirection: 'column',
            gap: '1.35rem',
            paddingBottom: '2rem',
            borderBottom: '1px solid var(--border-subtle)',
          }}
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
                <DecryptedText
                  text={
                    activeDoor
                      ? `PORTAL ${activeDoor.doorNumber} · DEDICATED GALLERY`
                      : 'CURATED ENGINEERING ARCHIVE · 06 CASE STUDIES'
                  }
                  animateOn="change"
                  speed={16}
                />
              </div>
              <SplitText
                as="h2"
                text={activeDoor ? activeDoor.title : 'Selected Engineering Work & Case Studies'}
                className="section-heading"
                splitType="words"
                stagger={0.068}
                duration={1.15}
              />
              <ScrollReveal delay={130} duration={1.12} distance={24}>
                <p className="section-subtitle">
                  {activeDoor
                    ? activeDoor.galleryIntro
                    : 'Real-world deployed software, multi-tenant system design, multilingual NLP transformers, cybersecurity ML engines, and LLM analytical pipelines.'}
                </p>
              </ScrollReveal>
            </div>

            <button
              type="button"
              onClick={() => scrollToSection('#work', { offset: -64 })}
              className="btn-ghost"
              style={{ fontFamily: 'var(--font-code)', fontSize: '0.73rem' }}
            >
              <ArrowUp size={14} />
              <span>BACK TO DOOR WALL</span>
            </button>
          </div>

          {/* Portal Switcher Bar */}
          <ScrollReveal delay={180} duration={1.08} distance={20}>
            <div
              role="tablist"
              aria-label="Filter projects by engineering portal"
              style={{ display: 'flex', flexWrap: 'wrap', gap: '0.45rem' }}
            >
              <button
                type="button"
                role="tab"
                aria-selected={activeDiscipline === 'all'}
                onClick={() => onSelectDiscipline('all')}
                className={`filter-tab ${activeDiscipline === 'all' ? 'filter-tab--active' : ''}`}
              >
                ALL WORK ({FEATURED_PROJECTS.length})
              </button>
              {DISCIPLINE_DOORS.map((door) => (
                <button
                  key={door.id}
                  type="button"
                  role="tab"
                  aria-selected={activeDiscipline === door.id}
                  onClick={() => onSelectDiscipline(door.id)}
                  className={`filter-tab ${activeDiscipline === door.id ? 'filter-tab--active' : ''}`}
                >
                  {door.doorNumber} · {door.title}
                </button>
              ))}
            </div>
          </ScrollReveal>
        </div>

        {/* Alternating Non-Repetitive Editorial Showcases */}
        <div
          ref={galleryRef}
          style={{ display: 'flex', flexDirection: 'column', gap: '3.5rem' }}
        >
          {primaryExhibits.map((project, idx) => {
            // 1. FLAGSHIP SPREAD — AKV NUDITARANGA 2026
            if (project.flagship) {
              return (
                <article
                  key={project.id}
                  className="work-exhibit-block editorial-surface"
                  style={{ padding: '2rem', borderColor: 'var(--accent-border)' }}
                >
                  {/* Top Meta Strip */}
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      flexWrap: 'wrap',
                      gap: '0.75rem',
                      paddingBottom: '1.25rem',
                      marginBottom: '1.75rem',
                      borderBottom: '1px solid var(--border-subtle)',
                    }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', flexWrap: 'wrap', gap: '0.6rem' }}>
                      <span style={{ fontFamily: 'var(--font-code)', fontSize: '0.74rem', fontWeight: 700, color: 'var(--accent-text)' }}>
                        PROJECT {project.index} · FLAGSHIP CASE STUDY
                      </span>
                      <span className={getStatusClass(project.status)}>
                        <span className="status-dot" />
                        {project.status}
                      </span>
                    </div>
                    <span style={{ fontFamily: 'var(--font-code)', fontSize: '0.72rem', color: 'var(--text-muted)' }}>
                      {project.categoryLabel}
                    </span>
                  </div>

                  <div className="exhibit-flagship-grid">
                    {/* Left: Authentic Interactive Bilingual Showcase */}
                    <div
                      className="work-media-curtain"
                      style={{ borderRadius: '8px', overflow: 'hidden', border: '1px solid var(--border-subtle)' }}
                    >
                      <ProjectVisual
                        project={project}
                        onExpandImage={(src, caption) => setPreviewImage({ src, caption })}
                      />
                    </div>

                    {/* Right: Curated Case Study Narrative */}
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.15rem' }}>
                      <div>
                        <h3
                          style={{
                            fontFamily: 'var(--font-heading)',
                            fontSize: 'clamp(1.6rem, 2.7vw, 2.15rem)',
                            fontWeight: 800,
                            letterSpacing: '-0.03em',
                            color: 'var(--text-heading)',
                            lineHeight: 1.15,
                          }}
                        >
                          {project.title}
                        </h3>
                        <p style={{ fontSize: '0.94rem', fontWeight: 600, color: 'var(--accent-text)', marginTop: '0.3rem' }}>
                          {project.subtitle}
                        </p>
                      </div>

                      <p style={{ fontSize: '0.95rem', color: 'var(--text-body)', lineHeight: 1.72 }}>
                        {project.description}
                      </p>

                      {/* Problem & Solution Architectural Callout */}
                      <div
                        style={{
                          display: 'grid',
                          gridTemplateColumns: '1fr',
                          gap: '0.7rem',
                          padding: '1rem 1.15rem',
                          borderRadius: '6px',
                          background: 'var(--bg-secondary)',
                          border: '1px solid var(--border-subtle)',
                        }}
                      >
                        <div>
                          <div style={{ fontFamily: 'var(--font-code)', fontSize: '0.67rem', fontWeight: 700, letterSpacing: '0.09em', color: 'var(--accent-text)' }}>
                            PROBLEM &amp; SOLUTION
                          </div>
                          <p style={{ fontSize: '0.86rem', color: 'var(--text-body)', lineHeight: 1.62, marginTop: '0.25rem' }}>
                            {project.solution}
                          </p>
                        </div>
                      </div>

                      {/* Key Deployed Capabilities */}
                      {project.keyFeatures && (
                        <ul style={{ listStyle: 'none', display: 'grid', gridTemplateColumns: '1fr', gap: '0.45rem' }}>
                          {project.keyFeatures.map((feat) => (
                            <li
                              key={feat}
                              style={{
                                display: 'flex',
                                alignItems: 'flex-start',
                                gap: '0.55rem',
                                fontSize: '0.88rem',
                                color: 'var(--text-body)',
                                lineHeight: 1.5,
                              }}
                            >
                              <CheckCircle2 size={15} color="var(--accent-text)" style={{ marginTop: '3px', flexShrink: 0 }} />
                              <span>{feat}</span>
                            </li>
                          ))}
                        </ul>
                      )}

                      {/* Stack */}
                      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem' }}>
                        {project.technologies.map((tech) => (
                          <span key={tech} className="tech-tag">
                            {tech}
                          </span>
                        ))}
                      </div>

                      {/* Authentic Links & Full Case Study */}
                      <div
                        style={{
                          display: 'flex',
                          flexWrap: 'wrap',
                          gap: '0.65rem',
                          paddingTop: '0.85rem',
                          borderTop: '1px solid var(--border-subtle)',
                        }}
                      >
                        {project.liveUrl && (
                          <a
                            href={project.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="btn-primary"
                            style={{ padding: '0.64rem 1.15rem', fontSize: '0.84rem' }}
                          >
                            <Globe size={14} />
                            <span>Live Platform</span>
                            <ArrowUpRight size={14} />
                          </a>
                        )}
                        {project.githubUrl && (
                          <a
                            href={project.githubUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="btn-secondary"
                            style={{ padding: '0.64rem 1.1rem', fontSize: '0.84rem' }}
                          >
                            <GithubIcon size={14} />
                            <span>GitHub</span>
                          </a>
                        )}
                        <button
                          type="button"
                          data-cursor="VIEW PROJECT"
                          onClick={() => setModalProject(project)}
                          className="btn-ghost"
                          style={{ padding: '0.64rem 0.9rem', fontSize: '0.84rem' }}
                        >
                          <Layers size={14} />
                          <span>Full Architecture</span>
                        </button>
                      </div>
                    </div>
                  </div>
                </article>
              );
            }

            // 2. ALTERNATING EDITORIAL SPLIT SHOWCASES (Projects 02, 03, 04 or Discipline Filtered)
            const mediaFirst = idx % 2 === 0;

            const mediaPane = (
              <div
                className="work-media-curtain editorial-media-zoom"
                data-cursor={project.image ? 'EXPAND' : 'VIEW PROJECT'}
                onClick={() => {
                  if (project.image) {
                    setPreviewImage({ src: project.image, caption: project.title });
                  } else {
                    setModalProject(project);
                  }
                }}
                style={{
                  position: 'relative',
                  borderRadius: '8px',
                  overflow: 'hidden',
                  border: '1px solid var(--border-subtle)',
                  background: 'var(--bg-secondary)',
                  cursor: 'pointer',
                }}
              >
                <ProjectVisual project={project} />
                {project.image && (
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      setPreviewImage({ src: project.image!, caption: project.title });
                    }}
                    aria-label={`Expand preview of ${project.title}`}
                    className="icon-btn"
                    style={{
                      position: 'absolute',
                      top: '12px',
                      right: '12px',
                      width: '34px',
                      height: '34px',
                    }}
                  >
                    <Maximize2 size={14} />
                  </button>
                )}
              </div>
            );

            const copyPane = (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1.05rem' }}>
                <div style={{ display: 'flex', alignItems: 'center', flexWrap: 'wrap', gap: '0.55rem' }}>
                  <span style={{ fontFamily: 'var(--font-code)', fontSize: '0.72rem', fontWeight: 700, color: 'var(--accent-text)' }}>
                    PROJECT {project.index}
                  </span>
                  <span className={getStatusClass(project.status)}>
                    {project.status === 'IN DEVELOPMENT' ? <Clock size={12} /> : <span className="status-dot" />}
                    {project.status}
                  </span>
                  <span style={{ fontFamily: 'var(--font-code)', fontSize: '0.71rem', color: 'var(--text-muted)' }}>
                    {project.categoryLabel}
                  </span>
                </div>

                <div>
                  <h3
                    style={{
                      fontFamily: 'var(--font-heading)',
                      fontSize: 'clamp(1.4rem, 2.4vw, 1.85rem)',
                      fontWeight: 700,
                      letterSpacing: '-0.025em',
                      color: 'var(--text-heading)',
                      lineHeight: 1.2,
                    }}
                  >
                    {project.title}
                  </h3>
                  <p style={{ fontSize: '0.9rem', fontWeight: 600, color: 'var(--accent-text)', marginTop: '0.25rem' }}>
                    {project.subtitle}
                  </p>
                </div>

                <p style={{ fontSize: '0.94rem', color: 'var(--text-body)', lineHeight: 1.72 }}>
                  {project.description}
                </p>

                {project.statusNote && (
                  <div
                    style={{
                      padding: '0.75rem 0.95rem',
                      borderRadius: '6px',
                      background: 'var(--status-dev-bg)',
                      border: '1px solid var(--status-dev-border)',
                      color: 'var(--status-dev-text)',
                      fontSize: '0.83rem',
                      fontWeight: 500,
                    }}
                  >
                    {project.statusNote}
                  </div>
                )}

                {/* Language Support Strip (SentinelMind AI v2.0) */}
                {project.languages && project.languages.length > 0 && (
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem' }}>
                    <span style={{ fontFamily: 'var(--font-code)', fontSize: '0.67rem', fontWeight: 700, letterSpacing: '0.09em', color: 'var(--text-faint)' }}>
                      SUPPORTED LANGUAGES &amp; CODE-MIXED SCRIPTS
                    </span>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.35rem' }}>
                      {project.languages.map((lang) => (
                        <span
                          key={lang}
                          style={{
                            fontFamily: 'var(--font-code)',
                            fontSize: '0.71rem',
                            padding: '0.2rem 0.55rem',
                            borderRadius: '4px',
                            background: 'var(--accent-soft)',
                            border: '1px solid var(--accent-border)',
                            color: 'var(--accent-text)',
                            fontWeight: 600,
                          }}
                        >
                          {lang}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                {/* Core Objectives or Capabilities */}
                {(project.keyObjectives || project.keyFeatures) && (
                  <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.42rem' }}>
                    {(project.keyObjectives || project.keyFeatures || []).slice(0, 5).map((item) => (
                      <li
                        key={item}
                        style={{
                          display: 'flex',
                          gap: '0.55rem',
                          fontSize: '0.87rem',
                          color: 'var(--text-muted)',
                          lineHeight: 1.54,
                        }}
                      >
                        <span aria-hidden="true" style={{ color: 'var(--accent-text)', fontWeight: 700 }}>—</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                )}

                {/* Technology Stack */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem' }}>
                  <span style={{ fontFamily: 'var(--font-code)', fontSize: '0.67rem', fontWeight: 600, letterSpacing: '0.08em', textTransform: 'uppercase', color: 'var(--text-faint)' }}>
                    {project.technologiesLabel || 'Technology Stack'}
                  </span>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem' }}>
                    {project.technologies.map((tech) => (
                      <span key={tech} className="tech-tag">
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Actions */}
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.65rem', paddingTop: '0.5rem' }}>
                  {project.githubUrl && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-secondary"
                      style={{ padding: '0.6rem 1.05rem', fontSize: '0.84rem' }}
                    >
                      <GithubIcon size={14} />
                      <span>GitHub Repository</span>
                    </a>
                  )}
                  <button
                    type="button"
                    data-cursor="VIEW PROJECT"
                    onClick={() => setModalProject(project)}
                    className="btn-ghost"
                    style={{ padding: '0.6rem 0.9rem', fontSize: '0.84rem' }}
                  >
                    <Layers size={14} />
                    <span>Inspect Case Study</span>
                  </button>
                </div>
              </div>
            );

            return (
              <article
                key={project.id}
                className="work-exhibit-block exhibit-split-grid"
                style={{
                  paddingTop: '2.25rem',
                  borderTop: '1px solid var(--border-subtle)',
                }}
              >
                {mediaFirst ? (
                  <>
                    {mediaPane}
                    {copyPane}
                  </>
                ) : (
                  <>
                    {copyPane}
                    {mediaPane}
                  </>
                )}
              </article>
            );
          })}

          {/* 3. PAIRED EDITORIAL DOSSIER ROW (Projects 05 & 06 in All View) */}
          {dossierExhibits.length > 0 && (
            <div
              className="work-exhibit-block"
              style={{
                paddingTop: '2.25rem',
                borderTop: '1px solid var(--border-subtle)',
              }}
            >
              <div
                style={{
                  fontFamily: 'var(--font-code)',
                  fontSize: '0.71rem',
                  fontWeight: 600,
                  letterSpacing: '0.11em',
                  textTransform: 'uppercase',
                  color: 'var(--text-muted)',
                  marginBottom: '1.25rem',
                }}
              >
                Applied ML &amp; Generative AI Systems · Dossier 05 — 06
              </div>

              <div className="exhibit-dossier-grid">
                {dossierExhibits.map((project) => (
                  <SpotlightCard
                    key={project.id}
                    variant="solid"
                    interactive
                    innerStyle={{
                      display: 'flex',
                      flexDirection: 'column',
                      justifyContent: 'space-between',
                    }}
                  >
                    <div style={{ borderBottom: '1px solid var(--border-subtle)' }}>
                      <ProjectVisual project={project} />
                    </div>

                    <div
                      style={{
                        padding: '1.6rem',
                        display: 'flex',
                        flexDirection: 'column',
                        justifyContent: 'space-between',
                        gap: '1rem',
                        flex: 1,
                      }}
                    >
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
                        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '0.5rem' }}>
                          <span style={{ fontFamily: 'var(--font-code)', fontSize: '0.7rem', fontWeight: 700, color: 'var(--accent-text)' }}>
                            PROJECT {project.index}
                          </span>
                          <span style={{ fontFamily: 'var(--font-code)', fontSize: '0.69rem', color: 'var(--text-muted)' }}>
                            {project.categoryLabel}
                          </span>
                        </div>

                        <h3
                          style={{
                            fontFamily: 'var(--font-heading)',
                            fontSize: '1.25rem',
                            fontWeight: 700,
                            color: 'var(--text-heading)',
                            lineHeight: 1.25,
                          }}
                        >
                          {project.title}
                        </h3>

                        <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)', lineHeight: 1.66 }}>
                          {project.description}
                        </p>

                        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.38rem', marginTop: '0.2rem' }}>
                          {project.technologies.map((tech) => (
                            <span key={tech} className="tech-tag">
                              {tech}
                            </span>
                          ))}
                        </div>
                      </div>

                      <div
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          flexWrap: 'wrap',
                          gap: '0.65rem',
                          paddingTop: '0.9rem',
                          borderTop: '1px solid var(--border-subtle)',
                        }}
                      >
                        {project.githubUrl && (
                          <a
                            href={project.githubUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="btn-secondary"
                            style={{ padding: '0.52rem 0.95rem', fontSize: '0.8rem' }}
                          >
                            <GithubIcon size={14} />
                            <span>GitHub</span>
                          </a>
                        )}
                        <button
                          type="button"
                          data-cursor="VIEW PROJECT"
                          onClick={() => setModalProject(project)}
                          className="btn-ghost"
                          style={{ padding: '0.52rem 0.85rem', fontSize: '0.8rem' }}
                        >
                          <Layers size={14} />
                          <span>Full Specifications</span>
                        </button>
                      </div>
                    </div>
                  </SpotlightCard>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Dedicated Full Case Study Modal */}
        <ProjectModal project={modalProject} onClose={() => setModalProject(null)} />

        {/* Click-to-Expand Screenshot Lightbox */}
        {previewImage && (
          <div
            role="dialog"
            aria-modal="true"
            aria-label={previewImage.caption}
            data-lenis-prevent
            onClick={() => setPreviewImage(null)}
            style={{
              position: 'fixed',
              inset: 0,
              zIndex: 240,
              background: 'rgba(17, 19, 23, 0.86)',
              backdropFilter: 'blur(8px)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              padding: '1.5rem',
            }}
          >
            <div
              onClick={(e) => e.stopPropagation()}
              style={{
                maxWidth: '860px',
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
                  padding: '0.9rem 1.2rem',
                  borderBottom: '1px solid var(--border-subtle)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: '1rem',
                }}
              >
                <span style={{ fontSize: '0.88rem', fontWeight: 600, color: 'var(--text-heading)' }}>
                  {previewImage.caption}
                </span>
                <button
                  type="button"
                  onClick={() => setPreviewImage(null)}
                  className="icon-btn"
                  aria-label="Close image preview"
                >
                  <X size={16} />
                </button>
              </div>
              <div style={{ padding: '1rem', background: 'var(--bg-secondary)', display: 'flex', justifyContent: 'center' }}>
                <img
                  src={previewImage.src}
                  alt={previewImage.caption}
                  style={{ maxHeight: '76vh', width: 'auto', objectFit: 'contain', borderRadius: '6px' }}
                />
              </div>
            </div>
          </div>
        )}
      </section>
    </div>
  );
};
