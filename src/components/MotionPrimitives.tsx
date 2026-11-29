import React, { useEffect, useRef } from 'react';
import { ScrollTrigger, gsap, isCoarsePointer, prefersReducedMotion } from '../utils/smoothScroll';
import { Magnet } from './reactbits';

export const ScrollProgressHUD: React.FC = () => {
  const barRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const bar = barRef.current;
    if (!bar) return;

    const setScaleX = gsap.quickSetter(bar, 'scaleX');

    const st = ScrollTrigger.create({
      start: 0,
      end: 'max',
      onUpdate: (self) => {
        setScaleX(Math.min(1, Math.max(0, self.progress)));
      },
    });

    const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    setScaleX(Math.min(1, Math.max(0, window.scrollY / max)));

    return () => {
      st.kill();
    };
  }, []);

  return (
    <div className="scroll-progress-track" aria-hidden="true">
      <div
        ref={barRef}
        className="scroll-progress-bar"
        style={{ transform: 'scaleX(0)' }}
      />
    </div>
  );
};

/**
 * Refined contextual desktop cursor follower.
 * Preserves the native pointer at all times, interpolates smoothly via GSAP quickTo,
 * adapts to declarative `data-cursor="..."` zones (OPEN PORTAL, DRAG · FLIP, VIEW PROJECT, EXPAND),
 * and disables itself automatically on touch devices or when prefers-reduced-motion is active.
 */
export const DesktopPointerHalo: React.FC = () => {
  const ringRef = useRef<HTMLDivElement>(null);
  const badgeRef = useRef<HTMLDivElement>(null);
  const labelRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (
      isCoarsePointer() ||
      prefersReducedMotion() ||
      (typeof window !== 'undefined' && window.matchMedia('(hover: none)').matches)
    ) {
      return;
    }

    const ring = ringRef.current;
    const badge = badgeRef.current;
    const labelEl = labelRef.current;
    if (!ring || !badge || !labelEl) return;

    const quickRingX = gsap.quickTo(ring, 'x', { duration: 0.22, ease: 'power3.out' });
    const quickRingY = gsap.quickTo(ring, 'y', { duration: 0.22, ease: 'power3.out' });
    const quickBadgeX = gsap.quickTo(badge, 'x', { duration: 0.26, ease: 'power3.out' });
    const quickBadgeY = gsap.quickTo(badge, 'y', { duration: 0.26, ease: 'power3.out' });

    let visible = false;
    let currentLabel = '';

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse' && e.pointerType !== 'pen') return;

      if (!visible) {
        visible = true;
        ring.classList.add('pointer-halo--visible');
      }

      const target = e.target as HTMLElement | null;
      const cursorZone = target?.closest<HTMLElement>('[data-cursor]');
      const nextLabel = cursorZone?.getAttribute('data-cursor')?.trim() || '';
      const isInteractive = Boolean(
        cursorZone || target?.closest('a, button, input, textarea, [role="tab"], [role="button"]')
      );

      ring.classList.toggle('pointer-halo--active', isInteractive && !nextLabel);
      ring.classList.toggle('pointer-halo--labeled', Boolean(nextLabel));

      if (nextLabel !== currentLabel) {
        currentLabel = nextLabel;
        labelEl.textContent = nextLabel;
        badge.classList.toggle('pointer-badge--visible', Boolean(nextLabel));
      }

      const half = isInteractive && !nextLabel ? 16 : 9;
      quickRingX(e.clientX - half);
      quickRingY(e.clientY - half);
      quickBadgeX(e.clientX + 14);
      quickBadgeY(e.clientY + 14);
    };

    const onDown = () => {
      ring.classList.add('pointer-halo--pressed');
    };

    const onUp = () => {
      ring.classList.remove('pointer-halo--pressed');
    };

    const onLeave = () => {
      visible = false;
      currentLabel = '';
      ring.classList.remove('pointer-halo--visible', 'pointer-halo--active', 'pointer-halo--labeled', 'pointer-halo--pressed');
      badge.classList.remove('pointer-badge--visible');
    };

    window.addEventListener('pointermove', onMove, { passive: true });
    window.addEventListener('pointerdown', onDown, { passive: true });
    window.addEventListener('pointerup', onUp, { passive: true });
    document.addEventListener('mouseleave', onLeave);

    return () => {
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerdown', onDown);
      window.removeEventListener('pointerup', onUp);
      document.removeEventListener('mouseleave', onLeave);
      gsap.killTweensOf([ring, badge]);
    };
  }, []);

  return (
    <>
      <div ref={ringRef} className="pointer-halo" aria-hidden="true" />
      <div ref={badgeRef} className="pointer-badge" aria-hidden="true">
        <span ref={labelRef} />
      </div>
    </>
  );
};

export { Magnet as MagneticWrap };
