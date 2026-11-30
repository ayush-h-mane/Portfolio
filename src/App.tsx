import { useCallback, useEffect, useState } from 'react';
import { flushSync } from 'react-dom';
import { DesktopPointerHalo, ScrollProgressHUD } from './components/MotionPrimitives';
import { LandingIntroCurtain } from './components/LandingIntroCurtain';
import { ClickSpark } from './components/reactbits';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { IdentityCardSection } from './components/IdentityCardSection';
import { DoorWallSection } from './components/DoorWallSection';
import { WorkGallerySection } from './components/WorkGallerySection';
import { StoryTimelineSection } from './components/StoryTimelineSection';
import { LeadershipSection } from './components/LeadershipSection';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { BackToTop } from './components/BackToTop';
import { AIChatBot } from './components/AIChatBot';
import { InteractiveTerminal } from './components/InteractiveTerminal';
import { prefersReducedMotion, scrollToSection, useLenisGsap } from './utils/smoothScroll';
import type { DisciplineDoorId, NavSection } from './types/portfolio';

const THEME_STORAGE_KEY = 'portfolio_theme';

const SECTION_ORDER: NavSection[] = [
  'home',
  'about',
  'work',
  'experience',
  'leadership',
  'contact',
];

export function App() {
  const [terminalOpen, setTerminalOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<NavSection>('home');
  const [activeDiscipline, setActiveDiscipline] = useState<DisciplineDoorId | 'all'>('all');

  // Initialize Lenis smooth scroll synchronized with GSAP ScrollTrigger
  useLenisGsap();

  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    try {
      const saved = localStorage.getItem(THEME_STORAGE_KEY);
      return saved === 'dark' || saved === 'light' ? saved : 'light';
    } catch {
      return 'light';
    }
  });

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    try {
      localStorage.setItem(THEME_STORAGE_KEY, theme);
    } catch {
      // Ignore storage errors in restricted environments
    }
  }, [theme]);

  // Synchronize active nav section with RAF-throttled vertical scroll (no layout thrashing)
  useEffect(() => {
    let rafId = 0;

    const evaluateActive = () => {
      rafId = 0;
      const y = window.scrollY;
      if (window.innerHeight + y >= document.documentElement.scrollHeight - 90) {
        setActiveSection('contact');
        return;
      }

      const triggerLine = window.innerHeight * 0.36;
      let matched: NavSection = 'home';
      for (const id of SECTION_ORDER) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= triggerLine) {
          matched = id;
        }
      }
      setActiveSection((prev) => (prev === matched ? prev : matched));
    };

    const onScroll = () => {
      if (!rafId) {
        rafId = requestAnimationFrame(evaluateActive);
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    evaluateActive();
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, []);

  const navigateToSection = useCallback((section: NavSection) => {
    setActiveSection(section);
    scrollToSection(section === 'home' ? 0 : `#${section}`, { offset: -64 });
  }, []);

  const handleOpenDisciplineDoor = useCallback((doorId: DisciplineDoorId) => {
    setActiveDiscipline(doorId);
    setActiveSection('work');
    scrollToSection('#work-gallery', { offset: -64 });
  }, []);

  const toggleTheme = useCallback(
    (origin?: { x: number; y: number }) => {
      const nextTheme: 'light' | 'dark' = theme === 'light' ? 'dark' : 'light';
      const root = document.documentElement;

      const applyTheme = () => {
        root.setAttribute('data-theme', nextTheme);
        setTheme(nextTheme);
      };

      const docWithVT = document as Document & {
        startViewTransition?: (cb: () => void) => {
          ready: Promise<void>;
          finished: Promise<void>;
        };
      };

      // Smooth circular radial reveal from the clicked Theme toggle orb
      if (typeof docWithVT.startViewTransition === 'function' && !prefersReducedMotion()) {
        const x = origin?.x ?? window.innerWidth - 40;
        const y = origin?.y ?? 32;
        const endRadius = Math.hypot(
          Math.max(x, window.innerWidth - x),
          Math.max(y, window.innerHeight - y)
        );

        root.classList.add('theme-vt-active');
        const transition = docWithVT.startViewTransition(() => {
          flushSync(applyTheme);
        });

        transition.ready
          .then(() => {
            root.animate(
              {
                clipPath: [
                  `circle(0px at ${x}px ${y}px)`,
                  `circle(${endRadius}px at ${x}px ${y}px)`,
                ],
              },
              {
                duration: 760,
                easing: 'cubic-bezier(0.16, 1, 0.3, 1)',
                pseudoElement: '::view-transition-new(root)',
              }
            );
          })
          .catch(() => {});

        transition.finished
          .finally(() => {
            root.classList.remove('theme-vt-active');
          })
          .catch(() => {});
        return;
      }

      if (prefersReducedMotion()) {
        applyTheme();
        return;
      }

      // Graceful multi-surface cross-dissolve fallback
      root.classList.add('theme-transitioning');
      applyTheme();
      window.setTimeout(() => {
        root.classList.remove('theme-transitioning');
      }, 500);
    },
    [theme]
  );

  return (
    <div className="editorial-shell">
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      {/* Architectural Opening Curtain, Scroll Progress Hairline, Pointer Halo & ClickSpark */}
      <LandingIntroCurtain />
      <ScrollProgressHUD />
      <DesktopPointerHalo />
      <ClickSpark />

      {/* Editorial Navigation & Full-Screen Menu Overlay */}
      <Header
        activeSection={activeSection}
        onNavigate={navigateToSection}
        onSelectDoor={handleOpenDisciplineDoor}
        onOpenTerminal={() => setTerminalOpen(true)}
        theme={theme}
        onToggleTheme={toggleTheme}
      />

      <main id="main-content">
        {/* 00 — Personal Editorial Introduction */}
        <Hero onNavigate={navigateToSection} />

        {/* 01 — About & Interactive 3D Engineering Identity Card */}
        <IdentityCardSection />

        {/* 02 — Signature Interactive Architectural Door Wall & Project Galleries */}
        <DoorWallSection
          activeDiscipline={activeDiscipline}
          onOpenDoor={handleOpenDisciplineDoor}
        />

        <WorkGallerySection
          activeDiscipline={activeDiscipline}
          onSelectDiscipline={setActiveDiscipline}
        />

        {/* 03 — My Story Chronological Interactive Timeline + Verified Credentials */}
        <StoryTimelineSection />

        {/* 04 — Leadership & Campus Activities */}
        <LeadershipSection />

        {/* 05 — Interactive 5-Step Guided Contact Enquiry Flow */}
        <Contact />
      </main>

      <Footer
        onNavigate={navigateToSection}
        onSelectDoor={handleOpenDisciplineDoor}
      />

      <BackToTop />
      <AIChatBot />
      <InteractiveTerminal isOpen={terminalOpen} onClose={() => setTerminalOpen(false)} />
    </div>
  );
}

export default App;
