import { useCallback, useEffect, useState } from 'react';
import { DesktopPointerHalo, ScrollProgressHUD } from './components/MotionPrimitives';
import { ClickSpark } from './components/reactbits';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { DoorWallSection } from './components/DoorWallSection';
import { WorkGallerySection } from './components/WorkGallerySection';
import { IdentityCardSection } from './components/IdentityCardSection';
import { StoryTimelineSection } from './components/StoryTimelineSection';
import { LeadershipSection } from './components/LeadershipSection';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { BackToTop } from './components/BackToTop';
import { AIChatBot } from './components/AIChatBot';
import { InteractiveTerminal } from './components/InteractiveTerminal';
import { scrollToSection, useLenisGsap } from './utils/smoothScroll';
import type { DisciplineDoorId, NavSection } from './types/portfolio';

const THEME_STORAGE_KEY = 'portfolio_theme';

const SECTION_ORDER: NavSection[] = [
  'home',
  'work',
  'about',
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

  const toggleTheme = useCallback(() => {
    const root = document.documentElement;
    root.classList.add('theme-transitioning');
    setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));
    window.setTimeout(() => {
      root.classList.remove('theme-transitioning');
    }, 380);
  }, []);

  return (
    <div className="editorial-shell">
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      {/* Scroll Progress Hairline, Subtle Desktop Pointer Halo & ClickSpark */}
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

        {/* 01 — Signature Interactive Architectural Door Wall */}
        <DoorWallSection
          activeDiscipline={activeDiscipline}
          onOpenDoor={handleOpenDisciplineDoor}
        />

        {/* Dedicated Discipline Galleries & Alternating Project Case Studies */}
        <WorkGallerySection
          activeDiscipline={activeDiscipline}
          onSelectDiscipline={setActiveDiscipline}
        />

        {/* 02 — About & Interactive 3D Engineering Identity Card */}
        <IdentityCardSection />

        {/* 03 — My Story Chronological Interactive Timeline + Verified Credentials */}
        <StoryTimelineSection />

        {/* 04 — Leadership: Acharya Kannada Vedike */}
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
