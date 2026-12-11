import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import {
  EWIND_COLORS,
  buildWhatsappHref,
  type EwindColorOption,
  type EwindVersionId,
} from './config/ewindSpecs';
import { MobileHeader } from './components/MobileHeader';
import { HeroStage } from './components/HeroStage';
import { AutonomySimulator } from './components/AutonomySimulator';
import { ColorStudio } from './components/ColorStudio';
import { ComfortShowcase } from './components/ComfortShowcase';
import { XRayAdasScanner } from './components/XRayAdasScanner';
import { VersionComparator } from './components/VersionComparator';
import { ClosingFooter } from './components/ClosingFooter';

gsap.registerPlugin(ScrollTrigger);

const TRACKED_SECTIONS = [
  'hero',
  'autonomia',
  'colores',
  'confort',
  'rayos-x',
  'ficha',
] as const;

export const App: React.FC = () => {
  const [selectedVersion, setSelectedVersion] =
    useState<EwindVersionId>('luxury');
  const [selectedColor, setSelectedColor] = useState<EwindColorOption>(
    EWIND_COLORS[0],
  );
  const [activeSection, setActiveSection] = useState<string>('hero');

  const lenisRef = useRef<Lenis | null>(null);

  const whatsappHref = useMemo(
    () => buildWhatsappHref(selectedVersion, selectedColor.name),
    [selectedVersion, selectedColor.name],
  );

  // Smooth scrolling (Lenis) + subtle GSAP ScrollTrigger section reveals
  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches;

    if (prefersReducedMotion) {
      return;
    }

    const previousScrollBehavior = document.documentElement.style.scrollBehavior;
    document.documentElement.style.scrollBehavior = 'auto';

    const lenis = new Lenis({
      duration: 1.05,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      touchMultiplier: 1.4,
    });
    lenisRef.current = lenis;

    lenis.on('scroll', ScrollTrigger.update);

    const onTicker = (time: number) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(onTicker);
    gsap.ticker.lagSmoothing(0);

    const ctx = gsap.context(() => {
      const revealEls = gsap.utils.toArray<HTMLElement>('[data-reveal]');
      revealEls.forEach((el) => {
        gsap.fromTo(
          el,
          { y: 20, opacity: 0.92 },
          {
            y: 0,
            opacity: 1,
            duration: 0.72,
            ease: 'power2.out',
            clearProps: 'transform,opacity',
            scrollTrigger: {
              trigger: el,
              start: 'top 90%',
              once: true,
            },
          },
        );
      });
    });

    return () => {
      ctx.revert();
      gsap.ticker.remove(onTicker);
      lenis.destroy();
      lenisRef.current = null;
      document.documentElement.style.scrollBehavior = previousScrollBehavior;
    };
  }, []);

  // Track active navigation section across the 6 primary landmarks
  useEffect(() => {
    const elements = TRACKED_SECTIONS.map((id) =>
      document.getElementById(id),
    ).filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const visibilityMap = new Map<string, number>();

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          visibilityMap.set(
            entry.target.id,
            entry.isIntersecting ? entry.intersectionRatio : 0,
          );
        });

        let bestId = '';
        let bestScore = 0;

        TRACKED_SECTIONS.forEach((id) => {
          const ratio = visibilityMap.get(id) ?? 0;
          if (ratio > bestScore) {
            bestScore = ratio;
            bestId = id;
          }
        });

        if (bestId) {
          setActiveSection(bestId);
        }
      },
      {
        rootMargin: '-18% 0px -48% 0px',
        threshold: [0, 0.15, 0.35, 0.6, 0.85],
      },
    );

    elements.forEach((el) => observer.observe(el));

    const handleScrollEdge = () => {
      if (window.scrollY < 120) {
        setActiveSection('hero');
      }
    };
    window.addEventListener('scroll', handleScrollEdge, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', handleScrollEdge);
    };
  }, []);

  const handleNavigate = useCallback((id: string) => {
    const target = document.getElementById(id);
    if (!target) return;

    if ((TRACKED_SECTIONS as readonly string[]).includes(id)) {
      setActiveSection(id);
    }

    if (lenisRef.current) {
      lenisRef.current.scrollTo(target, { offset: -56 });
    } else {
      const top =
        target.getBoundingClientRect().top + window.scrollY - 56;
      window.scrollTo({ top: Math.max(0, top), behavior: 'smooth' });
    }
  }, []);

  const handlePrint = useCallback(() => {
    window.print();
  }, []);

  return (
    <div className="min-h-screen bg-[#07090F] text-[#F4F6FA] selection:bg-[#38BDF8]/30 selection:text-[#F4F6FA]">
      <MobileHeader
        activeSection={activeSection}
        selectedVersion={selectedVersion}
        onNavigate={handleNavigate}
        onPrint={handlePrint}
        whatsappHref={whatsappHref}
      />

      <main className="relative">
        <HeroStage
          selectedVersion={selectedVersion}
          onSelectVersion={setSelectedVersion}
          selectedColor={selectedColor}
          onNavigate={handleNavigate}
          whatsappHref={whatsappHref}
        />

        <AutonomySimulator />

        <ColorStudio
          selectedColor={selectedColor}
          onSelectColor={setSelectedColor}
          selectedVersion={selectedVersion}
          whatsappHref={whatsappHref}
        />

        <ComfortShowcase
          selectedVersion={selectedVersion}
          onSelectVersion={setSelectedVersion}
        />

        <XRayAdasScanner
          selectedVersion={selectedVersion}
          onSelectVersion={setSelectedVersion}
        />

        <VersionComparator
          selectedVersion={selectedVersion}
          onSelectVersion={setSelectedVersion}
          onPrint={handlePrint}
        />
      </main>

      <ClosingFooter
        selectedVersion={selectedVersion}
        onSelectVersion={setSelectedVersion}
        selectedColor={selectedColor}
        whatsappHref={whatsappHref}
        onPrint={handlePrint}
        onNavigate={handleNavigate}
      />
    </div>
  );
};

export default App;
