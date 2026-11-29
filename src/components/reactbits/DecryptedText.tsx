import React, { useCallback, useEffect, useRef, useState } from 'react';
import { ScrollTrigger, prefersReducedMotion } from '../../utils/smoothScroll';

const GLYPHS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789/·-_';

interface DecryptedTextProps {
  text: string;
  animateOn?: 'mount' | 'view' | 'hover' | 'change';
  speed?: number;
  className?: string;
  style?: React.CSSProperties;
}

/**
 * Refined fast-settling monospace telemetry decode.
 * Settles in ~180–220ms so text never interferes with active reading,
 * and renders statically under prefers-reduced-motion.
 */
export const DecryptedText: React.FC<DecryptedTextProps> = ({
  text,
  animateOn = 'view',
  speed = 16,
  className = '',
  style,
}) => {
  const [displayText, setDisplayText] = useState(text);
  const elRef = useRef<HTMLSpanElement>(null);
  const intervalRef = useRef<number | null>(null);
  const hasPlayedRef = useRef(false);

  const runDecode = useCallback(() => {
    if (prefersReducedMotion()) {
      setDisplayText(text);
      return;
    }

    if (intervalRef.current !== null) {
      window.clearInterval(intervalRef.current);
    }

    let revealed = 0;
    const total = text.length;
    const stepSize = Math.max(2, Math.ceil(total / 10));

    intervalRef.current = window.setInterval(() => {
      revealed += stepSize;
      if (revealed >= total) {
        setDisplayText(text);
        if (intervalRef.current !== null) {
          window.clearInterval(intervalRef.current);
          intervalRef.current = null;
        }
        return;
      }

      let next = '';
      for (let i = 0; i < total; i++) {
        const ch = text[i];
        if (ch === ' ' || ch === '·' || ch === '/' || ch === '—') {
          next += ch;
        } else if (i < revealed) {
          next += ch;
        } else {
          next += GLYPHS[(i * 7 + revealed * 3) % GLYPHS.length];
        }
      }
      setDisplayText(next);
    }, speed);
  }, [text, speed]);

  useEffect(() => {
    setDisplayText(text);

    if (prefersReducedMotion()) return;

    if (animateOn === 'mount' || animateOn === 'change') {
      runDecode();
      return () => {
        if (intervalRef.current !== null) {
          window.clearInterval(intervalRef.current);
          intervalRef.current = null;
        }
      };
    }

    if (animateOn === 'view' && elRef.current) {
      hasPlayedRef.current = false;
      const st = ScrollTrigger.create({
        trigger: elRef.current,
        start: 'top 95%',
        once: true,
        onEnter: () => {
          if (!hasPlayedRef.current) {
            hasPlayedRef.current = true;
            runDecode();
          }
        },
      });

      return () => {
        st.kill();
        if (intervalRef.current !== null) {
          window.clearInterval(intervalRef.current);
          intervalRef.current = null;
        }
      };
    }

    return () => {
      if (intervalRef.current !== null) {
        window.clearInterval(intervalRef.current);
        intervalRef.current = null;
      }
    };
  }, [text, animateOn, runDecode]);

  return (
    <span
      ref={elRef}
      aria-label={text}
      className={className}
      style={style}
      onMouseEnter={animateOn === 'hover' ? runDecode : undefined}
    >
      <span aria-hidden="true">{displayText}</span>
    </span>
  );
};
