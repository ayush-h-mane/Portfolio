import React, { useEffect, useRef } from 'react';
import { gsap, prefersReducedMotion } from '../../utils/smoothScroll';

interface BlurTextProps {
  text: string;
  as?: 'p' | 'span' | 'h2' | 'h3' | 'div';
  trigger?: 'mount' | 'scroll';
  delay?: number;
  stagger?: number;
  duration?: number;
  className?: string;
  style?: React.CSSProperties;
}

/**
 * React Bits–style BlurText powered by GSAP.
 * Softly focuses words from a subtle optical blur into crisp editorial typography.
 */
export const BlurText: React.FC<BlurTextProps> = ({
  text,
  as: Tag = 'p',
  trigger = 'scroll',
  delay = 0,
  stagger = 0.055,
  duration = 1.05,
  className = '',
  style,
}) => {
  const rootRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = rootRef.current;
    if (!el || prefersReducedMotion()) return;

    const words = el.querySelectorAll<HTMLElement>('.rb-blur-word');
    if (words.length === 0) return;

    const ctx = gsap.context(() => {
      const toVars: gsap.TweenVars = {
        opacity: 1,
        y: 0,
        filter: 'blur(0px)',
        duration,
        delay,
        stagger,
        ease: 'expo.out',
        clearProps: 'filter,transform',
      };

      if (trigger === 'scroll') {
        toVars.scrollTrigger = {
          trigger: el,
          start: 'top 87%',
          once: true,
          fastScrollEnd: true,
        };
      }

      gsap.fromTo(
        words,
        { opacity: 0, y: 16, filter: 'blur(8px)' },
        toVars
      );
    }, el);

    return () => ctx.revert();
  }, [text, trigger, delay, stagger, duration]);

  const words = text.split(' ');

  return (
    <Tag
      ref={rootRef as React.RefObject<never>}
      aria-label={text}
      className={className}
      style={style}
    >
      {words.map((word, idx) => (
        <React.Fragment key={`${word}-${idx}`}>
          <span
            aria-hidden="true"
            className="rb-blur-word"
            style={{ display: 'inline-block' }}
          >
            {word}
          </span>
          {idx < words.length - 1 ? <span aria-hidden="true"> </span> : null}
        </React.Fragment>
      ))}
    </Tag>
  );
};
