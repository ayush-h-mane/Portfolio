import React from 'react';
import {
  CalendarCheck2,
  CheckCircle2,
  Compass,
  Sparkles,
  Users,
} from 'lucide-react';
import { LEADERSHIP_PROFILE } from '../data/portfolioData';
import type { LeadershipActivityItem } from '../types/portfolio';
import { ScrollReveal } from './ScrollReveal';
import { DecryptedText, SplitText } from './reactbits';

const renderActivityIcon = (icon: LeadershipActivityItem['icon']) => {
  switch (icon) {
    case 'users':
      return <Users size={17} />;
    case 'theater':
      return <Sparkles size={17} />;
    case 'coordinator':
      return <Compass size={17} />;
    case 'events':
      return <CalendarCheck2 size={17} />;
  }
};

export const LeadershipSection: React.FC = () => {
  const emblem = LEADERSHIP_PROFILE.gallery[0];

  return (
    <div className="editorial-band">
      <section id="leadership" className="editorial-container" aria-label="Leadership — Acharya Kannada Vedike">
        <div className="section-header-block">
          <div className="section-kicker">
            <DecryptedText text="04 · Leadership — Acharya Kannada Vedike" animateOn="view" />
          </div>
          <SplitText
            as="h2"
            text={LEADERSHIP_PROFILE.displayTitle}
            className="section-heading"
            splitType="words"
            stagger={0.068}
            duration={1.15}
          />
          <ScrollReveal delay={130} duration={1.12} distance={24}>
            <p className="section-subtitle">
              {LEADERSHIP_PROFILE.institution} · Technical Ownership, Cultural Programs &amp; Digital Transformation
            </p>
          </ScrollReveal>
        </div>

        {/* Full-Width Editorial Leadership Dossier with AKV Emblem */}
        <ScrollReveal delay={100} duration={1.22} distance={34}>
          <article
            className="editorial-surface leadership-dossier-split"
            style={{
              padding: '2rem',
              borderColor: 'var(--accent-border)',
            }}
          >
            {/* Left: Institutional Identity & Emblem */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                {emblem && (
                  <span
                    style={{
                      width: '60px',
                      height: '60px',
                      borderRadius: '10px',
                      background: 'var(--bg-secondary)',
                      border: '1px solid var(--border-subtle)',
                      padding: '4px',
                      display: 'inline-flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      flexShrink: 0,
                      overflow: 'hidden',
                    }}
                  >
                    <img
                      src={emblem.image}
                      alt={emblem.title}
                      loading="lazy"
                      decoding="async"
                      style={{ width: '100%', height: '100%', objectFit: 'contain' }}
                    />
                  </span>
                )}
                <div>
                  <div
                    style={{
                      fontFamily: 'var(--font-code)',
                      fontSize: '0.68rem',
                      fontWeight: 700,
                      letterSpacing: '0.1em',
                      textTransform: 'uppercase',
                      color: 'var(--accent-text)',
                    }}
                  >
                    Institutional Position
                  </div>
                  <h3
                    style={{
                      fontFamily: 'var(--font-heading)',
                      fontSize: '1.28rem',
                      fontWeight: 700,
                      color: 'var(--text-heading)',
                      lineHeight: 1.22,
                      marginTop: '0.15rem',
                    }}
                  >
                    {LEADERSHIP_PROFILE.displayTitle}
                  </h3>
                  <div style={{ fontSize: '0.88rem', fontWeight: 600, color: 'var(--text-muted)', marginTop: '0.15rem' }}>
                    {LEADERSHIP_PROFILE.institution}
                  </div>
                </div>
              </div>

              <p style={{ fontSize: '0.96rem', color: 'var(--text-body)', lineHeight: 1.75 }}>
                {LEADERSHIP_PROFILE.description}
              </p>
            </div>

            {/* Right: Leadership Highlights */}
            <div className="leadership-dossier-highlights">
              <div
                style={{
                  fontFamily: 'var(--font-code)',
                  fontSize: '0.69rem',
                  fontWeight: 700,
                  letterSpacing: '0.1em',
                  textTransform: 'uppercase',
                  color: 'var(--text-muted)',
                  marginBottom: '0.85rem',
                }}
              >
                Leadership Highlights
              </div>
              <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.68rem' }}>
                {LEADERSHIP_PROFILE.contributions.map((item) => (
                  <li
                    key={item}
                    style={{
                      display: 'flex',
                      alignItems: 'flex-start',
                      gap: '0.6rem',
                      fontSize: '0.92rem',
                      color: 'var(--text-body)',
                      lineHeight: 1.56,
                    }}
                  >
                    <CheckCircle2
                      size={15}
                      color="var(--accent-text)"
                      style={{ marginTop: '3px', flexShrink: 0 }}
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </article>
        </ScrollReveal>

        {/* Dedicated Campus, Cultural & Event Management Activities */}
        <div
          style={{
            marginTop: '3.25rem',
            paddingTop: '2.75rem',
            borderTop: '1px solid var(--border-subtle)',
          }}
        >
          <div
            style={{
              display: 'flex',
              alignItems: 'flex-end',
              justifyContent: 'space-between',
              flexWrap: 'wrap',
              gap: '1rem',
              marginBottom: '1.75rem',
            }}
          >
            <div>
              <div className="section-kicker" style={{ marginBottom: '0.55rem' }}>
                <DecryptedText text="Activities · Campus, Stage & Event Management" animateOn="view" />
              </div>
              <SplitText
                as="h3"
                text="Activities & Event Coordination"
                splitType="words"
                stagger={0.068}
                duration={1.12}
                style={{
                  fontFamily: 'var(--font-heading)',
                  fontSize: 'clamp(1.45rem, 2.6vw, 1.95rem)',
                  fontWeight: 700,
                  letterSpacing: '-0.025em',
                  color: 'var(--text-heading)',
                  lineHeight: 1.18,
                }}
              />
            </div>
            <ScrollReveal delay={120} duration={1.12} distance={22}>
              <p
                style={{
                  fontSize: '0.9rem',
                  color: 'var(--text-muted)',
                  maxWidth: '430px',
                  lineHeight: 1.62,
                }}
              >
                Active campus involvement spanning student culture, state and national theatre competitions, innovation coordination, and large-scale fest operations.
              </p>
            </ScrollReveal>
          </div>

          <div className="leadership-activities-grid">
            {LEADERSHIP_PROFILE.activities.map((activity, idx) => (
              <ScrollReveal key={activity.id} delay={90 + idx * 120} duration={1.18} distance={32}>
                <article
                  className="editorial-surface editorial-surface--interactive"
                  style={{
                    height: '100%',
                    padding: '1.45rem 1.55rem',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '0.85rem',
                  }}
                >
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      gap: '0.75rem',
                    }}
                  >
                    <span
                      style={{
                        width: '38px',
                        height: '38px',
                        borderRadius: '7px',
                        background: 'var(--accent-soft)',
                        border: '1px solid var(--accent-border)',
                        color: 'var(--accent-text)',
                        display: 'inline-flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        flexShrink: 0,
                      }}
                    >
                      {renderActivityIcon(activity.icon)}
                    </span>

                    <span
                      style={{
                        fontFamily: 'var(--font-code)',
                        fontSize: '0.68rem',
                        fontWeight: 600,
                        letterSpacing: '0.09em',
                        textTransform: 'uppercase',
                        color: 'var(--accent-text)',
                        padding: '0.22rem 0.58rem',
                        borderRadius: '999px',
                        background: 'var(--accent-soft)',
                        border: '1px solid var(--accent-border)',
                      }}
                    >
                      {activity.index} · {activity.period}
                    </span>
                  </div>

                  <div>
                    <h4
                      style={{
                        fontFamily: 'var(--font-heading)',
                        fontSize: '1.05rem',
                        fontWeight: 700,
                        color: 'var(--text-heading)',
                        lineHeight: 1.28,
                      }}
                    >
                      {activity.title}
                    </h4>
                    <div
                      style={{
                        fontFamily: 'var(--font-code)',
                        fontSize: '0.72rem',
                        color: 'var(--text-faint)',
                        marginTop: '0.28rem',
                      }}
                    >
                      {activity.organization}
                    </div>
                  </div>

                  <p
                    style={{
                      fontSize: '0.89rem',
                      color: 'var(--text-body)',
                      lineHeight: 1.64,
                      marginTop: 'auto',
                    }}
                  >
                    {activity.description}
                  </p>
                </article>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
