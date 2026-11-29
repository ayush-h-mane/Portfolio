import React, { useEffect, useRef } from 'react';
import { prefersReducedMotion } from '../../utils/smoothScroll';

interface Spark {
  x: number;
  y: number;
  angle: number;
  startTime: number;
}

interface ClickSparkProps {
  sparkCount?: number;
  sparkRadius?: number;
  sparkSize?: number;
  durationMs?: number;
}

/**
 * React Bits–style ClickSpark canvas overlay.
 * Renders crisp architectural radial micro-sparks in the active theme accent color
 * on pointer click. Runs its RAF loop strictly while sparks are active (0% idle CPU).
 */
export const ClickSpark: React.FC<ClickSparkProps> = ({
  sparkCount = 8,
  sparkRadius = 15,
  sparkSize = 5,
  durationMs = 340,
}) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (prefersReducedMotion()) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const sparks: Spark[] = [];
    let rafId: number | null = null;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(window.innerWidth * dpr);
      canvas.height = Math.floor(window.innerHeight * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener('resize', resize, { passive: true });

    const getAccentColor = () => {
      const val = getComputedStyle(document.documentElement).getPropertyValue('--accent').trim();
      return val || '#315B78';
    };

    const draw = (now: number) => {
      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
      const color = getAccentColor();

      for (let i = sparks.length - 1; i >= 0; i--) {
        const s = sparks[i];
        const elapsed = now - s.startTime;
        if (elapsed >= durationMs) {
          sparks.splice(i, 1);
          continue;
        }
        const progress = elapsed / durationMs;
        const easeOut = 1 - Math.pow(1 - progress, 3);
        const dist = easeOut * sparkRadius;
        const len = sparkSize * (1 - easeOut);

        const x1 = s.x + Math.cos(s.angle) * dist;
        const y1 = s.y + Math.sin(s.angle) * dist;
        const x2 = s.x + Math.cos(s.angle) * (dist + len);
        const y2 = s.y + Math.sin(s.angle) * (dist + len);

        ctx.strokeStyle = color;
        ctx.globalAlpha = Math.max(0, (1 - progress) * 0.72);
        ctx.lineWidth = 1.6;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(x1, y1);
        ctx.lineTo(x2, y2);
        ctx.stroke();
      }

      ctx.globalAlpha = 1;

      if (sparks.length > 0) {
        rafId = requestAnimationFrame(draw);
      } else {
        rafId = null;
      }
    };

    const onPointerDown = (e: PointerEvent) => {
      if (e.button !== 0) return;
      const now = performance.now();
      const baseAngle = Math.random() * 0.4;
      for (let i = 0; i < sparkCount; i++) {
        sparks.push({
          x: e.clientX,
          y: e.clientY,
          angle: baseAngle + (2 * Math.PI * i) / sparkCount,
          startTime: now,
        });
      }
      if (rafId === null) {
        rafId = requestAnimationFrame(draw);
      }
    };

    window.addEventListener('pointerdown', onPointerDown, { passive: true });

    return () => {
      if (rafId !== null) cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointerdown', onPointerDown);
    };
  }, [sparkCount, sparkRadius, sparkSize, durationMs]);

  return <canvas ref={canvasRef} className="rb-click-spark-canvas" aria-hidden="true" />;
};
