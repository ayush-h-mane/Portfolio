import React, { useRef } from 'react';
import { isCoarsePointer, prefersReducedMotion } from '../../utils/smoothScroll';

interface SpotlightCardProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  variant?: 'glass' | 'solid';
  interactive?: boolean;
  innerStyle?: React.CSSProperties;
}

/**
 * React Bits–style SpotlightCard.
 * Projects a subtle pointer-following radial illumination and hairline highlight
 * via CSS custom properties (zero React state re-renders on pointermove).
 */
export const SpotlightCard: React.FC<SpotlightCardProps> = ({
  children,
  variant = 'glass',
  interactive = false,
  className = '',
  style,
  innerStyle,
  onPointerMove,
  onPointerLeave,
  ...rest
}) => {
  const cardRef = useRef<HTMLDivElement>(null);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    onPointerMove?.(e);
    if (isCoarsePointer() || prefersReducedMotion()) return;
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    el.style.setProperty('--spot-x', `${(e.clientX - rect.left).toFixed(1)}px`);
    el.style.setProperty('--spot-y', `${(e.clientY - rect.top).toFixed(1)}px`);
    el.style.setProperty('--spot-opacity', '1');
  };

  const handlePointerLeave = (e: React.PointerEvent<HTMLDivElement>) => {
    onPointerLeave?.(e);
    cardRef.current?.style.setProperty('--spot-opacity', '0');
  };

  const baseClass = variant === 'solid' ? 'gallery-panel-solid' : 'gallery-panel';
  const hoverClass = interactive ? 'gallery-panel-interactive' : '';

  return (
    <div
      ref={cardRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className={`${baseClass} ${hoverClass} rb-spotlight-card ${className}`.trim()}
      style={style}
      {...rest}
    >
      <div className="rb-spotlight-inner" style={innerStyle}>
        {children}
      </div>
    </div>
  );
};
