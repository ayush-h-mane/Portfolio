import React from 'react';
import type { UniverseChapter } from '../../types/portfolio';

interface UniverseFallbackProps {
  theme: 'light' | 'dark';
  activeChapter: UniverseChapter;
}

export const UniverseFallback: React.FC<UniverseFallbackProps> = ({ theme, activeChapter }) => {
  const isDark = theme === 'dark';
  const strokeMain = isDark ? 'rgba(183, 200, 214, 0.24)' : 'rgba(49, 91, 120, 0.2)';
  const strokeSoft = isDark ? 'rgba(134, 169, 193, 0.14)' : 'rgba(49, 91, 120, 0.11)';
  const orbFill = isDark ? 'rgba(134, 169, 193, 0.2)' : 'rgba(169, 191, 208, 0.35)';
  const ambientGrad = isDark
    ? 'radial-gradient(52% 48% at 72% 34%, rgba(134, 169, 193, 0.14) 0%, rgba(32, 37, 45, 0.08) 52%, transparent 100%)'
    : 'radial-gradient(52% 48% at 72% 34%, rgba(169, 191, 208, 0.34) 0%, rgba(239, 239, 234, 0.22) 52%, transparent 100%)';

  const shiftX =
    activeChapter === 'about'
      ? '-12%'
      : activeChapter === 'skills'
        ? '-4%'
        : activeChapter === 'projects'
          ? '6%'
          : '0%';

  return (
    <div
      data-testid="universe-fallback"
      aria-hidden="true"
      style={{
        position: 'absolute',
        inset: 0,
        background: `${ambientGrad}, var(--bg-page)`,
        transition: 'background 0.5s ease',
        overflow: 'hidden',
      }}
    >
      {/* Architectural Grid Lines */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          backgroundImage:
            'linear-gradient(to right, var(--grid-line) 1px, transparent 1px), linear-gradient(to bottom, var(--grid-line) 1px, transparent 1px)',
          backgroundSize: '64px 64px',
          opacity: 0.75,
        }}
      />

      {/* Sculptural SVG Orbital Geometry (Static Fallback for WebGL-disabled environments) */}
      <svg
        viewBox="0 0 1200 800"
        preserveAspectRatio="xMidYMid slice"
        style={{
          position: 'absolute',
          inset: 0,
          width: '100%',
          height: '100%',
          transform: `translate3d(${shiftX}, 0, 0)`,
          transition: 'transform 0.9s cubic-bezier(0.22, 1, 0.36, 1)',
        }}
      >
        <defs>
          <radialGradient id="fallbackCore" cx="35%" cy="30%" r="70%">
            <stop offset="0%" stopColor={isDark ? '#B7C8D6' : '#FFFFFF'} stopOpacity="0.9" />
            <stop offset="55%" stopColor={isDark ? '#86A9C1' : '#A9BFD0'} stopOpacity="0.45" />
            <stop offset="100%" stopColor={isDark ? '#20252D' : '#315B78'} stopOpacity="0.18" />
          </radialGradient>
        </defs>

        <g transform="translate(830, 385)">
          <ellipse rx="275" ry="96" transform="rotate(-22)" fill="none" stroke={strokeMain} strokeWidth="1.2" />
          <ellipse rx="215" ry="74" transform="rotate(34)" fill="none" stroke={strokeSoft} strokeWidth="1" />
          <ellipse rx="320" ry="125" transform="rotate(8)" fill="none" stroke={strokeSoft} strokeWidth="0.9" strokeDasharray="4 8" />
          <polygon
            points="0,-112 97,-56 97,56 0,112 -97,56 -97,-56"
            fill="url(#fallbackCore)"
            stroke={strokeMain}
            strokeWidth="1.2"
          />
          <polygon
            points="0,-78 68,39 -68,39"
            fill="none"
            stroke={strokeMain}
            strokeWidth="1"
          />
          <circle cx="-185" cy="-64" r="16" fill={orbFill} stroke={strokeMain} strokeWidth="1" />
          <circle cx="210" cy="48" r="11" fill={orbFill} stroke={strokeMain} strokeWidth="1" />
          <circle cx="95" cy="-145" r="7" fill={orbFill} stroke={strokeMain} strokeWidth="1" />
        </g>
      </svg>
    </div>
  );
};
