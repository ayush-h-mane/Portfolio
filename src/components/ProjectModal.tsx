import React, { useEffect, useRef } from 'react';
import { ArrowUpRight, CheckCircle2, Clock, Layers, X } from 'lucide-react';
import type { Project } from '../types/portfolio';
import {
  gsap,
  lockSmoothScroll,
  prefersReducedMotion,
  unlockSmoothScroll,
} from '../utils/smoothScroll';
import { GithubIcon } from './Icons';

interface ProjectModalProps {
  project: Project | null;
  onClose: () => void;
}

export const ProjectModal: React.FC<ProjectModalProps> = ({ project, onClose }) => {
  const cardRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!project) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    lockSmoothScroll();
    window.addEventListener('keydown', onKeyDown);

    let ctx: gsap.Context | null = null;
    if (cardRef.current && !prefersReducedMotion()) {
      ctx = gsap.context(() => {
        gsap.fromTo(
          cardRef.current,
          { opacity: 0, y: 18, scale: 0.96 },
          { opacity: 1, y: 0, scale: 1, duration: 0.34, ease: 'power3.out', clearProps: 'transform' }
        );
      }, cardRef);
    }

    return () => {
      ctx?.revert();
      document.body.style.overflow = prevOverflow;
      unlockSmoothScroll();
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [project, onClose]);

  if (!project) return null;

  const statusClass =
    project.status === 'DEPLOYED'
      ? 'status-pill status-pill--deployed'
      : project.status === 'IN DEVELOPMENT'
        ? 'status-pill status-pill--dev'
        : 'status-pill status-pill--completed';

  const itemsList =
    project.keyObjectives && project.keyObjectives.length > 0
      ? { title: 'Key Engineering Objectives (In Development)', items: project.keyObjectives }
      : project.keyFeatures && project.keyFeatures.length > 0
        ? { title: 'Implementation Highlights', items: project.keyFeatures }
        : null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      data-lenis-prevent
      onClick={onClose}
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 220,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '1.25rem',
        background: 'rgba(16, 18, 22, 0.72)',
        backdropFilter: 'blur(10px)',
        WebkitBackdropFilter: 'blur(10px)',
      }}
    >
      <div
        ref={cardRef}
        data-lenis-prevent
        onClick={(e) => e.stopPropagation()}
        style={{
          width: '100%',
          maxWidth: '780px',
          maxHeight: '90vh',
          overflowY: 'auto',
          background: 'var(--bg-surface)',
          border: '1px solid var(--border-strong)',
          borderRadius: '20px',
          boxShadow: 'var(--shadow-lg)',
        }}
      >
        {/* Header */}
        <div
          style={{
            padding: '1.65rem 2rem 1.4rem',
            borderBottom: '1px solid var(--border-subtle)',
            display: 'flex',
            alignItems: 'flex-start',
            justifyContent: 'space-between',
            gap: '1rem',
          }}
        >
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', flexWrap: 'wrap', gap: '0.55rem' }}>
              <span style={{ fontFamily: 'var(--font-code)', fontSize: '0.74rem', fontWeight: 700, color: 'var(--accent-text)' }}>
                PROJECT {project.index}
              </span>
              <span className={statusClass}>
                {project.status === 'IN DEVELOPMENT' ? <Clock size={12} /> : <span className="status-dot" />}
                {project.status}
              </span>
              <span style={{ fontFamily: 'var(--font-code)', fontSize: '0.73rem', color: 'var(--text-muted)' }}>
                {project.categoryLabel}
              </span>
            </div>

            <h2
              id="project-modal-title"
              style={{
                fontFamily: 'var(--font-heading)',
                fontSize: 'clamp(1.35rem, 2.5vw, 1.75rem)',
                fontWeight: 800,
                color: 'var(--text-heading)',
                lineHeight: 1.25,
              }}
            >
              {project.title}
            </h2>
            <p style={{ fontSize: '0.92rem', color: 'var(--accent-text)', fontWeight: 600 }}>
              {project.subtitle}
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close project details"
            className="icon-btn"
            style={{ flexShrink: 0 }}
          >
            <X size={18} />
          </button>
        </div>

        {/* Body */}
        <div style={{ padding: '1.75rem 2rem', display: 'flex', flexDirection: 'column', gap: '1.45rem' }}>
          {project.statusNote && (
            <div
              style={{
                padding: '0.85rem 1rem',
                borderRadius: '10px',
                background: 'var(--status-dev-bg)',
                border: '1px solid var(--status-dev-border)',
                color: 'var(--status-dev-text)',
                fontSize: '0.86rem',
                fontWeight: 600,
                display: 'flex',
                alignItems: 'center',
                gap: '0.55rem',
              }}
            >
              <Clock size={16} style={{ flexShrink: 0 }} />
              <span>{project.statusNote}</span>
            </div>
          )}

          {/* Problem / Solution / Contribution Structured Grid */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))', gap: '0.9rem' }}>
            {[
              { label: 'Problem Statement', body: project.problemStatement },
              { label: 'Solution', body: project.solution },
              { label: 'My Contribution', body: project.contribution },
            ].map((block) => (
              <div
                key={block.label}
                style={{
                  padding: '1rem',
                  borderRadius: '12px',
                  background: 'var(--bg-secondary)',
                  border: '1px solid var(--border-subtle)',
                }}
              >
                <div
                  style={{
                    fontFamily: 'var(--font-code)',
                    fontSize: '0.7rem',
                    fontWeight: 700,
                    textTransform: 'uppercase',
                    letterSpacing: '0.06em',
                    color: 'var(--accent-text)',
                    marginBottom: '0.45rem',
                  }}
                >
                  {block.label}
                </div>
                <p style={{ fontSize: '0.86rem', color: 'var(--text-body)', lineHeight: 1.6 }}>
                  {block.body}
                </p>
              </div>
            ))}
          </div>

          {itemsList && (
            <div>
              <h3
                style={{
                  fontFamily: 'var(--font-code)',
                  fontSize: '0.75rem',
                  fontWeight: 700,
                  textTransform: 'uppercase',
                  letterSpacing: '0.07em',
                  color: 'var(--text-muted)',
                  marginBottom: '0.7rem',
                }}
              >
                {itemsList.title}
              </h3>
              <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.52rem' }}>
                {itemsList.items.map((item) => (
                  <li
                    key={item}
                    style={{
                      display: 'flex',
                      alignItems: 'flex-start',
                      gap: '0.58rem',
                      fontSize: '0.9rem',
                      color: 'var(--text-body)',
                      lineHeight: 1.55,
                    }}
                  >
                    <CheckCircle2 size={15} color="var(--accent-text)" style={{ marginTop: '4px', flexShrink: 0 }} />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {project.architectureDetails && (
            <div>
              <h3
                style={{
                  fontFamily: 'var(--font-code)',
                  fontSize: '0.75rem',
                  fontWeight: 700,
                  textTransform: 'uppercase',
                  letterSpacing: '0.07em',
                  color: 'var(--text-muted)',
                  marginBottom: '0.55rem',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.4rem',
                }}
              >
                <Layers size={14} color="var(--accent-text)" />
                <span>System Architecture</span>
              </h3>
              <div
                style={{
                  fontFamily: 'var(--font-code)',
                  fontSize: '0.8rem',
                  color: 'var(--text-heading)',
                  padding: '0.9rem 1rem',
                  borderRadius: '10px',
                  background: 'var(--bg-secondary)',
                  border: '1px solid var(--border-subtle)',
                  lineHeight: 1.6,
                }}
              >
                {project.architectureDetails}
              </div>
            </div>
          )}

          {project.languages && project.languages.length > 0 && (
            <div>
              <h3
                style={{
                  fontFamily: 'var(--font-code)',
                  fontSize: '0.75rem',
                  fontWeight: 700,
                  textTransform: 'uppercase',
                  letterSpacing: '0.07em',
                  color: 'var(--text-muted)',
                  marginBottom: '0.6rem',
                }}
              >
                Supported Languages &amp; Code-Mixed Scripts
              </h3>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.45rem' }}>
                {project.languages.map((lang) => (
                  <span key={lang} className="tech-tag">
                    {lang}
                  </span>
                ))}
              </div>
            </div>
          )}

          <div>
            <h3
              style={{
                fontFamily: 'var(--font-code)',
                fontSize: '0.75rem',
                fontWeight: 700,
                textTransform: 'uppercase',
                letterSpacing: '0.07em',
                color: 'var(--text-muted)',
                marginBottom: '0.6rem',
              }}
            >
              {project.technologiesLabel || 'Technology Stack'}
            </h3>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.45rem' }}>
              {project.technologies.map((tech) => (
                <span key={tech} className="tech-tag">
                  {tech}
                </span>
              ))}
            </div>
          </div>

          {(project.liveUrl || project.githubUrl) && (
            <div
              style={{
                display: 'flex',
                flexWrap: 'wrap',
                gap: '0.75rem',
                paddingTop: '1.15rem',
                borderTop: '1px solid var(--border-subtle)',
              }}
            >
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary"
                >
                  <span>Live Website</span>
                  <ArrowUpRight size={15} />
                </a>
              )}
              {project.githubUrl && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-secondary"
                >
                  <GithubIcon size={15} />
                  <span>GitHub Repository</span>
                </a>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
