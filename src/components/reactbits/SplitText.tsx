import React, { useEffect, useRef } from 'react';
import { gsap, prefersReducedMotion } from '../../utils/smoothScroll';

interface SplitTextProps {
  text: string;
  as?: 'h1' | 'h2' | 'h3' | 'p' | 'span' | 'div';
  splitType?: 'chars' | 'words';
  trigger?: 'mount' | 'scroll';
  delay?: number;
  stagger?: number;
  duration?: number;
  y?: number;
  className?: string;
  style?: React.CSSProperties;
}

/**
 * React Bits–style SplitText powered by GSAP & ScrollTrigger.
 * Clips each word or character cleanly for editorial masked typography reveals
 * while preserving full screen-reader readability via aria-label.
 */
export const SplitText: React.FC<SplitTextProps> = ({
  text,
  as: Tag = 'span',
  splitType = 'words',
  trigger = 'scroll',
  delay = 0,
  stagger = 0.068,
  duration = 1.12,
  y = 38,
  className = '',
  style,
}) => {
  const rootRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = rootRef.current;
    if (!el || prefersReducedMotion()) return;

    const units = el.querySelectorAll<HTMLElement>('.rb-split-unit');
    if (units.length === 0) return;

    const ctx = gsap.context(() => {
      const tweenVars: gsap.TweenVars = {
        y: 0,
        opacity: 1,
        duration,
        delay,
        stagger,
        ease: 'expo.out',
        clearProps: 'transform,willChange',
      };

      if (trigger === 'scroll') {
        tweenVars.scrollTrigger = {
          trigger: el,
          start: 'top 87%',
          once: true,
          fastScrollEnd: true,
        };
      }

      gsap.fromTo(
        units,
        { y, opacity: 0 },
        tweenVars
      );
    }, el);

    return () => ctx.revert();
  }, [text, splitType, trigger, delay, stagger, duration, y]);

  const words = text.split(' ');

  return (
    <Tag
      ref={rootRef as React.RefObject<never>}
      aria-label={text}
      className={className}
      style={style}
    >
      {words.map((word, wIdx) => (
        <React.Fragment key={`${word}-${wIdx}`}>
          {splitType === 'chars' ? (
            <span
              aria-hidden="true"
              style={{ display: 'inline-block', whiteSpace: 'nowrap' }}
            >
              {Array.from(word).map((char, cIdx) => (
                <span key={`${wIdx}-${cIdx}`} className="rb-split-clip">
                  <span className="rb-split-unit">{char}</span>
                </span>
              ))}
            </span>
          ) : (
            <span aria-hidden="true" className="rb-split-clip">
              <span className="rb-split-unit">{word}</span>
            </span>
          )}
          {wIdx < words.length - 1 ? (
            splitType === 'chars' ? (
              <span
                aria-hidden="true"
                style={{ display: 'inline-block', width: '0.28em' }}
              >
                {' '}
              </span>
            ) : (
              <span aria-hidden="true"> </span>
            )
          ) : null}
        </React.Fragment>
      ))}
    </Tag>
  );
};
