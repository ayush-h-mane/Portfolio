import React, { useEffect, useRef } from 'react';
import { gsap, prefersReducedMotion } from '../utils/smoothScroll';

interface ScrollRevealProps {
  children: React.ReactNode;
  delay?: number;
  duration?: number;
  distance?: number;
  start?: string;
  direction?: 'up' | 'down' | 'left' | 'right' | 'scale';
  className?: string;
  style?: React.CSSProperties;
}

/**
 * GSAP + ScrollTrigger powered entrance wrapper.
 * Slow, fluid exponential glide triggered cleanly inside the viewport,
 * and immediately visible with zero displacement under prefers-reduced-motion.
 */
export const ScrollReveal: React.FC<ScrollRevealProps> = ({
  children,
  delay = 0,
  duration = 1.15,
  distance = 34,
  start = 'top 86%',
  direction = 'up',
  className = '',
  style,
}) => {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || prefersReducedMotion()) return;

    const fromVars: gsap.TweenVars = { opacity: 0 };
    switch (direction) {
      case 'up':
        fromVars.y = distance;
        break;
      case 'down':
        fromVars.y = -Math.round(distance * 0.75);
        break;
      case 'left':
        fromVars.x = distance;
        break;
      case 'right':
        fromVars.x = -distance;
        break;
      case 'scale':
        fromVars.y = Math.round(distance * 0.65);
        fromVars.scale = 0.965;
        break;
      default:
        fromVars.y = distance;
    }

    const ctx = gsap.context(() => {
      gsap.fromTo(el, fromVars, {
        opacity: 1,
        x: 0,
        y: 0,
        scale: 1,
        duration,
        delay: delay / 1000,
        ease: 'expo.out',
        clearProps: 'transform,willChange',
        scrollTrigger: {
          trigger: el,
          start,
          once: true,
          fastScrollEnd: true,
        },
      });
    }, el);

    return () => ctx.revert();
  }, [delay, duration, distance, start, direction]);

  return (
    <div ref={ref} className={className} style={style}>
      {children}
    </div>
  );
};
