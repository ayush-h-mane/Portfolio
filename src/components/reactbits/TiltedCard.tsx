import React, { useEffect, useRef } from 'react';
import { gsap, isCoarsePointer, prefersReducedMotion } from '../../utils/smoothScroll';

interface TiltedCardProps {
  children: React.ReactNode;
  maxTilt?: number;
  scaleOnHover?: number;
  showGlare?: boolean;
  className?: string;
  style?: React.CSSProperties;
}

/**
 * React Bits–style TiltedCard powered by GSAP quickTo for silky 60fps 3D perspective
 * motion and glare response on desktop pointers (gracefully disabled on mobile/reduced-motion).
 */
export const TiltedCard: React.FC<TiltedCardProps> = ({
  children,
  maxTilt = 6,
  scaleOnHover = 1.015,
  showGlare = true,
  className = '',
  style,
}) => {
  const innerRef = useRef<HTMLDivElement>(null);
  const glareRef = useRef<HTMLDivElement>(null);
  const quickRx = useRef<((v: number) => void) | null>(null);
  const quickRy = useRef<((v: number) => void) | null>(null);
  const quickScaleX = useRef<((v: number) => void) | null>(null);
  const quickScaleY = useRef<((v: number) => void) | null>(null);

  useEffect(() => {
    const el = innerRef.current;
    if (!el || isCoarsePointer() || prefersReducedMotion()) return;

    quickRx.current = gsap.quickTo(el, 'rotationX', { duration: 0.4, ease: 'power3.out' });
    quickRy.current = gsap.quickTo(el, 'rotationY', { duration: 0.4, ease: 'power3.out' });
    quickScaleX.current = gsap.quickTo(el, 'scaleX', { duration: 0.4, ease: 'power3.out' });
    quickScaleY.current = gsap.quickTo(el, 'scaleY', { duration: 0.4, ease: 'power3.out' });

    return () => {
      gsap.killTweensOf(el);
      quickRx.current = null;
      quickRy.current = null;
      quickScaleX.current = null;
      quickScaleY.current = null;
    };
  }, []);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!quickRx.current || !quickRy.current || !quickScaleX.current || !quickScaleY.current) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    const nx = (px - 0.5) * 2;
    const ny = (py - 0.5) * 2;

    quickRx.current(-ny * maxTilt);
    quickRy.current(nx * maxTilt);
    quickScaleX.current(scaleOnHover);
    quickScaleY.current(scaleOnHover);

    if (showGlare && glareRef.current) {
      glareRef.current.style.setProperty('--glare-x', `${(px * 100).toFixed(1)}%`);
      glareRef.current.style.setProperty('--glare-y', `${(py * 100).toFixed(1)}%`);
      glareRef.current.style.opacity = '1';
    }
  };

  const handlePointerLeave = () => {
    quickRx.current?.(0);
    quickRy.current?.(0);
    quickScaleX.current?.(1);
    quickScaleY.current?.(1);
    if (glareRef.current) {
      glareRef.current.style.opacity = '0';
    }
  };

  return (
    <div
      className={`rb-tilted-wrap ${className}`.trim()}
      style={style}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
    >
      <div ref={innerRef} className="rb-tilted-inner">
        {children}
        {showGlare && <div ref={glareRef} className="rb-tilted-glare" aria-hidden="true" />}
      </div>
    </div>
  );
};
