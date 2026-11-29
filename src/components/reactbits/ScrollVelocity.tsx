import React, { useEffect, useRef } from 'react';
import { getScrollVelocity, gsap, prefersReducedMotion } from '../../utils/smoothScroll';

interface ScrollVelocityProps {
  items: string[];
  baseSpeed?: number;
  direction?: 1 | -1;
  ariaLabel?: string;
}

/**
 * Scroll-velocity-reactive horizontal architectural ribbon.
 * Performance-guarded: automatically pauses its GSAP ticker updates whenever
 * scrolled off-screen (IntersectionObserver) or when the browser tab is hidden.
 */
export const ScrollVelocity: React.FC<ScrollVelocityProps> = ({
  items,
  baseSpeed = 32,
  direction = 1,
  ariaLabel = 'Core technical stack ribbon',
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const segRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (prefersReducedMotion()) return;
    const container = containerRef.current;
    const track = trackRef.current;
    const seg = segRef.current;
    if (!container || !track || !seg) return;

    let x = 0;
    let currentDir = direction;
    let smoothedBoost = 0;
    let isInView = false;
    let isVisible = !document.hidden;
    let segWidth = seg.offsetWidth;

    const measure = () => {
      segWidth = seg.offsetWidth;
    };

    const tick = (_time: number, deltaTime: number) => {
      if (!isInView || !isVisible || segWidth <= 0) return;

      const dt = Math.min(0.05, deltaTime / 1000);
      const vel = getScrollVelocity();
      if (Math.abs(vel) > 0.35) {
        currentDir = vel > 0 ? direction : (-direction as 1 | -1);
      }

      const targetBoost = Math.min(160, Math.abs(vel) * 12);
      smoothedBoost += (targetBoost - smoothedBoost) * Math.min(1, dt * 6);

      x -= currentDir * (baseSpeed + smoothedBoost) * dt;

      if (x <= -segWidth) {
        x += segWidth;
      } else if (x >= 0) {
        x -= segWidth;
      }

      track.style.transform = `translate3d(${x.toFixed(2)}px, 0, 0)`;
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        isInView = Boolean(entry?.isIntersecting);
        if (isInView) measure();
      },
      { rootMargin: '120px 0px' }
    );
    observer.observe(container);

    const onVisChange = () => {
      isVisible = !document.hidden;
    };

    window.addEventListener('resize', measure, { passive: true });
    document.addEventListener('visibilitychange', onVisChange);
    gsap.ticker.add(tick);

    return () => {
      observer.disconnect();
      window.removeEventListener('resize', measure);
      document.removeEventListener('visibilitychange', onVisChange);
      gsap.ticker.remove(tick);
    };
  }, [baseSpeed, direction]);

  const renderSegment = (copyKey: string, ref?: React.RefObject<HTMLDivElement | null>) => (
    <div ref={ref} key={copyKey} className="rb-velocity-segment" aria-hidden={copyKey !== 'a'}>
      {items.map((item) => (
        <span key={`${copyKey}-${item}`} className="rb-velocity-item">
          <span>{item}</span>
          <span className="rb-velocity-dot" aria-hidden="true" />
        </span>
      ))}
    </div>
  );

  return (
    <div ref={containerRef} className="rb-velocity-ribbon" role="region" aria-label={ariaLabel}>
      <div ref={trackRef} className="rb-velocity-track">
        {renderSegment('a', segRef)}
        {renderSegment('b')}
        {renderSegment('c')}
      </div>
    </div>
  );
};
