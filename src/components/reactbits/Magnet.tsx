import React, { useEffect, useRef } from 'react';
import { gsap, isCoarsePointer, prefersReducedMotion } from '../../utils/smoothScroll';

interface MagnetProps {
  children: React.ReactNode;
  strength?: number;
  className?: string;
  style?: React.CSSProperties;
}

/**
 * React Bits–style Magnet wrapper powered by GSAP quickTo + elastic return.
 * Adds weighted tactile pull to key desktop CTAs while remaining zero-overhead on touch.
 */
export const Magnet: React.FC<MagnetProps> = ({
  children,
  strength = 7,
  className = '',
  style,
}) => {
  const wrapRef = useRef<HTMLDivElement>(null);
  const quickX = useRef<((v: number) => void) | null>(null);
  const quickY = useRef<((v: number) => void) | null>(null);

  useEffect(() => {
    const el = wrapRef.current;
    if (!el || isCoarsePointer() || prefersReducedMotion()) return;

    quickX.current = gsap.quickTo(el, 'x', { duration: 0.36, ease: 'power3.out' });
    quickY.current = gsap.quickTo(el, 'y', { duration: 0.36, ease: 'power3.out' });

    return () => {
      gsap.killTweensOf(el);
      quickX.current = null;
      quickY.current = null;
    };
  }, []);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!quickX.current || !quickY.current) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const dx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
    const dy = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    quickX.current(dx * strength);
    quickY.current(dy * strength);
  };

  const handlePointerLeave = () => {
    const el = wrapRef.current;
    if (!el || isCoarsePointer() || prefersReducedMotion()) return;
    gsap.to(el, {
      x: 0,
      y: 0,
      duration: 0.55,
      ease: 'elastic.out(1, 0.45)',
      overwrite: true,
    });
  };

  return (
    <div
      ref={wrapRef}
      className={className}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      style={{
        display: 'inline-flex',
        ...style,
      }}
    >
      {children}
    </div>
  );
};
