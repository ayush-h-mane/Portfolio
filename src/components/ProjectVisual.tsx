import React from 'react';
import {
  Building2,
  FileText,
  Globe,
  Link2,
  ShieldAlert,
  Smartphone,
} from 'lucide-react';
import type { Project } from '../types/portfolio';

interface ProjectVisualProps {
  project: Project;
  onExpandImage?: (src: string, caption: string) => void;
}

export const ProjectVisual: React.FC<ProjectVisualProps> = ({ project, onExpandImage }) => {
  // PROJECT 01 — Authentic AKV Nuditaranga 2026 Live Web Platform Showcase
  if (project.visualKey === 'akv-nuditaranga') {
    const caption = 'AKV Nuditaranga 2026 — Live Bilingual Web Platform (akv.acharyahabba.com)';
    return (
      <div
        style={{
          position: 'relative',
          width: '100%',
          height: '100%',
          minHeight: '360px',
          padding: '1.25rem',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          gap: '1rem',
          background: 'var(--visual-frame-bg)',
          color: 'var(--visual-ink)',
          overflow: 'hidden',
        }}
      >
        {/* Top Browser Chrome */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: '0.55rem',
            padding: '0.55rem 0.85rem',
            borderRadius: '11px',
            background: 'var(--visual-chrome-bg)',
            border: '1px solid var(--visual-border)',
            fontFamily: 'var(--font-code)',
            fontSize: '0.72rem',
          }}
        >
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.45rem', color: 'var(--visual-muted)' }}>
            <Globe size={13} />
            <span>akv.acharyahabba.com</span>
          </span>

          <span
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.35rem',
              padding: '0.18rem 0.55rem',
              borderRadius: '999px',
              background: 'var(--visual-pill-bg)',
              border: '1px solid var(--visual-border-strong)',
              color: 'var(--visual-ink)',
              fontSize: '0.67rem',
              fontWeight: 600,
              letterSpacing: '0.04em',
            }}
          >
            LIVE PLATFORM
          </span>
        </div>

        {/* Live Platform Viewport */}
        <div
          className="editorial-media-zoom"
          data-cursor={onExpandImage ? 'EXPAND' : undefined}
          role={onExpandImage ? 'button' : undefined}
          tabIndex={onExpandImage ? 0 : undefined}
          aria-label={onExpandImage ? `Expand ${caption}` : undefined}
          onClick={() => {
            if (project.image && onExpandImage) {
              onExpandImage(project.image, caption);
            }
          }}
          onKeyDown={(e) => {
            if (project.image && onExpandImage && (e.key === 'Enter' || e.key === ' ')) {
              e.preventDefault();
              onExpandImage(project.image, caption);
            }
          }}
          style={{
            position: 'relative',
            flex: 1,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            borderRadius: '14px',
            background: 'var(--visual-dark-well)',
            border: '1px solid var(--visual-border)',
            padding: '0.65rem',
            overflow: 'hidden',
            cursor: onExpandImage ? 'pointer' : 'default',
          }}
        >
          {project.image && (
            <img
              src={project.image}
              alt={caption}
              loading="lazy"
              decoding="async"
              style={{
                width: '100%',
                height: 'auto',
                maxHeight: '360px',
                objectFit: 'contain',
                borderRadius: '10px',
                boxShadow: '0 16px 36px rgba(0, 0, 0, 0.45)',
                display: 'block',
              }}
            />
          )}
        </div>

        {/* Bottom Platform Capability Strip */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: '0.5rem',
            fontFamily: 'var(--font-code)',
            fontSize: '0.7rem',
            color: 'var(--visual-muted)',
          }}
        >
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.35rem' }}>
            <Smartphone size={13} />
            Web + Android (Capacitor)
          </span>
          <span>Bilingual Operations · FastAPI + Supabase PostgreSQL</span>
        </div>
      </div>
    );
  }

  // Existing Authentic Visuals (Cyber Threat Detection & SentinelMind AI v2.0)
  if (project.image) {
    return (
      <div
        style={{
          position: 'relative',
          width: '100%',
          height: '100%',
          minHeight: '360px',
          overflow: 'hidden',
          background: '#101216',
        }}
      >
        <img
          src={project.image}
          alt={project.title}
          loading="lazy"
          decoding="async"
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            transition: 'transform 0.55s cubic-bezier(0.22, 1, 0.36, 1)',
          }}
        />
        <div
          aria-hidden="true"
          style={{
            position: 'absolute',
            inset: 0,
            background:
              'linear-gradient(180deg, rgba(16, 18, 22, 0.08) 0%, rgba(16, 18, 22, 0.52) 100%)',
          }}
        />
        <div
          style={{
            position: 'absolute',
            bottom: '16px',
            left: '16px',
            right: '16px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: '0.5rem',
            padding: '0.55rem 0.85rem',
            borderRadius: '10px',
            background: 'rgba(16, 18, 22, 0.72)',
            backdropFilter: 'blur(10px)',
            border: '1px solid rgba(183, 200, 214, 0.2)',
            fontFamily: 'var(--font-code)',
            fontSize: '0.71rem',
            color: '#F3F3EF',
          }}
        >
          <span>EXHIBIT {project.index}</span>
          <span style={{ color: '#B7C8D6' }}>{project.categoryLabel}</span>
        </div>
      </div>
    );
  }

  // PROJECT 02 — Multi-Clinic Multi-Tenant Architecture Blueprint (In Development)
  if (project.visualKey === 'clinic-management') {
    return (
      <div
        style={{
          position: 'relative',
          width: '100%',
          height: '100%',
          minHeight: '360px',
          padding: '1.65rem',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          gap: '1.25rem',
          background: 'var(--visual-frame-bg)',
          color: 'var(--visual-ink)',
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: '0.5rem',
            fontFamily: 'var(--font-code)',
            fontSize: '0.72rem',
            color: 'var(--visual-muted)',
          }}
        >
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.45rem' }}>
            <Building2 size={14} />
            ARCHITECTURE BLUEPRINT · 50-CLINIC MULTI-TENANT
          </span>
          <span
            style={{
              padding: '0.18rem 0.6rem',
              borderRadius: '999px',
              background: 'var(--visual-pill-bg)',
              border: '1px solid var(--visual-border-strong)',
              color: 'var(--visual-ink)',
            }}
          >
            IN DEVELOPMENT
          </span>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
          <div
            style={{
              padding: '0.9rem 1rem',
              borderRadius: '12px',
              background: 'var(--visual-surface-bg)',
              border: '1px solid var(--visual-border)',
            }}
          >
            <div style={{ fontFamily: 'var(--font-code)', fontSize: '0.68rem', color: 'var(--visual-accent)' }}>
              CENTRALIZED APPLICATION LAYER
            </div>
            <div style={{ fontSize: '0.9rem', fontWeight: 700, marginTop: '0.2rem' }}>
              Role-Based Access: Admins · Doctors · Receptionists · Staff
            </div>
          </div>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(115px, 1fr))',
              gap: '0.65rem',
            }}
          >
            {[
              { name: 'Clinic Tenant A', detail: 'Isolated Records' },
              { name: 'Clinic Tenant B', detail: 'Isolated Records' },
              { name: 'Audit Logging', detail: 'Activity Trails' },
            ].map((node) => (
              <div
                key={node.name}
                style={{
                  padding: '0.85rem',
                  borderRadius: '11px',
                  background: 'var(--visual-dark-well)',
                  border: '1px solid var(--visual-border)',
                }}
              >
                <div style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--visual-ink)' }}>{node.name}</div>
                <div style={{ fontSize: '0.72rem', color: 'var(--visual-muted)', marginTop: '0.2rem' }}>
                  {node.detail}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: '0.5rem',
            paddingTop: '0.85rem',
            borderTop: '1px solid var(--visual-border)',
            fontFamily: 'var(--font-code)',
            fontSize: '0.7rem',
            color: 'var(--visual-muted)',
          }}
        >
          <span>Patient Records · Appointments · Audit Trails</span>
          <span>Optimized for Affordable Mobile Devices</span>
        </div>
      </div>
    );
  }

  // PROJECT 04 — ML-Enhanced Suspicious URL Detection Pipeline
  if (project.visualKey === 'suspicious-url') {
    return (
      <div
        style={{
          position: 'relative',
          width: '100%',
          height: '100%',
          minHeight: '360px',
          padding: '1.65rem',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          gap: '1.25rem',
          background: 'var(--visual-frame-bg)',
          color: 'var(--visual-ink)',
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: '0.5rem',
            fontFamily: 'var(--font-code)',
            fontSize: '0.72rem',
            color: 'var(--visual-accent)',
          }}
        >
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.45rem' }}>
            <ShieldAlert size={14} />
            MALICIOUS URL ANALYSIS ENGINE
          </span>
          <span>Streamlit · Scikit-learn</span>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
          <div
            style={{
              padding: '0.85rem 1rem',
              borderRadius: '11px',
              background: 'var(--visual-chrome-bg)',
              border: '1px solid var(--visual-border-strong)',
              display: 'flex',
              alignItems: 'center',
              gap: '0.6rem',
              fontFamily: 'var(--font-code)',
              fontSize: '0.78rem',
              color: 'var(--visual-ink)',
            }}
          >
            <Link2 size={15} color="var(--visual-accent)" />
            <span style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
              url_input → lexical_features → ml_classifier → risk_status
            </span>
          </div>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(115px, 1fr))',
              gap: '0.65rem',
            }}
          >
            {[
              { step: '01', label: 'URL Parsing', sub: 'Lexical Signals' },
              { step: '02', label: 'ML Classifier', sub: 'Scikit-learn' },
              { step: '03', label: 'Web UI', sub: 'Interactive Check' },
            ].map((card) => (
              <div
                key={card.step}
                style={{
                  padding: '0.85rem',
                  borderRadius: '11px',
                  background: 'var(--visual-surface-bg)',
                  border: '1px solid var(--visual-border)',
                }}
              >
                <div style={{ fontFamily: 'var(--font-code)', fontSize: '0.66rem', color: 'var(--visual-accent)' }}>
                  {card.step}
                </div>
                <div style={{ fontSize: '0.82rem', fontWeight: 700, marginTop: '0.15rem' }}>{card.label}</div>
                <div style={{ fontSize: '0.72rem', color: 'var(--visual-muted)' }}>{card.sub}</div>
              </div>
            ))}
          </div>
        </div>

        <div
          style={{
            paddingTop: '0.85rem',
            borderTop: '1px solid var(--visual-border)',
            fontFamily: 'var(--font-code)',
            fontSize: '0.7rem',
            color: 'var(--visual-muted)',
          }}
        >
          Python · Streamlit · Scikit-learn · Pandas · NumPy
        </div>
      </div>
    );
  }

  // PROJECT 06 — AI-Powered Financial Report Analysis
  return (
    <div
      style={{
        position: 'relative',
        width: '100%',
        height: '100%',
        minHeight: '360px',
        padding: '1.65rem',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        gap: '1.25rem',
        background: 'var(--visual-frame-bg-alt)',
        color: 'var(--visual-ink)',
      }}
    >
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          flexWrap: 'wrap',
          gap: '0.5rem',
          fontFamily: 'var(--font-code)',
          fontSize: '0.72rem',
          color: 'var(--visual-muted)',
        }}
      >
        <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.45rem' }}>
          <FileText size={14} />
          GENERATIVE AI ANALYTICAL WORKFLOW
        </span>
        <span>Groq LLM · LangChain</span>
      </div>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(115px, 1fr))',
          gap: '0.65rem',
        }}
      >
        {[
          { step: '01', label: 'Financial Input', sub: 'Structured Parsing' },
          { step: '02', label: 'LangChain Flow', sub: 'Prompt Pipelines' },
          { step: '03', label: 'Groq LLM', sub: 'Contextual Insights' },
        ].map((stage) => (
          <div
            key={stage.step}
            style={{
              padding: '0.9rem',
              borderRadius: '11px',
              background: 'var(--visual-surface-bg)',
              border: '1px solid var(--visual-border)',
            }}
          >
            <div style={{ fontFamily: 'var(--font-code)', fontSize: '0.68rem', color: 'var(--visual-accent)' }}>
              {stage.step}
            </div>
            <div style={{ fontSize: '0.84rem', fontWeight: 700, marginTop: '0.2rem' }}>{stage.label}</div>
            <div style={{ fontSize: '0.73rem', color: 'var(--visual-muted)', marginTop: '0.15rem' }}>{stage.sub}</div>
          </div>
        ))}
      </div>

      <div
        style={{
          paddingTop: '0.85rem',
          borderTop: '1px solid var(--visual-border)',
          fontFamily: 'var(--font-code)',
          fontSize: '0.7rem',
          color: 'var(--visual-muted)',
        }}
      >
        Structured Financial Synthesis · Python · LangChain · Groq LLM
      </div>
    </div>
  );
};
