import React, { useEffect, useRef, useState } from 'react';
import { PERSONAL_INFO } from '../data/portfolioData';
import { gsap, prefersReducedMotion } from '../utils/smoothScroll';

export const LandingIntroCurtain: React.FC = () => {
  const [done, setDone] = useState(() => prefersReducedMotion());
  const rootRef = useRef<HTMLDivElement>(null);
  const counterRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (done || !rootRef.current) return;

    const counterState = { val: 0 };
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        onComplete: () => {
          setDone(true);
        },
      });

      tl.to(
        counterState,
        {
          val: 100,
          duration: 0.56,
          ease: 'power2.inOut',
          onUpdate: () => {
            if (counterRef.current) {
              counterRef.current.textContent = `${String(Math.round(counterState.val)).padStart(2, '0')}%`;
            }
          },
        },
        0
      )
        .fromTo(
          '.intro-curtain-line',
          { scaleX: 0 },
          { scaleX: 1, duration: 0.56, ease: 'expo.inOut' },
          0
        )
        .fromTo(
          '.intro-curtain-word',
          { opacity: 0, y: 16 },
          { opacity: 1, y: 0, duration: 0.42, stagger: 0.06, ease: 'expo.out' },
          0.06
        )
        .to(
          '.intro-curtain-center',
          { opacity: 0, scale: 0.96, duration: 0.24, ease: 'power2.in' },
          0.56
        )
        .to(
          '.intro-curtain-top',
          { yPercent: -100, duration: 0.66, ease: 'expo.inOut' },
          0.62
        )
        .to(
          '.intro-curtain-bottom',
          { yPercent: 100, duration: 0.66, ease: 'expo.inOut' },
          0.62
        );
    }, rootRef);

    return () => ctx.revert();
  }, [done]);

  if (done) return null;

  return (
    <div
      ref={rootRef}
      className="intro-curtain-root"
      onClick={() => setDone(true)}
      aria-hidden="true"
    >
      <div className="intro-curtain-panel intro-curtain-top" />
      <div className="intro-curtain-panel intro-curtain-bottom" />

      <div className="intro-curtain-center">
        <div className="intro-curtain-meta intro-curtain-word">
          <span>BENGALURU · PORTFOLIO</span>
          <span ref={counterRef} className="intro-curtain-counter">00%</span>
        </div>
        <div className="intro-curtain-title intro-curtain-word">
          {PERSONAL_INFO.displayName}
        </div>
        <div className="intro-curtain-line-track">
          <div className="intro-curtain-line" />
        </div>
        <div className="intro-curtain-sub intro-curtain-word">
          AI &amp; FULL-STACK SOFTWARE ENGINEERING
        </div>
      </div>
    </div>
  );
};
