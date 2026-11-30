import React, { useEffect, useRef } from 'react';
import { prefersReducedMotion } from '../utils/smoothScroll';

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  alpha: number;
  phase: number;
  accent: boolean;
}

interface ClickRipple {
  x: number;
  y: number;
  radius: number;
  maxRadius: number;
  alpha: number;
}

interface Palette {
  isDark: boolean;
  nodePrimary: string;
  nodeAccent: string;
  lineBase: string;
  lineAccent: string;
  wavePrimary: string;
  waveSecondary: string;
  auroraA: string;
  auroraB: string;
  spotInner: string;
  spotMid: string;
  gridGlow: string;
  rippleStroke: string;
}

function getThemePalette(): Palette {
  const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
  if (isDark) {
    return {
      isDark: true,
      nodePrimary: '247, 244, 240',
      nodeAccent: '240, 98, 97',
      lineBase: '247, 244, 240',
      lineAccent: '240, 98, 97',
      wavePrimary: '240, 98, 97',
      waveSecondary: '64, 168, 126',
      auroraA: 'rgba(163, 28, 27, 0.28)',
      auroraB: 'rgba(19, 86, 58, 0.26)',
      spotInner: 'rgba(163, 28, 27, 0.26)',
      spotMid: 'rgba(240, 98, 97, 0.08)',
      gridGlow: '240, 98, 97',
      rippleStroke: '240, 98, 97',
    };
  }
  return {
    isDark: false,
    nodePrimary: '36, 21, 23',
    nodeAccent: '114, 47, 55',
    lineBase: '114, 47, 55',
    lineAccent: '114, 47, 55',
    wavePrimary: '114, 47, 55',
    waveSecondary: '140, 114, 96',
    auroraA: 'rgba(114, 47, 55, 0.13)',
    auroraB: 'rgba(183, 168, 154, 0.34)',
    spotInner: 'rgba(114, 47, 55, 0.14)',
    spotMid: 'rgba(114, 47, 55, 0.04)',
    gridGlow: '114, 47, 55',
    rippleStroke: '114, 47, 55',
  };
}

/**
 * Interactive kinetic Hero backdrop canvas:
 * - Layered 3D-perspective undulating architectural wave field reacting to pointer depth
 * - Volumetric soft aurora light ribbons
 * - Pointer-gravitating luminous neural constellation & illuminated grid intersections
 * - Expanding geometric shockwave ripples on click
 * Automatically pauses off-screen and respects prefers-reduced-motion.
 */
export const HeroAmbientCanvas: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const reduced = prefersReducedMotion();
    let palette = getThemePalette();
    let width = 0;
    let height = 0;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let particles: Particle[] = [];
    const ripples: ClickRipple[] = [];
    let rafId = 0;
    let inView = true;
    let startTime = performance.now();

    const pointer = {
      x: -9999,
      y: -9999,
      targetX: -9999,
      targetY: -9999,
      nx: 0,
      ny: 0,
      active: false,
    };

    const seedParticles = () => {
      const count = width < 640 ? 24 : width < 1024 ? 36 : 54;
      particles = Array.from({ length: count }, (_, i) => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.38,
        vy: (Math.random() - 0.5) * 0.32,
        radius: i % 4 === 0 ? 2.5 : 1.3 + Math.random() * 1.15,
        alpha: 0.28 + Math.random() * 0.48,
        phase: Math.random() * Math.PI * 2,
        accent: i % 3 === 0,
      }));
    };

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      const rect = parent.getBoundingClientRect();
      width = Math.max(1, rect.width);
      height = Math.max(1, rect.height);
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      seedParticles();
    };

    const drawAuroraBand = (
      t: number,
      yCenter: number,
      amp: number,
      freq: number,
      speed: number,
      fillColor: string,
      thickness: number
    ) => {
      ctx.save();
      ctx.beginPath();
      const step = Math.max(28, Math.floor(width / 32));
      for (let x = -step; x <= width + step; x += step) {
        const wave =
          Math.sin(x * freq + t * speed) * amp +
          Math.cos(x * freq * 0.52 - t * speed * 0.72) * (amp * 0.42);
        const y = yCenter + wave;
        if (x === -step) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      for (let x = width + step; x >= -step; x -= step) {
        const wave =
          Math.sin(x * freq + t * speed + 0.55) * amp +
          Math.cos(x * freq * 0.52 - t * speed * 0.72) * (amp * 0.42);
        const y = yCenter + wave + thickness;
        ctx.lineTo(x, y);
      }
      ctx.closePath();

      const grad = ctx.createLinearGradient(0, yCenter - amp, width, yCenter + thickness + amp);
      grad.addColorStop(0, 'rgba(0,0,0,0)');
      grad.addColorStop(0.24, fillColor);
      grad.addColorStop(0.76, fillColor);
      grad.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = grad;
      ctx.filter = 'blur(38px)';
      ctx.fill();
      ctx.restore();
    };

    // Flowing 3D-perspective architectural wave strands sweeping across the lower-mid horizon
    const drawWaveField = (t: number) => {
      const strands = width < 640 ? 6 : 11;
      const baseY = height * 0.64;
      const step = Math.max(18, Math.floor(width / 46));
      const mouseShiftY = pointer.active ? pointer.ny * 26 : 0;

      ctx.save();
      for (let s = 0; s < strands; s++) {
        const ratio = s / Math.max(1, strands - 1);
        const depthScale = 0.65 + ratio * 0.65;
        const yOffset = (ratio - 0.5) * (width < 640 ? 90 : 155) + mouseShiftY * ratio;
        const amp = (14 + ratio * 22) * depthScale;
        const freq = 0.0026 + ratio * 0.0011;
        const speed = 0.58 + ratio * 0.24;
        const phase = s * 0.52;

        ctx.beginPath();
        for (let x = 0; x <= width + step; x += step) {
          let cursorLift = 0;
          if (pointer.active && pointer.x > -500) {
            const dx = x - pointer.x;
            const distSq = dx * dx + (baseY + yOffset - pointer.y) ** 2;
            cursorLift = Math.exp(-distSq / 52000) * -28;
          }
          const y =
            baseY +
            yOffset +
            Math.sin(x * freq + t * speed + phase) * amp +
            Math.cos(x * freq * 0.45 - t * speed * 0.6 + phase) * (amp * 0.45) +
            cursorLift;
          if (x === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }

        const isAccentStrand = s % 2 === 0;
        const alpha = (palette.isDark ? 0.09 + ratio * 0.14 : 0.06 + ratio * 0.11).toFixed(3);
        const rgb = isAccentStrand ? palette.wavePrimary : palette.waveSecondary;
        const grad = ctx.createLinearGradient(0, 0, width, 0);
        grad.addColorStop(0, `rgba(${rgb}, 0)`);
        grad.addColorStop(0.18, `rgba(${rgb}, ${alpha})`);
        grad.addColorStop(0.82, `rgba(${rgb}, ${alpha})`);
        grad.addColorStop(1, `rgba(${rgb}, 0)`);

        ctx.strokeStyle = grad;
        ctx.lineWidth = isAccentStrand ? 1.15 : 0.85;
        ctx.stroke();
      }
      ctx.restore();
    };

    const drawFrame = (now: number) => {
      const t = (now - startTime) * 0.001;
      ctx.clearRect(0, 0, width, height);

      if (pointer.active) {
        pointer.x += (pointer.targetX - pointer.x) * 0.11;
        pointer.y += (pointer.targetY - pointer.y) * 0.11;
        pointer.nx = (pointer.x / width - 0.5) * 2;
        pointer.ny = (pointer.y / height - 0.5) * 2;
      }

      // 1. Volumetric drifting aurora silk bands
      drawAuroraBand(t, height * 0.24, 38, 0.0026, 0.46, palette.auroraA, 130);
      drawAuroraBand(t, height * 0.72, 34, 0.0021, -0.36, palette.auroraB, 145);

      // 2. Layered kinetic perspective wave mesh
      drawWaveField(t);

      // 3. Interactive volumetric cursor spotlight + glowing blueprint grid vertices
      if (pointer.active && pointer.x > -500) {
        const spot = ctx.createRadialGradient(pointer.x, pointer.y, 0, pointer.x, pointer.y, 310);
        spot.addColorStop(0, palette.spotInner);
        spot.addColorStop(0.45, palette.spotMid);
        spot.addColorStop(1, 'rgba(0,0,0,0)');
        ctx.fillStyle = spot;
        ctx.beginPath();
        ctx.arc(pointer.x, pointer.y, 310, 0, Math.PI * 2);
        ctx.fill();

        const grid = 72;
        const startX = Math.max(0, Math.floor((pointer.x - 240) / grid) * grid);
        const endX = Math.min(width, pointer.x + 240);
        const startY = Math.max(0, Math.floor((pointer.y - 240) / grid) * grid);
        const endY = Math.min(height, pointer.y + 240);

        for (let gx = startX; gx <= endX; gx += grid) {
          for (let gy = startY; gy <= endY; gy += grid) {
            const dist = Math.hypot(gx - pointer.x, gy - pointer.y);
            if (dist < 230) {
              const strength = (1 - dist / 230) * (palette.isDark ? 0.65 : 0.48);
              ctx.fillStyle = `rgba(${palette.gridGlow}, ${strength.toFixed(3)})`;
              ctx.beginPath();
              ctx.arc(gx, gy, 2.0, 0, Math.PI * 2);
              ctx.fill();
            }
          }
        }
      }

      // 4. Expanding click shockwave ripples
      for (let i = ripples.length - 1; i >= 0; i--) {
        const r = ripples[i];
        r.radius += (r.maxRadius - r.radius) * 0.085 + 2.2;
        r.alpha *= 0.945;
        if (r.alpha < 0.015 || r.radius >= r.maxRadius) {
          ripples.splice(i, 1);
          continue;
        }
        ctx.save();
        ctx.strokeStyle = `rgba(${palette.rippleStroke}, ${r.alpha.toFixed(3)})`;
        ctx.lineWidth = 1.25;
        ctx.beginPath();
        ctx.arc(r.x, r.y, r.radius, 0, Math.PI * 2);
        ctx.stroke();

        ctx.strokeStyle = `rgba(${palette.rippleStroke}, ${(r.alpha * 0.45).toFixed(3)})`;
        ctx.lineWidth = 0.8;
        ctx.beginPath();
        ctx.arc(r.x, r.y, r.radius * 0.68, 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();
      }

      // 5. Neural constellation particles & pointer filaments
      const linkDist = width < 768 ? 120 : 162;
      const mouseDist = 215;

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        if (!reduced) {
          p.x += p.vx;
          p.y += p.vy;

          if (pointer.active && pointer.x > -500) {
            const dx = pointer.x - p.x;
            const dy = pointer.y - p.y;
            const d = Math.hypot(dx, dy);
            if (d > 24 && d < mouseDist) {
              const pull = (1 - d / mouseDist) * 0.016;
              p.x += dx * pull;
              p.y += dy * pull;
            }
          }

          if (p.x < -12) p.x = width + 12;
          if (p.x > width + 12) p.x = -12;
          if (p.y < -12) p.y = height + 12;
          if (p.y > height + 12) p.y = -12;
        }

        for (let j = i + 1; j < particles.length; j++) {
          const q = particles[j];
          const d = Math.hypot(p.x - q.x, p.y - q.y);
          if (d < linkDist) {
            const op = (1 - d / linkDist) * (palette.isDark ? 0.22 : 0.14);
            ctx.strokeStyle = `rgba(${p.accent || q.accent ? palette.lineAccent : palette.lineBase}, ${op.toFixed(3)})`;
            ctx.lineWidth = 0.88;
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(q.x, q.y);
            ctx.stroke();
          }
        }

        if (pointer.active && pointer.x > -500) {
          const md = Math.hypot(p.x - pointer.x, p.y - pointer.y);
          if (md < mouseDist) {
            const op = (1 - md / mouseDist) * (palette.isDark ? 0.42 : 0.28);
            ctx.strokeStyle = `rgba(${palette.lineAccent}, ${op.toFixed(3)})`;
            ctx.lineWidth = 1.0;
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(pointer.x, pointer.y);
            ctx.stroke();
          }
        }

        const pulse = 0.72 + Math.sin(t * 1.8 + p.phase) * 0.28;
        const rgb = p.accent ? palette.nodeAccent : palette.nodePrimary;
        ctx.fillStyle = `rgba(${rgb}, ${(p.alpha * pulse).toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    const tick = (now: number) => {
      if (!inView) return;
      drawFrame(now);
      rafId = requestAnimationFrame(tick);
    };

    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse' && e.pointerType !== 'pen') return;
      const rect = canvas.getBoundingClientRect();
      const inside =
        e.clientX >= rect.left &&
        e.clientX <= rect.right &&
        e.clientY >= rect.top &&
        e.clientY <= rect.bottom;
      if (inside) {
        pointer.targetX = e.clientX - rect.left;
        pointer.targetY = e.clientY - rect.top;
        if (!pointer.active) {
          pointer.x = pointer.targetX;
          pointer.y = pointer.targetY;
          pointer.active = true;
        }
      } else {
        pointer.active = false;
      }
    };

    const onPointerDown = (e: PointerEvent) => {
      if (reduced) return;
      const rect = canvas.getBoundingClientRect();
      if (
        e.clientX >= rect.left &&
        e.clientX <= rect.right &&
        e.clientY >= rect.top &&
        e.clientY <= rect.bottom
      ) {
        ripples.push({
          x: e.clientX - rect.left,
          y: e.clientY - rect.top,
          radius: 8,
          maxRadius: 210,
          alpha: palette.isDark ? 0.55 : 0.42,
        });
      }
    };

    // Full-Hero multi-ring neural burst triggered by the interactive Hero console
    const onNeuralPulse = () => {
      if (reduced) return;
      const originX = width >= 1024 ? width * 0.72 : width * 0.5;
      const originY = width >= 1024 ? height * 0.54 : height * 0.28;
      const maxR = Math.hypot(width, height) * 0.78;
      ripples.push(
        { x: originX, y: originY, radius: 14, maxRadius: maxR, alpha: palette.isDark ? 0.85 : 0.65 },
        { x: originX, y: originY, radius: 2, maxRadius: maxR * 0.72, alpha: palette.isDark ? 0.68 : 0.5 }
      );
      // Energize particles radially outward for an exciting kinetic burst
      for (const p of particles) {
        const dx = p.x - originX;
        const dy = p.y - originY;
        const dist = Math.max(40, Math.hypot(dx, dy));
        p.vx += (dx / dist) * 1.15;
        p.vy += (dy / dist) * 1.15;
      }
      window.setTimeout(() => {
        for (const p of particles) {
          p.vx *= 0.35;
          p.vy *= 0.35;
        }
      }, 950);
    };

    const onPointerLeave = () => {
      pointer.active = false;
    };

    resize();
    startTime = performance.now();

    if (reduced) {
      drawFrame(startTime);
    } else {
      rafId = requestAnimationFrame(tick);
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries[0]?.isIntersecting ?? true;
        if (visible && !inView) {
          inView = true;
          if (!reduced) rafId = requestAnimationFrame(tick);
        } else if (!visible && inView) {
          inView = false;
          if (rafId) cancelAnimationFrame(rafId);
        }
      },
      { threshold: 0.02 }
    );
    observer.observe(canvas);

    const themeObserver = new MutationObserver(() => {
      palette = getThemePalette();
      if (reduced) drawFrame(performance.now());
    });
    themeObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['data-theme'],
    });

    window.addEventListener('resize', resize, { passive: true });
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('pointerdown', onPointerDown, { passive: true });
    window.addEventListener('hero-neural-pulse', onNeuralPulse);
    document.addEventListener('mouseleave', onPointerLeave);

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      observer.disconnect();
      themeObserver.disconnect();
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('hero-neural-pulse', onNeuralPulse);
      document.removeEventListener('mouseleave', onPointerLeave);
    };
  }, []);

  return <canvas ref={canvasRef} className="hero-ambient-canvas" aria-hidden="true" />;
};
