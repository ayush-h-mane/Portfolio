import { useEffect } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

let activeLenis: Lenis | null = null;
let currentVelocity = 0;
let lockCount = 0;
let refreshTimer: number | null = null;

export { gsap, ScrollTrigger };

export function prefersReducedMotion(): boolean {
  if (typeof window === 'undefined') return false;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

export function isCoarsePointer(): boolean {
  if (typeof window === 'undefined') return false;
  return window.matchMedia('(pointer: coarse)').matches;
}

export function getLenisInstance(): Lenis | null {
  return activeLenis;
}

export function getScrollVelocity(): number {
  return currentVelocity;
}

export function refreshScrollTriggers(delayMs = 80): void {
  if (typeof window === 'undefined') return;
  if (refreshTimer !== null) {
    window.clearTimeout(refreshTimer);
  }
  refreshTimer = window.setTimeout(() => {
    ScrollTrigger.refresh();
    refreshTimer = null;
  }, delayMs);
}

export function lockSmoothScroll(): void {
  lockCount += 1;
  if (lockCount === 1) {
    activeLenis?.stop();
    document.documentElement.classList.add('lenis-stopped');
  }
}

export function unlockSmoothScroll(): void {
  lockCount = Math.max(0, lockCount - 1);
  if (lockCount === 0) {
    document.documentElement.classList.remove('lenis-stopped');
    activeLenis?.start();
  }
}

export function scrollToSection(
  target: string | number | HTMLElement,
  options?: { offset?: number; immediate?: boolean }
): void {
  const offset = options?.offset ?? -64;
  const immediate = options?.immediate ?? prefersReducedMotion();

  if (activeLenis) {
    activeLenis.scrollTo(target, {
      offset: typeof target === 'number' ? 0 : offset,
      immediate,
      duration: immediate ? 0 : 1.38,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    });
    return;
  }

  if (typeof target === 'number') {
    window.scrollTo({ top: target, behavior: immediate ? 'auto' : 'smooth' });
    return;
  }

  const el =
    typeof target === 'string'
      ? document.querySelector<HTMLElement>(target.startsWith('#') ? target : `#${target}`)
      : target;

  if (el) {
    const top = Math.max(0, el.getBoundingClientRect().top + window.scrollY + offset);
    window.scrollTo({ top, behavior: immediate ? 'auto' : 'smooth' });
  }
}

/**
 * Initializes Lenis smooth scrolling synchronized with GSAP's ticker and ScrollTrigger.
 * Automatically yields to native scrolling when `prefers-reduced-motion: reduce` is active,
 * and keeps mobile touch scrolling native (`syncTouch: false`) to prevent scroll-jacking.
 */
export function useLenisGsap(
  scrollVelocityRef?: React.MutableRefObject<number>,
  onScrollTick?: (scrollY: number, progress: number, velocity: number) => void
): void {
  useEffect(() => {
    if (typeof window === 'undefined') return;

    const reduced = prefersReducedMotion();
    if (reduced) {
      currentVelocity = 0;
      if (scrollVelocityRef) scrollVelocityRef.current = 0;
      return;
    }

    const lenis = new Lenis({
      lerp: 0.068,
      smoothWheel: true,
      syncTouch: false,
      wheelMultiplier: 0.88,
      touchMultiplier: 1.25,
      autoRaf: false,
    });

    activeLenis = lenis;
    document.documentElement.classList.add('lenis', 'lenis-smooth');

    if (lockCount > 0) {
      lenis.stop();
      document.documentElement.classList.add('lenis-stopped');
    }

    const handleLenisScroll = (e: Lenis) => {
      currentVelocity = e.velocity;
      if (scrollVelocityRef) {
        scrollVelocityRef.current = e.velocity;
      }
      ScrollTrigger.update();
      onScrollTick?.(e.scroll, e.progress, e.velocity);
    };

    lenis.on('scroll', handleLenisScroll);

    const tickerFn = (time: number) => {
      lenis.raf(time * 1000);
      // Smoothly decay velocity toward zero when idle
      if (Math.abs(lenis.velocity) < 0.01) {
        currentVelocity = 0;
        if (scrollVelocityRef) {
          scrollVelocityRef.current *= 0.85;
          if (Math.abs(scrollVelocityRef.current) < 0.005) {
            scrollVelocityRef.current = 0;
          }
        }
      }
    };

    gsap.ticker.add(tickerFn);
    gsap.ticker.lagSmoothing(0);

    const handleResize = () => {
      lenis.resize();
      ScrollTrigger.refresh();
    };

    window.addEventListener('resize', handleResize, { passive: true });

    // Clean scroll restoration & initial hash deep-link handling
    if ('scrollRestoration' in window.history) {
      window.history.scrollRestoration = 'auto';
    }

    const settleTimer = window.setTimeout(() => {
      lenis.resize();
      ScrollTrigger.refresh();
      if (window.location.hash && window.location.hash.length > 1) {
        const hashTarget = document.querySelector<HTMLElement>(window.location.hash);
        if (hashTarget) {
          lenis.scrollTo(hashTarget, { offset: -64, duration: 0.9 });
        }
      }
    }, 260);

    return () => {
      window.clearTimeout(settleTimer);
      window.removeEventListener('resize', handleResize);
      gsap.ticker.remove(tickerFn);
      lenis.off('scroll', handleLenisScroll);
      lenis.destroy();
      if (activeLenis === lenis) {
        activeLenis = null;
      }
      currentVelocity = 0;
      document.documentElement.classList.remove('lenis', 'lenis-smooth', 'lenis-stopped');
    };
  }, [scrollVelocityRef, onScrollTick]);
}
