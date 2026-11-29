import React, { useEffect, useRef } from 'react';
import { gsap, prefersReducedMotion } from '../utils/smoothScroll';

interface ScrollRevealProps {
  children: React.ReactNode;
  delay?: number;
  direction?: 'up' | 'down' | 'left' | 'right' | 'scale';
  className?: string;
  style?: React.CSSProperties;
}

/**
 * GSAP + ScrollTrigger powered entrance wrapper.
 * Automatically renders immediately with zero displacement under prefers-reduced-motion.
 */
export const ScrollReveal: React.FC<ScrollRevealProps> = ({
  children,
  delay = 0,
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
        fromVars.y = 22;
        break;
      case 'down':
        fromVars.y = -18;
        break;
      case 'left':
        fromVars.x = 22;
        break;
      case 'right':
        fromVars.x = -22;
        break;
      case 'scale':
        fromVars.y = 14;
        fromVars.scale = 0.97;
        break;
      default:
        fromVars.y = 22;
    }

    const ctx = gsap.context(() => {
      gsap.fromTo(el, fromVars, {
        opacity: 1,
        x: 0,
        y: 0,
        scale: 1,
        duration: 0.68,
        delay: delay / 1000,
        ease: 'power3.out',
        clearProps: 'transform,willChange',
        scrollTrigger: {
          trigger: el,
          start: 'top 94%',
          once: true,
        },
      });
    }, el);

    return () => ctx.revert();
  }, [delay, direction]);

  return (
    <div ref={ref} className={className} style={style}>
      {children}
    </div>
  );
};
